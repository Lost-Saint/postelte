<script lang="ts">
    import type { Component } from 'svelte'

    interface Props {
        title: string
        description: string
        href: string
        icon?: Component
    }

    let { title, description, href, icon: Icon }: Props = $props()
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Markdown pages pass plain paths -->
<a class="card" {href}>
    {#if Icon}
        <span class="icon"><Icon /></span>
    {/if}
    <span class="title">{title}</span>
    <span class="description">{description}</span>
</a>

<style>
    /* `.prose a` colours links in Markdown content, so the card needs more specificity. */
    a.card.card {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding: 1.25rem 1.5rem;
        border: 1px solid var(--border);
        border-radius: 0.5rem;
        color: var(--text);
        text-decoration: none;
    }

    a.card.card:hover {
        border-color: var(--brand);
    }

    .icon {
        margin-bottom: 0.5rem;
        color: var(--brand);
        font-size: 1.25rem;
        line-height: 1;
    }

    .title {
        font-size: 1.125rem;
        font-weight: 600;
    }

    .description {
        color: var(--soft);
    }
</style>
