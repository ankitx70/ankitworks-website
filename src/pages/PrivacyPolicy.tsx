import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/lib/useSeo';

const sections = [
  {
    title: '1. Overview',
    body: 'This Privacy Policy explains how AnkitWorks ("we", "us") handles information submitted through this website. DRAFT CONTENT: insert your registered business name, location and any applicable registration details before publishing.',
  },
  {
    title: '2. Information We Collect',
    body: 'We collect only the information you choose to submit through our forms: your name, email address, brand or creator details, and any message you send us. Form submissions are delivered through our hosting provider\u2019s form service (Netlify Forms). DRAFT CONTENT: update this section if you add analytics or other data processors.',
  },
  {
    title: '3. How We Use Your Information',
    body: 'We use submitted information solely to respond to your enquiry, discuss potential collaborations, and communicate with you about matters you have contacted us about. We do not sell your information.',
  },
  {
    title: '4. Legal Basis (For EEA/UK Visitors)',
    body: 'If you are in the EEA or UK, our legal basis for processing your information is your consent (given when you submit a form) and our legitimate interest in responding to enquiries. DRAFT CONTENT: have this reviewed for GDPR/CCPA compliance before publishing.',
  },
  {
    title: '5. Data Retention',
    body: 'We keep form submissions only as long as needed to handle your enquiry and any follow-up conversation. DRAFT CONTENT: define a specific retention period that fits your workflow.',
  },
  {
    title: '6. Your Rights',
    body: 'You may request access to, correction of, or deletion of the information you have submitted. Contact us through the website to make a request.',
  },
  {
    title: '7. Third-Party Services',
    body: 'Form submissions are processed by Netlify (hosting and forms). We do not share your information with other third parties for marketing purposes. DRAFT CONTENT: update if you add analytics, advertising or CRM tools.',
  },
  {
    title: '8. Changes To This Policy',
    body: 'We may update this policy as the website evolves. The current version will always be published on this page.',
  },
  {
    title: '9. Contact',
    body: 'For privacy questions, use the contact form on this website. DRAFT CONTENT: add a dedicated contact email address before publishing.',
  },
];

export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy — AnkitWorks',
    description: 'How AnkitWorks collects, uses and protects information submitted through this website.',
    path: '/privacy-policy',
  });

  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-40 sm:px-8 sm:pt-48 lg:pb-32">
      <Reveal>
        <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-lime">
          Legal
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tightest text-paper sm:text-5xl">
          Privacy Policy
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
