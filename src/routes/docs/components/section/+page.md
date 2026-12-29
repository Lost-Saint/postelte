# Section

Groups a part of your email. Its padding also works in Outlook.

To put content side by side, add a [Row](/docs/components/row) with columns.

## Usage

```svelte
<script>
	import { Section, Text } from 'svelte-email';
</script>

<Section style={{ padding: '24px' }}>
	<Text>Section content</Text>
</Section>
```
