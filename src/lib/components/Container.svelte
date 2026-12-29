<script lang="ts">
    import type { HTMLTableAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import PaddedTable from './PaddedTable.svelte'

    let { style = {}, ...rest }: WithStyle<HTMLTableAttributes> = $props()
</script>

<PaddedTable {...rest} style={{ maxWidth: '37.5em', ...style }} />
