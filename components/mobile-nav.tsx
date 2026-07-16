"use client"

import { useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"

const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Standards", href: "#standards" },
]

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12 lg:px-20" aria-label="Main navigation">
        <a href="#" className="text-lg font-semibold tracking-[-0.03em]" onClick={() => setOpen(false)}>FORGE<span className="text-primary">.</span></a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => <a key={link.label} href={link.href} className="text-xs text-muted-foreground transition-colors hover:text-foreground">{link.label}</a>)}
        </div>
        <a href="mailto:theforgein@proton.me?subject=Project%20inquiry" className="hidden items-center gap-2 bg-primary px-4 py-2 text-xs font-medium text-primary-foreground md:inline-flex">Start a project <ArrowUpRight className="size-4" aria-hidden="true" /></a>
        <button type="button" className="inline-flex size-10 items-center justify-center md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1">{links.map((link) => <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="border-b border-border py-4 text-sm">{link.label}</a>)}<a href="mailto:theforgein@proton.me?subject=Project%20inquiry" className="mt-4 inline-flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-medium text-primary-foreground">Start a project <ArrowUpRight className="size-4" /></a></div>
        </div>
      )}
    </header>
  )
}
