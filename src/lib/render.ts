import { convert, type HtmlToTextOptions } from 'html-to-text'
import beautify from 'js-beautify'
import type { Component } from 'svelte'
import { render as renderComponent } from 'svelte/server'

const doctype =
    '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">'

export type RenderOptions =
    | {
        plainText?: false
        /** Indents the HTML, to read it more easily. */
        pretty?: boolean
    }
    | {
        plainText: true
        /** Options of html-to-text, such as `wordwrap`. Its selectors are added to the default ones. */
        textOptions?: HtmlToTextOptions
    }

/** `props` may be left out only when the template has no required props. */
export type RenderInput<Props extends Record<string, unknown>> =
    & { template: Component<Props>; options?: RenderOptions }
    & (Record<never, never> extends Props ? { props?: Props } : { props: Props })

/**
 * Renders a template to the HTML or the plain text of an email.
 *
 * A template can use `await` when the app turns on `experimental.async` in Svelte's compiler options.
 */
export const render = async <Props extends Record<string, unknown>>(
    { template, props, options }: RenderInput<Props>,
): Promise<string> => {
    // `RenderInput` has already matched the props to the template. Svelte's own overloads
    // cannot follow that through a generic, so the pair is widened here.
    const { head, body } = await renderComponent(template as Component, { props: props ?? {} })

    if (options?.plainText) {
        return renderAsPlainText(removeHydrationCode(body), options.textOptions)
    }
    const document = `${doctype}${addToHead(removeHydrationCode(body), removeHydrationCode(head))}`
    return options?.pretty ? indent(document) : document
}

/** Keeps the contents of these elements as they are, because added spaces would show. */
const indent = (markup: string) =>
    beautify.html(markup, {
        unformatted: ['code', 'pre', 'em', 'strong', 'span'],
        indent_inner_html: true,
        indent_size: 2,
    })

/** Puts what the template rendered with `<svelte:head>` in the head of the email, adding one if it has none. */
const addToHead = (markup: string, head: string) => {
    if (!head) return markup
    if (markup.includes('</head>')) return markup.replace('</head>', () => `${head}</head>`)
    return markup.replace(/<html\b[^>]*>|^/, (start) => `${start}<head>${head}</head>`)
}

/**
 * Svelte marks server-rendered HTML so that a browser can hydrate it: comments such as
 * `<!--[-->` and `<!---->`, and inline handlers on images. An email is never hydrated.
 * It also adds scripts, one with the data of `hydratable()`, and one that logs invalid nesting
 * during development. Scripts of the template itself stay, such as JSON-LD for Gmail.
 * Outlook's `<!--[if mso]>` comments do not match and stay.
 */
const removeHydrationCode = (markup: string) =>
    markup
        .replace(/<!--(?:\[[!?]?-?\d*|\]|\$?\w*)-->/g, '')
        .replace(/<script[^>]*>(?:(?!<\/script>)[^])*?window\.__svelte[^]*?<\/script>/g, '')
        .replace(/<script>console\.error\("node_invalid_placement_ssr:.*?<\/script>/g, '')
        .replace(/ on(?:load|error)="this\.__e=event"/g, '')

const renderAsPlainText = (markup: string, options?: HtmlToTextOptions) =>
    convert(markup, {
        ...options,
        selectors: [
            { selector: 'img', format: 'skip' },
            { selector: '#__svelte-email-preview', format: 'skip' },
            { selector: '[data-skip-in-text]', format: 'skip' },
            { selector: '[data-text-format="dataTable"]', format: 'dataTable' },
            // Without this, the text of neighbouring columns runs together on one line.
            ...['td', 'th'].map((selector) => ({
                selector,
                format: 'block',
                options: { leadingLineBreaks: 1, trailingLineBreaks: 1 },
            })),
            ...(options?.selectors ?? []),
        ],
    })
