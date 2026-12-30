# Send email using Nodemailer

Learn how to send an email using Svelte Email and Nodemailer.

## 1. Install dependencies

```bash title="npm"
npm install svelte-email nodemailer
```

```bash title="pnpm"
pnpm add svelte-email nodemailer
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
SMTP_USER=my_user
SMTP_PASSWORD=my_password
```

Then tell SvelteKit about them:

```js title="src/env.js"
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	SMTP_USER: {},
	SMTP_PASSWORD: {}
});
```

In SvelteKit 2, skip `src/env.js` and import from `$env/static/private` in the next step. Also write `$lib` instead of `#lib`.

## 4. Convert to HTML and send email

Next, create a server route that converts the Svelte template to HTML and plain text, and sends the email.

```js title="src/routes/emails/hello/+server.js"
import { SMTP_USER, SMTP_PASSWORD } from '$app/env/private';
import { json } from '@sveltejs/kit';
import nodemailer from 'nodemailer';
import { render } from 'svelte-email';
import Hello from '#lib/emails/Hello.svelte';

const transporter = nodemailer.createTransport({
	host: 'smtp.ethereal.email',
	port: 587,
	secure: false,
	auth: { user: SMTP_USER, pass: SMTP_PASSWORD }
});

export async function POST() {
	const email = { template: Hello, props: { name: 'Svelte' } };
	const html = await render(email);
	const text = await render({ ...email, options: { plainText: true } });

	const { messageId } = await transporter.sendMail({
		from: 'you@example.com',
		to: 'user@gmail.com',
		subject: 'hello world',
		html,
		text
	});

	return json({ id: messageId });
}
```

Start your app, and call the route to send the email:

```bash
curl -X POST http://localhost:5173/emails/hello
```

[Ethereal](https://ethereal.email) is a test service: it catches the email instead of delivering it. Use the server of your email provider to send for real.

Anyone who can reach this route can make it send email. Check who is calling before you put it online.
