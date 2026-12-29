<script lang="ts">
    import { docsHref, findPage } from '#docs/navigation.js'
    import Sidebar from '#docs/Sidebar.svelte'
    import ThemeToggle from '#docs/ThemeToggle.svelte'
    import { afterNavigate } from '$app/navigation'
    import { resolve } from '$app/paths'
    import { page } from '$app/state'
    import GitHubIcon from '~icons/ri/github-fill'
    import MenuIcon from '~icons/ri/menu-line'
    import TwitterIcon from '~icons/ri/twitter-fill'
    import '#docs/docs.css'
    import logo from '../img/svelte-logo.svg'
    import type { LayoutProps } from './$types'

    interface TocEntry {
        id: string
        text: string
        level: 'H2' | 'H3'
    }

    let { children }: LayoutProps = $props()

    const position = $derived(findPage(page.route.id))

    let menuOpen = $state(false)
    let article = $state<HTMLElement>()
    let toc = $state.raw<TocEntry[]>([])

    afterNavigate(() => {
        menuOpen = false
        const headings = article?.querySelectorAll('h2[id], h3[id]') ?? []
        toc = Array.from(headings, (heading) => ({
            id: heading.id,
            text: heading.textContent,
            level: heading.tagName === 'H2' ? 'H2' : 'H3',
        }))
    })
</script>

<svelte:head>
    {#if position}
        <title>{position.current.section}: {position.current.title} | Svelte</title>
    {/if}
</svelte:head>

<header>
    <a class="logo" href={resolve('/docs')}>
        <img src={logo} alt="" width="36" height="36" />
        <span>SVELTE EMAIL</span>
    </a>
    <nav class="links" aria-label="Main">
        <a class="wide" href={resolve('/docs')}>Docs</a>
        <a class="wide" href={resolve('/docs/examples/airbnb-review')}>Examples</a>
        <a href="https://twitter.com/carstenlebek1" aria-label="Twitter"><TwitterIcon /></a>
        <a
            href="https://github.com/carstenlebek/svelte-email"
            aria-label="GitHub"
        ><GitHubIcon /></a>
        <ThemeToggle />
        <button
            class="menu"
            type="button"
            aria-label="Docs menu"
            aria-expanded={menuOpen}
            aria-controls="sidebar"
            onclick={() => menuOpen = !menuOpen}
        >
            <MenuIcon />
        </button>
    </nav>
</header>

<div class="columns">
    <aside id="sidebar" class={['sidebar', { open: menuOpen }]}>
        <Sidebar />
    </aside>

    <main>
        <article class="prose" bind:this={article}>
            {@render children()}
        </article>

        {#if position}
            <nav class="pager" aria-label="Previous and next page">
                {#if position.previous}
                    <a href={docsHref(position.previous.path)}>← {position.previous.title}</a>
                {/if}
                {#if position.next}
                    <a class="next" href={docsHref(position.next.path)}>{position.next.title}
                        →</a>
                {/if}
            </nav>
        {/if}
    </main>

    <aside class="toc">
        {#if toc.length > 0}
            <nav aria-labelledby="toc-title">
                <h2 id="toc-title">On this page</h2>
                <ul>
                    {#each toc as entry (entry.id)}
                        <li class={{ nested: entry.level === 'H3' }}>
                            <a href="#{entry.id}">{entry.text}</a>
                        </li>
                    {/each}
                </ul>
            </nav>
        {/if}
    </aside>
</div>

<style>
    header {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: var(--navbar-height);
        padding: 0 1.5rem;
        border-bottom: 1px solid var(--border);
        background: var(--background);
    }

    .logo {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: inherit;
        font-size: 1.25rem;
        font-weight: 600;
        text-decoration: none;
        white-space: nowrap;
    }

    .links {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .links a {
        display: flex;
        color: inherit;
        font-weight: 500;
        text-decoration: none;
    }

    .links a:hover {
        color: var(--brand);
    }

    .links :global(svg) {
        width: 1.25rem;
        height: 1.25rem;
    }

    .menu {
        display: flex;
        padding: 0.25rem;
        border: 0;
        background: none;
        color: inherit;
    }

    .columns {
        max-width: 90rem;
        margin: 0 auto;
    }

    .sidebar {
        display: none;
        padding: 1.5rem;
        border-bottom: 1px solid var(--border);
    }

    .sidebar.open {
        display: block;
    }

    main {
        min-width: 0;
        max-width: 54rem;
        padding: 2rem 1.5rem 4rem;
    }

    .pager {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        margin-top: 4rem;
        padding-top: 1.5rem;
        border-top: 1px solid var(--border);
    }

    .pager a {
        color: inherit;
        font-weight: 500;
        text-decoration: none;
    }

    .pager a:hover {
        color: var(--brand);
    }

    .next {
        margin-left: auto;
    }

    .toc {
        display: none;
        font-size: 0.875rem;
    }

    .toc h2 {
        margin: 0 0 0.5rem;
        font-size: inherit;
    }

    .toc ul {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .toc li {
        padding: 0.25rem 0;
    }

    .toc .nested {
        padding-left: 1rem;
    }

    .toc a {
        color: var(--soft);
        text-decoration: none;
    }

    .toc a:hover {
        color: var(--brand);
    }

    @media (max-width: 40rem) {
        .wide {
            display: none !important;
        }
    }

    @media (min-width: 62rem) {
        .columns {
            display: grid;
            grid-template-columns: 17rem minmax(0, 1fr);
        }

        .menu {
            display: none;
        }

        .sidebar,
        .toc {
            position: sticky;
            top: var(--navbar-height);
            height: calc(100dvh - var(--navbar-height));
            overflow-y: auto;
        }

        .sidebar {
            display: block;
            border-bottom: 0;
        }

        main {
            padding: 2rem 3rem 4rem;
        }
    }

    @media (min-width: 80rem) {
        .columns {
            grid-template-columns: 17rem minmax(0, 1fr) 14rem;
        }

        .toc {
            display: block;
            padding: 2rem 1rem;
        }
    }
</style>
