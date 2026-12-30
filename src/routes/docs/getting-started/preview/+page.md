# Preview

See your emails in the browser while you write them, with one page in your own SvelteKit project.

## Add the page

Load the template, and render it to HTML and plain text:

```js title="src/routes/preview/[name]/+page.server.js"
import { error } from '@sveltejs/kit';
import { render } from 'svelte-email';

// Empty in production, so the templates are only listed during development.
/** @type {Record<string, () => Promise<any>>} */
const templates = import.meta.env.DEV ? import.meta.glob('/src/lib/emails/*.svelte') : {};

export async function load({ params }) {
	const template = templates[`/src/lib/emails/${params.name}.svelte`];
	if (!template) error(404, 'Email not found');

	const { default: component, previewProps } = await template();
	const email = { template: component, props: previewProps };

	return {
		html: await render(email),
		text: await render({ ...email, options: { plainText: true } })
	};
}
```

Show the HTML in an iframe, so the styles of your website do not change the email:

```svelte title="src/routes/preview/[name]/+page.svelte"
<script>
	let { data } = $props();
</script>

<iframe title="Email" srcdoc={data.html}></iframe>
<pre>{data.text}</pre>

<style>
	iframe {
		width: 100%;
		height: 80vh;
		border: 0;
	}
</style>
```

Open `/preview/Order` to see `src/lib/emails/Order.svelte`. Refresh the page after you save the template. In production, the page does not exist.

## Add example props

When a template needs props, export the ones for the preview from its module script:

```svelte title="src/lib/emails/Order.svelte"
<script module>
	export const previewProps = { product: 'tea' };
</script>

<script>
	import { Body, Head, Html, Text } from 'svelte-email';

	let { product } = $props();
</script>

<Html>
	<Head />
	<Body>
		<Text>Your order of {product} is on its way.</Text>
	</Body>
</Html>
```

## Check the CSS

A browser supports more CSS than an email client does. Look up what you use on [Can I email](https://www.caniemail.com), and send yourself a test email before you use a template.
