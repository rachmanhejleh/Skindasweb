import { notFound } from "next/navigation";
import { SERVICE_CATEGORIES, SERVICES } from "@/lib/data-services";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.slug === resolvedParams.slug);

  if (!category) {
    return {
      title: 'Kategorie nicht gefunden | SKINDAS',
    }
  }

  return {
    title: `${category.name} | SKINDAS Leistungen`,
    description: `Entdecken Sie unsere Behandlungen im Bereich ${category.name} bei SKINDAS.`,
  }
}


export default async function CategoryPage({
  params,
}: Props) {
  const resolvedParams = await params;
  
  // Find category based on slug
  const category = SERVICE_CATEGORIES.find((c) => c.slug === resolvedParams.slug);
  
  if (!category) {
    notFound();
  }

  // Get all services belonging to this category
  const categoryServices = SERVICES.filter((s) => s.categoryId === category.id);

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Breadcrumb & Navigation */}
        <div className="mb-12">
          <Link
            href="/leistungen"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Übersicht
          </Link>
        </div>

        {/* Hero Section for Category */}
        <div className="mb-16 border-b border-border pb-12">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
            {category.name}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Spezialisierte Behandlungen im Bereich {category.name}. Wir bieten Ihnen individuelle 
            Pflegeroutinen und modernste apparative Methoden, um Ihre natürliche Schönheit zu unterstreichen.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categoryServices.map((service) => (
            <Link 
              key={service.id} 
              href={`/leistungen/${service.slug}`}
              className="group flex flex-col justify-between block border border-border bg-card rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div>
                <h3 className="font-serif text-2xl text-primary mb-3 group-hover:text-primary/80 transition-colors">
                  {service.name}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Dauer: ca. {service.duration} Min.
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Ab {service.price}€
                  </span>
                </div>
              </div>
              
              <div className="mt-auto flex items-center justify-between text-sm font-medium uppercase tracking-wider text-primary opacity-80 group-hover:opacity-100">
                <span>Details ansehen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
        
        {/* No Services Fallback */}
        {categoryServices.length === 0 && (
          <div className="text-center py-24 border border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground">Derzeit sind keine Behandlungen in dieser Kategorie gelistet.</p>
          </div>
        )}
      </div>
    </main>
  );
}
