import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie & Erfahrungen | SKINDAS",
  description: "Entdecken Sie die beeindruckenden Vorher/Nachher Ergebnisse und lesen Sie die Bewertungen unserer zufriedenen Kunden.",
};

export default function GaleriePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-muted py-24 text-center">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Galerie & Erfahrungen</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
               Lassen Sie sich von unseren Ergebnissen überzeugen und erhalten Sie einen Einblick in unser exklusives Studio in Krefeld.
            </p>
         </div>
      </section>

      <section className="py-24 bg-background">
         <div className="container mx-auto px-4">
           {/* Section: Before/After */}
           <h2 className="text-3xl font-serif mb-12 text-center text-primary border-b border-border/50 pb-4">Vorher / Nachher</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
             {/* Skinpics for B/A Images */}
             {[4, 5, 6, 7, 11, 12].map((img) => (
                <div key={img} className="rounded-xl overflow-hidden group relative aspect-[4/3] bg-muted">
                   <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105 duration-500" style={{ backgroundImage: `url('/images/${img}.png')` }}></div>
                   <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <span className="text-white font-serif text-lg tracking-wide border border-white/50 px-6 py-2 rounded-full">Ergebnis ansehen</span>
                   </div>
                   <div className="absolute bottom-4 left-4 right-4 flex justify-between px-4 py-2 bg-background/80 backdrop-blur-sm rounded-lg">
                      <span className="text-xs font-semibold">Vorher</span>
                      <span className="text-xs font-semibold text-primary">Nachher</span>
                   </div>
                </div>
             ))}
           </div>

           {/* Section: Testimonials */}
           <h2 className="text-3xl font-serif mb-12 text-center text-primary border-b border-border/50 pb-4">Kundenstimmen</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
             {[
                { name: "Sarah M.", text: "Absolut begeistert von meinem Lash Lifting! Das Studio ist Wunderschön und Rachman ist extrem professionell." },
                { name: "Julia K.", text: "Der mobile Service in Krefeld ist ein Traum. So bequem und die Gesichtsbehandlung war erstklassig." },
                { name: "Lisa W.", text: "Mein Permanent Make-Up sieht so natürlich aus. Ich kann SKINDAS nur jedem wärmstens empfehlen!" },
             ].map((testimonial, idx) => (
               <div key={idx} className="p-8 border border-border rounded-xl bg-card flex flex-col items-center text-center">
                 <div className="text-primary text-2xl mb-4">★★★★★</div>
                 <p className="text-muted-foreground italic mb-6">"{testimonial.text}"</p>
                 <span className="font-serif font-semibold">{testimonial.name}</span>
               </div>
             ))}
           </div>
         </div>
      </section>
    </div>
  );
}
