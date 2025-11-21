// src/components/Services/index.tsx
"use client";

import { useEffect, useRef, useState } from "react";

/* ---------- types & small helpers ---------- */
type ServiceItem = {
  title: string;
  desc: string;
  bullets: string[];
  deliverables?: string[];
};

const chip = (label: string) => (
  <span
    key={label}
    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-body-color transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
  >
    {label}
  </span>
);

const groups: { heading: string; items: ServiceItem[] }[] = [
  {
    heading: "Product & UI/UX",
    items: [
      {
        title: "Product Discovery",
        desc: "Clarify goals, risks, KPIs, and MVP scope before we write code.",
        bullets: ["Personas & JTBD", "User stories", "Lean backlog"],
        deliverables: ["One-pager", "MVP backlog", "Timeline draft"],
      },
      {
        title: "UI/UX Design",
        desc: "Wireframes → design system → interactive prototype.",
        bullets: ["Wireframes", "Design system", "Prototypes"],
        deliverables: ["Figma files", "Component library", "Handover spec"],
      },
      {
        title: "Website & Landing",
        desc: "Focused marketing pages that explain clearly and convert.",
        bullets: ["Copy structure", "Sections & CTAs", "SEO basics"],
        deliverables: ["Landing v1", "A/B variants", "Analytics hooks"],
      },
    ],
  },
  {
    heading: "Engineering",
    items: [
      {
        title: "Web Apps",
        desc: "Modern, fast, accessible web apps from MVP to scale.",
        bullets: ["Routing & state", "SSR/SSG", "Auth"],
        deliverables: ["Repo + CI", "Smoke tests", "Release plan"],
      },
      {
        title: "Admin & Dashboards",
        desc: "Ops & analytics dashboards for KPIs, logs, and reporting.",
        bullets: ["Admin panels", "Metrics views", "Exports"],
        deliverables: ["RBAC screens", "CSV/PDF export", "Usage audit"],
      },
      {
        title: "Integrations",
        desc: "Payments, identity, and 3rd-party APIs—reliable and auditable.",
        bullets: ["OAuth/JWT", "Payments/Invoicing", "Webhooks"],
        deliverables: ["Integration docs", "Retry & logs", "Sandbox setup"],
      },
    ],
  },
  {
    heading: "Quality & Operations",
    items: [
      {
        title: "Testing & QA",
        desc: "Pragmatic testing pyramid that protects core flows.",
        bullets: ["Unit/Integration", "E2E smoke", "Load/Perf (lite)"],
        deliverables: ["Test suite", "Coverage badge", "CI gates"],
      },
      {
        title: "Security & Data",
        desc: "Hardening basics and data protection for small teams.",
        bullets: ["Secrets & inputs", "Roles & permissions", "Backups/DR"],
        deliverables: ["Security checklist", "ENV matrix", "Backup plan"],
      },
      {
        title: "Maintenance & Support",
        desc: "SLAs, monitoring, and roadmap after launch.",
        bullets: ["SLA support", "Bugfix/Enhance", "Uptime checks"],
        deliverables: ["Runbook", "Escalation tree", "Monthly report"],
      },
    ],
  },
  {
    heading: "Advisory",
    items: [
      {
        title: "Architecture Review",
        desc: "Quick audit + action plan to stabilise and speed up delivery.",
        bullets: ["Code & infra review", "Perf/Cost notes", "Risk map"],
        deliverables: ["Findings deck", "Priority list", "Workshop"],
      },
      {
        title: "Team Enablement",
        desc: "Pairing, standards, and playbooks to help your team move faster.",
        bullets: ["Coding standards", "Playbooks", "Mentoring"],
        deliverables: ["Guides", "Examples", "Checklists"],
      },
      {
        title: "Roadmap & Delivery",
        desc: "Quarterly roadmap and delivery cadence that everyone understands.",
        bullets: ["Quarterly plan", "Milestones", "KPIs"],
        deliverables: ["Roadmap", "Milestone sheet", "Reporting template"],
      },
    ],
  },
];

const engagement = [
  {
    title: "Fixed-Scope Start",
    desc:
      "Best for a small, well-defined goal (landing, MVP slice, or redesign). Clear price and timeline.",
    includes: ["Discovery mini-pack", "Design/build", "Handover"],
  },
  {
    title: "Time & Materials",
    desc:
      "Ideal for evolving products. Weekly rate with caps; pause/resume as needed.",
    includes: ["Weekly demos", "Backlog grooming", "Transparent burn"],
  },
  {
    title: "Retainer",
    desc:
      "Ongoing partnership: maintenance, small features, and advisory on a predictable monthly plan.",
    includes: ["SLA response", "Small features", "Monthly report"],
  },
];

const faqs = [
  {
    q: "How do we start?",
    a: "A 30-min call → discovery one-pager → small fixed starter scope so you see value fast.",
  },
  {
    q: "Do you work fixed-price or T&M?",
    a: "Both. Fixed-price for well-defined scopes; T&M with weekly caps for ongoing work.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. We run a short audit, stabilise CI, and plan a cleanup/feature track in parallel.",
  },
];

/* ---------- small reveal hook ---------- */
function useReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("show");
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return containerRef;
}

/* ---------- component ---------- */
const Services = () => {
  const revealRef = useReveal();
  const [activeGroup, setActiveGroup] = useState(0);

  return (
    <section
      id="services"
      className="relative overflow-hidden pt-6 md:pt-8 lg:pt-10 pb-16 md:pb-20 lg:pb-28"
    >
      {/* floating gradient blobs (very subtle) */}
      <div className="pointer-events-none absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,#4a6cf733_0%,transparent_60%)] animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,#7ea0ff2e_0%,transparent_60%)] animate-float-slower" />

      <div className="container" ref={revealRef}>
        <div className="mx-auto w-full max-w-6xl px-4">
          {/* Intro */}
          <div className="reveal mb-8 rounded-xs border border-white/10 bg-white/5 p-6 sm:p-8">
            <h2 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
              What We Do
            </h2>
            <p className="text-base text-body-color">
              We design, build, integrate, and support reliable products—with
              clear communication and predictable steps.
            </p>
            {/* animated accent bar */}
            <span className="mt-4 block h-[3px] w-24 rounded-full bg-gradient-to-r from-primary/80 to-white/40 animate-sweep" />
          </div>

          {/* Groups of services – now as tabs */}
          <div className="reveal mt-6">
            {/* tabs */}
            <div className="mb-5 flex flex-wrap gap-2">
              {groups.map((g, i) => (
                <button
                  key={g.heading}
                  type="button"
                  onClick={() => setActiveGroup(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs sm:text-sm transition-all ${i === activeGroup
                    ? "border-primary bg-primary/90 text-white shadow-md"
                    : "border-white/15 bg-white/5 text-white/70 hover:border-primary/50 hover:bg-white/10"
                    }`}
                >
                  {g.heading}
                </button>
              ))}
            </div>

            {/* active group content */}
            {(() => {
              const g = groups[activeGroup];
              return (
                <section key={g.heading}>
                  <div className="mb-4 flex items-center gap-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-white/80">
                      {g.heading}
                    </h3>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/70">
                      {g.items.length} services
                    </span>
                  </div>

                  <div className="-mx-4 flex flex-wrap">
                    {g.items.map((s, i) => (
                      <div key={s.title} className="w-full px-4 md:w-1/2">
                        <div
                          className="mb-8 rounded-md border border-white/10 bg-[#f8f8f8] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_10px_40px_rgba(74,108,247,0.12)] dark:bg-[#2C303B]"
                          style={{ transitionDelay: `${i * 60}ms` }}
                        >
                          <h4 className="mb-2 text-lg font-semibold text-dark dark:text-white">
                            {s.title}
                          </h4>
                          <p className="mb-4 text-sm text-body-color">
                            {s.desc}
                          </p>

                          <ul className="mb-4 space-y-1 text-sm text-body-color">
                            {s.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/80" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>

                          {s.deliverables && s.deliverables.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {s.deliverables.map(chip)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })()}
          </div>

          {/* How we work */}
          <div className="reveal mt-6 rounded-xs border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">How We Work</h3>
            <ol className="grid gap-4 sm:grid-cols-2">
              {[
                { t: "1) Discover", d: "Agree on goals, risks, MVP scope, and KPIs." },
                { t: "2) Design", d: "Wireframes → design system → interactive prototype." },
                { t: "3) Build", d: "Short sprints, weekly demos, and clean increments." },
                { t: "4) Run", d: "Monitoring, SLAs, and an evolving roadmap." },
              ].map((x, i) => (
                <li
                  key={x.t}
                  className="rounded-md border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="text-sm font-semibold text-white">{x.t}</div>
                  <div className="text-sm text-body-color">{x.d}</div>
                </li>
              ))}
            </ol>
          </div>

          {/* Engagement models */}
          <div className="reveal mt-6 rounded-xs border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">
              Engagement Models
            </h3>
            <div className="-mx-4 flex flex-wrap">
              {engagement.map((e, i) => (
                <div key={e.title} className="w-full px-4 md:w-1/3">
                  <div
                    className="mb-6 rounded-md border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <div className="mb-1 text-base font-semibold text-white">
                      {e.title}
                    </div>
                    <p className="mb-3 text-sm text-body-color">{e.desc}</p>
                    <ul className="space-y-1 text-sm text-body-color">
                      {e.includes.map((i2) => (
                        <li key={i2} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/80" />
                          <span>{i2}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guarantees */}
          <div className="reveal mt-6 rounded-xs border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="mb-3 text-lg font-semibold text-white">
              Quality Guarantees
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2 text-sm text-body-color">
              {[
                "Weekly demos and written summaries",
                "Clear estimates before any new work",
                "Code review & basic test coverage on core flows",
                "Zero-surprise billing (caps for T&M)",
                "Rollback and backup plan for every release",
                "Ownership transfer: repos, designs, and docs are yours",
              ].map((g, i) => (
                <li
                  key={g}
                  className="flex items-start gap-2 transition-transform duration-200 hover:translate-x-0.5"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/80" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQs */}
          <div className="reveal mt-6 rounded-xs border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">FAQs</h3>
            <div className="space-y-3">
              {faqs.map(({ q, a }, i) => (
                <details
                  key={q}
                  className="rounded-md border border-white/10 bg-white/5 p-4 open:bg-white/10 transition-all duration-300 hover:border-primary/40"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <summary className="cursor-pointer text-sm font-medium text-white">
                    {q}
                  </summary>
                  <p className="mt-2 text-sm text-body-color">{a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="reveal mt-8 text-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xs bg-primary px-8 py-3 text-base font-medium text-white shadow-submit duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Tell us about your project
            </a>
          </div>
        </div>
      </div>

      {/* local styles for reveal + tiny animations */}
      <style jsx>{`
        .reveal {
          opacity: 0;
          transform: translateY(14px) scale(0.99);
          transition: opacity 600ms ease, transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal.show {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        @keyframes sweep {
          0% { transform: translateX(-20%); opacity: .6; }
          100% { transform: translateX(0); opacity: 1; }
        }
        .animate-sweep {
          animation: sweep 700ms ease both;
        }
        @keyframes slide-x {
          0% { transform: translateX(-60%); }
          100% { transform: translateX(140%); }
        }
        .animate-slide-x {
          animation: slide-x 2400ms linear infinite;
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .animate-float-slow { animation: float-slow 9s ease-in-out infinite; }
        .animate-float-slower { animation: float-slow 12s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Services;
