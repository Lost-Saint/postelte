<script lang="ts">
    import type { HTMLTdAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, children, ...rest }: WithStyle<HTMLTdAttributes> = $props()
</script>

<td {...rest} style={styleToString(style) || undefined}>
    {@render children?.()}
</td>
