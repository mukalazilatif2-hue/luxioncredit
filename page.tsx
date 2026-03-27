"use client";
import { useState, useEffect, useRef } from "react";

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface FAQ { q: string; a: string; }

// ─── DATA ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Home", "Loans", "How It Works", "About", "Contact"];

const TRUST_CARDS = [
  { icon: "⚡", title: "Fast Approval", desc: "Decisions in as little as 24 hours — no long waits." },
  { icon: "🔄", title: "Flexible Repayment", desc: "Tailored schedules that fit your income and lifestyle." },
  { icon: "🔒", title: "Secure Process", desc: "Bank-grade encryption protects every application." },
  { icon: "🏆", title: "Trusted by Thousands", desc: "Over 12,000 Ugandans have financed their goals with us." },
  { icon: "📋", title: "Transparent Terms", desc: "No hidden fees. No surprises. Full clarity from day one." },
];

const LOANS = [
  {
    badge: "Most Popular",
    icon: "💼",
    title: "Salary Loans",
    desc: "Designed for employed individuals who need quick personal financing. Get funds disbursed directly to your account.",
    benefits: ["Loan from UGX 500K – 50M", "Up to 24-month tenure", "Minimal documentation", "Same-day disbursal"],
    accent: "#C9A84C",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  },
  {
    badge: "SME Friendly",
    icon: "📈",
    title: "Business Loans",
    desc: "Fuel your company's growth. Whether expanding operations or managing cash flow, we've got a plan for you.",
    benefits: ["Loan from UGX 2M – 500M", "Flexible repayment terms", "Working capital support", "Growth-focused advisory"],
    accent: "#3B82F6",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
  {
    badge: "High Value",
    icon: "🏛️",
    title: "Secured Loans",
    desc: "Access larger capital by leveraging your assets — land, property, or vehicles — as collateral.",
    benefits: ["Loan from UGX 10M – 2B", "Lower interest rates", "Property & vehicle-backed", "Extended repayment up to 5 yrs"],
    accent: "#10B981",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
];

const STEPS = [
  { num: "01", icon: "📝", title: "Apply Online", desc: "Fill our simple digital form in under 5 minutes." },
  { num: "02", icon: "🔍", title: "Quick Review", desc: "Our team reviews your application within hours." },
  { num: "03", icon: "✅", title: "Approval", desc: "Receive your approval and finalise your terms." },
  { num: "04", icon: "💰", title: "Get Funds", desc: "Money is disbursed directly to your bank or mobile wallet." },
];

const WHY_US = [
  { icon: "⚡", title: "Fast Processing", desc: "Applications processed within 24–48 hours." },
  { icon: "🤐", title: "Confidential", desc: "Your data is handled with absolute discretion." },
  { icon: "📊", title: "Competitive Rates", desc: "Market-aligned interest rates with no hidden extras." },
  { icon: "🧠", title: "Expert Support", desc: "Dedicated advisors guide you at every step." },
  { icon: "📱", title: "Simple Application", desc: "Fully digital, mobile-friendly process." },
  { icon: "🤝", title: "Personalised Plans", desc: "Loan structures tailored to your specific needs." },
];

const TESTIMONIALS = [
  {
    name: "Nakato Juliet",
    role: "Senior Nurse, Mulago Hospital",
    text: "I got my salary loan approved within a day. The process was so clean and transparent — no hidden charges at all. I've already recommended CapitalEdge to five colleagues.",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&q=80&fit=crop",
    rating: 5,
  },
  {
    name: "Ssebulime Robert",
    role: "Hardware Business Owner, Kampala",
    text: "The business loan helped me restock for the holiday season. Repayment was structured around my sales cycle. Couldn't ask for a better lending partner.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&q=80&fit=crop",
    rating: 5,
  },
  {
    name: "Achieng Patricia",
    role: "Real Estate Developer, Entebbe",
    text: "The secured loan unlocked capital I couldn't get anywhere else. Professional team, clear communication, and the rates were genuinely competitive.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&q=80&fit=crop",
    rating: 5,
  },
  {
    name: "Mugisha Daniel",
    role: "Secondary School Teacher, Jinja",
    text: "Applying was simpler than I expected. Everything was explained clearly and I never felt pressured. The funds were in my account before the weekend.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&q=80&fit=crop",
    rating: 5,
  },
];

const FAQS: FAQ[] = [
  { q: "What are the requirements to apply?", a: "For salary loans: national ID, 3-month payslips, and a bank statement. For business loans: business registration, 6-month statements, and a business plan. Secured loans require a valuation report on the asset." },
  { q: "How long does approval take?", a: "Most salary loan applications are approved within 24 hours. Business and secured loans typically take 2–5 business days depending on documentation completeness." },
  { q: "What interest rates do you charge?", a: "Our rates start from 2.5% per month for salary loans and vary by loan type, tenure, and risk profile. A personalised quote is provided before you commit." },
  { q: "What collateral is accepted for secured loans?", a: "We accept land titles, property, registered motor vehicles, and select financial instruments. Assets are assessed by our approved valuers." },
  { q: "Can I repay my loan early?", a: "Yes. Early repayment is allowed with no penalties. You will only pay interest accrued up to the date of repayment." },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function formatUGX(n: number) {
  return "UGX " + n.toLocaleString("en-UG");
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(4,10,25,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg"
            style={{ background: "linear-gradient(135deg,#C9A84C,#E8C96A)", color: "#040A19" }}
          >
            C
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            Capital<span style={{ color: "#C9A84C" }}>Edge</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s/g, "-")}`}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.65)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C9A84C")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.65)")}
            >
              {l}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#apply"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300"
          style={{
            background: "linear-gradient(135deg,#C9A84C,#A8863A)",
            color: "#040A19",
            boxShadow: "0 0 20px rgba(201,168,76,0.35)",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "0 0 32px rgba(201,168,76,0.6)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(201,168,76,0.35)")}
        >
          Apply Now →
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-6 h-0.5 bg-white mb-1.5 transition-all" style={{ transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }} />
          <div className="w-6 h-0.5 bg-white mb-1.5" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-6 h-0.5 bg-white transition-all" style={{ transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4" style={{ background: "rgba(4,10,25,0.97)" }}>
          {NAV_LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`} className="text-white/70 text-sm font-medium py-1" onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
          <a href="#apply" className="mt-2 px-5 py-3 rounded-lg text-sm font-semibold text-center" style={{ background: "linear-gradient(135deg,#C9A84C,#A8863A)", color: "#040A19" }}>Apply Now</a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 80% 60% at 60% 40%,#0D1E3E 0%,#040A19 70%)" }}
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "#C9A84C", top: "10%", right: "15%", transform: "translate(30%,-30%)" }} />
        <div className="absolute w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: "#3B82F6", bottom: "20%", left: "5%" }} />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(201,168,76,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.4) 1px,transparent 1px)", backgroundSize: "80px 80px" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-0 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border" style={{ borderColor: "rgba(201,168,76,0.4)", color: "#C9A84C", background: "rgba(201,168,76,0.08)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Licensed Financial Institution · Uganda
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-white">
            Fast, Reliable<br />
            <span className="relative">
              Financial Solutions
              <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 300 6" fill="none">
                <path d="M0 3 Q75 0 150 3 Q225 6 300 3" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </svg>
            </span>
            <br />
            <span style={{ color: "#C9A84C" }}>You Can Trust.</span>
          </h1>
          <p className="text-lg text-white/60 leading-relaxed max-w-lg">
            Salary loans, business capital, and secured financing — designed for working Ugandans and entrepreneurs who need speed, transparency, and genuine support.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-bold text-base transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#C9A84C,#A8863A)", color: "#040A19", boxShadow: "0 8px 32px rgba(201,168,76,0.4)" }}
            >
              Apply Now <span className="text-lg">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-bold text-base border transition-all duration-300 text-white"
              style={{ borderColor: "rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)" }}
            >
              <span className="text-base">📞</span> Talk to Advisor
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            {[["12,000+", "Clients Served"], ["UGX 50B+", "Disbursed"], ["24 hrs", "Avg. Approval"]].map(([val, lbl]) => (
              <div key={lbl}>
                <div className="text-xl font-black text-white">{val}</div>
                <div className="text-xs text-white/40 mt-0.5">{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image collage */}
        <div className="relative hidden md:block h-[520px]">
          {/* Main large image */}
          <div
            className="absolute right-0 top-8 w-80 h-96 rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.5)", border: "1px solid rgba(201,168,76,0.2)" }}
          >
            <img
              src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=85"
              alt="Finance professional"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(4,10,25,0.6) 0%,transparent 50%)" }} />
          </div>

          {/* Secondary image */}
          <div
            className="absolute left-0 top-24 w-52 h-64 rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 16px 40px rgba(0,0,0,0.5)", border: "1px solid rgba(59,130,246,0.2)" }}
          >
            <img
              src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=85"
              alt="Business growth chart"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(4,10,25,0.5),transparent)" }} />
          </div>

          {/* Floating card */}
          <div
            className="absolute left-8 bottom-16 rounded-xl px-5 py-4 flex items-center gap-3"
            style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(201,168,76,0.25)", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: "rgba(201,168,76,0.15)" }}>✅</div>
            <div>
              <div className="text-white font-bold text-sm">Loan Approved</div>
              <div className="text-white/40 text-xs">UGX 5,000,000 · Just now</div>
            </div>
          </div>

          {/* Floating badge top-right */}
          <div
            className="absolute right-8 bottom-8 rounded-xl px-4 py-3"
            style={{ background: "rgba(59,130,246,0.1)", backdropFilter: "blur(20px)", border: "1px solid rgba(59,130,246,0.25)" }}
          >
            <div className="text-xs text-white/50">Monthly Rate from</div>
            <div className="text-xl font-black" style={{ color: "#3B82F6" }}>2.5%</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="relative py-16" style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {TRUST_CARDS.map((c) => (
            <div
              key={c.title}
              className="group flex flex-col items-center text-center p-5 rounded-xl transition-all duration-300 cursor-default"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)";
                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <div className="text-white font-bold text-sm mb-1">{c.title}</div>
              <div className="text-white/40 text-xs leading-relaxed">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoanProducts() {
  return (
    <section id="loans" className="py-24 px-6" style={{ background: "#040A19" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>Our Products</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Loan Solutions Built for Your Life</h2>
          <p className="text-white/50 max-w-xl mx-auto">Whether you're an employee, entrepreneur, or asset owner — we have a financing option designed specifically for you.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LOANS.map((loan) => (
            <div
              key={loan.title}
              className="group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-500"
              style={{ border: `1px solid ${loan.accent}22`, background: "rgba(255,255,255,0.03)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 24px 60px ${loan.accent}22`;
                (e.currentTarget as HTMLElement).style.borderColor = `${loan.accent}55`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = `${loan.accent}22`;
              }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img src={loan.img} alt={loan.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom,${loan.accent}22 0%,rgba(4,10,25,0.85) 100%)` }} />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold" style={{ background: loan.accent, color: "#040A19" }}>{loan.badge}</div>
                <div className="absolute bottom-4 left-4 text-3xl">{loan.icon}</div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-black text-white mb-2">{loan.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{loan.desc}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {loan.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: loan.accent }} />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="#apply"
                  className="mt-auto w-full py-3 rounded-xl text-sm font-bold text-center transition-all duration-300"
                  style={{ background: `${loan.accent}18`, color: loan.accent, border: `1px solid ${loan.accent}44` }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = loan.accent;
                    (e.currentTarget as HTMLElement).style.color = "#040A19";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = `${loan.accent}18`;
                    (e.currentTarget as HTMLElement).style.color = loan.accent;
                  }}
                >
                  Apply for {loan.title} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 relative" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%,#0D1E3E,#040A19)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>The Process</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">From Application to Cash in 4 Steps</h2>
          <p className="text-white/50 max-w-xl mx-auto">We've streamlined lending so you spend less time in paperwork and more time achieving your goals.</p>
        </div>

        <div className="relative grid md:grid-cols-4 gap-6">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5" style={{ background: "linear-gradient(90deg,transparent,#C9A84C44,#C9A84C44,transparent)" }} />

          {STEPS.map((s, i) => (
            <div key={s.num} className="relative flex flex-col items-center text-center group">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-all duration-300 z-10 relative"
                style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.25)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(201,168,76,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {s.icon}
              </div>
              <div className="text-xs font-bold tracking-widest mb-2" style={{ color: "#C9A84C" }}>{s.num}</div>
              <h4 className="text-white font-bold mb-2">{s.title}</h4>
              <p className="text-white/45 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoanCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [months, setMonths] = useState(12);
  const rate = 0.025;
  const monthly = amount > 0 ? (amount * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1) : 0;
  const total = monthly * months;

  return (
    <section id="calculator" className="py-24 px-6" style={{ background: "#040A19" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>Loan Calculator</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">See Your Repayment Before You Apply</h2>
            <p className="text-white/50 leading-relaxed mb-8">Use our interactive calculator to estimate your monthly repayments. No commitments — just clarity.</p>
            <img
              src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80"
              alt="Financial planning"
              className="w-full h-64 object-cover rounded-2xl"
              style={{ border: "1px solid rgba(201,168,76,0.15)" }}
            />
          </div>

          {/* Calculator card */}
          <div
            className="rounded-2xl p-8"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.2)", backdropFilter: "blur(20px)" }}
          >
            <h3 className="text-white font-bold text-lg mb-6">Estimate Your Loan</h3>

            {/* Amount */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-3">
                <span className="text-white/60">Loan Amount</span>
                <span className="font-bold" style={{ color: "#C9A84C" }}>{formatUGX(amount)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={50000000}
                step={500000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{ accentColor: "#C9A84C" }}
              />
              <div className="flex justify-between text-xs text-white/30 mt-1">
                <span>UGX 500K</span><span>UGX 50M</span>
              </div>
            </div>

            {/* Duration */}
            <div className="mb-8">
              <div className="flex justify-between text-sm mb-3">
                <span className="text-white/60">Repayment Period</span>
                <span className="font-bold" style={{ color: "#C9A84C" }}>{months} months</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[6, 12, 18, 24].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonths(m)}
                    className="py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                    style={{
                      background: months === m ? "#C9A84C" : "rgba(255,255,255,0.06)",
                      color: months === m ? "#040A19" : "rgba(255,255,255,0.55)",
                      border: months === m ? "none" : "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {m}mo
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="rounded-xl p-5 mb-6 space-y-3" style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)" }}>
              <div className="flex justify-between text-sm">
                <span className="text-white/55">Monthly Repayment</span>
                <span className="font-black text-white text-lg">{formatUGX(Math.round(monthly))}</span>
              </div>
              <div className="h-px" style={{ background: "rgba(201,168,76,0.15)" }} />
              <div className="flex justify-between text-sm">
                <span className="text-white/55">Total Repayment</span>
                <span className="text-white/80 font-semibold">{formatUGX(Math.round(total))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/55">Interest Rate</span>
                <span style={{ color: "#C9A84C" }} className="font-semibold">2.5% / month</span>
              </div>
            </div>

            <a
              href="#apply"
              className="block w-full py-4 rounded-xl font-bold text-base text-center transition-all duration-300"
              style={{ background: "linear-gradient(135deg,#C9A84C,#A8863A)", color: "#040A19", boxShadow: "0 8px 24px rgba(201,168,76,0.3)" }}
            >
              Apply for This Loan →
            </a>
            <p className="text-white/25 text-xs text-center mt-3">Indicative only. Final rates subject to assessment.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24 px-6 relative" style={{ background: "radial-gradient(ellipse 70% 60% at 30% 50%,#0D1E3E,#040A19)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image stack */}
          <div className="relative h-[480px] hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&q=85"
              alt="Professional team"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.08)" }}
            />
            <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg,rgba(4,10,25,0.3),rgba(4,10,25,0.1))" }} />

            {/* Floating stat cards */}
            <div className="absolute top-6 right-6 px-4 py-3 rounded-xl" style={{ background: "rgba(4,10,25,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(201,168,76,0.25)" }}>
              <div className="text-xs text-white/40 mb-0.5">Client Satisfaction</div>
              <div className="text-2xl font-black" style={{ color: "#C9A84C" }}>98.4%</div>
            </div>
            <div className="absolute bottom-6 left-6 px-4 py-3 rounded-xl" style={{ background: "rgba(4,10,25,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(59,130,246,0.25)" }}>
              <div className="text-xs text-white/40 mb-0.5">Years Operating</div>
              <div className="text-2xl font-black" style={{ color: "#3B82F6" }}>8+ yrs</div>
            </div>
          </div>

          {/* Features grid */}
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>Why CapitalEdge</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-8">The Difference Is in the Details</h2>
            <div className="grid grid-cols-2 gap-4">
              {WHY_US.map((w) => (
                <div
                  key={w.title}
                  className="p-4 rounded-xl transition-all duration-300 group cursor-default"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                  }}
                >
                  <div className="text-2xl mb-2">{w.icon}</div>
                  <div className="text-white font-bold text-sm mb-1">{w.title}</div>
                  <div className="text-white/40 text-xs leading-relaxed">{w.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 px-6" style={{ background: "#040A19" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>Client Stories</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Real People, Real Results</h2>
          <p className="text-white/50 max-w-lg mx-auto">Thousands of Ugandans have trusted CapitalEdge to deliver when it matters most.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-2xl flex flex-col transition-all duration-300 group"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.25)";
                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.04)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
              }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => <span key={i} style={{ color: "#C9A84C" }}>★</span>)}
              </div>
              <p className="text-white/60 text-sm leading-relaxed flex-1 mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" style={{ border: "2px solid rgba(201,168,76,0.3)" }} />
                <div>
                  <div className="text-white font-bold text-sm">{t.name}</div>
                  <div className="text-white/35 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24 px-6" style={{ background: "radial-gradient(ellipse 60% 50% at 70% 50%,#0D1E3E,#040A19)" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>FAQ</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Questions We Hear Every Day</h2>
          <p className="text-white/50 leading-relaxed mb-8">Transparency is our foundation. Here are honest answers to the most common questions about our lending process.</p>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
            alt="Support team"
            className="w-full h-56 object-cover rounded-2xl"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          />
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-300"
              style={{ border: open === i ? "1px solid rgba(201,168,76,0.35)" : "1px solid rgba(255,255,255,0.07)", background: open === i ? "rgba(201,168,76,0.05)" : "rgba(255,255,255,0.03)" }}
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-white font-semibold text-sm pr-4">{f.q}</span>
                <span className="text-xl transition-transform duration-300 flex-shrink-0" style={{ color: "#C9A84C", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-white/55 text-sm leading-relaxed">{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="apply"
      className="relative py-24 px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0D1E3E 0%,#1A1000 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "#C9A84C", top: "10%", left: "5%" }} />
        <div className="absolute w-64 h-64 rounded-full blur-3xl opacity-15" style={{ background: "#3B82F6", bottom: "10%", right: "5%" }} />
      </div>
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border mb-6" style={{ borderColor: "rgba(201,168,76,0.4)", color: "#C9A84C", background: "rgba(201,168,76,0.08)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          Applications open 24/7
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
          Get the Financial Support<br />
          <span style={{ color: "#C9A84C" }}>You Need Today.</span>
        </h2>
        <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">Don't let cash flow challenges hold you back. Apply in minutes and hear back within 24 hours.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all duration-300"
            style={{ background: "linear-gradient(135deg,#C9A84C,#A8863A)", color: "#040A19", boxShadow: "0 8px 32px rgba(201,168,76,0.45)" }}
          >
            Start Your Application →
          </a>
          <a
            href="tel:+256700000000"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base border text-white transition-all duration-300"
            style={{ borderColor: "rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)" }}
          >
            📞 Call +256 700 000 000
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pt-16 pb-8 px-6" style={{ background: "#02060F", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg" style={{ background: "linear-gradient(135deg,#C9A84C,#E8C96A)", color: "#040A19" }}>C</div>
              <span className="text-white font-bold text-lg">Capital<span style={{ color: "#C9A84C" }}>Edge</span></span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-4">Licensed financial services provider. Empowering Ugandans with transparent, fast, and reliable lending solutions.</p>
            <div className="flex gap-3">
              {["f", "t", "in", "yt"].map((s) => (
                <div key={s} className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold cursor-pointer transition-all duration-200" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.2)"; (e.currentTarget as HTMLElement).style.color = "#C9A84C"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; }}
                >{s}</div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5">
              {["Salary Loans", "Business Loans", "Secured Loans", "Loan Calculator", "Apply Online"].map((l) => (
                <li key={l}><a href="#" className="text-white/40 text-sm hover:text-white/80 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5">
              {["About Us", "How It Works", "Careers", "Blog", "Privacy Policy", "Terms of Service"].map((l) => (
                <li key={l}><a href="#" className="text-white/40 text-sm hover:text-white/80 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Contact</h4>
            <div className="space-y-3 text-sm text-white/45">
              <div className="flex gap-3"><span>📍</span><span>Plot 14, Kampala Road,<br />Kampala, Uganda</span></div>
              <div className="flex gap-3"><span>📞</span><a href="tel:+256700000000" className="hover:text-white/80 transition-colors">+256 700 000 000</a></div>
              <div className="flex gap-3"><span>✉️</span><a href="mailto:info@capitaledge.ug" className="hover:text-white/80 transition-colors">info@capitaledge.ug</a></div>
              <div className="flex gap-3"><span>🕐</span><span>Mon–Fri: 8AM – 6PM<br />Sat: 9AM – 2PM</span></div>
            </div>
          </div>
        </div>

        <div className="h-px mb-6" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/25">
          <p>© 2025 CapitalEdge Finance Limited. All rights reserved. Registered in Uganda.</p>
          <p className="text-center">⚠ Lending involves risk. Borrow responsibly. Interest rates subject to individual assessment. CapitalEdge is regulated by the Uganda Microfinance Regulatory Authority.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main style={{ background: "#040A19", fontFamily: "'DM Sans', 'Plus Jakarta Sans', sans-serif" }}>
      <Navbar />
      <Hero />
      <TrustBar />
      <LoanProducts />
      <HowItWorks />
      <LoanCalculator />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  );
}
