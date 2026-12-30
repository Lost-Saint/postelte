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

```svelte title="src/$lib/emails/Hello.svelte"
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

## 3. Convert to HTML and send email

Next, create a server route that will convert the Svelte template to HTML and send the email using Nodemailer.

```js title="src/routes/emails/hello/+server.js"
import { json } from '@sveltejs/kit';
import { render } from 'svelte-email';
import Hello from '$lib/emails/Hello.svelte';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
	host: 'smtp.ethereal.email',
	port: 587,
	secure: false,
	auth: {
		user: 'my_user',
		pass: 'my_password'
	}
});

const emailHtml = await render({
	component: Hello,
	props: {
		name: 'Svelte'
	}
});

const options = {
	from: 'you@example.com',
	to: 'user@gmail.com',
	subject: 'hello world',
	html: emailHtml
};

transporter.sendMail(options);
```
