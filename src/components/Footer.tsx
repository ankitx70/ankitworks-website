import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/contactInfo';

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

const enquiryLinks = [
  { label: 'For Brands', to: '/brands' },
  { label: 'For Creators', to: '/creators' },
  { label: 'Brand Enquiry', to: '/brands#enquiry' },
  { label: 'Creator Interest', to: '/creators#interest' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="font-display text-2xl font-bold tracking-tight text-paper">
              Ankit<span className="text-lime">Works</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              An emerging influencer marketing agency connecting brands with the right
              creators to turn collaborations into meaningful opportunities.
            </p>
            <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.2em] text-lime">
              Where Brands Meet Influence
            </p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-lime"
              >
                <Mail className="h-4 w-4" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AnkitWorks on Instagram (opens in a new tab)"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-lime"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>
          </div>

          <nav aria-label="Explore">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted transition-colors hover:text-lime"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Enquiries">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">
              Enquiries
            </h3>
            <ul className="mt-5 space-y-3">
              {enquiryLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted transition-colors hover:text-lime"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">
              Legal
            </h3>
            <ul className="mt-5 space-y-3">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted transition-colors hover:text-lime"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} AnkitWorks. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Influencer marketing, done thoughtfully.
          </p>
        </div>
      </div>
    </footer>
  );
}
