<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, children, ...rest }: WithStyle<HTMLAttributes<HTMLElement>> = $props()
</script>

<code {...rest} style={styleToString(style) || undefined}>{@render children?.()}</code>
