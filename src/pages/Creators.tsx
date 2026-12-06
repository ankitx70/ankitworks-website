import {
  Video,
  Handshake,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Compass,
  MessagesSquare,
  Instagram,
  ArrowUpRight,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { CreatorInterestForm } from '@/components/forms/CreatorInterestForm';
import { useSeo } from '@/lib/useSeo';
import { INSTAGRAM_URL } from '@/lib/contactInfo';

const opportunities = [
  {
    icon: Handshake,
    title: 'Relevant Brand Collaborations',
    text: 'We look for opportunities that fit your niche, content style and audience — not just whoever has budget this month.',
  },
  {
    icon: Compass,
    title: 'Brands That Match Your Values',
    text: 'A partnership should feel like something you would genuinely make content about. We match on values and tone, not just category.',
  },
  {
    icon: TrendingUp,
    title: 'Room To Grow',
    text: 'As your content evolves, we keep your profile in front of brands looking for creators at your level and beyond.',
  },
];

const howItWorks = [
  { index: '01', title: 'Share your profile', text: 'Fill in the interest form with your handles, niche and audience details.' },
  { index: '02', title: 'We review and research', text: 'We review your content and audience to understand the kind of collaborations that fit you.' },
  { index: '03', title: 'We reach out when there is a match', text: 'When a relevant brand opportunity comes up, we contact you with the details.' },
  { index: '04', title: 'You decide', text: 'Every collaboration is your choice. We coordinate the details if you accept.' },
];

const expectations = [
  {
    icon: ShieldCheck,
    title: 'Clear Expectations',
    text: 'Before any collaboration starts, you will know what the brand wants, what the deliverables are and when things are due.',
  },
  {
    icon: MessagesSquare,
    title: 'A Real Point Of Contact',
    text: 'You get a coordinator who handles the back-and-forth, so you can focus on creating content rather than chasing briefs.',
  },
  {
    icon: Video,
    title: 'Creative Respect',
    text: 'Your voice is why brands want you. We encourage collaborations that leave room for your style, not scripts that erase it.',
  },
  {
    icon: Sparkles,
    title: 'Considered Matches',
    text: 'We would rather bring you fewer, better-fitting opportunities than flood your inbox with anything.',
  },
];

const whyJoin = [
  'We do the brand-side digging so you don\u2019t have to.',
  'Your profile is represented honestly — no inflated promises.',
  'We coordinate briefs, timelines and communication for you.',
  'We only bring opportunities relevant to your content and audience.',
];

export default function Creators() {
  useSeo({
    title: 'For Creators — AnkitWorks',
    description:
      'Your content deserves the right opportunities. Join AnkitWorks and get discovered by brands looking for creators in your niche.',
    path: '/creators',
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-violet-brand/25 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="For Creators"
            title="Your Content Deserves The Right Opportunities."
            description="You spend hours making content your audience loves. AnkitWorks helps you discover brand collaboration opportunities that actually fit — and handles the coordination when they happen."
          />
          <Reveal delay={0.15} className="mt-10">
            <a
              href="#interest"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-display text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(199,255,94,0.45)]"
            >
              Join As A Creator
            </a>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-paper py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Opportunities"
            title="What Kind Of Opportunities?"
            description="We focus on collaborations that make sense for you as a creator — not just any brand with a budget."
            light
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {opportunities.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08}>
                <div className="h-full border-t-2 border-ink/15 pt-6">
                  <o.icon className="h-7 w-7 text-ink" />
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                    {o.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="How It Works"
          title="How Collaboration Works."
          description="No complicated sign-up process. Tell us who you are, and we take it from there."
        />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((s, i) => (
            <Reveal key={s.index} delay={i * 0.08}>
              <li className="relative border-t border-lime/30 pt-6">
                <span className="font-display text-sm font-semibold text-lime">{s.index}</span>
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-paper">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-y border-white/10 bg-ink-soft py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What To Expect"
            title="What Creators Can Expect From Us."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {expectations.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-ink p-8 transition-all duration-300 hover:-translate-y-1 hover:border-lime/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/10">
                    <e.icon className="h-5 w-5 text-lime" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-paper">
                    {e.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="Why Join"
            title="Why Creators Join AnkitWorks."
            description="Joining is free. There is no exclusivity and no obligation to accept any opportunity."
          />
          <ul className="flex flex-col justify-center gap-5">
            {whyJoin.map((w, i) => (
              <Reveal key={w} delay={i * 0.06}>
                <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-soft p-5 text-sm leading-relaxed text-paper/85">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  {w}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="interest"
        className="mx-auto max-w-4xl scroll-mt-24 px-5 pb-24 sm:px-8 lg:pb-32"
      >
        <SectionHeading
          eyebrow="Creator Interest"
          title="Tell Us About You And Your Content."
          description="Fill in the form below so we can understand your niche and audience. Joining does not guarantee collaborations, sponsorships or earnings — but it does put your profile in front of brands looking for creators like you."
          align="center"
        />
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-white/10 bg-ink-soft p-6 sm:p-10">
            <CreatorInterestForm />
          </div>
        </Reveal>
        <Reveal className="mt-8">
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-violet-brand/30 bg-ink-soft p-6 text-center sm:flex-row sm:p-8 sm:text-left">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-brand/15">
                <Instagram className="h-5 w-5 text-violet-brand" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-paper">
                  Reach Us On Instagram
                </h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
                  Prefer to say hello directly? Message us on Instagram and we will get
                  back to you.
                </p>
              </div>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AnkitWorks on Instagram (opens in a new tab)"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-violet-brand px-6 py-3 font-display text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(118,86,255,0.5)]"
            >
              Message Us On Instagram
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
