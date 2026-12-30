<script lang="ts">
    import * as email from '../../src/lib/index.js'

    const attributes = { id: 'x', class: 'c', 'data-test': 'yes' }
</script>

<email.Html {...attributes} dir="rtl">
    <email.Head {...attributes} />
    <email.Body {...attributes}>
        <email.Preview {...attributes} preview="p" />
        <email.Container {...attributes}>
            <email.Section {...attributes}>
                <email.Row {...attributes}><email.Column {...attributes} align="right"
                    >1</email.Column></email.Row>
            </email.Section>
            <email.Heading {...attributes}>1</email.Heading>
            <email.Text {...attributes}>1 <email.CodeInline {...attributes}
                >1</email.CodeInline></email.Text>
            <email.Img {...attributes} src="s" alt="a" width="96" height={30} />
            <email.Hr {...attributes} />
            <email.Markdown {...attributes} source="1" />
            <email.CodeBlock {...attributes} code="1" theme={{ name: 'plain' }} />
            <email.Link {...attributes} href="h" rel="nofollow">1</email.Link>
            <email.Button {...attributes} href="h">1</email.Button>
        </email.Container>
    </email.Body>
</email.Html>
