import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: false, linkify: true })

export function renderMarkdown(text: string): string {
  return md.render(text)
}
