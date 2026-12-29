<script lang="ts">
    import type { HTMLImgAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    type Props = WithStyle<HTMLImgAttributes> & {
        alt: string
        src: string
        width: string
        height: string
    }

    let { alt = '', src = '', width = '0', height = '0', style = {}, class: className, ...rest }:
        Props = $props()

    const imgStyle = $derived({
        display: 'block',
        outline: 'none',
        border: 'none',
        textDecoration: 'none',
        ...style,
    })
</script>

<img {alt} {src} {width} {height} style={styleToString(imgStyle)} {...rest} class={className} />
