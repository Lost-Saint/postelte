<script lang="ts">
    import { resolve } from '$app/paths'
    import { page } from '$app/state'
    import { sections } from './navigation.js'
</script>

<nav aria-label="Docs">
    {#each sections as section (section.title)}
        <h2>{section.title}</h2>
        <ul>
            {#each section.links as link (link.path)}
                <li>
                    <a
                        href={resolve(link.path)}
                        aria-current={page.route.id === link.path ? 'page' : undefined}
                    >{link.title}</a>
                </li>
            {/each}
        </ul>
    {/each}
</nav>

<style>
    h2 {
        margin: 1.5rem 0 0.5rem;
        font-size: 1rem;
        font-weight: 600;
    }

    nav > h2:first-child {
        margin-top: 0;
    }

    ul {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    a {
        display: block;
        padding: 0.375rem 1rem;
        border-left: 2px solid var(--border);
        color: var(--soft);
        text-decoration: none;
    }

    a:hover {
        color: var(--text);
    }

    a[aria-current='page'] {
        border-color: var(--brand);
        color: var(--brand);
        font-weight: 500;
    }
</style>
