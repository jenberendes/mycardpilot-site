// The list of pages search engines should know about, including every blog post.
import { getAllPosts } from '../lib/blog'

const SITE = 'https://gitsuited.com'

export default function sitemap() {
  const posts = getAllPosts()
  return [
    { url: `${SITE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/blog`, lastModified: posts[0]?.date, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.date, changeFrequency: 'monthly', priority: 0.6 })),
    { url: `${SITE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
