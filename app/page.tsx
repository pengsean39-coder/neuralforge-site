"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Phone,
  Menu,
  X,
  Bot,
  Database,
  Workflow,
} from "lucide-react";

/**
 * Single‑file, production‑ready starter website.
 * - Tailwind classes for styling
 * - Framer Motion for subtle animations
 * - Fully responsive
 * - Smooth scrolling + mobile menu
 * - Contact form stub (wire to your backend / Formspree)
 *
 * Customize by editing the `content` object below.
 */

const content = {
  brand: {
    name: "NeuralForge AI",
    tagline: "Practical AI systems—built for real teams, real workflows.",
    ctaPrimary: "Book a Demo",
    ctaSecondary: "Explore Solutions",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "Solutions", href: "#services" },
    { label: "Case Studies", href: "#work" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    headline: "Turn AI into outcomes: automate work, unlock insight, ship faster",
    subheadline:
      "We design and deploy AI copilots, automations, and analytics that plug into your tools—securely and measurably.",
    bullets: [
      "RAG + knowledge bases (docs, email, CRM)",
      "Workflow automation + human-in-the-loop review",
      "Security-first: access control, logging, governance",
    ],
    stats: [
      { label: "Typical pilot", value: "2–4 wks" },
      { label: "Time saved", value: "10–30%" },
      { label: "NPS", value: "4.9/5" },
    ],
  },
  services: {
    title: "AI solutions",
    subtitle: "Pick a starting point—we’ll tailor it to your data and workflows.",
    items: [
      {
        title: "AI Copilots",
        desc: "Chat with your company knowledge (SOPs, contracts, tickets) and generate drafts with guardrails.",
        icon: Bot,
      },
      {
        title: "Automation Workflows",
        desc: "Route tasks across systems (email, Slack, CRM) with approvals, audit trails, and reliability.",
        icon: Workflow,
      },
      {
        title: "Data + Retrieval (RAG)",
        desc: "Index documents, build retrieval pipelines, and reduce hallucinations with citations and evaluation.",
        icon: Database,
      },
    ],
  },
  work: {
    title: "Recent deployments",
    subtitle: "Lightweight examples you can swap with your real wins.",
    items: [
      {
        label: "Copilot",
        title: "Support Triage Assistant",
        desc: "Auto-summarized tickets, suggested replies, and prioritized routing—cutting first response time.",
        tags: ["LLMs", "RAG", "Zendesk"],
      },
      {
        label: "Automation",
        title: "Invoice & Document Intake",
        desc: "Extracted key fields, validated policies, and pushed structured data into accounting tools.",
        tags: ["OCR", "Validation", "Ops"],
      },
      {
        label: "Analytics",
        title: "Executive Insight Dashboard",
        desc: "Unified data sources and generated weekly narrative summaries for leadership.",
        tags: ["BI", "Summaries", "Governance"],
      },
    ],
  },
  testimonials: {
    title: "Teams ship faster with AI",
    items: [
      {
        quote:
          "We went from idea to pilot in weeks. The copilot reduced repetitive work and improved consistency across responses.",
        name: "Avery L.",
        role: "Head of Support",
      },
      {
        quote:
          "The workflow automation saved hours every week—plus the audit logs made compliance comfortable with AI.",
        name: "Morgan S.",
        role: "Operations Lead",
      },
    ],
  },
  pricing: {
    title: "Engagement options",
    subtitle: "Transparent packages for pilots and production rollouts.",
    plans: [
      {
        name: "Pilot",
        price: "$2,500",
        note: "Prove value on one workflow",
        features: [
          "1 use-case discovery",
          "Prototype copilot/automation",
          "Evaluation + success metrics",
          "Deployment plan",
        ],
        featured: false,
      },
      {
        name: "Launch",
        price: "$7,500",
        note: "Most popular",
        features: [
          "Production-ready build",
          "Security + access control",
          "Monitoring + logging",
          "Training + handoff",
        ],
        featured: true,
      },
      {
        name: "Scale",
        price: "$15,000",
        note: "Multiple workflows",
        features: [
          "3–5 automations/copilots",
          "Data integrations",
          "Governance + policy",
          "Priority support",
        ],
        featured: false,
      },
    ],
  },
  faq: {
    title: "FAQ",
    items: [
      {
        q: "Do you use our private data to train models?",
        a: "No. We build solutions that keep your data under your control, with access restrictions and logging.",
      },
      {
        q: "Can you connect to Google Drive, email, CRM, or Slack?",
        a: "Yes. We typically integrate with common tools and can work with custom APIs as well.",
      },
      {
        q: "How do you reduce hallucinations?",
        a: "We use retrieval (RAG), structured prompting, validation rules, and evaluation to measure accuracy.",
      },
    ],
  },
  contact: {
    title: "Let’s build your AI pilot",
    subtitle: "Tell us what you want to automate (or what’s slowing your team down).",
    email: "hello@neuralforge.ai",
    phone: "+1 (555) 123‑4567",
    location: "Remote • USA",
  },
  footer: {
    note:
      "© " + new Date().getFullYear() + " NeuralForge AI. All rights reserved.",
  },
};

type ClassValue = string | false | null | undefined;

function cn(...classes: ClassValue[]): string {
  return classes.filter((c): c is string => Boolean(c)).join(" ");
}

function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState<string>(ids?.[0] ?? "home");

  useEffect(() => {
    const elements = (ids ?? [])
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          );
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      {
        root: null,
        rootMargin: "-20% 0px -70% 0px",
        threshold: [0.05, 0.1, 0.2],
      }
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return active;
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-sm text-zinc-700 shadow-sm backdrop-blur">
      {children}
    </span>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          {eyebrow ? (
            <div className="mb-3 text-sm font-semibold tracking-wide text-zinc-600">
              {eyebrow}
            </div>
          ) : null}
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

type IconType = React.ComponentType<{ className?: string }>;

function FeatureCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: IconType;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3">
          <Icon className="h-5 w-5 text-zinc-900" />
        </div>
        <div>
          <div className="text-base font-semibold text-zinc-900">{title}</div>
          <div className="mt-1 text-sm leading-relaxed text-zinc-600">{desc}</div>
        </div>
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
      {children}
    </span>
  );
}

type PricingPlan = {
  name: string;
  price: string;
  note: string;
  features: string[];
  featured: boolean;
};

function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-white p-6 shadow-sm",
        plan.featured ? "border-zinc-900" : "border-zinc-200"
      )}
    >
      {plan.featured ? (
        <div className="absolute -top-3 left-6">
          <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white">
            Most popular
          </span>
        </div>
      ) : null}

      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="text-base font-semibold text-zinc-900">{plan.name}</div>
          <div className="mt-1 text-sm text-zinc-600">{plan.note}</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-semibold tracking-tight text-zinc-900">
            {plan.price}
          </div>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-zinc-700">
            <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-white">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={cn(
          "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition",
          plan.featured
            ? "bg-zinc-900 text-white hover:bg-zinc-800"
            : "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50"
        )}
      >
        Choose {plan.name}
        <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

type FAQ = { q: string; a: string };

function FAQItem({
  item,
  open,
  onToggle,
}: {
  item: FAQ;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full rounded-2xl border border-zinc-200 bg-white p-5 text-left shadow-sm"
      aria-expanded={open}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-zinc-900">{item.q}</div>
          {open ? (
            <div className="mt-2 text-sm leading-relaxed text-zinc-600">{item.a}</div>
          ) : null}
        </div>
        <div className="mt-0.5 rounded-full border border-zinc-200 p-1">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </div>
      </div>
    </button>
  );
}

export default function WebsiteStarter() {
  const ids = useMemo(
    () => ["home", "services", "work", "pricing", "faq", "contact"],
    []
  );
  const active = useActiveSection(ids);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number>(0);

  const scrollTo = (href: string) => {
    const id = href?.startsWith("#") ? href.slice(1) : href;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,24,27,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(24,24,27,0.06),transparent_60%)]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("home");
            }}
            className="flex items-center gap-2"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 text-white">
              {content.brand.name.slice(0, 1).toUpperCase()}
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{content.brand.name}</div>
              <div className="text-xs text-zinc-600">{content.brand.tagline}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-2 md:flex">
            {content.nav.map((n) => {
              const id = n.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(n.href);
                  }}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-700 hover:bg-zinc-100"
                  )}
                >
                  {n.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="hidden rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 md:inline-flex"
            >
              {content.brand.ctaPrimary}
            </a>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 hover:bg-zinc-50 md:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-zinc-200 bg-white md:hidden">
            <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
              <div className="grid gap-2">
                {content.nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      scrollTo(n.href);
                    }}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    scrollTo("contact");
                  }}
                  className="mt-1 inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white"
                >
                  {content.brand.ctaPrimary}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <main id="home" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              <div className="flex flex-wrap gap-2">
                <Pill>Secure</Pill>
                <Pill>Measurable</Pill>
                <Pill>Production-ready</Pill>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
                {content.hero.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
                {content.hero.subheadline}
              </p>

              <ul className="mt-6 space-y-2">
                {content.hero.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-zinc-700">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("contact");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  {content.brand.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("services");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
                >
                  {content.brand.ctaSecondary}
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3">
                {content.hero.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm"
                  >
                    <div className="text-lg font-semibold">{s.value}</div>
                    <div className="mt-1 text-xs text-zinc-600">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                  <div className="text-sm font-semibold text-zinc-900">AI Delivery Stack</div>
                  <div className="mt-2 text-sm text-zinc-600">
                    A practical blueprint for shipping reliable AI.
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {["Use-case scope", "Data access", "Evaluation", "Monitoring"].map(
                      (x) => (
                        <div
                          key={x}
                          className="rounded-2xl border border-zinc-200 bg-white p-4"
                        >
                          <div className="text-sm font-semibold">{x}</div>
                          <div className="mt-1 text-xs text-zinc-600">Configured to your team.</div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4">
                  <div className="text-sm">
                    <div className="font-semibold">Ready to run a pilot?</div>
                    <div className="text-zinc-600">We’ll validate ROI before scaling.</div>
                  </div>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("contact");
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Contact
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {["Security-first", "Citations + evaluation", "Human-in-the-loop"].map(
              (t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700 shadow-sm"
                >
                  {t}
                </div>
              )
            )}
          </div>
        </div>

        <Section
          id="services"
          eyebrow="Solutions"
          title={content.services.title}
          subtitle={content.services.subtitle}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.services.items.map((s) => (
              <FeatureCard
                key={s.title}
                icon={s.icon as unknown as IconType}
                title={s.title}
                desc={s.desc}
              />
            ))}
          </div>
        </Section>

        <Section
          id="work"
          eyebrow="Case Studies"
          title={content.work.title}
          subtitle={content.work.subtitle}
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {content.work.items.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <div className="text-xs font-semibold tracking-wide text-zinc-600">{w.label}</div>
                <div className="mt-2 text-base font-semibold">{w.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{w.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="testimonials"
          eyebrow="Social proof"
          title={content.testimonials.title}
          subtitle="Short testimonials go a long way."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            {content.testimonials.items.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm leading-relaxed text-zinc-700">“{t.quote}”</p>
                <div className="mt-4 text-sm">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-zinc-600">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="pricing"
          eyebrow="Pricing"
          title={content.pricing.title}
          subtitle={content.pricing.subtitle}
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {content.pricing.plans.map((p) => (
              <PricingCard key={p.name} plan={p as PricingPlan} />
            ))}
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title={content.faq.title} subtitle="Tap to expand.">
          <div className="grid gap-3">
            {content.faq.items.map((item, idx) => (
              <FAQItem
                key={item.q}
                item={item as FAQ}
                open={faqOpen === idx}
                onToggle={() => setFaqOpen((v) => (v === idx ? -1 : idx))}
              />
            ))}
          </div>
        </Section>

        <Section
          id="contact"
          eyebrow="Next step"
          title={content.contact.title}
          subtitle={content.contact.subtitle}
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold">Reach us</div>
              <div className="mt-4 space-y-3 text-sm text-zinc-700">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4" />
                  <div>
                    <div className="font-medium">Email</div>
                    <a
                      className="text-zinc-900 underline underline-offset-4"
                      href={`mailto:${content.contact.email}`}
                    >
                      {content.contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4" />
                  <div>
                    <div className="font-medium">Phone</div>
                    <a
                      className="text-zinc-900 underline underline-offset-4"
                      href={`tel:${content.contact.phone.replace(/\s/g, "")}`}
                    >
                      {content.contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4" />
                  <div>
                    <div className="font-medium">Location</div>
                    <div className="text-zinc-700">{content.contact.location}</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <div className="text-sm font-semibold">Tip</div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Wire the form to your backend, or use a hosted form tool like Formspree.
                  Replace the onSubmit handler below.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold">Send a message</div>
              <form
                className="mt-4 grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Form submitted (stub). Wire this to your backend.");
                }}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1">
                    <span className="text-xs font-medium text-zinc-700">First name</span>
                    <input
                      className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-zinc-900/20"
                      placeholder="Jane"
                      required
                    />
                  </label>
                  <label className="grid gap-1">
                    <span className="text-xs font-medium text-zinc-700">Last name</span>
                    <input
                      className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-zinc-900/20"
                      placeholder="Doe"
                      required
                    />
                  </label>
                </div>
                <label className="grid gap-1">
                  <span className="text-xs font-medium text-zinc-700">Email</span>
                  <input
                    type="email"
                    className="h-11 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-zinc-900/20"
                    placeholder="jane@company.com"
                    required
                  />
                </label>
                <label className="grid gap-1">
                  <span className="text-xs font-medium text-zinc-700">Message</span>
                  <textarea
                    className="min-h-[120px] rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/20"
                    placeholder="Tell us what you need…"
                    required
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  Send
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </Section>

        <footer className="border-t border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="text-sm font-semibold">{content.brand.name}</div>
                <div className="mt-1 text-sm text-zinc-600">{content.footer.note}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {content.nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(n.href);
                    }}
                    className="rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                  >
                    {n.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
