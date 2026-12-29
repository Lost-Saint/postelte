import { sections } from '#docs/navigation.js'

const origin = 'https://svelte-email.vercel.app'

export function GET() {
    const urls = sections
        .flatMap((section) => section.links)
        .map((link) => `<url><loc>${origin}${link.path}</loc></url>`)
        .join('')

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
        {
            headers: {
                'Cache-Control': 'max-age=0, s-maxage=3600',
                'Content-Type': 'application/xml',
            },
        },
    )
}
