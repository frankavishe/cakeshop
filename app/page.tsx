import Image from "next/image"
import MetroHero from "@/components/ui/scroll-locked-video-hero"
import { Button } from "@/components/ui/button"

const MENU = [
  {
    name: "Brown Butter Chocolate Layer",
    desc: "Dark chocolate sponge, brown-butter ganache, sea salt.",
    price: "$62",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Strawberry Rose Naked Cake",
    desc: "Vanilla bean sponge, mascarpone, seasonal strawberries.",
    price: "$68",
    img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Citrus Olive Oil Cake",
    desc: "Blood orange, Sicilian olive oil, honey glaze.",
    price: "$54",
    img: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Morning Pastry Box",
    desc: "Croissants, kouign-amann, seasonal fruit danishes.",
    price: "$38",
    img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1200&auto=format&fit=crop",
  },
]

const GALLERY = [
  "https://images.unsplash.com/photo-1524351199678-941a58a3df50?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?q=80&w=900&auto=format&fit=crop",
]

export default function Home() {
  return (
    <main>
      {/* ── Hero ───────────────────────────────────────────── */}
      <div className="relative">
        <MetroHero
          title="THE OVENS OPEN"
          tagline="Small-batch cakes, baked fresh every morning."
          scrollHint="SCROLL"
          signature={false}
        />
        <div className="pointer-events-none absolute left-6 top-6 z-10 font-display text-lg font-semibold tracking-wide text-white/90 sm:left-10 sm:top-8">
          Cakeshop
        </div>
      </div>

      {/* ── Intro ──────────────────────────────────────────── */}
      <section className="border-b border-border bg-background py-24 sm:py-32">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Since 2019
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Baked in small batches,
              <br className="hidden sm:block" /> every single day.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              No freezers, no shortcuts. Every cake that leaves our kitchen
              was mixed, baked, and finished the same morning it&apos;s
              picked up — by a team of four bakers who&apos;d rather make
              forty cakes well than four hundred cakes fast.
            </p>
            <Button size="lg" className="mt-8">
              See this week&apos;s menu
            </Button>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop"
              alt="Fresh cake being finished in the kitchen"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
          </div>
        </div>
      </section>

      {/* ── Menu ───────────────────────────────────────────── */}
      <section id="menu" className="bg-secondary/40 py-24 sm:py-32">
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              This week
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              On the counter now
            </h2>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            {MENU.map((item) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 640px) 45vw, 90vw"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-lg font-semibold text-primary">
                    {item.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ────────────────────────────────────────── */}
      <section className="py-24 sm:py-32">
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              From the kitchen
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              A look inside
            </h2>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {GALLERY.map((src, i) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden rounded-xl bg-muted"
              >
                <Image
                  src={src}
                  alt="Bakery and pastry detail"
                  fill
                  className="object-cover"
                  sizes="(min-width: 640px) 22vw, 45vw"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className="border-t border-border bg-foreground py-24 text-background sm:py-32">
        <div className="container flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Order your next celebration cake.
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-background/70">
            Custom cakes need at least 5 days&apos; notice. Tell us the
            occasion, the flavor, and how many you&apos;re feeding — we&apos;ll
            take it from there.
          </p>
          <Button size="lg" variant="outline" className="mt-2 border-background/30 bg-transparent text-background hover:bg-background hover:text-foreground">
            Start an order
          </Button>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="bg-background py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <span className="font-display font-semibold text-foreground">
            Cakeshop
          </span>
          <span>123 Baker Street · Open Tue–Sun, 8am–4pm</span>
          <span>© {new Date().getFullYear()} Cakeshop</span>
        </div>
      </footer>
    </main>
  )
}
