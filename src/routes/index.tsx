import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'


const LIVEKIT_AGENT_ID = "CA_bSwvvRBc7Udo";

const APPLICANT = {
  name: 'Kristen Lavavej',
  pitch:
    "Technical writer with a passion for helping customers and colleagues.",
}

const WRITING_SAMPLES = [
  {
    title: 'Responses overview',
    subtitle: 'Great Expectations',
    description:
      'Conceptual content Kristen wrote for a feature release to help users understand why and when to use 3 different related features.',
    url: 'https://web.archive.org/web/20260515175424/https://docs.greatexpectations.io/docs/cloud/alerts/responses_overview/',
  },
  {
    title: 'Run Validations',
    subtitle: 'Great Expectations',
    description:
      'Longstanding docs gaps Kristen filled with new API workflows and a wayfinding table.',
    url: 'https://web.archive.org/web/20260604145105/https://docs.greatexpectations.io/docs/cloud/validations/run_validations/',
  },
  {
    title: 'Data Health',
    subtitle: 'Great Expectations',
    description:
      'Docs for a feature release where Kristen worked on UI copy to ensure chart names, labels, and definitions were accurate and clear.',
    url: 'https://web.archive.org/web/20260604145105/https://docs.greatexpectations.io/docs/cloud/validations/run_validations/',
  },
  {
    title: 'Production launch checklist',
    subtitle: "Netlify",
    description:
      'Actionable best practices Kristen wrote to boost feature discoverability and adoption.',
    url: 'https://web.archive.org/web/20241105062828/https://docs.netlify.com/platform/launch-checklist/',
  },
  {
    title: 'Build Functions',
    subtitle: "Netlify",
    description:
      'Procedural content Kristen refactored for readability and maintainability using a new language-switcher component, which Kristen worked with Engineering and Design to create.',
    url: 'https://web.archive.org/web/20230227021218/https://docs.netlify.com/functions/build/?fn-language=ts',
  },
]

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const Route = createFileRoute('/')({
  component: ApplicationPage,
})

function ApplicationPage() {
  useEffect(() => {
    const script = document.createElement('script');

    script.src = 'https://cloud.livekit.io/embed-popup.js';
    script.async = true;

    script.setAttribute('data-lk-agent', 'CA_bSwvvRBc7Udo');
    script.setAttribute('data-lk-color', '#002CF2');

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div className="app">
      <div className="bg-mesh" aria-hidden="true" />

      {/* ── Hero ─────────────────────────────────────── */}
      <header className="hero">
        <div className="hero-inner">
          <p className="hero-label fade-up">Application for</p>
          <h1 className="hero-name fade-up delay-1">{APPLICANT.name}</h1>
          <h2 className="hero-role fade-up delay-2">
            Content Engineer, Developer Documentation{' '}
            <span className="accent">@ LiveKit</span>
          </h2>
          <p className="hero-pitch fade-up delay-3">{APPLICANT.pitch}</p>
        </div>
      </header>

      {/* ── LiveKit Voice Widget ─────────────────────── */}
      <section className="voice-section">
        <div className="section-inner">
          <h2 className="section-heading">
            <span className="section-label">Interactive</span>
            Chat about Kristen
          </h2>

          <div className="voice-body">
            {LIVEKIT_AGENT_ID ? (
              <p className="voice-text">
                Click the LiveKit widget in the corner and ask some questions about why you should hire Kristen.
              </p>
            ) : (
              <p className="voice-text">
                Something went wrong with the LiveKit integration. That's what Kristen gets for vibe-coding this in an afternoon. Please let her know the widget failed so she can learn from this mistake.
              </p>
            )}
          </div>
        </div>
      </section>


      {/* ── Writing Samples ──────────────────────────── */}
      <section className="samples">
        <div className="section-inner">
          <h2 className="section-heading">
            <span className="section-label">Selected</span>
            Writing Samples
          </h2>

          <div className="samples-list">
            {WRITING_SAMPLES.map((sample, i) => (
              <a
                key={i}
                href={sample.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sample-card"
              >
                <div className="sample-num">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="sample-body">
                  <h3 className="sample-title">
                    {sample.title}
                    <span className="sample-subtitle">
                      {' '}
                      &mdash; {sample.subtitle}
                    </span>
                  </h3>
                  <p className="sample-desc">{sample.description}</p>
                </div>
                <div className="sample-arrow" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>



    </div>
  )
}

