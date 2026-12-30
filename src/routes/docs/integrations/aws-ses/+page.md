# Send email using AWS SES

Learn how to send an email using Svelte Email and the AWS SDK for JavaScript.

## 1. Install dependencies

```bash title="npm"
npm install svelte-email @aws-sdk/client-sesv2
```

```bash title="pnpm"
pnpm add svelte-email @aws-sdk/client-sesv2
```

## 2. Create an email using Svelte

<script>
	import Chip from '#docs/Chip.svelte';
</script>

Start by building your email template in a `.svelte` file. For example, let's create a simple email template called `Hello.svelte`:

```svelte title="src/lib/emails/Hello.svelte"
<script>
	import { Body, Button, Head, Hr, Html, Text } from 'svelte-email';

	let { name = 'World' } = $props();
</script>

<Html lang="en">
	<Head />
	<Body>
		<Text>
			Hello, {name}!
		</Text>
		<Hr />
		<Button href="https://svelte.dev">Visit Svelte</Button>
	</Body>
</Html>
```

## 3. Add your keys

Put them in a file that you do not commit:

```bash title=".env.local"
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=my_key_id
AWS_SECRET_ACCESS_KEY=my_secret_key
```

Then tell SvelteKit about them:

```js title="src/env.js"
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	AWS_REGION: {},
	AWS_ACCESS_KEY_ID: {},
	AWS_SECRET_ACCESS_KEY: {}
});
```

In SvelteKit 2, skip `src/env.js` and import from `$env/static/private` in the next step. Also write `$lib` instead of `#lib`.

## 4. Convert to HTML and send email

Next, create a server route that converts the Svelte template to HTML and plain text, and sends the email.

```js title="src/routes/emails/hello/+server.js"
import { AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } from '$app/env/private';
import { json } from '@sveltejs/kit';
import { SendEmailCommand, SESv2Client } from '@aws-sdk/client-sesv2';
import { render } from 'svelte-email';
import Hello from '#lib/emails/Hello.svelte';

const ses = new SESv2Client({
	region: AWS_REGION,
	credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY }
});

export async function POST() {
	const email = { template: Hello, props: { name: 'Svelte' } };
	const html = await render(email);
	const text = await render({ ...email, options: { plainText: true } });

	const { MessageId } = await ses.send(
		new SendEmailCommand({
			FromEmailAddress: 'you@example.com',
			Destination: { ToAddresses: ['user@gmail.com'] },
			Content: {
				Simple: {
					Subject: { Data: 'hello world' },
					Body: { Html: { Data: html }, Text: { Data: text } }
				}
			}
		})
	);

	return json({ id: MessageId });
}
```

Start your app, and call the route to send the email:

```bash
curl -X POST http://localhost:5173/emails/hello
```

Anyone who can reach this route can make it send email. Check who is calling before you put it online.
