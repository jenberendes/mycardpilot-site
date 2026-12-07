// The picture shown when someone texts or posts a link to a blog post: the post's title on the GitSuited card.
import { ImageResponse } from 'next/og'
import { getAllPosts } from '../../../lib/blog'

export const alt = 'A GitSuited blog post'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export default async function PostImage({ params }) {
  const { slug } = await params
  const post = getAllPosts().find((p) => p.slug === slug)
  const title = post ? post.title : 'The GitSuited blog'
  const label = post && post.type === 'guide' ? 'Guide' : 'Blog'
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 88px',
          background: '#F5F6F5',
          color: '#111A2E',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="60" height="60" viewBox="0 0 100 100">
            <rect x="10" y="17" width="62" height="40" rx="8" fill="#5AD8A2" transform="rotate(-9 41 37)" />
            <rect x="30" y="43" width="62" height="40" rx="8" fill="#1E9E6E" transform="rotate(8 61 63)" />
            <rect x="17" y="29" width="66" height="44" rx="9" fill="#FFFFFF" stroke="#111A2E" strokeWidth="4" />
            <line x1="28" y1="61" x2="48" y2="61" stroke="#111A2E" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.02em', display: 'flex' }}><span style={{ color: '#0B6E4F', fontWeight: 700 }}>git</span><span style={{ fontWeight: 700, marginLeft: -5 }}>suited</span></div>
          <div style={{ display: 'flex', marginLeft: 12, fontSize: 24, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0B6E4F', background: '#E2F5EC', padding: '8px 18px', borderRadius: 999 }}>{label}</div>
        </div>
        <div style={{ display: 'flex', fontSize: title.length > 60 ? 56 : 68, fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
          {title}
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#0B6E4F' }}>gitsuited.com/blog</div>
      </div>
    ),
    size
  )
}
