import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/lib/useSeo';

const sections = [
  {
    title: '1. Acceptance Of Terms',
    body: 'By using this website you agree to these Terms of Service. If you do not agree, please do not use the site. DRAFT CONTENT: insert your registered business name and governing jurisdiction before publishing.',
  },
  {
    title: '2. About AnkitWorks',
    body: 'AnkitWorks is an influencer marketing agency that connects brands with content creators. DRAFT CONTENT: insert registered entity details, if applicable, before publishing.',
  },
  {
    title: '3. No Guarantee Of Outcomes',
    body: 'AnkitWorks does not guarantee specific campaign results, creator availability, collaborations, sponsorships or earnings. For creators, submitting the interest form does not create any commitment to work together. All collaborations are subject to separate, individually agreed terms.',
  },
  {
    title: '4. Form Submissions',
    body: 'Information submitted through our forms is handled per our Privacy Policy. Please do not submit confidential business information through the forms; save that for agreed conversations.',
  },
  {
    title: '5. Intellectual Property',
    body: 'The content, design and branding of this website belong to AnkitWorks. Creator content referenced during collaborations remains owned by its creators unless agreed otherwise in writing. DRAFT CONTENT: have an IP lawyer review collaboration IP terms.',
  },
  {
    title: '6. Acceptable Use',
    body: 'You agree not to misuse this website: no attempts to disrupt the service, submit false information, or use content from the site without permission.',
  },
  {
    title: '7. Third-Party Links And Services',
    body: 'This website may reference third-party services (such as our hosting provider\u2019s form service). We are not responsible for those services\u2019 own terms and policies.',
  },
  {
    title: '8. Limitation Of Liability',
    body: 'To the extent permitted by law, AnkitWorks is not liable for indirect or consequential losses arising from use of this website. DRAFT CONTENT: have this limitation reviewed for your jurisdiction.',
  },
  {
    title: '9. Changes To These Terms',
    body: 'We may update these terms as the business evolves. The current version will always be published on this page.',
  },
];

export default function Terms() {
  useSeo({
    title: 'Terms of Service — AnkitWorks',
    description: 'Terms of Service for the AnkitWorks website and enquiry forms.',
    path: '/terms',
  });

  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-40 sm:px-8 sm:pt-48 lg:pb-32">
      <Reveal>
        <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-lime">
          Legal
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tightest text-paper sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm leading-relaxed text-amber-200">
          Draft version for review. Sections marked &ldquo;DRAFT CONTENT&rdquo; need
          business-specific details and legal review before publishing.
        </p>
      </Reveal>
      <div className="mt-12 flex flex-col gap-10">
        {sections.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.03}>
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-paper">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
