import { Header } from "@/components/Header";
import { InquiryForm } from "@/components/InquiryForm";
import { PayPalPlaybookButton } from "@/components/PayPalPlaybookButton";

const LINKEDIN_URL = "https://www.linkedin.com/in/jack-ciesielski-35ba2952";

const HIGHLIGHTS = [
  "50-State SERFF Filings",
  "Florida I-File",
  "Interstate Compact (IIPRC)",
  "Life, Health & Disability",
  "Flexible Project or Retainer Support",
];

const SERVICES = [
  {
    title: "SERFF, Florida I-File & State DOI Filings",
    body: "End-to-end 50-state product, form, and rate filings for life, health, supplemental health, and disability lines, including Florida I-File submissions and managing state DOI objections through approval.",
  },
  {
    title: "Interstate Compact (IIPRC) Filings",
    body: "Multi-state product filings under Interstate Insurance Product Regulation Commission uniform standards to streamline approvals.",
  },
  {
    title: "Policy Form Drafting & Plain Language",
    body: "Drafting and revising policies, certificates, riders, endorsements, and disclosures to meet state plain language and readability requirements.",
  },
  {
    title: "Advertising & Marketing Compliance",
    body: "Regulatory review of brochures, websites, and solicitation materials, plus state advertising filings where required.",
  },
  {
    title: "50-State Regulatory Research & Market Entry",
    body: "Statutory and regulatory research, state benefit mandate analysis, and filing roadmaps for new product launches.",
  },
];

const AUDIENCES = [
  {
    title: "Smaller & regional carriers",
    body: "Product and compliance teams that need experienced filing capacity for life, health, supplemental health, and disability lines.",
  },
  {
    title: "TPAs",
    body: "Administrators supporting carrier partners with form, advertising, and state filing work that must stay aligned with DOI requirements.",
  },
  {
    title: "MGAs",
    body: "Managing general agents bringing products to market and needing a clear path through SERFF, Florida I-File, Compact, and state-specific filings.",
  },
  {
    title: "Insurtechs",
    body: "Newer market entrants that need senior regulatory filing support without building a full in-house filing department.",
  },
  {
    title: "In-house compliance teams",
    body: "Internal teams that need project-based or fractional support for overflow filings, new launches, or multi-state expansions.",
  },
];

const EXPERIENCE = [
  {
    period: "2026–Present",
    role: "Independent Insurance Rate & Regulatory Filing Consultant",
    org: "Independent practice",
  },
  {
    period: "2019–2026",
    role: "Product Analyst",
    org: "Wellfleet Insurance Company",
  },
  {
    period: "2017–2019",
    role: "Manager, Regulatory Compliance",
    org: "Remedy Partners, LLC",
  },
  {
    period: "1998–2017",
    role: "Senior Consultant / Product & Regulatory Approval Manager",
    org: "Aetna Life Insurance Company",
  },
  {
    period: "1990–1998",
    role: "Product Development & State Filings",
    org: "New York Life Insurance Company / NYLCARE",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Scope & Filing Review",
    body: "Align on states, product line, timeline, and filing requirements.",
  },
  {
    number: "02",
    title: "Drafting, Research & Filing",
    body: "Prepare compliant forms, research state mandates, and submit via SERFF, Florida I-File, or IIPRC.",
  },
  {
    number: "03",
    title: "Objection Resolution Through Approval",
    body: "Track state examiner feedback and shepherd filings to final approval.",
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-3 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <Header />

      <main id="main">
        <section className="bg-navy text-ivory">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:py-24">
            <div>
              <p className="section-kicker text-brass-soft">
                Independent consulting practice
              </p>
              <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-[3.35rem]">
                Life, Health & Disability Insurance Regulatory Compliance &
                Filing Consultant
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/80">
                Jack Ciesielski helps carriers, TPAs, MGAs, and insurtechs get
                products approved faster across all 50 states. He provides
                experienced, project-based and fractional SERFF, Florida I-File,
                and state regulatory filing support for life, health,
                supplemental health, and disability products.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center border border-brass-soft bg-brass px-5 py-3 text-sm font-semibold tracking-wide text-navy-deep transition hover:bg-brass-soft"
                >
                  Request a Consultation
                </a>
                <a
                  href="/Jack_Ciesielski_SERFF_Florida_IFile_Readiness_Checklist_FREE.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-ivory/20 px-5 py-3 text-sm font-medium tracking-wide text-ivory/80 transition hover:border-ivory/40 hover:text-ivory"
                >
                  Download Free 2-Page Checklist
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-ivory/30 px-5 py-3 text-sm font-semibold tracking-wide text-ivory transition hover:border-ivory hover:bg-white/5"
                >
                  Connect on LinkedIn
                </a>
              </div>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-ivory/70">
                <a
                  href="#resources"
                  className="underline decoration-brass-soft/60 underline-offset-4 transition hover:text-ivory"
                >
                  Filing Guides: Free 2-Page SERFF & Florida I-File Readiness
                  Checklist + 10-Page Playbook ($39) — View Guides →
                </a>
              </p>
            </div>

            <aside className="border border-white/15 bg-navy-mid/60 p-6 lg:mt-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
                Practice focus
              </p>
              <p className="mt-4 font-serif text-2xl leading-snug">
                Senior filing support without full-time overhead.
              </p>
              <p className="mt-4 text-sm leading-7 text-ivory/75">
                Engagements are structured around the filing itself: state
                requirements, form language, submission, and examiner
                correspondence through approval.
              </p>
              <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                <div>
                  <dt className="text-ivory/55">Lines of business</dt>
                  <dd className="mt-1 text-ivory">
                    Life, health, supplemental health, and disability
                  </dd>
                </div>
                <div>
                  <dt className="text-ivory/55">Filing channels</dt>
                  <dd className="mt-1 text-ivory">
                    SERFF, Florida I-File, and the Interstate Compact
                  </dd>
                </div>
                <div>
                  <dt className="text-ivory/55">Engagement style</dt>
                  <dd className="mt-1 text-ivory">
                    Per filing, hourly, or ongoing retainer
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="border-t border-white/10 bg-navy-deep">
            <p className="mx-auto max-w-6xl px-5 py-5 text-center text-sm tracking-wide text-ivory/85 sm:px-8">
              {HIGHLIGHTS.join("  ·  ")}
            </p>
          </div>
        </section>

        <section id="services" className="border-b border-line bg-ivory">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <p className="section-kicker">Services</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl text-navy sm:text-4xl">
              Regulatory filing support for product approval
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate">
              Work is scoped to the filing, the states involved, and the
              internal capacity of the team requesting support.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
              {SERVICES.map((service, index) => (
                <article
                  key={service.title}
                  className={`border border-line bg-paper p-6 ${
                    index < 3 ? "xl:col-span-2" : "xl:col-span-3"
                  }`}
                >
                  <div className="mb-4 h-px w-10 bg-brass" />
                  <h3 className="font-serif text-xl text-navy">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{service.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <p className="section-kicker">Who I work with</p>
            <h2 className="mt-3 max-w-3xl font-serif text-3xl text-navy sm:text-4xl">
              Senior filing capacity for teams that need it on a project or
              fractional basis
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate">
              Smaller and regional carriers, TPAs, MGAs, insurtechs, and
              in-house compliance teams needing senior filing capacity without
              full-time overhead.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
              {AUDIENCES.map((audience, index) => (
                <article
                  key={audience.title}
                  className={`border border-line bg-ivory p-6 ${
                    index < 3 ? "xl:col-span-2" : "xl:col-span-3"
                  }`}
                >
                  <h3 className="font-serif text-xl text-navy">{audience.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{audience.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-b border-line bg-ivory">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-20">
            <div>
              <p className="section-kicker">Experience & credentials</p>
              <h2 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">
                Over three decades in life, health, and disability insurance
              </h2>
              <p className="mt-4 text-base leading-7 text-slate">
                Over three decades in life, health, and disability insurance
                product development and regulatory compliance.
              </p>
              <div className="mt-8 border border-line bg-paper p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
                  Education
                </p>
                <p className="mt-3 font-serif text-xl text-navy">
                  BS in Business Administration
                </p>
                <p className="mt-1 text-sm text-slate">University of Scranton</p>
              </div>
            </div>

            <ol className="space-y-0 border-l border-line-strong">
              {EXPERIENCE.map((item) => (
                <li key={`${item.period}-${item.org}`} className="relative pb-8 pl-6 last:pb-0">
                  <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-brass" />
                  <p className="text-xs font-semibold tracking-[0.14em] text-brass uppercase">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-navy">{item.role}</h3>
                  <p className="mt-1 text-sm text-slate">{item.org}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="how-it-works" className="border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <p className="section-kicker">How it works</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl text-navy sm:text-4xl">
              A clear path from filing scope to approval
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate">
              Engagements can be arranged per filing, hourly, or as an ongoing
              retainer, depending on the volume and duration of the work.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate">
              Jack works either inside the client&apos;s existing SERFF or
              Florida I-File account as an authorized user, or delivers
              submission-ready packages for the client&apos;s internal team. The
              client covers NAIC and state filing fees directly.
            </p>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {STEPS.map((step) => (
                <article key={step.number} className="border border-line bg-ivory p-6">
                  <p className="font-serif text-3xl text-brass">{step.number}</p>
                  <h3 className="mt-4 font-serif text-xl text-navy">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="resources" className="border-b border-line bg-ivory">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <p className="section-kicker">Filing Guides & Resources</p>
            <h2 className="mt-3 max-w-3xl font-serif text-3xl text-navy sm:text-4xl">
              Practical checklists and playbooks for product filings
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate">
              Use these filing guides to prepare SERFF, Florida I-File, and
              Interstate Compact submissions before examiner review.
            </p>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <article className="flex h-full flex-col border border-line bg-paper p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
                  Free · 2-Page PDF
                </p>
                <h3 className="mt-4 font-serif text-2xl text-navy">
                  50-State Product Filing Readiness Checklist
                </h3>
                <p className="mt-2 text-sm font-semibold text-navy">
                  SERFF, Florida OIR I-File & Interstate Compact (IIPRC)
                </p>
                <p className="mt-4 text-sm leading-7 text-slate">
                  Practical pre-submission QA checklist covering filing channel
                  strategy, policy forms and plain language and readability
                  requirements, workplace voluntary & supplemental health
                  watchouts (including hospital indemnity HSA compatibility),
                  and examiner objection readiness.
                </p>
                <div className="mt-auto pt-6">
                  <a
                    href="/Jack_Ciesielski_SERFF_Florida_IFile_Readiness_Checklist_FREE.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-navy bg-navy px-5 py-3 text-sm font-semibold tracking-wide text-ivory transition hover:bg-navy-mid"
                  >
                    Download Free Checklist (PDF)
                  </a>
                </div>
              </article>

              <article className="flex h-full flex-col border border-line bg-paper p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
                  $39 · 10-Page PDF Toolkit
                </p>
                <h3 className="mt-4 font-serif text-2xl text-navy">
                  The Practical Playbook for Life, Health & Supplemental Product
                  Filings
                </h3>
                <p className="mt-2 text-sm font-semibold text-navy">
                  SERFF, Florida I-File, Interstate Compact & DOI Examiner
                  Objections
                </p>
                <p className="mt-4 text-sm leading-7 text-slate">
                  10-page operational playbook and template kit covering
                  multi-state rollout sequencing, clean package anatomy, plain
                  language and readability before/after rewrites, voluntary &
                  supplemental health (accident, critical illness, hospital
                  indemnity & HSA compatibility), state DOI examiner objection
                  workflows, and 3 reusable operational templates.
                </p>
                <p className="mt-4 text-sm leading-6 text-slate">
                  Delivered as a PDF by email after PayPal checkout.
                </p>
                <div className="mt-auto">
                  <PayPalPlaybookButton />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-ivory">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:py-20">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">
                Request a consultation
              </h2>
              <p className="mt-4 text-base leading-7 text-slate">
                Share the product line, states involved, and the filing support
                you need. Inquiries are reviewed and followed up by email.
              </p>
              <div className="mt-8 border border-line bg-paper p-5">
                <p className="text-sm font-semibold text-navy">LinkedIn</p>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-navy underline decoration-brass underline-offset-4 hover:text-navy-mid"
                >
                  linkedin.com/in/jack-ciesielski-35ba2952
                </a>
                <p className="mt-4 text-sm leading-6 text-slate">
                  For a direct professional introduction, connect on LinkedIn or
                  use the inquiry form.
                </p>
              </div>
            </div>

            <div className="border border-line bg-paper p-6 sm:p-8">
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-navy text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-serif text-lg">Jack Ciesielski</p>
            <p className="mt-1 text-sm text-ivory/70">
              Life, Health & Disability Insurance Regulatory Compliance & Filing
              Consultant
            </p>
          </div>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ivory/80 underline decoration-brass-soft underline-offset-4 hover:text-ivory"
          >
            Connect on LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
