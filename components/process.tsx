import { ClipboardList, Ruler, HardHat, KeyRound } from "lucide-react"

const STEPS = [
  {
    icon: ClipboardList,
    title: "Consultation & Scope",
    body: "We walk your property, define goals, and map every requirement before quoting.",
  },
  {
    icon: Ruler,
    title: "Transparent Estimate",
    body: "An itemized, fixed-scope proposal with clear materials, timeline, and value projection.",
  },
  {
    icon: HardHat,
    title: "Precision Build",
    body: "Licensed crews execute on a tracked milestone schedule with weekly progress updates.",
  },
  {
    icon: KeyRound,
    title: "Final Walkthrough",
    body: "A detailed handoff and warranty coverage so your investment is protected long-term.",
  },
]

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Process</span>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          A clear path from blueprint to keys.
        </h2>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-2xl border border-white/10 bg-card p-6"
          >
            <span className="font-heading text-5xl font-bold text-primary/20">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="mt-4 inline-flex rounded-lg bg-primary/15 p-2.5 text-primary">
              <step.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
