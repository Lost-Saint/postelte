import { expect, test } from 'vitest'
import { render } from '../src/lib/index.js'
import Attributes from './templates/Attributes.svelte'
import Fragment from './templates/Fragment.svelte'
import Full from './templates/Full.svelte'
import Throws from './templates/Throws.svelte'

const html = await render({ template: Full, props: { name: 'Ada' } })

test('leaves out everything Svelte adds for hydration, but keeps the Outlook comments', () => {
    expect(html.match(/<!--(?!\[if mso\]).*?-->/g)).toBeNull()
    expect(html).not.toContain('__e=event')
    expect(html.match(/<!--\[if mso\]>/g)).toHaveLength(2)
})

test('passes attributes on to the element of every component', async () => {
    const attributes = await render({ template: Attributes })
    expect(attributes.match(/ class="c"/g)).toHaveLength(17)
    expect(attributes.match(/ data-test="yes"/g)).toHaveLength(17)
    expect(attributes).toMatch(/<img[^>]* width="96" height="30"/)
    expect(attributes).toMatch(/<html[^>]* dir="rtl"/)
    expect(attributes).toMatch(/<td[^>]* align="right"/)
    expect(attributes).toMatch(/<a[^>]* rel="nofollow"/)
})

test('never writes a missing value', () => {
    expect(html).not.toMatch(/undefined|null|NaN/)
})

test('puts the preview title and the font in the head', () => {
    const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>'))
    expect(head).toContain('<title>Hello</title>')
    expect(head).toContain("mso-font-alt:'Arial';src:url(https://a.test/i.woff2) format('woff2');")
    expect(head).toContain("*{font-family:'Inter',Arial,sans-serif;}")
})

test('adds a head to a template without one', async () => {
    const title = '<head><title>$&amp; title</title></head>'
    expect(await render({ template: Fragment, props: { html: true } })).toContain(
        `<html lang="nl">${title}`,
    )
    expect(await render({ template: Fragment })).toContain(`transitional.dtd">${title}`)
})

test('leaves out the script that logs invalid nesting during development', async () => {
    expect(await render({ template: Fragment, props: { html: true } })).not.toContain('<script')
})

test('puts body styles on the cell, for Yahoo and AOL', () => {
    expect(html).toContain(
        '<body dir="ltr" lang="en" style="background-color:#eee;margin:0;padding:0;">',
    )
    expect(html).toContain(
        '<td dir="ltr" lang="en" style="background-color:#eee;margin:8px;padding:4px;">',
    )
})

test('puts the padding of containers and sections on the cell', () => {
    expect(html).toMatch(
        /<table[^>]* style="max-width:37.5em;width:500px;"><tbody><tr><td style="padding:20px;">/,
    )
    expect(html).toMatch(/<table[^>]* class="box"><tbody><tr><td style="padding-top:5px;">/)
})

test('applies every margin of a heading', () => {
    expect(html).toContain('<h2 style="margin-top:10px;margin-bottom:20px;">Hi Ada</h2>')
})

test('writes the margin of text for each side', () => {
    expect(html).toContain(
        'margin:0 4px;margin-top:0;margin-right:4px;margin-bottom:0;margin-left:4px;',
    )
})

test('pads a button in Outlook too', () => {
    expect(html).toContain(
        'padding-top:12px;padding-right:20px;padding-bottom:12px;padding-left:20px;',
    )
    expect(html).toContain(
        '<i style="mso-font-width:500%;mso-text-raise:18px;" hidden>&#8202;&#8202;</i>',
    )
    expect(html).toContain('mso-text-raise:9px;')
})

test('accepts a preview of any length', async () => {
    const long = await render({ template: Full, props: { name: 'Ada', preview: 'x'.repeat(500) } })
    expect(long).toContain(`<title>${'x'.repeat(200)}</title>`)
    expect(long).not.toContain('x'.repeat(201))
})

test('renders plain text without the preview, with columns apart', async () => {
    const text = await render({
        template: Full,
        props: { name: 'Ada' },
        options: { plainText: true },
    })
    expect(text).toBe('HI ADA\n\nLeft\nRight\n\nRun bun\n\nGo [https://a.test]')
})

test('passes options on to the plain text converter', async () => {
    const text = await render({
        template: Full,
        props: { name: 'Ada' },
        options: {
            plainText: true,
            textOptions: { selectors: [{ selector: 'a', options: { ignoreHref: true } }] },
        },
    })
    expect(text).toBe('HI ADA\n\nLeft\nRight\n\nRun bun\n\nGo')
})

test('checks the props of a template', () => {
    // @ts-expect-error `name` is required
    const withoutProps = () => render({ template: Full })
    // @ts-expect-error `name` is a string
    const withWrongProps = () => render({ template: Full, props: { name: 1 } })
    const options = { textOptions: {} }
    // @ts-expect-error `textOptions` needs `plainText`
    const withoutPlainText = () => render({ template: Full, props: { name: '' }, options })
    expect([withoutProps, withWrongProps, withoutPlainText]).toHaveLength(3)
})

test('rejects when a template throws', async () => {
    await expect(render({ template: Throws })).rejects.toThrow('no template')
})
