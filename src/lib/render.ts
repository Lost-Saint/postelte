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
    const { body } = renderComponent(template as Component, { props: props ?? {} })
    const markup = removeHydrationCode(body)

    if (options?.plainText) {
        return renderAsPlainText(markup)
    }
    const document = `${doctype}${markup}`
    return options?.pretty ? pretty(document) : document
}

/**
 * Svelte marks server-rendered HTML so that a browser can hydrate it: comments such as
 * `<!--[-->` and `<!---->`, and inline handlers on images. An email is never hydrated.
 * Outlook's `<!--[if mso]>` comments do not match and stay.
 */
const removeHydrationCode = (markup: string) =>
    markup
        .replace(/<!--(?:\[[!?]?-?\d*|\]|\$?\w*)-->/g, '')
        .replace(/ on(?:load|error)="this\.__e=event"/g, '')

const renderAsPlainText = (markup: string) => {
    // Svelte trims the whitespace between cells, which would join their text together.
    return convert(markup.replaceAll('</td>', '</td> '), {
        selectors: [
            { selector: 'img', format: 'skip' },
            { selector: '#__svelte-email-preview', format: 'skip' },
        ],
    })
}
