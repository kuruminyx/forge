"use client"

import { useCallback, useEffect, useState } from "react"
import { ArrowUpRight, Check, CircuitBoard, Code2, Gauge, Layers3, Workflow } from "lucide-react"
import { DevExSection } from "@/components/devex-section"
import { ForgeVisual } from "@/components/forge-visual"
import { IntroAnimation, HERO_REVEAL_MS } from "@/components/intro-animation"
import { MobileNav } from "@/components/mobile-nav"
import { RevealText } from "@/components/reveal-text"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { StackingAgentCards } from "@/components/stacking-agent-cards"

const capabilities = [
  { icon: Layers3, number: "01", title: "Micro-SaaS products", text: "Focused software products shaped around a sharp problem, validated quickly, and built to scale without needless complexity." },
  { icon: Workflow, number: "02", title: "Business automation", text: "Connected workflows that remove repetitive operations, reduce handoffs, and keep your business moving without manual chasing." },
  { icon: CircuitBoard, number: "03", title: "Custom CRM systems", text: "Purpose-built operating systems for your sales, delivery, customer data, and reporting — fitted to the way your team works." },
  { icon: Gauge, number: "04", title: "High-performance websites", text: "Fast, conversion-minded websites with strong technical SEO, clean content structure, and room to grow." },
]

const stack = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Vercel", "REST APIs", "Automation", "Technical SEO"]

export default function ForgePage() {
  const [heroReady, setHeroReady] = useState(false)
  const [visualReady, setVisualReady] = useState(false)
  const handleIntroDone = useCallback(() => setHeroReady(true), [])

  useEffect(() => {
    const timer = setTimeout(() => setVisualReady(true), HERO_REVEAL_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <IntroAnimation onDone={handleIntroDone} />
      <MobileNav />

      <section className="relative flex min-h-screen items-end overflow-hidden border-b border-border px-6 pb-12 pt-28 md:px-12 md:pb-16 lg:px-20">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ opacity: visualReady ? 1 : 0, transition: "opacity 1400ms ease" }}
        >
          <ForgeVisual className="absolute inset-0 size-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--background)_82%,transparent)_0%,color-mix(in_oklab,var(--background)_45%,transparent)_45%,transparent_100%)]" aria-hidden="true" />
        <div className="forge-grid absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-foreground"
              style={{ opacity: heroReady ? 1 : 0, transition: "opacity 700ms ease" }}>
              <span className="size-2 bg-primary" /> Digital product studio / India
            </div>
            <h1 className="max-w-5xl text-balance text-6xl font-medium leading-[0.92] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-9xl"
              style={{ opacity: heroReady ? 1 : 0, filter: heroReady ? "blur(0)" : "blur(20px)", transform: heroReady ? "translateY(0)" : "translateY(30px)", transition: "all 1s cubic-bezier(.16,1,.3,1)" }}>
              We forge software that runs your business.
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
              style={{ opacity: heroReady ? 1 : 0, transition: "opacity 800ms ease 180ms" }}>
              Micro-SaaS tools, automation, CRMs, and websites — engineered in India, built for the world.
            </p>
          </div>

          <div className="border-l border-border pl-6" style={{ opacity: visualReady ? 1 : 0, transform: visualReady ? "translateY(0)" : "translateY(20px)", transition: "all 900ms ease" }}>
            <div className="mb-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <span>Forge / capabilities</span><span>2026</span>
            </div>
            <div className="flex flex-col gap-3">
              {["Product engineering", "Systems automation", "Web + growth"].map((item, index) => (
                <div key={item} className="flex items-center justify-between border-t border-border py-3 text-sm">
                  <span>{item}</span><span className="font-mono text-xs text-primary">0{index + 1}</span>
                </div>
              ))}
            </div>
            <a href="mailto:theforgein@proton.me?subject=Project%20inquiry" className="mt-8 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
              Start a project <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="capabilities" className="px-6 py-28 md:px-12 lg:px-20 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-primary">What we build</div>
            <RevealText className="max-w-4xl text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">
              {"Digital products, built like they matter."}
            </RevealText>
          </div>
          <div className="mt-20 grid border-l border-t border-border md:grid-cols-2">
            {capabilities.map(({ icon: Icon, number, title, text }, index) => (
              <RevealOnScroll key={title} delay={index * 90} className="h-full">
                <article className="forge-lift group min-h-72 border-b border-r border-border p-7 hover:bg-card md:p-10">
                  <div className="flex items-start justify-between"><Icon className="size-6 text-primary transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true" /><span className="font-mono text-xs text-muted-foreground">{number}</span></div>
                  <h2 className="mt-16 text-2xl font-medium tracking-tight">{title}</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="border-y border-border bg-card px-6 py-28 md:px-12 lg:px-20 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
            <RevealText className="text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">{"Systems forged for the real work."}</RevealText>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground lg:justify-self-end">We do not sell generic transformation decks. We understand the bottleneck, design the right system, and ship working software your team can own.</p>
          </div>
          <StackingAgentCards />
        </div>
      </section>

      <DevExSection />

      <section id="standards" className="border-y border-border px-6 py-28 md:px-12 lg:px-20 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-primary">Engineering standard</div>
            <h2 className="mt-6 max-w-xl text-balance text-4xl font-medium leading-tight tracking-[-0.04em] md:text-6xl">Built to survive the next version of your business.</h2>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2">
            {["Clear architecture", "Fast by default", "Secure foundations", "Measurable outcomes", "Maintainable code", "SEO-ready delivery"].map((item, index) => (
              <RevealOnScroll key={item} delay={index * 70} className="h-full">
                <div className="forge-lift flex h-full items-center gap-3 bg-background p-5 text-sm hover:bg-card"><Check className="size-4 text-primary" aria-hidden="true" />{item}</div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-5" aria-label="Technology stack">
        <div className="flex w-max animate-[marqueeLeft_28s_linear_infinite]">
          {[...stack, ...stack, ...stack].map((item, index) => <div key={`${item}-${index}`} className="flex items-center gap-5 border-r border-border px-8 font-mono text-xs uppercase tracking-widest text-muted-foreground"><Code2 className="size-4 text-primary" />{item}</div>)}
        </div>
      </section>

      <section id="engagements" className="border-y border-border bg-card px-6 py-28 md:px-12 lg:px-20 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-primary">Ways to work together</div>
          <div className="mt-12 grid gap-px bg-border lg:grid-cols-3">
            {[
              ["01", "Product sprint", "Turn a clear opportunity into a tested product direction, clickable system, and build roadmap."],
              ["02", "Build partnership", "A focused product team to design, engineer, and launch your software from end to end."],
              ["03", "Growth retainer", "Ongoing website, SEO, conversion, and automation improvements after the first release."],
            ].map(([number, title, text], index) => (
              <RevealOnScroll key={title} delay={index * 110} className="h-full">
                <article className="forge-lift h-full bg-background p-8 hover:bg-secondary md:p-10"><span className="font-mono text-xs text-primary">{number}</span><h2 className="mt-16 text-2xl font-medium">{title}</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p></article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative px-6 py-32 md:px-12 lg:px-20 lg:py-44">
        <div className="forge-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <RevealOnScroll className="relative mx-auto max-w-7xl">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-primary">Have something worth building?</div>
          <h2 className="mt-8 max-w-5xl text-balance text-5xl font-medium leading-[0.95] tracking-[-0.05em] md:text-8xl">Bring us the problem. We&apos;ll forge the system.</h2>
          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a href="mailto:theforgein@proton.me?subject=Let%27s%20build%20with%20Forge" className="forge-arrow inline-flex w-fit items-center gap-2 bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-1">theforgein@proton.me <ArrowUpRight className="size-4" aria-hidden="true" /></a>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">India / working worldwide</span>
          </div>
        </RevealOnScroll>
      </section>

      <footer className="border-t border-border px-6 py-8 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href="#" className="text-lg font-semibold tracking-[-0.03em]">FORGE<span className="text-primary">.</span></a>
          <div className="flex flex-wrap gap-6 text-xs text-muted-foreground"><a href="#capabilities">Capabilities</a><a href="#work">Work</a><a href="#process">Process</a><a href="https://forgeteam.in">forgeteam.in</a></div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">© 2026 Forge, India</span>
        </div>
      </footer>
    </main>
  )
}
