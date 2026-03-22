"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { db } from "@/lib/firebase";
import { collection, query, getDocs, updateDoc, doc, orderBy } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Calendar, User, Clock, ShieldAlert, Settings } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/data-services";

export default function AdminDashboard() {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("bookings");
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      } else if (role !== "admin") {
        router.push("/profil"); // Redirect non-admins
      }
    }
  }, [user, role, loading, router]);

  useEffect(() => {
    async function fetchData() {
      if (!user || role !== "admin") return;

      // Fetch all bookings
      const qBookings = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
      const bSnap = await getDocs(qBookings);
      setBookings(bSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      // Fetch all users
      const qUsers = query(collection(db, "users"), orderBy("createdAt", "desc"));
      const uSnap = await getDocs(qUsers);
      setUsers(uSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    }
    fetchData();
  }, [user]);

  const updateRole = async (userId: string, newRole: string) => {
    try {
      await updateDoc(doc(db, "users", userId), { role: newRole, assignedServices: [] });
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole, assignedServices: [] } : u));
    } catch (e) {
      console.error(e);
      alert("Fehler beim Aktualisieren der Rolle.");
    }
  };

  const saveStaffServices = async (userId: string) => {
    try {
      await updateDoc(doc(db, "users", userId), { assignedServices: selectedServices });
      setUsers(users.map(u => u.id === userId ? { ...u, assignedServices: selectedServices } : u));
      setEditingStaffId(null);
      alert("Leistungen erfolgreich zugewiesen.");
    } catch (e) {
      console.error(e);
      alert("Fehler beim Speichern der Leistungen.");
    }
  };

  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), { status: newStatus });
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    } catch (e) {
      console.error(e);
    }
  };

  if (loading || !user || role !== "admin") return (
    <div className="min-h-screen flex items-center justify-center pt-24"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"></div></div>
  );

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-serif text-primary flex items-center gap-3">
               <ShieldAlert className="w-8 h-8" /> Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">Herzlich willkommen, {user.displayName}. Hier verwalten Sie das gesamte SKINDAS System.</p>
          </div>
          <div className="flex gap-2">
            <Button variant={activeTab === "bookings" ? "default" : "outline"} onClick={() => setActiveTab("bookings")} className="rounded-full">Alle Buchungen</Button>
            <Button variant={activeTab === "users" ? "default" : "outline"} onClick={() => setActiveTab("users")} className="rounded-full">Benutzerverwaltung</Button>
          </div>
        </div>

        {activeTab === "bookings" && (
          <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-xl">
            <h2 className="text-2xl font-serif mb-6 flex items-center gap-2"><Calendar className="w-5 h-5 text-primary" /> Letzte Buchungen</h2>
            {bookings.length === 0 ? <p className="text-muted-foreground">Keine Buchungen vorhanden.</p> : (
              <div className="flex flex-col gap-4">
                {bookings.map(booking => (
                  <div key={booking.id} className="p-5 border border-border/50 bg-background rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-4 hover:border-primary/30 transition-colors">
                     <div>
                       <h3 className="font-semibold text-lg">{booking.service}</h3>
                       <div className="text-sm text-muted-foreground grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1 mt-2">
                         <span className="flex items-center gap-1"><User className="w-3 h-3" /> Kunde: {booking.customerInfo?.name || "Unbekannt"}</span>
                         <span className="flex items-center gap-1"><User className="w-3 h-3 text-primary" /> Mitarbeiter: {booking.staff}</span>
                         <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(booking.date).toLocaleDateString()}</span>
                         <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {booking.time} Uhr</span>
                       </div>
                     </div>
                     <div className="flex items-center gap-3">
                       <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${booking.status === 'confirmed' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
                         {booking.status === 'confirmed' ? 'Bestätigt' : 'Ausstehend'}
                       </span>
                       {booking.status !== 'confirmed' && (
                         <Button onClick={() => updateBookingStatus(booking.id, 'confirmed')} size="sm" variant="outline" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white rounded-full">
                           Bestätigen
                         </Button>
                       )}
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-xl">
             <h2 className="text-2xl font-serif mb-6 flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Systembenutzer</h2>
             <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                 <thead>
                   <tr className="border-b border-border">
                     <th className="pb-3 px-2 font-medium text-muted-foreground">Name</th>
                     <th className="pb-3 px-2 font-medium text-muted-foreground">Email</th>
                     <th className="pb-3 px-2 font-medium text-muted-foreground">Registriert am</th>
                     <th className="pb-3 px-2 font-medium text-muted-foreground">Rolle (Role)</th>
                     <th className="pb-3 px-2 font-medium text-muted-foreground">Aktion</th>
                   </tr>
                 </thead>
                 <tbody>
                   {users.map(u => (
                     <tr key={u.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                       <td className="py-4 px-2 font-medium">{u.name}</td>
                       <td className="py-4 px-2 text-muted-foreground text-sm">{u.email}</td>
                       <td className="py-4 px-2 text-muted-foreground text-sm">{new Date(u.createdAt).toLocaleDateString()}</td>
                       <td className="py-4 px-2">
                         <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-500' : u.role === 'staff' ? 'bg-blue-500/10 text-blue-500' : 'bg-gray-500/10 text-gray-500'}`}>
                           {u.role || 'customer'}
                         </span>
                       </td>
                       <td className="py-4 px-2 flex flex-col gap-2">
                         <div className="flex gap-2">
                           {u.role !== 'admin' && (
                             <>
                               {u.role !== 'staff' && <Button onClick={() => updateRole(u.id, 'staff')} size="sm" variant="outline" className="h-8 text-xs rounded-full">Zum Staff machen</Button>}
                               <Button onClick={() => updateRole(u.id, 'admin')} size="sm" variant="outline" className="h-8 text-xs rounded-full border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white">Zum Admin machen</Button>
                             </>
                           )}
                           {u.role === 'staff' && (
                             <Button onClick={() => updateRole(u.id, 'customer')} size="sm" variant="outline" className="h-8 text-xs rounded-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white">Rolle entfernen</Button>
                           )}
                         </div>
                         {u.role === 'staff' && (
                           <>
                             <Button 
                               onClick={() => { setEditingStaffId(u.id); setSelectedServices(u.assignedServices || []); }} 
                               size="sm" variant="outline" className="h-8 text-xs rounded-full w-max flex items-center gap-1"
                             >
                               <Settings className="w-3 h-3" /> Zugewiesene Leistungen bearbeiten
                             </Button>
                             
                             {/* Mini-Modal inline for Service Selection */}
                             {editingStaffId === u.id && (
                               <div className="mt-3 p-4 border border-primary/20 bg-primary/5 rounded-xl">
                                 <h4 className="text-sm font-semibold mb-3">Leistungen für {u.name} auswählen:</h4>
                                 <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto mb-4 pr-2 custom-scrollbar">
                                   {SERVICE_CATEGORIES.map(cat => {
                                     const catServices = SERVICES.filter(s => s.categoryId === cat.id);
                                     if(catServices.length === 0) return null;
                                     return (
                                       <div key={cat.id} className="flex flex-col gap-1">
                                         <h5 className="text-xs font-bold text-primary uppercase pb-1 mb-1 border-b border-primary/10 tracking-widest">{cat.name}</h5>
                                         {catServices.map(srv => (
                                           <label key={srv.id} className="flex items-start gap-2 text-sm cursor-pointer py-0.5 hover:text-primary transition-colors">
                                             <input 
                                               type="checkbox" 
                                               checked={selectedServices.includes(srv.id)} 
                                               onChange={(e) => {
                                                 if(e.target.checked) setSelectedServices([...selectedServices, srv.id]);
                                                 else setSelectedServices(selectedServices.filter(id => id !== srv.id));
                                               }}
                                               className="w-4 h-4 rounded border-primary mt-0.5" 
                                             />
                                             <span className="leading-snug">{srv.name}</span>
                                           </label>
                                         ))}
                                       </div>
                                     );
                                   })}
                                 </div>
                                 <div className="flex gap-2">
                                    <Button onClick={() => saveStaffServices(u.id)} size="sm" className="h-8 text-xs rounded-full">Speichern</Button>
                                    <Button onClick={() => setEditingStaffId(null)} size="sm" variant="outline" className="h-8 text-xs rounded-full">Abbrechen</Button>
                                 </div>
                               </div>
                             )}
                           </>
                         )}
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
