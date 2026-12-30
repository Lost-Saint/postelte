import { resolve } from '$app/paths'
import type { RouteId } from '$app/types'

/** A docs page. SvelteKit generates `RouteId` from the routes, so a link to a missing page does not compile. */
export type DocsPath = Extract<RouteId, `/docs/${string}`>

/**
 * The address of a docs page. `resolve` takes one argument list per route, and TypeScript cannot match a
 * union against more than 25 of those. No docs route has parameters, so one of them can stand in for all.
 */
export const docsHref = (path: DocsPath) => resolve(path as '/docs/overview/postelte')

export interface DocsLink {
    title: string
    path: DocsPath
}

export interface DocsSection {
    title: string
    links: readonly DocsLink[]
}

/** The sidebar, in reading order. */
export const sections: readonly DocsSection[] = [
    {
        title: 'Overview',
        links: [{ title: 'Postelte', path: '/docs/overview/postelte' }],
    },
    {
        title: 'Getting Started',
        links: [
            { title: 'Installation', path: '/docs/getting-started/installation' },
            { title: 'Usage', path: '/docs/getting-started/usage' },
            { title: 'Preview', path: '/docs/getting-started/preview' },
        ],
    },
    {
        title: 'Components',
        links: [
            { title: 'HTML', path: '/docs/components/HTML' },
            { title: 'Head', path: '/docs/components/head' },
            { title: 'Body', path: '/docs/components/body' },
            { title: 'Button', path: '/docs/components/button' },
            { title: 'Container', path: '/docs/components/container' },
            { title: 'Row', path: '/docs/components/row' },
            { title: 'Column', path: '/docs/components/column' },
            { title: 'Section', path: '/docs/components/section' },
            { title: 'Heading', path: '/docs/components/heading' },
            { title: 'Hr', path: '/docs/components/hr' },
            { title: 'Image', path: '/docs/components/image' },
            { title: 'Link', path: '/docs/components/link' },
            { title: 'Preview', path: '/docs/components/preview' },
            { title: 'Text', path: '/docs/components/text' },
            { title: 'Code Inline', path: '/docs/components/code-inline' },
            { title: 'Code Block', path: '/docs/components/code-block' },
            { title: 'Markdown', path: '/docs/components/markdown' },
            { title: 'Font', path: '/docs/components/font' },
        ],
    },
    {
        title: 'Utilities',
        links: [{ title: 'Render', path: '/docs/utilities/render' }],
    },
    {
        title: 'Integrations',
        links: [
            { title: 'Overview', path: '/docs/integrations/overview' },
            { title: 'Send email using Resend', path: '/docs/integrations/resend' },
            { title: 'Send email using Nodemailer', path: '/docs/integrations/nodemailer' },
            { title: 'Send email using SendGrid', path: '/docs/integrations/sendgrid' },
            { title: 'Send email using Postmark', path: '/docs/integrations/postmark' },
            { title: 'Send email using AWS SES', path: '/docs/integrations/aws-ses' },
        ],
    },
    {
        title: 'Examples',
        links: [
            { title: 'Airbnb Review Notification', path: '/docs/examples/airbnb-review' },
            { title: 'Apple Receipt', path: '/docs/examples/apple-receipt' },
        ],
    },
]

const pages = sections.flatMap((section) =>
    section.links.map((link) => ({ ...link, section: section.title }))
)

export type DocsPage = (typeof pages)[number]

export interface DocsPosition {
    current: DocsPage
    previous: DocsPage | undefined
    next: DocsPage | undefined
}

/** Finds the page of a route with its neighbours, or `undefined` outside the docs. */
export const findPage = (route: RouteId | null): DocsPosition | undefined => {
    const index = pages.findIndex((page) => page.path === route)
    const current = pages[index]
    return current && { current, previous: pages[index - 1], next: pages[index + 1] }
}
