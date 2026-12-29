<script lang="ts">
    import type { Snippet } from 'svelte'

    let { children }: { children?: Snippet } = $props()
</script>

<div class="card-group">
    {@render children?.()}
</div>

<style>
    .card-group {
    	display: grid;
    	grid-gap: 1rem;
    	grid-template-columns: repeat(1, 1fr);
    }

    @media (min-width: 576px) {
    	.card-group {
    		grid-template-columns: repeat(2, 1fr);
    	}
    }
</style>
