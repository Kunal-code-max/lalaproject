import hero from "@/assets/video.mp4";
import workshop1 from "@/assets/about-workshop-bat.jpg";
import workshop2 from "@/assets/about-workshop-gloves.jpg";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

function useInView(ref: React.RefObject<Element>, rootMargin = "0px") {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting), { root: null, rootMargin, threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, rootMargin]);
  return isIntersecting;
}

function Counter({ to, duration = 1200, label }: { to: number; duration?: number; label: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const from = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to, duration]);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-bold tracking-tight">{value.toLocaleString()}</div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <main>
      <Helmet>
        <title>About Us | Premium Cricket Gear</title>
        <meta name="description" content="Our story, mission, team and achievements — building premium cricket gear with passion and precision." />
        <link rel="canonical" href="/about" />
      </Helmet>

      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
         <video
    className="absolute inset-0 w-full h-full object-cover"
    src="src/assets/video.mp4"  // replace with your video path or URL
    autoPlay
    muted
    loop
    playsInline
  />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/60 to-background/90" aria-hidden />
        <div className="relative container mx-auto h-full flex items-center">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-tight">
              Crafting Excellence in Cricket
            </h1>
            <p className="mt-4 text-muted-foreground text-lg md:text-xl">
              From Meerut workshops to stadium lights — we design equipment that elevates your game.
            </p>
          </div>
        </div>
      </section>

      <main className="container mx-auto space-y-20 py-16">
        {/* Mission & Vision */}
        <section>
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold">Mission & Vision</h2>
              <p className="text-muted-foreground">
                We blend tradition with innovation to deliver gear trusted by players at every level. Our vision is a
                future where premium performance is accessible and sustainable.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Innovation", icon: "⚡" },
                { title: "Precision", icon: "🎯" },
                { title: "Durability", icon: "🛡️" },
                { title: "Sustainability", icon: "🌱" },
              ].map((f) => (
                <article key={f.title} className="group rounded-xl border bg-card p-6 transition-transform hover:-translate-y-1 hover:shadow-md">
                  <div className="text-2xl">{f.icon}</div>
                  <h3 className="mt-3 font-medium">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Premium quality that performs season after season.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story - timeline */}
        <section>
          <h2 className="text-3xl font-semibold mb-10">Our Story</h2>
          <div className="relative grid gap-8 md:grid-cols-2">
            <img src={workshop1} alt="Shaping a cricket bat in our Meerut workshop" className="rounded-xl shadow hover-scale" loading="lazy" />
            <div className="space-y-6">
              <div className="relative pl-6 border-l">
                {[
                  { year: "2016", text: "Founded with a vision for player-first gear." },
                  { year: "2019", text: "Expanded manufacturing with precision QA." },
                  { year: "2022", text: "Launched pro-series equipment nationwide." },
                ].map((s) => (
                  <div key={s.year} className="animate-fade-in">
                    <div className="text-sm text-muted-foreground">{s.year}</div>
                    <p className="font-medium">{s.text}</p>
                    <div className="my-4" />
                  </div>
                ))}
              </div>
            </div>
            <img src={workshop2} alt="Artisans stitching premium gloves" className="rounded-xl shadow hover-scale md:col-span-2" loading="lazy" />
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="text-3xl font-semibold mb-8">Team Members</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {["Shobit Sharma", "Kunal", "Rahul Mehta"].map((name, i) => (
              <article
                key={name}
                className="relative rounded-xl border bg-card p-6 transition-transform [transform:perspective(1000px)] hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)]"
              >
                <div className="mx-auto size-24 overflow-hidden rounded-full">
                  <img src="https://img.freepik.com/free-vector/colorful-letter-gradient-logo-design_474888-2309.jpg?semt=ais_hybrid&w=740&q=80" alt={`${name} profile`} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <h3 className="mt-4 text-center font-medium">{name}</h3>
                <p className="text-center text-sm text-muted-foreground">Product & Quality</p>
              </article>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section>
          <h2 className="text-3xl font-semibold mb-8">Achievements & Stats</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Counter to={5000} label="Bats shipped" />
            <Counter to={1200} label="Pro orders" />
            <Counter to={45} label="Cities served" />
            <Counter to={12} label="Awards" />
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <div className="inline-flex flex-col items-center gap-3">
            <h2 className="text-2xl font-semibold">Ready to elevate your game?</h2>
            <Button className="bg-gradient-to-r from-primary to-primary/70 text-primary-foreground shadow-lg">
              Explore Catalog
            </Button>
          </div>
        </section>
      </main>
    </main>
  );
}
