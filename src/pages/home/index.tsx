import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// ─── tiny helpers ────────────────────────────────────────────────────────────
const cn = (...cls: (string | false | undefined)[]) =>
  cls.filter(Boolean).join(' ');

// ─── nav links ───────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Modules', href: '#modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
];

// ─── stats bar ───────────────────────────────────────────────────────────────
const STATS = [
  { value: '1,200+', label: 'Institutions' },
  { value: '4.8M+', label: 'Students Managed' },
  { value: '₹2,400 Cr+', label: 'Fees Processed' },
  { value: '99.9%', label: 'Uptime SLA' },
];

// ─── features ────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: '🎓',
    title: 'Admissions',
    desc: 'End-to-end online admission portal with merit-list automation, document verification, and seat allotment.',
    color: 'from-violet-500/20 to-violet-500/5',
    border: 'border-violet-500/20',
  },
  {
    icon: '📚',
    title: 'Academics',
    desc: 'Timetable builder, attendance tracking, lesson plans, and faculty workload management in one place.',
    color: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/20',
  },
  {
    icon: '💳',
    title: 'Finance',
    desc: 'Fee collection, installment plans, receipt generation, and real-time revenue dashboards with GST compliance.',
    color: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/20',
  },
  {
    icon: '🏠',
    title: 'Hostel',
    desc: 'Room allocation, mess billing, visitor logs, and student movement tracking across multiple hostels.',
    color: 'from-amber-500/20 to-amber-500/5',
    border: 'border-amber-500/20',
  },
  {
    icon: '📖',
    title: 'Library',
    desc: 'OPAC catalogue, issue/return automation, fine collection, and digital resource integration.',
    color: 'from-rose-500/20 to-rose-500/5',
    border: 'border-rose-500/20',
  },
  {
    icon: '📊',
    title: 'Analytics',
    desc: 'Institution-wide KPI dashboards, NAAC/NBA report generation, and predictive dropout alerts.',
    color: 'from-cyan-500/20 to-cyan-500/5',
    border: 'border-cyan-500/20',
  },
];

// ─── modules grid ────────────────────────────────────────────────────────────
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

// ─── pricing ─────────────────────────────────────────────────────────────────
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
    variant: 'outline' as const,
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
    variant: 'default' as const,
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
    variant: 'outline' as const,
  },
];

// ─── testimonials ────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote:
      'EduERP reduced our admission processing time by 70%. What used to take 3 weeks now happens in 4 days.',
    name: 'Dr. Priya Menon',
    role: 'Principal, SIES College of Commerce, Mumbai',
    initials: 'PM',
    rating: 5,
  },
  {
    quote:
      'The finance module has been a game-changer. Our fee defaulter rate dropped from 18% to under 4% in one academic year.',
    name: 'Rajesh Agarwal',
    role: 'Registrar, Manipal University Jaipur',
    initials: 'RA',
    rating: 5,
  },
  {
    quote:
      'NAAC accreditation data preparation that took our team 6 months now takes 2 weeks with the analytics module.',
    name: 'Prof. Sunita Sharma',
    role: 'IQAC Coordinator, Amity University Noida',
    initials: 'SS',
    rating: 5,
  },
];

// ─── live dashboard mockup ───────────────────────────────────────────────────
function DashboardMockup() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);

  const metrics = [
    {
      label: 'Total Students',
      base: 12480,
      delta: tick % 3 === 0 ? 3 : 0,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
    },
    {
      label: 'Fees Collected',
      base: 94,
      suffix: '%',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
    {
      label: 'Avg Attendance',
      base: 87,
      suffix: '%',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'Open Applications',
      base: 348,
      delta: tick % 4 === 0 ? 5 : 0,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
  ];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-blue-600/20 to-emerald-600/20 blur-3xl rounded-3xl" />

      <div className="relative rounded-2xl border border-white/10 bg-gray-900/80 backdrop-blur-xl overflow-hidden shadow-2xl">
        {/* titlebar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-gray-950/50">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-3 text-xs text-white/40 font-mono">
            EduERP — Dashboard
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/40">Live</span>
          </div>
        </div>

        {/* metric cards */}
        <div className="grid grid-cols-2 gap-3 p-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className={cn('rounded-xl p-3 border border-white/5', m.bg)}
            >
              <p className="text-xs text-white/40 mb-1">{m.label}</p>
              <p className={cn('text-2xl font-bold tabular-nums', m.color)}>
                {m.base + (m.delta ?? 0)}
                {m.suffix ?? ''}
              </p>
              {m.delta ? (
                <p className="text-xs text-emerald-400 mt-0.5">
                  ▲ +{m.delta} just now
                </p>
              ) : (
                <p className="text-xs text-white/30 mt-0.5">Updated live</p>
              )}
            </div>
          ))}
        </div>

        {/* mini bar chart */}
        <div className="px-4 pb-4">
          <div className="rounded-xl bg-white/5 border border-white/5 p-3">
            <p className="text-xs text-white/40 mb-3">
              Fee Collection — Last 6 Months
            </p>
            <div className="flex items-end gap-2 h-16">
              {[62, 78, 55, 90, 84, 94].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <div
                    className="w-full rounded-sm bg-gradient-to-t from-violet-500 to-blue-400 transition-all duration-700"
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[10px] text-white/30">
                    {['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── star rating ─────────────────────────────────────────────────────────────
function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">
          ★
        </span>
      ))}
    </div>
  );
}

// ─── main page ───────────────────────────────────────────────────────────────
export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* ── Navbar ── */}
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-sm'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
              E
            </div>
            <span className="font-bold text-lg tracking-tight">EduERP</span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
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

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gray-950">
        {/* background gradients */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-3xl" />
        </div>
        {/* grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* copy */}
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

            <p className="text-lg text-white/60 leading-relaxed max-w-lg">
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

          {/* dashboard mockup */}
          <DashboardMockup />
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="text-xs">
              Core Modules
            </Badge>
            <h2 className="text-4xl font-bold">
              Everything your institution needs
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Six deeply integrated modules that talk to each other — no more
              data silos or duplicate entry.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <Card
                key={f.title}
                className={cn(
                  'p-6 bg-gradient-to-br border hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group',
                  f.color,
                  f.border
                )}
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-foreground transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modules Grid ── */}
      <section id="modules" className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="text-xs">
              Department Modules
            </Badge>
            <h2 className="text-4xl font-bold">Built for every department</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Specialised tools for every team — from the exam cell to the
              placement office.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {MODULES.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-border bg-card hover:border-violet-500/40 hover:bg-violet-500/5 transition-all duration-200 cursor-default group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">
                  {m.icon}
                </span>
                <span className="text-sm font-medium text-center">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="text-xs">
              Pricing
            </Badge>
            <h2 className="text-4xl font-bold">
              Transparent, institution-friendly pricing
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              No per-student fees. No hidden charges. Pay once annually and grow
              without limits.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={cn(
                  'rounded-2xl border p-8 flex flex-col gap-6 relative',
                  p.popular
                    ? 'border-violet-500/60 bg-gradient-to-b from-violet-500/10 to-blue-500/5 shadow-xl shadow-violet-500/10 scale-[1.03]'
                    : 'border-border bg-card'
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
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {p.name}
                  </p>
                  <p className="text-4xl font-bold">
                    {p.price}
                    <span className="text-base font-normal text-muted-foreground ml-1">
                      /{p.period}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{p.desc}</p>
                </div>

                <Separator />

                <ul className="space-y-2.5 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className="text-emerald-500 shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={p.popular ? 'default' : p.variant}
                  className={cn(
                    'w-full',
                    p.popular &&
                      'bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white border-0'
                  )}
                >
                  {p.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="text-xs">
              Testimonials
            </Badge>
            <h2 className="text-4xl font-bold">
              Loved by educators across India
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <Card
                key={t.name}
                className="p-6 flex flex-col gap-5 hover:shadow-md transition-shadow"
              >
                <Stars count={t.rating} />
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 shrink-0">
                    <AvatarFallback className="bg-gradient-to-br from-violet-500 to-blue-500 text-white text-sm font-semibold">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-violet-600 via-blue-600 to-emerald-600 p-px overflow-hidden">
            <div className="rounded-3xl bg-gray-950/90 backdrop-blur-sm p-12 text-center space-y-6">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-emerald-600/10 rounded-3xl" />
              <div className="relative space-y-4">
                <h2 className="text-4xl font-bold text-white">
                  Ready to transform your institution?
                </h2>
                <p className="text-white/60 text-lg max-w-xl mx-auto">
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
                    className="border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base"
                  >
                    Schedule a Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border bg-muted/20 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* brand */}
            <div className="space-y-4 col-span-full sm:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  E
                </div>
                <span className="font-bold text-lg">EduERP</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                India's most loved college management system. Built for UGC,
                NAAC, and NBA compliance out of the box.
              </p>
              <p className="text-xs text-muted-foreground">
                CIN: U72900MH2019PTC123456
              </p>
            </div>

            {/* product */}
            <div>
              <p className="text-sm font-semibold mb-4">Product</p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {[
                  'Features',
                  'Pricing',
                  'Changelog',
                  'Roadmap',
                  'API Docs',
                ].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* company */}
            <div>
              <p className="text-sm font-semibold mb-4">Company</p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {['About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'].map(
                  (l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="hover:text-foreground transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* legal */}
            <div>
              <p className="text-sm font-semibold mb-4">Legal</p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {[
                  'Privacy Policy',
                  'Terms of Service',
                  'Data Processing',
                  'Cookie Policy',
                  'Security',
                ].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Separator className="mb-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2026 EduERP Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
