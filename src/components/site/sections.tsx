import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Play, MapPin, Clock, Navigation, ShieldCheck, Leaf, Sparkles, Receipt, CalendarClock, Instagram, MessageCircle, Flower2, Heart, LockKeyhole } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check } from "lucide-react";
import { clientPrepares, homeServiceIncludes, faqs, gallery, safety, serviceAreas, site, team, testimonials, type GalleryItem } from "@/config/site";
import { BookButton } from "./booking";
import { Reveal, SectionHeading, Stars } from "./ui";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function HowItWorks() {
  const steps = [
    { icon: Flower2, t: "Choose your treatment", d: "Pick your preferred service." },
    { icon: MessageCircle, t: "Chat with us on WhatsApp", d: "Choose your time and location." },
    { icon: Sparkles, t: "Relax, we bring everything", d: "We come to you. You unwind." },
  ];
  return <section className="border-y border-border bg-card/50 py-7"><div className="container-lux grid items-center gap-6 lg:grid-cols-[1fr_4fr]"><h2 className="text-3xl">Three steps<br className="hidden lg:block" /> to <em>calm</em></h2><ol className="grid gap-6 sm:grid-cols-3">{steps.map(({icon:Icon,t,d},i) => <li key={t} className="flex gap-4 sm:block sm:border-l sm:border-border sm:px-5 sm:text-center"><Icon className="h-7 w-7 shrink-0 text-gold sm:mx-auto" strokeWidth={1.4} /><div><p className="mt-1 font-serif text-lg font-semibold">{t}</p><p className="mt-1 text-xs text-muted-foreground">0{i+1} · {d}</p></div></li>)}</ol></div></section>;
}

const trustItems = [{icon:ShieldCheck,t:"Vetted Therapists"},{icon:LockKeyhole,t:"Safe & Secure Booking"},{icon:Leaf,t:"Premium Products"},{icon:Heart,t:"Your Wellbeing Is Our Priority"}];
export function Testimonials() {
  const [i,setI] = useState(0);
  const t = testimonials[i];
  if (!t) return null;
  return <section className="bg-forest py-10 text-forest-foreground" aria-roledescription="carousel" aria-label="Client reviews"><div className="container-lux grid gap-8 lg:grid-cols-2">
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4"><div className="min-w-0"><h2 className="text-4xl">Loved by our <em className="text-gold">clients</em></h2><p className="mt-2 text-sm text-forest-foreground/75">Real people. Real relaxation.</p><figure className="mt-5" aria-live="polite"><Stars n={t.rating} /><blockquote className="mt-3 max-w-lg font-serif text-xl leading-relaxed">“{t.quote}”</blockquote><figcaption className="mt-3 text-xs text-gold-soft">— {t.name} · {t.treatment}</figcaption></figure></div><div className="flex flex-col gap-2 self-end"><Button variant="ghost" size="icon" onClick={() => setI(v => (v-1+testimonials.length)%testimonials.length)} aria-label="Previous review" className="rounded-full border border-forest-foreground/30 hover:bg-forest-foreground/10"><ChevronLeft /></Button><Button variant="ghost" size="icon" onClick={() => setI(v => (v+1)%testimonials.length)} aria-label="Next review" className="rounded-full border border-forest-foreground/30 hover:bg-forest-foreground/10"><ChevronRight /></Button></div></div>
    <div className="border-t border-gold/40 pt-7 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0"><h3 className="text-center text-3xl">Care you can trust</h3><div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">{trustItems.map(({icon:Icon,t:title}) => <div key={title} className="text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-background text-forest"><Icon className="h-6 w-6" strokeWidth={1.4} /></span><p className="mx-auto mt-3 max-w-28 text-xs leading-relaxed">{title}</p></div>)}</div></div>
  </div></section>;
}
export function WhyUs() {
  return <section className="section-y"><div className="container-lux"><SectionHeading title={<>Care you can <em>trust</em></>} /><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{trustItems.map(({icon:Icon,t}) => <div key={t} className="border-t border-border pt-6"><Icon className="h-7 w-7 text-gold" /><h3 className="mt-4 text-2xl">{t}</h3></div>)}</div></div></section>;
}

export function Therapists() {
  return <section className="bg-background p-6 md:p-8"><SectionHeading title={<>Skilled hands, <em>warm hearts</em></>} intro="A calm, caring approach to every treatment." /><div className="grid grid-cols-2 gap-3">{team.map((m,i) => <Reveal key={m.specialty} delay={i*60}><figure className="img-zoom overflow-hidden rounded-lg border border-border bg-card"><img src={m.image} alt={`Spa therapist · ${m.specialty}`} loading="lazy" width={768} height={960} className="aspect-[4/3] w-full object-cover object-top" /><figcaption className="p-3 font-serif text-base font-semibold">{m.specialty}</figcaption></figure></Reveal>)}</div></section>;
}

export function SafetyAccordion() {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {safety.map((s) => (
        <AccordionItem key={s.title} value={s.title}>
          <AccordionTrigger className="py-6 font-serif text-xl hover:no-underline md:text-2xl">{s.title}</AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">{s.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Areas() {
  const [expanded,setExpanded] = useState(false);
  return <section className="p-6 md:p-8"><SectionHeading title={<>Across Lagos, <em>at your door</em></>} intro={`Home sessions ${site.HOME_SERVICE_HOURS.toLowerCase()}.`} /><ul className="flex flex-wrap gap-2">{(expanded ? serviceAreas : serviceAreas.slice(0,6)).map(a => <li key={a} className="flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-cream/50 px-3 text-xs"><MapPin className="h-3 w-3 text-primary" />{a}</li>)}</ul><Button variant="spaOutline" onClick={() => setExpanded(v => !v)} className="mt-5 min-h-9 text-xs">{expanded ? "− Fewer Areas" : "+ More Areas"}</Button></section>;
}

export function VisitSpa({ image }: { image: string }) {
  return (
    <section id="visit" className="bg-background p-6 md:p-8 scroll-mt-24">
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-4">Visit our spa</p>
          <h2 className="text-3xl md:text-4xl">Our sanctuary on <em>Badore</em></h2>
          <p className="mt-5 flex gap-2 text-muted-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />{site.STORE_ADDRESS}</p>
          <ul className="mt-6 space-y-2 border-t border-border pt-6 text-sm">
            {site.STORE_HOURS.map((h) => <li key={h.days} className="flex justify-between gap-4"><span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" />{h.days}</span><span>{h.hours}</span></li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton location="spa">Book a Spa Visit</BookButton>
            <a href={site.MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Navigation className="h-4 w-4" />Get Directions</a>
          </div>
        </Reveal>
        <Reveal delay={150} className="grid gap-4">
          <img src={image} alt="Treatment room at our Badore spa" loading="lazy" width={1280} height={960} className="aspect-[16/10] w-full rounded-lg object-cover" />
          <iframe title="Map to our Badore spa" src={site.MAP_EMBED} loading="lazy" className="h-40 w-full rounded-lg border border-border" />
        </Reveal>
      </div>
    </section>
  );
}

export function FAQ() {
  return <section className="accordion-compact bg-background p-6 md:p-8"><SectionHeading title={<>Good to <em>know</em></>} /><Accordion type="single" collapsible className="border-t border-border">{faqs.map(f => <AccordionItem key={f.q} value={f.q}><AccordionTrigger className="py-4 text-left font-serif text-lg hover:no-underline">{f.q}</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent></AccordionItem>)}</Accordion></section>;
}

export function FinalCta() {
  return (
    <section className="bg-forest py-10 text-forest-foreground">
      <Reveal className="container-lux text-center">
        <p className="eyebrow text-gold-soft">Your time to unwind</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-4xl md:text-5xl">Ready to <em>relax?</em></h2>
        <p className="mx-auto mt-4 max-w-md text-forest-foreground/75">Book on WhatsApp in under a minute. We'll take care of the rest.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BookButton location="home"><MessageCircle className="h-4 w-4" />Book on WhatsApp</BookButton>
        </div>
      </Reveal>
    </section>
  );
}

export function SocialStrip() {
  return (
    <div className="flex flex-col items-center justify-between gap-4 rounded-lg border border-border bg-card p-6 text-center sm:flex-row sm:text-left">
      <p className="font-serif text-2xl">See more on <em>Instagram & TikTok</em></p>
      <div className="flex gap-3">
        <a href={site.INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Instagram className="h-4 w-4" />Instagram</a>
        <a href={site.TIKTOK} target="_blank" rel="noopener noreferrer" className="btn btn-outline">TikTok</a>
      </div>
    </div>
  );
}

export function GalleryGrid({ items = gallery }: { items?: GalleryItem[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d: number) => setIdx((v) => (v === null ? v : (v + d + items.length) % items.length)), [items.length]);
  const touch = useRef(0);
  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [idx, close, step]);
  const cur = idx !== null ? items[idx] : null;
  return (
    <>
      <div className="gallery-grid columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {items.map((g, i) => (
          <Button variant="ghost" key={g.id} onClick={() => setIdx(i)} className="img-zoom group relative block h-auto w-full break-inside-avoid overflow-hidden rounded-lg p-0" aria-label={`Open ${g.alt}`}>
            <img src={g.type === "video" ? g.poster : g.src} alt={g.alt} loading="lazy" className={cn("w-full object-cover", i % 3 === 0 ? "aspect-[3/4]" : "aspect-square")} />
            {g.type === "video" && <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-background/85"><Play className="h-5 w-5 fill-current" /></span></span>}
          </Button>
        ))}
      </div>
      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.alt} className="fixed inset-0 z-50 flex items-center justify-center bg-forest/95 p-4"
          onClick={close} onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? 0)}
          onTouchEnd={(e) => { const d = (e.changedTouches[0]?.clientX ?? 0) - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}>
          <Button variant="ghost" onClick={close} aria-label="Close" className="absolute top-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-background/15 text-forest-foreground"><X /></Button>
          <Button variant="ghost" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous" className="absolute left-3 hidden h-12 w-12 place-items-center rounded-full bg-background/15 text-forest-foreground md:grid"><ChevronLeft /></Button>
          <Button variant="ghost" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next" className="absolute right-3 hidden h-12 w-12 place-items-center rounded-full bg-background/15 text-forest-foreground md:grid"><ChevronRight /></Button>
          <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-4xl">
            {cur.type === "video"
              ? <video src={cur.src} poster={cur.poster} controls autoPlay playsInline className="max-h-[80vh] rounded-lg" />
              : <img src={cur.src} alt={cur.alt} className="max-h-[80vh] rounded-lg object-contain" />}
            <p className="mt-3 text-center text-sm text-forest-foreground/80">{cur.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}

export function HomeServiceIncluded() {
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <Reveal className="rounded-lg bg-forest p-8 text-forest-foreground">
        <h3 className="text-3xl">We bring</h3>
        <ul className="mt-5 space-y-3">{homeServiceIncludes.map((i) => <li key={i} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-gold" />{i}</li>)}</ul>
      </Reveal>
      <Reveal delay={120} className="rounded-lg border border-border bg-card p-8">
        <h3 className="text-3xl">You prepare</h3>
        <ul className="mt-5 space-y-3">{clientPrepares.map((i) => <li key={i} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-gold" />{i}</li>)}</ul>
      </Reveal>
    </div>
  );
}

