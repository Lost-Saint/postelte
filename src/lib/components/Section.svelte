<script lang="ts">
    import type { HTMLTableAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, class: className, children, ...rest }: WithStyle<HTMLTableAttributes> =
        $props()

    const tableStyle = $derived({ width: '100%', ...style })

    const rowStyle = {
        display: 'grid',
        gridAutoColumns: 'minmax(0, 1fr)',
        gridAutoFlow: 'column',
    }
</script>

<table
    style={styleToString(tableStyle)}
    align="center"
    border={0}
    cellpadding={0}
    cellspacing={0}
    role="presentation"
    {...rest}
    class={className}
>
    <tbody>
        <tr style={styleToString(rowStyle)}>
            {@render children?.()}
        </tr>
    </tbody>
</table>
