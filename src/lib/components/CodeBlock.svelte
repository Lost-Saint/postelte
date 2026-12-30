<script lang="ts">
    import type { LanguageRegistration, ThemeRegistration } from 'shiki/core'
    import type { HTMLAttributes } from 'svelte/elements'
    import { highlight } from '../highlight.js'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = Omit<WithStyle<HTMLAttributes<HTMLPreElement>>, 'children' | 'lang'> & {
        code: string
        /** A theme from `shiki/themes`. */
        theme: ThemeRegistration
        /** A language from `shiki/langs`. Without one, the code is not highlighted. */
        lang?: LanguageRegistration[] | undefined
        lineNumbers?: boolean
    }

    let { code, theme, lang, lineNumbers = false, style = {}, ...rest }: Props = $props()

    const highlighted = $derived(highlight(code.replace(/\r?\n$/, ''), theme, lang))

    const preStyle = $derived({
        color: highlighted.color,
        backgroundColor: highlighted.background,
        fontFamily: 'Menlo,Monaco,Consolas,monospace',
        fontSize: '14px',
        lineHeight: '1.5',
        margin: '16px 0',
        padding: '16px',
        borderRadius: '4px',
        whiteSpace: 'pre-wrap',
        wordWrap: 'break-word',
        ...style,
    })

    // Padded with spaces, because Outlook on Windows ignores the width of a span.
    const numberWidth = $derived(String(highlighted.lines.length).length)
</script>

<!-- One line, because every space in a `pre` shows. A line ends with `br`, as some senders drop newlines. -->
<!-- dprint-ignore -->
<pre
    {...rest}
    style={styleToString(preStyle)}
><code style="font-family:inherit;">{#each highlighted.lines as line, index (line)}{#if index > 0}<br />{/if}{#if lineNumbers}<span data-skip-in-text="true" style="opacity:0.5;">{`${index + 1}`.padStart(numberWidth)} </span>{/if}{#each line as token (token)}{#if Object.keys(token.style).length > 0}<span style={styleToString(token.style)}>{token.text}</span>{:else}{token.text}{/if}{/each}{/each}</code></pre>
