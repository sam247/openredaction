import {
  ArrowRight,
  Check,
  FileStack,
  Lock,
  ScanSearch,
  Shield,
  Sparkles,
  TerminalSquare,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RedactedText from "@/components/RedactedText";
import {
  TrackedDocsGettingStartedLink,
  TrackedGitHubLink,
} from "@/components/TrackedLinks";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "OpenRedaction | Open-source PII redaction for Node.js",
  description:
    "Redact PII locally in Node.js with 500+ regex patterns. No API calls. No data leaves your system.",
  path: "/",
});

const comparisonCards = [
  {
    name: "OpenRedaction",
    type: "Open source",
    runtime: "Node.js",
    processing: "Local or self-hosted",
    detection: "Deterministic regex",
    bestFor: "Teams wanting predictable redaction in JS stacks",
  },
  {
    name: "AWS Comprehend",
    type: "Managed",
    runtime: "Managed AWS service",
    processing: "External cloud processing",
    detection: "ML-based entity detection",
    bestFor: "AWS-native pipelines",
  },
  {
    name: "Microsoft Presidio",
    type: "Open source",
    runtime: "Python",
    processing: "Self-hosted",
    detection: "NLP + regex",
    bestFor: "Python teams with custom NLP needs",
  },
  {
    name: "Google DLP",
    type: "Managed",
    runtime: "Managed GCP service",
    processing: "External cloud processing",
    detection: "ML + infoTypes",
    bestFor: "GCP-centric compliance workflows",
  },
] as const;

const trustStripItems = [
  {
    quote:
      "We added it in front of our prototype assistant so support emails get masked before prompts go out.",
    name: "Jordan P.",
    company: "Small product team",
    avatar: "https://i.pravatar.cc/96?img=12",
  },
  {
    quote:
      "Not perfect for every edge case, but it gives us a practical baseline for sanitizing logs in Node.",
    name: "Maya R.",
    company: "Indie SaaS",
    avatar: "https://i.pravatar.cc/96?img=32",
  },
  {
    quote:
      "We use it in staging and early production paths to reduce accidental PII leakage while we tune rules.",
    name: "Chris L.",
    company: "Internal tooling",
    avatar: "https://i.pravatar.cc/96?img=15",
  },
  {
    quote:
      "The open-source approach made it easy to audit what is being redacted before we ship wider.",
    name: "Nina K.",
    company: "Security-minded startup",
    avatar: "https://i.pravatar.cc/96?img=47",
  },
] as const;

const featureItems = [
  {
    title: "Emails, phones, cards",
    description: "Built-in redaction for common sensitive fields.",
    icon: Shield,
  },
  {
    title: "500+ patterns",
    description: "Large default pattern set out of the box.",
    icon: ScanSearch,
  },
  {
    title: "Custom patterns",
    description: "Add project-specific rules when needed.",
    icon: Sparkles,
  },
  {
    title: "Runs locally",
    description: "No API calls. No external processing.",
    icon: Lock,
  },
  {
    title: "Deterministic",
    description: "Same input, same output every time.",
    icon: Check,
  },
  {
    title: "Fast inline use",
    description: "Light enough for request-time redaction.",
    icon: Zap,
  },
  {
    title: "Safe for logs and prompts",
    description: "Clean text before it spreads downstream.",
    icon: FileStack,
  },
  {
    title: "Lightweight",
    description: "No external dependencies to pull in.",
    icon: TerminalSquare,
  },
] as const;

// Placeholder logos — keep data ready, hide until real customer marks land.
const SHOW_ECOSYSTEM_LOGO_CAROUSEL = false;
const SHOW_TRUST_CARD_LOGOS = false;

type EcosystemCarouselItem = {
  name: string;
  iconSrc: string;
  wordmarkSrc?: string;
};

const ecosystemCarouselItems: EcosystemCarouselItem[] = [
  { name: "AlphaWave", iconSrc: "/logo_repo/logos_icons/AlphaWave.svg" },
  {
    name: "Constellation",
    iconSrc: "/logo_repo/logos_icons/Constellation.svg",
  },
  {
    name: "Euphoria",
    iconSrc: "/logo_repo/logos_icons/Euphoria.svg",
    wordmarkSrc: "/logo_repo/logos/Euphoria.svg",
  },
  { name: "Cubekit", iconSrc: "/logo_repo/logos_icons/Cubekit.svg" },
  {
    name: "Segment",
    iconSrc: "/logo_repo/logos_icons/Segment.svg",
    wordmarkSrc: "/logo_repo/logos/Segment.svg",
  },
  {
    name: "Luminary",
    iconSrc: "/logo_repo/logos_icons/Luminary.svg",
    wordmarkSrc: "/logo_repo/logos/Luminary.svg",
  },
  { name: "Biosynthesis", iconSrc: "/logo_repo/logos_icons/Biosynthesis.svg" },
  { name: "Watchtower", iconSrc: "/logo_repo/logos_icons/Watchtower.svg" },
  {
    name: "Kintsugi",
    iconSrc: "/logo_repo/logos_icons/Kintsugi.svg",
    wordmarkSrc: "/logo_repo/logos/Kintsugi.svg",
  },
  { name: "Hexsmith", iconSrc: "/logo_repo/logos_icons/Hexsmith.svg" },
  { name: "Elasticware", iconSrc: "/logo_repo/logos_icons/Elasticware.svg" },
  {
    name: "Capsule",
    iconSrc: "/logo_repo/logos_icons/Capsule.svg",
    wordmarkSrc: "/logo_repo/logos/Capsule.svg",
  },
  { name: "FocalPoint", iconSrc: "/logo_repo/logos_icons/FocalPoint.svg" },
  {
    name: "Pagemanage",
    iconSrc: "/logo_repo/logos_icons/Pagemanage.svg",
    wordmarkSrc: "/logo_repo/logos/Pagemanage.svg",
  },
  { name: "Norse Star", iconSrc: "/logo_repo/logos_icons/Norse Star.svg" },
  {
    name: "LaunchSimple",
    iconSrc: "/logo_repo/logos_icons/LaunchSimple.svg",
    wordmarkSrc: "/logo_repo/logos/LaunchSimple.svg",
  },
] as const;

const trustCardLogos = [
  "/logo_repo/logos_icons/Watchtower.svg",
  "/logo_repo/logos_icons/Kintsugi.svg",
  "/logo_repo/logos_icons/Cubekit.svg",
  "/logo_repo/logos_icons/Hexsmith.svg",
] as const;

const comingSoonItems = [
  {
    platform: "OpenAI",
    title: "OpenAI wrapper",
    description:
      "Redact sensitive data from prompts before sending requests to OpenAI. Prevent emails, names, and other PII from leaving your application while keeping the same API usage pattern.",
    logo: "openai",
  },
  {
    platform: "Express.js",
    title: "Express middleware",
    description:
      "Sanitise incoming request data automatically before it reaches your application logic. Helps prevent sensitive user information from being logged, stored, or forwarded.",
    logo: "express",
  },
  {
    platform: "Logging",
    title: "Logging integrations",
    description:
      "Redact sensitive fields before writing logs to tools like Pino or Winston. Avoid storing emails, phone numbers, and personal data while keeping logs.",
    logo: "logs",
  },
  {
    platform: "Webhook",
    title: "Webhook safety",
    description:
      "Redact data before sending outbound requests to third-party services like Slack or Zapier.",
    logo: "webhook",
  },
] as const;

function ComingSoonLogo({
  logo,
}: {
  logo: "openai" | "express" | "logs" | "webhook";
}) {
  const logoMap = {
    openai: "/chatgpt.png",
    express: "/js.png",
    logs: "/log.png",
    webhook: "/webhook.png",
  } as const;

  const altMap = {
    openai: "OpenAI",
    express: "Express.js",
    logs: "Logging",
    webhook: "Webhook",
  } as const;

  return (
    <div className="flex h-12 w-12 items-center justify-center">
      <img
        src={logoMap[logo]}
        alt={altMap[logo]}
        className="h-9 w-9 object-contain"
      />
    </div>
  );
}

const container = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const card = "rounded-lg border border-line bg-surface";
const codeBlock =
  "overflow-x-auto rounded-lg border border-line bg-ink p-4 font-mono text-sm leading-7 text-body";
const primaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded bg-signal px-5 font-mono text-sm font-semibold text-ink transition-colors hover:bg-signal/85";
const secondaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded border border-line-strong px-5 font-mono text-sm font-medium text-fg transition-colors hover:bg-surface";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
      {children}
    </p>
  );
}

function CodeHeader({ name }: { name: string }) {
  return (
    <div className="flex h-10 items-center border-b border-line px-4 font-mono text-xs text-muted">
      {name}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-fg">
      <Header />

      <main className="pt-[116px] pb-20">
        <section className={`${container} pt-12 sm:pt-16`}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="min-w-0 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded bg-signal/12 px-2 py-1 font-mono text-xs text-signal">
                <Lock size={12} aria-hidden />
                Open-source PII redaction for Node.js
              </span>

              <h1 className="mt-6 font-mono text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
                Redact PII in Node.js before it leaves your app.
              </h1>

              <p className="mt-5 text-lg sm:text-xl leading-relaxed text-body max-w-2xl">
                Run it locally. No API calls. No data leaves your system.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <TrackedGitHubLink
                  location="home_hero"
                  className={primaryButton}
                >
                  View on GitHub
                  <ArrowRight size={16} aria-hidden />
                </TrackedGitHubLink>
                <TrackedDocsGettingStartedLink
                  location="home_hero"
                  className={secondaryButton}
                >
                  Get Started
                </TrackedDocsGettingStartedLink>
              </div>

              <ul className="mt-8 space-y-1.5 text-sm text-muted">
                <li>
                  Need{" "}
                  <Link
                    href="/pii-redaction"
                    className="underline underline-offset-4 hover:text-fg"
                  >
                    PII redaction
                  </Link>
                  ?
                </li>
                <li>
                  Compare{" "}
                  <Link
                    href="/open-source-ai-redaction-tools"
                    className="underline underline-offset-4 hover:text-fg"
                  >
                    open source AI redaction tools
                  </Link>
                  .
                </li>
                <li>
                  Before OpenAI calls, see{" "}
                  <Link
                    href="/redact-pii-before-openai"
                    className="underline underline-offset-4 hover:text-fg"
                  >
                    redact pii before openai
                  </Link>
                  .
                </li>
              </ul>
            </div>

            <div className={`min-w-0 overflow-hidden ${card}`}>
              <div className="flex h-10 items-center justify-between border-b border-line px-4 font-mono text-xs text-muted">
                <span>support-note.txt</span>
                <span>detect()</span>
              </div>
              <div className="grid gap-px bg-line">
                <div className="bg-ink p-5">
                  <SectionLabel>Input</SectionLabel>
                  <p className="mt-3 font-mono text-sm leading-7 text-body">
                    support note: customer said email me at john@email.com
                    before 5, card ends 4242
                  </p>
                </div>
                <div className="bg-ink p-5">
                  <SectionLabel>Output</SectionLabel>
                  <p className="mt-3 font-mono text-sm leading-7 text-fg">
                    <RedactedText text="support note: customer said email me at [REDACTED] before 5, card ends [REDACTED]" />
                  </p>
                </div>
              </div>
            </div>
          </div>

          {SHOW_ECOSYSTEM_LOGO_CAROUSEL ? (
            <div className="mt-20 overflow-hidden border-t border-line pt-8">
              <div className="trust-strip-continuous flex w-max items-center gap-5 whitespace-nowrap">
                {Array.from({ length: 3 }).flatMap((_, index) =>
                  ecosystemCarouselItems.map((logo) => (
                    <div
                      key={`${logo.name}-${index}`}
                      aria-label={logo.name}
                      className="flex items-center justify-center px-6 py-3.5"
                    >
                      {logo.wordmarkSrc ? (
                        <img
                          src={logo.wordmarkSrc}
                          alt={`${logo.name} logo`}
                          className="h-[20px] w-auto max-w-[110px] object-contain opacity-70 grayscale-[20%] brightness-90"
                        />
                      ) : (
                        <img
                          src={logo.iconSrc}
                          alt={`${logo.name} icon`}
                          className="h-5 w-5 object-contain opacity-70 grayscale-[20%] brightness-90"
                        />
                      )}
                    </div>
                  )),
                )}
              </div>
            </div>
          ) : null}

          <section className="mt-20 border-t border-line pt-12">
            <SectionLabel>01 / Features</SectionLabel>
            <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
              {featureItems.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="bg-ink p-5">
                    <Icon className="text-signal" size={18} aria-hidden />
                    <div className="mt-4 font-mono text-sm font-semibold">
                      {feature.title}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-20">
            <SectionLabel>02 / Usage</SectionLabel>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className={`min-w-0 overflow-hidden ${card}`}>
                <CodeHeader name="before-after.ts" />
                <pre className="overflow-x-auto bg-ink p-5 font-mono text-sm leading-7 text-body">
                  {`import { OpenRedaction } from "openredaction";

const redactor = new OpenRedaction({ redactionMode: "placeholder" });
const input =
  "helpdesk reply: reach me at alice@company.com, mobile 555-123-4567";

const { redacted } = await redactor.detect(input);
console.log(redacted);
// helpdesk reply: reach me at [EMAIL_…], mobile [PHONE_…]`}
                </pre>
              </div>

              <div className={`min-w-0 p-5 sm:p-6 ${card}`}>
                <div className="flex items-center gap-2 font-mono text-sm font-semibold">
                  <TerminalSquare
                    size={16}
                    className="text-signal"
                    aria-hidden
                  />
                  Quick usage
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Install it, import it, and redact before you send anything to
                  an API.
                </p>
                <div className="mt-5 rounded border border-line bg-ink px-3 py-2 font-mono text-sm text-fg">
                  <span className="text-muted">$</span> npm install
                  openredaction
                </div>
                <pre className={`mt-4 ${codeBlock}`}>
                  {`import { OpenRedaction } from "openredaction";

const redactor = new OpenRedaction();
const text = "ticket: user said call me on 555-0199 after lunch";

const { redacted } = await redactor.detect(text);
console.log(redacted);`}
                </pre>
              </div>
            </div>
          </section>
        </section>

        <section
          className={`${container} mt-28 overflow-hidden border-t border-line pt-14`}
        >
          <div className="trust-strip flex w-max items-stretch gap-4 whitespace-nowrap">
            {Array.from({ length: 2 }).flatMap((_, index) =>
              trustStripItems.map((item, itemIndex) => (
                <article
                  key={`${item.name}-${index}`}
                  className={`flex w-[300px] shrink-0 flex-col justify-between p-5 whitespace-normal ${card}`}
                >
                  <p className="text-sm leading-6 text-body">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={`${item.name} portrait`}
                      className="h-10 w-10 rounded border border-line object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-fg">{item.name}</p>
                      <div className="mt-1 flex items-center gap-1.5">
                        {SHOW_TRUST_CARD_LOGOS ? (
                          <img
                            src={trustCardLogos[itemIndex]}
                            alt={`${item.company} logo icon`}
                            className="h-3.5 w-3.5 object-contain opacity-90"
                          />
                        ) : null}
                        <p className="font-mono text-xs text-muted">
                          {item.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              )),
            )}
          </div>
        </section>

        <section className={`${container} mt-28`}>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <div className="min-w-0">
              <SectionLabel>03 / Prevent leaking PII to AI APIs</SectionLabel>
              <h2 className="mt-4 font-mono text-3xl font-semibold tracking-[-0.02em]">
                Redact data before sending it to AI APIs.
              </h2>
              <p className="mt-3 leading-relaxed text-body max-w-xl">
                Keep pasted emails, callback numbers, card details, and account
                references out of prompts and logs.
              </p>
            </div>

            <div className={`min-w-0 overflow-hidden ${card}`}>
              <div className="grid gap-px bg-line sm:grid-cols-2">
                <div className="bg-ink p-5">
                  <SectionLabel>Input</SectionLabel>
                  <p className="mt-3 font-mono text-sm leading-7 text-body">
                    customer pasted: jane.doe@company.com, call back on
                    555-219-0081 before 4
                  </p>
                </div>
                <div className="bg-ink p-5">
                  <SectionLabel>Output</SectionLabel>
                  <p className="mt-3 font-mono text-sm leading-7 text-fg">
                    <RedactedText text="customer pasted: [REDACTED], call back on [REDACTED] before 4" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${container} mt-28`}>
          <div className="border-t border-line pt-10">
            <SectionLabel>04 / Coming soon</SectionLabel>
            <p className="mt-3 text-sm text-muted">
              Working on simple wrappers for common use cases:
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {comingSoonItems.map((item) => (
                <div
                  key={item.title}
                  className={`flex items-start gap-3 p-4 ${card}`}
                >
                  <ComingSoonLogo logo={item.logo} />
                  <div>
                    <p className="font-mono text-xs text-muted">
                      {item.platform}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-fg">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${container} mt-28`}>
          <div className="border-t border-line pt-14 text-center">
            <p className="mx-auto max-w-3xl font-mono text-2xl sm:text-3xl font-semibold leading-snug tracking-[-0.02em] text-fg">
              &ldquo;OpenRedaction gave us a practical, inspectable first layer
              for masking obvious PII before prompts and logs.&rdquo;
            </p>
            <div className="mt-6 flex flex-col items-center">
              <img
                src="https://i.pravatar.cc/112?img=60"
                alt="Samir Q portrait"
                className="h-14 w-14 rounded border border-line object-cover"
              />
              <p className="mt-4 text-sm font-medium text-fg">Samir Q.</p>
              <p className="mt-1 font-mono text-xs text-muted">
                Maintainer, internal AI tooling
              </p>
            </div>
          </div>
        </section>

        <section className={`${container} mt-28`}>
          <div className={`p-5 sm:p-6 lg:p-8 ${card}`}>
            <div className="max-w-2xl">
              <SectionLabel>05 / Alternatives</SectionLabel>
              <h2 className="mt-4 font-mono text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
                OpenRedaction alongside AWS, Presidio, and Google DLP
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A simple Node.js option if you want local redaction, plus common
                managed and Python-based alternatives.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-ink">
              <table className="min-w-[820px] w-full text-left">
                <thead>
                  <tr>
                    {[
                      "Tool",
                      "Type",
                      "Runtime",
                      "Processing",
                      "Detection",
                      "Best fit",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 font-mono text-xs font-normal uppercase tracking-[0.08em] text-muted"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonCards.map((row, index) => (
                    <tr
                      key={row.name}
                      className={index === 0 ? "bg-signal/5" : undefined}
                    >
                      <td
                        className={`px-4 py-4 border-t border-line font-mono text-sm font-semibold ${
                          index === 0 ? "text-signal" : "text-fg"
                        }`}
                      >
                        {row.name}
                      </td>
                      {[
                        row.type,
                        row.runtime,
                        row.processing,
                        row.detection,
                        row.bestFor,
                      ].map((value) => (
                        <td
                          key={value}
                          className="px-4 py-4 border-t border-line text-sm text-body"
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={`${container} mt-28`}>
          <div className={`p-6 sm:p-8 lg:p-10 ${card}`}>
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <SectionLabel>Get started</SectionLabel>
                <h2 className="mt-4 font-mono text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-fg">
                  Use it locally in your app.
                </h2>
                <p className="mt-3 leading-relaxed text-body">
                  Install it, drop it into your request path, and clean prompts,
                  logs, or stored text before it leaves your system.
                </p>
                <div className="mt-5 inline-flex items-center rounded border border-line bg-ink px-4 py-2 font-mono text-sm text-fg">
                  <span className="mr-2 text-muted">$</span>npm install
                  openredaction
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                <TrackedGitHubLink
                  location="home_bottom_cta"
                  className={primaryButton}
                >
                  View on GitHub
                </TrackedGitHubLink>
                <TrackedDocsGettingStartedLink
                  location="home_bottom_cta"
                  className={secondaryButton}
                >
                  Install
                </TrackedDocsGettingStartedLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
