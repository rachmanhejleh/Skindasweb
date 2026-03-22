import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Intro */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-2xl font-serif text-primary tracking-wider font-bold">
              SKINDAS
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Ihr exklusives Studio für Beauty, Wellness & kosmetische Spitzenleistungen in Krefeld und als mobiler Service in ganz NRW.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-foreground">Schnellzugriff</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/leistungen" className="hover:text-primary transition-colors">Alle Leistungen</Link></li>
              <li><Link href="/standorte" className="hover:text-primary transition-colors">Unsere Standorte</Link></li>
              <li><Link href="/galerie" className="hover:text-primary transition-colors">Galerie & Ergebnisse</Link></li>
              <li><Link href="/ueber-uns" className="hover:text-primary transition-colors">Über das Team</Link></li>
              <li><Link href="/preise" className="hover:text-primary transition-colors">Preise & Pakete</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-foreground">Kontakt</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Musterstraße 123<br />47798 Krefeld</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+49123456789" className="hover:text-primary transition-colors">+49 123 456 789</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@skindas.de" className="hover:text-primary transition-colors">info@skindas.de</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-foreground">Öffnungszeiten</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="flex justify-between border-b border-border/50 pb-1">
                <span>Mo - Fr</span>
                <span className="text-foreground">09:00 - 19:00</span>
              </li>
              <li className="flex justify-between border-b border-border/50 pb-1">
                <span>Samstag</span>
                <span className="text-foreground">10:00 - 16:00</span>
              </li>
              <li className="flex justify-between pb-1 text-primary">
                <span>Sonntag</span>
                <span>Geschlossen</span>
              </li>
            </ul>
            <p className="text-xs mt-2 italic">Mobiler Service nach individueller Vereinbarung.</p>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} SKINDAS Beauty Studio. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4">
            <Link href="/impressum" className="hover:text-primary transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-primary transition-colors">Datenschutz</Link>
            <Link href="/agb" className="hover:text-primary transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
