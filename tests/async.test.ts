import { expect, test } from 'vitest'
import { render } from '../src/lib/index.js'
import Order from './templates/Order.svelte'

const later = (value: string, ms: number) => () =>
    new Promise<string>((resolve) => setTimeout(() => resolve(value), ms))

test('waits for the data of a template', async () => {
    const html = await render({ template: Order, props: { load: later('tea', 5) } })
    expect(html).toContain('>Order: tea, 15</p>')
    expect(html).toContain('>1 tea</p>')
    expect(html).toContain('>2 tea</p>')
    expect(html).not.toMatch(/<!--/)
})

test('leaves out hydration data, but keeps the scripts of the template', async () => {
    const html = await render({ template: Order, props: { load: later('tea', 0) } })
    expect(html).not.toContain('serialized-data')
    expect(html).not.toContain('window.__svelte')
    expect(html.match(/<script.*?<\/script>/g)).toEqual([
        '<script type="application/ld+json">{"@type":"Order"}</script>',
    ])
})

test('keeps emails that render at the same time apart', async () => {
    const texts = await Promise.all(
        ['slow', 'fast'].map((product, index) =>
            render({
                template: Order,
                props: { load: later(product, 10 - index * 9) },
                options: { plainText: true },
            })
        ),
    )
    expect(texts).toEqual([
        'Order: slow, 15\n\n1 slow\n\n2 slow',
        'Order: fast, 15\n\n1 fast\n\n2 fast',
    ])
})

test('rejects when loading fails', async () => {
    const load = () => Promise.reject(new Error('no order'))
    await expect(render({ template: Order, props: { load } })).rejects.toThrow('no order')
})
