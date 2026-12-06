import { Mail, Handshake, Sparkles, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { GeneralContactForm } from '@/components/forms/GeneralContactForm';
import { useSeo } from '@/lib/useSeo';
import { CONTACT_EMAIL, INSTAGRAM_URL } from '@/lib/contactInfo';

export default function Contact() {
  useSeo({
    title: 'Contact — AnkitWorks',
    description:
      "Have something in mind? Let's talk. Reach AnkitWorks for brand enquiries, creator enquiries or general questions.",
    path: '/contact',
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-lime/15 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Have Something In Mind? <span className="text-lime">Let&apos;s Talk.</span>
              </>
            }
            description="Whether you are a brand planning a campaign, a creator looking for opportunities, or just curious about what we do — we would love to hear from you."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="grid gap-5 sm:grid-cols-2">
          <Reveal>
            <Link
              to="/brands#enquiry"
              className="group flex h-full flex-col justify-between rounded-2xl border border-lime/25 bg-ink-soft p-8 transition-all duration-300 hover:-translate-y-1 hover:border-lime/50"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/10">
                  <Handshake className="h-5 w-5 text-lime" />
                </div>
                <h2 className="mt-6 font-display text-xl font-bold tracking-tight text-paper">
                  You&apos;re A Brand
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Planning a campaign or want to explore creator partnerships? Use our
                  brand enquiry form so we get the full context.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-lime">
                Go to Brand Enquiry
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              to="/creators#interest"
              className="group flex h-full flex-col justify-between rounded-2xl border border-violet-brand/30 bg-ink-soft p-8 transition-all duration-300 hover:-translate-y-1 hover:border-violet-brand/60"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-brand/15">
                  <Sparkles className="h-5 w-5 text-violet-brand" />
                </div>
                <h2 className="mt-6 font-display text-xl font-bold tracking-tight text-paper">
                  You&apos;re A Creator
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Interested in brand collaborations? Fill in the creator interest form so
                  we can understand your content and audience.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-violet-brand">
                Go to Creator Interest
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8 lg:pb-32">
        <SectionHeading
          eyebrow="General Enquiries"
          title="Or Send Us A Message Directly."
          description="For anything else — questions, feedback or partnership ideas — use the form below and we will respond by email."
          align="center"
        />
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-white/10 bg-ink-soft p-6 sm:p-10">
            <GeneralContactForm />
          </div>
        </Reveal>
      </section>

      <section className="border-t border-white/10 bg-ink-soft py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 text-center sm:px-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/10">
            <Mail className="h-5 w-5 text-lime" />
          </div>
          <h2 className="font-display text-xl font-bold tracking-tight text-paper">
            Prefer To Keep It Short?
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            A one-line message is enough to start. Tell us who you are and what you are
            thinking — we will ask the right questions from there.
          </p>
          <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold text-paper ring-1 ring-white/25 transition-all duration-300 hover:text-lime hover:ring-lime"
            >
              <Mail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AnkitWorks on Instagram (opens in a new tab)"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold text-paper ring-1 ring-white/25 transition-all duration-300 hover:text-lime hover:ring-lime"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
