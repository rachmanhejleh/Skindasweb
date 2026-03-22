import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über Uns | SKINDAS Team & Philosophie",
  description: "Erfahren Sie mehr über das Studio SKINDAS, Rachman Hejleh und unsere kompromisslose Philosophie in Sachen Qualität & Hygiene.",
};

export default function UeberUnsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-primary/5 py-24 text-center">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">Über SKINDAS</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
               Lernen Sie unser Studio, unser exzellentes Team und unsere Philosophie kennen. Qualität, die Sie spüren können.
            </p>
         </div>
      </section>

      <section className="py-24 bg-background">
         <div className="container mx-auto px-4">
           {/* Section: Das Studio */}
           <div className="flex flex-col lg:flex-row gap-16 mb-32 items-center">
             <div className="w-full lg:w-1/2 aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden relative shadow-lg">
                <div className="absolute inset-0 bg-[url('/images/2.png')] bg-cover bg-center"></div>
             </div>
             <div className="w-full lg:w-1/2 flex flex-col">
                <h2 className="text-3xl font-serif text-primary mb-6">Das Studio SKINDAS</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                   Treten Sie ein in eine Welt voller Ästhetik und tiefer Entspannung. Unser Studio in Krefeld wurde mit Liebe zum Detail so konzipiert, dass Sie vom stressigen Alltag abschalten und ganz im Moment ankommen können.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                   Mit modernsten apparativen Behandlungsmethoden und erstklassigen Produkten bringen wir Ihre natürliche Schönheit zur Geltung. Und wer nicht zu uns kommen kann, der profitiert von unserem mobilen Beauty-Service.
                </p>
             </div>
           </div>

           {/* Section: Unser Team / Rachman Hejleh */}
           <div className="flex flex-col lg:flex-row-reverse gap-16 mb-32 items-center">
             <div className="w-full lg:w-1/2 aspect-[4/5] rounded-2xl overflow-hidden relative shadow-lg bg-muted">
                 {/* Placeholder for Rachman Hejleh */}
                 <div className="absolute inset-0 bg-[url('/images/3.png')] bg-cover bg-center"></div>
             </div>
             <div className="w-full lg:w-1/2 flex flex-col">
                <h2 className="text-3xl font-serif text-primary mb-6">Rachman Hejleh</h2>
                <span className="text-sm tracking-wider uppercase text-foreground mb-6 font-semibold">Gründerin & Kosmetik-Expertin</span>
                <p className="text-muted-foreground leading-relaxed mb-6">
                   Mit jahrelanger Erfahrung und einer unbändigen Leidenschaft für Kosmetik und Ästhetik habe ich SKINDAS gegründet, um Beauty-Dienstleistungen auf einem neuen, exklusiven Level anzubieten.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                   Jede Behandlung wird an Ihre individuellen Bedürfnisse angepasst - denn kein Gesicht ist gleich wie das andere.
                </p>
             </div>
           </div>

           {/* Section: Philosophie & Qualität */}
           <div className="text-center max-w-4xl mx-auto border-t border-border/50 pt-24">
              <h2 className="text-3xl font-serif text-primary mb-8">Philosophie & Qualität</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="p-6">
                    <h3 className="text-xl font-serif mb-3">Hygiene First</h3>
                    <p className="text-sm text-muted-foreground">Höchste Hygienestandards sind für uns nicht nur ein Versprechen, sondern absolute Pflicht.</p>
                 </div>
                 <div className="p-6">
                    <h3 className="text-xl font-serif mb-3">Premium Produkte</h3>
                    <p className="text-sm text-muted-foreground">Wir nutzen ausschließlich dermatologisch getestete High-End Produkte renommierter Marken.</p>
                 </div>
                 <div className="p-6">
                    <h3 className="text-xl font-serif mb-3">Ganzheitlichkeit</h3>
                    <p className="text-sm text-muted-foreground">Wahre Schönheit beginnt im Inneren. Wir verbinden Ästhetik mit Wellness.</p>
                 </div>
              </div>
           </div>
         </div>
      </section>
    </div>
  );
}
