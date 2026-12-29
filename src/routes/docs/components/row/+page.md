# Row

Puts columns side by side. A `Column` always goes in a `Row`.

## Usage

```svelte
<script>
	import { Column, Row, Section } from 'svelte-email';
</script>

<Section>
	<Row>
		<Column style={{ width: '50%' }}>Left</Column>
		<Column style={{ width: '50%' }}>Right</Column>
	</Row>
</Section>
```
