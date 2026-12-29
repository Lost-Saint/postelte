<script lang="ts">
    import type { Snippet } from 'svelte'

    let { children }: { children: Snippet } = $props()
</script>

<code class="chip">{@render children()}</code>

<style>
    .chip {
        color: var(--brand);
        white-space: nowrap;
    }
</style>
