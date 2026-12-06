import { ConfigurableForm, type FieldConfig } from '@/components/forms/ConfigurableForm';

const followerRanges = [
  'Under 1,000',
  '1,000 – 10,000',
  '10,000 – 50,000',
  '50,000 – 100,000',
  '100,000 – 500,000',
  '500,000 – 1,000,000',
  'Over 1,000,000',
];

const fields: FieldConfig[] = [
  { name: 'fullName', label: 'Full name', placeholder: 'Jane Creator' },
  { name: 'email', label: 'Email address', type: 'email', placeholder: 'jane@email.com' },
  { name: 'instagramUsername', label: 'Instagram username', placeholder: '@yourhandle' },
  {
    name: 'instagramUrl',
    label: 'Instagram profile URL',
    placeholder: 'https://instagram.com/yourhandle',
  },
  {
    name: 'youtubeUrl',
    label: 'YouTube channel URL',
    placeholder: 'https://youtube.com/@yourchannel',
    optional: true,
  },
  {
    name: 'niche',
    label: 'Content niche',
    placeholder: 'e.g. travel, food, tech, lifestyle',
  },
  { name: 'country', label: 'Country', placeholder: 'e.g. India' },
  {
    name: 'followerRange',
    label: 'Approximate follower range',
    type: 'select',
    options: followerRanges,
  },
  {
    name: 'message',
    label: 'Additional message',
    type: 'textarea',
    half: false,
    placeholder: 'Anything else you would like us to know…',
    optional: true,
  },
];

export function CreatorInterestForm() {
  return (
    <ConfigurableForm
      formName="creator-interest"
      fields={fields}
      submitLabel="Join As A Creator"
      successTitle="You're on our list"
      successMessage="Thank you for your interest. We review every creator profile and will reach out when a relevant collaboration opportunity comes up. Joining does not guarantee collaborations or sponsorships."
    />
  );
}
