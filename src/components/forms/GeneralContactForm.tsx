import { ConfigurableForm, type FieldConfig } from '@/components/forms/ConfigurableForm';

const fields: FieldConfig[] = [
  { name: 'name', label: 'Name', placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@email.com' },
  {
    name: 'enquiryType',
    label: 'Enquiry type',
    type: 'select',
    options: [
      'General question',
      'Brand enquiry',
      'Creator enquiry',
      'Partnership proposal',
      'Something else',
    ],
  },
  { name: 'subject', label: 'Subject', placeholder: 'What is this about?' },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    half: false,
    placeholder: 'Tell us a little more…',
  },
];

export function GeneralContactForm() {
  return (
    <ConfigurableForm
      formName="general-contact"
      fields={fields}
      submitLabel="Send Message"
      successTitle="Message sent"
      successMessage="Thank you for getting in touch. We will read your message and respond by email as soon as we can."
    />
  );
}
