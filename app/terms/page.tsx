import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms and conditions for using the words per minute calculator.',
};

export default function TermsPage() {
  return (
    <div className="page">
      <div className="card section">
        <h1>Terms and Conditions</h1>
        <p>
          This website is provided for general informational use only. While reasonable effort is made to keep the
          calculator accurate and available, no warranty is provided.
        </p>
        <p>By using the site, you agree that you are responsible for how you interpret and use the results.</p>
      </div>
    </div>
  );
}
