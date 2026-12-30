# Code Block

A block of code, with colors from [Shiki](https://shiki.style). The colors are inline styles, so they also show in clients that drop style elements.

## Usage

Languages and themes come from `shiki`, so install it in your project too:

```bash
npm install shiki
```

```svelte
<script>
	import { CodeBlock } from 'svelte-email';
	import javascript from 'shiki/langs/javascript.mjs';
	import githubLight from 'shiki/themes/github-light.mjs';

	const code = `const answer = 42;
console.log(answer);`;
</script>

<CodeBlock {code} lang={javascript} theme={githubLight} lineNumbers />
```

## Props

- `code`: the code to show.
- `theme`: a theme from `shiki/themes`. See [all themes](https://shiki.style/themes).
- `lang`: a language from `shiki/langs`. Without one, the code has a single color. See [all languages](https://shiki.style/languages).
- `lineNumbers`: shows a number before each line. The plain text version leaves the numbers out.
- `style`: styles for the block, added to the default ones.

Gmail cuts off emails larger than 102 KB. Colored code takes much more room than plain code, so keep it short.
