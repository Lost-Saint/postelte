# HTML

A Svelte html component to wrap emails.

## Usage

```svelte
<script>
	import { Body, Head, Html } from 'svelte-email';
</script>

<Html lang="en">
	<Head />
	<Body>
		<!-- ... -->
	</Body>
</Html>
```

## Props

<script>
	import Chip from '#docs/Chip.svelte';
</script>

| Name              | Type     | Description                |
| ----------------- | -------- | -------------------------- |
| <Chip>lang</Chip> | `string` | The language of the email. |
| <Chip>dir</Chip> | `string` | The text direction, `ltr` unless you set it. |
