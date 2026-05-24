import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const cn = (...cls: (string | false | undefined)[]) =>
  cls.filter(Boolean).join(' ');

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Modules', href: '#modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
];

const STATS = [
  { value: '1,200+', label: 'Institutions' },
  { value: '4.8M+', label: 'Students Managed' },
  { value: '₹2,400 Cr+', label: 'Fees Processed' },
  { value: '99.9%', label: 'Uptime SLA' },
];

const FEATURES = [
  {
    icon: '🎓',
    title: 'Admissions',
    desc: 'End-to-end online admission portal with merit-list automation, document verification, and seat allotment.',
    glow: 'from-violet-500/20 to-transparent',
    border: 'border-violet-500/20 hover:border-violet-500/50',
    tag: 'text-violet-400',
  },
  {
    icon: '📚',
    title: 'Academics',
    desc: 'Timetable builder, attendance tracking, lesson plans, and faculty workload management in one place.',
    glow: 'from-blue-500/20 to-transparent',
    border: 'border-blue-500/20 hover:border-blue-500/50',
    tag: 'text-blue-400',
  },
  {
    icon: '💳',
    title: 'Finance',
    desc: 'Fee collection, installment plans, receipt generation, and real-time revenue dashboards with GST compliance.',
    glow: 'from-emerald-500/20 to-transparent',
    border: 'border-emerald-500/20 hover:border-emerald-500/50',
    tag: 'text-emerald-400',
  },
  {
    icon: '🏠',
    title: 'Hostel',
    desc: 'Room allocation, mess billing, visitor logs, and student movement tracking across multiple hostels.',
    glow: 'from-amber-500/20 to-transparent',
    border: 'border-amber-500/20 hover:border-amber-500/50',
    tag: 'text-amber-400',
  },
  {
    icon: '📖',
    title: 'Library',
    desc: 'OPAC catalogue, issue/return automation, fine collection, and digital resource integration.',
    glow: 'from-rose-500/20 to-transparent',
    border: 'border-rose-500/20 hover:border-rose-500/50',
    tag: 'text-rose-400',
  },
  {
    icon: '📊',
    title: 'Analytics',
    desc: 'Institution-wide KPI dashboards, NAAC/NBA report generation, and predictive dropout alerts.',
    glow: 'from-cyan-500/20 to-transparent',
    border: 'border-cyan-500/20 hover:border-cyan-500/50',
    tag: 'text-cyan-400',
  },
];

const MODULES = [
  { icon: '👤', label: 'Student Info' },
  { icon: '📝', label: 'Examinations' },
  { icon: '📋', label: 'Curriculum' },
  { icon: '💬', label: 'Communication' },
  { icon: '💼', label: 'Payroll' },
  { icon: '🚌', label: 'Transport' },
  { icon: '🏆', label: 'Accreditation' },
  { icon: '🤝', label: 'Placement' },
];

const PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    desc: 'Perfect for small coaching centres to get started.',
    popular: false,
    features: [
      'Up to 200 students',
      'Admissions module',
      'Basic attendance',
      'Email support',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: '₹15,999',
    period: 'per year',
    desc: 'The complete ERP suite for growing institutions.',
    popular: true,
    features: [
      'Unlimited students',
      'All 6 core modules',
      'Finance & GST reports',
      'Priority support',
      'Custom domain portal',
      'NAAC report export',
    ],
    cta: 'Start 30-Day Trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    desc: 'Tailored for universities and multi-campus groups.',
    popular: false,
    features: [
      'Multi-campus management',
      'On-premise deployment',
      'SLA guarantee',
      'Dedicated CSM',
      'SSO & LDAP',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'EduERP reduced our admission processing time by 70%. What used to take 3 weeks now happens in 4 days.',
    name: 'Dr. Priya Menon',
    role: 'Principal, SIES College of Commerce, Mumbai',
    initials: 'PM',
  },
  {
    quote:
      'The finance module has been a game-changer. Our fee defaulter rate dropped from 18% to under 4% in one academic year.',
    name: 'Rajesh Agarwal',
    role: 'Registrar, Manipal University Jaipur',
    initials: 'RA',
  },
  {
    quote:
      'NAAC accreditation data preparation that took our team 6 months now takes 2 weeks with the analytics module.',
    name: 'Prof. Sunita Sharma',
    role: 'IQAC Coordinator, Amity University Noida',
    initials: 'SS',
  },
];

// ── Constants ─────────────────────────────────────────────────────────────────
const DASH_DURATION = 4500;
const ROLES = ['Super Admin', 'Teacher', 'Student', 'Admin'] as const;
const ROLE_ICONS = ['👑', '🧑‍🏫', '🎓', '⚙️'];
const ROLE_COLORS = [
  'text-violet-400',
  'text-emerald-400',
  'text-blue-400',
  'text-amber-400',
];

// ── Shared Ring ───────────────────────────────────────────────────────────────
function Ring({
  pct,
  color,
  track,
  size = 48,
  sw = 4,
}: {
  pct: number;
  color: string;
  track: string;
  size?: number;
  sw?: number;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 150);
    return () => clearTimeout(t);
  }, []);
  const cx = size / 2,
    r = cx - sw - 1;
  const circ = 2 * Math.PI * r;
  return (
    <svg
      width={size}
      height={size}
      style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}
    >
      <circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke={track}
        strokeWidth={sw}
      />
      <circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={sw}
        strokeLinecap="round"
        style={{
          strokeDasharray: circ,
          strokeDashoffset: ready ? circ * (1 - pct / 100) : circ,
          transition: 'stroke-dashoffset 1.4s ease-out 0.15s',
        }}
      />
    </svg>
  );
}

// ── Super Admin Dashboard ─────────────────────────────────────────────────────
function SuperAdminDash({ studentCount }: { studentCount: number }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const feeData = [58, 65, 52, 78, 72, 85, 82, 94];
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  const W = 300,
    H = 55,
    px = 6,
    py = 5;
  const pts = feeData.map((v, i) => ({
    x: px + (i / (feeData.length - 1)) * (W - px * 2),
    y: H - py - ((v - 45) / 55) * (H - py * 2),
  }));
  const linePath = pts.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    const prev = pts[i - 1];
    const cpx = ((prev.x + pt.x) / 2).toFixed(1);
    return `${acc} C ${cpx},${prev.y.toFixed(1)} ${cpx},${pt.y.toFixed(1)} ${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }, '');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x},${H} L ${pts[0].x},${H} Z`;

  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-violet-500/10 border border-violet-500/10">
          <p className="text-[11px] text-white/40">Total Students</p>
          <p className="text-2xl font-bold text-violet-400 tabular-nums mt-0.5">
            {studentCount.toLocaleString()}
          </p>
          <svg
            viewBox="0 0 80 18"
            className="w-full mt-2"
            style={{ height: 18 }}
            preserveAspectRatio="none"
          >
            <polyline
              points="0,16 11,12 22,14 33,8 44,9 55,5 66,6 80,2"
              fill="none"
              stroke="rgb(167,139,250)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              style={{
                strokeDasharray: 220,
                strokeDashoffset: ready ? 0 : 220,
                transition: 'stroke-dashoffset 1.6s ease-out',
              }}
            />
            <polygon
              points="0,18 0,16 11,12 22,14 33,8 44,9 55,5 66,6 80,2 80,18"
              fill="rgba(139,92,246,0.12)"
              style={{
                opacity: ready ? 1 : 0,
                transition: 'opacity 0.8s ease-out 0.5s',
              }}
            />
          </svg>
        </div>
        <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-500/10">
          <p className="text-[11px] text-white/40">Fees Collected</p>
          <div className="flex items-center gap-2 mt-0.5">
            <div>
              <p className="text-2xl font-bold text-emerald-400">94%</p>
              <p className="text-[10px] text-white/30 mt-0.5">₹18.4 Cr</p>
            </div>
            <div className="flex-1" />
            <Ring
              pct={94}
              color="rgb(52,211,153)"
              track="rgba(16,185,129,0.15)"
              size={44}
            />
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white/4 border border-white/5 p-3">
        <div className="flex items-center justify-between mb-1">
          <p className="text-[11px] text-white/40">Fee Collection Trend</p>
          <span className="text-[10px] text-emerald-400 font-semibold">
            +32% YoY
          </span>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ height: 60 }}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="areaGradSA" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="rgb(139,92,246)"
                stopOpacity={0.45}
              />
              <stop
                offset="100%"
                stopColor="rgb(139,92,246)"
                stopOpacity={0.01}
              />
            </linearGradient>
            <linearGradient id="lineGradSA" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgb(167,139,250)" />
              <stop offset="100%" stopColor="rgb(96,165,250)" />
            </linearGradient>
          </defs>
          <path
            d={areaPath}
            fill="url(#areaGradSA)"
            style={{
              opacity: ready ? 1 : 0,
              transition: 'opacity 0.9s ease-out 0.5s',
            }}
          />
          <path
            d={linePath}
            fill="none"
            stroke="url(#lineGradSA)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 700,
              strokeDashoffset: ready ? 0 : 700,
              transition: 'stroke-dashoffset 1.8s ease-out',
            }}
          />
          {pts.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r={2.8}
              fill="white"
              stroke="rgb(139,92,246)"
              strokeWidth="1"
              style={{
                opacity: ready ? 1 : 0,
                transition: `opacity 0.3s ease-out ${0.8 + i * 0.1}s`,
              }}
            />
          ))}
        </svg>
        <div className="flex justify-between mt-0.5">
          {months.map((m) => (
            <span key={m} className="text-[9px] text-white/25">
              {m}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-blue-500/10 border border-blue-500/10">
          <p className="text-[11px] text-white/40 mb-2">Avg Attendance</p>
          <div className="flex items-center gap-3">
            <Ring
              pct={87}
              color="rgb(96,165,250)"
              track="rgba(59,130,246,0.15)"
              size={50}
            />
            <div>
              <p className="text-xl font-bold text-blue-400">87%</p>
              <p className="text-[10px] text-white/30">8,419 present</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl p-3 bg-amber-500/10 border border-amber-500/10">
          <p className="text-[11px] text-white/40 mb-2">Admission Pipeline</p>
          <div className="flex items-end gap-1.5 h-9">
            {[40, 68, 52, 85, 76, 100].map((h, i) => (
              <div key={i} className="flex-1">
                <div
                  className="w-full rounded-sm bg-linear-to-t from-amber-500 to-yellow-300"
                  style={{
                    height: ready ? `${h}%` : '0%',
                    transition: `height 0.9s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.08}s`,
                  }}
                />
              </div>
            ))}
          </div>
          <p className="text-[11px] text-amber-400 font-semibold mt-1.5">
            348 open ▲
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Teacher Dashboard ─────────────────────────────────────────────────────────
function TeacherDash() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const submissions = [
    {
      subject: 'CS-301',
      pct: 88,
      color: 'bg-violet-400',
      text: 'text-violet-400',
    },
    { subject: 'Math', pct: 72, color: 'bg-blue-400', text: 'text-blue-400' },
    {
      subject: 'Physics',
      pct: 60,
      color: 'bg-cyan-400',
      text: 'text-cyan-400',
    },
    {
      subject: 'Lab',
      pct: 95,
      color: 'bg-emerald-400',
      text: 'text-emerald-400',
    },
  ];
  const schedule = [
    { time: '9:00', subject: 'CS-301', done: true },
    { time: '11:00', subject: 'Mathematics', done: true },
    { time: '2:30', subject: 'Physics', done: false, next: true },
    { time: '4:00', subject: 'Lab', done: false },
  ];

  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-violet-500/10 border border-violet-500/10">
          <p className="text-[11px] text-white/40">Classes Today</p>
          <p className="text-2xl font-bold text-violet-400 mt-0.5">
            4 sessions
          </p>
          <p className="text-[10px] text-white/30 mt-0.5">
            2 done · 2 upcoming
          </p>
          <div className="flex gap-1.5 mt-2">
            {schedule.map((s, i) => (
              <div
                key={i}
                className={cn(
                  'flex-1 h-1.5 rounded-full',
                  s.done
                    ? 'bg-violet-400'
                    : s.next
                      ? 'bg-amber-400 animate-pulse'
                      : 'bg-white/15'
                )}
              />
            ))}
          </div>
        </div>
        <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-500/10">
          <p className="text-[11px] text-white/40">Attendance Marked</p>
          <div className="flex items-center gap-2 mt-0.5">
            <div>
              <p className="text-2xl font-bold text-emerald-400">75%</p>
              <p className="text-[10px] text-white/30">3 of 4 classes</p>
            </div>
            <div className="flex-1" />
            <Ring
              pct={75}
              color="rgb(52,211,153)"
              track="rgba(16,185,129,0.15)"
              size={44}
            />
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white/4 border border-white/5 p-3">
        <p className="text-[11px] text-white/40 mb-2">
          Assignment Submission Rate
        </p>
        <div className="space-y-2">
          {submissions.map((s, i) => (
            <div key={s.subject} className="flex items-center gap-2">
              <span className="text-[10px] text-white/40 w-12 shrink-0">
                {s.subject}
              </span>
              <div className="flex-1 h-1.5 bg-white/8 rounded-full overflow-hidden">
                <div
                  className={cn('h-full rounded-full', s.color)}
                  style={{
                    width: ready ? `${s.pct}%` : '0%',
                    transition: `width 1s ease-out ${i * 0.12}s`,
                  }}
                />
              </div>
              <span
                className={cn('text-[10px] font-medium w-8 text-right', s.text)}
              >
                {s.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-amber-500/10 border border-amber-500/10">
          <p className="text-[11px] text-white/40 mb-2">Today's Schedule</p>
          <div className="space-y-1.5">
            {schedule.map((s) => (
              <div
                key={s.time}
                className={cn(
                  'flex items-center gap-2',
                  s.done ? 'opacity-35' : ''
                )}
              >
                <span
                  className={cn(
                    'w-1.5 h-1.5 rounded-full shrink-0',
                    s.next
                      ? 'bg-amber-400 animate-pulse'
                      : s.done
                        ? 'bg-white/20'
                        : 'bg-white/40'
                  )}
                />
                <span className="text-[10px] text-white/45 w-8">{s.time}</span>
                <span
                  className={cn(
                    'text-[10px] font-medium',
                    s.next ? 'text-amber-300' : 'text-white/55'
                  )}
                >
                  {s.subject}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl p-3 bg-blue-500/10 border border-blue-500/10">
          <p className="text-[11px] text-white/40 mb-1">Next Class</p>
          <p className="text-sm font-semibold text-blue-300 mt-1">Physics</p>
          <p className="text-[10px] text-white/40">Room C-301 · 2:30 PM</p>
          <div className="mt-2 rounded-lg bg-blue-500/15 px-2 py-1.5 text-center">
            <p className="text-sm font-bold text-blue-400">in 45 min</p>
          </div>
          <p className="text-[10px] text-white/30 mt-1.5">
            32 students enrolled
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Student Dashboard ─────────────────────────────────────────────────────────
function StudentDash() {
  const [ready, setReady] = useState(false);
  const [cgpa, setCgpa] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!ready) return;
    let v = 0;
    const timer = setInterval(() => {
      v = Math.min(v + 2, 84);
      setCgpa(v);
      if (v >= 84) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [ready]);

  const exams = [
    {
      subject: 'Data Structures',
      days: 2,
      color: 'text-rose-400',
      bg: 'bg-rose-500/15',
    },
    {
      subject: 'Mathematics-III',
      days: 4,
      color: 'text-amber-400',
      bg: 'bg-amber-500/15',
    },
    {
      subject: 'Physics',
      days: 6,
      color: 'text-blue-400',
      bg: 'bg-blue-500/15',
    },
  ];
  const grades = [
    { sub: 'CS', val: 91 },
    { sub: 'Math', val: 78 },
    { sub: 'Phy', val: 85 },
    { sub: 'Eng', val: 72 },
    { sub: 'Lab', val: 95 },
  ];

  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-violet-500/10 border border-violet-500/10">
          <p className="text-[11px] text-white/40">My CGPA</p>
          <p className="text-2xl font-bold text-violet-400 tabular-nums mt-0.5">
            {(cgpa / 10).toFixed(1)}
            <span className="text-sm text-white/30">/10</span>
          </p>
          <div className="mt-2 h-1.5 bg-white/8 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-violet-400 to-blue-400 rounded-full"
              style={{
                width: ready ? `${cgpa}%` : '0%',
                transition: 'width 1.4s ease-out 0.2s',
              }}
            />
          </div>
          <p className="text-[10px] text-white/30 mt-1">
            Semester 5 · Rank #12
          </p>
        </div>
        <div className="rounded-xl p-3 bg-blue-500/10 border border-blue-500/10">
          <p className="text-[11px] text-white/40">My Attendance</p>
          <div className="flex items-center gap-2 mt-0.5">
            <div>
              <p className="text-2xl font-bold text-blue-400">82%</p>
              <p className="text-[10px] text-white/30">41 / 50 days</p>
            </div>
            <div className="flex-1" />
            <Ring
              pct={82}
              color="rgb(96,165,250)"
              track="rgba(59,130,246,0.15)"
              size={44}
            />
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white/4 border border-white/5 p-3">
        <p className="text-[11px] text-white/40 mb-2">Upcoming Exams</p>
        <div className="space-y-1.5">
          {exams.map((e, i) => (
            <div
              key={e.subject}
              className="flex items-center gap-2"
              style={{
                opacity: ready ? 1 : 0,
                transform: ready ? 'translateX(0)' : 'translateX(-8px)',
                transition: `all 0.4s ease-out ${i * 0.1}s`,
              }}
            >
              <span
                className={cn(
                  'text-[10px] px-1.5 py-0.5 rounded font-semibold',
                  e.color,
                  e.bg
                )}
              >
                {e.days}d
              </span>
              <span className="text-[11px] text-white/60 flex-1">
                {e.subject}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-500/10">
          <p className="text-[11px] text-white/40 mb-1">Fee Status</p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-emerald-400 text-xl font-bold">✓</span>
            <p className="text-base font-bold text-emerald-400">Paid</p>
          </div>
          <p className="text-[10px] text-white/30 mt-1">₹45,000 · Sem 5</p>
          <p className="text-[10px] text-white/25">Next due: Dec 2026</p>
        </div>
        <div className="rounded-xl p-3 bg-amber-500/10 border border-amber-500/10">
          <p className="text-[11px] text-white/40 mb-2">Recent Grades</p>
          <div className="flex items-end gap-1.5 h-9">
            {grades.map((g, i) => (
              <div
                key={g.sub}
                className="flex-1 flex flex-col items-center gap-0.5"
              >
                <div
                  className="w-full rounded-sm bg-linear-to-t from-amber-500 to-yellow-300"
                  style={{
                    height: ready ? `${g.val}%` : '0%',
                    transition: `height 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.08}s`,
                  }}
                />
                <span className="text-[8px] text-white/30">{g.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Admin Dashboard ───────────────────────────────────────────────────────────
function AdminDash() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const depts = [
    { name: 'Engineering', pct: 94, color: 'bg-violet-400' },
    { name: 'Science', pct: 88, color: 'bg-blue-400' },
    { name: 'Commerce', pct: 72, color: 'bg-emerald-400' },
    { name: 'Arts', pct: 65, color: 'bg-amber-400' },
  ];
  const alerts = [
    { msg: 'Hostel B maintenance due', color: 'bg-amber-400' },
    { msg: '7 leave requests pending', color: 'bg-blue-400' },
    { msg: 'Library overdue: 23 books', color: 'bg-rose-400' },
  ];

  return (
    <div className="p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-3 bg-violet-500/10 border border-violet-500/10">
          <p className="text-[11px] text-white/40">Staff Present</p>
          <div className="flex items-center gap-2 mt-0.5">
            <div>
              <p className="text-2xl font-bold text-violet-400">
                124<span className="text-sm text-white/30">/138</span>
              </p>
              <p className="text-[10px] text-white/30 mt-0.5">90% attendance</p>
            </div>
            <div className="flex-1" />
            <Ring
              pct={90}
              color="rgb(167,139,250)"
              track="rgba(139,92,246,0.15)"
              size={44}
            />
          </div>
        </div>
        <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-500/10">
          <p className="text-[11px] text-white/40">Today's Revenue</p>
          <p className="text-2xl font-bold text-emerald-400 mt-0.5">₹2.4L</p>
          <p className="text-[10px] text-white/30 mt-0.5">+12% vs yesterday</p>
          <div className="flex gap-0.5 mt-2 h-5">
            {[60, 75, 50, 90, 80, 100].map((h, i) => (
              <div key={i} className="flex-1 flex items-end">
                <div
                  className="w-full rounded-sm bg-emerald-400/70"
                  style={{
                    height: ready ? `${h}%` : '0%',
                    transition: `height 0.7s ease-out ${i * 0.06}s`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white/4 border border-white/5 p-3">
        <p className="text-[11px] text-white/40 mb-2">Department Utilisation</p>
        <div className="space-y-2">
          {depts.map((d, i) => (
            <div key={d.name} className="flex items-center gap-2">
              <span className="text-[10px] text-white/40 w-20 shrink-0">
                {d.name}
              </span>
              <div className="flex-1 h-1.5 bg-white/8 rounded-full overflow-hidden">
                <div
                  className={cn('h-full rounded-full', d.color)}
                  style={{
                    width: ready ? `${d.pct}%` : '0%',
                    transition: `width 1s ease-out ${i * 0.1}s`,
                  }}
                />
              </div>
              <span className="text-[10px] text-white/40 w-6 text-right">
                {d.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-white/4 border border-white/5 p-3">
        <p className="text-[11px] text-white/40 mb-2">System Alerts</p>
        <div className="space-y-1.5">
          {alerts.map((a, i) => (
            <div
              key={a.msg}
              className="flex items-center gap-2"
              style={{
                opacity: ready ? 1 : 0,
                transition: `opacity 0.4s ease-out ${i * 0.12}s`,
              }}
            >
              <span
                className={cn(
                  'w-1.5 h-1.5 rounded-full shrink-0 animate-pulse',
                  a.color
                )}
              />
              <span className="text-[11px] text-white/55">{a.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Dashboard Mockup ──────────────────────────────────────────────────────────
function DashboardMockup() {
  const [activeDash, setActiveDash] = useState(0);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [studentCount, setStudentCount] = useState(12400);

  // count-up once on load
  useEffect(() => {
    let cur = 12400;
    const timer = setInterval(() => {
      cur = Math.min(cur + 5, 12483);
      setStudentCount(cur);
      if (cur >= 12483) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, []);

  // auto-rotate
  useEffect(() => {
    const id = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActiveDash((d) => (d + 1) % 4);
        setFading(false);
      }, 350);
    }, DASH_DURATION);
    return () => clearInterval(id);
  }, []);

  // progress bar via rAF
  useEffect(() => {
    const start = Date.now();
    let raf: number;
    const tick = () => {
      const p = Math.min(((Date.now() - start) / DASH_DURATION) * 100, 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeDash]);

  const switchTo = (i: number) => {
    if (i === activeDash) return;
    setFading(true);
    setTimeout(() => {
      setActiveDash(i);
      setFading(false);
    }, 300);
  };

  const progressColors = [
    'from-violet-500 to-blue-500',
    'from-emerald-500 to-cyan-500',
    'from-blue-500 to-violet-500',
    'from-amber-500 to-orange-500',
  ];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="absolute inset-0 bg-linear-to-br from-violet-600/30 via-blue-600/20 to-emerald-600/20 blur-3xl rounded-3xl" />
      <div className="relative rounded-2xl border border-white/10 bg-gray-900/80 backdrop-blur-xl overflow-hidden shadow-2xl">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-gray-950/60">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-3 text-xs font-mono">
            <span className="text-white/30">EduERP — </span>
            <span
              className={cn(
                'font-medium transition-all duration-500',
                ROLE_COLORS[activeDash]
              )}
            >
              {ROLE_ICONS[activeDash]} {ROLES[activeDash]}
            </span>
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/40">Live</span>
          </div>
        </div>

        {/* role tabs */}
        <div className="flex gap-1 px-4 pt-2.5 pb-0">
          {ROLES.map((r, i) => (
            <button
              key={r}
              onClick={() => switchTo(i)}
              className={cn(
                'text-[10px] px-2.5 py-1 rounded-full transition-all duration-300 cursor-pointer',
                activeDash === i
                  ? 'bg-white/12 text-white font-semibold'
                  : 'text-white/30 hover:text-white/55'
              )}
            >
              {ROLE_ICONS[i]} {r}
            </button>
          ))}
        </div>

        {/* content with fade */}
        <div
          style={{
            opacity: fading ? 0 : 1,
            transform: fading ? 'translateY(5px)' : 'translateY(0)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}
        >
          {activeDash === 0 && <SuperAdminDash studentCount={studentCount} />}
          {activeDash === 1 && <TeacherDash />}
          {activeDash === 2 && <StudentDash />}
          {activeDash === 3 && <AdminDash />}
        </div>

        {/* auto-progress bar */}
        <div className="h-0.5 bg-white/5">
          <div
            className={cn(
              'h-full bg-linear-to-r transition-none',
              progressColors[activeDash]
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">
          ★
        </span>
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-gray-950 text-white antialiased">
      {/* ── Navbar ──────────────────────────────────────────────────────────── */}
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-gray-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
              E
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              EduERP
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                className="px-3 py-1.5 text-sm text-white/50 hover:text-white transition-colors rounded-md hover:bg-white/8 cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              Log In
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white border-0"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-3xl" />
        </div>
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-8">
            <Badge
              variant="outline"
              className="border-violet-500/40 text-violet-300 bg-violet-500/10 text-xs px-3 py-1"
            >
              🚀 Trusted by 1,200+ Indian Institutions
            </Badge>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
              The{' '}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Complete ERP
              </span>{' '}
              for Modern Colleges
            </h1>

            <p className="text-lg text-white/55 leading-relaxed max-w-lg">
              Streamline admissions, automate fee collection, track attendance,
              and generate NAAC reports — all from one intelligent platform
              built for Indian higher education.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white border-0 h-12 px-8 text-base"
              >
                Start 30-Day Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 h-12 px-8 text-base"
                onClick={() => scrollTo('#features')}
              >
                See All Features →
              </Button>
            </div>

            <p className="text-sm text-white/30">
              No credit card required · Setup in under 2 hours
            </p>
          </div>

          <DashboardMockup />
        </div>
      </section>

      {/* ── Stats Bar ───────────────────────────────────────────────────────── */}
      <section className="border-y border-white/8 bg-white/3">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-sm text-white/45 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────────── */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge
              variant="outline"
              className="border-white/15 text-white/60 bg-white/5 text-xs"
            >
              Core Modules
            </Badge>
            <h2 className="text-4xl font-bold text-white">
              Everything your institution needs
            </h2>
            <p className="text-white/45 max-w-xl mx-auto">
              Six deeply integrated modules that talk to each other — no more
              data silos or duplicate entry.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className={cn(
                  'relative p-6 rounded-2xl border bg-gray-900/60 backdrop-blur-sm transition-all duration-200 group overflow-hidden',
                  f.border
                )}
              >
                {/* card glow */}
                <div
                  className={cn(
                    'absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none',
                    f.glow
                  )}
                />
                <div className="relative">
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <h3
                    className={cn(
                      'text-lg font-semibold mb-2 transition-colors',
                      f.tag
                    )}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modules Grid ────────────────────────────────────────────────────── */}
      <section id="modules" className="py-24 bg-white/2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge
              variant="outline"
              className="border-white/15 text-white/60 bg-white/5 text-xs"
            >
              Department Modules
            </Badge>
            <h2 className="text-4xl font-bold text-white">
              Built for every department
            </h2>
            <p className="text-white/45 max-w-xl mx-auto">
              Specialised tools for every team — from the exam cell to the
              placement office.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {MODULES.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/8 bg-gray-900/50 hover:border-violet-500/40 hover:bg-violet-500/8 transition-all duration-200 cursor-default group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
                  {m.icon}
                </span>
                <span className="text-sm font-medium text-white/70 text-center group-hover:text-white transition-colors">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge
              variant="outline"
              className="border-white/15 text-white/60 bg-white/5 text-xs"
            >
              Pricing
            </Badge>
            <h2 className="text-4xl font-bold text-white">
              Transparent, institution-friendly pricing
            </h2>
            <p className="text-white/45 max-w-xl mx-auto">
              No per-student fees. No hidden charges. Pay once annually and grow
              without limits.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={cn(
                  'rounded-2xl border p-8 flex flex-col gap-6 relative transition-all duration-200',
                  p.popular
                    ? 'border-violet-500/50 bg-gradient-to-b from-violet-500/12 to-blue-500/5 shadow-2xl shadow-violet-500/15 scale-[1.03]'
                    : 'border-white/10 bg-gray-900/60 hover:border-white/20'
                )}
              >
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-violet-600 to-blue-600 text-white border-0 px-4">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium text-white/45 mb-1">
                    {p.name}
                  </p>
                  <p className="text-4xl font-bold text-white">
                    {p.price}
                    <span className="text-base font-normal text-white/40 ml-1">
                      /{p.period}
                    </span>
                  </p>
                  <p className="text-sm text-white/45 mt-2">{p.desc}</p>
                </div>

                <Separator className="bg-white/10" />

                <ul className="space-y-2.5 flex-1">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-white/70"
                    >
                      <span className="text-emerald-400 shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  className={cn(
                    'w-full',
                    p.popular
                      ? 'bg-linear-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white border-0'
                      : 'border-white/20 text-white bg-transparent hover:bg-white/10'
                  )}
                  variant={p.popular ? 'default' : 'outline'}
                >
                  {p.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-24 bg-white/2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge
              variant="outline"
              className="border-white/15 text-white/60 bg-white/5 text-xs"
            >
              Testimonials
            </Badge>
            <h2 className="text-4xl font-bold text-white">
              Loved by educators across India
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-2xl border border-white/10 bg-gray-900/60 flex flex-col gap-5 hover:border-white/20 hover:bg-gray-900/80 transition-all duration-200"
              >
                <Stars />
                <p className="text-sm text-white/55 leading-relaxed flex-1 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 shrink-0">
                    <AvatarFallback className="bg-gradient-to-br from-violet-500 to-blue-500 text-white text-sm font-semibold">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/45">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden">
            {/* gradient border via pseudo-wrapper */}
            <div className="absolute inset-0 bg-linear-to-br from-violet-600 via-blue-600 to-emerald-600 rounded-3xl" />
            <div className="relative m-px rounded-3xl bg-gray-950/90 backdrop-blur-sm p-14 text-center">
              {/* inner glow */}
              <div className="absolute inset-0 bg-linear-to-br from-violet-600/10 via-transparent to-emerald-600/10 rounded-3xl pointer-events-none" />
              <div className="relative space-y-6">
                <h2 className="text-4xl font-bold text-white">
                  Ready to transform your institution?
                </h2>
                <p className="text-white/55 text-lg max-w-xl mx-auto">
                  Join 1,200+ colleges already using EduERP to save time, reduce
                  errors, and delight students.
                </p>
                <div className="flex flex-wrap gap-4 justify-center pt-2">
                  <Button
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-white/90 h-12 px-8 text-base font-semibold"
                  >
                    Start Free Trial — No Card Needed
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/25 text-white hover:bg-white/10 h-12 px-8 text-base"
                  >
                    Schedule a Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/8 bg-gray-950 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* brand */}
            <div className="space-y-4 col-span-full sm:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  E
                </div>
                <span className="font-bold text-lg text-white">EduERP</span>
              </div>
              <p className="text-sm text-white/45 leading-relaxed">
                India's most loved college management system. Built for UGC,
                NAAC, and NBA compliance out of the box.
              </p>
              <p className="text-xs text-white/25">
                CIN: U72900MH2019PTC123456
              </p>
            </div>

            {/* Product */}
            <div>
              <p className="text-sm font-semibold text-white mb-4">Product</p>
              <ul className="space-y-2.5 text-sm text-white/45">
                {[
                  'Features',
                  'Pricing',
                  'Changelog',
                  'Roadmap',
                  'API Docs',
                ].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-sm font-semibold text-white mb-4">Company</p>
              <ul className="space-y-2.5 text-sm text-white/45">
                {['About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'].map(
                  (l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="hover:text-white transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="text-sm font-semibold text-white mb-4">Legal</p>
              <ul className="space-y-2.5 text-sm text-white/45">
                {[
                  'Privacy Policy',
                  'Terms of Service',
                  'Data Processing',
                  'Cookie Policy',
                  'Security',
                ].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Separator className="bg-white/8 mb-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/35">
            <p>© 2026 EduERP Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
