"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const REVIEWS = [
  {
    quote:
      "ROI gutted and rebuilt our master bath in under a month. The itemized estimate matched the final invoice to the dollar. No surprises, just craftsmanship.",
    name: "Megan R.",
    project: "Master Bath Remodel · Loudonville",
  },
  {
    quote:
      "Shawn and the crew framed and finished our four-season sunroom flawlessly. Our home appraised noticeably higher afterward — a real return on investment.",
    name: "David & Lin T.",
    project: "Sunroom Addition · Albany",
  },
  {
    quote:
      "The milestone tracking kept us informed every single week. Permits, inspections, all handled. The most organized contractor we've ever hired.",
    name: "Anthony C.",
    project: "Commercial Buildout · Colonie",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">
          Testimonials
        </span>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Trusted by Capital Region homeowners.
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <motion.figure
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-card p-6"
          >
            <Quote className="h-7 w-7 text-primary/40" />
            <div className="mt-3 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
              {r.quote}
            </blockquote>
            <figcaption className="mt-5 border-t border-white/10 pt-4">
              <p className="font-semibold text-foreground">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.project}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
