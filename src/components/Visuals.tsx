import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Cpu,
  Eye,
  Lock,
  ShieldCheck,
  Target,
} from 'lucide-react';

/**
 * Abstract animated market structure visual (no fabricated numbers or returns).
 */
export function AbstractChartVisual({ className = '' }: { className?: string }) {
  const candles = [
    { x: 24, open: 148, close: 132, high: 122, low: 158, bull: true },
    { x: 52, open: 132, close: 142, high: 126, low: 150, bull: false },
    { x: 80, open: 140, close: 118, high: 110, low: 148, bull: true },
    { x: 108, open: 120, close: 126, high: 112, low: 136, bull: false },
    { x: 136, open: 126, close: 102, high: 94, low: 132, bull: true },
    { x: 164, open: 104, close: 112, high: 98, low: 120, bull: false },
    { x: 192, open: 110, close: 88, high: 78, low: 116, bull: true },
    { x: 220, open: 90, close: 96, high: 80, low: 104, bull: false },
    { x: 248, open: 95, close: 70, high: 62, low: 100, bull: true },
    { x: 276, open: 72, close: 79, high: 65, low: 88, bull: false },
    { x: 304, open: 78, close: 54, high: 46, low: 84, bull: true },
    { x: 332, open: 56, close: 44, high: 36, low: 64, bull: true },
  ];

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-[#C7C9CE]/12 bg-[#0B0C0E] p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ED102B] animate-slow-pulse" />
          <span className="font-data text-[11px] uppercase tracking-[0.16em] text-[#C7C9CE]">
            Programmed Execution View
          </span>
        </div>
        <span className="font-data text-[11px] uppercase tracking-[0.12em] text-[#A5A5A5]">
          Illustrative Only
        </span>
      </div>

      <svg
        viewBox="0 0 360 180"
        className="h-auto w-full"
        role="img"
        aria-label="Illustrative abstract market structure chart"
      >
        <defs>
          <linearGradient id="crimsonArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ED102B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ED102B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silverLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C7C9CE" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ED102B" stopOpacity="1" />
          </linearGradient>
        </defs>

        {[36, 72, 108, 144].map((y) => (
          <line
            key={y}
            x1="10"
            y1={y}
            x2="350"
            y2={y}
            stroke="rgba(199,201,206,0.08)"
            strokeDasharray="3 5"
          />
        ))}

        {/* Break-even threshold indicator */}
        <line
          x1="10"
          y1="96"
          x2="350"
          y2="96"
          stroke="rgba(237,16,43,0.4)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        <motion.path
          d="M24 142 L52 138 L80 124 L108 122 L136 106 L164 108 L192 92 L220 90 L248 74 L276 72 L304 58 L332 46 L332 170 L24 170 Z"
          fill="url(#crimsonArea)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        />

        {candles.map((c, idx) => {
          const top = Math.min(c.open, c.close);
          const height = Math.max(Math.abs(c.close - c.open), 4);
          return (
            <motion.g
              key={c.x}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
            >
              <line
                x1={c.x}
                y1={c.high}
                x2={c.x}
                y2={c.low}
                stroke={c.bull ? '#C7C9CE' : '#ED102B'}
                strokeWidth="1.2"
                strokeOpacity="0.85"
              />
              <rect
                x={c.x - 5}
                y={top}
                width="10"
                height={height}
                rx="1.5"
                fill={c.bull ? '#E4E6EA' : '#ED102B'}
                fillOpacity={c.bull ? 0.9 : 0.85}
              />
            </motion.g>
          );
        })}

        <motion.path
          d="M24 142 L52 138 L80 124 L108 122 L136 106 L164 108 L192 92 L220 90 L248 74 L276 72 L304 58 L332 46"
          fill="none"
          stroke="url(#silverLine)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#C7C9CE]/10 pt-4 text-[11px]">
        <div className="flex items-center gap-1.5 text-[#C7C9CE]">
          <Activity className="h-3.5 w-3.5 text-[#ED102B]" />
          <span>Analysis</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#C7C9CE]">
          <Lock className="h-3.5 w-3.5 text-[#ED102B]" />
          <span>Break-Even</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#C7C9CE]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#ED102B]" />
          <span>Profit Lock</span>
        </div>
      </div>
    </div>
  );
}

const AUTOMATION_PIPELINE = [
  {
    step: '01',
    title: 'Market Analysis',
    desc: 'Evaluates live market structure, volatility conditions, and programmed technical parameters.',
    icon: BarChart3,
  },
  {
    step: '02',
    title: 'Opportunity Identification',
    desc: 'Filters qualifying setups aligned with defined strategy criteria before entry.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Trade Execution',
    desc: 'Places orders automatically according to programmed entry parameters.',
    icon: Cpu,
  },
  {
    step: '04',
    title: 'Risk Management',
    desc: 'Applies stop protection, break-even adjustments, and profit-locking mechanisms.',
    icon: ShieldCheck,
  },
  {
    step: '05',
    title: 'Position Monitoring',
    desc: 'Continuously tracks open positions and adapts management rules as markets move.',
    icon: Eye,
  },
];

export function AutomationPipelineVisual() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute top-0 bottom-0 left-[23px] hidden w-[1px] bg-gradient-to-b from-[#ED102B]/70 via-[#C7C9CE]/25 to-[#ED102B]/70 sm:block" />
      <div className="space-y-4">
        {AUTOMATION_PIPELINE.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel flex items-start gap-4 rounded-2xl p-5 sm:items-center"
            >
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ED102B]/40 bg-[#111214] shadow-[0_0_24px_-8px_rgba(237,16,43,0.6)]">
                <Icon className="h-5 w-5 text-[#ED102B]" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-data text-xs font-medium tracking-[0.16em] text-[#ED102B]">
                    {item.step}
                  </span>
                  <h4 className="font-heading text-base font-semibold uppercase tracking-[0.04em] text-white">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#A5A5A5]">{item.desc}</p>
              </div>
              {index < AUTOMATION_PIPELINE.length - 1 ? (
                <span className="hidden font-data text-sm text-[#C7C9CE]/50 md:inline">↓</span>
              ) : (
                <CheckCircle2 className="hidden h-5 w-5 text-[#C7C9CE]/70 md:inline" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Clean 60 / 40 SVG radial donut graphic for Account Management profit sharing.
 */
export function ProfitShareGraphic() {
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const clientDash = circumference * 0.6;
  const vectorDash = circumference * 0.4;

  return (
    <div className="glass-panel relative flex flex-col items-center justify-center rounded-3xl p-8 sm:p-10">
      <div className="relative flex h-[228px] w-[228px] items-center justify-center">
        <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90" role="img" aria-label="60 percent client and 40 percent Vector AI profit share chart">
          <defs>
            <linearGradient id="clientSilver" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#A8ACB5" />
            </linearGradient>
            <linearGradient id="vectorCrimson" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF2D48" />
              <stop offset="100%" stopColor="#B80B20" />
            </linearGradient>
          </defs>
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="rgba(199,201,206,0.08)"
            strokeWidth="20"
          />
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="url(#clientSilver)"
            strokeWidth="20"
            strokeLinecap="butt"
            strokeDasharray={`${clientDash - 4} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="url(#vectorCrimson)"
            strokeWidth="20"
            strokeLinecap="butt"
            strokeDasharray={`${vectorDash - 4} ${circumference}`}
            strokeDashoffset={-clientDash}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.55 }}
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-data text-3xl font-bold tracking-tight text-white">60 / 40</span>
          <span className="mt-1 font-data text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
            Profit Share
          </span>
        </div>
      </div>

      <div className="mt-8 grid w-full grid-cols-2 gap-4 border-t border-[#C7C9CE]/12 pt-6">
        <div className="rounded-xl bg-[#050505]/70 p-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            <span className="font-data text-xs uppercase tracking-[0.14em] text-[#C7C9CE]">
              Client
            </span>
          </div>
          <p className="mt-2 font-data text-2xl font-bold text-white">60%</p>
        </div>
        <div className="rounded-xl bg-[#050505]/70 p-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ED102B]" />
            <span className="font-data text-xs uppercase tracking-[0.14em] text-[#C7C9CE]">
              Vector AI
            </span>
          </div>
          <p className="mt-2 font-data text-2xl font-bold text-[#ED102B]">40%</p>
        </div>
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-[#A5A5A5]">
        Percentages apply strictly to profits generated under the agreed arrangement, where
        applicable. Original capital is not guaranteed.
      </p>
    </div>
  );
}
