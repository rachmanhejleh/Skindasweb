import { Metadata } from "next";
import { Button } from "@/components/ui/button";

// A dynamic meta tags function for SEO
export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);
  return {
    title: `SKINDAS Beauty in ${cityName} | Ihr Premium Studio`,
    description: `Erleben Sie exklusive Beauty Behandlungen und mobilen Service in ${cityName}. Buchen Sie noch heute Ihren Termin bei SKINDAS.`,
  };
}

// In Next.js 15 App router, params is a Promise that needs to be awaited
export default async function StandortPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-primary/5 py-24 text-center">
        <div className="container mx-auto px-4">
          <span className="text-primary tracking-wider uppercase text-sm mb-4 block">Standort & Mobiler Service</span>
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">SKINDAS in {cityName}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Egal ob in unserem exklusiven Studio oder komfortabel bei Ihnen vor Ort in {cityName} und Umgebung. Wir bringen Premium-Beauty direkt zu Ihnen.
          </p>
          <div className="mt-8 flex justify-center">
             <Button size="lg" className="rounded-full font-serif">
               Termin in {cityName} anfragen
             </Button>
          </div>
        </div>
      </section>
      
      {/* Content specific to this location logic can be added here */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
           {/* Placeholder for local SEO content */}
           <div className="prose prose-lg dark:prose-invert mx-auto">
             <h2 className="font-serif">Warum SKINDAS in {cityName}?</h2>
             <p>Als führendes Beauty-Studio bieten wir in {cityName} unsere gesamte Palette an Dienstleistungen an. Von Anti-Aging bis hin zu unserem spezialisierten mobilen Service in Pflegeheimen.</p>
           </div>
        </div>
      </section>
    </div>
  );
}
