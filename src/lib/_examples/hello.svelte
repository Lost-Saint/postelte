<script>
    import { Body, Button, Head, Hr, Html, Text } from '#lib'

    let { name = 'World' } = $props()
</script>

<Html lang="en">
    <Head />
    <Body>
        <Text>
            Hello, {name}!
        </Text>
        <Hr />
        <Button href="https://svelte.dev">Visit Svelte</Button>
    </Body>
</Html>
