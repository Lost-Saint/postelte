<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let {
        dir = 'ltr',
        lang = 'en',
        style = {},
        children,
        ...rest
    }: WithStyle<HTMLAttributes<HTMLBodyElement>> = $props()

    // Yahoo and AOL drop the styles of the body, so the cell inside carries them. The body keeps
    // its background, and loses the spacing that would otherwise be added to that of the cell.
    const bodyStyle = $derived({
        background: style.background,
        backgroundColor: style.backgroundColor,
        ...Object.fromEntries(
            Object.keys(style)
                .filter((property) => /^(?:margin|padding)/.test(property))
                .map((property) => [property, 0]),
        ),
    })
</script>

<!-- eslint-disable-next-line svelte/no-raw-special-elements -- the email needs its own body element -->
<body {...rest} {dir} {lang} style={styleToString(bodyStyle) || undefined}>
    <table
        align="center"
        width="100%"
        border={0}
        cellpadding={0}
        cellspacing={0}
        role="presentation"
    >
        <tbody>
            <tr>
                <td {dir} {lang} style={styleToString(style) || undefined}>
                    {@render children?.()}
                </td>
            </tr>
        </tbody>
    </table>
</body>
