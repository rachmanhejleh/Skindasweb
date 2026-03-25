import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Clock, MapPin, Sparkles, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/data-services";
import { SERVICE_DETAILS } from "@/lib/data-service-details";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) return { title: "Nicht gefunden | SKINDAS" };
  return {
    title: `${service.name} | SKINDAS Beauty Studio`,
    description: `Professionelle ${service.name} bei SKINDAS. Buchen Sie jetzt Ihren Termin in Krefeld oder als mobilen Service.`,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) notFound();

  const category = SERVICE_CATEGORIES.find(c => c.id === service.categoryId);
  const details = SERVICE_DETAILS.find(d => d.slug === slug);

  // Find related services (same category, exclude current)
  const relatedServices = SERVICES
    .filter(s => s.categoryId === service.categoryId && s.slug !== slug)
    .slice(0, 3); // 3 items to fit a grid evenly
  // Generic Fallback Logic
  const isSkin = service.categoryId === "cat_1" || service.categoryId === "cat_2";
  const isPMU = service.categoryId === "cat_3";
  const isHair = service.categoryId === "cat_4";

  const heroTitle = details?.heroTitle || service.name;
  const heroDesc = details?.heroDescription || (
    isSkin ? "Individuell abgestimmte Behandlungen für ein gesundes, strahlendes Hautbild – sanft, effektiv und nachhaltig." :
    isPMU ? "Feinste Pigmentiertechniken für natürliche Konturen, mehr Ausdruck und langanhaltende Ergebnisse." :
    isHair ? "Professionelle Pflege, präzise Schnitte und stilvolles Styling – abgestimmt auf Haarstruktur und Persönlichkeit." :
    "Ganzheitliche Pflege und Entspannung für Körper & Geist – individuell, achtsam und professionell durchgeführt."
  );

  const mainSectionTitle = details?.mainSection.title || "Qualität, Sicherheit & Vertrauen";
  const mainSectionParagraphs = details?.mainSection.paragraphs || [
    "Bei SKINDAS legen wir größten Wert auf Präzision, Hygiene und eine individuelle Abstimmung auf Ihre Bedürfnisse. Jede Anwendung erfolgt nach strengen Qualitätsstandards und mit hochwertigen Produkten, um optimale und vor allem langfristige Ergebnisse zu erzielen."
  ];

  const suitableForTitle = details?.suitableFor.title || "Für wen ist diese Leistung ideal?";
  const suitableForItems = details?.suitableFor.items || [
    "Für Kundinnen mit hohem Anspruch an Qualität und Nachhaltigkeit.",
    "Bei dem Wunsch nach einer professionellen Beratung und Analyse.",
    "Für optimale Ergebnisse in einer entspannten, exklusiven Atmosphäre.",
    "Auch für empfindliche Bedürfnisse geeignet (nach individueller Beratung)."
  ];
  const suitableForFooter = details?.suitableFor.footerText || "";

  const stepsTitle = details?.steps.title || "Ablauf der Behandlung";
  const stepsItems = details?.steps.items || [
    { title: "Beratung & Analyse", desc: "Besprechung Ihrer Wünsche und genaue Beurteilung für das beste Ergebnis." },
    { title: "Vorbereitung", desc: "Sanfte Reinigung und Vorbereitung des Behandlungsareals." },
    { title: "Durchführung", desc: "Sorgfältige und professionelle Umsetzung der ausgewählten Methode." },
    { title: "Pflege & Abschluss", desc: "Beruhigende Nachsorge und Empfehlungen für den Alltag." }
  ];

  const benefitsTitle = details?.benefits?.title || "Ihre Vorteile bei SKINDAS";
  const benefitsItems = details?.benefits?.items || [];

  const addSecTitle = details?.additionalSection?.title || "";
  const addSecParagraphs = details?.additionalSection?.paragraphs || [];

  const avTitle = details?.availability.title || `Wo ist ${service.name} verfügbar?`;
  const avDesc = details?.availability.description || `Diese Leistung bieten wir Ihnen sowohl in unserem exklusiven Studio in Krefeld an, als auch flexibel über unseren mobilen Beauty-Service in NRW.`;

  const faqs = details?.faq || [
    { q: "Ist die Behandlung schmerzhaft?", a: "Wir legen großen Wert darauf, jede Behandlung so angenehm wie möglich zu gestalten. Bei bestimmten Verfahren kann ein leichtes Druckgefühl entstehen, das stets gut verträglich ist." },
    { q: "Wie viele Sitzungen sind notwendig?", a: "Je nach Behandlungsziel und Ausgangszustand empfehlen wir unterschiedliche Intervalle. Einen genauen Behandlungsplan erstellen wir gemeinsam beim ersten Termin." },
    { q: "Wann sind Ergebnisse sichtbar?", a: "Viele unserer Anwendungen zeigen sofort sichtbare Effekte. Langfristige und nachhaltige Resultate entfalten sich oft nach einigen Tagen." }
  ];

  const ctaTitle = details?.cta.title || "Bereit für Ihr Beauty-Erlebnis?";
  const ctaDesc = details?.cta.description || `Vereinbaren Sie jetzt Ihren Termin für ${service.name} bei SKINDAS – professionell, individuell & schonend.`;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-card border-b border-border overflow-hidden">
         <div className="absolute inset-0 bg-[url('/images/service_hero_bg.png')] bg-cover bg-center opacity-30 dark:opacity-40" />
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
         
         <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground font-medium mb-8">
              <Link href="/" className="hover:text-primary transition-colors">Startseite</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href="/leistungen" className="hover:text-primary transition-colors">Leistungen</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-primary">{category?.name}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div>
                 <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6 leading-tight">
                   {heroTitle}
                 </h1>
                 <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
                   {heroDesc}
                 </p>
                 
                 <div className="flex flex-wrap gap-4 items-center">
                    <Link href="/kontakt">
                      <Button className="h-12 px-8 rounded-full font-serif text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                        Termin anfragen
                      </Button>
                    </Link>
                    <div className="flex items-center justify-center h-12 px-6 rounded-full border border-border bg-card/50 text-sm font-medium">
                      <Clock className="w-4 h-4 mr-2 text-primary" /> ca. {service.duration} Minuten
                    </div>
                 </div>
               </div>

               <div className="flex justify-center lg:justify-end relative mt-10 lg:mt-0 order-first lg:order-none mb-8 lg:mb-0">
                  <div className="w-full max-w-[16rem] sm:max-w-sm lg:max-w-md aspect-[4/3] rounded-[2rem] border border-border/50 bg-card shadow-2xl relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('/images/2.png')] bg-cover bg-center" />
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Main Content (Centered & Attractive) */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 flex flex-col gap-12 md:gap-16">
          
          {/* Description & Intro */}
          <div className="bg-card p-8 md:p-12 rounded-[2rem] border border-border shadow-sm text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif text-primary mb-6">{mainSectionTitle}</h2>
            <div className="flex flex-col gap-5 text-muted-foreground leading-relaxed text-lg">
              {mainSectionParagraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>

          {/* Vertical Stacked Content Layout */}
          <div className="flex flex-col gap-8 md:gap-12 w-full">
            
            {/* Suitable For */}
            <div className="bg-muted/20 p-8 md:p-12 rounded-[2rem] border border-border/50">
              <h2 className="text-2xl font-serif text-foreground mb-6 pb-4 border-b border-border/50">{suitableForTitle}</h2>
              <ul className="flex flex-col gap-5">
                {suitableForItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
                {suitableForFooter && (
                  <p className="text-sm text-foreground/70 mt-6 italic border-t border-border/50 pt-4">{suitableForFooter}</p>
                )}
              </ul>
            </div>

            {/* Benefits (if present) */}
            {benefitsItems.length > 0 && (
              <div className="bg-card p-8 md:p-12 rounded-[2rem] border border-border shadow-sm">
                <h2 className="text-2xl font-serif text-foreground mb-6 pb-4 border-b border-border">{benefitsTitle}</h2>
                <div className="flex flex-col gap-4">
                  {benefitsItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-muted/10 border border-border/30 hover:border-primary/30 transition-colors">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
                      <span className="text-muted-foreground font-medium text-lg leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Section (if present) */}
            {addSecTitle && (
              <div className="bg-primary/5 p-8 md:p-12 rounded-[2rem] border border-primary/20">
                <h2 className="text-2xl font-serif text-foreground mb-6">{addSecTitle}</h2>
                <div className="flex flex-col gap-5 text-muted-foreground text-lg leading-relaxed">
                  {addSecParagraphs.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            )}
            
          </div>

          {/* Ablauf / Steps Segment (Visual Timeline List) */}
          <div className="mt-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">{stepsTitle}</h2>
              <p className="text-muted-foreground text-lg">Schritt für Schritt zu Ihrem optimalen Ergebnis.</p>
            </div>
            
            <div className="flex flex-col gap-4 relative">
              {/* Vertical connecting line for desktop */}
              <div className="hidden md:block absolute top-[3rem] bottom-[3rem] left-[2.75rem] w-[2px] bg-border/50 z-0" />
              
              {stepsItems.map((step, i) => (
                <div key={i} className="relative z-10 bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:border-primary/50 hover:shadow-md transition-all duration-300 group flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 md:gap-8">
                  {/* Step Number Badge */}
                  <div className="w-14 h-14 shrink-0 rounded-full bg-background border-4 border-primary/20 text-primary flex items-center justify-center font-serif text-xl shadow-sm group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all z-10">
                    {i + 1}
                  </div>
                  <div>
                     <h4 className="font-serif text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{step.title}</h4>
                     <p className="text-muted-foreground leading-relaxed text-lg">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Availability Banner */}
          <div className="p-8 md:p-10 rounded-[2rem] bg-card border border-border flex flex-col md:flex-row items-center gap-8 mt-4">
            <div className="bg-primary/10 p-5 rounded-full shrink-0">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-serif text-primary mb-3">{avTitle}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto md:mx-0">{avDesc}</p>
            </div>
            <Link href="/kontakt" className="w-full md:w-auto shrink-0">
               <Button className="w-full md:w-auto h-12 px-8 rounded-full font-serif text-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                 Termin anfragen
               </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* Interne Verlinkung (Related Services) */}
      {relatedServices.length > 0 && (
        <section className="py-20 bg-muted/20 border-t border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Das könnte Sie auch interessieren</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Entdecken Sie weitere ausgewählte Behandlungen in der Kategorie <span className="text-primary font-medium">{category?.name}</span>, die Ihre Pflege perfekt ergänzen.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((relService) => (
                  <Link 
                    key={relService.id} 
                    href={`/leistungen/${relService.slug}`}
                    className="group bg-card border border-border rounded-[2rem] p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col cursor-pointer"
                  >
                    <div className="mb-6">
                      <h3 className="font-serif text-2xl text-primary group-hover:text-primary/80 transition-colors mb-4 leading-tight">{relService.name}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> {relService.duration} Min.</span>
                        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Ab {relService.price}€</span>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between text-sm uppercase tracking-wider font-semibold text-primary opacity-80 group-hover:opacity-100">
                      <span>Mehr erfahren</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ & Final CTA */}
      <section className="py-20 bg-card border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-serif mb-12">Häufig gestellte Fragen (FAQ)</h2>
          
          <div className="flex flex-col gap-6 text-left mb-20">
            {faqs.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-border bg-background hover:border-primary/30 transition-all">
                <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-3">
                  <span className="text-primary font-serif">Q{i+1}:</span> {f.q}
                </h4>
                <p className="text-muted-foreground pl-9 leading-relaxed">
                  <span className="text-foreground font-serif mr-2">A:</span> {f.a}
                </p>
              </div>
            ))}
          </div>
          
          <div className="p-12 rounded-[3rem] bg-primary/10 border border-primary/20 flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-serif text-foreground mb-4">{ctaTitle}</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl">{ctaDesc}</p>
            <Link href="/kontakt">
              <Button className="h-14 px-10 rounded-full font-serif text-xl shadow-xl hover:scale-105 transition-all">
                Jetzt Termin anfragen
              </Button>
            </Link>
          </div>

        </div>
      </section>
      
    </div>
  );
}
