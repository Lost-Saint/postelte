# Body

A component to wrap the content of the email. It goes after [Head](/docs/components/head).

## Usage

```svelte
<script>
	import { Body, Head, Html, Text } from 'postelte';
</script>

<Html>
	<Head />
	<Body style={{ backgroundColor: '#f6f9fc', padding: '16px' }}>
		<Text>Hello!</Text>
	</Body>
</Html>
```

Some email clients drop the styles of the `body` element, so `Body` also puts them on a table cell around the content.

## Props

- `style`: styles for the background and the content.
- `lang`: the language of the content, `en` by default.
- `dir`: the direction of the text, `ltr` by default.
