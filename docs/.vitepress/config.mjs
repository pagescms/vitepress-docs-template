import { defineConfig } from 'vitepress'
import { readdirSync } from 'node:fs'

const items = readdirSync('docs/guide')
  .filter(file => file.endsWith('.md'))
  .sort()
  .map(file => {
    const slug = file.slice(0, -3)
    return { text: slug.replaceAll('-', ' ').replace(/^./, c => c.toUpperCase()), link: '/guide/' + slug }
  })

export default defineConfig({
  title: 'Field guide',
  themeConfig: { sidebar: [{ text: 'Guides', items }] },
})
