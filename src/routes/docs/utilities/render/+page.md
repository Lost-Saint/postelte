# Render

Transform Svelte components into HTML email templates.

## 1. Create an email using Svelte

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

## 2. Convert to HTML

```js title="src/routes/emails/hello/+server.js"
import { json } from '@sveltejs/kit';
import { render } from 'svelte-email';
import Hello from '$lib/emails/Hello.svelte';

export async function GET() {
	const html = await render({
		template: Hello,
		props: {
			name: 'World'
		}
	});

	return json({
		html
	});
}
```

This will return the following HTML:

```html
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html id="__svelte-email" dir="ltr" lang="en">
  <head>
    <meta http-equiv="content-type" content="text/html; charset=UTF-8" />
    <meta name="x-apple-disable-message-reformatting" />
  </head>
  <body dir="ltr" lang="en">
    <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
      <tbody>
        <tr>
          <td dir="ltr" lang="en">
            <p style="font-size:14px;line-height:24px;margin-top:16px;margin-bottom:16px;">Hello, World!</p>
            <hr style="width:100%;border:none;border-top:1px solid #eaeaea;" /> <a href="https://svelte.dev" target="_blank" style="line-height:100%;text-decoration:none;display:inline-block;max-width:100%;mso-padding-alt:0px;"><span><!--[if mso]><i style="mso-font-width:0%;mso-text-raise:0px;" hidden></i><![endif]--></span> <span style="max-width:100%;display:inline-block;line-height:120%;mso-padding-alt:0px;mso-text-raise:0px;">Visit Svelte</span> <span><!--[if mso]><i style="mso-font-width:0%;" hidden>&#8203;</i><![endif]--></span></a>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>
```

## 3. Convert to plain text

Plain text versions of emails are important because they ensure that the message can be read by the recipient even if they are unable to view the HTML version of the email.

This is important because not all email clients and devices can display HTML email, and some recipients may have chosen to disable HTML email for security or accessibility reasons.

Here’s how to convert a Svelte component into plain text.

```js title="src/routes/emails/hello/+server.js"
import { json } from '@sveltejs/kit';
import { render } from 'svelte-email';
import Hello from '$lib/emails/Hello.svelte';

export async function GET() {
	const text = await render({
		template: Hello,
		props: {
			name: 'World'
		},
		options: {
			plainText: true
		}
	});

	return json({
		text
	});
}
```

This will return the following plain text:

```text
Hello, World!

--------------------------------------------------------------------------------

Visit Svelte [https://svelte.dev]
```

### Change the plain text

`textOptions` takes the [options of html-to-text](https://github.com/html-to-text/node-html-to-text/blob/master/packages/html-to-text/README.md#options). Your selectors are added to the ones that Svelte Email uses.

```js title="src/routes/emails/hello/+server.js"
const text = await render({
	template: Hello,
	options: {
		plainText: true,
		textOptions: {
			wordwrap: 60,
			selectors: [{ selector: 'a', options: { ignoreHref: true } }]
		}
	}
});
```

To leave an element out of the plain text, give it the attribute `data-skip-in-text`.

## Load data in a template

A template can load its own data with `await`. Svelte still marks this as experimental, so turn it on first:

```js title="vite.config.js"
sveltekit({
	compilerOptions: {
		experimental: { async: true }
	}
});
```

```svelte title="src/$lib/emails/Order.svelte"
<script lang="ts">
	import { Body, Head, Html, Text } from 'svelte-email';
	import { getOrder } from '$lib/server/orders';

	let { id }: { id: string } = $props();

	const order = $derived(await getOrder(id));
</script>

<Html>
	<Head />
	<Body>
		<Text>Your order of {order.product} is on its way.</Text>
	</Body>
</Html>
```

`render` waits for the data. When loading it fails, `render` rejects, so a half-finished email is never sent.

## Options

<script>
	import Chip from '#docs/Chip.svelte';
</script>

| Name                     | Type                | Description                                      |
| ------------------------ | ------------------- | ------------------------------------------------ |
| <Chip>plainText</Chip>   | `boolean`           | Convert the email to plain text.                 |
| <Chip>textOptions</Chip> | `HtmlToTextOptions` | Change the plain text. Only with `plainText`.    |
| <Chip>pretty</Chip>      | `boolean`           | Pretty print the HTML. Not used in plain text.   |
