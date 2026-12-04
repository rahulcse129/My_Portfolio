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
  Play,
  RotateCcw,
  ShieldCheck,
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
      label: 'Step 1 · Gemini Reasoning Call',
      amount: '-$0.42',
      ledger: 'WAL_COMMIT · idemp=p1_llm · spent=$0.42',
      status: 'SETTLED',
    },
    {
      label: 'Step 2 · Web Search Provider',
      amount: '-$0.38',
      ledger: 'WAL_COMMIT · idemp=p2_srch · spent=$0.80',
      status: 'SETTLED',
    },
    {
      label: 'Step 3 · Financial Data Lookup',
      amount: '-$0.67',
      ledger: 'WAL_COMMIT · idemp=p3_data · spent=$1.47',
      status: 'SETTLED',
    },
    {
      label: 'Startup Sweeper & Reconcile',
      amount: '$1.47 captured · $0.53 released',
      ledger: 'RECONCILED · Ledger == x402 == Airwallex (0 violations)',
      status: 'VERIFIED',
    },
  ];

  const current = steps[stepIndex];

  return (
    <div className="rounded-xl border border-cyan-500/30 bg-[var(--bg-elevated)]/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
          <DollarSign className="h-4 w-4" />
          <span>Interactive Ledger Reconciliation Simulator ($1.47 Run)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStepIndex((prev) => (prev + 1) % steps.length)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-cyan-500 px-2.5 py-1 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Play className="h-3 w-3" />
            {stepIndex === steps.length - 1 ? 'Replay Run' : 'Next Step'}
          </button>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border-subtle)] p-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
            className={`cursor-pointer rounded-lg border p-2 text-left transition-all ${
              idx <= stepIndex
                ? 'border-cyan-500/45 bg-cyan-500/10'
                : 'border-[var(--border-subtle)] opacity-50'
            }`}
          >
            <div className="font-mono text-[10px] text-cyan-400">0{idx + 1}</div>
            <div className="mt-0.5 text-[11px] font-medium leading-tight">{s.label}</div>
            <div className="mt-1 font-mono text-[10px] text-emerald-400">{s.amount}</div>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 font-mono text-xs">
        <span className="text-[var(--text-secondary)]">{current.ledger}</span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">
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
    <div className="rounded-xl border border-cyan-500/30 bg-[var(--bg-elevated)]/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
          <Activity className="h-4 w-4" />
          <span>Interactive Incident Copilot Simulator (92% RCA Accuracy / 135 Runs)</span>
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
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] capitalize transition-colors ${
                scenario === key
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {key === 'timeout' ? 'Lambda Timeout' : key === 'throttle' ? 'DynamoDB Throttle' : 'Bad Deploy'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <div className="font-mono text-[11px] font-semibold text-amber-300">{active.alarm}</div>
            <div className="text-[11px] text-[var(--text-secondary)]">
              EventBridge → 30-min Correlator (DynamoDB conditional write idempotency)
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold text-cyan-400">
              Amazon Bedrock Evidence-Backed RCA
            </span>
            <span className="font-mono text-[11px] text-emerald-400">
              Confidence: {active.confidence}
            </span>
          </div>
          <p className="mt-1 text-[var(--text-secondary)]">{active.rca}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <div>
            <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
              Proposed State-Changing Remediation
            </div>
            <div className="font-medium text-[var(--text-primary)]">{active.action}</div>
          </div>
          <button
            type="button"
            onClick={() => setApproved((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              approved
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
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
      citation: 'DGFT Compliance Annex-IV §3.2 (Retrieved Top-1 via Textract + Vector Search)',
      status: 'Supported by Citation (9/12 Verified Set)',
    },
    {
      q: 'Which RoDTEP HS-code conditions apply to processed textile consignments?',
      answer:
        'Eligible chapters under Appendix 4R require shipping bill declaration code RODTEPY and exclude Advance Authorization imports.',
      citation: 'CBIC Notification No. 76/2023-Customs §4(b) (Retrieved Top-2)',
      status: 'Supported by Citation (10/12 Top-5 Retrieval)',
    },
  ];
  const item = queries[queryIdx];

  return (
    <div className="rounded-xl border border-cyan-500/30 bg-[var(--bg-elevated)]/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
          <FileText className="h-4 w-4" />
          <span>Interactive Grounded RAG Citation Inspector</span>
        </div>
        <div className="flex gap-1.5">
          {queries.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setQueryIdx(idx)}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] ${
                queryIdx === idx
                  ? 'bg-cyan-500 font-semibold text-slate-950'
                  : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Query #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <span className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">Prompt: </span>
          <span className="font-medium">{item.q}</span>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <p className="leading-relaxed text-[var(--text-primary)]">{item.answer}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 font-mono text-[11px]">
            <span className="text-cyan-400">Source: {item.citation}</span>
            <span className="text-emerald-400">{item.status}</span>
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
    <div className="rounded-xl border border-cyan-500/30 bg-[var(--bg-elevated)]/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
          <Cpu className="h-4 w-4" />
          <span>Multi-Store Telemetry & Idempotent POS Correlator (40 Stores / 8 Cities)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {cities.map((c, idx) => (
            <button
              key={c.city}
              type="button"
              onClick={() => setCityIdx(idx)}
              className={`cursor-pointer rounded-md px-2 py-1 font-mono text-[11px] ${
                cityIdx === idx
                  ? 'bg-cyan-500 font-semibold text-slate-950'
                  : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {c.city.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <div className="text-[10px] text-[var(--text-secondary)]">CCTV Footfall</div>
          <div className="mt-0.5 font-mono text-base font-bold text-cyan-400">{current.footfall}</div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <div className="text-[10px] text-[var(--text-secondary)]">POS Checkouts</div>
          <div className="mt-0.5 font-mono text-base font-bold text-emerald-400">{current.posTx}</div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <div className="text-[10px] text-[var(--text-secondary)]">Conversion</div>
          <div className="mt-0.5 font-mono text-base font-bold text-amber-400">{current.conversion}</div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
          <div className="text-[10px] text-[var(--text-secondary)]">Dupes Prevented</div>
          <div className="mt-0.5 font-mono text-base font-bold">{current.dupesBlocked}</div>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-xs font-medium text-cyan-400">
                {project.year}
              </span>
              {project.tracks.map((track) => (
                <span
                  key={track}
                  className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px] uppercase text-[var(--text-secondary)]"
                >
                  {track}
                </span>
              ))}
            </div>
            <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Key Metrics */}
        {project.metrics.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3"
              >
                <div className="font-mono text-lg font-bold text-cyan-400">{m.value}</div>
                <div className="text-xs text-[var(--text-secondary)]">{m.label}</div>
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
          </div>
        )}

        {/* Architecture Flow */}
        {project.architectureSteps.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              System Architecture Pipeline
            </h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {project.architectureSteps.map((node) => (
                <div
                  key={node.step}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-3"
                >
                  <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-400">
                    {node.step}
                  </span>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-semibold">
                      {node.component}
                      <ChevronRight className="h-3 w-3 text-cyan-400" />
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
          <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            Engineering & Product Highlights
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech & Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px]"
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
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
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
