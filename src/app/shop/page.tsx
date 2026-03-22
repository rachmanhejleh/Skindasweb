"use client";

import { useCart, Product } from "@/lib/store";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_vital",
    name: "SKINDAS Vitality Serum",
    price: 89.00,
    image: "/images/5.png",
    description: "Hochkonzentriertes Anti-Aging Serum mit Hyaluronsäure."
  },
  {
    id: "prod_glow",
    name: "Radiant Glow Creme",
    price: 110.00,
    image: "/images/6.png",
    description: "Reichhaltige Tagespflege für einen perfekten Glow."
  },
  {
    id: "prod_mask",
    name: "Deep Cleansing Mask",
    price: 45.00,
    image: "/images/7.png",
    description: "Tiefenreinigende Maske für ein klares Hautbild."
  },
  {
    id: "prod_eye",
    name: "Luminous Eye Complex",
    price: 65.00,
    image: "/images/12.png",
    description: "Speziell entwickelte Augenpflege gegen feine Linien."
  }
];

export default function ShopPage() {
  const { addItem, setIsOpen, items } = useCart();
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background relative pt-24 pb-24">
      {/* Floating Cart Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-primary text-primary-foreground p-4 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center justify-center"
      >
        <ShoppingBag className="w-6 h-6" />
        {cartItemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {cartItemCount}
          </span>
        )}
      </button>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16 border-b border-border/50 pb-8">
          <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">SKINDAS Shop</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Entdecken Sie unsere exklusive Auswahl an Premium-Hautpflegeprodukten, die speziell auf die Bedürfnisse Ihrer Haut abgestimmt sind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
              <Link href={`/shop/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                  <Link href={`/shop/${product.id}`}>{product.name}</Link>
                </h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-serif text-xl font-medium">{product.price.toFixed(2)} €</span>
                  <Button onClick={() => addItem(product)} size="sm" className="rounded-full">In den Warenkorb</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
