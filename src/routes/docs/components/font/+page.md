# Font

Sets the font of the whole email, with a fallback for the clients that cannot load it.

## Usage

```svelte
<script>
	import { Font, Head, Html } from 'svelte-email';
</script>

<Html>
	<Head>
		<Font
			fontFamily="Inter"
			fallbackFontFamily={['Helvetica', 'sans-serif']}
			webFont={{ url: 'https://example.com/inter.woff2', format: 'woff2' }}
		/>
	</Head>
</Html>
```

## Props

<script>
	import Chip from '#docs/Chip.svelte';
</script>

| Name                            | Type                 | Required | Default  | Description                                                                                              |
| ------------------------------- | -------------------- | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| <Chip>fontFamily</Chip>         | `string`             | `true`   |          | The name of one font                                                                                     |
| <Chip>fallbackFontFamily</Chip> | `string` or `array`  | `true`   |          | The fonts to use when it is missing. Outlook only uses the first one                                     |
| <Chip>webFont</Chip>            | `object`             | `false`  |          | The `url` and `format` of the font file. See [Can I Email](https://www.caniemail.com/features/css-at-font-face/) for support |
| <Chip>fontStyle</Chip>          | `string`             | `false`  | `normal` | The style of the font file                                                                               |
| <Chip>fontWeight</Chip>         | `number` or `string` | `false`  | `400`    | The weight of the font file                                                                              |
