import type { StandardProperties } from 'csstype'
import { Marked, type MarkedToken, type Token } from 'marked'

// Ported from react-email (MIT, see THIRD_PARTY_LICENSES.md): the default styles.

const heading = (fontSize: string) => ({ fontWeight: 500, paddingTop: '20px', fontSize })

const code = {
    color: '#212529',
    fontSize: '87.5%',
    background: '#f8f8f8',
    fontFamily: 'SFMono-Regular,Menlo,Monaco,Consolas,monospace',
    wordWrap: 'break-word',
} satisfies StandardProperties

const ELEMENTS = [
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'p',
    'a',
    'strong',
    'em',
    'del',
    'code',
    'pre',
    'blockquote',
    'ul',
    'ol',
    'li',
    'img',
    'hr',
    'table',
    'tr',
    'th',
    'td',
] as const

export type MarkdownElement = typeof ELEMENTS[number]

/** The style of each HTML element that Markdown turns into. */
export type MarkdownStyles = Partial<Record<MarkdownElement, StandardProperties>>

export const defaultStyles: MarkdownStyles = {
    h1: heading('2.5rem'),
    h2: heading('2rem'),
    h3: heading('1.75rem'),
    h4: heading('1.5rem'),
    h5: heading('1.25rem'),
    h6: heading('1rem'),
    a: { color: '#007bff', textDecoration: 'underline' },
    code,
    pre: { ...code, padding: '10px', marginBottom: '20px', whiteSpace: 'pre-wrap' },
    blockquote: {
        background: '#f9f9f9',
        borderLeft: '10px solid #ccc',
        margin: '1.5em 10px',
        padding: '1em 10px',
    },
}

// An instance of its own, so that extensions an app adds to the global `marked` do not reach emails.
const marked = new Marked()

/** Leaves out the tokens of extensions, which `marked` types as anything. */
export const knownTokens = (tokens: Token[]) => tokens.filter(isKnownToken)

const KNOWN_TYPES = {
    blockquote: true,
    br: true,
    checkbox: true,
    code: true,
    codespan: true,
    def: true,
    del: true,
    em: true,
    escape: true,
    heading: true,
    hr: true,
    html: true,
    image: true,
    link: true,
    list: true,
    list_item: true,
    paragraph: true,
    space: true,
    strong: true,
    table: true,
    text: true,
} satisfies Record<MarkedToken['type'], true>

const isKnownToken = (token: Token): token is MarkedToken => token.type in KNOWN_TYPES

export const parseMarkdown = (source: string) => marked.lexer(source)

const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const

export const headingElement = (depth: number) => HEADINGS[depth - 1] ?? 'h6'

const ESCAPES: Record<string, string> = { '<': '&lt;', '>': '&gt;', '"': '&quot;', '&': '&amp;' }

/** Escapes text for HTML, but keeps character references such as `&copy;`, which Markdown allows. */
export const escapeText = (text: string) =>
    text.replace(
        /[<>"]|&(?!#\d{1,7};|#x[\da-f]{1,6};|\w+;)/gi,
        (character) => ESCAPES[character] ?? character,
    )

/** The address for an attribute, or `undefined` for one that runs code. */
export const linkAddress = (href: string) => {
    const address = href.replaceAll('&amp;', '&')
    // Browsers skip control characters and spaces when they read the scheme.
    const compact = [...address].filter((character) => character > ' ').join('')
    return /^(?:javascript|vbscript|data):/i.test(compact) ? undefined : address
}

/** The text of tokens without their formatting, for the `alt` of an image. */
export const plainText = (tokens: Token[]): string =>
    knownTokens(tokens)
        .map((token) => {
            if ('tokens' in token && token.tokens) return plainText(token.tokens)
            return 'text' in token ? token.text : ''
        })
        .join('')
