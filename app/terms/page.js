import LegalPage, { BRAND, CONTACT_EMAIL } from '../legal'

export const metadata = {
  title: `Terms of Use — ${BRAND}`,
  description: `The terms for using the ${BRAND} website and app.`,
}

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="December 7, 2026">
      <p>
        {BRAND} is operated by GitSuited LLC ("we" or "us"). These terms cover your use of this
        website (gitsuited.com) and the {BRAND} app at app.gitsuited.com. By using either one, creating an account or joining the waitlist, you
        agree to them.
      </p>

      <h2>Your account</h2>
      <p>
        You need to be at least 18 to create an account. Please give accurate information and keep
        your password private. You're responsible for what happens under your account.
      </p>

      <h2>The waitlist</h2>
      <p>
        Joining the waitlist is free and does not guarantee any particular feature, launch date or
        price. You can leave the waitlist at any time.
      </p>

      <h2>Not financial advice</h2>
      <p>
        {BRAND} is an informational tool. Nothing in the website or app is financial, legal or tax
        advice, and we are not a bank, lender or card issuer. You decide which card to use and
        which cards to apply for.
      </p>
      <p>
        Recommendations are based on the information you give us and on card terms we collect from
        public sources. Rewards, fees, insurance and other benefits change often, and our information
        may be out of date or wrong. Always check the issuer's current terms before you rely on a
        benefit or apply for a card.
      </p>

      <h2>AI features</h2>
      <p>
        Some features use AI, including the in-app assistant and statement reading. AI can make
        mistakes, so review its answers and anything it reads from your statements before you rely
        on them. Replies to your help messages may be drafted with AI, but a person reviews and
        sends every one.
      </p>

      <h2>Price</h2>
      <p>
        {BRAND} is free to use today. We may add paid features in the future. If we do, we'll tell
        you the price before you're charged, and you won't be charged without agreeing.
      </p>

      <h2>Ads and affiliate links</h2>
      <p>
        {BRAND} may show labeled ads and include links to credit cards that may earn us a
        commission if you apply and are approved. Those links will be clearly marked. Card
        companies can't pay to change our recommendations or rankings. Whether to apply for a card
        is always your decision, and the card's issuer decides whether to approve you.
      </p>

      <h2>No affiliation</h2>
      <p>
        {BRAND} is not affiliated with, endorsed by or sponsored by any card issuer, airline, hotel or
        payment network. An affiliate link or ad is a paid arrangement, not an endorsement. Card
        and program names belong to their owners and are used only to identify them.
      </p>

      <h2>Examples and testimonials</h2>
      <p>
        Sample numbers, cards and results shown on the website are examples only. Personal stories,
        including our founder's, describe one person's results and are not promises of what you
        will earn.
      </p>

      <h2>Fair use</h2>
      <p>
        Please don't misuse {BRAND}, try to break it, access other people's accounts, or sign other
        people up without their permission. The content and design of the website and app belong to{' '}
        {BRAND}. We may suspend accounts that break these terms.
      </p>

      <h2>No warranty</h2>
      <p>
        {BRAND} is provided "as is." To the fullest extent allowed by law, we are not liable for any
        losses arising from your use of the website or app, including rewards or benefits you didn't
        receive.
      </p>

      <h2>Closing your account</h2>
      <p>
        You can stop using {BRAND} at any time. To delete your account and all of its data, go to
        Settings › Account › Delete account in the app. Deleting is permanent. If you need help,
        email {mail}.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms as {BRAND} grows. The date at the top shows when they last
        changed. If we make a significant change, we'll let you know in the app or by email.
      </p>

      <h2>Contact</h2>
      <p>Questions? Email {mail}.</p>
    </LegalPage>
  )
}
