'use client'
/* Site footer, shared by the home page and the blog.
   `base` is '' on the home page (links jump within the page) and '/' everywhere else. */
import { useEffect, useState } from 'react'
import { SuitedLogo } from './logo'

/* Footer year: shows the build year at first, then the visitor's current year. */
function CurrentYear() {
  const [year, setYear] = useState(2026)
  useEffect(() => { setYear(new Date().getFullYear()) }, [])
  return year
}

export default function SiteFooter({ base = '/' }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="nav-logo"><SuitedLogo /></a>
            <p>The smartest way to use the cards you already have.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><a href={`${base}#features`}>Features</a></li>
                <li><a href={`${base}#how-it-works`}>How It Works</a></li>
                <li><a href={`${base}#business`}>For Business</a></li>
                <li><a href={`${base}#join`}>Join Waitlist</a></li>
                <li><a href="https://app.gitsuited.com/login">Log in</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="/blog">Blog</a></li>
                <li><a href="mailto:hello@gitsuited.com">Contact</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/terms">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© <CurrentYear /> GitSuited LLC · Omaha, Nebraska · Not affiliated with any card issuer.</p>
          <p>Always read card terms before applying.</p>
        </div>
      </div>
    </footer>
  )
}
