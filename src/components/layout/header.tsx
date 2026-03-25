"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, User, LogOut, ShoppingBag } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { SERVICE_CATEGORIES, SERVICES } from "@/lib/data-services";

const leistungenMenu = SERVICE_CATEGORIES.map(cat => ({
  title: cat.name,
  items: SERVICES.filter(s => s.categoryId === cat.id).map(s => ({
    name: s.name,
    href: `/leistungen/${s.slug}`
  }))
}));

const standorteMenu = [
  {
    title: "Studio Standorte",
    items: [
      { name: "Krefeld (Hauptsitz)", href: "/standorte/krefeld" },
      { name: "Düsseldorf", href: "/standorte/duesseldorf" },
      { name: "Duisburg", href: "/standorte/duisburg" },
      { name: "Mönchengladbach", href: "/standorte/moenchengladbach" },
    ],
  },
  {
    title: "Mobiler Einsatzgebiet",
    items: [
      { name: "Nordrhein-Westfalen (NRW)", href: "/standorte/nrw" },
      { name: "Krefeld & Umgebung", href: "/standorte/krefeld-mobil" },
      { name: "Pflegeheime NRW-weit", href: "/standorte/pflegeheime" },
    ],
  },
];

export function Header() {
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [expandedCategory, setExpandedCategory] = React.useState<string | null>(null);
  const { user, role, loading } = useAuth();

  // Close menus on mouse leave
  const handleMouseLeave = () => setActiveDropdown(null);

  const dropdownVariant = {
    hidden: { opacity: 0, y: 15, pointerEvents: "none" as const },
    visible: { opacity: 1, y: 0, pointerEvents: "auto" as const, transition: { duration: 0.2 } },
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-colors">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        
        {/* Logo (Skinpic Integration: Light=9.png, Dark=8.png) */}
        <Link href="/" className="relative flex items-center justify-center shrink-0">
           {/* Dark Mode Logo */}
           <Image 
             src="/images/8.png" 
             alt="SKINDAS Logo" 
             width={140} 
             height={50} 
             className="hidden dark:block object-contain"
          />
          {/* Light Mode Logo */}
          <Image 
             src="/images/9.png" 
             alt="SKINDAS Logo" 
             width={140} 
             height={50} 
             className="block dark:hidden object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" onMouseLeave={handleMouseLeave}>
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Startseite
          </Link>
          
          {/* Leistungen Mega Menu */}
          <div 
            className="relative h-20 flex items-center"
            onMouseEnter={() => setActiveDropdown("leistungen")}
          >
            <Link href="/leistungen" className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
              Leistungen <ChevronDown className="w-4 h-4" />
            </Link>
            <AnimatePresence>
              {activeDropdown === "leistungen" && (
                <motion.div
                  variants={dropdownVariant}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="absolute top-20 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] overflow-y-auto bg-background border border-border shadow-2xl rounded-b-xl p-8 grid grid-cols-4 gap-8 custom-scrollbar"
                >
                  {leistungenMenu.map((column, idx) => (
                    <div key={idx} className="flex flex-col gap-4">
                      <h4 className="font-serif text-primary text-lg border-b border-border/50 pb-2">{column.title}</h4>
                      <ul className="flex flex-col gap-3">
                        {column.items.slice(0, 5).map((item, i) => (
                          <li key={i}>
                            <Link href={item.href} onClick={() => setActiveDropdown(null)} className="text-sm text-muted-foreground hover:text-primary transition-colors leading-tight block">
                              {item.name}
                            </Link>
                          </li>
                        ))}
                        {column.items.length > 5 && (
                          <li>
                            <Link href="/leistungen" onClick={() => setActiveDropdown(null)} className="text-sm text-primary font-medium hover:underline flex items-center gap-1 mt-1">
                              Alle ansehen <span className="text-xs">→</span>
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Standorte Dropdown */}
          <div 
            className="relative h-20 flex items-center"
            onMouseEnter={() => setActiveDropdown("standorte")}
          >
            <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
              Standorte <ChevronDown className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {activeDropdown === "standorte" && (
                <motion.div
                  variants={dropdownVariant}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] bg-background border border-border shadow-2xl rounded-b-xl p-8 grid grid-cols-2 gap-8"
                >
                  {standorteMenu.map((column, idx) => (
                    <div key={idx} className="flex flex-col gap-4">
                      <h4 className="font-serif text-primary text-lg border-b border-border/50 pb-2">{column.title}</h4>
                      <ul className="flex flex-col gap-3">
                        {column.items.map((item, i) => (
                          <li key={i}>
                            <Link href={item.href} onClick={() => setActiveDropdown(null)} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/galerie" className="text-sm font-medium hover:text-primary transition-colors">
            Galerie
          </Link>
          <Link href="/ueber-uns" className="text-sm font-medium hover:text-primary transition-colors">
            Über uns
          </Link>
          <Link href="/preise" className="text-sm font-medium hover:text-primary transition-colors">
            Preise
          </Link>
          <Link href="/shop" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
            <ShoppingBag className="w-4 h-4" /> Shop
          </Link>
        </nav>

          {/* CTA & Theme Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />
          
          {!loading && user ? (
            <div className="flex items-center gap-2">
              <Link href={role === 'admin' ? '/admin' : role === 'staff' ? '/staff' : '/profil'}>
                <Button variant="outline" className="font-serif rounded-full shadow-sm hover:shadow-md transition-all gap-2 border-primary text-primary hover:bg-primary/10 flex items-center">
                  <User className="w-4 h-4" /> {user.displayName?.split(" ")[0] || "Dashboard"}
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => signOut(auth)} className="rounded-full text-red-500 hover:text-red-600 hover:bg-red-500/10" title="Abmelden">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button variant="ghost" className="font-serif rounded-full hover:bg-muted transition-all text-sm px-3">
                Login
              </Button>
            </Link>
          )}

          <Link href="/kontakt">
            <Button className="font-serif tracking-wide rounded-full shadow-md hover:shadow-lg transition-all">
              Termin buchen
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle />
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-foreground">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background overflow-y-auto"
          >
            <div className="flex flex-col px-4 py-8 gap-6">
              <Link href="/" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Startseite</Link>
              <div className="flex flex-col gap-2">
                <Link href="/leistungen" className="text-xl font-medium text-primary mb-2" onClick={() => setMobileMenuOpen(false)}>Leistungen Übersicht</Link>
                {leistungenMenu.map((col, idx) => (
                  <div key={idx} className="border-b border-border/50 pb-2 mb-2">
                    <button 
                      onClick={() => setExpandedCategory(expandedCategory === col.title ? null : col.title)}
                      className="w-full flex items-center justify-between font-serif text-lg text-foreground text-left py-1"
                    >
                      {col.title}
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedCategory === col.title ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {expandedCategory === col.title && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="flex flex-col gap-3 overflow-hidden mt-3 mb-2"
                        >
                          {col.items.map((item, i) => (
                            <Link key={i} href={item.href} className="text-sm pl-2 block text-muted-foreground hover:text-primary transition-colors leading-tight" onClick={() => setMobileMenuOpen(false)}>
                              - {item.name}
                            </Link>
                          ))}
                          {col.items.length > 5 && (
                            <Link href="/leistungen" className="text-sm text-primary font-medium pl-2 block mt-1" onClick={() => setMobileMenuOpen(false)}>
                              Alle ansehen <span className="text-xs">→</span>
                            </Link>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              <Link href="/galerie" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Galerie</Link>
              <Link href="/ueber-uns" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Über uns</Link>
              <Link href="/preise" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Preise</Link>
              <Link href="/shop" className="text-xl font-medium text-primary flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <ShoppingBag className="w-5 h-5" /> Shop
              </Link>
              <Button className="w-full mt-4 font-serif rounded-full h-12 text-lg">
                Termin buchen
              </Button>
              {user && (
                <Button variant="outline" onClick={() => signOut(auth)} className="w-full font-serif rounded-full border-red-500 text-red-500 hover:bg-red-500/10">
                  <LogOut className="w-4 h-4 mr-2" /> Abmelden
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
