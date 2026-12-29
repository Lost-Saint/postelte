<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import type { WithStyle } from '../types.js'
    import { styleToString } from '../utils.js'

    let { style = {}, class: className, children, ...rest }: WithStyle<
        HTMLAttributes<HTMLDivElement>
    > = $props()

    const inlineStyle = $derived(styleToString({ maxWidth: '37.5em', ...style }))
</script>

<div>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Outlook conditional comment, which Svelte would drop from the markup -->
    {@html `<!--[if mso | IE]>
          <table role="presentation" width="100%" align="center" style="${inlineStyle}" class="${className}"><tr><td></td><td style="width:37.5em;background:#ffffff">
        <![endif]-->`}
</div>
<div {...rest} style={inlineStyle} class={className}>
    {@render children?.()}
</div>
<div>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Outlook conditional comment, which Svelte would drop from the markup -->
    {@html `<!--[if mso | IE]>
          </td><td></td></tr></table>
          <![endif]-->`}
</div>
