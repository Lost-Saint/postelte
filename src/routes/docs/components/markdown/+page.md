# Markdown

Turns Markdown into HTML with inline styles.

## Usage

```svelte
<script>
	import { Markdown } from 'svelte-email';

	let { notes } = $props();
</script>

<Markdown source={notes} />
```

## Props

- `source`: the Markdown to show.
- `styles`: styles for each HTML element, added to the default ones.
- `allowHtml`: renders HTML that is in the source. Without it, the HTML shows as text. Only use it for a source you trust.
- `codeBlock`: a snippet that renders the fenced code blocks.
- `style`: styles for the element around the content.

## Change the styles

```svelte
<Markdown
	source="# Hello"
	styles={{
		h1: { fontSize: '24px' },
		a: { color: '#ff3e00' }
	}}
/>
```

## Highlight code

The `codeBlock` snippet gets the `code` and the `lang` that follows the opening fence. Use it with [CodeBlock](/docs/components/code-block):

```svelte
<script>
	import { CodeBlock, Markdown } from 'svelte-email';
	import css from 'shiki/langs/css.mjs';
	import javascript from 'shiki/langs/javascript.mjs';
	import githubLight from 'shiki/themes/github-light.mjs';

	let { notes } = $props();

	const languages = { css, js: javascript };
</script>

<Markdown source={notes}>
	{#snippet codeBlock({ code, lang })}
		<CodeBlock {code} lang={languages[lang]} theme={githubLight} />
	{/snippet}
</Markdown>
```
