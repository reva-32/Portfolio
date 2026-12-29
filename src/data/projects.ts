export type Project = {
  key: string;
  status: string;
  name: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  evidence: string;
  bullets: string[];
  link?: string;
  liveLink?: string;
  pypiLink?: string;
};

export const projects: Project[] = [
  {
    key: 'msme',
    status: 'LIVE · ACTIVE DEVELOPMENT',
    name: 'MSME-360 — AI-Assisted Business Operations',
    summary: 'A Gmail-first operations workspace for small businesses, connecting customer requests to inventory checks, owner-reviewed replies and procurement workflows.',
    problem: 'Small businesses often manage customer orders, stock records and supplier communication across disconnected inboxes and spreadsheets. This makes it easy to miss requests, overlook low stock or lose track of an order after it is placed.',
    solution: 'MSME-360 brings these workflows together. Incoming Gmail messages are ingested through OAuth and Google Cloud Pub/Sub, AI extracts useful order context, and the owner can review or edit a suggested response before sending. Inventory can be synchronized with CSV and Google Sheets, while reorder rules and vendor scoring support purchase-request workflows.',
    contribution: 'Worked on backend APIs and service integration using Node.js, Express and MongoDB. Implemented Gmail ingestion and draft/delivery workflows, tenant-scoped data access, inventory and Google Sheets synchronization, OCR attachment handling, reorder logic, vendor ranking and owner-approved purchase-request lifecycle. The product is collaborative and still under active development; some finance endpoints remain API contracts rather than completed features.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Google Cloud Pub/Sub', 'Gmail API', 'Google Sheets API', 'Gemini', 'Tesseract.js', 'Vercel', 'Render'],
    evidence: 'The repository includes automated checks for order aggregation and procurement quantities, OCR attachment validation, Google Sheets conflict handling and shipment tracking. The latest checked GitHub Actions run completed successfully on 26 Dec 2026.',
    bullets: [
      'Order workflow tests cover duplicate line aggregation, unresolved products, invalid quantities and procurement quantity calculations.',
      'Attachment tests validate supported image/PDF MIME types, size limits and safe filename handling.',
      'Sheets tests check canonical inventory hashes and prevent conflicting two-sided updates.',
      'Delivery logic records sent versus unconfirmed states rather than blindly retrying ambiguous sends.'
    ],
    link: 'https://github.com/reva-32/MSME360',
    liveLink: 'https://pbl-project-tan.vercel.app/dashboard'
  },
  {
    key: 'resurrect',
    status: 'IN DEVELOPMENT · PAYMENT WORKFLOWS',
    name: 'Resurrect — AI Revenue Recovery Engine',
    summary: 'A merchant-focused recovery system that turns failed payments into prioritized, policy-checked recovery actions and verifies success before counting revenue as recovered.',
    problem: 'Merchants can lose revenue when payments fail, and generic reminders or repeated retries may frustrate customers without addressing the reason for failure. A payment link being sent is also not proof that money was recovered.',
    solution: 'Resurrect analyzes failed-payment context and customer history, prioritizes cases by revenue at risk, and uses Gemini to recommend retry, payment-link/SMS, escalation or stop. Deterministic backend rules enforce retry limits and stopping conditions. Razorpay webhooks verify the eventual payment before a recovery is recorded.',
    contribution: 'Built the backend recovery workflow around Node.js, Express and MongoDB, including payment-state transitions, recovery attempts, Razorpay Payment Links and signature-verified webhooks. Added reconciliation logic, audit events, recovery analytics and a rules-based fallback when AI is unavailable. The repository also includes Dockerfiles and a Compose setup for the frontend and backend.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Gemini', 'Razorpay', 'JWT', 'Docker', 'Docker Compose', 'Vercel', 'Render'],
    evidence: 'The backend defines 9 focused Node.js test cases across payment-state transitions, reconciliation outcomes and recovery probability behaviour. These are unit-level checks, not a claim of end-to-end production payment volume.',
    bullets: [
      'Payment-state tests validate allowed transitions and reject invalid backwards transitions.',
      'Reconciliation tests cover normalized provider states, amount mismatches, missing provider records and status mismatches.',
      'Recovery is only marked complete after verified Razorpay payment confirmation.',
      'AI recommendations pass through deterministic policy checks; AI does not directly execute payment actions.'
    ],
    link: 'https://github.com/reva-32/Resurrect',
    liveLink: 'https://resurrect-one.vercel.app/'
  },
  {
    key: 'scheduler',
    status: 'PICT · ADOPTED FOR COLLEGE USE',
    name: 'ExamSched — Examination Timetable & Duty Management',
    summary: 'A college examination-cell system that generates conflict-aware timetables, allocates rooms and assigns invigilation duties from uploaded academic workbooks.',
    problem: 'Preparing examination schedules manually requires coordinating student course conflicts, available rooms, faculty eligibility and duty limits. Changes also need to be reviewed and communicated without losing track of previously published versions.',
    solution: 'ExamSched builds a student-conflict graph and uses DSATUR graph colouring to generate exam slots, then allocates rooms by capacity and creates faculty duty rosters under department, year and workload constraints. Coordinators can review and publish versioned schedules, while faculty can request compatible duty swaps.',
    contribution: 'Developed the Flask and Python backend workflows for scheduling, room allocation, eligibility validation, roster generation and publication. Implemented constraints for multi-department scheduling and faculty duties, plus report generation and swap revalidation. The project has been adopted by PICT for college use.',
    stack: ['Python', 'Flask', 'MongoDB', 'DSATUR Graph Colouring', 'Pandas', 'OpenPyXL', 'ReportLab', 'python-docx'],
    evidence: 'The repository contains tests for DSATUR conflict handling, date adjustment, teacher eligibility, workbook field validation, room allocation, API security, duty exports, reports and swap workflows. The latest checked CI run needs attention; earlier CI runs passed, so no blanket claim of a currently green pipeline is made.',
    bullets: [
      'Scheduling tests assert that students are not assigned overlapping examinations.',
      'Eligibility tests cover department/year rules and teacher availability constraints.',
      'Room-allocation tests verify capacity and prevent simultaneous room reuse.',
      'Publication and swap flows revalidate constraints before changes are applied.'
    ],
    link: 'https://github.com/reva-32/timetable_system',
    liveLink: 'https://timetable-system-6745.onrender.com'
  },
  {
    key: 'solar-sleuth',
    status: 'TOP 7 · GLOBATHON 2026',
    name: 'SolarSleuth — Solar Performance Diagnostics',
    summary: 'An energy-tech diagnostic prototype that helps investigate underperforming solar inverters by comparing expected and actual generation. It was demonstrated through ngrok; a permanent free-tier deployment was not feasible because the trained language model was too large to host within the available limits.',
    problem: 'Solar operators need to distinguish normal generation variation from potential inverter underperformance. Telemetry can arrive in inconsistent schemas and timestamps, making comparisons difficult.',
    solution: 'SolarSleuth normalizes inverter telemetry, aligns readings over time and compares expected against actual generation. It surfaces root-cause probabilities to help prioritize which performance issues deserve investigation.',
    contribution: 'Worked on telemetry schema mapping, timestamp-aligned expected-versus-actual comparisons and root-cause probability outputs. Built a synthetic two-inverter, 15-minute UTC test fixture and 37 pytest schema/integration tests. The project placed in the Top 7 of 113 teams at Globathon 2026 in the SRM Energy Track.',
    stack: ['Python', 'Data Processing', 'pytest', 'Inverter Telemetry'],
    evidence: '37 schema and integration tests were created around the synthetic two-inverter fixture. The prototype was demonstrated through an ngrok tunnel rather than a permanent public deployment. Its inference path depended on a large trained language model that could not be hosted within the available free deployment limits, so no public live-demo link is claimed.',
    bullets: [
      'Normalizes incoming telemetry into a consistent schema before analysis.',
      'Compares expected and actual generation using aligned time-series readings.',
      'Returns root-cause probabilities as investigation signals, not confirmed fault diagnoses.'
    ],
    link: 'https://github.com/DJ-007-WEB/globathon'
  },
  {
    key: 'quantumlab',
    status: 'SIH 2026 · ROUND 1 SELECTED',
    name: 'QuantumLab — Interactive Quantum Computing',
    summary: 'A Python and Qiskit-backed experimentation platform that connects quantum circuit execution to live visualizations.',
    problem: 'Beginners often find it difficult to connect quantum circuit code with the state changes and measurement results produced by a simulator.',
    solution: 'QuantumLab connects Python execution and Qiskit circuit workflows to a visual layer so users can inspect circuit behaviour and experiment results while learning quantum-computing concepts.',
    contribution: 'Contributed to the backend integration between Python/Qiskit workflows and the live visualization experience. The project was selected for Round 1 of Smart India Hackathon 2026. The description is kept to the backend and visualization integration rather than claiming an AI tutor or RAG system.',
    stack: ['Python', 'Qiskit', 'Quantum Circuit Simulation'],
    evidence: 'SIH 2026 Round 1 selection is the verified project milestone. A public code repository is not listed; the deployed project demo is linked below.',
    bullets: [
      'Connects quantum-circuit operations with Python/Qiskit execution.',
      'Returns circuit and result data for visualization.',
      'Focuses on making quantum experiments easier to run and inspect.'
    ],
    link: 'https://github.com/DJ-007-WEB/Corkscrew_SIH26',
    liveLink: 'https://corkscrew-sih-26.vercel.app/'
  },
  {
    key: 'devguard',
    status: 'PUBLISHED · PYPI · OPEN SOURCE',
    name: 'DevGuard CLI — Developer Secret Scanner',
    summary: 'A command-line security tool that catches accidentally exposed credentials locally, before they are pushed to a remote repository.',
    problem: 'Credentials can leak through source files, comments, configuration and environment files. A scanner that only checks after a commit catches problems late in the development workflow.',
    solution: 'DevGuard combines known-secret regex patterns with Shannon entropy and context checks for unknown high-randomness strings. It supports pre-commit and pre-push scanning, configurable rules, hashed allowlists and a sanitized audit report that does not expose secret values.',
    contribution: 'Built and published the Python CLI package, including detection logic, configuration handling, Git hook workflows and privacy-conscious audit output. The package is available on PyPI as devguard-cli v1.0.1.',
    stack: ['Python', 'Regex', 'Shannon Entropy', 'Git Hooks', 'PyPI', 'pytest'],
    evidence: 'Published package version: devguard-cli 1.0.1. The repository documents a local pytest workflow; no test count or detection-rate benchmark is claimed here.',
    bullets: [
      'Scans known credential formats such as API keys, JWTs, private-key blocks and webhook URLs.',
      'Uses entropy and nearby context to flag unknown high-randomness values while filtering common false positives.',
      'Supports custom organization patterns, hashed allowlists and a sanitized audit report.'
    ],
    link: 'https://github.com/reva-32/devguard-cli',
    pypiLink: 'https://pypi.org/project/devguard-cli/1.0.1/'
  },
  {
    key: 'fedence',
    status: 'RESEARCH PROTOTYPE · IN DEVELOPMENT',
    name: 'FeDence — Cross-Bank Federated Fraud Intelligence',
    summary: 'A research prototype exploring whether multiple banks can collaboratively train fraud-detection models without pooling their raw transaction records.',
    problem: 'Fraud patterns can cross institutional boundaries: for example, coordinated transfers or mule-account activity may involve accounts at more than one bank. Each institution has only a partial view, while centralising customer-level transaction data raises privacy, governance and data-sharing concerns.',
    solution: 'FeDence explores horizontal federated learning: participating bank clients train against their own local transaction data and contribute model updates to a federation workflow. The current repository implements a four-client synthetic banking simulation with NVIDIA FLARE and XGBoost, alongside local-versus-federated comparison scripts. The intended real-world scenario is cross-bank risk intelligence; the current implementation is a research simulation, not a live bank integration.',
    contribution: 'Working on the federated banking workflow and its evaluation. The repository includes synthetic-data auditing and preparation, a four-bank NVIDIA FLARE federation runner, federated XGBoost model comparison against per-bank local baselines, and separate baseline experiments on BAF, NVIDIA and Elliptic++ datasets. Elliptic++ scripts also compare local-feature and local-plus-aggregate-feature experiments. The project remains in development.',
    stack: ['Python', 'XGBoost', 'NVIDIA FLARE', 'Pandas', 'Scikit-learn', 'Federated Learning'],
    evidence: 'Code in the repository defines the synthetic four-bank federation and evaluation scripts. It also contains baseline pipelines for BAF, NVIDIA and Elliptic++. The checked-in repository does not include the source datasets or generated result files, so no performance improvement, completed benchmark result, real-bank participation or production deployment is claimed.',
    bullets: [
      'Uses a synthetic four-bank setting to prototype horizontal federated model training without combining raw customer rows into one central training table.',
      'Includes scripts to compare federated XGBoost predictions with local XGBoost baselines on the same held-out bank customers.',
      'Includes separate fraud-baseline workflows for BAF, NVIDIA and Elliptic++ datasets, with chronological validation/test splits where defined.',
      'Explores cross-bank scenarios such as coordinated transfers and mule-account patterns as the motivation; these are not yet detected through a production multi-bank network.'
    ],
    link: 'https://github.com/reva-32/FeDence'
  }
];
