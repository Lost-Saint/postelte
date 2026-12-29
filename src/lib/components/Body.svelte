<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, class: className, children, ...rest }: WithStyle<
        HTMLAttributes<HTMLBodyElement>
    > = $props()
</script>

<!-- eslint-disable-next-line svelte/no-raw-special-elements -- the email needs its own body element -->
<body {...rest} style={styleToString(style)} class={className}>
    {@render children?.()}
</body>
