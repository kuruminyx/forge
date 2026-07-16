"use client"

import { useEffect, useRef } from "react"

type Ember = {
  x: number
  y: number
  size: number
  speedY: number
  driftX: number
  life: number
  maxLife: number
}

type GlowBlob = {
  x: number
  y: number
  radius: number
  phase: number
  speed: number
  ampX: number
  ampY: number
}

export function ForgeVisual({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let raf = 0
    let t = 0
    let lastTime = 0

    const embers: Ember[] = []
    const blobs: GlowBlob[] = []
    const EMBER_COUNT = 110

    const initBlobs = () => {
      blobs.length = 0
      // Molten pools drifting near the bottom and right side.
      const defs = [
        { x: 0.82, y: 0.32, r: 0.34, speed: 0.00042, ampX: 0.05, ampY: 0.04 },
        { x: 0.65, y: 0.85, r: 0.42, speed: 0.00031, ampX: 0.07, ampY: 0.03 },
        { x: 0.3, y: 1.02, r: 0.36, speed: 0.00052, ampX: 0.06, ampY: 0.025 },
        { x: 1.02, y: 0.7, r: 0.3, speed: 0.00038, ampX: 0.04, ampY: 0.05 },
      ]
      for (const d of defs) {
        blobs.push({
          x: d.x,
          y: d.y,
          radius: d.r,
          phase: Math.random() * Math.PI * 2,
          speed: d.speed,
          ampX: d.ampX,
          ampY: d.ampY,
        })
      }
    }

    const spawn = (ember?: Ember): Ember => {
      const maxLife = 240 + Math.random() * 260
      const next: Ember = ember ?? ({} as Ember)
      next.x = Math.random() * width * 1.05
      next.y = height + Math.random() * height * 0.3
      next.size = 1.2 + Math.random() * 3
      next.speedY = 0.7 + Math.random() * 1.9
      next.driftX = (Math.random() - 0.5) * 0.9
      next.life = 0
      next.maxLife = maxLife
      return next
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      const s = t / 1000 // seconds

      // Layer 1: slow-drifting molten glow pools.
      for (const blob of blobs) {
        const bx = (blob.x + Math.sin(s * 0.35 + blob.phase) * blob.ampX * 2.2) * width
        const by = (blob.y + Math.cos(s * 0.27 + blob.phase * 1.7) * blob.ampY * 2.2) * height
        const pulse = 0.8 + Math.sin(s * 0.6 + blob.phase * 2.3) * 0.2
        const radius = blob.radius * Math.max(width, height) * pulse
        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, radius)
        grad.addColorStop(0, "rgba(255, 96, 26, 0.2)")
        grad.addColorStop(0.4, "rgba(214, 60, 12, 0.1)")
        grad.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = grad
        ctx.fillRect(bx - radius, by - radius, radius * 2, radius * 2)
      }

      // Layer 2: molten horizon seam near the bottom.
      const seamY = height * 0.94 + Math.sin(s * 0.5) * 10
      const seam = ctx.createLinearGradient(0, seamY - 90, 0, seamY + 60)
      seam.addColorStop(0, "rgba(0,0,0,0)")
      seam.addColorStop(0.55, `rgba(255, 92, 26, ${0.13 + Math.sin(s * 1.1) * 0.05})`)
      seam.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = seam
      ctx.fillRect(0, seamY - 90, width, 150)

      // Layer 3: rising embers.
      for (const ember of embers) {
        ember.life += 1
        ember.y -= ember.speedY
        ember.x += ember.driftX + Math.sin((ember.life + ember.y) * 0.01) * 0.25

        if (ember.life >= ember.maxLife || ember.y < -10) spawn(ember)

        const progress = ember.life / ember.maxLife
        const alpha = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85
        ctx.beginPath()
        ctx.arc(ember.x, ember.y, ember.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 140, 60, ${Math.min(alpha * 1.1, 1).toFixed(3)})`
        ctx.shadowColor = "rgba(255, 92, 26, 1)"
        ctx.shadowBlur = 14
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    const tick = (now: number) => {
      if (lastTime === 0) lastTime = now
      t += now - lastTime
      lastTime = now
      drawFrame()
      raf = requestAnimationFrame(tick)
    }

    let isInitialized = false

    const resizeObserver = new ResizeObserver((entries) => {
      const parent = canvas.parentElement
      if (!parent) return
      const nextWidth = parent.clientWidth
      const nextHeight = parent.clientHeight

      if (nextWidth === width && nextHeight === height) return

      width = nextWidth
      height = nextHeight

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      initBlobs()

      if (width > 0 && height > 0) {
        if (!isInitialized) {
          isInitialized = true
          embers.length = 0
          for (let i = 0; i < EMBER_COUNT; i++) {
            const ember = spawn()
            ember.y = Math.random() * height
            ember.life = Math.random() * ember.maxLife
            embers.push(ember)
          }
        }
        if (reduced) {
          drawFrame()
        }
      }
    })

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    if (!reduced) {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      if (raf) cancelAnimationFrame(raf)
      resizeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
