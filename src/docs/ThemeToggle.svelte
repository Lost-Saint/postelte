<script lang="ts">
    import MoonIcon from '~icons/ri/moon-line'
    import SunIcon from '~icons/ri/sun-line'

    // app.html applies the stored theme before first paint, under the same key.
    const toggle = () => {
        const dark = document.documentElement.classList.toggle('dark')
        localStorage.setItem('color-scheme', dark ? 'dark' : 'light')
    }
</script>

<button type="button" onclick={toggle} aria-label="Toggle dark mode">
    <span class="moon"><MoonIcon /></span>
    <span class="sun"><SunIcon /></span>
</button>

<style>
    button {
        display: flex;
        padding: 0.25rem;
        border: 0;
        background: none;
        color: inherit;
        font-size: 1.25rem;
        cursor: pointer;
    }

    button:hover {
        color: var(--brand);
    }

    span {
        display: flex;
    }

    .sun,
    :global(.dark) .moon {
        display: none;
    }

    :global(.dark) .sun {
        display: flex;
    }
</style>
