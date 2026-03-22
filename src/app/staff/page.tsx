"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { db } from "@/lib/firebase";
import { collection, query, getDocs, orderBy, updateDoc, doc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Calendar, Clock, User, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StaffDashboard() {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      } else if (role !== "staff" && role !== "admin") {
        router.push("/profil"); // Redirect non-staff
      }
    }
  }, [user, role, loading, router]);

  useEffect(() => {
    async function fetchBookings() {
      if (!user || (role !== "staff" && role !== "admin")) return;
      
      // Fetch bookings (you could filter by 'where("staff", "==", user.displayName)' if strict mapping is needed)
      // For now, staff sees all confirmed bookings or we can filter just their own.
      const qBookings = query(collection(db, "bookings"), orderBy("date", "asc"));
      const bSnap = await getDocs(qBookings);
      
      const allBookings = bSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      
      // Filter strictly by their Name (since name is saved in staff inside bindings)
      // Admins see all. Staff see only theirs.
      const myBookings = role === "admin" ? allBookings : allBookings.filter(b => (b as any).staffId === user.uid || (b as any).staff === user.displayName);
      setBookings(myBookings);
    }
    fetchBookings();
  }, [user, role]);

  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), { status: newStatus });
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    } catch (e) {
      console.error(e);
      alert("Fehler beim Aktualisieren.");
    }
  };

  if (loading || !user || (role !== "staff" && role !== "admin")) return (
    <div className="min-h-screen flex items-center justify-center pt-24"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"></div></div>
  );

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-4xl font-serif text-primary flex items-center gap-3">
             <Sparkles className="w-8 h-8" /> Mitarbeiter Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">Willkommen, {user.displayName}. Hier hast du eine Übersicht über alle anstehenden Termine.</p>
        </div>

        <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-xl">
          <h2 className="text-2xl font-serif mb-6 flex items-center gap-2"><Calendar className="w-5 h-5 text-primary" /> Terminkalender</h2>
          {bookings.length === 0 ? <p className="text-muted-foreground">Keine Termine vorhanden.</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map(booking => (
                <div key={booking.id} className="p-6 border border-border/50 bg-background rounded-2xl flex flex-col gap-3 hover:border-primary/50 transition-colors">
                   <div className="flex justify-between items-start">
                     <h3 className="font-serif text-xl">{booking.service}</h3>
                     <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase w-max mb-2 ${booking.status === 'confirmed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20'}`}>
                       {booking.status === 'confirmed' ? 'Bestätigt' : 'Ausstehend'}
                     </span>
                     
                     {booking.status !== 'confirmed' && (
                         <Button onClick={() => updateBookingStatus(booking.id, 'confirmed')} size="sm" variant="outline" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white rounded-full">
                           Termin Bestätigen
                         </Button>
                     )}
                   </div>
                   
                   <div className="flex flex-col gap-2 mt-2">
                     <span className="flex items-center gap-2 text-sm text-foreground"><User className="w-4 h-4 text-primary" /> Kunde: <strong>{booking.customerInfo?.name || "Unbekannt"}</strong></span>
                     <span className="flex items-center gap-2 text-sm text-muted-foreground"><User className="w-4 h-4" /> Zugewiesen: {booking.staff}</span>
                     
                     <div className="flex items-center gap-4 mt-2 p-3 bg-muted rounded-xl">
                       <span className="flex items-center gap-2 text-sm font-medium"><Calendar className="w-4 h-4 text-primary" /> {new Date(booking.date).toLocaleDateString()}</span>
                       <span className="flex items-center gap-2 text-sm font-medium"><Clock className="w-4 h-4 text-primary" /> {booking.time} Uhr</span>
                     </div>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
