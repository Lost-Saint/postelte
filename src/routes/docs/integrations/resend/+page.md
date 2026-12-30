# Send email using Resend

Learn how to send an email using Svelte Email and the Resend Node.js SDK.

## 1. Install dependencies

```bash title="npm"
npm install svelte-email resend
```

```bash title="pnpm"
pnpm add svelte-email resend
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
RESEND_API_KEY=re_123
```

Then tell SvelteKit about it:

```js title="src/env.js"
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	RESEND_API_KEY: {}
});
```

In SvelteKit 2, skip `src/env.js` and import from `$env/static/private` in the next step. Also write `$lib` instead of `#lib`.

## 4. Convert to HTML and send email

Next, create a server route that converts the Svelte template to HTML and plain text, and sends the email.

```js title="src/routes/emails/hello/+server.js"
import { RESEND_API_KEY } from '$app/env/private';
import { json } from '@sveltejs/kit';
import { Resend } from 'resend';
import { render } from 'svelte-email';
import Hello from '#lib/emails/Hello.svelte';

const resend = new Resend(RESEND_API_KEY);

export async function POST() {
	const email = { template: Hello, props: { name: 'Svelte' } };
	const html = await render(email);
	const text = await render({ ...email, options: { plainText: true } });

	const { data, error } = await resend.emails.send({
		from: 'you@example.com',
		to: 'user@gmail.com',
		subject: 'hello world',
		html,
		text
	});
	// Resend returns its errors instead of throwing them.
	if (error) return json({ message: error.message }, { status: 502 });

	return json({ id: data.id });
}
```

Start your app, and call the route to send the email:

```bash
curl -X POST http://localhost:5173/emails/hello
```

Resend only sends from a domain that you have verified. To try it without one, send from `onboarding@resend.dev` to your own address.

Anyone who can reach this route can make it send email. Check who is calling before you put it online.
