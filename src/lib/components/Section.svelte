<script lang="ts">
    import type { HTMLTableAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import PaddedTable from './PaddedTable.svelte'

    let props: WithStyle<HTMLTableAttributes> = $props()
</script>

<PaddedTable {...props} />
