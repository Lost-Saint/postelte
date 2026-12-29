<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, class: className, children, ...rest }: WithStyle<
        HTMLAttributes<HTMLParagraphElement>
    > = $props()

    const textStyle = $derived({
        fontSize: '14px',
        lineHeight: '24px',
        margin: '16px 0',
        ...style,
    })
</script>

<p style={styleToString(textStyle)} {...rest} class={className}>
    {@render children?.()}
</p>
