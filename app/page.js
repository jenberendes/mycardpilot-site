'use client'
import { useEffect, useState } from 'react'
import './globals.css'
import { SuitedLogo, SuitedMark } from './logo'

function WaitlistForm({ surface = 'light' }) {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // hidden spam trap
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || sending) return
    setSending(true)
    setError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website, source: surface === 'plum' ? 'footer' : 'hero' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setSubmitted(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  if (submitted) {
    return (
      <div className="success-msg">
        <span className="tick">✓</span> You're on the list — we'll be in touch soon.
      </div>
    )
  }

  return (
    <>
    <form className={`wl-form on-${surface}`} onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter your email address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        aria-label="Email address"
      />
      <input
        type="text"
        name="website"
        className="wl-trap"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={e => setWebsite(e.target.value)}
      />
      <button type="submit" disabled={sending} className={`btn ${surface === 'plum' ? 'btn-cream' : 'btn-plum'}`}>
        {sending ? 'Joining…' : 'Join Waitlist'}
      </button>
    </form>
    {error && <p className={`wl-error on-${surface}`} role="alert">{error}</p>}
    </>
  )
}

/* Simple monoline feature glyphs (single-color, inherit currentColor) */
const glyph = {
  card: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 9.5h19" /><path d="M6 15.5h4" />
    </svg>
  ),
  statement: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 2.5h9l5 5v14H5z" /><path d="M14 2.5v5h5" /><path d="M8 13h8M8 16.5h8M8 9.5h3" />
    </svg>
  ),
  compare: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="6.5" height="14" rx="1.5" /><rect x="14.5" y="3" width="6.5" height="17" rx="1.5" />
    </svg>
  ),
  points: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="M12 7.5v9M9.2 12h5.6" />
    </svg>
  ),
  status: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 21V3" /><path d="M6 4h11l-2.2 3.5L17 11H6" />
    </svg>
  ),
  window: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 1.8" />
    </svg>
  ),
}

/* Top bar. On phones the section links fold into a menu button. */
const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#business', label: 'For Business' },
]

function SiteNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav>
      <div className="container nav-inner">
        <div className="nav-logo"><SuitedLogo /></div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.href} className="nav-section"><a href={l.href}>{l.label}</a></li>
          ))}
          <li className="nav-login"><a href="https://app.gitsuited.com/login">Log in</a></li>
          <li><a href="#join" onClick={close}><span className="btn btn-plum btn-sm">Join Waitlist</span></a></li>
          <li className="nav-menu-item">
            <button
              type="button"
              className="nav-menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className={open ? 'burger is-open' : 'burger'} aria-hidden="true"><i /><i /><i /></span>
            </button>
          </li>
        </ul>
      </div>
      <div id="mobile-menu" className={open ? 'mobile-menu is-open' : 'mobile-menu'} hidden={!open}>
        <ul className="container">
          {NAV_LINKS.map((l) => (
            <li key={l.href}><a href={l.href} onClick={close}>{l.label}</a></li>
          ))}
          <li><a href="https://app.gitsuited.com/login">Log in</a></li>
        </ul>
      </div>
    </nav>
  )
}

/* Footer year: shows the build year at first, then the visitor's current year. */
function CurrentYear() {
  const [year, setYear] = useState(2026)
  useEffect(() => { setYear(new Date().getFullYear()) }, [])
  return year
}

export default function Home() {
  return (
    <>
      {/* ── NAV ── */}
      <SiteNav />

      {/* ── HERO ── */}
      <section id="join" className="hero on-black">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow eyebrow-tag">Now in early access</div>
            <h1 className="headline headline--hero">Always know<br /><span className="headline-accent">which card to use.</span></h1>
            <p className="subhead">
              You've got a few cards. Most of the time you just grab one and hope. GitSuited tells
              you the right one for every purchase, so you stop leaving rewards behind without
              thinking about it.
            </p>
            <div className="hero-form-wrap">
              <WaitlistForm surface="dark" />
              <p className="hero-micro">Free to join · No credit card required</p>
            </div>
          </div>

          <div className="verdict" aria-hidden="true">
            <div className="verdict-behind b1" />
            <div className="verdict-behind b2" />
            <div className="verdict-card">
              <div className="verdict-mark"><SuitedMark size={30} color="#111A2E" face="#FFFFFF" /></div>
              <div className="verdict-label">Use this</div>
              <div className="verdict-name">Sapphire</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="stats on-cream">
        <div className="container stats-inner">
          <div>
            <div className="stat-num tnum">290+</div>
            <div className="stat-label">cards in our database</div>
          </div>
          <div>
            <div className="stat-num tnum">Minutes</div>
            <div className="stat-label">to your first recommendation</div>
          </div>
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section id="features" className="section on-black">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Features</div>
            <h2 className="headline">Everything you need,<br />none of the homework.</h2>
            <p className="subhead">
              GitSuited does the optimizing a points obsessive would, so you never have to become one.
            </p>
          </div>

          <div className="features-grid">
            {[
              { g: glyph.card, title: 'The right card, instantly', desc: 'Tell us the category and amount. GitSuited names the card that earns most, and explains why in plain English.' },
              { g: glyph.statement, title: 'See what you actually earned', desc: 'Upload a statement (CSV or PDF). GitSuited sorts every purchase and shows what you earned and what you left behind.' },
              { g: glyph.compare, title: 'Compare cards honestly', desc: 'Put up to four cards side by side on rewards, perks, fees, and real net value, not just headline multipliers.' },
              { g: glyph.points, title: 'Points, without the spreadsheet', desc: 'Track points across programs and see the best way to use them, starting from where you actually want to go.' },
              { g: glyph.status, title: 'Status, if you want it', desc: 'Set an airline or hotel goal and GitSuited routes the right spend toward it. Ignore it entirely if you don\'t care.' },
              { g: glyph.window, title: 'Never miss a 0% window', desc: 'Add the date you opened a card and GitSuited warns you in the app as its 0% intro APR gets close to ending.' },
            ].map((f, i) => (
              <div className="feature" key={i}>
                <div className="feature-glyph">{f.g}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="section on-cream">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How it works</div>
            <h2 className="headline">Set up in minutes.</h2>
            <p className="subhead">
              No bank connection required to start. Add your cards and let GitSuited do the rest.
            </p>
          </div>
          <div className="steps">
            {[
              { num: '01', title: 'Add your cards', desc: 'Pick what you own from our database. Add household members or a business in seconds.' },
              { num: '02', title: 'Say what matters', desc: 'Cash back, travel, status, or just "the most value." GitSuited tailors every call to that.' },
              { num: '03', title: 'Check before you pay', desc: 'A quick look tells you the right card. Upload statements when you want to see earnings and trends.' },
            ].map((s, i) => (
              <div className="step" key={i}>
                <div className="step-num tnum">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOR BUSINESS ── */}
      <section id="business" className="section on-black">
        <div className="container business-grid">
          <div>
            <div className="eyebrow">For business owners</div>
            <h2 className="headline" style={{ marginTop: 18 }}>Built for the way<br />businesses actually spend.</h2>
            <p className="subhead" style={{ marginTop: 20 }}>
              Cards across multiple entities and employees are a mess to track. GitSuited keeps it in one place.
            </p>
            <ul className="business-list">
              <li>Assign each card to an entity</li>
              <li>Track spend and rewards per business</li>
              <li>Get recommendations filtered by entity</li>
              <li>Route large general spend toward status goals</li>
              <li>Manage multiple cardholders</li>
              <li>Upload statements for each card or account</li>
            </ul>
          </div>

          <div className="snapshot">
            <div className="snapshot-head">Example — illustrative</div>
            <div className="snapshot-title">Sample Business Snapshot</div>
            {[
              { label: 'Cards tracked', value: '4 cards' },
              { label: 'Monthly spend', value: '$12,400' },
              { label: 'Rewards earned', value: '+$341', accent: true },
              { label: 'Missed value', value: '-$89' },
              { label: 'Optimization rate', value: '79%' },
              { label: 'Best card this month', value: 'Amex Biz Gold' },
            ].map((row, i) => (
              <div className="snapshot-row" key={i}>
                <span className="label">{row.label}</span>
                <span className={`value tnum${row.accent ? ' accent' : ''}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDER NOTE ── */}
      <section className="section on-cream">
        <div className="container founder">
          <div className="eyebrow">Why I built this</div>
          <h2 className="headline">The wrong card cost us more than money.</h2>
          <div className="founder-body">
            <p>
              Four days. One airline. A baby, and no car seat, bassinet or bottles, because all of it
              had flown home without us. The airline's answer was a $150 voucher.
            </p>
            <p>
              The card I'd used to book that business trip had no travel insurance, so everything came
              out of our pocket: hotels, every meal, new clothes and a whole new set of baby essentials.
              We even bought new flights home on a different airline, just to get back in four days
              instead of five. Our baby's formula was sold out everywhere, so we had to switch brands
              in the middle of it all.
            </p>
            <p>
              The worst part? A card already in my wallet would have covered all of it. I just didn't
              know which one to use. And honestly, who does? Most of us have a handful of cards and no
              idea which one is right for the purchase in front of us.
            </p>
            <p>
              So I built GitSuited. It gives you one clear answer for every purchase, with no
              spreadsheets and no points expertise required.
            </p>
            <p>
              <strong>Then I put it to the test.</strong> For the past five months, I've let GitSuited
              pick the card for every purchase. Here's what that earned me:
            </p>
            <ul className="founder-wins">
              <li><strong>350,000+ United miles</strong>, worth about $4,500</li>
              <li><strong>Premier 1K</strong>, United's top published status</li>
              <li><strong>340 upgrade points</strong>, enough for about 17 first-class upgrades</li>
              <li><strong>11 United Club lounge visits</strong> and other card perks</li>
              <li><strong>Hilton Diamond</strong>, Hilton's top status</li>
              <li><strong>650,000 Hilton points</strong>, worth about $2,600</li>
            </ul>
            <p><strong>That's more than $11,000 in travel value from cards I already had.</strong></p>
            <p>
              This spring, my family is flying to Hawaii in lie-flat first class on tickets paid with
              miles, and all we're paying is the taxes. My parents are coming too, and we're using my
              upgrade points to move them up to first class with us.
            </p>
            <p>That's the difference the right card makes.</p>
            <p className="founder-sign">— Jen, founder</p>
            <p className="founder-fine">My personal results. Yours will depend on your cards and how much you spend.</p>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section on-plum final-cta">
        <div className="container">
          <h2 className="headline">Stop leaving money behind.</h2>
          <p className="subhead">Join the waitlist and be first in when we open access.</p>
          <WaitlistForm surface="light" />
          <p className="final-cta-micro">No spam. No credit card. Just the right card, every time.</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="nav-logo"><SuitedLogo /></div>
              <p>The smartest way to use the cards you already have.</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Product</h4>
                <ul>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#how-it-works">How It Works</a></li>
                  <li><a href="#business">For Business</a></li>
                  <li><a href="#join">Join Waitlist</a></li>
                  <li><a href="https://app.gitsuited.com/login">Log in</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <ul>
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
    </>
  )
}
