import typescript from 'shiki/langs/typescript.mjs'
import githubDark from 'shiki/themes/github-dark.mjs'
import githubLight from 'shiki/themes/github-light.mjs'
import type { ComponentProps } from 'svelte'
import { expect, test } from 'vitest'
import { CodeBlock, Markdown, render } from '../src/lib/index.js'
import Content from './templates/Content.svelte'

type MarkdownProps = Omit<ComponentProps<typeof Markdown>, 'source'>

const strip = (html: string) => html.slice(html.indexOf('>') + 1)
const markdown = async (source: string, props: MarkdownProps = {}) =>
    strip(await render({ template: Markdown, props: { source, ...props } }))
/** The same without styles, to compare the structure. */
const structure = async (source: string, props: MarkdownProps = {}) =>
    (await markdown(source, props)).replace(/ style="[^"]*"/g, '')
const code = async (props: ComponentProps<typeof CodeBlock>) =>
    strip(await render({ template: CodeBlock, props }))
const visible = (html: string) => html.replace(/<br\/?>/g, '\n').replace(/<[^>]*>/g, '')

const text = (source: string) =>
    render({ template: Markdown, props: { source }, options: { plainText: true } })

test('keeps the spaces around inline Markdown', async () => {
    expect(await structure('a **b** _c_, ~~d~~ `e` [f](https://a.test)!')).toBe(
        '<div><p>a <strong>b</strong> <em>c</em>, <del>d</del> <code>e</code> <a href="https://a.test" target="_blank">f</a>!</p></div>',
    )
})

test('renders lists, tasks, quotes and breaks', async () => {
    expect(await structure('3. a\n4. b\n   - c')).toBe(
        '<div><ol start="3"><li>a</li><li>b<ul><li>c</li></ul></li></ol></div>',
    )
    expect(await structure('- [x] a\n- [ ] b')).toBe('<div><ul><li>☑ a</li><li>☐ b</li></ul></div>')
    expect(await structure('- [x] a\n\n- [ ] b')).toContain('<li><p>☑ a</p></li>')
    expect(await structure('> a  \n> b\n\n---')).toMatch(
        /^<div><blockquote><p>a<br ?\/?>b<\/p><\/blockquote>\s*<hr ?\/?><\/div>$/,
    )
})

test('renders tables, also as plain text', async () => {
    const table = '| Tea | Price |\n| --- | ---: |\n| Green | 4 |'
    expect(await structure(table)).toContain(
        '<th>Tea</th><th align="right">Price</th></tr></thead><tbody><tr><td>Green</td><td align="right">4</td>',
    )
    expect(await text(table)).toMatch(/^TEA +PRICE\nGreen +4$/)
})

test('shows HTML as text, unless it is allowed', async () => {
    const source = 'a <b onclick="x()">b</b>\n\n<script>x("<p>")</script>'
    const escaped = await structure(source)
    expect(escaped).not.toMatch(/<(?!\/?(?:div|p)>)/)
    expect(escaped).toContain('&lt;script>')
    expect(await structure(source, { allowHtml: true })).toContain('a <b onclick="x()">b</b>')
})

test('escapes text once', async () => {
    expect(await structure('AT&T &copy; &amp; 1 < 2 \\<i\\> "q"')).toBe(
        '<div><p>AT&amp;T &copy; &amp; 1 &lt; 2 &lt;i> &quot;q&quot;</p></div>',
    )
    expect(await structure('`<b> &amp;`')).toContain('<code>&lt;b> &amp;amp;</code>')
})

test('leaves out addresses that run code', async () => {
    const source = '[a](javascript:x) [b](<java\tscript:x>) ![c](data:x) [d](/p?a=1&amp;b=2)'
    const html = await structure(source)
    expect(html).not.toMatch(/script:|data:/)
    expect(html).toContain('href="/p?a=1&amp;b=2"')
})

test('uses the text of an image without its formatting', async () => {
    expect(await structure('![a **b**](https://a.test/i.png)')).toContain('alt="a b"')
})

test('adds styles to the default ones', async () => {
    const html = await markdown('# a\n\nb', { styles: { h1: { color: 'red' }, p: { margin: 0 } } })
    expect(html).toContain(
        '<h1 style="font-weight:500;padding-top:20px;font-size:40px;color:red;">',
    )
    expect(html).toContain('<p style="margin:0;">b</p>')
})

test('renders code blocks with a snippet', async () => {
    const source = '```ts title="a"\nlet a\n```'
    expect(await structure(source)).toContain('<pre><code>let a</code></pre>')
    const html = await render({ template: Content, props: { source, highlighted: true } })
    expect(html).toContain('data-lang="ts"')
})

test('highlights code that spans lines, without changing it', async () => {
    const source = 'const a = `x\n  <b>${1}`\n\n// end\n'
    const html = await code({ code: source, lang: typescript, theme: githubLight })
    expect(visible(html)).toBe('const a = `x\n  &lt;b>${1}`\n\n// end')
    expect(html).toMatch(/<span style="color:#[\dA-F]{6};">const<\/span>/i)
    const dark = await code({ code: source, lang: typescript, theme: githubDark })
    expect(visible(dark)).toBe(visible(html))
    expect(dark).not.toBe(html)
})

test('numbers the lines, but not in plain text', async () => {
    const props = { code: 'a\n\nb', theme: githubLight, lineNumbers: true }
    expect(visible(await code(props))).toBe('1 a\n2 \n3 b')
    const ten = await code({ ...props, code: 'a\n'.repeat(10) })
    expect(visible(ten)).toMatch(/^ 1 a\n[^]*\n10 a$/)
    expect(await render({ template: CodeBlock, props, options: { plainText: true } })).toBe(
        'a\n\nb',
    )
})

test('keeps code as it is when it indents the HTML', async () => {
    const props = { code: 'if (a) {\n    b()\n}', theme: githubLight }
    const html = await render({ template: CodeBlock, props, options: { pretty: true } })
    expect(visible(strip(html)).trim()).toBe(props.code)
})
