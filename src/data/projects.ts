export type Project = {
  key: string;
  status: string;
  name: string;
  body: string;
  bullets: string[];
  link?: string;
  liveLink?: string;
  pypiLink?: string;
};

export const projects: Project[] = [
  {
    key: 'solar-sleuth',
    status: 'TOP 7 · GLOBATHON 2026',
    name: 'SolarSleuth — Solar Performance Diagnostics',
    body: 'An energy-tech diagnostic system that helps identify underperforming solar inverters by comparing expected and actual generation, then surfacing likely causes for investigation.',
    bullets: [
      'Selected among the Top 7 teams out of 113 in Globathon 2026, SRM Energy Track',
      'Designed schema mapping to normalize inverter telemetry from different data formats',
      'Built expected-versus-actual generation comparisons using timestamp-aligned readings',
      'Added root-cause probability outputs to help prioritize potential performance issues',
      'Created a synthetic two-inverter, 15-minute UTC fixture and 37 pytest schema/integration tests'
    ]
  },
  {
    key: 'msme',
    status: 'LIVE · IN DEVELOPMENT · COLLABORATIVE',
    name: 'MSME-360 — AI-Assisted Business Operations',
    body: 'A small-business operations platform that connects customer communication with inventory and procurement workflows. The deployed application currently focuses on Gmail-first intake and owner-reviewed automation.',
    bullets: [
      'Built backend workflows with Node.js, Express and MongoDB, with tenant-aware data separation',
      'Integrated Gmail OAuth and Pub/Sub-based message ingestion to bring customer requests into a centralized workflow',
      'Added Gemini-assisted email extraction, summaries and editable reply drafts for owner review',
      'Connected inventory data through CSV and Google Sheets sources, including reorder-level checks',
      'Developed vendor selection and owner-approved procurement flows, with order and delivery status tracking',
      'Deployed the frontend on Vercel and backend on Render; additional channel integrations remain in development'
    ],
    link: 'https://github.com/reva-32/MSME360',
    liveLink: 'https://pbl-project-tan.vercel.app/dashboard'
  },
  {
    key: 'resurrect',
    status: 'IN DEVELOPMENT',
    name: 'Resurrect — Razorpay Payment Recovery Engine',
    body: 'A payment-recovery platform that analyzes failed payments and helps merchants choose a recovery action instead of blindly retrying transactions.',
    bullets: [
      'Routes failed-payment cases toward retry, SMS reminder or fresh payment-link recovery actions',
      'Integrates Razorpay Payment Links and webhook-based payment updates',
      'Uses merchant-scoped data models, JWT authentication and signature-verified webhooks',
      'Tracks recovery attempts, AI decisions, SMS logs and payment history',
      'Includes merchant-facing analytics and a chatbot for querying payment and recovery data',
      'Deployed using Vercel, Render and MongoDB'
    ],
    link: 'https://github.com/reva-32/Resurrect'
  },
  {
    key: 'scheduler',
    status: 'ADOPTED FOR COLLEGE USE',
    name: 'University Exam Scheduling System',
    body: 'A university examination scheduling system designed to generate conflict-aware timetables and simplify room and faculty-duty allocation.',
    bullets: [
      'Uses DSATUR graph coloring to allocate courses to examination slots while minimizing clashes',
      'Implements room allocation based on capacity and scheduling constraints',
      'Automates teacher-duty assignment while accounting for availability and preferences',
      'Accepted for use within the college and refined through faculty feedback'
    ],
    link: 'https://github.com/reva-32/timetable_system'
  },
  {
    key: 'quantumlab',
    status: 'SIH 2026 · ROUND 1 SELECTED',
    name: 'QuantumLab — Interactive Quantum Computing',
    body: 'A backend-led learning and experimentation platform connecting Python and Qiskit with live visualizations of quantum circuits and results.',
    bullets: [
      'Selected for Round 1 of Smart India Hackathon 2026',
      'Integrated Python execution with Qiskit for quantum circuit workflows',
      'Built backend functionality to connect circuit operations with live visual output',
      'Focused on making quantum-computing experiments easier to run and inspect'
    ]
  },
  {
    key: 'devguard',
    status: 'SHIPPED · PYPI · OPEN SOURCE',
    name: 'DevGuard CLI — Developer Security Scanner',
    body: 'An open-source command-line tool that scans codebases for accidentally exposed credentials before sensitive information reaches a remote repository.',
    bullets: [
      'Published devguard-cli v1.0.1 on PyPI',
      'Combines regex-based patterns with Shannon entropy analysis to detect potential secrets',
      'Supports manual and pre-commit scanning during development',
      'Provides configurable detection rules and allowlists to reduce false positives',
      'Maintains local audit logs without exposing scanned secret values'
    ],
    link: 'https://github.com/reva-32/devguard-cli',
    pypiLink: 'https://pypi.org/project/devguard-cli/1.0.1/'
  }
];
