<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import { type Margin, marginStyle } from '../box.js'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = WithStyle<HTMLAttributes<HTMLHeadingElement>> & Margin & {
        as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    }

    let { as = 'h1', style = {}, m, mx, my, mt, mr, mb, ml, children, ...rest }: Props = $props()

    const headingStyle = $derived({ ...marginStyle({ m, mx, my, mt, mr, mb, ml }), ...style })
</script>

<svelte:element this={as} {...rest} style={styleToString(headingStyle) || undefined}>
    {@render children?.()}
</svelte:element>
