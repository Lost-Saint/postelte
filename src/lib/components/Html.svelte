<script lang="ts">
    import type { HTMLHtmlAttributes } from 'svelte/elements'

    let { lang = 'en', children, ...rest }: HTMLHtmlAttributes = $props()
</script>

<html {...rest} id="__svelte-email" {lang}>
    {@render children?.()}
</html>
