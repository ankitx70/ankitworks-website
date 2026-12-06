import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { useSeo } from '@/lib/useSeo';

interface Service {
  index: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  cta: string;
  ctaTo: string;
}

const services: Service[] = [
  {
    index: '01',
    title: 'Influencer Discovery',
    tagline: 'Find the creators who actually fit.',
    description:
      'Relevance beats reach. We look beyond follower counts to find creators whose niche, audience and content style genuinely align with your campaign requirements.',
    benefits: [
      'Shortlists built around your niche and campaign goals',
      'Content-style matching, not just category matching',
      'Creators whose audiences resemble your customers',
    ],
    cta: 'Explore Brand Partnerships',
    ctaTo: '/brands',
  },
  {
    index: '02',
    title: 'Creator Research',
    tagline: 'Every profile, properly researched.',
    description:
      'Before a creator makes a shortlist, we research their profiles, engagement indicators, content relevance and audience suitability, so you make decisions based on substance.',
    benefits: [
      'Profile and content relevance review',
      'Engagement indicator checks',
      'Audience suitability assessment',
    ],
    cta: 'Explore Brand Partnerships',
    ctaTo: '/brands',
  },
  {
    index: '03',
    title: 'Brand-Creator Matchmaking',
    tagline: 'Partnerships that feel natural.',
    description:
      'We connect brands with suitable creators based on campaign objectives, values and tone, so collaborations land as authentic recommendations rather than obvious ads.',
    benefits: [
      'Objective-driven matching',
      'Values and tone alignment',
      'A focus on long-term fit over one-off deals',
    ],
    cta: 'Explore Brand Partnerships',
    ctaTo: '/brands',
  },
  {
    index: '04',
    title: 'Influencer Campaign Planning',
    tagline: 'Clarity before anything goes live.',
    description:
      'We help organize campaign requirements, deliverables, timelines and collaboration expectations into a clear plan that both brands and creators can work from with confidence.',
    benefits: [
      'Structured deliverables and timelines',
      'Documented collaboration expectations',
      'Fewer surprises mid-campaign',
    ],
    cta: 'Explore Brand Partnerships',
    ctaTo: '/brands',
  },
  {
    index: '05',
    title: 'Collaboration Coordination',
    tagline: 'One point of contact, less friction.',
    description:
      'We support communication between brands and creators throughout the partnership, keeping conversations organized and everyone moving in the same direction.',
    benefits: [
      'A single point of coordination',
      'Structured, transparent communication',
      'Less back-and-forth for both sides',
    ],
    cta: 'Explore Creator Opportunities',
    ctaTo: '/creators',
  },
  {
    index: '06',
    title: 'Campaign Execution Support',
    tagline: 'Keep everything on track.',
    description:
      'From brief to publish, we help keep collaboration workflows organized and aligned with the agreed campaign requirements, so nothing slips through the cracks.',
    benefits: [
      'Workflow and milestone tracking',
      'Timely check-ins at each stage',
      'Aligned handovers and wrap-ups',
    ],
    cta: 'Explore Creator Opportunities',
    ctaTo: '/creators',
  },
];

function ServiceSection({ service }: { service: Service }) {
  return (
    <Reveal>
      <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-soft p-8 transition-colors duration-500 hover:border-lime/30 sm:p-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[7rem] font-bold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-lime/10 sm:text-[10rem]"
        >
          {service.index}
        </span>

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-lime">
              Service {service.index}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-paper sm:text-4xl">
              {service.title}
            </h2>
            <p className="mt-2 font-display text-lg font-medium text-lime/90">{service.tagline}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {service.description}
            </p>
            <Link
              to={service.ctaTo}
              className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-lime underline-offset-4 transition-all hover:underline"
            >
              {service.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="self-center rounded-2xl border border-white/10 bg-ink p-7">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-paper/60">
              What This Gives You
            </h3>
            <ul className="mt-5 space-y-4">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-paper/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function ServicesPage() {
  useSeo({
    title: 'Services — AnkitWorks',
    description:
      'Influencer discovery, creator research, matchmaking, campaign planning, coordination and execution support. Explore AnkitWorks influencer marketing services.',
    path: '/services',
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-brand/20 blur-[140px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Everything A Good Collaboration Needs.
              </>
            }
            description="Six focused services that take a collaboration from first idea to published content — without the guesswork."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="flex flex-col gap-6">
          {services.map((s) => (
            <ServiceSection key={s.index} service={s} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-lime p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
            <div className="flex items-start gap-5">
              <Sparkles className="h-8 w-8 shrink-0 text-ink" />
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
                  Not Sure Which Service Fits?
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
                  Tell us where you are in your influencer marketing journey and we will
                  point you to the right starting point.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-8 py-4 font-display text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(0,0,0,0.6)]"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
