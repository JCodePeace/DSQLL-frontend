import MarkdownIt from 'markdown-it'

// Raw HTML is disabled: the text comes from the backend.
const md = new MarkdownIt({ html: false, linkify: true })

export function renderMarkdown(text: string): string {
  return md.render(text)
}
