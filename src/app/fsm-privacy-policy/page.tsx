import type { Metadata } from 'next';
import { FsmPrivacyPolicyView } from '../../components/FsmPrivacyPolicyView';

export const metadata: Metadata = {
  title: 'PugArch FSM Privacy Policy — PugArch Technology Pvt. Ltd.',
  description:
    'Privacy Policy for the PugArch FSM mobile application, covering personal information, GPS location, facial recognition images, log data, cookies, and data security.',
  openGraph: {
    title: 'PugArch FSM Privacy Policy — PugArch Technology Pvt. Ltd.',
    description:
      'Privacy Policy for the PugArch FSM mobile application provided by PugArch Technology Pvt. Ltd.',
    type: 'website',
  },
};

export default function FsmPrivacyPolicyPage() {
  return <FsmPrivacyPolicyView />;
}
