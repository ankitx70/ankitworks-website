
import { Reveal } from '@/components/Reveal';
import { useSeo } from '@/lib/useSeo';

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: 'Welcome to AnkitWorks. These Terms of Service govern your access to and use of the AnkitWorks website, including its information, enquiry forms and communication features. By accessing or using this website, you agree to these terms. If you do not agree, please discontinue using the website.',
  },
  {
    title: '2. About AnkitWorks',
    body: 'AnkitWorks is an independently operated influencer marketing initiative based in India. It focuses on connecting brands with content creators and exploring potential influencer marketing collaborations. AnkitWorks is not currently registered as a company under the AnkitWorks name. Information on this website is provided to explain our services and invite enquiries.',
  },
  {
    title: '3. Services and No Guarantee of Outcomes',
    body: 'AnkitWorks may assist with creator discovery, influencer marketing strategy, brand-creator introductions, campaign coordination and related collaboration services. Submitting an enquiry or creator interest form does not guarantee acceptance, creator selection, campaign approval, a partnership, sponsorship, payment or any particular business result. All potential collaborations depend on suitability, availability and separate mutual agreement.',
  },
  {
    title: '4. Enquiries and Website Submissions',
    body: 'You agree to provide accurate and reasonably complete information when using our enquiry forms or contacting us. Submitting a form is an expression of interest and does not automatically create a client relationship, agency appointment, partnership, employment relationship or binding commercial agreement. Please do not submit passwords, payment-card information, confidential documents or sensitive personal information through general enquiry forms. Information submitted through the website is handled according to our Privacy Policy.',
  },
  {
    title: '5. Separate Collaboration Agreements',
    body: 'Any actual brand campaign, creator collaboration or paid agency engagement will be subject to separate terms agreed in writing by the relevant parties. Such terms may cover campaign scope, deliverables, timelines, fees, payment arrangements, content usage rights, approvals, cancellations, responsibilities and other applicable conditions. These website Terms of Service do not replace or automatically form part of a separate campaign or creator agreement. Any binding commercial arrangement will proceed only through a separate written agreement entered into by parties legally competent to do so and with any legally required authorization or involvement.',
  },
  {
    title: '6. Intellectual Property',
    body: 'Unless otherwise stated, the original website design, written content, branding, graphics and other materials published on this website are owned by or used with permission by AnkitWorks. You may view and use this website for personal or legitimate business enquiry purposes. You may not reproduce, distribute, commercially exploit or modify website materials without prior permission. Content created by individual creators remains subject to the rights of those creators and any separate written collaboration agreement.',
  },
  {
    title: '7. Acceptable Use',
    body: 'You agree to use this website lawfully and responsibly. You must not knowingly submit false or misleading information, interfere with website functionality, attempt unauthorized access, introduce malicious code, misuse enquiry forms or use website content in a way that infringes another person’s rights or violates applicable law.',
  },
  {
    title: '8. Third-Party Websites and Services',
    body: 'This website may contain links to third-party platforms and services, including Instagram and Netlify-supported services. These platforms operate independently and are governed by their own terms, privacy policies and practices. AnkitWorks does not control and is not responsible for the availability, content, security or policies of external websites.',
  },
  {
    title: '9. Website Availability and Disclaimer',
    body: 'We aim to keep the website accessible and its information reasonably accurate. However, we do not guarantee uninterrupted availability, error-free operation or that all website information will always be complete or current. Website content is provided for general informational purposes and should not be treated as a guarantee, professional advice or a promise of campaign performance.',
  },
  {
    title: '10. Limitation of Liability',
    body: 'To the maximum extent permitted under applicable law, AnkitWorks will not be responsible for indirect or consequential losses arising solely from the use of this informational website or temporary inability to access it. Nothing in these terms excludes or limits liability or rights that cannot legally be excluded or limited under applicable law.',
  },
  {
    title: '11. Changes to These Terms',
    body: 'We may revise these Terms of Service when our website, services or applicable legal requirements change. Updated terms will be published on this page. Continued use of the website after an update constitutes acceptance of the revised terms to the extent permitted by applicable law.',
  },
  {
    title: '12. Governing Law and Jurisdiction',
    body: 'These Terms of Service are governed by the laws of India. Any dispute arising from the use of this website will be subject to the jurisdiction of courts competent under applicable Indian law. Nothing in this section is intended to restrict any rights or remedies that cannot legally be restricted.',
  },
  {
    title: '13. Contact',
    body: 'If you have questions regarding these Terms of Service, you can contact AnkitWorks at hello@ankitworks.in or through the official Instagram profile at instagram.com/ankitworks.media.',
  },
];

export default function Terms() {
  useSeo({
    title: 'Terms of Service — AnkitWorks',
    description: 'Terms governing the use of the AnkitWorks website, enquiry forms and influencer marketing information.',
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
