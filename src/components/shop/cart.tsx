"use client";

import { useCart } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { X, Minus, Plus, ShoppingBag, Loader2 } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function CartSlideOut() {
  const { user } = useAuth();
  const { items, isOpen, setIsOpen, removeItem, addItem, getCartTotal } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, userId: user?.uid }),
      });
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url; // Redirect to Stripe Checkout
      } else {
        alert("Checkout Fehler: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Ein Fehler ist aufgetreten.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Cart Panel */}
          <motion.div 
            initial={{ x: "100%" }} 
            animate={{ x: 0 }} 
            exit={{ x: "100%" }} 
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border z-50 shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h2 className="text-2xl font-serif text-primary flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" /> Warenkorb
              </h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p>Ihr Warenkorb ist leer.</p>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>Weiter einkaufen</Button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-background border border-border p-3 rounded-2xl">
                    <div className="relative w-20 h-20 bg-muted rounded-xl overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <h4 className="font-medium text-sm text-foreground line-clamp-1">{item.name}</h4>
                      <span className="text-primary font-serif font-medium mt-1">{(item.price * item.quantity).toFixed(2)} €</span>
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center gap-2 bg-muted rounded-full px-2 py-1">
                          <button onClick={() => removeItem(item.id)} className="w-6 h-6 flex items-center justify-center rounded-full bg-background hover:bg-red-500/10 hover:text-red-500 transition-colors">
                            {item.quantity > 1 ? <Minus className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          </button>
                          <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => addItem(item)} className="w-6 h-6 flex items-center justify-center rounded-full bg-background hover:bg-primary/10 hover:text-primary transition-colors">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-border/50 bg-background/50 backdrop-blur-md">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-muted-foreground">Gesamtsumme</span>
                  <span className="text-3xl font-serif text-foreground">{getCartTotal().toFixed(2)} €</span>
                </div>
                <Button onClick={handleCheckout} disabled={isCheckingOut} size="lg" className="w-full rounded-full h-14 font-serif text-lg gap-2">
                  {isCheckingOut ? <Loader2 className="w-5 h-5 animate-spin" /> : "Zur Kasse (Stripe)"}
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-4">Visa, Mastercard, Apple Pay, Google Pay</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
