<script lang="ts">
    import type { HTMLTableAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, children, ...rest }: WithStyle<HTMLTableAttributes> = $props()
</script>

<table
    align="center"
    width="100%"
    border={0}
    cellpadding={0}
    cellspacing={0}
    role="presentation"
    {...rest}
    style={styleToString(style) || undefined}
>
    <tbody style="width:100%;">
        <tr style="width:100%;">
            {@render children?.()}
        </tr>
    </tbody>
</table>
