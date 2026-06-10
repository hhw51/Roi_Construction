"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

type Category = "All Work" | "Residential" | "Commercial" | "Remodeling"

interface Project {
  src: string
  title: string
  location: string
  metric: string
  categories: Category[]
}

const PROJECTS: Project[] = [
  {
    src: "/images/master-bath.png",
    title: "Master Bath Remodel",
    location: "Loudonville, NY",
    metric: "Timeline: 4 Weeks | Value Add: +22%",
    categories: ["Residential", "Remodeling"],
  },
  {
    src: "/images/marble-shower.png",
    title: "Marble Walk-In Shower",
    location: "Delmar, NY",
    metric: "Timeline: 2 Weeks | Premium Tile",
    categories: ["Residential", "Remodeling"],
  },
  {
    src: "/images/sunroom-exterior.png",
    title: "Four-Season Sunroom Addition",
    location: "Albany, NY",
    metric: "Timeline: 6 Weeks | Value Add: +18%",
    categories: ["Residential"],
  },
  {
    src: "/images/glass-shower.png",
    title: "Frameless Glass Spa Shower",
    location: "Guilderland, NY",
    metric: "Timeline: 3 Weeks | LED Mirror",
    categories: ["Residential", "Remodeling"],
  },
  {
    src: "/images/ceiling-install.png",
    title: "Tongue & Groove Ceiling Buildout",
    location: "Colonie, NY",
    metric: "Timeline: 2 Weeks | Custom Lighting",
    categories: ["Remodeling", "Commercial"],
  },
  {
    src: "/images/addition-framing.png",
    title: "Structural Home Addition",
    location: "Downtown Albany, NY",
    metric: "Timeline: 8 Weeks | Full Framing",
    categories: ["Residential", "Commercial"],
  },
]

const TABS: Category[] = ["All Work", "Residential", "Commercial", "Remodeling"]

export function Portfolio() {
  const [active, setActive] = useState<Category>("All Work")
  const filtered =
    active === "All Work"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(active))

  return (
    <section id="work" className="border-t border-white/10 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Our Work
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Built across the Capital Region.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all active:scale-95 ${
                  active === tab
                    ? "bg-primary text-primary-foreground"
                    : "border border-white/15 text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.src || "/placeholder.svg"}
                    alt={`${p.title} in ${p.location}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                    {p.title} — {p.location}
                  </span>
                  <p className="mt-3 font-mono text-sm tabular-nums text-muted-foreground">
                    {p.metric}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
