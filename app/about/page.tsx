import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'About the free words per minute calculator and how to use it for typing, speaking, and reading speed.',
};

export default function AboutPage() {
  return (
    <div className="page">
      <div className="card section">
        <h1>About this words per minute calculator</h1>
        <p>
          This microtool was built to help people quickly measure words per minute without distractions.
          It works for typing practice, speech rehearsal, reading checks, and classroom exercises.
        </p>
        <p>
          The calculator counts words in your text sample, converts minutes and seconds into a single time value,
          and returns a simple WPM estimate. It is designed to load fast, stay accessible, and be easy to use on mobile.
        </p>
      </div>
    </div>
  );
}
