<script lang="ts">
    import type { HTMLAnchorAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = WithStyle<HTMLAnchorAttributes> & { href: string }

    let { href = '', target = '_blank', style = {}, class: className, children, ...rest }: Props =
        $props()

    const linkStyle = $derived({
        color: '#067df7',
        textDecoration: 'none',
        ...style,
    })
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- links in an email are absolute -->
<a {...rest} {href} {target} style={styleToString(linkStyle)} class={className}>
    {@render children?.()}
</a>
