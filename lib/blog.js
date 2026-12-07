/* Reads blog posts from content/blog/*.md when the site is built.
   Each post is one Markdown file that starts with a front matter block, for example:

   ---
   title: Best credit card for groceries
   metaTitle: Best Credit Card for Groceries (2027) | GitSuited      (optional; defaults to the title)
   description: One or two sentences for search results and the blog list.
   date: 2026-12-08
   slug: best-credit-card-for-groceries                            (optional; defaults to the file name)
   type: guide                                                     (article or guide; defaults to article)
   image: /blog/groceries.jpg                                      (optional cover image)
   draft: true                                                     (optional; hides the post)
   ---

   Files whose names start with "_" (like the how-to note) are ignored.
   A post with a missing title, description or date stops the build with a clear message,
   so a broken post can't go live by accident. */
import fs from 'node:fs'
import path from 'node:path'
import { renderMarkdown } from './markdown'

const DIR = path.join(process.cwd(), 'content', 'blog')

function parseFrontMatter(raw, file) {
  const text = raw.replace(/^﻿/, '').replace(/\r\n?/g, '\n')
  const m = text.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/)
  if (!m) throw new Error(`Blog post ${file} needs a front matter block between --- lines at the top.`)
  const data = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/)
    if (!kv) continue
    let v = kv[2].trim()
    if (v.length > 1 && ((v[0] === '"' && v.endsWith('"')) || (v[0] === "'" && v.endsWith("'")))) v = v.slice(1, -1)
    data[kv[1].toLowerCase().replace(/[-_]/g, '')] = v
  }
  return { data, body: text.slice(m[0].length) }
}

function loadPost(file) {
  const { data, body } = parseFrontMatter(fs.readFileSync(path.join(DIR, file), 'utf8'), file)
  for (const key of ['title', 'description', 'date']) {
    if (!data[key]) throw new Error(`Blog post ${file} is missing "${key}" in its front matter.`)
  }
  const date = new Date(`${data.date.slice(0, 10)}T12:00:00Z`)
  if (Number.isNaN(date.getTime())) throw new Error(`Blog post ${file} has a date that isn't YYYY-MM-DD: "${data.date}".`)

  const slug = (data.slug || file.replace(/\.md$/i, '')).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
  // A leading "# Title" line would repeat the page title, so drop it.
  const markdown = body.replace(/^\s*#\s+[^\n]*\n/, '')
  const words = markdown.split(/\s+/).filter(Boolean).length

  return {
    slug,
    title: data.title,
    metaTitle: data.metatitle || data.seotitle || data.title,
    description: data.description || data.metadescription,
    date: date.toISOString().slice(0, 10),
    dateLabel: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
    type: (data.type || 'article').toLowerCase() === 'guide' ? 'guide' : 'article',
    image: data.image || null,
    imageAlt: data.imagealt || data.title,
    draft: data.draft === 'true',
    minutes: Math.max(1, Math.round(words / 220)),
    markdown,
  }
}

export function getAllPosts() {
  if (!fs.existsSync(DIR)) return []
  const posts = fs
    .readdirSync(DIR)
    .filter((f) => f.toLowerCase().endsWith('.md') && !f.startsWith('_'))
    .map(loadPost)
    .filter((p) => !p.draft)

  const seen = new Set()
  for (const p of posts) {
    if (seen.has(p.slug)) throw new Error(`Two blog posts use the slug "${p.slug}". Each post needs its own.`)
    seen.add(p.slug)
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)))
}

export function getPost(slug) {
  const post = getAllPosts().find((p) => p.slug === slug)
  return post ? { ...post, html: renderMarkdown(post.markdown) } : null
}
