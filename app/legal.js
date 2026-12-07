/* Shared layout for the Privacy Policy and Terms pages. */
import SimpleNav from './simple-nav'
export const BRAND = 'GitSuited'
export const CONTACT_EMAIL = 'hello@gitsuited.com'

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <SimpleNav />

      <main className="section on-cream">
        <div className="container legal">
          <div className="eyebrow">Last updated {updated}</div>
          <h1 className="headline">{title}</h1>
          <div className="legal-body">{children}</div>
          <p className="legal-back"><a href="/">← Back to home</a></p>
        </div>
      </main>
    </>
  )
}
