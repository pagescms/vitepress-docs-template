import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
import { parse } from 'yaml'

const items = readdirSync('docs/guide')
  .filter(file => file.endsWith('.md'))
  .sort()
  .map(file => {
    const source = readFileSync('docs/guide/' + file, 'utf8')
    const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)
    const title = header && parse(header[1])?.title
    if (!title) throw new Error('Missing guide title in ' + file)
    return { text: title, link: '/guide/' + file.slice(0, -3) }
  })

export default defineConfig({
  title: 'Field guide',
  themeConfig: { sidebar: [{ text: 'Guides', items }] },
  markdown: {
    config(md) {
      md.core.ruler.before('block', 'guide-title', state => {
        if (state.env.relativePath?.startsWith('guide/')) {
          state.src = '<h1>{{ $frontmatter.title }}</h1>\n\n' + state.src
        }
      })
    },
  },
})
