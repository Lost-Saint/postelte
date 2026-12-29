<script lang="ts">
    import type { HTMLAnchorAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { pxToPt, styleToString } from '../utils.js'

    type Props = WithStyle<HTMLAnchorAttributes> & {
        href: string
        pX?: number
        pY?: number
    }

    let {
        href = '',
        target = '_blank',
        pX = 0,
        pY = 0,
        style = {},
        class: className,
        children,
        ...rest
    }: Props = $props()

    const textRaise = $derived(pxToPt((pY * 2).toString()))

    const buttonStyle = $derived({
        ...style,
        pX,
        pY,
        lineHeight: '100%',
        textDecoration: 'none',
        display: 'inline-block',
        maxWidth: '100%',
        padding: `${pY}px ${pX}px`,
    })

    const buttonTextStyle = $derived({
        ...style,
        pX,
        pY,
        maxWidth: '100%',
        display: 'inline-block',
        lineHeight: '120%',
        textDecoration: 'none',
        textTransform: 'none',
        msoPaddingAlt: '0px',
        msoTextRaise: pxToPt(pY.toString()),
    })
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- links in an email are absolute -->
<a {...rest} {href} {target} style={styleToString(buttonStyle)} class={className}>
    <span>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- Outlook conditional comment, which Svelte would drop from the markup -->
        {@html `<!--[if mso]><i style="letter-spacing: ${pX}px;mso-font-width:-100%;mso-text-raise:${textRaise}" hidden>&nbsp;</i><![endif]-->`}
    </span>
    <span style={styleToString(buttonTextStyle)}>
        {@render children?.()}
    </span>
    <span>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- Outlook conditional comment, which Svelte would drop from the markup -->
        {@html `<!--[if mso]><i style="letter-spacing: ${pX}px;mso-font-width:-100%" hidden>&nbsp;</i><![endif]-->`}
    </span>
</a>
