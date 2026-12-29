<!--
@component
The table behind `Container` and `Section`. Outlook and Klaviyo ignore padding on a table, so it goes on the cell.
-->
<script lang="ts">
    import type { HTMLTableAttributes } from 'svelte/elements'
    import { splitPadding } from '../box.js'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, children, ...rest }: WithStyle<HTMLTableAttributes> = $props()

    const styles = $derived(splitPadding(style))
</script>

<table
    align="center"
    width="100%"
    border={0}
    cellpadding={0}
    cellspacing={0}
    role="presentation"
    {...rest}
    style={styleToString(styles.table) || undefined}
>
    <tbody>
        <tr>
            <td style={styleToString(styles.cell) || undefined}>
                {@render children?.()}
            </td>
        </tr>
    </tbody>
</table>
