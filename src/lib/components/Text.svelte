<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import { resolveSides } from '../box.js'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, children, ...rest }: WithStyle<HTMLAttributes<HTMLParagraphElement>> =
        $props()

    // Some clients only follow the margin of each side, so a shorthand is written out in full.
    const margin = $derived(resolveSides(style, 'margin', { top: '16px', bottom: '16px' }))

    const textStyle = $derived({
        fontSize: '14px',
        lineHeight: '24px',
        ...style,
        marginTop: margin.top,
        marginRight: margin.right,
        marginBottom: margin.bottom,
        marginLeft: margin.left,
    })
</script>

<p {...rest} style={styleToString(textStyle)}>
    {@render children?.()}
</p>
