"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Sparkles, ArrowRight, MoveHorizontal } from "lucide-react"

function BeforeAfter() {
  const [pos, setPos] = useState(55)
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(el.getBoundingClientRect().width)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const move = (clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(4, Math.min(96, pct)))
  }

  return (
    <div
      ref={ref}
      className="group relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      {/* After (finished) */}
      <Image
        src="/images/sunroom-exterior.png"
        alt="Completed sunroom addition with fresh siding in Albany, NY"
        fill
        priority
        className="object-cover"
      />
      <span className="absolute right-3 top-3 z-10 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
        After
      </span>

      {/* Before (framing) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <div className="relative h-full" style={{ width: width ? `${width}px` : "100%" }}>
          <Image
            src="/images/addition-framing.png"
            alt="Same addition during framing and weatherproofing"
            fill
            className="object-cover"
          />
        </div>
        <span className="absolute left-3 top-3 z-10 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
          Before
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-20 w-0.5 bg-primary"
        style={{ left: `${pos}%` }}
      >
        <button
          type="button"
          aria-label="Drag to compare before and after"
          onMouseDown={() => (dragging.current = true)}
          className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-primary bg-background text-primary shadow-lg"
        >
          <MoveHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36">
      {/* subtle grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Elite General Contracting in Albany, NY
          </span>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            Build with Certainty.{" "}
            <span className="text-primary">Invest in Real Returns.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Premium residential and commercial construction across the Capital Region.
            Delivering institutional-grade craftsmanship with absolute financial clarity.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#estimate"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:brightness-110 active:scale-95"
            >
              Launch Estimate Wizard
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-secondary active:scale-95"
            >
              View Local Projects
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { n: "120+", l: "Projects Delivered" },
              { n: "5.0", l: "Local Rating" },
              { n: "100%", l: "Licensed & Insured" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-heading text-3xl font-bold tabular-nums text-primary">{s.n}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <BeforeAfter />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            <MoveHorizontal className="mr-1 inline h-3.5 w-3.5" />
            Drag to compare — real ROI Construction sunroom addition, framing to finish.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
