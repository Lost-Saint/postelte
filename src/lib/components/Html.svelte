<script lang="ts">
    import type { HTMLHtmlAttributes } from 'svelte/elements'

    let { dir = 'ltr', lang = 'en', children, ...rest }: HTMLHtmlAttributes = $props()
</script>

<html {...rest} id="__postelte" {dir} {lang}>
    {@render children?.()}
</html>
