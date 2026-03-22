import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SERVICE_CATEGORIES, SERVICES } from "@/lib/data-services";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Leistungen | SKINDAS Beauty Studio",
  description: "Entdecken Sie unser breites Angebot an Premium-Behandlungen von Kopf bis Fuß.",
};

export default function LeistungenPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-card border-b border-border py-24 md:py-32">
        <div className="absolute inset-0 bg-[url('/images/10.png')] bg-cover bg-center opacity-10 dark:opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 text-foreground leading-tight">
            Unsere Exklusiven <br/><span className="text-primary italic">Leistungen</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Von tiefenwirksamer Gesichtsreinigung über Permanent Make-Up bis hin zu entspannender Wellness. Entdecken Sie unser ganzheitliches Angebot für Ihre Schönheit.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-12">
               {SERVICE_CATEGORIES.map((category) => {
                 const categoryServices = SERVICES.filter(s => s.categoryId === category.id);
                 if (categoryServices.length === 0) return null;

                 return (
                   <div key={category.id} className="group relative bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 rounded-[2rem] p-8 md:p-10 shadow-sm hover:shadow-2xl overflow-hidden flex flex-col h-full">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                     
                     <div className="relative z-10 flex flex-col h-full">
                       <h2 className="text-2xl md:text-3xl font-serif text-primary mb-8 pb-4 border-b border-border/50">
                         {category.name}
                       </h2>
                       
                       <ul className="flex flex-col gap-4 flex-1 mb-8">
                          {categoryServices.map((service) => (
                            <li key={service.id} className="group/item">
                              <Link href={`/leistungen/${service.slug}`} className="flex justify-between items-center w-full py-2">
                                <span className="text-foreground font-medium group-hover/item:text-primary transition-colors pr-4">{service.name}</span>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground whitespace-nowrap">
                                  <span>{service.duration} Min</span>
                                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-primary" />
                                </div>
                              </Link>
                            </li>
                          ))}
                       </ul>

                       <Link href="/kontakt" className="mt-auto pointer-events-auto">
                         <Button variant="outline" className="w-full rounded-full border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground font-serif text-lg h-14">
                           Termin anfragen
                         </Button>
                       </Link>
                     </div>
                   </div>
                 );
               })}
            </div>
         </div>
      </section>
    </div>
  );
}
