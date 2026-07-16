"use client"

import { useCallback, useEffect, useState } from "react"

const steps = [
  { num: "01", title: "Diagnose", desc: "Find the actual constraint", file: "discovery/brief.md", lines: ["problem: fragmented operations", "users: sales + delivery", "constraint: manual handoffs", "outcome: one operating view"] },
  { num: "02", title: "Architect", desc: "Shape the right system", file: "architecture/system.yml", lines: ["frontend: next.js", "api: typed service layer", "data: postgresql", "integrations: crm + email"] },
  { num: "03", title: "Forge", desc: "Build in visible releases", file: "build/release-03.log", lines: ["✓ customer pipeline", "✓ automation rules", "✓ reporting dashboard", "→ stakeholder review"] },
  { num: "04", title: "Launch", desc: "Ship, measure, improve", file: "production/health.json", lines: ["status: operational", "performance: passing", "analytics: connected", "next: growth iteration"] },
  { num: "05", title: "Scale", desc: "Continuous growth & support", file: "growth/backlog.yml", lines: ["uptime: 99.99% operational", "speed: sub-100ms response", "automation: self-healing", "next: phase 02 roadmap"] },
]

export function DevExSection() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)

  const select = useCallback((index: number) => {
    if (index === active) return
    setVisible(false)
    setTimeout(() => { setActive(index); setVisible(true) }, 160)
  }, [active])

  useEffect(() => {
    const timer = setInterval(() => select((active + 1) % steps.length), 3800)
    return () => clearInterval(timer)
  }, [active, select])

  return (
    <section id="process" className="px-6 py-28 md:px-12 lg:px-20 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end"><div><div className="font-mono text-xs uppercase tracking-[0.22em] text-primary">The Forge process</div><h2 className="mt-6 text-balance text-4xl font-medium tracking-[-0.04em] md:text-6xl">Clarity before code. Momentum after.</h2></div><p className="max-w-lg text-sm leading-relaxed text-muted-foreground lg:justify-self-end">Every engagement is structured to reduce risk early, keep decisions visible, and put working software in your hands quickly.</p></div>
        <div className="mt-16 grid border border-border lg:grid-cols-[0.8fr_1.2fr] lg:divide-x lg:divide-border">
          <div className="flex flex-col divide-y divide-border bg-background">{steps.map((step, index) => <button key={step.num} onClick={() => select(index)} data-active={active === index} className={`forge-active-rail flex items-center gap-5 bg-background p-6 text-left transition-[background-color,transform] duration-300 ${active === index ? "bg-card" : "hover:translate-x-1 hover:bg-card"}`}><span className={`font-mono text-xs ${active === index ? "text-primary" : "text-muted-foreground"}`}>{step.num}</span><span><strong className="block text-sm font-medium">{step.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{step.desc}</span></span></button>)}</div>
          <div className="hidden min-h-[390px] bg-card p-10 lg:block">
            <div className="flex items-center justify-between border-b border-border pb-5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"><span>{steps[active].file}</span><span className="flex items-center gap-2"><span className="size-2 bg-primary" /> live artifact</span></div>
            <div className="mt-8 font-mono text-sm leading-8 transition-all duration-200" style={{ opacity: visible ? 1 : 0, filter: visible ? "blur(0)" : "blur(5px)", transform: visible ? "translateY(0)" : "translateY(6px)" }}><div className="text-muted-foreground">{"// Forge delivery system"}</div><div className="mt-4 text-primary">{`stage: ${steps[active].title.toLowerCase()}`}</div>{steps[active].lines.map((line, index) => <div key={line} className="border-b border-border py-2"><span className="mr-4 text-muted-foreground">0{index + 1}</span>{line}</div>)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
