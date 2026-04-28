import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  Table2,
  BarChart3,
  Lock,
  Zap,
  Clock,
  AlertTriangle,
  Database,
  TrendingUp,
  ShieldCheck,
  Copy,
  Timer,
  Filter,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const HEADING = 'text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-[#1E1E1E]';
const SUBTEXT = 'mt-3 text-base sm:text-lg leading-relaxed text-[#4A4540]';
const EASE = [0.22, 1, 0.36, 1];

// ── Slide 0: Overview — Hook for SVP audience ───────────────────────────────
function OverviewSlide({ reducedMotion }) {
  const chain = [
    {
      step: '01',
      icon: <MessageSquare size={18} className="text-white" />,
      bg: '#075E54',
      label: 'Field Team on WhatsApp',
      body: 'Promoters and TAs send Consumer Activation Reports to your WhatsApp group — exactly as they do today. No new app, no change to how your field staff works.',
    },
    {
      step: '02',
      icon: <Sparkles size={18} className="text-white" />,
      bg: '#1A8A4A',
      label: 'Querygen Reads & Processes',
      body: 'Querygen reads every incoming message in real time, identifies activation reports, extracts all structured data, monitors for anomalies, and stores everything in Google Sheets — 24 hours a day, 7 days a week.',
    },
    {
      step: '03',
      icon: <BarChart3 size={18} className="text-white" />,
      bg: '#2563EB',
      label: 'Live Analytics for Management',
      body: 'A private analytics app — linked directly to the live Google Sheet — delivers real-time dashboards, city-wise performance views, product trends, and anomaly alerts. Accessible to management at any time, from any device.',
    },
  ];

  const outcomes = [
    { icon: <Zap size={13} className="text-[#1A8A4A] shrink-0" />,        val: 'Zero',      label: 'manual data entry' },
    { icon: <Clock size={13} className="text-[#1A8A4A] shrink-0" />,       val: 'Real-time', label: 'data, not week-old reports' },
    { icon: <BarChart3 size={13} className="text-[#1A8A4A] shrink-0" />,   val: '24 × 7',   label: 'analytics & field visibility' },
    { icon: <Lock size={13} className="text-[#1A8A4A] shrink-0" />,        val: 'NDA',       label: 'signed — your data stays yours' },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-5">
          For Client Leadership
        </span>
        <h2 className={HEADING}>Your field data, automated and analysed.</h2>
        <p className={SUBTEXT}>
          Your promoters already send daily activation reports on WhatsApp. Querygen turns those messages into live, structured data and delivers actionable analytics to your management team — with no change to how your field team works.
        </p>
      </motion.div>

      <div className="mt-7 flex flex-col sm:flex-row gap-4">
        {chain.map((item, i) => (
          <motion.div
            key={item.step}
            className="flex-1 rounded-[20px] border border-[#D9D3CC] bg-white shadow-[0_6px_20px_rgba(44,38,30,0.07)] p-5 flex flex-col gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 + 0.15, duration: 0.5, ease: EASE }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: item.bg }}
              >
                {item.icon}
              </div>
              <span className="text-xs font-bold text-[#9A8E84] uppercase tracking-widest">
                Step {item.step}
              </span>
            </div>
            <p className="text-sm font-bold text-[#1E1E1E] leading-snug">{item.label}</p>
            <p className="text-xs text-[#6A6058] leading-relaxed">{item.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-5 flex flex-wrap gap-2.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.4 }}
      >
        {outcomes.map((o) => (
          <div
            key={o.val}
            className="rounded-xl border border-[#D9D3CC] bg-white px-4 py-2 inline-flex items-center gap-2"
          >
            {o.icon}
            <span className="text-sm font-bold text-[#1A1A1A]">{o.val}</span>
            <span className="text-sm text-[#7A7068]">{o.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

// ── Animated connector ───────────────────────────────────────────────────────
function FlowConnector({ reducedMotion, delay = 0 }) {
  return (
    <div className="hidden sm:flex items-center justify-center w-10 shrink-0 self-center">
      <div className="relative w-full h-px bg-[#C8C2BA]/60">
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#1A8A4A] shadow-[0_0_10px_rgba(26,138,74,0.65)]"
          initial={{ x: -8, opacity: 0 }}
          animate={
            reducedMotion
              ? { x: 14, opacity: 0.9 }
              : { x: [0, 28], opacity: [0, 1, 1, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.01 }
              : { duration: 1.6, delay, repeat: Infinity, ease: 'linear' }
          }
        />
      </div>
    </div>
  );
}

// ── Slide 1: Today's flow ────────────────────────────────────────────────────
function TodayFlowSlide({ reducedMotion }) {
  const steps = [
    {
      emoji: '📱',
      title: 'Field TA sends a report',
      body: 'A promoter completes an activation at an outlet and sends a Consumer Activation Report to the WhatsApp group — from any of 20+ cities across the country.',
    },
    {
      emoji: '💬',
      title: 'Message sits in a busy chat',
      body: 'Reports pile up alongside greetings, photos, and unrelated messages throughout the day. There is no separation and no structure — it all looks the same in the group.',
    },
    {
      emoji: '🧑‍💻',
      title: 'One admin reads every message',
      body: 'A single person opens each message manually and types the numbers into Excel row by row. This is their entire job — and any distraction means data gets missed or entered wrong.',
    },
    {
      emoji: '📊',
      title: 'MT, SAMT & GT files built by hand',
      body: 'Three separate report files are assembled manually, sheet by sheet. Every typo in entry, every skipped row, every formula error directly corrupts the data management relies on.',
    },
    {
      emoji: '📧',
      title: 'Report emailed once a week',
      body: 'By the time management sees the numbers, the activity is 5–7 days old. Any chance to course-correct — a store that underperformed, a city that surged — has already passed.',
    },
  ];

  const stats = [
    { val: '20+',    label: 'cities sending reports every single day' },
    { val: '1',      label: 'admin spending their entire day on manual entry' },
    { val: '5–7 days', label: 'before leadership sees the data' },
    { val: 'Hours',  label: 'of avoidable effort lost every week' },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#7A6F5E] bg-[#EDE8E1] px-3.5 py-1.5 rounded-full mb-5">
          Today's process
        </span>
        <h2 className={HEADING}>A 20-city operation, managed manually.</h2>
        <p className={SUBTEXT}>
          Every day, your field team sends hundreds of activation reports on WhatsApp. But today, a single admin reads each one and types the data into Excel by hand. By the time management sees the numbers, the window to act on them has already closed.
        </p>
      </motion.div>

      <div className="mt-7 relative rounded-[28px] border border-[#D9D3CC] bg-gradient-to-br from-[#FDFCFA] via-[#F8F4EF] to-[#EEE8DF] p-6">
        <div className="pointer-events-none absolute -top-8 -left-4 w-48 h-48 rounded-full bg-[#E8B84B]/10 blur-3xl" />
        <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-2 sm:gap-0">
          {steps.flatMap((step, i) => {
            const items = [
              <motion.div
                key={step.title}
                className="flex-1 rounded-2xl border border-[#D9D3CC] bg-white/90 p-4 flex flex-col items-center text-center gap-2 shadow-[0_2px_8px_rgba(44,38,30,0.06)]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.45, ease: EASE }}
              >
                <span className="text-3xl">{step.emoji}</span>
                <p className="text-sm font-bold text-[#1F1F1F] leading-snug">{step.title}</p>
                <p className="text-xs text-[#7A7068] leading-relaxed">{step.body}</p>
              </motion.div>,
            ];
            if (i < steps.length - 1) {
              items.push(
                <FlowConnector key={`conn-${i}`} reducedMotion={reducedMotion} delay={i * 0.3 + 0.2} />
              );
            }
            return items;
          })}
        </div>
      </div>

      <motion.div
        className="mt-5 flex flex-wrap gap-2.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        {stats.map((s) => (
          <div
            key={s.val}
            className="rounded-xl border border-[#EDD9D9] bg-[#FFF5F5] px-4 py-2 inline-flex items-center gap-2"
          >
            <span className="text-base font-bold text-[#C53030]">{s.val}</span>
            <span className="text-sm text-[#7A7068]">{s.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

// ── Slide 2: How Querygen Works — process flowchart ──────────────────────────
function QuerygenFlowSlide({ reducedMotion }) {
  const leftSteps = [
    {
      num: 1,
      color: '#075E54',
      bg: '#E2F5EB',
      icon: <MessageSquare size={13} />,
      label: 'One-time Setup',
      title: 'WhatsApp Group Connected',
      body: 'Your company\'s existing WhatsApp number is connected to Querygen. Specific reporting groups (like "Reports – Client") are configured once with their workflows. Nothing changes for your field staff.',
    },
    {
      num: 2,
      color: '#1A6A3A',
      bg: '#E6F4EC',
      icon: <MessageSquare size={13} />,
      label: 'Trigger',
      title: 'Message Arrives in the Group',
      body: 'A field promoter or TA sends their Consumer Activation Report from the outlet. Querygen receives it instantly — the moment it hits the group.',
    },
    {
      num: '?',
      color: '#B45309',
      bg: '#FEF9EC',
      icon: <Filter size={13} />,
      label: 'Smart Classification',
      title: 'Is it an activation report?',
      body: 'Querygen reads the message and determines its type. If it is a Consumer Activation Report, it triggers the data capture workflow. If it is a greeting, a photo, or anything unrelated — it is silently ignored. No noise in the data.',
      isDecision: true,
    },
    {
      num: 3,
      color: '#1A8A4A',
      bg: '#E2F5EB',
      icon: <Sparkles size={13} />,
      label: 'Extraction',
      title: 'All Data Extracted from the Message',
      body: 'Querygen reads the message content and extracts every data point: outlet name, city, product names, MRPs, quantities, footfall, trial counts, bill cuts, and total consumer sales value.',
    },
  ];

  const rightSteps = [
    {
      num: 4,
      color: '#1D6F42',
      bg: '#E2F5EB',
      icon: <Database size={13} />,
      label: 'Storage',
      title: 'Data Loaded into Google Sheet',
      body: 'The extracted data is instantly written as a clean, structured row into the correct report sheet — MT, SAMT, or GT. No delay, no manual entry, no formatting required.',
    },
    {
      num: 5,
      color: '#B45309',
      bg: '#FEF3C7',
      icon: <AlertTriangle size={13} />,
      label: 'Quality Control',
      title: 'Anomalies Monitored Continuously',
      body: 'Querygen monitors the incoming data for anomalies — unusual quantities, outlier sales values, inconsistent store data — and flags them before they reach management.',
    },
    {
      num: 6,
      color: '#2563EB',
      bg: '#EBF2FF',
      icon: <BarChart3 size={13} />,
      label: 'Output',
      title: 'Custom Analytics App Delivers Insights',
      body: 'A private management app — linked directly to the live Google Sheet — delivers real-time dashboards, city-wise comparisons, product trends, and custom reports to your leadership team. Accessible from any device, at any time.',
    },
  ];

  const StepCard = ({ step, delay }) => (
    <motion.div
      className="rounded-2xl border bg-white shadow-[0_2px_8px_rgba(44,38,30,0.06)] px-4 py-3"
      style={{ borderColor: step.color + '35' }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: EASE }}
    >
      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
        <div
          className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: step.bg }}
        >
          <span style={{ color: step.color }}>{step.icon}</span>
        </div>
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: step.color }}>
          {step.isDecision ? 'Classification' : `Step ${step.num}`}
        </span>
        <span className="text-xs text-[#9A8E84]">· {step.label}</span>
        {step.isDecision && (
          <span className="ml-auto text-xs font-semibold bg-[#FEF3C7] text-[#B45309] px-2 py-0.5 rounded-full">
            Not a report → Ignored
          </span>
        )}
      </div>
      <p className="text-xs font-bold text-[#1E1E1E] mb-1">{step.title}</p>
      <p className="text-xs text-[#6A6058] leading-relaxed">{step.body}</p>
    </motion.div>
  );

  const VertConn = ({ delay, label }) => (
    <motion.div
      className="flex items-center gap-2 py-1 pl-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.3 }}
    >
      <div className="w-px h-5 bg-[#1A8A4A]/40" />
      {label && (
        <span className="text-xs font-semibold text-[#1A8A4A] bg-[#E2F5EB] px-2 py-0.5 rounded-full">
          {label}
        </span>
      )}
    </motion.div>
  );

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-4">
          How Querygen works
        </span>
        <h2 className={HEADING}>From WhatsApp message to management insight.</h2>
        <p className={SUBTEXT}>
          Once connected, Querygen runs fully on its own. Your field team sends reports exactly as they always have. Everything else — classification, extraction, storage, monitoring, and analytics — is handled automatically, around the clock.
        </p>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left column: Steps 1–4 */}
        <div className="flex flex-col">
          {leftSteps.map((step, i) => (
            <div key={step.num}>
              <StepCard step={step} delay={0.1 + i * 0.12} />
              {i < leftSteps.length - 1 && (
                <VertConn
                  delay={0.18 + i * 0.12}
                  label={step.isDecision ? '✓ It\'s a report — proceed' : undefined}
                />
              )}
            </div>
          ))}
        </div>

        {/* Right column: Steps 5–7 + 24×7 badge */}
        <div className="flex flex-col">
          {rightSteps.map((step, i) => (
            <div key={step.num}>
              <StepCard step={step} delay={0.46 + i * 0.12} />
              {i < rightSteps.length - 1 && <VertConn delay={0.54 + i * 0.12} />}
            </div>
          ))}

          <motion.div
            className="mt-3 rounded-2xl border border-[#1A8A4A]/20 bg-gradient-to-br from-[#E2F5EB] to-[#F5FCF8] px-4 py-3 flex items-center gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.88, duration: 0.4, ease: EASE }}
          >
            <Clock size={28} className="text-[#1A8A4A] shrink-0" />
            <div>
              <p className="text-sm font-black text-[#1A8A4A]">24 × 7 × 365 — Always on</p>
              <p className="text-xs text-[#4A7060] leading-relaxed mt-0.5">
                Every report captured across all cities. All data available the moment management needs it — no waiting for the weekly email.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Slide 3: Data extraction ──────────────────────────────────────────────────
function ExtractionSlide({ reducedMotion }) {
  const msgLines = [
    { label: 'Activity Type',   value: 'MT',               color: 'neutral' },
    { label: 'Date',            value: '16 Apr 2026',      color: 'neutral' },
    { label: 'TA Names',        value: 'Dhiraj / Pawan',   color: 'neutral' },
    { label: 'Outlet Name',     value: 'Smart Bazaar',     color: 'green'   },
    { label: 'City',            value: 'Gaya',             color: 'green'   },
    { label: 'Product 1',       value: 'Pantene Shampoo',  color: 'purple'  },
    { label: '  MRP',           value: '₹ 199',            color: 'purple'  },
    { label: '  Qty Sold',      value: '34 units',         color: 'purple'  },
    { label: 'Product 2',       value: 'Head & Shoulders', color: 'indigo'  },
    { label: '  MRP',           value: '₹ 249',            color: 'indigo'  },
    { label: '  Qty Sold',      value: '18 units',         color: 'indigo'  },
    { label: 'Total Footfall',  value: '230',              color: 'blue'    },
    { label: 'Total Trials',    value: '207',              color: 'blue'    },
    { label: 'Bill Cut',        value: '83',               color: 'blue'    },
    { label: 'Consumer Sale',   value: '₹ 4,700',          color: 'amber'   },
  ];

  const style = {
    green:   { row: 'bg-[#EAF6F0] border-[#C8E8D4]', val: 'text-[#1A8A4A]' },
    blue:    { row: 'bg-[#EBF2FF] border-[#C3D7FF]', val: 'text-[#2563EB]' },
    amber:   { row: 'bg-[#FEF3C7] border-[#FAD98A]', val: 'text-[#B45309]' },
    purple:  { row: 'bg-[#F5F0FF] border-[#D8C8FF]', val: 'text-[#7C3AED]' },
    indigo:  { row: 'bg-[#EEF2FF] border-[#C7D2FE]', val: 'text-[#4338CA]' },
    neutral: { row: 'bg-white border-[#E3DDD5]',     val: 'text-[#2A2520]' },
  };

  const categories = [
    { label: 'Store details', bg: 'bg-[#EAF6F0]', text: 'text-[#1A8A4A]' },
    { label: 'Products & MRPs', bg: 'bg-[#F5F0FF]', text: 'text-[#7C3AED]' },
    { label: 'Volume metrics', bg: 'bg-[#EBF2FF]', text: 'text-[#2563EB]' },
    { label: 'Revenue', bg: 'bg-[#FEF3C7]', text: 'text-[#B45309]' },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-5">
          Data extraction
        </span>
        <h2 className={HEADING}>Every field captured — products, MRPs, quantities, store details.</h2>
        <p className={SUBTEXT}>
          Querygen reads the raw WhatsApp message and pulls out every piece of structured data automatically. No template required from your field staff — it understands the content as written.
        </p>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left: WA message */}
        <motion.div
          className="rounded-[26px] border border-[#D6CEC2] bg-white/90 px-5 py-4 shadow-[0_14px_30px_rgba(44,38,30,0.07)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55, ease: EASE }}
        >
          <p className="text-xs uppercase tracking-widest text-[#9A8E84] mb-2 flex items-center gap-1.5">
            <MessageSquare size={11} /> WhatsApp message · Reports – Client
          </p>
          <p className="text-xs font-bold text-[#1A8A4A] mb-2">Consumer Activation Report</p>
          <div className="space-y-1">
            {msgLines.map((f, i) => {
              const s = style[f.color];
              return (
                <motion.div
                  key={f.label + i}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-1 border ${s.row}`}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.04, duration: 0.3, ease: EASE }}
                >
                  <span className="text-xs text-[#7A7068]">{f.label}</span>
                  <span className={`text-xs font-semibold ${s.val}`}>{f.value}</span>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-[#9A8E84] text-right">Dhiraj Kumar · 10:02 AM ✓✓</p>
        </motion.div>

        {/* Right: Google Sheet row */}
        <motion.div
          className="rounded-[26px] border border-[#B9DEC9] bg-gradient-to-br from-[#F5FCF8] to-[#EAF7EF] px-5 py-4 shadow-[0_14px_30px_rgba(26,138,74,0.09)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55, ease: EASE }}
        >
          <p className="text-xs uppercase tracking-widest text-[#1A8A4A]/70 mb-2 flex items-center gap-1.5">
            <Table2 size={11} /> MT Report · Google Sheet · auto-updated
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {categories.map((c) => (
              <span key={c.label} className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}>
                {c.label}
              </span>
            ))}
          </div>

          <div className="rounded-xl overflow-hidden border border-[#C8E0D2] text-xs">
            <div className="grid grid-cols-5 bg-[#D9F0E5] text-[#2A5A3F] font-semibold uppercase tracking-wider">
              {['Outlet', 'City', 'Product', 'MRP', 'Qty'].map((col, ci) => (
                <div key={col} className={`px-1.5 py-1.5 ${ci < 4 ? 'border-r border-[#C8E0D2]' : ''}`}>{col}</div>
              ))}
            </div>
            {[
              ['Big Bazaar', 'Patna',   'Pantene 200ml', '₹199', '41'],
              ['DMart',      'Lucknow', 'H&S 340ml',     '₹249', '22'],
            ].map((row, ri) => (
              <div key={ri} className="grid grid-cols-5 border-t border-[#D4EBDF] bg-white/70 text-[#2A2520]">
                {row.map((cell, ci) => (
                  <div key={ci} className={`px-1.5 py-1.5 ${ci < 4 ? 'border-r border-[#D4EBDF]/60' : ''}`}>{cell}</div>
                ))}
              </div>
            ))}
            <motion.div
              className="grid grid-cols-5 border-t border-[#C8E0D2] bg-[#EAF6F0] text-[#1A8A4A] font-semibold"
              animate={reducedMotion ? { opacity: 1 } : { opacity: [0.15, 1, 0.15] }}
              transition={reducedMotion ? { duration: 0.01 } : { duration: 2.4, delay: 1.0, repeat: Infinity }}
            >
              {['Smart Bazaar', 'Gaya', 'Pantene Shampoo', '₹199', '34'].map((cell, ci) => (
                <div key={ci} className={`px-1.5 py-1.5 ${ci < 4 ? 'border-r border-[#C8E0D2]/60' : ''}`}>{cell}</div>
              ))}
            </motion.div>
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#1A8A4A]">
            <CheckCircle2 size={11} />
            <span>Row added · 10:02 AM · from Dhiraj Kumar's message</span>
          </div>

          <p className="mt-2 text-xs text-[#6A6058] leading-relaxed">
            Every product line in the message becomes its own row — with name, MRP, and quantity captured separately. Zone, state, and city tabs are populated automatically.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Slide 4: Edge cases ───────────────────────────────────────────────────────
function EdgeCasesSlide({ reducedMotion }) {
  const cases = [
    {
      icon: <Sparkles size={15} />,
      color: '#7C3AED',
      bg: '#F5F0FF',
      title: 'Typos in product names',
      problem: '"Pantene Shmapoo 200ml"',
      solution: 'Matched to "Pantene Shampoo 200ml" using fuzzy recognition. The correct product name is stored — not the typo.',
    },
    {
      icon: <AlertTriangle size={15} />,
      color: '#B45309',
      bg: '#FEF3C7',
      title: 'Outlier quantities',
      problem: 'Qty sold: 9999 units',
      solution: 'Flagged as a likely typo (e.g. "999" instead of "9"). Stored with an anomaly tag so management can verify before acting on it.',
    },
    {
      icon: <Filter size={15} />,
      color: '#2563EB',
      bg: '#EBF2FF',
      title: 'Format changes',
      problem: 'Different separators, spacing, or abbreviations in the message',
      solution: 'Querygen understands content, not just format. It adapts automatically when field staff change how they write their reports.',
    },
    {
      icon: <Table2 size={15} />,
      color: '#1A8A4A',
      bg: '#E2F5EB',
      title: 'Structure changes',
      problem: 'Fields appear in a different order than usual',
      solution: 'Field extraction is context-aware, not position-based. Even if the order changes, the right data lands in the right column.',
    },
    {
      icon: <Copy size={15} />,
      color: '#4338CA',
      bg: '#EEF2FF',
      title: 'Duplicate messages',
      problem: 'Same report accidentally sent twice to the group',
      solution: 'Duplicate detection prevents the same data from being entered twice. Only the first valid instance is recorded.',
    },
    {
      icon: <Timer size={15} />,
      color: '#0E7490',
      bg: '#ECFEFF',
      title: 'Delayed messages',
      problem: 'Message sent hours late due to poor connectivity',
      solution: 'The report is still captured and stored with the correct activity timestamp — not the time it was received.',
    },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#7A6F5E] bg-[#EDE8E1] px-3.5 py-1.5 rounded-full mb-5">
          Smart handling
        </span>
        <h2 className={HEADING}>Built for the real world — not ideal conditions.</h2>
        <p className={SUBTEXT}>
          Field reports are never perfect. Typos happen, connectivity drops, formats drift, and messages get sent twice. Querygen handles all of these automatically so your data stays clean without any manual correction.
        </p>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            className="rounded-2xl border border-[#E3DDD5] bg-white shadow-[0_2px_10px_rgba(44,38,30,0.06)] px-4 py-4 flex flex-col gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: EASE }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: c.bg }}
              >
                <span style={{ color: c.color }}>{c.icon}</span>
              </div>
              <p className="text-xs font-bold text-[#1E1E1E]">{c.title}</p>
            </div>
            <div className="rounded-lg bg-[#FFF5F5] border border-[#EDD9D9] px-3 py-1.5">
              <p className="text-xs text-[#C53030] font-mono">{c.problem}</p>
            </div>
            <p className="text-xs text-[#6A6058] leading-relaxed">{c.solution}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ── Slide 5: Analytics for management ────────────────────────────────────────
function AnalyticsSlide({ reducedMotion }) {
  const insights = [
    {
      icon: <BarChart3 size={14} />,
      color: '#2563EB',
      bg: '#EBF2FF',
      title: 'City-wise performance',
      body: 'Compare footfall, trials, and sales across all 20+ cities in real time. Spot which cities are leading and which need attention — without waiting for the weekly report.',
    },
    {
      icon: <TrendingUp size={14} />,
      color: '#1A8A4A',
      bg: '#E2F5EB',
      title: 'Product-level trends',
      body: 'Track how individual products are selling across outlets. Identify top performers, slow movers, and MRP compliance at a granular level.',
    },
    {
      icon: <AlertTriangle size={14} />,
      color: '#B45309',
      bg: '#FEF3C7',
      title: 'Anomaly alerts',
      body: 'When an outlier value or data inconsistency is detected in any incoming report, it is flagged immediately — before it reaches management dashboards.',
    },
    {
      icon: <Table2 size={14} />,
      color: '#1D6F42',
      bg: '#E2F5EB',
      title: 'MT, SAMT & GT reports',
      body: 'All three trade channel reports update in real time as messages come in from the field. The same structure your team knows — now always current.',
    },
    {
      icon: <Clock size={14} />,
      color: '#0E7490',
      bg: '#ECFEFF',
      title: 'Historical comparisons',
      body: 'Compare this week vs. last week, or this month vs. last month. Trend lines build automatically as data accumulates — no manual aggregation needed.',
    },
    {
      icon: <Zap size={14} />,
      color: '#7C3AED',
      bg: '#F5F0FF',
      title: 'Custom reports on demand',
      body: 'Need a specific view — by zone, by TA, by product category? The app is built to your reporting needs and can be extended as requirements evolve.',
    },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#2563EB] bg-[#EBF2FF] px-3.5 py-1.5 rounded-full mb-5">
          For management
        </span>
        <h2 className={HEADING}>A live analytics platform — not a weekly email.</h2>
        <p className={SUBTEXT}>
          A private app built exclusively for your team delivers real-time visibility into field performance. It is linked directly to the live Google Sheet and accessible from any device at any time. Management never has to wait for data again.
        </p>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {insights.map((item, i) => (
          <motion.div
            key={item.title}
            className="rounded-2xl border border-[#D9D3CC] bg-white shadow-[0_2px_10px_rgba(44,38,30,0.06)] px-4 py-4 flex flex-col gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: EASE }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: item.bg }}
              >
                <span style={{ color: item.color }}>{item.icon}</span>
              </div>
              <p className="text-xs font-bold text-[#1E1E1E]">{item.title}</p>
            </div>
            <p className="text-xs text-[#6A6058] leading-relaxed">{item.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-4 rounded-2xl border border-[#2563EB]/20 bg-gradient-to-r from-[#EBF2FF] to-[#F5F8FF] px-5 py-3 flex items-center gap-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.4, ease: EASE }}
      >
        <div className="shrink-0 text-center">
          <p className="text-xl font-black text-[#2563EB]">24 × 7</p>
          <p className="text-xs text-[#2563EB]/70 font-semibold uppercase tracking-wide">Always live</p>
        </div>
        <div className="w-px h-8 bg-[#2563EB]/20 shrink-0" />
        <p className="text-xs text-[#3A4A6A] leading-relaxed">
          The app is private and accessible only to authorised team members. Data flows directly from your WhatsApp group into the app — no exports, no manual uploads, no stale snapshots.
        </p>
      </motion.div>
    </section>
  );
}

// ── Slide 6: Value & Trust ────────────────────────────────────────────────────
function ValueAndTrustSlide({ reducedMotion }) {
  const before = [
    '1 admin spending their entire day on manual data entry',
    'Data arriving 5–7 days after the field activity',
    'No way to catch errors before they reach management',
    'No product-level or city-level visibility in real time',
    'Weekly email as the only reporting mechanism',
  ];

  const after = [
    'Zero manual entry — every report captured automatically',
    'Data available the moment it is sent from the field',
    'Anomaly detection flags errors before they reach dashboards',
    'Product, city, zone, and TA-level breakdowns at any time',
    'Live analytics app accessible 24×7 from any device',
  ];

  const outcomes = [
    { icon: <Zap size={14} />,         color: '#1A8A4A', label: 'Admin time saved',       val: '100%' },
    { icon: <Clock size={14} />,        color: '#2563EB', label: 'Data lag eliminated',    val: '5–7 days → 0' },
    { icon: <TrendingUp size={14} />,   color: '#7C3AED', label: 'Decisions on live data', val: 'Always' },
    { icon: <AlertTriangle size={14} />, color: '#B45309', label: 'Data quality checks',   val: 'Automatic' },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-5">
          The business case
        </span>
        <h2 className={HEADING}>Turning your field data into a strategic asset.</h2>
        <p className={SUBTEXT}>
          The data your field team sends every day is valuable. Today it is trapped in chat messages and processed days later. Querygen makes it available immediately — structured, clean, and ready for decisions.
        </p>
      </motion.div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Before */}
        <motion.div
          className="rounded-[22px] border border-[#EDD9D9] bg-[#FFF5F5] px-5 py-4"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: EASE }}
        >
          <p className="text-xs font-bold text-[#C53030] uppercase tracking-wider mb-3">Before Querygen</p>
          <ul className="space-y-2">
            {before.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#6A5050]">
                <span className="mt-0.5 text-[#C53030] shrink-0">✗</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* After */}
        <motion.div
          className="rounded-[22px] border border-[#B9DEC9] bg-[#F5FCF8] px-5 py-4"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.28, duration: 0.5, ease: EASE }}
        >
          <p className="text-xs font-bold text-[#1A8A4A] uppercase tracking-wider mb-3">After Querygen</p>
          <ul className="space-y-2">
            {after.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#2A4A38]">
                <CheckCircle2 size={12} className="mt-0.5 text-[#1A8A4A] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Outcomes row */}
      <motion.div
        className="mt-4 flex flex-wrap gap-2.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        {outcomes.map((o) => (
          <div
            key={o.label}
            className="rounded-xl border border-[#D9D3CC] bg-white px-4 py-2 flex items-center gap-2"
          >
            <span style={{ color: o.color }}>{o.icon}</span>
            <span className="text-xs font-bold text-[#1A1A1A]">{o.val}</span>
            <span className="text-xs text-[#7A7068]">{o.label}</span>
          </div>
        ))}
      </motion.div>

      {/* NDA */}
      <motion.div
        className="mt-4 rounded-2xl border border-[#1A8A4A]/25 bg-gradient-to-r from-[#E2F5EB] to-[#F5FCF8] px-5 py-3 flex items-center gap-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.4, ease: EASE }}
      >
        <ShieldCheck size={28} className="text-[#1A8A4A] shrink-0" />
        <div>
          <p className="text-sm font-bold text-[#1A8A4A]">NDA signed with client</p>
          <p className="text-xs text-[#4A7060] leading-relaxed mt-0.5">
            Querygen signs a Non-Disclosure Agreement before any integration begins. Your field data, your outlet information, and your sales figures are never shared with any third party — ever.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

// ── Main deck ────────────────────────────────────────────────────────────────
const SLIDES = [
  { id: 'overview',   title: 'Overview',                         Component: OverviewSlide       },
  { id: 'today',      title: 'Today\'s process',                 Component: TodayFlowSlide      },
  { id: 'how',        title: 'How Querygen works',               Component: QuerygenFlowSlide   },
  { id: 'extraction', title: 'Data extraction',                  Component: ExtractionSlide     },
  { id: 'edge-cases', title: 'Smart handling',                   Component: EdgeCasesSlide      },
  { id: 'analytics',  title: 'Analytics for management',         Component: AnalyticsSlide      },
  { id: 'value',      title: 'Business case & commitment',       Component: ValueAndTrustSlide  },
];

export default function CFPLDeck() {
  const [index, setIndex]       = useState(0);
  const [showIndex, setShowIndex] = useState(false);
  const reducedMotion            = useReducedMotion();
  const isFirst = index === 0;
  const isLast  = index === SLIDES.length - 1;
  const { Component } = SLIDES[index];

  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowRight', 'PageDown'].includes(e.key)) setIndex((p) => Math.min(p + 1, SLIDES.length - 1));
      if (['ArrowLeft',  'PageUp'  ].includes(e.key)) setIndex((p) => Math.max(p - 1, 0));
      if (e.key === 'Escape')          setShowIndex(false);
      if (e.key.toLowerCase() === 'i') setShowIndex((p) => !p);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // OG meta tags — only for this page
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'WhatsApp to Excel Reports | Querygen';

    const tags = [
      { property: 'og:type',         content: 'website' },
      { property: 'og:url',          content: 'https://querygen-explainer.vercel.app/cfpl-deck' },
      { property: 'og:title',        content: 'WhatsApp to Excel Reports | Querygen' },
      { property: 'og:description',  content: 'Your field team reports on WhatsApp. Querygen turns every message into a live Excel report — automatically.' },
      { property: 'og:image',        content: 'https://querygen-explainer.vercel.app/og-cfpl.png' },
      { property: 'og:image:width',  content: '1512' },
      { property: 'og:image:height', content: '982' },
      { name: 'twitter:card',        content: 'summary_large_image' },
      { name: 'twitter:title',       content: 'WhatsApp to Excel Reports | Querygen' },
      { name: 'twitter:description', content: 'Your field team reports on WhatsApp. Querygen turns every message into a live Excel report — automatically.' },
      { name: 'twitter:image',       content: 'https://querygen-explainer.vercel.app/og-cfpl.png' },
    ];

    const els = tags.map((t) => {
      const el = document.createElement('meta');
      if (t.property) el.setAttribute('property', t.property);
      if (t.name)     el.setAttribute('name', t.name);
      el.setAttribute('content', t.content);
      document.head.appendChild(el);
      return el;
    });

    return () => {
      document.title = prevTitle;
      els.forEach((el) => document.head.removeChild(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#1E1E1E]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amaranth:wght@700&display=swap');

        /* ── Print / Save-as-PDF styles ── */
        @media print {
          @page { size: A4 landscape; margin: 10mm 12mm; }

          /* Hide the interactive deck */
          .deck-interactive { display: none !important; }

          /* Show all-slides print view */
          .deck-print { display: block !important; }

          /* Each slide is its own page */
          .print-slide {
            page-break-after: always;
            break-after: page;
            width: 100%;
            min-height: 185mm;
            max-height: 185mm;
            overflow: hidden;
            background: #F7F5F2;
            box-sizing: border-box;
            padding: 8mm 10mm;
          }
          .print-slide:last-child {
            page-break-after: avoid;
            break-after: avoid;
          }

          /* Force colours to print */
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }

          /* Kill animations */
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }

          /* Slide number tag in top-right of each print slide */
          .print-slide-num {
            display: block !important;
          }
        }

        /* On screen: hide the print view */
        .deck-print { display: none; }
        .print-slide-num { display: none; }
      `}</style>

      {/* ── Interactive deck (hidden when printing) ── */}
      <div className="deck-interactive">
        {/* Logo */}
        <div className="pointer-events-none fixed top-5 left-6 sm:top-7 sm:left-10 z-30 flex items-center gap-2.5">
          <span className="text-[26px] font-bold leading-none text-[#1A8A4A]" style={{ fontFamily: "'Amaranth', sans-serif" }}>
            Q
          </span>
          <div>
            <p className="text-sm font-medium text-[#26221d] leading-none">querygen.ai</p>
            <p className="text-xs text-[#9A8E84] mt-0.5 leading-none">WhatsApp → Excel, automatically</p>
          </div>
        </div>

        {/* Top-right buttons */}
        <div className="fixed top-5 right-5 sm:top-7 sm:right-7 z-30 flex gap-2">
          <button
            onClick={() => window.print()}
            className="text-sm px-3 py-1.5 rounded-lg border border-[#D7D0C8] bg-white/80 text-[#2C2C2C] hover:bg-[#F1EEE9] transition-colors"
          >
            Save as PDF
          </button>
          <button
            onClick={() => setShowIndex(true)}
            className="text-sm px-3 py-1.5 rounded-lg border border-[#D7D0C8] bg-white/80 text-[#2C2C2C] hover:bg-[#F1EEE9] transition-colors"
          >
            Slides
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-16 min-h-screen flex flex-col">
          <main className="flex-1 flex items-center">
            <motion.div
              key={index}
              className="w-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Component reducedMotion={reducedMotion} />
            </motion.div>
          </main>

          <footer className="pt-6 flex items-center justify-between">
            <span className="text-xs text-[#9A8E84]">{index + 1} / {SLIDES.length}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setIndex((p) => Math.max(p - 1, 0))}
                disabled={isFirst}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#D7D0C8] text-[#2C2C2C] hover:bg-[#F1EEE9] disabled:opacity-35 transition-colors text-sm"
              >
                <ArrowLeft size={15} /> Previous
              </button>
              <button
                onClick={() => setIndex((p) => Math.min(p + 1, SLIDES.length - 1))}
                disabled={isLast}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1F1F1F] text-white hover:bg-black disabled:opacity-35 transition-colors text-sm"
              >
                Next <ArrowRight size={15} />
              </button>
            </div>
          </footer>
        </div>

        {/* Slide index drawer */}
        {showIndex && (
          <div
            className="fixed inset-0 z-40 bg-black/20 flex justify-end"
            onClick={() => setShowIndex(false)}
          >
            <div
              className="w-64 bg-[#F7F5F2] border-l border-[#D7D0C8] h-full overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#F7F5F2] border-b border-[#DDD6CE] px-4 py-3 flex items-center justify-between">
                <h3 className="text-base font-semibold">Slides</h3>
                <button
                  onClick={() => setShowIndex(false)}
                  className="text-sm px-2 py-1 rounded border border-[#D7D0C8] hover:bg-[#F1EEE9]"
                >
                  ✕
                </button>
              </div>
              <div className="p-3 space-y-2">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => { setIndex(i); setShowIndex(false); }}
                    className={`w-full text-left px-3 py-3 rounded-xl border transition-colors ${
                      i === index
                        ? 'bg-white border-[#1F1F1F]'
                        : 'bg-[#F7F5F2] border-[#DDD6CE] hover:bg-white'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-wide text-[#888]">Slide {i + 1}</p>
                    <p className="text-sm font-medium mt-0.5">{s.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Print-all view (hidden on screen, one slide per page when printing) ── */}
      <div className="deck-print">
        {SLIDES.map((s, i) => (
          <div key={s.id} className="print-slide">
            {/* Slide number + title header */}
            <div className="print-slide-num flex items-center justify-between mb-3 pb-2 border-b border-[#D9D3CC]">
              <div className="flex items-center gap-2">
                <span className="text-[26px] font-bold leading-none text-[#1A8A4A]" style={{ fontFamily: "'Amaranth', sans-serif" }}>Q</span>
                <span className="text-xs font-medium text-[#9A8E84]">querygen.ai</span>
              </div>
              <span className="text-xs text-[#9A8E84]">{i + 1} / {SLIDES.length} · {s.title}</span>
            </div>
            <s.Component reducedMotion={true} />
          </div>
        ))}
      </div>
    </div>
  );
}
