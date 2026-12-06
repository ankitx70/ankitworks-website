import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Lightbulb, HeartHandshake, Map } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { useSeo } from '@/lib/useSeo';

const beliefs = [
  {
    icon: HeartHandshake,
    title: 'Meaningful Partnerships',
    text: 'The best collaborations happen when brand and creator genuinely fit. We would rather make fewer, better matches than more, louder ones.',
  },
  {
    icon: Compass,
    title: 'Relevant Creator Discovery',
    text: 'A large following means little without the right audience. Every creator we suggest is chosen for relevance first.',
  },
  {
    icon: Lightbulb,
    title: 'Transparent Communication',
    text: 'Clear expectations, honest timelines and direct conversations. No inflated promises, no surprises halfway through a campaign.',
  },
  {
    icon: Map,
    title: 'Thoughtful Coordination',
    text: 'Good campaigns are organized, not improvised. We keep every collaboration structured from brief to publish.',
  },
];

const principles = [
  'Relevance before reach, every time.',
  'Honest conversations, even when they are inconvenient.',
  'Clear expectations set before any content is created.',
  'Long-term professional relationships over quick wins.',
  'Respect for the craft of both brands and creators.',
  'Organized execution, not last-minute improvisation.',
];

export default function About() {
  useSeo({
    title: 'About — AnkitWorks',
    description:
      'Learn about AnkitWorks: our mission, our vision and the principles that guide how we connect brands with the right creators.',
    path: '/about',
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-lime/10 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-violet-brand/20 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="About AnkitWorks"
            title="A Small Agency With A Clear Idea Of What Matters."
            description="AnkitWorks is an emerging influencer marketing agency built on a simple belief: the right match changes everything."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-lime/25 bg-ink-soft p-8 sm:p-10">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-lime">
                Our Mission
              </span>
              <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-paper sm:text-3xl">
                To connect brands with the right creators and turn collaborations into
                meaningful opportunities for both sides.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-violet-brand/30 bg-ink-soft p-8 sm:p-10">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-violet-brand">
                Our Vision
              </span>
              <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-paper sm:text-3xl">
                A creator economy where every partnership feels authentic, every campaign
                is well run, and both brands and creators grow together.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-paper py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="We Take Influence Seriously."
            description="Influencer marketing works when it is treated as a craft — researched, planned and coordinated with care. That is the approach we bring to every brand and every creator we work with."
            light
          />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {beliefs.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="flex h-full flex-col border-t-2 border-ink/15 pt-6">
                  <b.icon className="h-7 w-7 text-ink" />
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="What We Believe"
            title="Principles We Work By."
            description="These are the standards we hold ourselves to on every collaboration, big or small."
          />
          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {principles.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="flex items-baseline gap-5 py-5"
              >
                <span className="font-display text-sm font-semibold text-lime">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-lg font-medium tracking-tight text-paper sm:text-xl">
                  {p}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-lime p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
                Sound Like The Kind Of Partner You Want?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
                Whether you are a brand or a creator, we would love to hear from you.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-8 py-4 font-display text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(0,0,0,0.6)]"
            >
              Get In Touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
