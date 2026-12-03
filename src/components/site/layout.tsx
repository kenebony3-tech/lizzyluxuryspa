import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Flower2, Menu, MessageCircle, Instagram, Facebook, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { nav, serviceAreas, site } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { BookButton } from "./booking";

export function Logo() {
  return <Link to="/" className="flex min-w-0 items-center gap-2.5"><Flower2 className="h-10 w-10 shrink-0 text-gold" strokeWidth={1.2} /><div className="min-w-0"><span className="block truncate font-serif text-2xl font-semibold">{site.BUSINESS_NAME}</span><span className="mt-0.5 block text-[0.6rem]">{site.FOOTER_TAGLINE}</span></div></Link>;
}
export function SiteHeader() {
  const [open,setOpen] = useState(false);
  return <>
    <div className="flex items-center justify-center gap-2 bg-forest px-3 py-1.5 text-center text-[0.65rem] text-forest-foreground"><MessageCircle className="h-3.5 w-3.5 text-gold" />{site.ANNOUNCEMENT}<ArrowRight className="ml-3 h-3 w-3 text-gold" /></div>
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="container-lux grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 lg:flex lg:justify-between">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">{nav.map(n => <Link key={n.to} to={n.to} className="text-xs font-medium text-foreground/80 transition-colors hover:text-primary" activeProps={{className:"text-primary"}}>{n.label}</Link>)}</nav>
        <div className="flex shrink-0 items-center gap-2">
          <BookButton className="btn btn-gold hidden !min-h-11 !px-5 text-xs sm:inline-flex"><MessageCircle className="h-4 w-4" />Book on WhatsApp</BookButton>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="h-11 w-11 rounded-full border border-border lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></Button></SheetTrigger>
            <SheetContent side="right" className="flex w-full flex-col bg-background sm:max-w-sm">
              <SheetTitle className="font-serif text-2xl">{site.BUSINESS_NAME}</SheetTitle>
              <nav className="mt-6 flex flex-col" aria-label="Mobile">{nav.map(n => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="border-b border-border py-3 font-serif text-2xl">{n.label}</Link>)}<Link to="/home-service" onClick={() => setOpen(false)} className="py-3 text-sm">Home Service</Link><Link to="/visit" onClick={() => setOpen(false)} className="py-3 text-sm">Visit Our Spa</Link></nav>
              <Button asChild variant="gold" className="mt-auto w-full"><a href={buildWhatsAppLink({location:"home"})} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" />Book on WhatsApp</a></Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  </>;
}
export function WhatsAppFloat() {
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <>
    <Button asChild variant="spa" size="icon" className="wa-pulse fixed right-4 bottom-24 z-40 h-12 w-12 rounded-full !p-0 shadow-lg md:bottom-6"><a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle className="h-5 w-5" /></a></Button>
    <div className={cn("fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur transition-transform duration-300 md:hidden", showBar ? "translate-y-0" : "translate-y-full")}><Button asChild variant="gold" className="w-full"><a href={buildWhatsAppLink({location:"home"})} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" />Book Home Session on WhatsApp</a></Button></div>
  </>;
}
export function SiteFooter() {
  return <footer className="bg-forest pb-28 text-forest-foreground md:pb-8">
    <div className="container-lux grid gap-9 py-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.4fr_1fr]">
      <div><Logo /><p className="mt-5 max-w-xs text-sm leading-relaxed text-forest-foreground/70">{site.TAGLINE}.</p><div className="mt-5 flex gap-2">{[{url:site.INSTAGRAM,label:"Instagram",icon:Instagram},{url:site.FACEBOOK,label:"Facebook",icon:Facebook}].map(({url,label,icon:Icon}) => <Button asChild key={label} variant="ghost" size="icon" className="h-9 w-9 rounded-full border border-forest-foreground/30 text-gold hover:bg-forest-foreground/10"><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon /></a></Button>)}<Button asChild variant="ghost" size="icon" className="h-9 w-9 rounded-full border border-forest-foreground/30 text-gold hover:bg-forest-foreground/10"><a href={site.TIKTOK} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 3v12a4 4 0 1 1-4-4M14 3c0 4 3 6 6 6" /></svg></a></Button></div></div>
      <div><p className="eyebrow mb-4 text-gold-soft">Explore</p><ul className="grid gap-2 text-sm">{nav.map(n => <li key={n.to}><Link to={n.to} className="text-forest-foreground/80 hover:text-gold">{n.label}</Link></li>)}<li><Link to="/home-service">Home Service</Link></li><li><Link to="/visit">Visit Our Spa</Link></li></ul></div>
      <div><p className="eyebrow mb-4 text-gold-soft">Contact</p><ul className="space-y-3 text-sm text-forest-foreground/80"><li className="flex gap-2"><MessageCircle className="h-4 w-4 shrink-0 text-gold" /><a href={buildWhatsAppLink()}>WhatsApp us</a></li><li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-gold" /><a href={`tel:${site.PHONE.replace(/\s/g,"")}`}>{site.PHONE}</a></li><li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-gold" /><a href={`mailto:${site.EMAIL}`}>{site.EMAIL}</a></li><li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-gold" />{site.STORE_ADDRESS}</li></ul></div>
      <div><p className="eyebrow mb-4 text-gold-soft">At your door</p><p className="text-xs leading-relaxed text-forest-foreground/70">{serviceAreas.join(" · ")}</p><BookButton className="btn btn-gold mt-5 text-xs"><MessageCircle className="h-4 w-4" />Book on WhatsApp</BookButton></div>
    </div>
    <div className="container-lux border-t border-forest-foreground/15 pt-5 text-center text-[0.65rem] text-forest-foreground/60">© {new Date().getFullYear()} {site.BUSINESS_NAME}. All rights reserved.</div>
  </footer>;
}
