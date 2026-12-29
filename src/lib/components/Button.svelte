<script lang="ts">
    import type { HTMLAnchorAttributes } from 'svelte/elements'
    import { pxToPt, resolveSides, toPx } from '../box.js'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = WithStyle<HTMLAnchorAttributes> & { href: string }

    let { href, target = '_blank', style = {}, children, ...rest }: Props = $props()

    // A padding that only the email client can resolve, such as `calc()`, stays as it was written.
    const padding = $derived.by(() => {
        const { top, right, bottom, left } = resolveSides(style, 'padding')
        return { top: toPx(top), right: toPx(right), bottom: toPx(bottom), left: toPx(left) }
    })

    const px = (length: number | undefined) => length === undefined ? undefined : `${length}px`

    const buttonStyle = $derived({
        lineHeight: '100%',
        textDecoration: 'none',
        display: 'inline-block',
        maxWidth: '100%',
        msoPaddingAlt: '0px',
        ...style,
        paddingTop: px(padding.top),
        paddingRight: px(padding.right),
        paddingBottom: px(padding.bottom),
        paddingLeft: px(padding.left),
    })

    const textStyle = $derived({
        maxWidth: '100%',
        display: 'inline-block',
        lineHeight: '120%',
        msoPaddingAlt: '0px',
        msoTextRaise: `${pxToPt(padding.bottom ?? 0)}px`,
    })

    /**
     * Outlook ignores the padding of links, so hair spaces stand in for it. One is about 1px wide,
     * and `mso-font-width` stretches it by at most 500%, so a wider padding takes more spaces.
     */
    const outlookSpace = (width: number, extraStyle = '', end = '') => {
        const count = Math.ceil(width / 10)
        const stretch = count === 0 ? 0 : (width / count / 2) * 100
        return `<!--[if mso]><i style="mso-font-width:${stretch}%;${extraStyle}" hidden>${
            '&#8202;'.repeat(count)
        }${end}</i><![endif]-->`
    }

    const textRaise = $derived(pxToPt((padding.top ?? 0) + (padding.bottom ?? 0)))
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- links in an email are absolute -->
<a {...rest} {href} {target} style={styleToString(buttonStyle)}>
    <span>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- Outlook conditional comment, which Svelte would drop from the markup -->
        {@html outlookSpace(padding.left ?? 0, `mso-text-raise:${textRaise}px;`)}
    </span>
    <span style={styleToString(textStyle)}>
        {@render children?.()}
    </span>
    <span>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- Outlook conditional comment, which Svelte would drop from the markup -->
        {@html outlookSpace(padding.right ?? 0, '', '&#8203;')}
    </span>
</a>
