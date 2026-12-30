import { code_blocks } from '@mdsvex/plugin-code-blocks'
import adapter from '@sveltejs/adapter-vercel'
import { sveltekit } from '@sveltejs/kit/vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { mdsvex } from 'mdsvex'
import icons from 'unplugin-icons/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
    plugins: [
        icons({ compiler: 'svelte' }),
        mdsvex({ extensions: ['.md'], heading_ids: true, plugins: [code_blocks()] }),
        sveltekit({
            extensions: ['.svelte', '.md'],
            compilerOptions: {
                // Lets email templates load data with `await`.
                experimental: { async: true },
                // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
                runes: ({ filename }) =>
                    filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
            },
            adapter: adapter(),
        }),
    ],
    test: {
        // Apps can use the library with or without async Svelte, so every test runs with it as well.
        // The tests cover the library, so they leave out the plugins of the docs site.
        projects: [
            {
                extends: false,
                plugins: [svelte()],
                test: {
                    name: 'sync',
                    include: ['tests/**/*.test.ts'],
                    exclude: ['tests/async.test.ts'],
                },
            },
            {
                extends: false,
                plugins: [svelte({ compilerOptions: { experimental: { async: true } } })],
                test: { name: 'async', include: ['tests/**/*.test.ts'] },
            },
        ],
    },
})
