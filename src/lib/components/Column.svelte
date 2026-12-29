<script lang="ts">
    import type { HTMLTdAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, class: className, children, ...rest }: WithStyle<HTMLTdAttributes> = $props()

    const columnStyle = $derived({
        display: 'inline-flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...style,
    })
</script>

<td style={styleToString(columnStyle)} role="presentation" {...rest} class={className}>
    {@render children?.()}
</td>
