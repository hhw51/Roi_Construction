import Image from "next/image"
import { Phone, ShieldCheck } from "lucide-react"
import { SITE } from "@/lib/site"

export function OwnerSection() {
  return (
    <section id="services" className="border-t border-white/10 bg-card/30">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/owner-van.png"
              alt={`${SITE.founder}, founder of ROI Construction, on site in Albany, NY`}
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden rounded-xl border border-white/10 bg-background px-5 py-4 shadow-xl sm:block">
            <p className="font-heading text-3xl font-bold text-primary">120+</p>
            <p className="text-xs text-muted-foreground">Builds completed locally</p>
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            The Owner
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Owner-led. On-site. Accountable.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            ROI Construction is a hands-on general contracting firm serving Albany and the greater
            Capital Region. From kitchens and luxury baths to full additions and commercial
            buildouts, every project is led personally by the owner — so the person quoting your
            job is the same person standing on the site.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Residential remodeling & luxury bath/kitchen specialists",
              "Structural additions, framing & four-season sunrooms",
              "Commercial interior buildouts & tenant improvements",
              "Full permitting, inspection & code compliance handled",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <a
              href="#estimate"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary active:scale-95"
            >
              Start Your Estimate
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
