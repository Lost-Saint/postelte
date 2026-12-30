import {
    createHighlighterCoreSync,
    getTokenStyleObject,
    type HighlighterCore,
    type LanguageRegistration,
    type ThemeRegistration,
} from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

export interface CodeToken {
    text: string
    /** Only what differs from the code around it, because Gmail cuts off large emails. */
    style: Record<string, string>
}

export interface HighlightedCode {
    lines: CodeToken[][]
    color: string | undefined
    background: string | undefined
}

// Loading a theme or a language takes far longer than using it.
const highlighters = new WeakMap<ThemeRegistration, HighlighterCore>()

const highlighterFor = (theme: ThemeRegistration) => {
    const existing = highlighters.get(theme)
    if (existing) return existing

    const highlighter = createHighlighterCoreSync({
        themes: [theme],
        langs: [],
        engine: createJavaScriptRegexEngine({ forgiving: true }),
    })
    highlighters.set(theme, highlighter)
    return highlighter
}

/** Splits code into colored tokens. `lang` is a module of `shiki/langs`: the language, after those it embeds. */
export const highlight = (
    code: string,
    theme: ThemeRegistration,
    lang: LanguageRegistration[] = [],
): HighlightedCode => {
    const highlighter = highlighterFor(theme)
    const name = lang.at(-1)?.name ?? 'text'
    if (name !== 'text' && !highlighter.getLoadedLanguages().includes(name)) {
        highlighter.loadLanguageSync(lang)
    }

    const [themeName = 'none'] = highlighter.getLoadedThemes()
    const { tokens, fg, bg } = highlighter.codeToTokens(code, { lang: name, theme: themeName })

    const lines = tokens.map((line) =>
        line.map((token) => {
            const { color, ...style } = getTokenStyleObject(token)
            const isVisible = token.content.trim() !== ''
            return {
                text: token.content,
                style: isVisible && color && color.toLowerCase() !== fg?.toLowerCase()
                    ? { color, ...style }
                    : style,
            }
        })
    )
    return { lines, color: fg, background: bg }
}
