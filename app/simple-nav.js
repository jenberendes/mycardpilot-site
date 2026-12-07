/* Top bar for pages other than the home page (blog, privacy, terms): logo, Blog, Log in, Join Waitlist. */
import { SuitedLogo } from './logo'

export default function SimpleNav() {
  return (
    <nav>
      <div className="container nav-inner">
        <a href="/" className="nav-logo"><SuitedLogo /></a>
        <ul className="nav-links">
          <li className="nav-login nav-blog"><a href="/blog">Blog</a></li>
          <li className="nav-login"><a href="https://app.gitsuited.com/login">Log in</a></li>
          <li><a href="/#join"><span className="btn btn-plum btn-sm">Join Waitlist</span></a></li>
        </ul>
      </div>
    </nav>
  )
}
