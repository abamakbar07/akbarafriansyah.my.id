import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Moon, Sun } from 'lucide-react'

import { getCollection } from '@/lib/mdx'
import { getProfile } from '@/lib/profile'
import { sortProjects } from '@/lib/projects'

import { Barcode } from './components/barcode'
import { Container } from './components/container'
import { EssayRow } from './components/essay-row'
import { LocalTime } from './components/local-time'
import { ProjectRow } from './components/project-row'
import { SectionHeading } from './components/section-heading'

export default async function Home() {
  const [profile, projects, essays] = await Promise.all([
    getProfile(),
    getCollection('projects'),
    getCollection('essays'),
  ])
  const selectedProjects = sortProjects(projects).slice(0, 4)
  const latestEssays = essays.slice(0, 3)
  const linkedin = profile.socials.find((social) => social.icon === 'linkedin')

  const labelFields = [
    { key: 'Role', value: profile.headline },
    { key: 'Company', value: profile.company },
    { key: 'Program', value: 'Supervisor Development (SDP-11)' },
    { key: 'Base', value: profile.location },
  ]

  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="grid-paper absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <Container className="grid gap-14 pb-20 pt-12 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
          <div className="lg:col-span-7">
            {profile.availability ? (
              <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pl-3 pr-4 text-[0.8125rem] text-muted backdrop-blur">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-go opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-go" />
                </span>
                {profile.availability}
              </p>
            ) : null}

            <h1
              className="mt-8 animate-rise font-display text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-[5.6rem]"
              style={{ animationDelay: '80ms' }}
            >
              Warehouse ops
              <br />
              by day.{' '}
              <span className="relative whitespace-nowrap text-signal">
                Code
              </span>
              <br />
              by night.
            </h1>

            <p
              className="mt-8 max-w-xl animate-rise text-lg leading-relaxed text-muted sm:text-xl"
              style={{ animationDelay: '160ms' }}
            >
              I’m <span className="font-medium text-ink">{profile.shortName}</span> — {profile.headline} at{' '}
              {profile.company}, running SAP MM/WMS flows and nationwide stock takes for Ericsson telecom projects. After
              hours I build the tools that take the manual work out of it.
            </p>

            <div className="mt-10 flex animate-rise flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <Link href="/projects" className="btn-primary group">
                See the work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Get in touch
              </Link>
            </div>
          </div>

          {/* Shipping-label profile card */}
          <div className="flex items-start justify-center lg:col-span-5 lg:justify-end lg:pt-4">
            <article
              aria-label="Profile summary"
              className="w-full max-w-sm animate-rise rounded-[14px] border border-ink bg-surface font-mono text-ink shadow-[8px_8px_0_0_rgb(var(--ink))] transition-transform duration-500 lg:rotate-[1.5deg] lg:hover:rotate-0"
              style={{ animationDelay: '200ms' }}
            >
              <header className="flex items-center justify-between border-b border-ink px-5 py-3">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">Profile · Manifest</span>
                <span className="rounded bg-signal px-1.5 py-0.5 text-[0.625rem] font-semibold text-black">JKT</span>
              </header>
              <div className="border-b border-ink px-5 py-4">
                <p className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Consignee</p>
                <p className="mt-1 font-display text-2xl font-semibold leading-tight tracking-tight">{profile.name}</p>
              </div>
              <dl className="grid grid-cols-2">
                {labelFields.map((field, index) => (
                  <div
                    key={field.key}
                    className={`border-b border-ink px-5 py-3 ${index % 2 === 0 ? 'border-r' : ''}`}
                  >
                    <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">{field.key}</dt>
                    <dd className="mt-1 text-[0.75rem] leading-snug">{field.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex items-center justify-between border-b border-ink px-5 py-3 text-[0.75rem]">
                <span className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Local</span>
                <LocalTime timeZone={profile.timezone} />
              </div>
              <footer className="px-5 pb-4 pt-4">
                <Barcode value={profile.name} className="h-14 w-full" />
                <p className="mt-2 flex justify-between text-[0.625rem] tracking-[0.2em] text-muted">
                  <span>AA-1998-ID</span>
                  <span>3PL · SAP · PY</span>
                </p>
              </footer>
            </article>
          </div>
        </Container>
      </section>

      {/* ───────────────── Metrics ───────────────── */}
      {profile.metrics.length > 0 ? (
        <section aria-label="Highlights" className="border-y border-line bg-surface">
          <Container>
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {profile.metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`py-8 pr-4 lg:py-10 ${index > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${
                    index % 2 === 1 ? 'border-l border-line pl-5 lg:pl-8' : ''
                  } ${index > 1 ? 'border-t border-line lg:border-t-0' : ''}`}
                >
                  <dt className="sr-only">{metric.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                      {metric.value}
                    </span>
                    <span className="mt-2 block max-w-[16rem] text-sm leading-snug text-muted">{metric.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      {/* ───────────────── Selected work ───────────────── */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHeading
            index="01"
            label="Selected work"
            title="Tools built where the spreadsheets were breaking."
            href="/projects"
            linkLabel="All projects"
          />
          <ul className="border-t border-line">
            {selectedProjects.map((project, index) => (
              <ProjectRow key={project.slug} project={project} index={index} />
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────────── Two shifts ───────────────── */}
      {profile.toolkit.length > 0 ? (
        <section className="pt-24 sm:pt-32">
          <Container>
            <SectionHeading
              index="02"
              label="Toolkit"
              title={
                <>
                  Two shifts, one habit: make the system tell the <span className="text-signal">truth</span>.
                </>
              }
            />
            <div className="grid gap-4 md:grid-cols-2">
              {profile.toolkit.map((group, index) => {
                const night = index % 2 === 1
                const Icon = night ? Moon : Sun
                return (
                  <article
                    key={group.title}
                    className={`relative overflow-hidden rounded-2xl border p-7 sm:p-9 ${
                      night
                        ? 'border-[#2c2b28] bg-[#121211] text-[#eceae4]'
                        : 'border-[#d8d4ca] bg-[#fbfaf7] text-[#141413]'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-label opacity-60">
                          {group.caption}
                        </p>
                        <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">{group.title}</h3>
                      </div>
                      <Icon className="h-6 w-6 text-signal" strokeWidth={1.5} aria-hidden />
                    </div>
                    <ul className="mt-10 grid gap-x-6 sm:grid-cols-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className={`flex items-center gap-3 border-t py-3 text-[0.95rem] ${
                            night ? 'border-white/10' : 'border-black/10'
                          }`}
                        >
                          <span aria-hidden className="h-1 w-1 rounded-full bg-signal" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                )
              })}
            </div>
          </Container>
        </section>
      ) : null}

      {/* ───────────────── Track record ───────────────── */}
      {profile.experience.length > 0 ? (
        <section className="pt-24 sm:pt-32">
          <Container>
            <SectionHeading
              index="03"
              label="Track record"
              title="From the warehouse floor toward team leadership."
              href={linkedin?.href}
              linkLabel="Full history on LinkedIn"
            />
            <ol className="border-t border-line">
              {profile.experience.map((entry) => (
                <li key={`${entry.role}-${entry.period}`} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted md:col-span-3 md:pt-1.5">
                    {entry.period}
                  </p>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl font-semibold leading-snug tracking-tight">{entry.role}</h3>
                    <p className="mt-1 text-sm text-muted">{entry.company}</p>
                  </div>
                  <ul className="space-y-2 text-[0.95rem] leading-relaxed text-muted md:col-span-5">
                    {entry.points.map((point) => (
                      <li key={point} className="relative pl-5">
                        <span aria-hidden className="absolute left-0 top-[0.75em] h-px w-2.5 bg-signal" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      {/* ───────────────── Writing ───────────────── */}
      {latestEssays.length > 0 ? (
        <section className="pt-24 sm:pt-32">
          <Container>
            <SectionHeading
              index="04"
              label="Writing"
              title="Notes on logistics, software, and learning in public."
              href="/essays"
              linkLabel="All writing"
            />
            <ul className="border-t border-line">
              {latestEssays.map((essay) => (
                <EssayRow key={essay.slug} essay={essay} />
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* ───────────────── Contact ───────────────── */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-14 text-paper sm:px-14 sm:py-20">
            <div
              aria-hidden
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-signal opacity-90 blur-[2px] sm:h-96 sm:w-96"
            />
            <div className="relative max-w-2xl">
              <p className="label !text-paper/60">
                <span className="text-signal">05</span> / Contact
              </p>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
                Hiring for warehouse or inventory leadership?
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/70">
                Or just want to talk SAP, stock takes, or turning a painful spreadsheet into a small app — my inbox is
                open.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="btn bg-paper text-ink hover:bg-signal hover:text-black"
                >
                  {profile.email}
                </a>
                {linkedin ? (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn border border-paper/25 text-paper hover:border-paper"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
