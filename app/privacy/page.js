import LegalPage, { BRAND, CONTACT_EMAIL } from '../legal'

export const metadata = {
  title: `Privacy Policy — ${BRAND}`,
  description: `How ${BRAND} collects, uses and protects your information on gitsuited.com and in the ${BRAND} app.`,
}

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 5, 2026">
      <p>
        {BRAND} is operated by GitSuited LLC ("we" or "us"). This policy explains what we collect,
        why, and what we do with it. It covers this website (gitsuited.com) and the {BRAND} app at
        app.gitsuited.com.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>We collect what you give us so the app can recommend the right card.</li>
        <li>We don't connect to your bank. You add your cards yourself and choose which statements to upload.</li>
        <li>We don't sell your personal information.</li>
        <li>You can ask us to delete your account and data at any time.</li>
      </ul>

      <h2>What we collect</h2>
      <p><strong>On this website.</strong> If you join the waitlist, we collect the email address you enter.</p>
      <p><strong>In the app.</strong> When you create an account and use {BRAND}, we store:</p>
      <ul>
        <li>Your login details (email address and password) and basic profile information.</li>
        <li>The cards you add, and details you enter about them, such as annual-fee dates, sign-up bonuses, perks and offers.</li>
        <li>Points and loyalty balances, and any status goals you set.</li>
        <li>Household members, cardholders and businesses you add.</li>
        <li>Statements you upload (CSV or PDF) and the transactions in them.</li>
      </ul>
      <p>
        Some settings, such as where you are in setup, are saved in your own browser rather than on
        our servers.
      </p>
      <p>
        <strong>Automatically.</strong> Like most websites and apps, our hosting provider records basic
        technical information, such as your browser type and IP address, to keep the service
        running and secure.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To run the app: recommend cards, show what you've earned and missed, and track your perks, points and goals.</li>
        <li>To send you updates about {BRAND}, including waitlist and product emails. Every email has an unsubscribe link.</li>
        <li>To keep {BRAND} secure, fix problems and improve it.</li>
      </ul>

      <h2>AI features</h2>
      <p>
        The in-app assistant and statement reading use Anthropic's Claude AI. When you use them,
        the relevant text, such as your question or the contents of a PDF statement you upload, is
        sent to Anthropic to produce a response. You review what the app reads from a statement
        before anything is saved.
      </p>

      <h2>Who we share it with</h2>
      <p>We use trusted service providers to run {BRAND}. They may use your information only to provide their services to us:</p>
      <ul>
        <li>Vercel, which hosts the website and app.</li>
        <li>Supabase, which stores accounts and app data.</li>
        <li>Anthropic, which powers the AI features described above.</li>
        <li>Our email provider, which stores waitlist sign-ups and sends emails.</li>
      </ul>
      <p>
        We may also share information if the law requires it, or as part of a sale or merger of the
        business, in which case this policy would continue to apply to your information.
      </p>
      <p>
        We don't sell your personal information. If we ever add advertising or partner offers, we'll
        update this policy before we do.
      </p>

      <h2>Keeping and deleting your data</h2>
      <p>
        We keep your information while your account is open. To delete your account and the data
        in it, or to be removed from the waitlist, email {mail} and we'll take care of it.
      </p>

      <h2>Security</h2>
      <p>
        We use established providers and encrypted connections to protect your information. No
        system is perfectly secure, so please don't upload anything you don't need to, such as full
        card numbers.
      </p>

      <h2>Children</h2>
      <p>{BRAND} is for adults. We don't knowingly collect information from anyone under 18.</p>

      <h2>Changes</h2>
      <p>
        We'll update this policy as {BRAND} grows. The date at the top shows when it last changed. If
        we make a significant change, we'll let you know in the app or by email.
      </p>

      <h2>Contact</h2>
      <p>Questions about privacy? Email {mail}.</p>
    </LegalPage>
  )
}
