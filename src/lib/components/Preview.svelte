<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements'
    import { styleToString } from '../utils.js'

    type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'style'> & {
        /** The text shown after the subject in an inbox. Cut off at 200 characters. */
        preview: string
        /** Also use the text as the title of the email. */
        useTitleTag?: boolean
    }

    let { preview, useTitleTag = true, ...rest }: Props = $props()

    const MAX_LENGTH = 200

    // Fills the rest of the preview, so that a client does not go on with the text of the email.
    // Without U+200E and U+200F, which spam filters count as hidden text.
    const PADDING = '\xa0\u200C\u200B\u200D\uFEFF'

    const text = $derived(preview.slice(0, MAX_LENGTH))
</script>

<svelte:head>
    {#if useTitleTag}
        <title>{text}</title>
    {/if}
</svelte:head>

<div
    id="__svelte-email-preview"
    {...rest}
    style={styleToString({
        display: 'none',
        overflow: 'hidden',
        lineHeight: '1px',
        opacity: 0,
        maxHeight: 0,
        maxWidth: 0,
    })}
>
    {text}
    {#if text.length < MAX_LENGTH}
        <div>{PADDING.repeat(MAX_LENGTH - text.length)}</div>
    {/if}
</div>
