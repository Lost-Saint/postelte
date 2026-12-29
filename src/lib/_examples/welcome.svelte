<script lang="ts">
    import { Body, Button, Container, Head, Hr, Html, Img, Preview, Section, Text } from '#lib'

    let { firstName = 'John' } = $props()

    const fontFamily =
        '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif'

    const main = {
        backgroundColor: '#ffffff',
    }

    const container = {
        margin: '0 auto',
        padding: '20px 0 48px',
    }

    const logo = {
        margin: '0 auto',
    }

    const paragraph = {
        fontFamily,
        fontSize: '16px',
        lineHeight: '26px',
    }

    const btnContainer = {
        textAlign: 'center' as const,
    }

    const button = {
        fontFamily,
        backgroundColor: '#5F51E8',
        borderRadius: '3px',
        color: '#fff',
        fontSize: '16px',
        textDecoration: 'none',
        textAlign: 'center' as const,
        display: 'block',
        padding: '12px',
    }

    const hr = {
        borderColor: '#cccccc',
        margin: '20px 0',
    }

    const footer = {
        fontFamily,
        color: '#8898aa',
        fontSize: '12px',
    }
</script>

<Html lang="en">
    <Head />
    <Body style={main}>
        <Preview preview="Welcome to svelte-email" />
        <Container style={container}>
            <Img
                src="https://svelte.dev/svelte-logo-horizontal.svg"
                alt="Svelte logo"
                style={logo}
                width="200"
                height="50"
            />
            <Text style={paragraph}>{firstName}, welcome to svelte-email</Text>
            <Text style={paragraph}>
                A Svelte component library for building responsive emails
            </Text>
            <Section style={btnContainer}>
                <Button
                    style={button}
                    href="https://github.com/carstenlebek/svelte-email"
                >
                    View on GitHub
                </Button>
            </Section>
            <Text style={paragraph}>Happy coding!</Text>
            <Hr style={hr} />
            <Text style={footer}>
                Carsten Lebek
            </Text>
        </Container>
    </Body>
</Html>
