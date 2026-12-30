<script lang="ts">
    type FallbackFont =
        | 'Arial'
        | 'Helvetica'
        | 'Verdana'
        | 'Georgia'
        | 'Times New Roman'
        | 'serif'
        | 'sans-serif'
        | 'monospace'
        | 'cursive'
        | 'fantasy'

    interface Props {
        /** One font. Its replacements go in `fallbackFontFamily`. */
        fontFamily: string
        /** Used where the font is missing, in order of preference. Outlook only uses the first. */
        fallbackFontFamily: FallbackFont | [FallbackFont, ...FallbackFont[]]
        /** For the clients that load fonts, see https://www.caniemail.com/features/css-at-font-face/ */
        webFont?: {
            url: string
            format: 'woff' | 'woff2' | 'truetype' | 'opentype' | 'embedded-opentype' | 'svg'
        }
        fontStyle?: 'normal' | 'italic' | 'oblique'
        fontWeight?: number | 'normal' | 'bold'
    }

    let { fontFamily, fallbackFontFamily, webFont, fontStyle = 'normal', fontWeight = 400 }: Props =
        $props()

    const fallbacks = $derived(
        typeof fallbackFontFamily === 'string' ? [fallbackFontFamily] as const : fallbackFontFamily,
    )
    const source = $derived(webFont ? `src:url(${webFont.url}) format('${webFont.format}');` : '')
    const css = $derived(
        `@font-face{font-family:'${fontFamily}';font-style:${fontStyle};font-weight:${fontWeight};mso-font-alt:'${
            fallbacks[0]
        }';${source}}*{font-family:'${fontFamily}',${
            fallbacks.join(',')
        };}pre,code{font-family:monospace;}pre *,code *{font-family:inherit;}`,
    )

    // Svelte would scope the rules of a style element in the markup, and tools would read a literal tag as one.
    const tag = 'style'
    const styleElement = $derived(`<${tag}>${css}</${tag}>`)
</script>

<svelte:head>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- built from the props above -->
    {@html styleElement}
</svelte:head>
