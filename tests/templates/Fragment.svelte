<script lang="ts">
    import { Preview } from '../../src/lib/index.js'

    let { html = false }: { html?: boolean } = $props()
</script>

{#if html}
    <html lang="nl"><Preview preview="$& title" /></html>
{:else}
    <Preview preview="$& title" />
{/if}
