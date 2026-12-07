/* The blog list: every post, newest first. */
import SimpleNav from '../simple-nav'
import SiteFooter from '../site-footer'
import { getAllPosts } from '../../lib/blog'

const TITLE = 'Blog — GitSuited'
const DESCRIPTION =
  'Plain-English guides to the credit cards you already have: which card to use, how points work, and how to stop leaving rewards behind.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/blog', siteName: 'GitSuited', type: 'website' },
}

export default function BlogIndex() {
  const posts = getAllPosts()
  return (
    <>
      <SimpleNav />
      <main className="section on-cream blog">
        <div className="container blog-wrap">
          <div className="eyebrow">The GitSuited blog</div>
          <h1 className="headline">Make every swipe count.</h1>
          <p className="blog-lede">
            Plain-English guides to the cards already in your wallet: which one to use, how points work,
            and how to stop leaving rewards behind.
          </p>

          {posts.length === 0 ? (
            <p className="blog-empty">The first post is on its way.</p>
          ) : (
            <ul className="post-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <a href={`/blog/${p.slug}`} className={p.image ? 'post-card has-image' : 'post-card'}>
                    {p.image && <img src={p.image} alt="" loading="lazy" className="post-card-img" />}
                    <div className="post-card-body">
                      <div className="post-meta">
                        <span className={`post-type post-type--${p.type}`}>{p.type === 'guide' ? 'Guide' : 'Article'}</span>
                        <time dateTime={p.date}>{p.dateLabel}</time>
                        <span>· {p.minutes} min read</span>
                      </div>
                      <h2 className="post-card-title">{p.title}</h2>
                      <p className="post-card-desc">{p.description}</p>
                      <span className="post-card-more">Read {p.type === 'guide' ? 'the guide' : 'more'} →</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
