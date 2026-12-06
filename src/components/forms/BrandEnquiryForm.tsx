import { ConfigurableForm, type FieldConfig } from '@/components/forms/ConfigurableForm';

const fields: FieldConfig[] = [
  { name: 'fullName', label: 'Full name', placeholder: 'Jane Doe' },
  { name: 'email', label: 'Work email', type: 'email', placeholder: 'jane@brand.com' },
  { name: 'company', label: 'Brand / company name', placeholder: 'Company Ltd.' },
  { name: 'website', label: 'Website or social profile', placeholder: 'https://…' },
  {
    name: 'industry',
    label: 'Industry / niche',
    type: 'select',
    options: [
      'Fashion & Apparel',
      'Beauty & Skincare',
      'Health & Fitness',
      'Food & Beverage',
      'Technology & Apps',
      'Travel & Hospitality',
      'Education',
      'Finance & Fintech',
      'Gaming & Entertainment',
      'Sustainable Living',
      'Other',
    ],
  },
  {
    name: 'objective',
    label: 'Campaign objective',
    type: 'select',
    options: [
      'Brand awareness',
      'Product launch',
      'App installs / signups',
      'Content creation',
      'Community engagement',
      'Sales / conversions',
      'Not sure yet — want to discuss',
    ],
  },
  {
    name: 'budget',
    label: 'Approximate campaign budget',
    placeholder: 'e.g. $5,000 – $10,000',
    optional: true,
  },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    half: false,
    placeholder: 'Tell us briefly what you have in mind…',
  },
];

export function BrandEnquiryForm() {
  return (
    <ConfigurableForm
      formName="brand-enquiry"
      fields={fields}
      submitLabel="Send Enquiry"
      successTitle="Enquiry received"
      successMessage="Thank you for reaching out. We will review your enquiry and get back to you at the email you provided."
    />
  );
}
