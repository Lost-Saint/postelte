<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'

    let { children, ...rest }: HTMLAttributes<HTMLHeadElement> = $props()
</script>

<!-- eslint-disable-next-line svelte/no-raw-special-elements -- the email needs its own head element -->
<head {...rest}>
    <meta http-equiv="content-type" content="text/html; charset=UTF-8" />
    <meta name="x-apple-disable-message-reformatting" />
    {@render children?.()}
</head>
