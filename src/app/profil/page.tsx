"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Calendar, PackageOpen, LogOut, User } from "lucide-react";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function ProfilPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    async function fetchBookings() {
      if (!user) return;
      const q = query(collection(db, "bookings"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    }
    fetchBookings();
  }, [user]);

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Laden...</div>;
  }

  const handleLogout = () => {
    signOut(auth);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-5xl">
         
         {/* Profile Header */}
         <div className="bg-card border border-border rounded-3xl p-8 mb-8 flex flex-col md:flex-row items-center justify-between shadow-sm">
            <div className="flex items-center gap-6">
               <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <User className="w-10 h-10" />
               </div>
               <div>
                 <h1 className="text-3xl font-serif text-foreground">{user.displayName || "Kunde"}</h1>
                 <p className="text-muted-foreground">{user.email}</p>
               </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="mt-6 md:mt-0 rounded-full text-red-500 border-red-500/30 hover:bg-red-500/10">
              <LogOut className="w-4 h-4 mr-2" /> Abmelden
            </Button>
         </div>

         {/* Dashboard Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Bookings */}
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
               <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-6">
                 <h2 className="text-xl font-serif flex items-center gap-2">
                   <Calendar className="w-5 h-5 text-primary" /> Meine Termine
                 </h2>
               </div>
               
               {bookings.length === 0 ? (
                 <p className="text-muted-foreground text-sm italic">Sie haben noch keine Termine gebucht.</p>
               ) : (
                 <div className="flex flex-col gap-4">
                   {bookings.map((booking) => (
                     <div key={booking.id} className="p-4 rounded-xl border border-border bg-background">
                       <span className="text-xs uppercase tracking-wider text-primary font-semibold block mb-1">{booking.service}</span>
                       <div className="flex justify-between items-center text-sm">
                         <span>{new Date(booking.date).toLocaleDateString()} um {booking.time} Uhr</span>
                         <span className="px-3 py-1 bg-muted rounded-full text-xs">Bestätigt</span>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
            </div>

            {/* Orders */}
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
               <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-6">
                 <h2 className="text-xl font-serif flex items-center gap-2">
                   <PackageOpen className="w-5 h-5 text-primary" /> Meine Bestellungen
                 </h2>
               </div>
               <p className="text-muted-foreground text-sm italic">Noch keine Produkte bestellt.</p>
            </div>
            
         </div>
      </div>
    </div>
  );
}
