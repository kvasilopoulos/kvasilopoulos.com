/*
 * CV page: same content, order and look as the PDF (cv/main.tex, AltaCV).
 * Header + Summary full width, Experience on the left, sidebar on the right.
 * On small screens the sidebar goes below Experience.
 */

import * as React from "react"
import { Lato } from "next/font/google"
import { AtSign, CalendarDays, Code, Download, FileText, Github, Link, Linkedin, MapPin, Star } from "lucide-react"
import data from "../../data/data.json"
import { parseBoldText } from "@/lib/parseBoldText"

const lato = Lato({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"] })

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

// "June 2026 - Present" -> "06.2026 – Present", the PDF's date format
const cvDates = (period: string) =>
  period
    .replace(/([A-Z][a-z]+) (\d{4})/g, (_, month, year) => `${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}.${year}`)
    .replace(" - ", " – ")

const bareUrl = (href: string) => href.replace(/^(mailto:|https:\/\/(www\.)?)/, "").replace(/\/$/, "")

const contactIcons = { Email: AtSign, LinkedIn: Linkedin, GitHub: Github, Website: Link }
const contacts = [...data.contact.socialLinks, { name: "Website", href: "https://kvasilopoulos.com" }]

const packages = data.projects.find((p) => "packages" in p)?.packages ?? []
const skillCategories = Array.from(new Set(data.skills.map((s) => s.category)))

const JOURNAL = "Journal of Statistical Software"
const italicJournal = (text: string) => {
  const [before, after] = text.split(JOURNAL)
  return after === undefined ? text : <>{before}<em>{JOURNAL}</em>{after}</>
}

const iconClass = "h-3.5 w-3.5 shrink-0"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 border-b-2 border-[#3B5998] pb-1 text-lg font-bold uppercase leading-snug text-[#3B5998]">{title}</h2>
      {children}
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-4">
      {items.map((text) => (
        <li key={text}>{parseBoldText(text)}</li>
      ))}
    </ul>
  )
}

function CvEvent({ title, org, dates, location, divider, children }: {
  title: string
  org: string
  dates: string
  location: string
  divider: boolean
  children?: React.ReactNode
}) {
  return (
    <div className={divider ? "mt-4 border-t border-dashed border-gray-300 pt-3" : "mt-3 first:mt-0"}>
      <h3 className="text-[16px] leading-snug text-[#2E2E2E]">{title}</h3>
      <p>{org}</p>
      <div className="mb-1.5 flex flex-wrap text-xs leading-[1.4]">
        <span className="flex min-w-[50%] items-center gap-1 whitespace-nowrap pr-1.5"><CalendarDays aria-hidden className={iconClass} />{dates}</span>
        <span className="flex items-center gap-1 whitespace-nowrap"><MapPin aria-hidden className={iconClass} />{location}</span>
      </div>
      {children}
    </div>
  )
}

export default function CVPage() {
  return (
    <div className={`${lato.className} min-h-screen bg-white`} style={{ "--font-heading": lato.style.fontFamily } as React.CSSProperties}>
      {/* PDF compiled from Overleaf */}
      <a
        href="/assets/Kostas_Vasilopoulos_CV.pdf"
        download
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-lg transition-colors hover:bg-gray-800 print:hidden"
      >
        <Download aria-hidden className="h-4 w-4" />
        Download PDF
      </a>

      {/* A4 sheet with the PDF's margins and column widths */}
      <div className="mx-auto w-full max-w-[210mm] bg-white px-5 py-8 text-[13.5px] leading-[1.3] text-[#666666] shadow-lg md:px-[10mm] md:py-[12.5mm] print:p-0 print:shadow-none">
        <header className="mb-6">
          <h1 className="text-[27px] font-bold leading-tight text-[#2E2E2E]">Dr {data.personal.name}</h1>
          <p className="mb-1.5 text-lg font-bold text-[#3B5998]">{data.personal.title}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs font-bold text-[#2E2E2E]">
            <span className="flex items-center gap-1.5"><MapPin aria-hidden className={`${iconClass} text-[#3B5998]`} />{data.personal.location}</span>
            {contacts.map(({ name, href }, i) => {
              const Icon = contactIcons[name as keyof typeof contactIcons]
              return (
                <React.Fragment key={name}>
                  {/* the PDF breaks the line after the email */}
                  {i === 1 && <span aria-hidden className="hidden basis-full md:block" />}
                  <a href={href} className="flex items-center gap-1.5 hover:underline">
                    <Icon aria-hidden className={`${iconClass} text-[#3B5998]`} />
                    {bareUrl(href)}
                  </a>
                </React.Fragment>
              )
            })}
          </div>
        </header>

        <Section title="Summary">
          <p>{parseBoldText(data.personal.cvSummary)}</p>
        </Section>

        <div className="grid gap-x-[12mm] md:grid-cols-[minmax(0,110fr)_minmax(0,68fr)] print:grid-cols-[minmax(0,110fr)_minmax(0,68fr)]">
          <div>
            <Section title="Experience">
              {data.experience.map((exp, i) => (
                <CvEvent
                  key={exp.title + exp.period}
                  title={exp.title}
                  org={exp.cvCompany ?? exp.company}
                  dates={cvDates(exp.period)}
                  location={exp.location}
                  // like the PDF: no line between the two Pfizer roles
                  divider={i > 0 && !(exp.company === "Pfizer" && data.experience[i - 1].company === "Pfizer")}
                >
                  {exp.promoted && <p className="mb-2 italic">{exp.promoted.replace("--", "–")}</p>}
                  <Bullets items={exp.description.map((text) => `${text}.`)} />
                </CvEvent>
              ))}
            </Section>
          </div>

          <div>
            <Section title="Education">
              {data.personal.education.map((edu, i) => (
                <CvEvent key={edu.degree} title={edu.degree} org={edu.school} dates={edu.cvPeriod} location={edu.location} divider={i > 0}>
                  {edu.description && <p>{edu.description}</p>}
                </CvEvent>
              ))}
            </Section>

            {skillCategories.map((category) => (
              <Section key={category} title={category}>
                <Bullets items={data.skills.filter((s) => s.category === category).map((s) => s.name)} />
              </Section>
            ))}

            <Section title="Selected Publications">
              <ul className="space-y-2">
                {data.publications.map((pub) => (
                  <li key={pub.title} className="flex gap-1.5">
                    <FileText aria-hidden className={`${iconClass} mt-0.5`} />
                    <span className="min-w-0">
                      {pub.authors} ({pub.year}). {pub.title}. <em>{pub.journal}</em>
                      {pub.volume && `, ${pub.volume}`}
                      {pub.pages && `, ${pub.pages}`}.
                      {pub.url && <> <a href={pub.url} className="hover:underline">{pub.url.replace("https://doi.org/", "doi:")}</a></>}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Software Contributions">
              <ul className="mb-3 space-y-2">
                {packages.map((pkg) => (
                  <li key={pkg.name} className="flex gap-1.5">
                    <Code aria-hidden className={`${iconClass} mt-0.5`} />
                    <span className="min-w-0"><a href={pkg.url} className="font-bold text-[#3B5998] hover:underline">{pkg.name}</a>: {italicJournal(pkg.description)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs">
                <Download aria-hidden className="mr-1 inline h-3 w-3" />
                Collective downloads exceed 100,000. The complete package list is available at:{" "}
                <a href="https://kvasilopoulos.r-universe.dev/packages" className="text-[#3B5998] hover:underline">r-universe</a>
              </p>
            </Section>

            <Section title="Awards & Achievements">
              <ul className="space-y-2">
                {data.awards.map((award) => (
                  <li key={award.title} className="flex items-center gap-4">
                    <Star aria-hidden className="h-5 w-5 shrink-0 text-[#3B5998]" />
                    <div>
                      <p className="text-[#2E2E2E]">{award.title}</p>
                      <p>{[award.description, award.institution, award.period?.replace("-", "–")].filter(Boolean).join(", ")}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>
      </div>
    </div>
  )
}
