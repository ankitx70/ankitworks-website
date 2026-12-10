import { Target, Search, ClipboardList, MessagesSquare, Users, BarChart3, Mail, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { BrandEnquiryForm } from '@/components/forms/BrandEnquiryForm';
import { useSeo } from '@/lib/useSeo';
import { COLLABORATIONS_EMAIL } from '@/lib/contactInfo';

const whyInfluencer = [
  'Audiences trust creators more than traditional advertising.',
  'The right creator puts your brand in front of exactly the people who care.',
  'Creator content feels native, not interruptive.',
  'Partnerships build familiarity faster than one-off ads ever could.',
];

const howWeHelp = [
  {
    icon: Search,
    title: 'Creator Discovery & Selection',
    text: 'We research and shortlist creators based on niche, audience and content style, then assess each profile for engagement and audience suitability before you commit.',
  },
  {
    icon: ClipboardList,
    title: 'Campaign Planning',
    text: 'We organize deliverables, timelines and collaboration expectations into a clear plan, so both sides know exactly what is happening and when.',
  },
  {
    icon: MessagesSquare,
    title: 'Collaboration Coordination',
    text: 'We act as a single point of contact between your team and creators, keeping communication structured and reducing back-and-forth.',
  },
  {
    icon: BarChart3,
    title: 'Execution Support',
    text: 'We keep workflows aligned with the agreed campaign requirements from brief to publish, with check-ins at every milestone.',
  },
];

const process = [
  { index: '01', title: 'Tell us about your brand', text: 'Share your goals, audience and what you want the campaign to achieve.' },
  { index: '02', title: 'We discover and research', text: 'We build a researched shortlist of relevant creators for your campaign.' },
  { index: '03', title: 'We plan the collaboration', text: 'Deliverables, timelines and expectations are organized before anything starts.' },
  { index: '04', title: 'We coordinate and support', text: 'We manage communication and keep the workflow aligned through to publish.' },
];

export default function Brands() {
  useSeo({
    title: 'For Brands — AnkitWorks',
    description:
      'Find the creators who fit your brand. AnkitWorks helps brands discover relevant creators and coordinate influencer collaborations from brief to publish.',
    path: '/brands',
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime/15 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="For Brands"
            title="Find The Creators Who Fit Your Brand."
            description="We help brands discover relevant creators and run influencer collaborations that are researched, planned and well coordinated — not improvised."
          />
          <Reveal delay={0.15} className="mt-10">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-display text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(199,255,94,0.45)]"
            >
              Send A Brand Enquiry
            </a>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10 bg-paper py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Why Influencer Marketing"
            title="Why Bother With Creators At All?"
            description="Because attention has moved. People discover, evaluate and buy through creators they already trust."
            light
          />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyInfluencer.map((w, i) => (
              <Reveal key={w} delay={i * 0.08}>
                <li className="flex h-full flex-col border-t-2 border-ink/15 pt-6 text-sm leading-relaxed text-ink/80">
                  <Target className="mb-4 h-6 w-6 text-ink" />
                  {w}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="How We Help"
          title="Support At Every Stage Of The Collaboration."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {howWeHelp.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-ink-soft p-8 transition-all duration-300 hover:-translate-y-1 hover:border-lime/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/10">
                  <h.icon className="h-5 w-5 text-lime" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-paper">
                  {h.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-soft py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title="From First Message To Published Content."
          />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.index} delay={i * 0.08}>
                <li className="relative border-t border-lime/30 pt-6">
                  <span className="font-display text-sm font-semibold text-lime">{p.index}</span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-paper">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquiry" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Brand Enquiry"
          title="Tell Us What You're Planning."
          description="Fill in the form below and we will get back to you to discuss your campaign. The more context you share, the more useful our first conversation will be."
          align="center"
        />
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-white/10 bg-ink-soft p-6 sm:p-10">
            <BrandEnquiryForm />
          </div>
        </Reveal>
        <Reveal className="mt-8">
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-lime/25 bg-ink-soft p-6 text-center sm:flex-row sm:p-8 sm:text-left">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime/10">
                <Mail className="h-5 w-5 text-lime" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-paper">
                  Prefer To Email Directly?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Skip the form and reach us at
                </p>
                <a
                  href={`mailto:${COLLABORATIONS_EMAIL}`}
                  className="mt-1 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-lime underline-offset-4 hover:underline"
                >
                  {COLLABORATIONS_EMAIL}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <a
              href={`mailto:${COLLABORATIONS_EMAIL}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-6 py-3 font-display text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(199,255,94,0.45)]"
            >
              Email Us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
