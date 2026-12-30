import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vitest/config'

// Apps can use the library with or without async Svelte, so every test runs with it as well.
export default defineConfig({
    test: {
        projects: [
            {
                plugins: [svelte()],
                test: {
                    name: 'sync',
                    include: ['tests/**/*.test.ts'],
                    exclude: ['tests/async.test.ts'],
                },
            },
            {
                plugins: [svelte({ compilerOptions: { experimental: { async: true } } })],
                test: { name: 'async', include: ['tests/**/*.test.ts'] },
            },
        ],
    },
})
