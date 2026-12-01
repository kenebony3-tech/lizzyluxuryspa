import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Home, Building2, MessageCircle } from "lucide-react";
import { gallery, images, packages, site, treatments } from "@/config/site";
import { BookButton } from "@/components/site/booking";
import { PackageCard, ServiceCard } from "@/components/site/cards";
import { Reveal, SectionHeading, Stars } from "@/components/site/ui";
import { Areas, FAQ, FinalCta, GalleryGrid, HowItWorks, SafetyAccordion, Testimonials, Therapists, VisitSpa } from "@/components/site/sections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `${site.BUSINESS_NAME} — Luxury spa treatments at home in Lagos` },
    { name: "description", content: "Massages, facials and nails delivered to your door across Lagos, or visit our Badore spa. Transparent prices, book on WhatsApp." },
    { property: "og:title", content: `${site.BUSINESS_NAME} — Luxury spa at home in Lagos` },
    { property: "og:description", content: "Five-star wellness delivered to your door, or visit our calm sanctuary on Badore. Book your moment on WhatsApp." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return <>
    <section className="home-hero border-b border-border">
      <img className="hero-photo" src={images.hero} alt="A professional spa therapist arriving with towels and spa equipment" width={1792} height={1008} fetchPriority="high" />
      <div className="container-lux">
        <Reveal className="hero-copy">
          <p className="eyebrow mb-4 text-primary">Lizzy Luxury Spa · Lagos</p>
          <h1>Book a spa treatment<br className="hidden lg:block" /> at home <em className="text-primary">in minutes</em></h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/85">{site.TAGLINE}, or step into our calm sanctuary on Badore.</p>
          <ul className="mt-5 space-y-2 text-sm">
            {["Qualified & vetted therapists", "Book instantly on WhatsApp", "Free rescheduling"].map(t => <li key={t} className="flex items-center gap-2.5"><span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-gold"><Check className="h-3 w-3 text-gold-foreground" /></span>{t}</li>)}
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <BookButton location="home"><MessageCircle className="h-4 w-4" />Book a Home Session<ArrowRight className="h-4 w-4" /></BookButton>
            <Button asChild variant="spaOutline"><Link to="/visit">Visit Our Spa</Link></Button>
          </div>
          <p className="mt-5 flex items-center gap-3 text-xs"><Stars /><span><strong>{site.RATING}</strong> | {site.RATING_COUNT}</span></p>
        </Reveal>
      </div>
    </section>

    <section className="home-services container-lux pt-9 pb-8" aria-label="Signature spa treatments">
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div><p className="eyebrow mb-2">A little time for you</p><h2 className="text-3xl md:text-4xl">Our signature <em>treatments</em></h2></div>
        <Link to="/treatments" className="flex items-center gap-2 text-xs font-medium sm:text-sm">All services<ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{treatments.filter(t => t.signature).map((t,i) => <Reveal key={t.id} delay={i*60}><ServiceCard t={t} /></Reveal>)}</div>
    </section>
    <HowItWorks />
    <section className="home-packages container-lux grid gap-7 py-12 lg:grid-cols-[minmax(0,0.75fr)_3fr]">
      <div><SectionHeading title={<>Our <em>Packages</em></>} intro="Indulge in complete wellness." /><Link to="/packages" className="inline-flex items-center gap-2 text-sm">All packages<ArrowRight className="h-4 w-4" /></Link></div>
      <div className="grid gap-5 pt-2 sm:grid-cols-3">{packages.slice(0,3).map(p => <PackageCard key={p.id} p={p} />)}</div>
    </section>
    <section className="home-gallery border-y border-border bg-card/40 py-9">
      <div className="container-lux grid items-center gap-7 lg:grid-cols-[minmax(0,0.75fr)_3fr]">
        <div><SectionHeading title={<>Moments of <em>stillness</em></>} intro="A glimpse of your spa experience." /><Button asChild variant="spaOutline"><Link to="/gallery">View Full Gallery<ArrowRight className="h-4 w-4" /></Link></Button></div>
        <GalleryGrid items={[gallery[1],gallery[5],gallery[4],gallery[0],gallery[2]].filter((g): g is NonNullable<typeof g> => Boolean(g))} />
      </div>
    </section>
    <Testimonials />
    <div className="grid divide-y divide-border xl:grid-cols-3 xl:divide-x xl:divide-y-0">
      <Therapists />
      <section className="accordion-compact p-6 md:p-8"><SectionHeading title={<>Your safety, <em>our priority</em></>} /><SafetyAccordion /></section>
      <Areas />
    </div>
    <div className="grid border-y border-border xl:grid-cols-[3fr_2fr]">
      <VisitSpa image={images.interior} />
      <FAQ />
    </div>
    <section className="container-lux grid gap-6 py-9 md:grid-cols-2">
      {[{icon:Home,title:"At home, on your terms",desc:"We arrive with everything. You don't lift a finger.",to:"/home-service" as const},{icon:Building2,title:"At our spa, Badore",desc:"A quiet retreat for an unhurried moment of care.",to:"/visit" as const}].map(({icon:Icon,title,desc,to}) => <Link key={to} to={to} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border pb-5"><Icon className="h-6 w-6 text-primary" /><div className="min-w-0"><h3 className="text-2xl">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{desc}</p></div><ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" /></Link>)}
    </section>
    <FinalCta />
  </>;
}
