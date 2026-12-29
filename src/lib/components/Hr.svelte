<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, class: className, ...rest }: WithStyle<HTMLAttributes<HTMLHRElement>> =
        $props()

    const hrStyle = $derived({
        width: '100%',
        border: 'none',
        borderTop: '1px solid #eaeaea',
        ...style,
    })
</script>

<hr style={styleToString(hrStyle)} {...rest} class={className} />
