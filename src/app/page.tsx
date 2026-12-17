import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import { Chip, SectionHeading } from "@/components/ui";
import {
  aboutParagraphs,
  cases,
  education,
  experiences,
  navigation,
  profile,
  recruiterNotes,
  signals,
  stackGroups,
} from "@/content/profile";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Nubank" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Praia Grande",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [profile.links.linkedin],
  knowsAbout: [
    "Clojure",
    "Datomic",
    "React",
    "TypeScript",
    "Microservices",
    "High-scale platforms",
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <SiteNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="content">
        {/* ---------- Hero ---------- */}
        <section id="home" className="relative overflow-hidden bg-ink text-white">
          <Image
            src={`${basePath}/paisagem.svg`}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-mint">
              {profile.location}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-grape-light sm:text-xl">
              {profile.headline}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {profile.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#experience"
                className="rounded-full bg-grape px-6 py-3 font-semibold transition-colors hover:bg-grape-light hover:text-ink"
              >
                View experience
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
              >
                LinkedIn
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
              >
                Contact
              </a>
            </div>
            <blockquote className="mt-12 border-l-4 border-mint pl-4 text-lg italic text-white/85">
              “{profile.quote}”
            </blockquote>
          </div>
        </section>

        {/* Signals and section map */}
        <section id="signals" aria-labelledby="signals-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="For recruiters"
            title="Signals in 30 seconds"
            description="The essentials of my journey, without reading the whole page."
          />
          <h3 id="signals-title" className="sr-only">
            Signals panel
          </h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {signals.map((signal) => (
              <li
                key={signal.label}
                className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm"
              >
                <p className="text-3xl font-bold text-grape">{signal.value}</p>
                <p className="mt-1 font-semibold text-ink">{signal.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {signal.detail}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 lg:grid-cols-5">
            <div className="rounded-2xl bg-ink p-6 text-white lg:col-span-3">
              <h3 className="text-lg font-bold">Summary for hiring teams</h3>
              <ul className="mt-4 space-y-3">
                {recruiterNotes.map((note) => (
                  <li key={note} className="flex gap-3 text-white/90">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mint" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
            <nav
              aria-label="Section map"
              className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm lg:col-span-2"
            >
              <h3 className="text-lg font-bold text-ink">Page map</h3>
              <ol className="mt-4 space-y-2">
                {navigation.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-baseline gap-3 rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-grape/5 hover:text-ink"
                    >
                      <span className="text-sm font-bold text-grape">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium group-hover:underline">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <SectionHeading
              eyebrow="Journey"
              title="Experience"
              description="From welcoming the public to high-scale platforms, each step built the next one."
            />
            <ol className="relative space-y-10 border-l-2 border-grape/20 pl-6 sm:pl-10">
              {experiences.map((job) => (
                <li key={`${job.company}-${job.role}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white sm:-left-[47px] ${
                      job.current ? "bg-mint" : "bg-grape"
                    }`}
                  />
                  <article className={job.discreet ? "opacity-75" : undefined}>
                    <p className="text-sm font-semibold uppercase tracking-wide text-grape">
                      {job.period}
                      {job.location ? ` • ${job.location}` : ""}
                      {job.current ? " • current" : ""}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-ink">
                      {job.role}{" "}
                      <span className="font-semibold text-muted">
                        · {job.company}
                      </span>
                    </h3>
                    <p className="mt-2 max-w-3xl leading-relaxed text-muted">
                      {job.description}
                    </p>
                    {job.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {job.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-2.5 text-ink-soft">
                            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-grape" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                    {job.tech.length > 0 && (
                      <ul aria-label={`Technologies at ${job.company}`} className="mt-4 flex flex-wrap gap-2">
                        {job.tech.map((tech) => (
                          <Chip key={tech}>{tech}</Chip>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Stack ---------- */}
        <section id="stack" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Tools"
            title="Stack"
            description="Technologies I work with today or have used in production."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {stackGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
              >
                <h3 className="font-bold text-ink">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Cases ---------- */}
        <section id="cases" className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-mint">
                Impact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Cases
              </h2>
              <p className="mt-3 text-white/75">
                Problem, solution, and impact, with no invented metrics,
                only what is public or shareable.
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {cases.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-white/12 bg-white/5 p-6"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-grape-light">
                    {item.context}
                  </p>
                  <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                  <dl className="mt-4 flex-1 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="font-bold text-mint">Problem</dt>
                      <dd className="mt-1 text-white/85">{item.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-mint">Solution</dt>
                      <dd className="mt-1 text-white/85">{item.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-mint">Impact</dt>
                      <dd className="mt-1 text-white/85">{item.impact}</dd>
                    </div>
                  </dl>
                  <ul aria-label={`Technologies in the ${item.title} case`} className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/90"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About and education */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Who I am" title="About and education" />
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="space-y-4 leading-relaxed text-muted lg:col-span-3">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <blockquote className="border-l-4 border-grape pl-4 text-lg italic text-ink">
                “{profile.quote}”
              </blockquote>
            </div>
            <aside className="h-fit rounded-2xl border border-ink/10 bg-white p-6 shadow-sm lg:col-span-2">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-ink text-xl font-bold text-white"
                >
                  {profile.initials}
                </span>
                <div>
                  <p className="font-bold text-ink">{profile.name}</p>
                  <p className="text-sm text-muted">{profile.role}</p>
                  <p className="text-sm text-muted">{profile.location}</p>
                </div>
              </div>
              <hr className="my-5 border-ink/10" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-grape">
                Education
              </h3>
              <p className="mt-2 font-semibold text-ink">{education.degree}</p>
              <p className="text-sm text-muted">
                {education.school} • {education.period}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {education.detail}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {education.coauthors}
              </p>
              <ul className="mt-4 space-y-2">
                {education.videos.map((video) => (
                  <li key={video.href}>
                    <a
                      href={video.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-grape hover:text-grape"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-grape text-white transition-colors group-hover:bg-ink"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="ml-0.5 h-3.5 w-3.5 fill-current"
                          focusable="false"
                        >
                          <path d="M4 2.5v11l9-5.5z" />
                        </svg>
                      </span>
                      <span>
                        {video.label}
                        <span className="block text-xs font-normal text-muted">
                          Watch on YouTube
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative overflow-hidden bg-ink text-white">
          <Image
            src={`${basePath}/paisagem.svg`}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom opacity-45"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/55" />
          <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Let’s talk?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              The best way to reach me is LinkedIn. I reply there about
              engineering, high-scale platforms, and opportunities.
            </p>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-grape px-8 py-3.5 font-semibold transition-colors hover:bg-grape-light hover:text-ink"
            >
              Connect on LinkedIn
            </a>
            <p className="mt-4 text-sm text-white/70">
              linkedin.com/in/emimuniz • {profile.location}
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-10 pt-2 text-center text-sm text-white/60">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js,
          TypeScript, and Tailwind CSS.
        </p>
      </footer>
    </>
  );
}
