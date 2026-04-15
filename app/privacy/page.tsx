import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for the words per minute calculator website.',
};

export default function PrivacyPage() {
  return (
    <div className="page">
      <div className="card section">
        <h1>Privacy Policy</h1>
        <p>This site does not require account creation and does not intentionally collect personal information.</p>
        <p>
          If analytics or advertising are added later, this policy should be updated to reflect what data is collected,
          why it is collected, and how visitors can contact the site owner.
        </p>
      </div>
    </div>
  );
}
