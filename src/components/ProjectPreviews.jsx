import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  CloudRain,
  Lock,
  Mic,
  Navigation,
  Sparkles,
} from 'lucide-react';

const ROUTE_NODES = [
  {
    id: 'corridor-a',
    label: 'NH-27 Corridor',
    risk: 'HIGH',
    weather: 'Heavy Rain • Landslide Alert',
    dispatch: 'Reroute via Bypass B',
    color: 'rose',
    cx: 82,
    cy: 46,
  },
  {
    id: 'corridor-b',
    label: 'Guwahati Hub',
    risk: 'LOW',
    weather: 'Clear • Visibility 9.5 km',
    dispatch: 'Fleet Dispatch Optimal',
    color: 'emerald',
    cx: 175,
    cy: 86,
  },
  {
    id: 'corridor-c',
    label: 'Shillong Ridge',
    risk: 'MEDIUM',
    weather: 'Fog • Wet Surface',
    dispatch: 'Speed Advisory Active',
    color: 'amber',
    cx: 268,
    cy: 52,
  },
];

function RoutePulsePreview() {
  const [activeNode, setActiveNode] = useState(ROUTE_NODES[0]);

  const badgeColors = {
    HIGH: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    MEDIUM: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    LOW: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  };

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070d1f] p-3.5 flex flex-col justify-between select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono font-semibold text-slate-200">
            PulseRoot • NE Telemetry
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
          <CloudRain className="h-3 w-3" />
          ML Risk Engine
        </span>
      </div>

      {/* Interactive Corridor Map */}
      <div className="relative my-2 flex-1 rounded-xl border border-white/5 bg-slate-950/70 overflow-hidden">
        <svg
          viewBox="0 0 340 120"
          className="h-full w-full"
          aria-label="Interactive RoutePulse road network preview"
        >
          {/* Subtle grid */}
          <defs>
            <pattern
              id="rp-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(148,163,184,0.08)"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="340" height="120" fill="url(#rp-grid)" />

          {/* Road Route Curves */}
          <path
            d="M 24 85 Q 60 36, 82 46 T 175 86 T 268 52 L 320 68"
            fill="none"
            stroke="rgba(34,211,238,0.28)"
            strokeWidth="2.5"
          />
          <motion.path
            d="M 24 85 Q 60 36, 82 46 T 175 86 T 268 52 L 320 68"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeDasharray="6 10"
            animate={{ strokeDashoffset: [0, -32] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Interactive Risk Nodes */}
          {ROUTE_NODES.map((node) => {
            const selected = activeNode.id === node.id;
            const strokeColor =
              node.risk === 'HIGH'
                ? '#fb7185'
                : node.risk === 'MEDIUM'
                ? '#fbbf24'
                : '#34d399';

            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onClick={() => setActiveNode(node)}
              >
                {selected && (
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="14"
                    fill={strokeColor}
                    opacity="0.18"
                  />
                )}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={selected ? 7 : 5.5}
                  fill="#0b1120"
                  stroke={strokeColor}
                  strokeWidth="2.5"
                />
                <text
                  x={node.cx}
                  y={node.cy + 19}
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.risk}
                </text>
              </g>
            );
          })}
        </svg>

        <span className="pointer-events-none absolute top-1.5 right-2 text-[9px] font-mono text-slate-400">
          Click nodes to inspect
        </span>
      </div>

      {/* Active Node Telemetry Strip */}
      <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1.5 text-[11px]">
        <div className="flex items-center gap-2 truncate">
          <Navigation className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
          <div className="truncate">
            <span className="font-semibold text-white">{activeNode.label}</span>
            <span className="text-slate-400 ml-1.5 hidden sm:inline">
              • {activeNode.weather}
            </span>
          </div>
        </div>
        <span
          className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
            badgeColors[activeNode.risk]
          }`}
        >
          {activeNode.risk}
        </span>
      </div>
    </div>
  );
}

const SAMPLE_TASKS = [
  { id: 1, title: 'JWT Auth Middleware', status: 'Done', tag: 'Backend' },
  { id: 2, title: 'Atlas Task CRUD API', status: 'In Progress', tag: 'REST' },
  { id: 3, title: 'Role Route Guard', status: 'In Progress', tag: 'Security' },
];

function TaskFlowPreview() {
  const [filter, setFilter] = useState('All');

  const visibleTasks =
    filter === 'All'
      ? SAMPLE_TASKS
      : SAMPLE_TASKS.filter((task) => task.status === filter);

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070d1f] p-3.5 flex flex-col justify-between select-none">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            <Lock className="h-2.5 w-2.5" />
            JWT Secured
          </span>
          <span className="font-mono text-slate-300 hidden sm:inline">
            MongoDB Atlas
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1">
          {['All', 'In Progress', 'Done'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
                filter === tab
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Task Rows */}
      <div className="my-2 flex-1 space-y-2 overflow-hidden">
        {visibleTasks.map((task) => {
          const isDone = task.status === 'Done';
          return (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-slate-900/75 px-3 py-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isDone ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                ) : (
                  <Activity className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                )}
                <span className="truncate text-xs font-medium text-slate-100">
                  {task.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                  {task.tag}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[9px] ${
                    isDone
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-indigo-500/15 text-indigo-300'
                  }`}
                >
                  {task.status}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* API Status Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/5 pt-2">
        <span>POST /api/auth/login • 200 OK</span>
        <span className="text-indigo-300">Express + React</span>
      </div>
    </div>
  );
}

const VRKSHA_LANGS = {
  EN: {
    query: 'Leaf spots appearing on paddy crop — advice?',
    reply: 'Apply balanced nitrogen split & inspect moisture drainage.',
  },
  HI: {
    query: 'धान की पत्तियों पर धब्बे दिख रहे हैं, उपाय बताएं?',
    reply: 'संतुलित उर्वरक और उचित जल निकासी की जांच करें।',
  },
  BN: {
    query: 'ধানের পাতায় দাগ দেখা যাচ্ছে — কী করণীয়?',
    reply: 'সঠিক জল নিষ্কাশন ও সুষম সার প্রয়োগ নিশ্চিত করুন।',
  },
};

function VrkshaPreview() {
  const [lang, setLang] = useState('EN');
  const activeCopy = VRKSHA_LANGS[lang];

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070d1f] p-3.5 flex flex-col justify-between select-none">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span className="font-mono font-semibold text-slate-100">
            Vrksha • Gemini AI
          </span>
        </div>

        {/* Multilingual Toggle */}
        <div className="flex items-center gap-1">
          {Object.keys(VRKSHA_LANGS).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
                lang === code
                  ? 'bg-emerald-400 text-slate-950 font-semibold'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Bubbles */}
      <div className="my-2 flex-1 space-y-2 overflow-hidden">
        <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm border border-cyan-400/20 bg-cyan-500/10 px-3 py-2 text-[11px] text-cyan-100">
          {activeCopy.query}
        </div>
        <div className="mr-auto max-w-[92%] rounded-xl rounded-tl-sm border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-100">
          <span className="block font-mono text-[9px] uppercase tracking-wider text-emerald-300 mb-0.5">
            Vrksha Assistant
          </span>
          {activeCopy.reply}
        </div>
      </div>

      {/* Voice Assistant Footer */}
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1.5">
        <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-300">
          <Mic className="h-3.5 w-3.5" />
          <span>Voice + Multilingual Ready</span>
        </div>
        <div className="flex items-center gap-0.5" aria-hidden="true">
          {[8, 14, 10, 16, 9, 13].map((h, i) => (
            <motion.span
              key={i}
              animate={{ height: [4, h, 5] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: i * 0.12,
                ease: 'easeInOut',
              }}
              className="w-[3px] rounded-full bg-emerald-400/80"
              style={{ height: h }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ type }) {
  if (type === 'routepulse') return <RoutePulsePreview />;
  if (type === 'taskflow') return <TaskFlowPreview />;
  if (type === 'vrksha') return <VrkshaPreview />;

  return (
    <div className="h-56 w-full rounded-2xl border border-white/10 bg-slate-900/70 flex items-center justify-center text-slate-400">
      <AlertTriangle className="h-6 w-6" />
    </div>
  );
}
