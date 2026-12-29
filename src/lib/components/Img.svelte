<script lang="ts">
    import type { HTMLImgAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = WithStyle<HTMLImgAttributes> & { alt: string; src: string }

    let { alt, src, style = {}, ...rest }: Props = $props()

    const imgStyle = $derived({
        display: 'block',
        outline: 'none',
        border: 'none',
        textDecoration: 'none',
        ...style,
    })
</script>

<img {...rest} {alt} {src} style={styleToString(imgStyle)} />
