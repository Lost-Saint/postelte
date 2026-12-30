<script lang="ts">
    import { hydratable } from 'svelte'
    import { Body, Head, Html, Text } from '../../src/lib/index.js'

    let { load }: { load: () => Promise<string> } = $props()

    const product = $derived(await load())
    const secret = await hydratable('secret', () => Promise.resolve('serialized-data'))

    const tag = 'script'
    const jsonLd = `<${tag} type="application/ld+json">{"@type":"Order"}</${tag}>`
</script>

<Html>
    <Head>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- a fixed string -->
        {@html jsonLd}
    </Head>
    <Body>
        <Text>Order: {product}, {secret.length}</Text>
        {#each [1, 2] as part (part)}
            <Text>{part} {await load()}</Text>
        {/each}
    </Body>
</Html>
