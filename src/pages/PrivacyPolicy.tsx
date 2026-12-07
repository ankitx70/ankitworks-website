
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/lib/useSeo';

const sections = [
  {
    title: '1. Overview',
    body: 'This Privacy Policy explains how AnkitWorks ("we", "us", or "our") collects, uses, stores and protects personal information submitted through our website and communication channels. AnkitWorks is an independently operated influencer marketing initiative based in India and is not currently registered as a company under the AnkitWorks name. By using our website or contacting us, you acknowledge the practices described in this policy.',
  },
  {
    title: '2. Information We Collect',
    body: 'We collect information that you voluntarily provide through our website forms or when you contact us directly. Depending on the enquiry, this may include your name, email address, brand or company name, website or social media profile, creator profile, follower range, content niche, campaign objectives, approximate campaign budget and any message or additional information you choose to provide. We do not ask you to submit passwords, payment-card information or other sensitive personal information through our enquiry forms.',
  },
  {
    title: '3. How We Use Your Information',
    body: 'We use the information you provide to respond to brand and creator enquiries, evaluate potential collaborations, understand campaign requirements, communicate about possible partnerships, coordinate follow-ups and maintain relevant business communication records. We may also use limited technical information to maintain website functionality, prevent spam and protect the website from misuse. We do not sell your personal information.',
  },
  {
    title: '4. How We Share Information',
    body: 'We do not sell or rent personal information. Information may be processed by service providers that help us operate this website and communicate with visitors. These currently include Netlify for website hosting and form submissions. If you contact us through Instagram or email, your communication will also be handled by the respective service provider under its own privacy practices. We only share enquiry information with a potential collaboration partner when it is relevant to the enquiry and appropriate to do so.',
  },
  {
    title: '5. Data Retention',
    body: 'We retain enquiry information for as long as reasonably necessary to respond to enquiries, manage active conversations, follow up on potential collaborations and maintain relevant business records. When information is no longer reasonably required for these purposes, we will take reasonable steps to delete or securely dispose of it, unless retention is required for a legitimate legal or administrative purpose.',
  },
  {
    title: '6. Your Privacy Choices and Rights',
    body: 'You may contact us to request access to, correction of or deletion of personal information you have submitted. You may also request that we stop using your information for further enquiry-related communication, subject to applicable legal requirements and legitimate record-keeping needs. To make a privacy-related request, email hello@ankitworks.in with sufficient details to help us identify your enquiry.',
  },
  {
    title: '7. Cookies, Analytics and Third-Party Services',
    body: 'Our website is hosted using Netlify, which may process technical information such as website requests and security-related data as part of providing its services. At the time of publication, we have not intentionally configured Google Analytics, Meta advertising pixels or third-party advertising trackers on this website. This may change if additional tools are introduced, in which case this policy will be updated where appropriate. External websites and platforms linked from our website have their own privacy policies and practices, which are outside our control.',
  },
  {
    title: '8. Information Security',
    body: 'We take reasonable steps to protect the information submitted through our website and limit its use to the purposes described in this policy. However, no website, online service or method of electronic transmission can be guaranteed to be completely secure. Please avoid sending confidential business information, passwords or sensitive personal information through general enquiry forms.',
  },
  {
    title: '9. Information Relating to Individuals Under 18',
    body: 'Individuals under the age of 18 should involve a parent or legal guardian when making enquiries or considering business-related collaborations through this website. We do not knowingly request sensitive personal information from children through our enquiry forms. A parent or legal guardian may contact us if they have a concern about information submitted by a minor.',
  },
  {
    title: '10. Changes to This Policy',
    body: 'We may update this Privacy Policy when our website, services, data practices or applicable legal requirements change. Any revised version will be published on this page. We encourage visitors to review this page periodically.',
  },
  {
    title: '11. Contact Us',
    body: 'For questions, concerns or requests relating to this Privacy Policy or your personal information, contact us at hello@ankitworks.in. You may also reach us through the official AnkitWorks Instagram profile at instagram.com/ankitworks.media.',
  },
];

export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy — AnkitWorks',
    description: 'Learn how AnkitWorks collects, uses, stores and protects information submitted through its website and communication channels.',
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
