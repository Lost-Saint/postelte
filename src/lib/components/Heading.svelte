<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { type Margin, styleToString, withMargin } from '../utils.js'

    type Props = WithStyle<HTMLAttributes<HTMLHeadingElement>> & Margin & {
        as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    }

    let {
        as = 'h1',
        style = {},
        class: className,
        m,
        mx,
        my,
        mt,
        mr,
        mb,
        ml,
        children,
        ...rest
    }: Props = $props()

    const headingStyle = $derived({ ...withMargin({ m, mx, my, mt, mr, mb, ml }), ...style })
</script>

<svelte:element this={as} style={styleToString(headingStyle)} class={className} {...rest}>
    {@render children?.()}
</svelte:element>
