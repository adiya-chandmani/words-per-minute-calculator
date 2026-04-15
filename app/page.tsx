'use client';

import { useMemo, useState } from 'react';

function countWords(text: string) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export default function HomePage() {
  const [text, setText] = useState('The quick brown fox jumps over the lazy dog. Type your own sample here to estimate typing speed, speaking pace, or reading rate.');
  const [minutes, setMinutes] = useState('1');
  const [seconds, setSeconds] = useState('0');

  const result = useMemo(() => {
    const words = countWords(text);
    const minuteValue = Number(minutes) || 0;
    const secondValue = Number(seconds) || 0;
    const totalMinutes = minuteValue + secondValue / 60;

    if (!words || totalMinutes <= 0) {
      return {
        words,
        wpm: 0,
        chars: text.trim().length,
        paceLabel: 'Enter your text and time to calculate WPM.',
      };
    }

    const wpm = Math.round((words / totalMinutes) * 10) / 10;
    let paceLabel = 'Average pace';

    if (wpm < 40) paceLabel = 'Slow pace';
    else if (wpm < 70) paceLabel = 'Comfortable pace';
    else if (wpm < 100) paceLabel = 'Fast pace';
    else paceLabel = 'Very fast pace';

    return {
      words,
      wpm,
      chars: text.trim().length,
      paceLabel,
    };
  }, [minutes, seconds, text]);

  return (
    <div className="page">
      <section className="hero">
        <div className="card hero-copy">
          <span className="eyebrow">Free typing and reading speed tool</span>
          <h1>Words Per Minute Calculator</h1>
          <p>
            Check words per minute in seconds. Use this free WPM calculator to estimate typing speed,
            speaking pace, reading rate, or presentation timing.
          </p>
          <div className="highlight-grid" aria-label="Tool highlights">
            <div className="highlight">
              <strong>Instant</strong>
              <span>No sign-up, no clutter, just a fast answer.</span>
            </div>
            <div className="highlight">
              <strong>Flexible</strong>
              <span>Works for typing tests, speeches, and reading practice.</span>
            </div>
            <div className="highlight">
              <strong>SEO-ready</strong>
              <span>Built as a lightweight static-first microtool site.</span>
            </div>
          </div>
        </div>

        <div className="card panel">
          <form>
            <label>
              Text sample
              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Paste or type your text here"
              />
            </label>
            <label>
              Minutes
              <input
                inputMode="decimal"
                value={minutes}
                onChange={(event) => setMinutes(event.target.value)}
                placeholder="1"
              />
            </label>
            <label>
              Seconds
              <input
                inputMode="decimal"
                value={seconds}
                onChange={(event) => setSeconds(event.target.value)}
                placeholder="0"
              />
            </label>
          </form>
          <div className="result" aria-live="polite">
            <strong>{result.wpm} WPM</strong>
            <p>{result.paceLabel}</p>
            <ul className="list">
              <li>{result.words} words counted</li>
              <li>{result.chars} characters counted</li>
              <li>Formula: words ÷ total minutes</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="section-stack">
        <section className="metric-grid" aria-label="Common word per minute benchmarks">
          <div className="metric">
            <strong>40 WPM</strong>
            <span>Often used as a basic office typing benchmark.</span>
          </div>
          <div className="metric">
            <strong>150 WPM</strong>
            <span>Common presentation or speech pacing target.</span>
          </div>
          <div className="metric">
            <strong>200+ WPM</strong>
            <span>Typical comfortable silent reading speed for many adults.</span>
          </div>
        </section>

        <section className="section-grid">
          <article className="card section">
            <h2>How to calculate WPM</h2>
            <p>
              Count the number of words, convert your full time into minutes, then divide words by minutes.
              For example, 225 words spoken in 1 minute 30 seconds equals 150 WPM.
            </p>
            <ul className="list">
              <li>Typing tests and keyboard practice</li>
              <li>Speech rehearsal and script timing</li>
              <li>Reading speed checks</li>
              <li>Lesson planning and classroom exercises</li>
            </ul>
          </article>
          <article className="card section">
            <h2>Why use this free words per minute calculator</h2>
            <p>
              Many online tools are bloated or slow. This version stays simple, mobile-friendly, and easy to scan.
              That makes it useful for students, teachers, content creators, job seekers, and anyone practicing fluency.
            </p>
            <a className="button-link" href="/about">Learn more about the tool</a>
          </article>
        </section>

        <section>
          <h2>Frequently asked questions</h2>
          <div className="faq-grid">
            <article className="faq-item">
              <h3>What is a good typing speed?</h3>
              <p>For many roles, 40 to 60 WPM is considered solid. Higher-speed roles may expect more.</p>
            </article>
            <article className="faq-item">
              <h3>What is a good speaking pace?</h3>
              <p>Many presentations land around 130 to 160 WPM, depending on the audience and topic.</p>
            </article>
            <article className="faq-item">
              <h3>Can I use this as a reading speed calculator?</h3>
              <p>Yes. Paste a passage, track the time it takes to read, and the calculator will estimate your pace.</p>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
