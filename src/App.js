import { useEffect, useState } from 'react';
import portrait from './image/portfolio-portrait.jpg';
import './App.css';

const showcasedProjects = [
  {
    title: 'LIT — Find your night',
    description: 'A nightlife discovery app built with React Native, Expo, TypeScript, and Firebase.',
    image: 'lit.jpg',
    repo: 'lit-web-demo',
    demo: 'https://luisfeliz3.github.io/lit-web-demo/',
    demoLabel: 'Try the web demo',
  },
  {
    title: 'Artist Hub — Full-Stack Music Platform',
    description: 'Built searchable artist profiles, shop pages, and a social feed with React and Redux. The Node.js and Express backend uses MongoDB, and artist profiles integrate YouTube channel data.',
    image: 'artist-hub.jpg',
    repo: 'artist-hub',
    demo: 'https://artist-hub-frontend.onrender.com/',
    demoLabel: 'Explore the live demo',
  },
  {
    title: 'EM Wholesales — Full-Stack E-commerce',
    description: 'Built a React storefront, a Node.js and Express API, and a MongoDB catalog. The app includes a cart, order workflows, an admin dashboard, and Stripe checkout.',
    image: 'em-wholesales.jpg',
    repo: 'em_wholesales',
    demo: 'https://em-wholesales-1.onrender.com',
    demoLabel: 'Browse the live storefront',
  },
];

const otherProjects = [
  ['Payment Center', 'paymentcenter', 'https://paymentcenter-a25t.onrender.com'],
  ['Cypress Automation Framework', 'cyptestrwa'],
  ['Prepair', 'prepair'],
];

const legacySections = { '/about': 'experience', '/projects': 'work', '/resume': 'resume' };

export default function App() {
  const [passing, setPassing] = useState(false);

  useEffect(() => {
    const base = process.env.PUBLIC_URL || '';
    const path = window.location.pathname.slice(base.length).replace(/\/$/, '');
    const section = window.location.hash.slice(1) || legacySections[path];

    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div id="top">
    <a className="skip" href="#main">Skip to content</a>
    <header className="wrap header">
      <a className="wordmark" href="#top"><span aria-hidden="true">LF</span> Luis Feliz</a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a className="nav-contact" href="#contact">Contact</a>
      </nav>
    </header>
    <main id="main">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dash"></span> FULL-STACK DEVELOPMENT &amp; QA AUTOMATION</p>
          <h1 id="hero-title">Build it.<br /><em>Test it.</em></h1>
          <p className="intro">I’m Luis Feliz. I build web and mobile apps, from React interfaces to Node.js APIs and MongoDB. My enterprise QA experience shapes how I test what I build.</p>
          <div className="actions">
            <a className="button primary" href="#work">Explore my work</a>
            <a className="button" id="resume" href={`${process.env.PUBLIC_URL}/portfolio/luis-feliz-resume.pdf`}>View résumé</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="report" aria-labelledby="report-title">
            <div className="report-top"><span id="report-title">Payment Center</span><span>EXAMPLE RUN</span></div>
            <div className="report-body">
              <p className="report-kicker">CHECKOUT / CHROME</p>
              <h2>Payment confirmation</h2>
              <ul className="checks">
                <li><span className="check-symbol">✓</span> Payment submitted</li>
                <li><span className="check-symbol">✓</span> Payment persisted</li>
                <li className={passing ? 'passed' : 'failed'}><span className="check-symbol" aria-hidden="true">{passing ? '✓' : '×'}</span> {passing ? 'Confirmation shown' : 'Confirmation missing'}</li>
              </ul>
              <div className="report-bottom">
                <span role="status" className={passing ? 'passed' : 'failed'}>{passing ? 'Release gate passed' : 'Release gate blocked'}</span>
                <button type="button" onClick={() => setPassing(current => !current)}>{passing ? 'Try failing run' : 'Try passing run'}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="dash"></span> PORTFOLIO</p><h2 id="work-title">Selected work.</h2></div>
            <p>Explore the apps I’ve built independently and the automation I’ve designed to verify critical user flows.</p>
          </div>
          <h3 className="work-category">Independent development projects</h3>
          <ul className="project-showcase">
            {showcasedProjects.map(({ title, description, image, repo, demo, demoLabel }) => (
              <li key={repo}>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="project-showcase-links">
                  <a className="project-preview" href={demo} aria-label={`${demoLabel} for ${title}`}>
                    <img src={`${process.env.PUBLIC_URL}/portfolio/projects/${image}`} alt="" loading="lazy" width="128" height="76" />
                    <span>{demoLabel}</span>
                  </a>
                  <a href={`https://github.com/Luisfeliz3/${repo}`} aria-label={`${title} source on GitHub`}>Source</a>
                </div>
              </li>
            ))}
          </ul>
          <h3 className="work-category">QA automation projects</h3>
          <div className="projects">
            <article className="project">
              <div className="project-visual pipeline" aria-hidden="true">
                <div className="pipeline-track"><span>Build</span><i></i><span>API</span><i></i><span>Chrome</span></div>
                <div className="pipeline-result"><b>✓</b> Quality gate passed</div>
              </div>
              <div className="project-copy">
                <p className="eyebrow">CI &amp; REGRESSION TESTING</p>
                <h3>Payment Center SDET Lab</h3>
                <p>A Jenkins pipeline tests a demo payment app in an isolated environment. The suite covers duplicate payment retries, balance changes, and persistence across the UI and API.</p>
                <details>
                  <summary>Read the project breakdown</summary>
                  <p>Concurrent API requests reuse the same request ID to verify that only one payment posts. Chrome checks the customer-facing outcome. Jenkins retains JUnit results, logs, and available traces, and blocks a green build when a test passes only on retry.</p>
                </details>
                <a className="text-link" href="https://github.com/Luisfeliz3/paymentcenter">Payment Center app source</a>
              </div>
            </article>
            <article className="project">
              <div className="project-visual trace" aria-hidden="true">
                <div className="trace-window">
                  <p>Run evidence <span>CHROME</span></p>
                  <div><b>✓</b> Submit payment</div>
                  <div><b>×</b> Expect confirmation</div>
                  <footer>Assertion · Screenshot · Trace</footer>
                </div>
              </div>
              <div className="project-copy">
                <p className="eyebrow">TEST TOOLING &amp; TRIAGE</p>
                <h3>Playwright Studio</h3>
                <p>A local testing workspace that turns a web app URL into reviewable Playwright checks and brings browser and API results together.</p>
                <details>
                  <summary>Read the project breakdown</summary>
                  <p><strong>From URL to test.</strong> Scan a page, review the suggested checks, and edit assertions before approving a headless run. Inspect or download the generated Playwright spec.</p>
                  <p><strong>From failure to defect.</strong> Review browser and API evidence together, rerun an individual check, compare its result with a previous pass, and edit a defect draft before saving it.</p>
                  <p><strong>What I built.</strong> React provides the workspace. A Node.js and Express backend manages discovery and runs, while Playwright and Chromium execute checks. Studio saves run history and artifacts locally and ships with a Payment Center demo.</p>
                </details>
                <div className="project-links">
                  <a className="text-link" href="https://playwright-studio-1nbv.onrender.com/">Open Playwright Studio</a>
                  <a className="text-link" href="https://github.com/Luisfeliz3/playwright-studio/blob/main/README.md">Playwright Studio README</a>
                </div>
              </div>
            </article>
          </div>
          <details className="archive">
            <summary>More projects</summary>
            <ul className="archive-links">
              {otherProjects.map(([title, repo, demo]) => (
                <li key={repo}>
                  <strong>{title}</strong>
                  <a href={`https://github.com/Luisfeliz3/${repo}`} aria-label={`${title} source on GitHub`}>Source</a>
                  {demo && <a href={demo} aria-label={`${title} live demo`}>Live demo</a>}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="wrap experience" id="experience" aria-labelledby="experience-title">
        <div className="portrait"><img src={portrait} alt="Luis Feliz" loading="lazy" width="640" height="853" /></div>
        <div>
          <p className="eyebrow"><span className="dash"></span> EXPERIENCE</p>
          <h2 id="experience-title">Enterprise QA experience.</h2>
          <div className="roles">
            <div>
              <h3>American Express</h3>
              <p className="role-meta">QA Automation Engineer · 2017–2021</p>
              <p>Built UI and API regression coverage for Statements &amp; Activity, automated API checks with Karate in Docker, and helped migrate the regression suite from Java to JavaScript.</p>
            </div>
            <div>
              <h3>Cigniti Technologies · DataScan</h3>
              <p className="role-meta">Software Developer in Test · 2016–2017</p>
              <p>Helped build a cross-browser automation framework for automotive lending. DataScan’s team took over the framework and continued testing independently.</p>
              <a className="text-link" href={`${process.env.PUBLIC_URL}/portfolio/qa-automation-case-study.pdf`}>Read the DataScan case study (PDF)</a>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap approach" id="approach" aria-labelledby="approach-title">
        <div><p className="eyebrow"><span className="dash"></span> MY APPROACH</p><h2 id="approach-title">How I test.</h2></div>
        <div className="principles">
          <div><h3>Start with the business risk</h3><p>Prioritize failures that matter to customers, such as a duplicate charge or a payment that appears to succeed without saving.</p></div>
          <div><h3>Check the UI and the saved state</h3><p>Use browser tests to verify what customers see and API assertions to verify what the service recorded.</p></div>
          <div><h3>Make failures reproducible</h3><p>Keep traces, screenshots, and logs close to the failed check so developers can investigate with the same evidence.</p></div>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div><p className="eyebrow">GET IN TOUCH</p><h2 id="contact-title">Let’s build together.</h2><p>I’m open to full-stack, front-end, back-end, and QA automation roles.</p></div>
          <div className="actions contact-actions">
            <a className="button primary" href="mailto:luisfeliz@gmail.com">Email me</a>
            <a className="button" href="https://www.linkedin.com/in/luis-e-f-465b14192/">LinkedIn</a>
            <a className="button" href="https://github.com/Luisfeliz3">GitHub</a>
          </div>
        </div>
      </section>
    </main>
    <footer className="wrap site-footer"><span>Luis Feliz · Full-Stack Development &amp; QA Automation</span><a href="#top">Back to top</a></footer>
    </div>
  );
}
