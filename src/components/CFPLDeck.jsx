import { useEffect, useRef, useState } from 'react';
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
const SUBTEXT = 'deck-sub mt-3 text-base sm:text-lg leading-relaxed text-[#4A4540]';
const EASE = [0.22, 1, 0.36, 1];

// ── Shared step card + connector (used by the two "How it works" slides) ──────
function StepCard({ step, delay }) {
  return (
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
          {step.isDecision ? 'Check' : `Step ${step.num}`}
        </span>
        <span className="text-xs text-[#9A8E84]">· {step.label}</span>
        {step.isDecision && (
          <span className="ml-auto text-xs font-semibold bg-[#FEF3C7] text-[#B45309] px-2 py-0.5 rounded-full">
            Not a report → ignored
          </span>
        )}
      </div>
      <p className="text-sm font-bold text-[#1E1E1E] mb-1">{step.title}</p>
      <p className="text-xs text-[#6A6058] leading-relaxed">{step.body}</p>
    </motion.div>
  );
}

function VertConn({ delay, label }) {
  return (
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
}

// ── Slide 0: Overview — Hook for SVP audience ───────────────────────────────
function OverviewSlide() {
  const chain = [
    {
      step: '01',
      icon: <MessageSquare size={18} className="text-white" />,
      bg: '#075E54',
      label: 'Field team on WhatsApp',
      body: 'Your promoters send their daily reports to your WhatsApp group, exactly like today. No new app to learn.',
    },
    {
      step: '02',
      icon: <Sparkles size={18} className="text-white" />,
      bg: '#1A8A4A',
      label: 'Querygen reads & saves',
      body: 'Querygen reads every message as it arrives, pulls out the numbers, and saves them to a live sheet — 24×7.',
    },
    {
      step: '03',
      icon: <BarChart3 size={18} className="text-white" />,
      bg: '#2563EB',
      label: 'Live view for management',
      body: 'A private app turns that live data into dashboards your management can open anytime, from any device.',
    },
  ];

  const outcomes = [
    { icon: <Zap size={13} className="text-[#1A8A4A] shrink-0" />,      val: 'Zero',      label: 'manual typing' },
    { icon: <Clock size={13} className="text-[#1A8A4A] shrink-0" />,    val: 'Real-time', label: 'data, not week-old reports' },
    { icon: <BarChart3 size={13} className="text-[#1A8A4A] shrink-0" />, val: '24 × 7',   label: 'visibility into the field' },
    { icon: <Lock size={13} className="text-[#1A8A4A] shrink-0" />,     val: 'NDA',       label: 'signed — your data stays yours' },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-5">
          For Client leadership
        </span>
        <h2 className={HEADING}>Your field data, automated and ready to read.</h2>
        <p className={SUBTEXT}>
          Your promoters already send daily reports on WhatsApp. Querygen turns those messages into live, organised data and gives your management ready-to-read dashboards — with nothing changing for your field team.
        </p>
      </motion.div>

      <div className="prow mt-7 flex flex-col sm:flex-row gap-4">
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
      title: 'A promoter sends a report',
      body: 'A promoter finishes an activation and sends a report to the WhatsApp group — from any of 20+ cities.',
    },
    {
      emoji: '💬',
      title: 'It sits in a busy chat',
      body: 'Reports pile up among greetings, photos, and chit-chat. Nothing is sorted, nothing is structured.',
    },
    {
      emoji: '🧑‍💻',
      title: 'One admin types it all',
      body: 'A single person reads every message and types each number into Excel by hand — all day, every day.',
    },
    {
      emoji: '📊',
      title: 'Reports built by hand',
      body: 'Three files (MT, SAMT, GT) are assembled manually. One typo or skipped row corrupts the data.',
    },
    {
      emoji: '📧',
      title: 'Emailed once a week',
      body: 'Management sees the numbers 5–7 days later — too late to fix a weak store or back a strong city.',
    },
  ];

  const stats = [
    { val: '20+',     label: 'cities sending reports every day' },
    { val: '1',       label: 'admin typing all day, by hand' },
    { val: '5–7 days', label: 'before leadership sees the data' },
    { val: 'Hours',   label: 'of avoidable work lost each week' },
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
        <h2 className={HEADING}>A 20-city operation, run by hand.</h2>
        <p className={SUBTEXT}>
          Every day your field team sends hundreds of reports on WhatsApp. Today, one admin reads each one and types it into Excel by hand. By the time management sees the numbers, the chance to act has already passed.
        </p>
      </motion.div>

      <div className="mt-7 relative rounded-[28px] border border-[#D9D3CC] bg-gradient-to-br from-[#FDFCFA] via-[#F8F4EF] to-[#EEE8DF] p-6">
        <div className="pointer-events-none absolute -top-8 -left-4 w-48 h-48 rounded-full bg-[#E8B84B]/10 blur-3xl" />
        <div className="prow flex flex-col sm:flex-row items-stretch sm:items-start gap-2 sm:gap-0">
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

// ── Slide 2: How Querygen works — Part 1 (Capture) ───────────────────────────
function QuerygenCaptureSlide() {
  const steps = [
    {
      num: 1,
      color: '#075E54',
      bg: '#E2F5EB',
      icon: <MessageSquare size={13} />,
      label: 'One-time setup',
      title: 'WhatsApp connected once',
      body: 'We link your existing WhatsApp number to Querygen one time. Your field team notices no change at all.',
    },
    {
      num: 2,
      color: '#1A6A3A',
      bg: '#E6F4EC',
      icon: <MessageSquare size={13} />,
      label: 'It begins',
      title: 'A report arrives',
      body: 'A promoter sends their report from the outlet. Querygen picks it up the moment it lands in the group.',
    },
    {
      num: '?',
      color: '#B45309',
      bg: '#FEF9EC',
      icon: <Filter size={13} />,
      label: 'Smart sorting',
      title: 'Is it a report?',
      body: 'Querygen reads each message. Real reports move ahead; greetings, photos, and chit-chat are ignored — so your data stays clean.',
      isDecision: true,
    },
    {
      num: 3,
      color: '#1A8A4A',
      bg: '#E2F5EB',
      icon: <Sparkles size={13} />,
      label: 'Reading',
      title: 'Every number pulled out',
      body: 'Querygen reads the report and lifts out each detail: outlet, city, products, prices, quantities, footfall, and sales.',
    },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-4">
          How it works · Part 1 of 2
        </span>
        <h2 className={HEADING}>From a WhatsApp message to clean data.</h2>
        <p className={SUBTEXT}>
          Once connected, Querygen runs on its own. Your field team keeps sending reports exactly as they do today — Querygen reads each one, sorts out the noise, and captures every number.
        </p>
      </motion.div>

      <div className="mt-6 max-w-3xl">
        {steps.map((step, i) => (
          <div key={step.num}>
            <StepCard step={step} delay={0.1 + i * 0.12} />
            {i < steps.length - 1 && (
              <VertConn
                delay={0.18 + i * 0.12}
                label={step.isDecision ? "Yes — it's a report" : undefined}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Slide 3: How Querygen works — Part 2 (Deliver) ───────────────────────────
function QuerygenDeliverSlide() {
  const steps = [
    {
      num: 4,
      color: '#1D6F42',
      bg: '#E2F5EB',
      icon: <Database size={13} />,
      label: 'Saving',
      title: 'Saved to your Google Sheet',
      body: 'Each report becomes a clean, ready row in the right file — MT, SAMT, or GT. No typing, no formatting.',
    },
    {
      num: 5,
      color: '#B45309',
      bg: '#FEF3C7',
      icon: <AlertTriangle size={13} />,
      label: 'Quality check',
      title: 'Errors flagged automatically',
      body: 'Odd numbers — like an unusually high quantity — are flagged for a quick second look before they reach you.',
    },
    {
      num: 6,
      color: '#2563EB',
      bg: '#EBF2FF',
      icon: <BarChart3 size={13} />,
      label: 'Delivering',
      title: 'Live dashboards for management',
      body: 'A private app, linked to the live sheet, shows city and product performance — open it anytime, from any device.',
    },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-4">
          How it works · Part 2 of 2
        </span>
        <h2 className={HEADING}>Then it's saved, checked, and ready to view.</h2>
        <p className={SUBTEXT}>
          From here, everything is automatic. The data lands in your sheet, gets a quick quality check, and shows up live in your management app — no one has to lift a finger.
        </p>
      </motion.div>

      <div className="mt-6 max-w-3xl">
        {steps.map((step, i) => (
          <div key={step.num}>
            <StepCard step={step} delay={0.1 + i * 0.12} />
            {i < steps.length - 1 && <VertConn delay={0.18 + i * 0.12} />}
          </div>
        ))}

        <motion.div
          className="mt-4 rounded-2xl border border-[#1A8A4A]/20 bg-gradient-to-br from-[#E2F5EB] to-[#F5FCF8] px-4 py-3 flex items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4, ease: EASE }}
        >
          <Clock size={28} className="text-[#1A8A4A] shrink-0" />
          <div>
            <p className="text-sm font-black text-[#1A8A4A]">24 × 7 — always on</p>
            <p className="text-xs text-[#4A7060] leading-relaxed mt-0.5">
              Every report captured across every city, ready the moment management needs it — no more waiting for the weekly email.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Slide 4: Data extraction ──────────────────────────────────────────────────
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
    { label: 'Products & prices', bg: 'bg-[#F5F0FF]', text: 'text-[#7C3AED]' },
    { label: 'Volume', bg: 'bg-[#EBF2FF]', text: 'text-[#2563EB]' },
    { label: 'Sales', bg: 'bg-[#FEF3C7]', text: 'text-[#B45309]' },
  ];

  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-[#1A8A4A] bg-[#E2F5EB] px-3.5 py-1.5 rounded-full mb-5">
          What gets captured
        </span>
        <h2 className={HEADING}>Every detail captured — products, prices, quantities, store.</h2>
        <p className={SUBTEXT}>
          Querygen reads the raw WhatsApp message and pulls out every detail on its own. Your field team doesn't need a special format — Querygen understands the message as written.
        </p>
      </motion.div>

      <div className="pcols-2 mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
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
            Each product in the message becomes its own row, with name, price, and quantity kept separate. City and zone views fill in automatically.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Slide 5: Edge cases ───────────────────────────────────────────────────────
function EdgeCasesSlide() {
  const cases = [
    {
      icon: <Sparkles size={15} />,
      color: '#7C3AED',
      bg: '#F5F0FF',
      title: 'Typos in product names',
      problem: '"Pantene Shmapoo 200ml"',
      solution: 'Querygen recognises the product and saves the correct name — not the typo.',
    },
    {
      icon: <AlertTriangle size={15} />,
      color: '#B45309',
      bg: '#FEF3C7',
      title: 'Odd quantities',
      problem: 'Qty sold: 9999 units',
      solution: 'Flagged as a likely typo and marked for a quick check before anyone acts on it.',
    },
    {
      icon: <Filter size={15} />,
      color: '#2563EB',
      bg: '#EBF2FF',
      title: 'Format changes',
      problem: 'Different spacing, symbols, or short forms',
      solution: 'Querygen reads the meaning, not a fixed layout — so it keeps working when staff change how they write.',
    },
    {
      icon: <Table2 size={15} />,
      color: '#1A8A4A',
      bg: '#E2F5EB',
      title: 'Order changes',
      problem: 'Fields written in a different order',
      solution: 'Each detail still lands in the right place, even when the order changes.',
    },
    {
      icon: <Copy size={15} />,
      color: '#4338CA',
      bg: '#EEF2FF',
      title: 'Duplicate messages',
      problem: 'Same report sent twice by mistake',
      solution: 'Querygen spots the repeat and saves it only once.',
    },
    {
      icon: <Timer size={15} />,
      color: '#0E7490',
      bg: '#ECFEFF',
      title: 'Late messages',
      problem: 'Sent hours late due to poor signal',
      solution: 'Still captured, and dated to when the activity happened — not when it arrived.',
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
          Built for real life
        </span>
        <h2 className={HEADING}>Built for the real world — not perfect conditions.</h2>
        <p className={SUBTEXT}>
          Field reports are never tidy. Typos happen, signal drops, formats change, and messages get sent twice. Querygen handles all of it — so your data stays clean with no manual fixing.
        </p>
      </motion.div>

      <div className="pcols-3 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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

// ── Slide 6: Analytics for management ────────────────────────────────────────
function AnalyticsSlide() {
  const insights = [
    {
      icon: <BarChart3 size={14} />,
      color: '#2563EB',
      bg: '#EBF2FF',
      title: 'City performance',
      body: 'Compare footfall, trials, and sales across all 20+ cities, live. See which cities lead and which need attention.',
    },
    {
      icon: <TrendingUp size={14} />,
      color: '#1A8A4A',
      bg: '#E2F5EB',
      title: 'Product trends',
      body: 'See how each product is selling across outlets — top performers, slow movers, and pricing at a glance.',
    },
    {
      icon: <AlertTriangle size={14} />,
      color: '#B45309',
      bg: '#FEF3C7',
      title: 'Error alerts',
      body: 'Unusual or inconsistent numbers are flagged the moment they come in — before they reach your dashboard.',
    },
    {
      icon: <Table2 size={14} />,
      color: '#1D6F42',
      bg: '#E2F5EB',
      title: 'MT, SAMT & GT reports',
      body: 'All three reports stay current as messages arrive. The same format your team knows — always up to date.',
    },
    {
      icon: <Clock size={14} />,
      color: '#0E7490',
      bg: '#ECFEFF',
      title: 'Week-on-week trends',
      body: 'Compare this week to last, or this month to last. Trends build on their own as the data comes in.',
    },
    {
      icon: <Zap size={14} />,
      color: '#7C3AED',
      bg: '#F5F0FF',
      title: 'Reports on demand',
      body: 'Need a specific view — by zone, TA, or product? The app is built to your needs and grows with them.',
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
        <h2 className={HEADING}>A live dashboard — not a weekly email.</h2>
        <p className={SUBTEXT}>
          A private app built just for your team gives real-time visibility into field performance. It's linked to the live sheet and opens on any device. Management never has to wait for data again.
        </p>
      </motion.div>

      <div className="pcols-3 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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

      <div className="pcols-2 mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Private & live */}
        <motion.div
          className="rounded-2xl border border-[#2563EB]/20 bg-gradient-to-r from-[#EBF2FF] to-[#F5F8FF] px-5 py-3 flex items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4, ease: EASE }}
        >
          <Lock size={26} className="text-[#2563EB] shrink-0" />
          <div>
            <p className="text-sm font-bold text-[#2563EB]">Private &amp; always live</p>
            <p className="text-xs text-[#3A4A6A] leading-relaxed mt-0.5">
              The app opens only to people you authorise. Data flows straight from WhatsApp into the app — no exports, no uploads, no stale copies.
            </p>
          </div>
        </motion.div>

        {/* NDA */}
        <motion.div
          className="rounded-2xl border border-[#1A8A4A]/25 bg-gradient-to-r from-[#E2F5EB] to-[#F5FCF8] px-5 py-3 flex items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4, ease: EASE }}
        >
          <ShieldCheck size={26} className="text-[#1A8A4A] shrink-0" />
          <div>
            <p className="text-sm font-bold text-[#1A8A4A]">NDA signed</p>
            <p className="text-xs text-[#4A7060] leading-relaxed mt-0.5">
              We sign a Non-Disclosure Agreement before we begin. Your data, outlets, and sales figures are never shared with anyone else.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Slide 7: Value & Trust ────────────────────────────────────────────────────
function ValueAndTrustSlide() {
  const before = [
    'One admin typing all day, by hand',
    'Data arriving 5–7 days after the activity',
    'No way to catch errors before management sees them',
    'No product or city view in real time',
    'A weekly email as the only report',
  ];

  const after = [
    'Zero manual typing — every report captured on its own',
    'Data ready the moment it is sent from the field',
    'Odd numbers flagged before they reach your dashboard',
    'Product, city, zone, and TA views at any time',
    'A live app, open 24×7 from any device',
  ];

  const ndaPoints = [
    'Your field reports, outlet lists, and sales figures are never shared with any other company or client.',
    'Your data is used only to run your reports and dashboards — nothing else.',
    'The agreement is in writing and signed by Querygen before we connect to your WhatsApp.',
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
        <h2 className={HEADING}>Turning your field data into a real asset.</h2>
        <p className={SUBTEXT}>
          The data your team sends every day is valuable. Today it sits in chat messages and reaches you days later. Querygen makes it available right away — clean, organised, and ready for decisions.
        </p>
      </motion.div>

      <div className="pcols-2 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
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

      {/* NDA — explained in plain terms */}
      <motion.div
        className="mt-4 rounded-[22px] border border-[#1A8A4A]/25 bg-gradient-to-br from-[#E2F5EB] to-[#F5FCF8] px-5 py-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4, ease: EASE }}
      >
        <div className="flex items-start gap-3">
          <ShieldCheck size={30} className="text-[#1A8A4A] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-bold text-[#1A8A4A]">Your data stays yours — protected by an NDA</p>
            <p className="text-xs text-[#4A7060] leading-relaxed mt-1">
              Before any work begins, we sign a Non-Disclosure Agreement — a written, legal promise to keep your information private. In plain terms:
            </p>
            <ul className="pcols-3 mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {ndaPoints.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-1.5 text-xs text-[#2A4A38] bg-white/70 border border-[#B9DEC9] rounded-xl px-3 py-2"
                >
                  <CheckCircle2 size={12} className="mt-0.5 text-[#1A8A4A] shrink-0" />
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ── Main deck ────────────────────────────────────────────────────────────────
const SLIDES = [
  { id: 'overview',   title: 'Overview',                  Component: OverviewSlide         },
  { id: 'today',      title: "Today's process",           Component: TodayFlowSlide        },
  { id: 'how-1',      title: 'How it works · Capture',     Component: QuerygenCaptureSlide  },
  { id: 'how-2',      title: 'How it works · Deliver',     Component: QuerygenDeliverSlide  },
  { id: 'extraction', title: 'What gets captured',         Component: ExtractionSlide       },
  { id: 'edge-cases', title: 'Built for real life',        Component: EdgeCasesSlide        },
  { id: 'analytics',  title: 'Analytics & security',       Component: AnalyticsSlide        },
  { id: 'value',      title: 'Business case & NDA',        Component: ValueAndTrustSlide    },
];

export default function CFPLDeck() {
  const [index, setIndex]       = useState(0);
  const [showIndex, setShowIndex] = useState(false);
  const [pdfBusy, setPdfBusy]   = useState(false);
  const reducedMotion            = useReducedMotion();
  const printRef                 = useRef(null);
  const isFirst = index === 0;
  const isLast  = index === SLIDES.length - 1;
  const { Component } = SLIDES[index];

  // One-click PDF: reveal all slides behind a loading overlay (so the user
  // doesn't see them), capture each to canvas, assemble into a multi-page
  // A4-landscape PDF, and download it.
  const handleDownloadPdf = async () => {
    if (pdfBusy) return;
    setPdfBusy(true);          // shows the loading overlay immediately
    const root = printRef.current;
    if (!root) { setPdfBusy(false); return; }
    try {
      const [{ default: html2canvas }, jspdfMod] = await Promise.all([
        import('html2canvas-pro'),
        import('jspdf'),
      ]);
      // Handle different export shapes across jsPDF versions
      const JsPDF = jspdfMod.jsPDF ?? jspdfMod.default?.jsPDF ?? jspdfMod.default;
      if (typeof JsPDF !== 'function') throw new Error('jsPDF constructor not found in module');

      root.classList.add('pdf-capturing');
      // Two rAF frames so the browser applies the class and lays out slides
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (document.fonts?.ready) await document.fonts.ready;

      const slides = Array.from(root.querySelectorAll('.print-slide'));
      if (!slides.length) throw new Error('No slides found in print container');

      const pdf = new JsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < slides.length; i++) {
        const canvas = await html2canvas(slides[i], {
          scale: 2,
          backgroundColor: '#F7F5F2',
          useCORS: true,
          allowTaint: true,
          logging: false,
        });
        const imgH = (canvas.height / canvas.width) * pageW;
        const y = Math.max(0, (pageH - imgH) / 2);
        if (i > 0) pdf.addPage();
        pdf.setFillColor(247, 245, 242);
        pdf.rect(0, 0, pageW, pageH, 'F');
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, y, pageW, imgH);
      }
      pdf.save('querygen-whatsapp-to-excel.pdf');
    } catch (err) {
      console.error('PDF export failed:', err);
      // eslint-disable-next-line no-alert
      alert(`PDF export failed: ${err.message}\n\nYou can use Cmd+P / Ctrl+P and choose "Save as PDF" instead.`);
    } finally {
      root.classList.remove('pdf-capturing');
      setPdfBusy(false);
    }
  };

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

        /* The all-slides view is hidden on screen; it is shown when printing
           and revealed off-screen while building the downloadable PDF. */
        .deck-print { display: none; }

        /* ── Slide layout shared by Print and the one-click PDF download ──
           Each slide is pinned to exactly one page: the fixed height +
           overflow:hidden guarantees one slide per page (no spilling), while
           the compaction below ensures the content fits inside that height. */
        .deck-print .print-slide {
          page-break-after: always;
          break-after: page;
          break-inside: avoid;
          page-break-inside: avoid;
          height: 190mm;
          overflow: hidden;
          width: 100%;
          background: #F7F5F2;
          box-sizing: border-box;
          padding: 6mm 8mm;
        }
        .deck-print .print-slide:last-child { page-break-after: avoid; break-after: avoid; }

        /* Keep multi-column layouts side by side. Tailwind responsive
           breakpoints are unreliable in print / off-screen capture, so force
           the intended columns explicitly — this is what was collapsing slides
           into a tall single column and pushing content off the page. */
        .deck-print .pcols-2 { display: grid !important; grid-template-columns: 1fr 1fr !important; }
        .deck-print .pcols-3 { display: grid !important; grid-template-columns: 1fr 1fr 1fr !important; }
        .deck-print .prow { display: flex !important; flex-direction: row !important; }

        /* Typography + spacing tuned to fit one page at a readable size */
        .deck-print h2 { font-size: 24px !important; line-height: 1.15 !important; }
        .deck-print .deck-sub { font-size: 13px !important; line-height: 1.4 !important; margin-top: 6px !important; }
        .deck-print .text-sm { font-size: 13px !important; line-height: 1.3 !important; }
        .deck-print .text-base { font-size: 13px !important; }
        .deck-print .text-lg { font-size: 14px !important; }
        .deck-print .text-xs { font-size: 12px !important; line-height: 1.35 !important; }
        .deck-print .mt-7, .deck-print .mt-6 { margin-top: 16px !important; }
        .deck-print .mt-5, .deck-print .mt-4 { margin-top: 12px !important; }
        .deck-print .mt-3 { margin-top: 8px !important; }
        .deck-print .gap-5 { gap: 12px !important; }
        .deck-print .gap-4 { gap: 11px !important; }
        .deck-print .gap-3 { gap: 9px !important; }
        .deck-print .py-4 { padding-top: 11px !important; padding-bottom: 11px !important; }
        .deck-print .py-3 { padding-top: 9px !important; padding-bottom: 9px !important; }
        .deck-print .space-y-2 > * + * { margin-top: 6px !important; }
        .deck-print .mb-3 { margin-bottom: 7px !important; }

        /* Off-screen reveal used only while generating the downloadable PDF */
        .deck-print.pdf-capturing {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          width: 1123px;
          z-index: 10;
        }

        /* ── Print / Save-as-PDF ── */
        @media print {
          @page { size: A4 landscape; margin: 7mm 9mm; }
          .deck-interactive { display: none !important; }
          .deck-print { display: block !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          *, *::before, *::after { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* Loading overlay — sits above deck-print while slides are being captured */}
      {pdfBusy && (
        <div className="fixed inset-0 z-50 bg-[#F7F5F2]/95 flex flex-col items-center justify-center gap-3">
          <div className="w-6 h-6 rounded-full border-2 border-[#1A8A4A] border-t-transparent animate-spin" />
          <p className="text-sm text-[#4A4540]">Generating PDF — this takes a few seconds…</p>
        </div>
      )}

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
            onClick={handleDownloadPdf}
            disabled={pdfBusy}
            className="text-sm px-3 py-1.5 rounded-lg border border-[#D7D0C8] bg-white/80 text-[#2C2C2C] hover:bg-[#F1EEE9] disabled:opacity-50 disabled:cursor-wait transition-colors"
          >
            {pdfBusy ? 'Preparing…' : 'Download PDF'}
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

      {/* ── Print-all view (hidden on screen; used for print + PDF download) ── */}
      <div className="deck-print" ref={printRef}>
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
