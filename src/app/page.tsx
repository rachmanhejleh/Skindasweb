import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, ShieldCheck, HeartPulse, Clock, Sparkles, MoveRight, Star } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/data-services";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-24 pb-12 overflow-visible bg-background z-40">

        {/* The overall wrapper - centered and not glued to Nav */}
        <div className="container mx-auto px-4 w-full flex justify-center items-center">

          {/* --- DARK MODE LAYOUT --- */}
          <div className="hidden dark:flex w-full flex-col lg:flex-row items-stretch gap-8 xl:gap-12">
            <div className="w-full lg:w-3/5 flex flex-col justify-center items-start text-left bg-card/40 p-8 md:p-12 rounded-[3rem] border border-border/50 backdrop-blur-xl shadow-2xl relative z-20">
              <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-serif mb-4 leading-[1] tracking-tight">
                <span className="font-bold">SKIN</span>
                <span className="text-primary">DAS</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-serif mb-6 text-foreground leading-tight">Premium Beauty &<br />Hautpflege In Krefeld</h2>
              <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-xl leading-relaxed">
                Ganzheitliche Behandlungen für Haut, Schönheit & Wohlbefinden – im Studio oder mobil bei Ihnen zu Hause.<br /><br />
                <span className="font-medium text-foreground">Moderne Technologie, sanfte Methoden und persönliche Betreuung – individuell abgestimmt auf jede Frau.</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto">
                <Link href="/kontakt" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto rounded-3xl h-14 px-8 border border-border bg-transparent hover:bg-muted text-foreground font-medium transition-all text-sm">
                    Termin vereinbaren
                  </Button>
                </Link>
                <Link href="/kontakt" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-3xl h-14 px-8 border border-border bg-transparent hover:bg-muted font-medium transition-all text-sm">
                    Beratung anfragen
                  </Button>
                </Link>
              </div>

              <div className="flex flex-col gap-2 text-sm text-foreground/70 text-left w-full font-medium">
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-foreground/50" /> Über 10 Jahre Erfahrung in Beauty & Hautpflege</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-foreground/50" /> Zertifizierte Geräte & sichere Anwendungen</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-foreground/50" /> Ruhige Atmosphäre & individuelle Beratung</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-foreground/50" /> Studio in Krefeld + mobiler Service</span>
              </div>
            </div>

            {/* Right side - Strict equal height, Image absolute */}
            <div className="w-full lg:w-2/5 flex justify-center items-center relative min-h-[200px] lg:min-h-0">
              {/* Thin elegant border wrapper replacing the double boxes */}
              <div className="absolute inset-0 lg:inset-y-0 lg:-left-6 lg:right-0 border border-border/80 rounded-[3rem] z-10 bg-background/20 backdrop-blur-sm" />

              {/* Image scaling bound to container without stretching its height, perfectly centered, protruding slightly vertically */}
              <img src="/images/10.png" alt="Dark Mode Hero 3D Fluid" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] sm:w-[50%] lg:w-[110%] max-w-[140px] sm:max-w-[180px] lg:max-w-[450px] object-contain transition-transform duration-700 drop-shadow-2xl z-50 pointer-events-none" />
            </div>
          </div>

          {/* --- LIGHT MODE LAYOUT --- */}
          <div className="flex dark:hidden flex-col lg:flex-row bg-[#EBEAE5] rounded-[3rem] overflow-hidden shadow-2xl relative w-full h-auto lg:h-[70vh] lg:max-h-[700px] lg:min-h-[550px] border border-black/5">
            <div className="w-full lg:w-3/5 p-8 lg:p-16 flex flex-col justify-center items-start relative z-10 h-full">

              {/* Images 11 and 12 placed above text */}
              <div className="flex gap-4 mb-8 items-end">
                <img src="/images/11.png" alt="Decorative 11" className="h-16 md:h-24 object-contain drop-shadow-md hover:scale-105 transition-transform" />
                <img src="/images/12.png" alt="Decorative 12" className="h-12 md:h-20 object-contain drop-shadow-md hover:scale-105 transition-transform" />
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-serif text-[#4A3933] mb-2 font-bold leading-none tracking-tight">SKINDAS</h1>
              <h2 className="text-lg md:text-xl font-serif text-[#9A7B66] tracking-[0.2em] uppercase mb-8">Kosmetikstudio</h2>

              <h3 className="text-xl md:text-2xl font-serif text-[#4A3933] mb-3 uppercase leading-snug max-w-lg font-bold">Skindas Kosmetikstudio & Mobile Beauty Service</h3>
              <h4 className="text-[#B98F6B] uppercase tracking-[0.1em] mb-6 text-xs font-semibold">Schönheit. Pflege. Komfort.</h4>

              <p className="text-[#5D4E48] text-[15px] leading-relaxed max-w-lg mb-10 uppercase tracking-wide font-medium">
                Skindas bietet professionelle Beauty- und Pflegebehandlungen im Studio sowie einen sanften mobilen Service für Pflege- und Seniorenheime.
              </p>

              <Link href="/kontakt">
                <Button variant="outline" size="lg" className="rounded-full h-12 px-10 border-2 border-[#B98F6B] text-[#B98F6B] hover:bg-[#B98F6B] hover:text-white uppercase tracking-widest text-xs font-bold bg-transparent transition-colors">
                  Termin Einholen
                </Button>
              </Link>
            </div>

            <div className="w-full lg:w-2/5 bg-[#C0926D] flex flex-col p-6 lg:p-10 relative lg:min-h-full h-[400px]">
              <div className="flex-1 w-full h-full bg-white rounded-[2rem] overflow-hidden shadow-2xl relative z-20 transition-transform duration-700 hover:scale-[1.02] border-[4px] border-white/20">
                <img src="/images/1.png" alt="Light Mode Hero Woman" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Für wen ist SKINDAS die richtige Wahl? */}
      <section className="py-24 bg-card/80 backdrop-blur-lg border-y border-border relative z-30">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-serif mb-4">Für wen ist SKINDAS die richtige Wahl?</h2>
          <p className="text-muted-foreground mb-12 max-w-2xl">
            Unsere Behandlungen richten sich an Frauen mit unterschiedlichen Bedürfnissen – individuell, respektvoll und professionell.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Für Hautgesundheit, Pflege & natürliche Schönheit",
                text: "Ob junge Haut, reife Haut oder sensible Haut – bei SKINDAS stehen individuelle Bedürfnisse im Mittelpunkt. Jede Behandlung wird sorgfältig abgestimmt, um sichtbare Ergebnisse zu erzielen, ohne die Haut zu überfordern."
              },
              {
                title: "Für Frauen, die Ruhe, Vertrauen & persönliche Betreuung schätzen",
                text: "SKINDAS ist ein Ort ohne Hektik und Zeitdruck. Wir nehmen uns bewusst Zeit für jede Kundin, erklären jeden Schritt transparent und schaffen eine entspannte Atmosphäre, in der Sie sich sicher und gut aufgehoben fühlen."
              },
              {
                title: "Für Behandlungen zu Hause & in vertrauter Umgebung",
                text: "Unser mobiler Beauty-Service richtet sich an Frauen, die aus gesundheitlichen, zeitlichen oder persönlichen Gründen nicht ins Studio kommen möchten. Wir bringen professionelle Pflege dorthin, wo Sie sich am wohlsten fühlen."
              }
            ].map((item, i) => (
              <div key={i} className="bg-background border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors">
                <h3 className="font-serif text-lg mb-4 text-primary leading-snug">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warum SKINDAS? */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif mb-2">Warum SKINDAS?</h2>
          <p className="text-muted-foreground mb-12">Weil echte Qualität Zeit, Erfahrung und Verantwortung erfordert.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="col-span-1 lg:col-span-1 border border-border rounded-2xl p-8 bg-card">
              <ShieldCheck className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-3">Individuelle Beratung statt Standardlösungen</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Bei SKINDAS steht nicht die Behandlung im Vordergrund, sondern der Mensch. Jede Haut ist anders – deshalb beginnt jede Behandlung mit einer ehrlichen Einschätzung und einer individuell abgestimmten Pflege.</p>
            </div>
            <div className="col-span-1 lg:col-span-1 border border-border rounded-2xl p-8 bg-card">
              <HeartPulse className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-3">Sanfte Behandlungen mit sichtbaren Ergebnissen</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Wir arbeiten bewusst mit sanften, hautschonenden Methoden, die langfristige Ergebnisse liefern. Ziel ist nicht eine schnelle Veränderung, sondern eine gesunde, natürliche Hautverbesserung.</p>
            </div>
            <div className="col-span-1 lg:col-span-1 border border-border rounded-2xl p-8 bg-card">
              <Sparkles className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-3">Moderne Technologie – verantwortungsvoll eingesetzt</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Unsere apparativen Behandlungen basieren auf moderner Technologie von SHR Germany. Alle Geräte werden gezielt und verantwortungsvoll eingesetzt.</p>
            </div>
            <div className="col-span-1 lg:col-span-2 border border-border rounded-2xl p-8 bg-card flex flex-col justify-center">
              <h3 className="font-serif text-xl mb-3">Diskretion, Ruhe & eine Atmosphäre zum Wohlfühlen</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">SKINDAS ist bewusst kein lauter Beautysalon. Unsere Kundinnen schätzen die ruhige Atmosphäre, diskrete Betreuung und das Gefühl, ernst genommen zu werden.</p>
            </div>
            <div className="col-span-1 lg:col-span-1 border border-border rounded-2xl p-8 bg-card flex flex-col justify-center">
              <Clock className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-3">Verlässlichkeit – im Studio & mobil</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Ob im Studio oder im mobilen Service: Verlässlichkeit, Pünktlichkeit und gleichbleibende Qualität sind für uns selbstverständlich.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leistungen Grid */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif mb-2 text-center">Unsere Leistungen – Ganzheitliche Beauty & Hautpflege</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
            Bei SKINDAS bieten wir ein durchdachtes Leistungsspektrum – von klassischer Hautpflege bis zu moderner apparativer Kosmetik. Jede Behandlung ist individuell abgestimmt.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const catServices = SERVICES.filter(s => s.categoryId === cat.id);
              const displayServices = catServices.slice(0, 5);
              const hasMore = catServices.length > 5;
              
              return (
              <div key={idx} className="border border-border rounded-[2rem] p-6 bg-card flex flex-col h-full hover:border-primary/50 transition-all shadow-sm group">
                <Link href={`/leistungen/kategorie/${cat.slug}`} className="block mb-4 pb-4 border-b border-border/50 group-hover:border-primary/50 transition-colors">
                  <h3 className="font-serif text-primary text-xl leading-snug group-hover:text-primary/80 transition-colors">{cat.name}</h3>
                </Link>
                <ul className="flex-1 flex flex-col gap-3 mb-6">
                  {displayServices.map((item, i) => (
                    <li key={i}>
                      <Link href={`/leistungen/${item.slug}`} className="text-sm text-muted-foreground flex items-center gap-2 hover:text-primary transition-colors">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                        <span className="line-clamp-2 leading-relaxed">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                  {hasMore && (
                    <li className="mt-2 text-xs italic text-muted-foreground/70">
                      + {catServices.length - 5} weitere Behandlungen...
                    </li>
                  )}
                </ul>
                <Link href={`/leistungen/kategorie/${cat.slug}`} className="mt-auto pt-4 text-xs uppercase tracking-wider font-semibold text-primary/80 group-hover:text-primary transition-colors flex items-center gap-2">
                  Alle ansehen <MoveRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* Trustpilot / Testimonials */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif mb-2">Bewertungen, die für sich sprechen</h2>
              <p className="text-muted-foreground">Viele begleiten uns über Jahre hinweg und empfehlen SKINDAS gerne weiter.</p>
            </div>
            <div className="flex items-center gap-2 mt-4 md:mt-0 text-xl font-bold">
              <Star className="w-8 h-8 fill-green-500 text-green-500" /> Trustpilot
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="p-8 border border-border rounded-2xl bg-card">
                <h4 className="font-serif uppercase tracking-widest text-primary text-sm mb-4">Erfahrungen Unserer Kundinnen</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic">
                  "Viele unserer Kundinnen schätzen vor allem die ruhige Atmosphäre, die persönliche Betreuung und die Zeit, die wir uns für jede Behandlung nehmen."
                </p>
                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-green-500 text-green-500" />)}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">ANNIE BEAR</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-card border-t border-border text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-4xl font-serif mb-4">Jetzt unverbindlich beraten lassen</h2>
          <p className="text-muted-foreground mb-8">Jede Haut ist anders. Deshalb beginnt bei SKINDAS jede Behandlung mit einem persönlichen Gespräch. Wir hören zu, beraten ehrlich und empfehlen nur das, was wirklich zu Ihnen passt.</p>
          <Link href="/kontakt">
            <Button size="lg" className="rounded-full h-14 px-10 font-serif text-lg bg-primary hover:bg-primary/90 text-primary-foreground border-none">
              Termin zur Beratung vereinbaren
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
