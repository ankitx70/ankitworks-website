import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { useSeo } from '@/lib/useSeo';

const services = [
  {
    title: 'Influencer Discovery',
    text: 'Finding relevant creators based on niche, audience, content style and campaign requirements.',
  },
  {
    title: 'Creator Research',
    text: 'Researching profiles, engagement indicators, content relevance and audience suitability.',
  },
  {
    title: 'Brand-Creator Matchmaking',
    text: 'Connecting brands with suitable creators based on campaign objectives and values.',
  },
  {
    title: 'Campaign Planning',
    text: 'Organizing requirements, deliverables, timelines and collaboration expectations.',
  },
  {
    title: 'Collaboration Coordination',
    text: 'Supporting clear communication between brands and creators throughout the partnership.',
  },
  {
    title: 'Execution Support',
    text: 'Keeping collaboration workflows organized and aligned from brief to publish.',
  },
];

const stages = [
  {
    index: '01',
    title: 'Discover',
    text: 'We learn about your brand, goals and audience — then research the creators who genuinely fit.',
  },
  {
    index: '02',
    title: 'Strategize',
    text: 'We shape the campaign: objectives, deliverables, timelines and the collaboration structure.',
  },
  {
    index: '03',
    title: 'Connect',
    text: 'We introduce brands and creators, align expectations and set the partnership up to succeed.',
  },
  {
    index: '04',
    title: 'Execute',
    text: 'We coordinate the workflow from brief to publish, keeping everything organized and on track.',
  },
];

function ServiceItem({ service, index }: { service: (typeof services)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <Link
        to="/services"
        className="group flex items-start justify-between gap-6 border-t border-white/10 py-7 transition-colors first:border-t-0 hover:border-lime/40 sm:py-8"
      >
        <div className="flex items-start gap-5 sm:gap-8">
          <span className="mt-1 font-display text-xs font-semibold text-lime sm:text-sm">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-paper transition-colors group-hover:text-lime sm:text-2xl">
              {service.title}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{service.text}</p>
          </div>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime" />
      </Link>
    </Reveal>
  );
}

export default function Home() {
  useSeo({
    title: 'AnkitWorks — Where Brands Meet Influence',
    description:
      'We bring brands and creators together through thoughtful influencer partnerships, strategic matchmaking and seamless collaboration.',
    path: '/',
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -60]);

  return (
    <>
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-violet-brand/25 blur-[130px]" />
          <div className="absolute right-0 top-1/2 h-72 w-72 rounded-full bg-lime/15 blur-[120px]" />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:72px_72px]"
        />

        <motion.div style={{ y: heroY }} className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8 sm:pt-40">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-display text-xs font-medium tracking-wide text-paper/80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Influencer Marketing Agency
          </motion.p>

          <h1 className="mt-8 font-display font-bold tracking-tightest leading-[0.98] text-paper">
            {['Where Brands', 'Meet Influence.'].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block text-[clamp(2.6rem,9vw,7rem)]"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 1 ? (
                    <>
                      Meet <span className="text-lime">Influence.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            We bring brands and creators together through thoughtful influencer
            partnerships, strategic matchmaking and seamless collaboration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button to="/brands">
              Work With Us
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button to="/creators" variant="ghost">
              Join As A Creator
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ArrowDown className="h-5 w-5 animate-bounce text-muted" />
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading eyebrow="Who We Are" title="Built For The Right Match." />
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="text-lg leading-relaxed text-paper/90 sm:text-xl">
                AnkitWorks is an emerging influencer marketing agency with one focus:
                connecting brands with the right creators, and helping creators discover
                brand collaborations that actually make sense for them.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="leading-relaxed text-muted">
                We are not a volume game. We do not chase follower counts or push
                one-size-fits-all campaigns. Instead, we take the time to understand what a
                brand stands for and what a creator&apos;s audience cares about — then bring
                the two together with clear expectations, honest communication and
                thoughtful coordination from start to finish.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="leading-relaxed text-muted">
                Whether you are launching a product, building awareness or looking for your
                next meaningful collaboration, we are here to make the process feel
                considered rather than chaotic.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-soft py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Services That Cover The Whole Collaboration."
            description="From the first creator search to the final publish, every stage of a partnership is covered."
          />
          <div className="mt-14">
            {services.map((s, i) => (
              <ServiceItem key={s.title} service={s} index={i} />
            ))}
          </div>
          <Reveal className="mt-10">
            <Button to="/services" variant="ghost">
              See All Services
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="How We Work"
          title="A Simple Process, Done Carefully."
          description="Four stages that take a collaboration from first conversation to published content."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, i) => (
            <Reveal key={stage.index} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-soft p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/40">
                <span className="font-display text-4xl font-bold text-white/10 transition-colors duration-300 group-hover:text-lime/30">
                  {stage.index}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-paper">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{stage.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <Reveal>
          <div className="grid gap-10 rounded-3xl border border-lime/25 bg-gradient-to-br from-ink-soft to-ink p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-lime">
                For Brands
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-paper sm:text-4xl">
                Find Creators Who Fit Your Brand.
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Tell us your goals and we will discover relevant creators, research their
                fit, and coordinate the collaboration from brief to publish. You get a
                partnership that feels considered, not transactional.
              </p>
              <Button to="/brands" className="mt-8">
                Explore Brand Partnerships
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="self-center rounded-2xl border border-violet-brand/30 bg-ink p-8">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-violet-brand">
                For Creators
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-paper sm:text-4xl">
                Discover Opportunities That Fit Your Content.
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Join AnkitWorks and put your profile in front of brands looking for
                creators like you. We match you with collaboration opportunities that
                align with your niche, style and audience.
              </p>
              <Button to="/creators" variant="ghost" className="mt-8">
                Explore Creator Opportunities
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[140px]" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tightest leading-[1.05] text-paper sm:text-6xl">
              Let&apos;s Create Something{' '}
              <span className="text-lime">That Matters.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Ready to find your next partnership? Tell us what you have in mind and we
              will take it from there.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <Button to="/contact">
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
