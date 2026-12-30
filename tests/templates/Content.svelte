<script lang="ts">
    import githubLight from 'shiki/themes/github-light.mjs'
    import type { ComponentProps } from 'svelte'
    import { CodeBlock, Markdown } from '../../src/lib/index.js'

    type Props = Omit<ComponentProps<typeof Markdown>, 'codeBlock'> & { highlighted?: boolean }

    let { highlighted = false, ...rest }: Props = $props()
</script>

{#snippet codeBlock({ code, lang }: { code: string; lang: string | undefined })}
    <CodeBlock {code} theme={githubLight} data-lang={lang} />
{/snippet}

<Markdown {...rest} {...highlighted ? { codeBlock } : {}} />
