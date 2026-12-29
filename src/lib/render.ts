import { convert } from 'html-to-text'
import pretty from 'pretty'
import type { Component } from 'svelte'
import { render as renderComponent } from 'svelte/server'

const doctype =
    '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">'

export interface RenderOptions {
    plainText?: boolean
    pretty?: boolean
}

/** `props` may be left out only when the template has no required props. */
export type RenderInput<Props extends Record<string, unknown>> =
    & { template: Component<Props>; options?: RenderOptions }
    & (Record<never, never> extends Props ? { props?: Props } : { props: Props })

export const render = <Props extends Record<string, unknown>>(
    { template, props, options }: RenderInput<Props>,
): string => {
    // `RenderInput` has already matched the props to the template. Svelte's own overloads
    // cannot follow that through a generic, so the pair is widened here.
    const { head, body } = renderComponent(template as Component, { props: props ?? {} })

    if (options?.plainText) {
        return renderAsPlainText(removeHydrationCode(body))
    }
    const document = `${doctype}${addToHead(removeHydrationCode(body), removeHydrationCode(head))}`
    return options?.pretty ? pretty(document) : document
}

/** Puts what the template rendered with `<svelte:head>` in the head of the email, adding one if it has none. */
const addToHead = (markup: string, head: string) => {
    if (!head) return markup
    if (markup.includes('</head>')) return markup.replace('</head>', () => `${head}</head>`)
    return markup.replace(/<html\b[^>]*>|^/, (start) => `${start}<head>${head}</head>`)
}

/**
 * Svelte marks server-rendered HTML so that a browser can hydrate it: comments such as
 * `<!--[-->` and `<!---->`, and inline handlers on images. An email is never hydrated.
 * During development it also adds a script that logs invalid nesting.
 * Outlook's `<!--[if mso]>` comments do not match and stay.
 */
const removeHydrationCode = (markup: string) =>
    markup
        .replace(/<!--(?:\[[!?]?-?\d*|\]|\$?\w*)-->/g, '')
        .replace(/<script>console\.error\("node_invalid_placement_ssr:.*?<\/script>/g, '')
        .replace(/ on(?:load|error)="this\.__e=event"/g, '')

const renderAsPlainText = (markup: string) =>
    convert(markup, {
        selectors: [
            { selector: 'img', format: 'skip' },
            { selector: '#__svelte-email-preview', format: 'skip' },
            // Without this, the text of neighbouring columns runs together on one line.
            ...['td', 'th'].map((selector) => ({
                selector,
                format: 'block',
                options: { leadingLineBreaks: 1, trailingLineBreaks: 1 },
            })),
        ],
    })
