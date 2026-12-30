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

Next, create a server route that will convert the Svelte template to HTML and send the email using the Postmark Node.js SDK.

```js title="src/routes/emails/hello/+server.js"
import { render } from 'svelte-email';
import Hello from '$lib/emails/Hello.svelte';
import postmark from 'postmark';

const client = new postmark.ServerClient(process.env.POSTMARK_API_KEY);

const emailHtml = await render({
	component: Hello,
	props: {
		name: 'Svelte'
	}
});

const options = {
  From: 'you@example.com',
  To: 'user@gmail.com',
  Subject: 'hello world',
  HtmlBody: emailHtml,
};

client.sendEmail(options);
```
