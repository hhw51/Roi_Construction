"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { TrendingUp, CalendarCheck, FileCheck2, PackageCheck } from "lucide-react"

export function FeatureMatrix() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">
          Why ROI
        </span>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Craftsmanship engineered for return on investment.
        </h2>
        <p className="mt-4 text-muted-foreground text-pretty">
          Every project is scoped, scheduled, and built to protect your timeline and grow your
          property&apos;s equity.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Large card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-white/10 md:col-span-2 md:row-span-2"
        >
          <Image
            src="/images/master-bath.png"
            alt="Luxury master bathroom remodel by ROI Construction"
            width={1100}
            height={760}
            className="h-full min-h-72 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-8">
            <div className="mb-3 inline-flex rounded-lg bg-primary/15 p-2.5 text-primary">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-2xl font-bold">The ROI Philosophy</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Proper material scoping and flawless execution turn renovations into measurable
              property value — not just expenses.
            </p>
          </div>
        </motion.div>

        {/* Medium */}
        <BentoCard
          icon={CalendarCheck}
          title="On-Time Milestone Guarantee"
          body="Real-time tracking on every milestone so you always know exactly where your build stands."
          delay={0.1}
        />

        {/* Small */}
        <BentoCard
          icon={FileCheck2}
          title="Albany Compliance Mastery"
          body="Seamless handling of local building permits and zoning across the Capital Region."
          delay={0.15}
        />

        {/* Medium wide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col justify-between rounded-2xl border border-white/10 bg-card p-6 md:col-span-3"
        >
          <div className="flex items-start gap-4">
            <div className="inline-flex shrink-0 rounded-lg bg-primary/15 p-2.5 text-primary">
              <PackageCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold">Transparent Material Supply</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Zero hidden markup and no surprise fees. You see exactly what materials cost and
                where every dollar goes — itemized before a single board is cut.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function BentoCard({
  icon: Icon,
  title,
  body,
  delay,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  body: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-primary/40"
    >
      <div className="mb-4 inline-flex w-fit rounded-lg bg-primary/15 p-2.5 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-heading text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </motion.div>
  )
}
