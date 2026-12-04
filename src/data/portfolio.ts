import type {
  AchievementItem,
  CertificationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE: ProfileInfo = {
  name: 'Rahul Pal',
  handle: 'rahulcse129',
  location: 'Gandhinagar, India',
  phone: '+91-7096310692',
  email: 'rahulcse129@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rahul-pal-b28b9727b/',
  github: 'https://github.com/rahulcse129',
  education: {
    institution: 'Pandit Deendayal Energy University, Gandhinagar',
    degree: 'B.Tech in Computer Engineering',
    graduation: 'Expected May 2027',
    cgpa: '8.27 / 10',
  },
  lenses: {
    all: {
      label: 'All Tracks',
      badge: 'Full-Spectrum Engineer · AI · Cloud · Product',
      headline:
        'Building resilient backend systems, LLM-powered cloud agents, and 0-to-1 products.',
      summary:
        'Computer Engineering student (May 2027) combining hands-on distributed backend & AWS DevOps engineering, production RAG & agentic AI systems, and end-to-end product execution. Two-time hackathon winner and Codeforces Specialist (1507).',
      metrics: [
        { label: 'Hackathons Won', value: '2×', hint: 'Enduraverse 2.0 & Build for Good 2026' },
        { label: 'Incident RCA Accuracy', value: '92%', hint: 'OpsPilot across 135 simulated AWS incidents' },
        { label: 'PRDs Delivered', value: '12/13', hint: 'Shipped end-to-end at Solvay5' },
        { label: 'Codeforces Rating', value: '1507', hint: 'Specialist · LeetCode 1570' },
      ],
    },
    ai: {
      label: 'AI & LLM Systems',
      badge: 'Applied AI · Agentic Workflows · RAG',
      headline:
        'Engineering grounded LLM pipelines and human-in-the-loop cloud agents.',
      summary:
        'Amazon ML Summer School 2025 Scholar building LLM-powered applications in Python & TypeScript on AWS. Creator of ExportSaathi (citation-grounded RAG) and OpsPilot (multi-step AWS Bedrock agent achieving 92% RCA accuracy on 135 incidents).',
      metrics: [
        { label: 'RCA Accuracy', value: '92%', hint: '135 simulated AWS incidents evaluated' },
        { label: 'RAG Top-5 Retrieval', value: '10/12', hint: 'ExportSaathi compliance benchmark' },
        { label: 'Amazon ML Cohort', value: 'Top ~1%', hint: 'Selected among ~30,000 applicants' },
        { label: 'Margin Live Run', value: '$1.47', hint: 'Cent-exact agentic spend reconciliation' },
      ],
    },
    backend: {
      label: 'Backend & Cloud',
      badge: 'Distributed Systems · AWS · DevOps',
      headline:
        'Architecting crash-safe payment engines, serverless AWS pipelines, and CI/CD automation.',
      summary:
        'Focused on reliable, fault-tolerant backend and cloud software using TypeScript, Python, Java/Spring Boot, AWS, Docker, and Kubernetes. Engineered idempotent payment ledgers, multi-account AWS migrations, and Trivy-hardened CI/CD pipelines.',
      metrics: [
        { label: 'Ledger Reconciliation', value: '0 Err', hint: 'Cent-exact Airwallex & SQLite WAL flow' },
        { label: 'Vulns Caught Pre-Deploy', value: '269', hint: 'Trivy scanning in Fusionpact CI/CD' },
        { label: 'Deploy Speedup', value: '23%', hint: '6 GitHub Actions & Jenkins pipelines' },
        { label: 'Retail Scale', value: '40 Stores', hint: 'Idempotent FastAPI + Postgres across 8 cities' },
      ],
    },
    product: {
      label: 'Product & Strategy',
      badge: '0-to-1 Execution · PRDs · Strategy',
      headline:
        'Owning product discovery, PRDs, and cross-functional engineering delivery end to end.',
      summary:
        'Product Manager Intern at Solvay5 (LA remote) and two-time hackathon team lead. Experienced in writing crisp PRDs, cutting v1 scope to accelerate launch, designing ranking & billing systems, and shipping 0-to-1 browser tools like Scoopify.',
      metrics: [
        { label: 'Solvay5 Delivery', value: '12/13', hint: 'Features shipped across 13 PRDs' },
        { label: 'Investor Targeting', value: '100+', hint: 'Relevant results vs. 10-15 from generic LLM' },
        { label: 'Engineers Aligned', value: '6', hint: 'Shipped Billing tiers on schedule' },
        { label: 'Hackathons Won', value: '2×', hint: 'Led 5-person team under 36h deadline' },
      ],
    },
  },
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'margin-payments',
    title: 'Margin',
    subtitle: 'Budget-Aware Agentic Payments Engine',
    year: '2026',
    tracks: ['backend', 'ai'],
    tech: ['TypeScript', 'Node.js', 'Next.js', 'SQLite', 'Airwallex API', 'x402', 'Gemini'],
    summary:
      'Crash-safe payments engine enabling AI research agents to autonomously purchase best-fit model, search, and data steps within strict customer-approved card holds.',
    impactMetric: '$1.47 live run reconciled to the cent · 0 violations',
    highlights: [
      'Architected a Node.js/TypeScript engine that buys each paid step of an AI research job (model calls, search, data lookups) from the best-fit provider within a customer-approved Airwallex card hold.',
      'Reconciled a live production run of $1.47 to the exact cent across the internal SQLite ledger, x402 chain, and Airwallex with 0 budget or policy violations.',
      'Engineered idempotent, crash-safe flows using per-purchase idempotency keys, deterministic request IDs, write-ahead ledger rows in SQLite, and a startup sweeper that captures or cancels orphaned holds.',
    ],
    architectureSteps: [
      {
        step: '01',
        component: 'Airwallex Pre-Auth Hold',
        detail: 'Locks customer-approved budget ceiling before agent job execution begins.',
      },
      {
        step: '02',
        component: 'SQLite Write-Ahead Ledger',
        detail: 'Persists deterministic request IDs & per-purchase idempotency keys prior to outbound payment.',
      },
      {
        step: '03',
        component: 'x402 / Provider Router',
        detail: 'Selects best-fit model, web search, or data API within remaining budget slice.',
      },
      {
        step: '04',
        component: 'Startup Sweeper & Reconciler',
        detail: 'Captures settled steps or cancels orphaned holds after crashes for zero double-charges.',
      },
    ],
    metrics: [
      { label: 'Live Reconciled Run', value: '$1.47' },
      { label: 'Budget Violations', value: '0' },
      { label: 'Double-Charge Risk', value: '0% (WAL + Sweeper)' },
    ],
    githubUrl: 'https://github.com/rahulcse129',
    demoType: 'margin',
  },
  {
    id: 'opspilot-aws',
    title: 'OpsPilot',
    subtitle: 'AI Incident Response Copilot & Serverless AWS Platform',
    year: '2026',
    tracks: ['ai', 'backend'],
    tech: [
      'Python',
      'TypeScript',
      'React',
      'AWS Lambda',
      'EventBridge',
      'CloudWatch',
      'DynamoDB',
      'Amazon Bedrock',
      'SQS DLQ',
      'AWS SAM',
    ],
    summary:
      'Event-driven AWS incident response platform using Amazon Bedrock and human-in-the-loop approvals to automate detection, root-cause analysis, and safe remediation.',
    impactMetric: '92% RCA accuracy across 135 simulated incidents',
    highlights: [
      'Architected a serverless incident-response pipeline on AWS (CloudWatch, EventBridge, 10 Lambda functions, DynamoDB, S3, SQS DLQ) defined as Infrastructure-as-Code with AWS SAM.',
      'Built fault-tolerant event processing featuring a 30-minute incident correlator, DynamoDB conditional-write idempotency, and EventBridge retries backed by a dead-letter queue.',
      'Integrated a multi-step Amazon Bedrock agent that investigates logs, metrics, and events to generate structured RCAs with cited evidence—reaching 92% root-cause accuracy across 135 simulated incidents.',
      'Enforced human-in-the-loop (HITL) approval before any state-changing remediation (restart, scale, rollback), while allowing read-only diagnostics to run autonomously.',
    ],
    architectureSteps: [
      {
        step: '01',
        component: 'CloudWatch → EventBridge',
        detail: 'Captures Lambda timeouts, throttling, and deployment alarms with SQS DLQ fallback.',
      },
      {
        step: '02',
        component: '30-Min Incident Correlator',
        detail: 'Deduplicates noisy alerts via DynamoDB conditional-write idempotency.',
      },
      {
        step: '03',
        component: 'Bedrock Evidence Agent',
        detail: 'Queries logs & metrics autonomously to synthesize cited root-cause analysis.',
      },
      {
        step: '04',
        component: 'HITL Remediation Gate',
        detail: 'Requires engineer approval in React UI before executing restart, scale, or rollback.',
      },
    ],
    metrics: [
      { label: 'RCA Accuracy', value: '92%' },
      { label: 'Simulated Incidents', value: '135' },
      { label: 'Serverless Functions', value: '10 Lambdas' },
    ],
    githubUrl: 'https://github.com/rahulcse129',
    demoType: 'opspilot',
  },
  {
    id: 'exportsaathi-rag',
    title: 'ExportSaathi',
    subtitle: 'AI-Powered Export Compliance & Certification Co-Pilot',
    year: '2026',
    tracks: ['ai', 'product'],
    tech: ['Python', 'LangChain', 'RAG', 'Amazon Bedrock', 'AWS Textract', 'Comprehend', 'DynamoDB', 'S3'],
    summary:
      'Retrieval-Augmented Generation co-pilot extracting unstructured export compliance regulations via AWS Textract and producing passage-cited certification guidance.',
    impactMetric: '10/12 top-5 retrieval · 9/12 passage-supported answers',
    highlights: [
      'Built an end-to-end RAG pipeline over dense, unstructured compliance documents using AWS Textract for extraction, semantic chunking, vector embeddings, and Amazon Bedrock via LangChain.',
      'Generated evidence-grounded certification recommendations that cite the exact source passage for every claim, curbing hallucinated or unsupported regulatory guidance.',
      'Evaluated rigorously on a 12-question test suite: retrieved the correct source document in top-5 for 10/12 queries and produced 9/12 answers fully backed by cited passages.',
    ],
    architectureSteps: [
      {
        step: '01',
        component: 'AWS Textract & S3',
        detail: 'Extracts tables, clauses, and multi-column text from regulatory PDFs.',
      },
      {
        step: '02',
        component: 'Chunking & Vector Index',
        detail: 'Splits compliance sections with metadata tags for high-precision top-5 retrieval.',
      },
      {
        step: '03',
        component: 'LangChain + Bedrock',
        detail: 'Synthesizes actionable export certification steps constrained to retrieved context.',
      },
      {
        step: '04',
        component: 'Inline Passage Citations',
        detail: 'Links every recommendation claim back to verified regulatory source excerpts.',
      },
    ],
    metrics: [
      { label: 'Top-5 Retrieval', value: '10 / 12' },
      { label: 'Fully Cited Answers', value: '9 / 12' },
      { label: 'Pipeline Stack', value: 'Bedrock + Textract' },
    ],
    githubUrl: 'https://github.com/rahulcse129',
    demoType: 'exportsaathi',
  },
  {
    id: 'apex-retail',
    title: 'Apex',
    subtitle: 'Retail Store Intelligence System',
    year: '2026',
    tracks: ['backend', 'ai', 'product'],
    tech: ['Python', 'FastAPI', 'YOLOv8', 'PostgreSQL', 'Docker Compose'],
    summary:
      'Containerized computer vision and telemetry platform turning 1080p/15fps retail CCTV streams into footfall-to-purchase conversion analytics across 40 stores.',
    impactMetric: '40 stores across 8 cities · Idempotent POS telemetry',
    highlights: [
      'Enabled store managers and operations teams to track footfall-to-purchase conversion across 40 stores in 8 cities via a containerized platform converting 1080p/15fps CCTV into shopper analytics.',
      'Built a YOLOv8 computer vision pipeline to detect and count shoppers and shelf interactions (39% accuracy on test video), exposing footfall, dwell-time, and shelf metrics to a dashboard.',
      'Prevented duplicate telemetry records under concurrent load by designing idempotent FastAPI endpoints backed by PostgreSQL that correlate shopper events with POS transactions.',
    ],
    architectureSteps: [
      {
        step: '01',
        component: '1080p/15fps CCTV Ingest',
        detail: 'Captures store camera frames for edge/containerized vision processing.',
      },
      {
        step: '02',
        component: 'YOLOv8 Inference Pipeline',
        detail: 'Tracks shopper entry, dwell zones, and shelf interactions in real time.',
      },
      {
        step: '03',
        component: 'Idempotent FastAPI Layer',
        detail: 'Deduplicates concurrent event writes and enforces schema integrity.',
      },
      {
        step: '04',
        component: 'PostgreSQL POS Correlation',
        detail: 'Joins footfall telemetry with POS receipts for store conversion insights.',
      },
    ],
    metrics: [
      { label: 'Deployment Footprint', value: '40 Stores / 8 Cities' },
      { label: 'Video Stream Spec', value: '1080p @ 15fps' },
      { label: 'Test Video Accuracy', value: '39%' },
    ],
    githubUrl: 'https://github.com/rahulcse129',
    demoType: 'apex',
  },
  {
    id: 'scoopify-toolkit',
    title: 'Scoopify',
    subtitle: 'All-in-One Browser Internet Toolkit (PDF, Size Reducer, Word & Music Editor)',
    year: '2026',
    tracks: ['product', 'backend'],
    tech: ['TypeScript', 'React', 'Web Workers', 'WebAssembly', 'Web Audio API', 'Canvas API', 'PDF'],
    summary:
      'Multi-purpose browser-based internet toolkit combining a PDF maker, image & file size reducer, rich word editor, music/audio editor, and everyday developer utilities—running locally with zero file uploads.',
    impactMetric: '100% browser-side · PDF, Size Reducer, Word & Music tools',
    highlights: [
      'Built a unified browser toolkit bundling a PDF maker & merger, image/file size reducer, distraction-free word editor, and Web Audio music editor under one keyboard-driven workspace.',
      'Offloaded compression, PDF assembly, and audio waveform slicing to Web Workers, Canvas API, and Web Audio API so large files process smoothly without server round-trips.',
      'Designed an instant drag-and-drop router that detects dropped file types and opens the matching utility in one click.',
    ],
    architectureSteps: [
      {
        step: '01',
        component: 'Universal Drop & Router',
        detail: 'Detects PDF, image, text, or audio MIME types and launches the matching studio.',
      },
      {
        step: '02',
        component: 'PDF & Size Reducer Worker',
        detail: 'Re-encodes images, strips metadata, and merges PDFs inside isolated Web Workers.',
      },
      {
        step: '03',
        component: 'Word & Music Studios',
        detail: 'Provides rich document formatting plus waveform trim, fade, and tempo tools.',
      },
      {
        step: '04',
        component: 'Zero-Upload Local Export',
        detail: 'Generates downloadable artifacts directly in browser memory for privacy & speed.',
      },
    ],
    metrics: [
      { label: 'Core Modules', value: 'PDF · Size · Word · Music' },
      { label: 'Execution Model', value: '100% Client-Side' },
      { label: 'Server Upload', value: '0 Bytes' },
    ],
    githubUrl: 'https://github.com/rahulcse129',
    demoType: 'scoopify',
  },
];

export const INITIAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'solvay5',
    company: 'Solvay5',
    role: 'Product & Program Manager Intern',
    location: 'Los Angeles, USA (Remote)',
    type: 'Early-stage startup',
    period: 'Aug 2026 – Present',
    current: true,
    tracks: ['product', 'ai'],
    summary:
      'Owning product specs, evaluation metrics, investor search ranking, and billing infrastructure alignment end to end with founders and engineering.',
    highlights: [
      'Delivered 12 shipped features across 13 PRDs (Watchlist, Alerts/Monitoring, in-page chat assistant) by driving requirements, scopes, and acceptance criteria with engineering, product, and founders.',
      'Targeted 100+ relevant investors per search (vs. 10–15 from a generic LLM) on the Investor Search feature by designing a 4-stage, evidence-backed ranking pipeline and cutting CRM/outreach from v1 to ship sooner.',
      'Achieved scoring agreement with the offline evaluation script on the Evals page by defining Accuracy and Completeness Score metrics, authoring the PRD, and shipping with engineering in Oct 2026.',
      'Drove payment success and rate plan adoption for the Billing Page by aligning pricing tiers with existing payment infrastructure and coordinating 6 engineers to ship by mid-November.',
    ],
    tags: ['PRDs', 'AI Evals', 'Ranking Pipeline', 'Billing & Pricing', 'Cross-Functional'],
  },
  {
    id: 'fusionpact',
    company: 'Fusionpact Inc.',
    role: 'DevOps Intern',
    location: 'Noida, India',
    type: 'Internship',
    period: 'May 2026 – Aug 2026',
    tracks: ['backend'],
    summary:
      'Automated containerized Java/Spring Boot CI/CD pipelines, embedded security scanning, and executed multi-account AWS server migrations.',
    highlights: [
      'Built and maintained 6 GitHub Actions and Jenkins CI/CD pipelines for containerized Java/Spring Boot services, automating build, test, SonarQube quality gates, security, and deployment—reducing deploy time by 20–23%.',
      'Integrated Trivy vulnerability scanning into CI/CD pipelines, catching 269 container and dependency vulnerabilities before deployment.',
      'Migrated application servers between AWS accounts using Docker and rsync, validating services, configurations, and connectivity post-migration.',
    ],
    tags: ['GitHub Actions', 'Jenkins', 'Docker', 'AWS', 'Trivy', 'SonarQube', 'Spring Boot'],
  },
  {
    id: 'amazon-ml',
    company: 'Amazon ML Summer School',
    role: 'ML Apprenticeship',
    location: 'Gandhinagar, India',
    type: 'Selective Program',
    period: 'Aug 2025 – Sep 2025',
    tracks: ['ai'],
    summary:
      'Selected among ~30,000 applicants for Amazon’s intensive machine learning apprenticeship led by Amazon scientists.',
    highlights: [
      'Completed intensive coursework and hands-on sessions covering supervised learning, deep neural networks, generative AI, and reinforcement learning.',
    ],
    tags: ['Deep Learning', 'Generative AI', 'RL', 'Supervised ML'],
  },
];

export const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'enduraverse-2',
    title: 'Winner — Enduraverse 2.0 Hackathon',
    issuer: 'Endurance Technologies',
    year: '2026',
    category: 'hackathon',
    reward: 'Rs. 50,000 Cash Prize',
    metricBadge: '1st Place · Team of 5',
    description:
      'Led a 5-member team, owning planning, task splitting, and the final demo under a 36-hour deadline to build a smart wearable solution.',
  },
  {
    id: 'build-for-good',
    title: 'Winner — Build for Good 2026 Hackathon',
    issuer: 'Sama Social Foundation',
    year: '2026',
    category: 'hackathon',
    reward: 'MacBook M1 Pro + Rs. 5,000',
    metricBadge: '1st Place · Jury Award',
    description:
      'Built and rapidly iterated the solution using structured feedback from industry mentors to exceed the jury’s evaluation criteria.',
  },
  {
    id: 'amazon-ml-scholar',
    title: 'Amazon ML Summer School 2025 Scholar',
    issuer: 'Amazon',
    year: '2025',
    category: 'fellowship',
    reward: 'Apprenticeship Selection',
    metricBadge: 'Top Cohort / ~30,000 Applicants',
    description:
      'Selected among approximately 30,000 applicants nationwide for intensive training in deep neural networks, generative AI, and reinforcement learning.',
  },
  {
    id: 'competitive-coding',
    title: 'Codeforces Specialist & LeetCode 1570',
    issuer: 'Codeforces · LeetCode',
    year: '2026',
    category: 'competitive',
    reward: 'CF 1507 (Specialist) · LC 1570',
    metricBadge: 'DSA & Algorithms',
    description:
      'Consistent competitive programmer demonstrating algorithmic problem-solving speed under contest constraints across graphs, DP, and data structures.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mckinsey-forward',
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    year: '2026',
    details:
      'Structured problem solving (SMART statements, issue trees, prioritization matrix), Pyramid Principle communication, digital/AI essentials; completed Hustleton traffic case.',
    tracks: ['product', 'ai'],
  },
  {
    id: 'pmi-more',
    title: 'M.O.R.E. Essentials Course',
    issuer: 'Project Management Institute (PMI)',
    year: '2026',
    details:
      'Value-focused project success, M.O.R.E. framework (Manage Perceptions, Own Success, Relentlessly Reassess Project Parameters, Expand Perspective), stakeholder alignment, and PMI Talent Triangle.',
    tracks: ['product'],
  },
  {
    id: 'ibm-watsonx',
    title: 'IBM Watsonx: Technical Essentials (DL19012G)',
    issuer: 'IBM',
    year: '2026',
    details:
      'Technical foundations of foundation models, enterprise generative AI workflows, and prompt engineering on IBM watsonx.',
    tracks: ['ai'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    tracks: ['backend', 'ai'],
    skills: ['Python', 'TypeScript', 'Java', 'C++', 'JavaScript', 'SQL', 'PostgreSQL', 'MySQL', 'Bash'],
  },
  {
    id: 'ai-ml',
    label: 'AI / LLM & ML',
    tracks: ['ai'],
    skills: [
      'Generative AI',
      'RAG',
      'AI Agents',
      'LangChain',
      'Amazon Bedrock',
      'AWS Textract',
      'Tool Use / Function Calling',
      'Vector Search',
      'YOLOv8',
      'PyTorch',
      'TensorFlow',
    ],
  },
  {
    id: 'cloud-devops',
    label: 'Cloud, Infra & DevOps',
    tracks: ['backend'],
    skills: [
      'AWS (EC2, S3, IAM, RDS, Lambda, EventBridge, DynamoDB)',
      'AWS SAM',
      'Docker',
      'Docker Compose',
      'Kubernetes',
      'Terraform',
      'GitHub Actions',
      'Jenkins',
      'Trivy',
      'SonarQube',
      'Nginx',
      'Linux',
    ],
  },
  {
    id: 'frameworks-product',
    label: 'Backend, Frontend & Product',
    tracks: ['backend', 'product'],
    skills: [
      'Node.js',
      'Next.js',
      'FastAPI',
      'Spring Boot',
      'React',
      'REST APIs',
      'SQLite',
      'PRDs & Specs',
      'AI Evals',
      'Backlog Prioritization',
    ],
  },
  {
    id: 'core-cs',
    label: 'Core CS Foundations',
    tracks: ['backend', 'ai'],
    skills: [
      'Data Structures & Algorithms',
      'Distributed Systems',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'Computer Architecture',
      'OOP & SDLC',
    ],
  },
];
