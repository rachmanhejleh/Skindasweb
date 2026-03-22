import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Preise & Packages | SKINDAS Premium Beauty",
  description: "Erleben Sie Luxus, der sich lohnt. Transparente Preise für unsere exklusiven Gesichtsbehandlungen, PMU und den mobilen Service.",
};

export default function PreisePage() {
  const categories = [
    {
      title: "Haut, Gesicht & Anti-Aging",
      desc: "Hochwirksame Behandlungen für ein strahlendes und jugendliches Hautbild.",
      services: [
        { name: "Klassische Gesichtsbehandlung", price: "ab 79 €", duration: "60 Min.", popular: false },
        { name: "Hydra / Aqua Facial Premium", price: "129 €", duration: "75 Min.", popular: true },
        { name: "Microneedling & Skin Tightening", price: "149 €", duration: "90 Min.", popular: false },
        { name: "LED Lichttherapie & BB Glow", price: "119 €", duration: "60 Min.", popular: false },
      ]
    },
    {
      title: "Permanent Make-Up (PMU)",
      desc: "Perfektion, die bleibt. Inklusive ausführlicher Beratung.",
      services: [
        { name: "Microblading Augenbrauen", price: "350 €", duration: "inkl. Nachbehandlung", popular: true },
        { name: "Aquarell Lips", price: "390 €", duration: "inkl. Nachbehandlung", popular: false },
        { name: "Eyeliner & Wimpernkranz", price: "250 €", duration: "inkl. Nachbehandlung", popular: false }
      ]
    },
    {
      title: "Mobiler Service & Specials",
      desc: "Exklusiver Service bei Ihnen zu Hause oder in Pflegeeinrichtungen.",
      services: [
        { name: "Anfahrtspauschale Krefeld", price: "15 €", duration: "Einmalig", popular: false },
        { name: "Mobiler Beauty Service Komplett", price: "auf Anfrage", duration: "Individuell", popular: true },
        { name: "Pflegeheim Sonderpaket", price: "ab 59 €", duration: "pro Person", popular: false }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Premium Area */}
      <section className="relative py-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-background mix-blend-multiply z-10" />
        <div className="absolute inset-0 opacity-10 bg-[url('/images/13.png')] bg-cover bg-center" />
        <div className="relative z-20 container mx-auto px-4 text-center">
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-semibold mb-4 block">Investition in Ihre Schönheit</span>
          <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-6">Preise & <span className="text-primary italic">Pakete</span></h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
             Transparenz und höchste Qualität stehen bei uns an erster Stelle. Entdecken Sie unsere maßgeschneiderten Behandlungspakete.
          </p>
        </div>
      </section>

      {/* Pricing Menu */}
      <section className="py-24 bg-card border-t border-border">
         <div className="container mx-auto px-4 max-w-5xl">
            {categories.map((category, idx) => (
               <div key={idx} className="mb-20 last:mb-0">
                 <div className="text-center mb-10 border-b border-border/50 pb-8">
                   <h2 className="text-3xl font-serif text-primary mb-3">{category.title}</h2>
                   <p className="text-muted-foreground">{category.desc}</p>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {category.services.map((service, i) => (
                     <div key={i} className={`p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group hover:scale-[1.02] ${service.popular ? 'bg-primary/5 border-primary shadow-[0_0_30px_rgba(212,163,115,0.1)]' : 'bg-background border-border hover:border-primary/50'}`}>
                       {service.popular && (
                         <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs uppercase tracking-wider py-1 px-4 rounded-bl-xl font-semibold">
                           Beliebt
                         </div>
                       )}
                       <div className="flex justify-between items-start mb-4 pr-16">
                         <h3 className="font-serif text-xl leading-tight group-hover:text-primary transition-colors">{service.name}</h3>
                       </div>
                       <div className="flex justify-between items-end mt-4">
                         <span className="text-sm text-muted-foreground flex items-center gap-1"><Check className="w-4 h-4 text-primary" /> {service.duration}</span>
                         <span className="text-2xl font-serif text-primary">{service.price}</span>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
            ))}
            
            <div className="mt-24 p-12 bg-gradient-to-br from-card to-background rounded-[2rem] text-center border border-border shadow-2xl relative overflow-hidden">
               <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-3xl rounded-full mix-blend-screen" />
               <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary/20 blur-3xl rounded-full mix-blend-screen" />
               
               <h3 className="text-3xl font-serif mb-4 relative z-10">Sie wünschen ein individuelles Paket?</h3>
               <p className="text-muted-foreground mb-8 max-w-xl mx-auto relative z-10 leading-relaxed">
                  Gerne stellen wir in einem persönlichen Gespräch ein völlig individuelles Behandlungsprogramm für Sie zusammen. Beratungen sind kostenfrei.
               </p>
               <Button size="lg" className="rounded-full font-serif h-14 px-12 text-lg relative z-10 shadow-xl shadow-primary/20">
                 Kostenlose Beratung anfragen
               </Button>
            </div>
         </div>
      </section>
    </div>
  );
}
