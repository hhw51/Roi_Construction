"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChefHat,
  Bath,
  Home,
  Building2,
  Hammer,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
} from "lucide-react"
import { SITE } from "@/lib/site"

const SCOPES = [
  { id: "kitchen", label: "Kitchen", icon: ChefHat },
  { id: "bathroom", label: "Bathroom", icon: Bath },
  { id: "addition", label: "Home Addition", icon: Home },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "framing", label: "General Framing", icon: Hammer },
]

const TIERS = [
  { id: "essential", label: "Essential", range: "$10k – $30k", note: "Focused single-room scope" },
  { id: "premium", label: "Premium", range: "$30k – $75k", note: "Multi-room or full remodel" },
  { id: "signature", label: "Signature", range: "$75k+", note: "Additions & commercial builds" },
]

const TIMELINES = ["ASAP (0–1 mo)", "1–3 months", "3–6 months", "Just planning"]

type Contact = { name: string; zip: string; phone: string; email: string }

export function EstimateWizard() {
  const [step, setStep] = useState(0)
  const [scopes, setScopes] = useState<string[]>([])
  const [tier, setTier] = useState("")
  const [timeline, setTimeline] = useState("")
  const [contact, setContact] = useState<Contact>({ name: "", zip: "", phone: "", email: "" })
  const [submitted, setSubmitted] = useState(false)

  const toggleScope = (id: string) =>
    setScopes((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))

  const canNext =
    (step === 0 && scopes.length > 0) ||
    (step === 1 && tier && timeline) ||
    step === 2

  const contactValid =
    contact.name.trim() && contact.zip.trim() && contact.phone.trim() && contact.email.trim()

  const steps = ["Scope", "Budget & Timeline", "Your Details"]

  return (
    <section id="estimate" className="border-t border-white/10 bg-card/30">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Free Estimate
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Get your project priced in three steps.
          </h2>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-card p-6 sm:p-8">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10 text-center"
            >
              <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
              <h3 className="mt-4 font-heading text-2xl font-bold">Request received.</h3>
              <p className="mx-auto mt-2 max-w-md text-muted-foreground">
                Thanks, {contact.name.split(" ")[0] || "there"}. A ROI Construction estimator will
                reach out within one business day. Need us sooner?
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-95"
              >
                Call {SITE.phone}
              </a>
            </motion.div>
          ) : (
            <>
              {/* Stepper */}
              <div className="flex items-center justify-between">
                {steps.map((label, i) => (
                  <div key={label} className="flex flex-1 items-center">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                          i < step
                            ? "bg-primary text-primary-foreground"
                            : i === step
                              ? "border-2 border-primary text-primary"
                              : "border border-white/15 text-muted-foreground"
                        }`}
                      >
                        {i < step ? <Check className="h-4 w-4" /> : i + 1}
                      </span>
                      <span
                        className={`hidden text-sm font-medium sm:block ${
                          i === step ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className="mx-3 h-px flex-1 bg-white/10" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 min-h-[260px]">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step0"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="font-heading text-lg font-bold">
                        What are we building? <span className="text-muted-foreground">(select all)</span>
                      </h3>
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {SCOPES.map((s) => {
                          const selected = scopes.includes(s.id)
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => toggleScope(s.id)}
                              className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all active:scale-95 ${
                                selected
                                  ? "border-primary bg-primary/10 text-foreground"
                                  : "border-white/10 text-muted-foreground hover:border-white/25"
                              }`}
                            >
                              <s.icon
                                className={`h-6 w-6 ${selected ? "text-primary" : ""}`}
                              />
                              <span className="text-sm font-medium">{s.label}</span>
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="font-heading text-lg font-bold">Budget tier</h3>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {TIERS.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setTier(t.id)}
                            className={`rounded-xl border p-4 text-left transition-all active:scale-95 ${
                              tier === t.id
                                ? "border-primary bg-primary/10"
                                : "border-white/10 hover:border-white/25"
                            }`}
                          >
                            <p className="font-heading text-base font-bold">{t.label}</p>
                            <p className="mt-1 font-mono text-sm text-primary">{t.range}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{t.note}</p>
                          </button>
                        ))}
                      </div>

                      <h3 className="mt-6 font-heading text-lg font-bold">Timeline</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {TIMELINES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTimeline(t)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition-all active:scale-95 ${
                              timeline === t
                                ? "bg-primary text-primary-foreground"
                                : "border border-white/15 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <h3 className="font-heading text-lg font-bold">Where do we send your estimate?</h3>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Full Name" value={contact.name} onChange={(v) => setContact({ ...contact, name: v })} placeholder="Jordan Smith" />
                        <Field label="Zip Code" value={contact.zip} onChange={(v) => setContact({ ...contact, zip: v })} placeholder="12203" />
                        <Field label="Phone" type="tel" value={contact.phone} onChange={(v) => setContact({ ...contact, phone: v })} placeholder="(518) 555-0142" />
                        <Field label="Email" type="email" value={contact.email} onChange={(v) => setContact({ ...contact, email: v })} placeholder="you@email.com" />
                      </div>
                      <div className="rounded-lg border border-white/10 bg-secondary/40 p-4 text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Summary: </span>
                        {scopes.length ? scopes.join(", ") : "—"}
                        {tier && ` · ${TIERS.find((t) => t.id === tier)?.label}`}
                        {timeline && ` · ${timeline}`}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:invisible"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>

                {step < 2 ? (
                  <button
                    type="button"
                    onClick={() => canNext && setStep((s) => s + 1)}
                    disabled={!canNext}
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => contactValid && setSubmitted(true)}
                    disabled={!contactValid}
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Submit Request
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-muted-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-white/10 bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </label>
  )
}
