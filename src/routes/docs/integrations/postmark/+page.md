# Send email using Postmark

Learn how to send an email using Svelte Email and the Postmark Node.js SDK.

## 1. Install dependencies

```bash title="npm"
npm install svelte-email postmark
```

```bash title="pnpm"
pnpm add svelte-email postmark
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

## 3. Add your key

Put it in a file that you do not commit:

```bash title=".env.local"
POSTMARK_SERVER_TOKEN=my_server_token
```

Then tell SvelteKit about it:

```js title="src/env.js"
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	POSTMARK_SERVER_TOKEN: {}
});
```

In SvelteKit 2, skip `src/env.js` and import from `$env/static/private` in the next step. Also write `$lib` instead of `#lib`.

## 4. Convert to HTML and send email

Next, create a server route that converts the Svelte template to HTML and plain text, and sends the email.

```js title="src/routes/emails/hello/+server.js"
import { POSTMARK_SERVER_TOKEN } from '$app/env/private';
import { json } from '@sveltejs/kit';
import { ServerClient } from 'postmark';
import { render } from 'svelte-email';
import Hello from '#lib/emails/Hello.svelte';

const client = new ServerClient(POSTMARK_SERVER_TOKEN);

export async function POST() {
	const email = { template: Hello, props: { name: 'Svelte' } };
	const html = await render(email);
	const text = await render({ ...email, options: { plainText: true } });

	const { MessageID } = await client.sendEmail({
		From: 'you@example.com',
		To: 'user@gmail.com',
		Subject: 'hello world',
		HtmlBody: html,
		TextBody: text
	});

	return json({ id: MessageID });
}
```

Start your app, and call the route to send the email:

```bash
curl -X POST http://localhost:5173/emails/hello
```

Anyone who can reach this route can make it send email. Check who is calling before you put it online.
