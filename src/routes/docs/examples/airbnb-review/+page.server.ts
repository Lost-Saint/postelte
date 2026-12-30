import { render } from '#lib'
import Email from './Email.svelte'

export async function load() {
    const [html, plainText] = await Promise.all([
        render({ template: Email, options: { pretty: true } }),
        render({ template: Email, options: { plainText: true } }),
    ])

    return { html, plainText }
}
