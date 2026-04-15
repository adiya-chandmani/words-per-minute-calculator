import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact page for the words per minute calculator.',
};

export default function ContactPage() {
  return (
    <div className="page">
      <div className="card section">
        <h1>Contact</h1>
        <p>
          For questions about this words per minute calculator, create a repository issue or update this page with a
          preferred contact method before launch.
        </p>
        <p className="small">Replace this placeholder with a real email address or contact form after deployment.</p>
      </div>
    </div>
  );
}
