<div align="center"><strong>Envelte</strong></div>
<div align="center">Build emails with Svelte 5.</div>
<br />
<div align="center">
<a href="https://envelte.vercel.app/">Documentation</a> 
<span> · </span>
<a href="https://github.com/Lost-Saint/envelte">GitHub</a> 
</div>

# Introduction

With `envelte` you write email templates as Svelte components, and render them to HTML or plain text. The components work around the quirks of email clients such as Outlook, Gmail and Yahoo. You style them with plain style objects, without Tailwind.

# Installation

Install the package to your existing SvelteKit project:

```bash title="npm"
npm install envelte
```

```bash title="pnpm"
pnpm install envelte
```

# Getting started

## 1. Create an email using Svelte

`src/lib/emails/Hello.svelte`

```html
<script>
	import { Body, Button, Head, Hr, Html, Text } from 'envelte';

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

## 2. Send email

This example uses [Nodemailer](https://nodemailer.com/about/) to send the email. You can use any other email service provider.

`src/routes/emails/hello/+server.js`

```js
import { SMTP_USER, SMTP_PASSWORD } from '$app/env/private';
import { json } from '@sveltejs/kit';
import nodemailer from 'nodemailer';
import { render } from 'envelte';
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

The [Nodemailer page](https://envelte.vercel.app/docs/integrations/nodemailer) shows how to set `SMTP_USER` and `SMTP_PASSWORD`.

# Documentation

For more information, please visit the [documentation](https://envelte.vercel.app/).

# Components

A set of standard components to help you build amazing emails without having to deal with the mess of creating table-based layouts and maintaining archaic markup.

- [HTML](https://envelte.vercel.app/docs/components/HTML)
- [Head](https://envelte.vercel.app/docs/components/head)
- [Heading](https://envelte.vercel.app/docs/components/heading)
- [Button](https://envelte.vercel.app/docs/components/button)
- [Link](https://envelte.vercel.app/docs/components/link)
- [Image](https://envelte.vercel.app/docs/components/image)
- [Divider](https://envelte.vercel.app/docs/components/hr)
- [Text](https://envelte.vercel.app/docs/components/text)
- [Container](https://envelte.vercel.app/docs/components/container)
- [Preview](https://envelte.vercel.app/docs/components/preview)
- [Body](https://envelte.vercel.app/docs/components/body)
- [Row](https://envelte.vercel.app/docs/components/row)
- [Column](https://envelte.vercel.app/docs/components/column)
- [Section](https://envelte.vercel.app/docs/components/section)
- [Font](https://envelte.vercel.app/docs/components/font)
- [Code Inline](https://envelte.vercel.app/docs/components/code-inline)
- [Code Block](https://envelte.vercel.app/docs/components/code-block)
- [Markdown](https://envelte.vercel.app/docs/components/markdown)

# Integrations

Emails built with Envelte can be converted into HTML and sent using any email service provider. Here are some examples:

- [Resend](https://envelte.vercel.app/docs/integrations/resend)
- [Nodemailer](https://envelte.vercel.app/docs/integrations/nodemailer)
- [SendGrid](https://envelte.vercel.app/docs/integrations/sendgrid)
- [Postmark](https://envelte.vercel.app/docs/integrations/postmark)
- [AWS SES](https://envelte.vercel.app/docs/integrations/aws-ses)

# Author

[lost-saint](https://github.com/Lost-Saint)

Envelte started as a fork of [svelte-email](https://github.com/carstenlebek/svelte-email) by Carsten Lebek. Many components are based on [React Email](https://github.com/resend/react-email) by Bu Kinoshita and Zeno Rocha.

See [LICENSE](LICENSE) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
