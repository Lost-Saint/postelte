<script lang="ts">
    import {
        Body,
        Button,
        CodeInline,
        Column,
        Container,
        Font,
        Head,
        Heading,
        Html,
        Img,
        Preview,
        Row,
        Section,
        Text,
    } from '../../src/lib/index.js'

    let { name, preview = 'Hello' }: { name: string; preview?: string } = $props()
</script>

<Html>
    <Head>
        <Font
            fontFamily="Inter"
            fallbackFontFamily={['Arial', 'sans-serif']}
            webFont={{ url: 'https://a.test/i.woff2', format: 'woff2' }}
        />
    </Head>
    <Body style={{ backgroundColor: '#eee', margin: '8px', padding: '4px' }}>
        <Preview {preview} />
        <Container style={{ padding: '20px', width: '500px' }}>
            <Heading as="h2" mt="10" mb="20">Hi {name}</Heading>
            <Section class="box" style={{ paddingTop: '5px' }}>
                <Row>
                    <Column style={{ width: '50%' }}>Left</Column>
                    <Column>Right</Column>
                </Row>
            </Section>
            <Text style={{ margin: '0 4px' }}>Run <CodeInline>bun</CodeInline></Text>
            <Img src="https://a.test/a.png" alt="A" />
            <Button href="https://a.test" style={{ padding: '12px 20px' }}>Go</Button>
        </Container>
    </Body>
</Html>
