"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  { label: "MICRO-SAAS", title: "A focused product, not a feature pile.", desc: "From product logic and subscriptions to onboarding and analytics, we build the full system around one valuable job.", details: ["Product strategy", "Full-stack build", "Launch systems"], code: "SAAS / 01" },
  { label: "AUTOMATION", title: "Operations that move without chasing.", desc: "We connect forms, inboxes, databases, APIs, and internal tools into dependable flows with clear ownership and visibility.", details: ["Workflow mapping", "API integration", "Admin controls"], code: "AUTO / 02" },
  { label: "CUSTOM CRM", title: "Your process, turned into software.", desc: "A clean source of truth for leads, customers, projects, tasks, documents, and reporting — without fighting a generic CRM.", details: ["Role-based access", "Custom pipelines", "Business reporting"], code: "CRM / 03" },
  { label: "WEB + GROWTH", title: "Fast websites engineered to convert.", desc: "Premium web experiences backed by technical SEO, analytics, content systems, and ongoing conversion improvement.", details: ["Performance", "Technical SEO", "Growth iteration"], code: "WEB / 04" },
]

const STICKY_TOP = 82
const STICKY_STEP = 14

export function StackingAgentCards() {
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const [depth, setDepth] = useState(projects.map(() => 0))

  useEffect(() => {
    const update = () => setDepth(projects.map((_, i) => projects.slice(i + 1).reduce((count, __, offset) => {
      const index = i + offset + 1
      const rect = refs.current[index]?.getBoundingClientRect()
      return count + (rect && rect.top <= STICKY_TOP + index * STICKY_STEP + 2 ? 1 : 0)
    }, 0)))
    window.addEventListener("scroll", update, { passive: true })
    update()
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <div className="flex flex-col [perspective:1400px]">
      {projects.map((project, index) => (
        <div key={project.label} ref={(element) => { refs.current[index] = element }} className="sticky mb-4" style={{ top: STICKY_TOP + index * STICKY_STEP, zIndex: 10 + index }}>
          <article className="group relative overflow-hidden border border-border bg-background transition-[transform,border-color,box-shadow] duration-700 ease-out hover:border-primary/60 hover:shadow-[0_18px_70px_color-mix(in_oklab,var(--primary)_8%,transparent)]" style={{ transform: `scale(${1 - depth[index] * 0.025}) translateY(${depth[index] * 7}px)`, transformOrigin: "top center" }}>
            <div className="forge-grid absolute inset-0 opacity-25" aria-hidden="true" />
            <div className="relative grid min-h-[410px] lg:grid-cols-[1.25fr_0.75fr]">
              <div className="flex flex-col justify-between p-7 md:p-10 lg:p-14">
                <div className="flex items-start justify-between"><span className="font-mono text-xs tracking-[0.2em] text-primary">{project.label}</span><span className="font-mono text-xs text-muted-foreground">{project.code}</span></div>
                <div className="mt-24"><h3 className="max-w-2xl text-balance text-3xl font-medium tracking-[-0.03em] md:text-5xl">{project.title}</h3><p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">{project.desc}</p></div>
              </div>
              <div className="flex flex-col justify-end border-t border-border bg-card/80 p-7 lg:border-l lg:border-t-0 lg:p-10">
                <div className="flex flex-col gap-0">{project.details.map((detail, detailIndex) => <div key={detail} className="flex items-center justify-between border-t border-border py-4 text-sm"><span>{detail}</span><span className="font-mono text-xs text-primary">0{detailIndex + 1}</span></div>)}</div>
                <a href="mailto:theforgein@proton.me?subject=Forge%20project" className="forge-arrow mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">Discuss this build <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}
