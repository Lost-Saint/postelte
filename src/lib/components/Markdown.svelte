<script lang="ts">
    import type { Token } from 'marked'
    import type { Snippet } from 'svelte'
    import type { HTMLAttributes } from 'svelte/elements'
    import {
        defaultStyles,
        escapeText,
        headingElement,
        knownTokens,
        linkAddress,
        type MarkdownElement,
        type MarkdownStyles,
        parseMarkdown,
        plainText,
    } from '../markdown.js'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = Omit<WithStyle<HTMLAttributes<HTMLDivElement>>, 'children'> & {
        source: string
        /** Styles by HTML element, added to the default ones. */
        styles?: MarkdownStyles
        /** Renders HTML in the source instead of showing it as text. Only for a source you trust. */
        allowHtml?: boolean
        /** Renders the fenced code blocks, for example with `CodeBlock`. */
        codeBlock?: Snippet<[{ code: string; lang: string | undefined }]>
    }

    let { source, styles = {}, allowHtml = false, codeBlock, style = {}, ...rest }: Props = $props()

    const css = (element: MarkdownElement) =>
        styleToString({ ...defaultStyles[element], ...styles[element] }) || undefined
</script>

<!-- eslint-disable svelte/no-at-html-tags -- `escapeText` escapes the text, and HTML only passes with `allowHtml` -->
<!-- eslint-disable svelte/no-navigation-without-resolve -- links in an email are absolute -->
{#snippet render(tokens: Token[])}
    {#each knownTokens(tokens) as token (token)}
        {#if token.type === 'text'}
            {#if token.tokens}
                {@render render(token.tokens)}
            {:else}
                {@html allowHtml && token.escaped ? token.text : escapeText(token.text)}
            {/if}
        {:else if token.type === 'escape'}
            {token.text}
        {:else if token.type === 'html'}
            {#if allowHtml}{@html token.text}{:else}{token.text}{/if}
        {:else if token.type === 'paragraph'}
            <p style={css('p')}>{@render render(token.tokens)}</p>
        {:else if token.type === 'heading'}
            <svelte:element
                this={headingElement(token.depth)}
                style={css(headingElement(token.depth))}
            >
                {@render render(token.tokens)}
            </svelte:element>
        {:else if token.type === 'strong'}
            <strong style={css('strong')}>{@render render(token.tokens)}</strong>
        {:else if token.type === 'em'}
            <em style={css('em')}>{@render render(token.tokens)}</em>
        {:else if token.type === 'del'}
            <del style={css('del')}>{@render render(token.tokens)}</del>
        {:else if token.type === 'codespan'}
            <code style={css('code')}>{token.text}</code>
        {:else if token.type === 'code'}
            {#if codeBlock}
                {@render codeBlock({ code: token.text, lang: token.lang?.split(/\s/)[0] || undefined })}
            {:else}
                <pre style={css('pre')}><code style="font-family:inherit;">{token.text}</code></pre>
            {/if}
        {:else if token.type === 'link'}
            <a
                href={linkAddress(token.href)}
                title={token.title}
                target="_blank"
                style={css('a')}
            >
                {@render render(token.tokens)}
            </a>
        {:else if token.type === 'image'}
            <img
                src={linkAddress(token.href)}
                alt={plainText(token.tokens)}
                title={token.title}
                style={css('img')}
            />
        {:else if token.type === 'blockquote'}
            <blockquote style={css('blockquote')}>{@render render(token.tokens)}</blockquote>
        {:else if token.type === 'list'}
            <svelte:element
                this={token.ordered ? 'ol' : 'ul'}
                start={token.start === '' || token.start === 1 ? undefined : token.start}
                style={css(token.ordered ? 'ol' : 'ul')}
            >
                {#each token.items as item (item)}
                    <li style={css('li')}>{@render render(item.tokens)}</li>
                {/each}
            </svelte:element>
        {:else if token.type === 'checkbox'}
            {token.checked ? '☑ ' : '☐ '}
        {:else if token.type === 'table'}
            <table data-text-format="dataTable" style={css('table')}>
                <thead>
                    <tr style={css('tr')}>
                        {#each token.header as cell (cell)}
                            <th align={cell.align} style={css('th')}>
                                {@render render(cell.tokens)}
                            </th>
                        {/each}
                    </tr>
                </thead>
                <tbody>
                    {#each token.rows as row (row)}
                        <tr style={css('tr')}>
                            {#each row as cell (cell)}
                                <td align={cell.align} style={css('td')}>
                                    {@render render(cell.tokens)}
                                </td>
                            {/each}
                        </tr>
                    {/each}
                </tbody>
            </table>
        {:else if token.type === 'hr'}
            <hr style={css('hr')} />
        {:else if token.type === 'br'}
            <br />
        {/if}
    {/each}
{/snippet}

<div {...rest} style={styleToString(style) || undefined}>
    {@render render(parseMarkdown(source))}
</div>
