"use client"

import { useEffect, useState } from "react"

const LETTERS = ["F", "O", "R", "G", "E"]
const IN_STAGGER = 85
const IN_DURATION = 720
const HOLD = 700
const LETTERS_IN_TOTAL = IN_STAGGER * (LETTERS.length - 1) + IN_DURATION + HOLD
const OUT_STAGGER = 45
const OUT_DURATION = 440
const CURTAIN_DELAY = LETTERS_IN_TOTAL + 120
const CURTAIN_DURATION = 1050
const ANIM_TOTAL = CURTAIN_DELAY + CURTAIN_DURATION + 150

export const INTRO_DURATION_MS = CURTAIN_DELAY + CURTAIN_DURATION
export const HERO_REVEAL_MS = CURTAIN_DELAY + 120

type Phase = "idle" | "in" | "out" | "done"

type EmberProp = {
  size: number
  left: number
  delay: number
  duration: number
  drift: number
}

export function IntroAnimation({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle")
  const [curtainUp, setCurtainUp] = useState(false)
  const [embers, setEmbers] = useState<EmberProp[]>([])

  useEffect(() => {
    setTimeout(() => {
      setEmbers(Array.from({ length: 12 }, () => ({
        size: 1.2 + Math.random() * 2.8,
        left: 5 + Math.random() * 90,
        delay: Math.random() * 500,
        duration: 1400 + Math.random() * 700,
        drift: (Math.random() - 0.5) * 80,
      })))
    }, 0)
  }, [])

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("in"), 100),
      setTimeout(() => setPhase("out"), LETTERS_IN_TOTAL),
      setTimeout(() => setCurtainUp(true), CURTAIN_DELAY),
      setTimeout(onDone, HERO_REVEAL_MS),
      setTimeout(() => setPhase("done"), ANIM_TOTAL),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  if (phase === "done") return null

  const visible = phase === "in"

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-background" aria-hidden="true">
      <style>{`
        @keyframes glowCool {
          0% {
            text-shadow: 0 0 12px #ff601a, 0 0 25px #d63c0c, 0 0 55px rgba(255, 96, 26, 0.7);
            color: #ff8c3c;
          }
          40% {
            text-shadow: 0 0 8px #ff601a, 0 0 18px #d63c0c;
            color: #ffd8bf;
          }
          100% {
            text-shadow: none;
            color: var(--foreground);
          }
        }
        @keyframes scannerSweep {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 0.65; }
          90% { opacity: 0.65; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes emberRise {
          0% {
            transform: translateY(10px) translateX(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.75;
          }
          90% {
            opacity: 0.75;
          }
          100% {
            transform: translateY(-110vh) translateX(var(--drift)) scale(0.3);
            opacity: 0;
          }
        }
        @keyframes techFlicker {
          0%, 100% { opacity: 0.25; }
          45%, 55% { opacity: 0.25; }
          50% { opacity: 0.65; }
        }
      `}</style>

      <div
        className="absolute inset-x-0 top-0 bg-background"
        style={{
          bottom: curtainUp ? "100%" : "0%",
          transition: curtainUp ? `bottom ${CURTAIN_DURATION}ms cubic-bezier(.76,0,.24,1)` : "none",
          borderBottom: curtainUp ? "2px solid #ff601a" : "1px solid rgba(255, 96, 26, 0)",
          boxShadow: curtainUp ? "0 8px 35px rgba(255, 96, 26, 0.5)" : "none",
        }}
      >
        <div className="forge-grid absolute inset-0 opacity-20" />
        <div
          className="absolute inset-y-0 left-1/2 w-px bg-primary"
          style={{
            opacity: visible ? 0.7 : 0,
            transform: visible ? "scaleY(1)" : "scaleY(0)",
            transition: "transform 900ms cubic-bezier(.16,1,.3,1) 180ms, opacity 300ms ease",
          }}
        />
        <div
          className="absolute left-0 top-1/2 h-px bg-primary"
          style={{
            width: visible ? "100%" : "0%",
            opacity: visible ? 0.5 : 0,
            transition: "width 1000ms cubic-bezier(.16,1,.3,1) 260ms, opacity 300ms ease",
          }}
        />

        {/* Scanner Laser Sweep */}
        {visible && (
          <div
            className="absolute left-0 w-full h-0.5 bg-[linear-gradient(90deg,transparent,var(--primary),transparent)]"
            style={{
              animation: "scannerSweep 1700ms cubic-bezier(.25,1,.5,1) 200ms forwards",
              boxShadow: "0 0 8px var(--primary), 0 0 15px var(--primary)",
            }}
          />
        )}

        {/* Rising embers within intro panel */}
        {visible && embers.map((ember, i) => (
          <div
            key={i}
            className="absolute bottom-0 rounded-full bg-[#ff8c3c]"
            style={{
              left: `${ember.left}%`,
              width: ember.size,
              height: ember.size,
              boxShadow: "0 0 6px #ff601a",
              "--drift": `${ember.drift}px`,
              animation: `emberRise ${ember.duration}ms ease-out ${ember.delay}ms forwards`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex gap-[0.04em]">
          <div
            className="absolute -inset-x-8 -inset-y-6 border-x border-primary/50"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "scaleX(1)" : "scaleX(0.5)",
              transition: "all 700ms cubic-bezier(.16,1,.3,1) 420ms",
            }}
          >
            {visible && (
              <>
                <span className="absolute -left-2 -top-6 font-mono text-[8px] text-primary/65 uppercase tracking-widest animate-[techFlicker_2.2s_infinite]">[SYS_INIT]</span>
                <span className="absolute -right-2 -top-6 font-mono text-[8px] text-primary/65 uppercase tracking-widest animate-[techFlicker_3.1s_infinite]">[0x7F4B]</span>
                <span className="absolute -left-2 -bottom-6 font-mono text-[8px] text-primary/65 uppercase tracking-widest animate-[techFlicker_4.3s_infinite]">[LAT_20.59]</span>
                <span className="absolute -right-2 -bottom-6 font-mono text-[8px] text-primary/65 uppercase tracking-widest animate-[techFlicker_2.7s_infinite]">[LON_78.96]</span>
              </>
            )}
          </div>
          {LETTERS.map((letter, index) => (
            <span
              key={letter}
              className="relative select-none font-sans font-semibold leading-none text-foreground"
              style={{
                fontSize: `clamp(3.75rem, calc((100vw - 64px) / ${LETTERS.length}), 16rem)`,
                letterSpacing: ".02em",
                opacity: visible ? 1 : 0,
                filter: `blur(${phase === "idle" ? 28 : visible ? 0 : 14}px)`,
                transform: `translate3d(0, ${phase === "idle" ? 70 : visible ? 0 : -30}px, 0) scaleY(${phase === "idle" ? 1.6 : visible ? 1 : 0.7})`,
                transition: phase === "out"
                  ? `all ${OUT_DURATION}ms cubic-bezier(.4,0,1,1) ${index * OUT_STAGGER}ms`
                  : visible
                    ? `all ${IN_DURATION}ms cubic-bezier(.16,1,.3,1) ${index * IN_STAGGER}ms`
                    : "none",
                animation: visible ? `glowCool 1400ms cubic-bezier(.16,1,.3,1) ${index * IN_STAGGER}ms forwards` : "none",
              }}
            >
              {letter}
              <span
                className="absolute inset-0 text-primary"
                style={{
                  clipPath: "inset(48% 0 44% 0)",
                  transform: visible ? "translateX(0)" : index % 2 === 0 ? "translateX(-36px)" : "translateX(36px)",
                  transition: `transform 500ms steps(5,end) ${520 + index * 55}ms`,
                }}
              >
                {letter}
              </span>
            </span>
          ))}
          <div
            className="absolute -bottom-12 left-0 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground"
            style={{ opacity: visible ? 1 : 0, transition: "opacity 500ms ease 700ms" }}
          >
            <span>Digital product studio</span>
            <span className="text-primary">India / Worldwide</span>
          </div>
        </div>
      </div>
    </div>
  )
}
