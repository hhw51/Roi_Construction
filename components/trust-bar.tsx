import { ShieldCheck, MapPin, Star, Building2 } from "lucide-react"

const BADGES = [
  { icon: ShieldCheck, label: "Fully Licensed & Insured (NYS)" },
  { icon: MapPin, label: "Serving Greater Albany Area" },
  { icon: Star, label: "5.0 Rated Local Contractor" },
  { icon: Building2, label: "Residential & Commercial" },
]

export function TrustBar() {
  return (
    <section className="border-y border-white/10 bg-card/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
        {BADGES.map((b) => (
          <div key={b.label} className="flex items-center gap-3">
            <b.icon className="h-5 w-5 shrink-0 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">{b.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
