"use client"

import { ArrowUpRight, Check, Github, Globe, Linkedin, Mail, Menu, MessageCircle, Monitor, Pause, Play, Smartphone, X, Youtube } from "lucide-react"
import type React from "react"
import { useEffect, useRef, useState } from "react"

import { about, experience, profile, research, software, softwareStack, videos } from "@/lib/content"

/**
 * A single scrolling portfolio page in the colours of the YouTube channel
 * art: orange, navy and cream. Motion is kept to one hero sequence plus
 * things that answer the reader: choosing a project, stepping through the
 * research, pausing a moving strip.
 */

const NAV = [
  { id: "work", label: "Work" },
  { id: "videos", label: "Videos" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
]

const KIND = { web: "Web platform", mobile: "Mobile app", desktop: "Desktop app" } as const
const KIND_ICON = { web: Globe, mobile: Smartphone, desktop: Monitor } as const

const btn =
  "inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"

function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid || open ? "bg-paper/95 shadow-[0_1px_0_rgba(0,22,77,0.1)] backdrop-blur" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="/assets/brand/profile.jpg" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full ring-2 ring-navy" />
          <span className="truncate font-display text-lg font-extrabold tracking-tight text-navy">Anjana Rodrigo</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-[15px] font-medium text-navy md:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="underline-offset-8 hover:underline">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href="#contact" onClick={() => setOpen(false)} className="inline-flex h-10 items-center rounded-full bg-navy px-5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5">
            Let&apos;s talk
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full bg-cream text-navy ring-1 ring-navy/15 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label="Sections" className="swap border-t border-navy/10 px-4 pb-4 pt-2 md:hidden">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="flex h-12 items-center border-b border-navy/10 font-display text-xl font-extrabold text-navy last:border-0">
              {n.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="banner on-dark relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-end gap-2 px-5 pt-24 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:gap-6 md:pt-36">
        <div className="pb-4 md:pb-24">
          <p className="rise text-lg font-semibold text-navy sm:text-xl">Hi, I&apos;m Anjana Rodrigo.</p>
          <h1 className="wordmark mt-3 text-[clamp(2.6rem,12.5vw,6.4rem)] md:text-[clamp(2.9rem,8.4vw,6.4rem)]">
            <span className="rise block" style={{ animationDelay: "0.08s" }}>
              Engineering
            </span>
            <span className="rise block" style={{ animationDelay: "0.16s" }}>
              ideas into
            </span>
            <span className="rise wordmark-navy block" style={{ animationDelay: "0.24s" }}>
              digital reality.
            </span>
          </h1>
          <p className="rise mt-7 max-w-xl text-[17px] leading-relaxed text-navy sm:text-lg" style={{ animationDelay: "0.36s" }}>
            {profile.intro}
          </p>
          <div className="rise mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap" style={{ animationDelay: "0.46s" }}>
            <a href="#work" className={`${btn} justify-center bg-navy text-cream`}>
              View projects
            </a>
            <a href="#contact" className={`${btn} justify-center bg-cream text-navy`}>
              Get in touch
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-[min(66vw,430px)] md:mx-0 md:w-full">
          <img src="/assets/brand/profile.jpg" alt="Illustrated portrait of Anjana Rodrigo" width={900} height={900} className="pop portrait block w-full" />
        </div>
      </div>
      {/* What he is, right now */}
      <div className="bg-navy">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-4 text-sm font-medium text-cream sm:gap-x-10 sm:px-8 sm:py-5 sm:text-[15px]">
          {profile.roles.split(" | ").map((r, i) => (
            <li key={r} className="flex items-center gap-2.5">
              <span className="relative grid h-2.5 w-2.5 place-items-center">
                {i < 2 ? <span className="halo absolute inset-0 rounded-full bg-flame" /> : null}
                <span className="relative h-2.5 w-2.5 rounded-full bg-flame" />
              </span>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The stack as a slow strip; hovering pauses it. */
function Stack() {
  const row = [...softwareStack, ...softwareStack]
  return (
    <div className="marquee-box overflow-hidden border-b border-navy/10 bg-cream py-4" aria-label={`Technology: ${softwareStack.join(", ")}`}>
      <ul className="marquee flex w-max gap-10 whitespace-nowrap pl-10 font-display text-xl font-semibold text-navy" aria-hidden>
        {row.map((t, i) => (
          <li key={i} className="flex items-center gap-10">
            {t}
            <span className="h-2 w-2 rounded-full bg-orange" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Chip({ children }: { children: React.ReactNode }) {
  return <p className="inline-flex items-center gap-2 self-start rounded-full bg-cream px-3 py-1.5 text-[13px] font-semibold text-navy">{children}</p>
}

/** Three live cards: what he does now, the path so far, and the channel. */
function Glance() {
  const now = experience.filter((r) => r.period.includes("Present"))
  const path = [...experience, ...experience]
  return (
    <section aria-label="At a glance" className="mx-auto grid max-w-6xl gap-4 px-5 pt-10 sm:gap-5 sm:px-8 sm:pt-20 md:grid-cols-3">
      <div className="bento flex flex-col p-6">
        <Chip>
          <span className="relative grid h-2.5 w-2.5 place-items-center">
            <span className="halo absolute inset-0 rounded-full bg-[#2fb457]" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[#2fb457]" />
          </span>
          Now
        </Chip>
        <ul className="mt-5 space-y-5">
          {now.map((r) => (
            <li key={r.id}>
              <p className="font-display text-2xl font-extrabold tracking-tight text-navy">{r.role}</p>
              <p className="font-semibold text-orange">
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                    {r.org} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  r.org
                )}
              </p>
              <p className="mt-1 line-clamp-3 text-[15px] leading-relaxed text-ink/70">{r.line}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="bento drift-box p-6">
        <Chip>Experience</Chip>
        <div className="fade-y mt-3 h-64 overflow-hidden" aria-hidden>
          <ul className="drift relative ml-1.5 border-l-[1.5px] border-navy/70">
            {path.map((r, i) => (
              <li key={i} className="relative py-3 pl-5">
                <span className="absolute -left-[5px] top-[1.15rem] h-[9px] w-[9px] rounded-full bg-navy" />
                <p className="text-[15px] font-semibold leading-snug text-navy">{r.role}</p>
                <p className="text-sm text-ink/60">
                  {r.org.split(" | ")[0]} | {r.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <a href="#experience" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline-offset-4 hover:underline">
          See all {experience.length} roles
        </a>
      </div>
      <a href={profile.youtube} target="_blank" rel="noreferrer" className="bento group flex flex-col overflow-hidden">
        <div className="p-6 pb-4">
          <Chip>
            <Youtube className="h-4 w-4" />
            YouTube
          </Chip>
          <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy">Experiments, ideas and things I build</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/70">Technology, AI, engineering and creative projects, in short videos.</p>
        </div>
        <div className="banner relative mt-auto flex items-center gap-4 px-6 py-5">
          <img src="/assets/brand/profile.jpg" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full ring-2 ring-navy" />
          <span className="font-display text-lg font-extrabold text-navy">@anjanarodrigoz</span>
          <ArrowUpRight className="ml-auto h-5 w-5 text-navy transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </a>
    </section>
  )
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-7 max-w-2xl sm:mb-14">
      <h2 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg leading-relaxed text-ink/75">{lead}</p> : null}
    </div>
  )
}

function ProjectDetail({ id }: { id: string }) {
  const p = software.find((s) => s.id === id) ?? software[0]
  const Icon = KIND_ICON[p.device]
  return (
    <div key={p.id} className="swap">
      <p className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-sm font-semibold text-navy">
        <Icon className="h-4 w-4" />
        {KIND[p.device]}
      </p>
      <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{p.title}</h3>
      <p className="mt-1 text-sm font-medium text-flame">{p.meta}</p>
      <p className="mt-4 text-[17px] leading-relaxed text-cream/90">{p.line}</p>
      <p className="mt-5 text-[15px] text-cream/70">
        Made for <span className="font-semibold text-cream">{p.who}</span>
      </p>
      {p.does.length ? (
        <ul className="mt-4 space-y-2.5">
          {p.does.map((d) => (
            <li key={d} className="flex items-start gap-3 text-[15px] leading-snug">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange text-cream">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {d}
            </li>
          ))}
        </ul>
      ) : null}
      {p.url || p.links ? (
        <div className="mt-7 flex flex-wrap gap-2.5">
          {p.url ? (
            <a href={p.url} target="_blank" rel="noreferrer" className={`${btn} bg-cream text-navy`}>
              <Globe className="h-4 w-4" /> Website
            </a>
          ) : null}
          {p.links?.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className={`${btn} bg-cream/10 text-cream ring-1 ring-cream/30`}>
              {l.label === "YouTube" ? <Youtube className="h-4 w-4" /> : <Linkedin className="h-4 w-4" />} {l.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Choose a project on the left, read it on the right. On phones each opens in place. */
function Work() {
  const [open, setOpen] = useState(software[0].id)
  const pick = (id: string, row: HTMLElement) => {
    setOpen(id)
    // On phones the panel above closes, so bring the tapped row back under the header.
    if (window.matchMedia("(max-width: 767px)").matches) requestAnimationFrame(() => window.scrollTo({ top: row.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" }))
  }
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-28">
      <Heading title="Work" lead="From my first Android apps to the platform I founded. Choose one to see what it does." />
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
        <ul className="border-t-2 border-navy">
          {software.map((p) => {
            const on = p.id === open
            return (
              <li key={p.id} className="border-b border-navy/15">
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={(e) => pick(p.id, e.currentTarget)}
                  className={`group flex w-full items-center justify-between gap-4 py-4 text-left transition-[padding] duration-300 ${on ? "pl-4" : "hover:pl-2"}`}
                >
                  <span className={`font-display text-[1.35rem] font-extrabold leading-tight tracking-tight sm:text-[1.7rem] ${on ? "text-orange" : "text-navy"}`}>{p.title}</span>
                  <span className="shrink-0 text-sm font-medium text-ink/60">{KIND[p.device]}</span>
                </button>
                {/* Phones: the detail opens under its own row */}
                {on ? (
                  <div className="on-dark mb-5 rounded-3xl bg-navy p-5 text-cream md:hidden">
                    <ProjectDetail id={p.id} />
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
        <div className="hidden md:block">
          <div className="on-dark sticky top-24 min-h-[30rem] rounded-[2rem] bg-navy p-10 text-cream">
            <ProjectDetail id={open} />
          </div>
        </div>
      </div>
    </section>
  )
}

/** One video: the poster until it is pressed, then the YouTube player in its place. */
function VideoCard({ v }: { v: (typeof videos)[number] }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className={`shrink-0 snap-center ${v.tall ? "w-[62vw] max-w-[250px] md:w-auto md:max-w-none" : "w-[86vw] max-w-[520px] md:w-auto md:max-w-none"}`}>
      <div className={`relative overflow-hidden rounded-3xl bg-navy ${v.tall ? "aspect-[9/16]" : "aspect-video"}`}>
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`}
            title={v.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${v.title}`} className="group absolute inset-0 block h-full w-full">
            <img src={v.poster} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-full bg-cream/85 text-navy backdrop-blur transition-colors group-hover:bg-orange group-hover:text-cream">
              <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[15px] font-semibold leading-snug text-navy">{v.title}</figcaption>
    </figure>
  )
}

/** Videos from the channel, as a row of tall cards after the MotionSites "Reelmark" design. Phones swipe sideways. */
function Videos() {
  const [wide, ...tall] = videos
  return (
    <section id="videos" className="overflow-hidden bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-28">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">Videos</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">Short videos of things I build, from my YouTube channel. Press one to play it here.</p>
          </div>
          <a href={profile.youtube} target="_blank" rel="noreferrer" className={`${btn} bg-navy text-cream`}>
            <Youtube className="h-5 w-5" /> Open my channel
          </a>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-[2.15fr_1fr_1fr_1fr] md:items-start md:gap-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          <VideoCard v={wide} />
          {tall.map((v) => (
            <VideoCard key={v.id} v={v} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-28">
        <Heading title="Experience" lead="Mining engineering and software, side by side since 2020." />
        <ol className="relative ml-2 border-l-2 border-navy/20 sm:ml-3">
          {experience.map((r) => {
            const now = r.period.includes("Present")
            return (
              <li key={r.id} className="relative pb-10 pl-6 last:pb-0 sm:pb-12 sm:pl-12">
                <span className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-[3px] border-navy ${now ? "bg-orange" : "bg-paper"}`} />
                <div className="grid gap-x-10 gap-y-2 md:grid-cols-[13rem_1fr]">
                  <p className="pt-1 text-[15px] font-semibold text-orange">{r.period}</p>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{r.role}</h3>
                    <p className="mt-1 font-semibold text-navy/80">
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline decoration-orange decoration-2 underline-offset-4">
                          {r.org} <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        r.org
                      )}
                    </p>
                    <p className="mt-3 max-w-2xl leading-relaxed text-ink/80">{r.line}</p>
                    {r.points ? (
                      <ul className="mt-4 flex max-w-2xl flex-wrap gap-2">
                        {r.points.map((pt) => (
                          <li key={pt} className="rounded-2xl bg-cream px-3.5 py-1.5 text-sm text-navy ring-1 ring-navy/15">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/** The paper, told as its six steps. It walks on its own until the reader takes over. */
function Research() {
  const steps = research.steps
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const seen = useRef(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = setInterval(() => seen.current && setI((v) => (v + 1) % steps.length), 3800)
    return () => clearInterval(t)
  }, [auto, steps.length])
  const pick = (k: number) => {
    setI(k)
    setAuto(false)
  }
  return (
    <section id="research" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-28">
      <Heading title="Research" />
      <div className="grid gap-10 md:grid-cols-[1fr_1.05fr] md:gap-14">
        <div>
          <p className="text-[15px] font-semibold text-orange">{research.detail}</p>
          <h3 className="mt-3 font-display text-[1.35rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2rem]">{research.title}</h3>
          <p className="mt-5 leading-relaxed text-ink/80">{research.line}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink/60">
            {research.authors.map((a, k) => (
              <span key={a} className={a === research.me ? "font-semibold text-navy" : ""}>
                {a}
                {k < research.authors.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
          <a href={research.url} target="_blank" rel="noreferrer" className={`${btn} mt-7 bg-navy text-cream`}>
            Read on IEEE Xplore <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div ref={box} className="rounded-3xl bg-cream p-5 sm:rounded-[2rem] sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-lg font-extrabold text-navy">How we did it</p>
            <button
              type="button"
              onClick={() => setAuto((a) => !a)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-paper px-3.5 text-sm font-semibold text-navy ring-1 ring-navy/15"
            >
              {auto ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {auto ? "Pause" : "Play"}
            </button>
          </div>
          <div role="tablist" aria-label="Research steps" className="mt-5 grid grid-cols-6 gap-1.5">
            {steps.map((s, k) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Step ${k + 1}: ${s.title}`}
                onClick={() => pick(k)}
                className={`h-11 rounded-xl font-display text-lg font-extrabold transition-colors duration-300 ${k === i ? "bg-navy text-cream" : k < i ? "bg-orange/25 text-navy" : "bg-paper text-navy/60 ring-1 ring-navy/10"}`}
              >
                {k + 1}
              </button>
            ))}
          </div>
          <div key={i} className="swap mt-6 min-h-[13rem] sm:min-h-[11rem]" role="tabpanel" aria-live="polite">
            <h4 className="font-display text-3xl font-extrabold tracking-tight text-navy">{steps[i].title}</h4>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/80">{steps[i].line}</p>
          </div>
          <dl className="mt-4 grid gap-4 border-t border-navy/15 pt-5 text-sm sm:grid-cols-3">
            {[
              ["Models", research.models],
              ["Equipment", research.equipment],
              ["Predicted", research.targets],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="font-semibold text-navy">{k as string}</dt>
                <dd className="mt-1 leading-relaxed text-ink/70">{(v as string[]).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="on-dark bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-28 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <img
          src="/assets/about/anjana-orange.jpg"
          alt="Anjana Rodrigo in a navy suit"
          width={1023}
          height={1537}
          loading="lazy"
          className="mx-auto aspect-[4/5] w-full max-w-sm rounded-[2rem] object-cover object-top"
        />
        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">About</h2>
          <p className="mt-6 text-xl leading-relaxed text-cream/90 sm:text-2xl">{about.line}</p>
          <ul className="mt-8 divide-y divide-cream/15 border-y border-cream/15">
            {about.credentials.map((c) => {
              const [what, ...rest] = c.split(" | ")
              return (
                <li key={c} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="font-semibold">{what}</span>
                  <span className="text-[15px] text-cream/65">{rest.join(" | ")}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: "Email", value: profile.email, icon: Mail },
    { href: profile.whatsapp, label: "WhatsApp", value: profile.phone, icon: MessageCircle },
    { href: profile.linkedin, label: "LinkedIn", value: "anjana-rodrigo", icon: Linkedin },
    { href: profile.github, label: "GitHub", value: "anjanarodrigoz", icon: Github },
    { href: profile.youtube, label: "YouTube", value: "@anjanarodrigoz", icon: Youtube },
  ]
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-28">
      <img src="/assets/brand/cover-wide.jpg" alt="Anjana Rodrigo channel banner" width={2048} height={492} loading="lazy" className="w-full rounded-[1.5rem] sm:rounded-[2rem]" />
      <div className="mt-8 grid items-stretch gap-8 md:grid-cols-[1.25fr_1fr] md:gap-10">
        <div className="gradient-card on-dark flex flex-col items-start justify-center rounded-3xl p-7 sm:rounded-[2rem] sm:p-12">
          <h2 className="wordmark text-[clamp(2.4rem,5vw,3.6rem)]">Let&apos;s build something useful.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-navy">Tell me about the process you want to turn into software. I reply fastest on WhatsApp and email.</p>
          <a href={`mailto:${profile.email}`} className={`${btn} mt-7 bg-navy text-cream shadow-[0_12px_24px_-8px_rgba(0,22,77,0.7)]`}>
            Email me
          </a>
        </div>
        <ul className="border-t-2 border-navy">
          {links.map((l) => (
            <li key={l.label} className="border-b border-navy/15">
              <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 py-4 transition-[padding] duration-300 hover:pl-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-cream transition-colors group-hover:bg-orange">
                  <l.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-extrabold text-navy">{l.label}</span>
                  <span className="block truncate text-[15px] text-ink/65">{l.value}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-navy/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-16 text-sm text-ink/55">Anjana Rodrigo | Sri Lanka</p>
    </section>
  )
}

export default function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stack />
        <Glance />
        <Work />
        <Videos />
        <Experience />
        <Research />
        <About />
        <Contact />
      </main>
    </>
  )
}
