import { code_blocks } from '@mdsvex/plugin-code-blocks'
import adapter from '@sveltejs/adapter-auto'
import { sveltekit } from '@sveltejs/kit/vite'
import { mdsvex } from 'mdsvex'
import icons from 'unplugin-icons/vite'
import { defineConfig } from 'vite'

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
})
