/* One blog post, built from content/blog/<file>.md. */
import { notFound } from 'next/navigation'
import SimpleNav from '../../simple-nav'
import SiteFooter from '../../site-footer'
import { getAllPosts, getPost } from '../../../lib/blog'

const SITE = 'https://gitsuited.com'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const url = `/blog/${post.slug}`
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url,
      siteName: 'GitSuited',
      type: 'article',
      publishedTime: post.date,
      authors: ['GitSuited'],
    },
    twitter: { card: 'summary_large_image', title: post.metaTitle, description: post.description },
  }
}

export default async function BlogPost({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  // Tells search engines this page is an article, with its date and publisher.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    ...(post.image ? { image: post.image.startsWith('http') ? post.image : `${SITE}${post.image}` } : {}),
    author: { '@type': 'Organization', name: 'GitSuited' },
    publisher: { '@type': 'Organization', name: 'GitSuited LLC', url: SITE },
  }

  return (
    <>
      <SimpleNav />
      <main className="section on-cream blog">
        <article className="container post">
          <a href="/blog" className="post-back">← All posts</a>
          <div className="post-meta">
            <span className={`post-type post-type--${post.type}`}>{post.type === 'guide' ? 'Guide' : 'Article'}</span>
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span>· {post.minutes} min read</span>
          </div>
          <h1 className="headline post-title">{post.title}</h1>
          <p className="post-lede">{post.description}</p>
          {post.image && <img src={post.image} alt={post.imageAlt} className="post-cover" />}
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          <aside className="post-note">
            GitSuited is for education, not financial advice. Card terms change; check the issuer's site.
          </aside>
          <div className="post-cta">
            <p><strong>Want the right card picked for you?</strong> GitSuited tells you which card to use for every purchase.</p>
            <a href="/#join" className="btn btn-plum">Join the waitlist</a>
          </div>
        </article>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </>
  )
}
