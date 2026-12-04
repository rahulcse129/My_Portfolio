import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Cpu,
  DollarSign,
  ExternalLink,
  FileText,
  Music,
  Play,
  RotateCcw,
  ShieldCheck,
  Sliders,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function MarginInteractiveDemo() {
  const [stepIndex, setStepIndex] = useState(0);
  const steps = [
    {
      label: 'Airwallex Card Hold',
      amount: '$2.00 hold',
      ledger: 'HOLD_AUTH · key=req_9a1f',
      status: 'AUTHORIZED',
    },
    {
      label: 'Step 1 · Gemini LLM',
      amount: '-$0.42',
      ledger: 'WAL_COMMIT · idemp=p1_llm · spent=$0.42',
      status: 'SETTLED',
    },
    {
      label: 'Step 2 · Web Search',
      amount: '-$0.38',
      ledger: 'WAL_COMMIT · idemp=p2_srch · spent=$0.80',
      status: 'SETTLED',
    },
    {
      label: 'Step 3 · Data Lookup',
      amount: '-$0.67',
      ledger: 'WAL_COMMIT · idemp=p3_data · spent=$1.47',
      status: 'SETTLED',
    },
    {
      label: 'Startup Sweeper',
      amount: '$1.47 captured',
      ledger: 'RECONCILED · Ledger == x402 == Airwallex (0 violations)',
      status: 'VERIFIED',
    },
  ];

  const current = steps[stepIndex];

  return (
    <div className="rounded-xl border-2 border-[#18181B] bg-[#FEF9C3] p-4 text-[#18181B] shadow-[3px_3px_0_var(--shadow-ink)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
          <DollarSign className="h-4 w-4" />
          <span>Ledger Reconciliation Simulator ($1.47 Run)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStepIndex((prev) => (prev + 1) % steps.length)}
            className="brutal-btn inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#18181B] px-2.5 py-1 text-xs font-bold text-white"
          >
            <Play className="h-3 w-3" />
            {stepIndex === steps.length - 1 ? 'Replay Run' : 'Next Step'}
          </button>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            className="brutal-btn inline-flex cursor-pointer items-center rounded-lg bg-white p-1.5 text-xs text-[#18181B]"
            title="Reset"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-5">
        {steps.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setStepIndex(idx)}
            className={`cursor-pointer rounded-lg border-2 border-[#18181B] p-2 text-left transition-all ${
              idx <= stepIndex
                ? 'bg-white shadow-[2px_2px_0_#18181B]'
                : 'bg-white/50 opacity-60'
            }`}
          >
            <div className="font-mono text-[10px] font-bold">0{idx + 1}</div>
            <div className="mt-0.5 text-[11px] font-bold leading-tight">{s.label}</div>
            <div className="mt-1 font-mono text-[10px] font-bold text-emerald-700">{s.amount}</div>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border-2 border-[#18181B] bg-white px-3 py-2 font-mono text-xs">
        <span className="font-semibold">{current.ledger}</span>
        <span className="rounded border border-[#18181B] bg-[#74E39A] px-2 py-0.5 text-[11px] font-bold">
          {current.status}
        </span>
      </div>
    </div>
  );
}

function OpsPilotInteractiveDemo() {
  const [scenario, setScenario] = useState<'timeout' | 'throttle' | 'deploy'>('timeout');
  const [approved, setApproved] = useState(false);

  const scenarios = {
    timeout: {
      alarm: 'CloudWatch: payments-worker Lambda Duration > 28s (p99)',
      rca: 'Connection pool exhaustion on RDS proxy after burst traffic; 14 retry events correlated within 30-min window.',
      action: 'Increase Lambda timeout to 45s & cap concurrency to 50',
      confidence: '94%',
    },
    throttle: {
      alarm: 'CloudWatch: DynamoDB WriteThrottleEvents > 120/min',
      rca: 'Hot partition key detected on ingestion shard during batch replay; SQS DLQ buffered 18 failed events.',
      action: 'Switch table capacity mode to On-Demand & replay SQS DLQ',
      confidence: '92%',
    },
    deploy: {
      alarm: 'CloudWatch: 5xx Rate > 6.4% post-deployment v2.14.0',
      rca: 'Missing IAM s3:GetObject permission in SAM template diff introduced 403 cascade on artifact fetch.',
      action: 'Rollback Lambda alias to v2.13.9 via AWS CodeDeploy',
      confidence: '96%',
    },
  };

  const active = scenarios[scenario];

  return (
    <div className="rounded-xl border-2 border-[#18181B] bg-[#EDE9FE] p-4 text-[#18181B] shadow-[3px_3px_0_var(--shadow-ink)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
          <Activity className="h-4 w-4" />
          <span>Incident Copilot Simulator (92% RCA / 135 Runs)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['timeout', 'throttle', 'deploy'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setScenario(key);
                setApproved(false);
              }}
              className={`cursor-pointer rounded-md border-[1.5px] border-[#18181B] px-2.5 py-1 font-mono text-[11px] font-bold ${
                scenario === key
                  ? 'bg-[#18181B] text-white'
                  : 'bg-white text-[#18181B]'
              }`}
            >
              {key === 'timeout' ? 'Lambda Timeout' : key === 'throttle' ? 'DynamoDB Throttle' : 'Bad Deploy'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-start gap-2 rounded-lg border-2 border-[#18181B] bg-[#FEF08A] p-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <div className="font-mono text-[11px] font-bold">{active.alarm}</div>
            <div className="text-[11px] font-medium">
              EventBridge → 30-min Correlator (DynamoDB conditional write idempotency)
            </div>
          </div>
        </div>

        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold">
              Amazon Bedrock Evidence-Backed RCA
            </span>
            <span className="rounded border border-[#18181B] bg-[#74E39A] px-1.5 py-0.5 font-mono text-[10px] font-bold">
              Confidence: {active.confidence}
            </span>
          </div>
          <p className="mt-1 font-medium text-[#3F3F46]">{active.rca}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase text-[#52525B]">
              Proposed State-Changing Remediation
            </div>
            <div className="font-bold">{active.action}</div>
          </div>
          <button
            type="button"
            onClick={() => setApproved((v) => !v)}
            className={`brutal-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
              approved ? 'bg-[#74E39A] text-[#18181B]' : 'bg-[#F6D860] text-[#18181B]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {approved ? 'Approved & Verified ✓' : 'Approve HITL Remediation'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ExportSaathiInteractiveDemo() {
  const [queryIdx, setQueryIdx] = useState(0);
  const queries = [
    {
      q: 'What phytosanitary documentation is required for spice exports to the EU?',
      answer:
        'Exporters must submit an official Phytosanitary Certificate issued by the NPPO alongside aflatoxin/EtO lab clearance per Regulation (EU) 2019/1793.',
      citation: 'DGFT Compliance Annex-IV §3.2 (Top-1 via Textract + Vector Search)',
      status: 'Supported (9/12 Verified Set)',
    },
    {
      q: 'Which RoDTEP HS-code conditions apply to processed textile consignments?',
      answer:
        'Eligible chapters under Appendix 4R require shipping bill declaration code RODTEPY and exclude Advance Authorization imports.',
      citation: 'CBIC Notification No. 76/2023-Customs §4(b) (Top-2)',
      status: 'Supported (10/12 Top-5 Retrieval)',
    },
  ];
  const item = queries[queryIdx];

  return (
    <div className="rounded-xl border-2 border-[#18181B] bg-[#DCFCE7] p-4 text-[#18181B] shadow-[3px_3px_0_var(--shadow-ink)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
          <FileText className="h-4 w-4" />
          <span>Grounded RAG Citation Inspector</span>
        </div>
        <div className="flex gap-1.5">
          {queries.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setQueryIdx(idx)}
              className={`cursor-pointer rounded-md border-[1.5px] border-[#18181B] px-2.5 py-1 font-mono text-[11px] font-bold ${
                queryIdx === idx ? 'bg-[#18181B] text-white' : 'bg-white text-[#18181B]'
              }`}
            >
              Query #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <span className="font-mono text-[10px] font-bold uppercase text-[#52525B]">Prompt: </span>
          <span className="font-bold">{item.q}</span>
        </div>
        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <p className="leading-relaxed font-medium">{item.answer}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#D4D4D8] pt-2 font-mono text-[11px]">
            <span className="font-bold">Source: {item.citation}</span>
            <span className="rounded border border-[#18181B] bg-[#74E39A] px-1.5 py-0.5 font-bold">
              {item.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApexInteractiveDemo() {
  const [cityIdx, setCityIdx] = useState(0);
  const cities = [
    { city: 'Ahmedabad Flagship (Store #12)', footfall: 412, posTx: 149, conversion: '36.1%', dupesBlocked: 14 },
    { city: 'Mumbai Bandra (Store #04)', footfall: 685, posTx: 268, conversion: '39.1%', dupesBlocked: 29 },
    { city: 'Bengaluru Indiranagar (Store #27)', footfall: 530, posTx: 214, conversion: '40.4%', dupesBlocked: 19 },
  ];
  const current = cities[cityIdx];

  return (
    <div className="rounded-xl border-2 border-[#18181B] bg-[#E0F2FE] p-4 text-[#18181B] shadow-[3px_3px_0_var(--shadow-ink)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
          <Cpu className="h-4 w-4" />
          <span>Multi-Store Telemetry &amp; POS Correlator (40 Stores / 8 Cities)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {cities.map((c, idx) => (
            <button
              key={c.city}
              type="button"
              onClick={() => setCityIdx(idx)}
              className={`cursor-pointer rounded-md border-[1.5px] border-[#18181B] px-2 py-1 font-mono text-[11px] font-bold ${
                cityIdx === idx ? 'bg-[#18181B] text-white' : 'bg-white text-[#18181B]'
              }`}
            >
              {c.city.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div className="text-[10px] font-bold text-[#52525B]">CCTV Footfall</div>
          <div className="mt-0.5 font-mono text-base font-black">{current.footfall}</div>
        </div>
        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div className="text-[10px] font-bold text-[#52525B]">POS Checkouts</div>
          <div className="mt-0.5 font-mono text-base font-black text-emerald-700">{current.posTx}</div>
        </div>
        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div className="text-[10px] font-bold text-[#52525B]">Conversion</div>
          <div className="mt-0.5 font-mono text-base font-black">{current.conversion}</div>
        </div>
        <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div className="text-[10px] font-bold text-[#52525B]">Dupes Blocked</div>
          <div className="mt-0.5 font-mono text-base font-black">{current.dupesBlocked}</div>
        </div>
      </div>
    </div>
  );
}

function ScoopifyInteractiveDemo() {
  const [tool, setTool] = useState<'pdf' | 'reducer' | 'word' | 'music'>('pdf');

  const tools = {
    pdf: {
      name: 'PDF Maker & Merger',
      badge: 'Client-Side PDF Engine',
      input: '3 images + resume-draft.md (4.2 MB)',
      output: 'compiled-packet.pdf · 6 pages · ready in 180ms',
      controls: 'Reorder pages · Auto-fit A4 · Strip metadata',
    },
    reducer: {
      name: 'Smart Size Reducer',
      badge: 'Web Worker Compression',
      input: 'product-hero-4k.png (8.4 MB)',
      output: 'product-hero-4k.webp · 640 KB (-92.4% size)',
      controls: 'Target quality 82% · Preserve aspect ratio · Batch zip',
    },
    word: {
      name: 'Word & Rich Text Editor',
      badge: 'Live Word Count + Export',
      input: '1,240 words · 7 min read · Markdown + Rich formatting',
      output: 'Exportable as .DOCX, .PDF, or .MD cleanly',
      controls: 'Focus mode · Version snapshot · Zero cloud lock-in',
    },
    music: {
      name: 'Music & Audio Editor',
      badge: 'Web Audio API Studio',
      input: 'podcast-intro.wav (48kHz stereo · 02:14)',
      output: 'Normalized -14 LUFS · Trimmed 00:08–01:42 · MP3/WAV',
      controls: 'Fade in/out · BPM pitch shift · Waveform slice',
    },
  };

  const active = tools[tool];

  return (
    <div className="rounded-xl border-2 border-[#18181B] bg-[#FCE7F3] p-4 text-[#18181B] shadow-[3px_3px_0_var(--shadow-ink)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
          <Sliders className="h-4 w-4" />
          <span>Scoopify Multi-Tool Preview</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['pdf', 'reducer', 'word', 'music'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTool(key)}
              className={`cursor-pointer rounded-md border-[1.5px] border-[#18181B] px-2.5 py-1 font-mono text-[11px] font-bold capitalize ${
                tool === key ? 'bg-[#18181B] text-white' : 'bg-white text-[#18181B]'
              }`}
            >
              {key === 'pdf'
                ? 'PDF Maker'
                : key === 'reducer'
                  ? 'Size Reducer'
                  : key === 'word'
                    ? 'Word Editor'
                    : 'Music Editor'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-2 border-[#18181B] bg-white p-2.5">
          <div className="flex items-center gap-2 font-bold">
            {tool === 'music' ? <Music className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
            <span>{active.name}</span>
          </div>
          <span className="rounded border border-[#18181B] bg-[#F6D860] px-2 py-0.5 font-mono text-[10px] font-bold">
            {active.badge}
          </span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
            <div className="font-mono text-[10px] font-bold uppercase text-[#52525B]">Input</div>
            <div className="mt-0.5 font-semibold">{active.input}</div>
          </div>
          <div className="rounded-lg border-2 border-[#18181B] bg-white p-2.5">
            <div className="font-mono text-[10px] font-bold uppercase text-[#52525B]">Local Output</div>
            <div className="mt-0.5 font-semibold text-emerald-700">{active.output}</div>
          </div>
        </div>
        <div className="rounded-lg border-2 border-[#18181B] bg-white px-3 py-2 font-mono text-[11px] font-semibold">
          Controls: {active.controls}
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="brutal-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[var(--border-ink)] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border-[1.5px] border-[#18181B] bg-[#F6D860] px-2 py-0.5 font-mono text-xs font-bold text-[#18181B]">
                {project.year}
              </span>
              {project.tracks.map((track) => (
                <span
                  key={track}
                  className="rounded-md border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-bold uppercase"
                >
                  {track}
                </span>
              ))}
            </div>
            <h3 className="mt-2 font-display text-2xl font-black">{project.title}</h3>
            <p className="text-sm font-medium text-[var(--text-secondary)]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="brutal-btn cursor-pointer rounded-lg bg-[var(--bg-elevated)] p-2"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Key Metrics */}
        {project.metrics.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {project.metrics.map((m) => (
              <div key={m.label} className="brutal-card-sm rounded-xl bg-[var(--bg-elevated)] p-3">
                <div className="font-mono text-lg font-black">{m.value}</div>
                <div className="text-xs font-medium text-[var(--text-secondary)]">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Demo if built-in */}
        {project.demoType && (
          <div className="mt-5">
            {project.demoType === 'margin' && <MarginInteractiveDemo />}
            {project.demoType === 'opspilot' && <OpsPilotInteractiveDemo />}
            {project.demoType === 'exportsaathi' && <ExportSaathiInteractiveDemo />}
            {project.demoType === 'apex' && <ApexInteractiveDemo />}
            {project.demoType === 'scoopify' && <ScoopifyInteractiveDemo />}
          </div>
        )}

        {/* Architecture Flow */}
        {project.architectureSteps.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              System Architecture Pipeline
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {project.architectureSteps.map((node) => (
                <div
                  key={node.step}
                  className="flex items-start gap-2.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-elevated)] p-3"
                >
                  <span className="rounded border border-[#18181B] bg-[#F6D860] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]">
                    {node.step}
                  </span>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-bold">
                      {node.component}
                      <ChevronRight className="h-3 w-3" />
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{node.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Highlights */}
        <div className="mt-5">
          <h4 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Engineering &amp; Product Highlights
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech & Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold"
              >
                {t}
              </span>
            ))}
          </div>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-1.5 rounded-lg bg-[#F6D860] px-3.5 py-2 text-xs font-bold text-[#18181B]"
            >
              View on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
