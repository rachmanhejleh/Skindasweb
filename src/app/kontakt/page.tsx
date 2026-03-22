"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Clock, CheckCircle2, ChevronRight, ChevronLeft, User as UserIcon, Sparkles } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import { useAuth } from "@/lib/auth-context";
import { SERVICE_CATEGORIES, SERVICES, TIME_SLOTS } from "@/lib/data-services";

export default function KontaktPage() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(SERVICE_CATEGORIES[0].id);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [dynamicStaff, setDynamicStaff] = useState<any[]>([]);
  
  const [customerInfo, setCustomerInfo] = useState({
    name: "", email: "", phone: "", notes: ""
  });

  // Pre-fill user data
  useEffect(() => {
    if (user) setCustomerInfo(prev => ({ ...prev, name: user.displayName || "", email: user.email || "" }));
  }, [user]);

  // Fetch dynamic staff members from Firestore
  useEffect(() => {
    async function fetchStaff() {
      try {
        const q = query(collection(db, "users"), where("role", "in", ["staff", "admin"]));
        const snap = await getDocs(q);
        const staffDocs = snap.docs.map(d => ({
           id: d.id, 
           name: d.data().name || "Mitarbeiter", 
           role: d.data().role === "admin" ? "Management & Experte" : "Beauty Experte", 
           avatar: d.data().name ? d.data().name.charAt(0).toUpperCase() : "S", 
           color: "bg-primary", 
           assignedServices: d.data().assignedServices || [] 
        }));
        setDynamicStaff(staffDocs);
      } catch (e) {
        console.error("Fehler beim Laden der Mitarbeiter:", e);
      }
    }
    fetchStaff();
  }, []);

  // When moving to Step 2, if service only has 1 staff, auto-select them
  useEffect(() => {
    if (step === 2 && selectedService) {
      const allowed = dynamicStaff.filter(s => s.assignedServices.includes(selectedService.id));
      if (allowed.length === 1) {
        setSelectedStaff(allowed[0]);
      }
    }
  }, [step, selectedService, dynamicStaff]);

  // Check Availability Logic (Step 3)
  useEffect(() => {
    async function checkAvailability() {
      if (!selectedService || !selectedStaff || !date) return;
      let slots = [...TIME_SLOTS];
      try {
        const q = query(
          collection(db, "bookings"),
          where("staffId", "==", selectedStaff.id),
          where("date", "==", date),
          where("status", "in", ["pending", "confirmed"])
        );
        const querySnapshot = await getDocs(q);
        const bookedTimes = querySnapshot.docs.map(doc => doc.data().time);
        slots = slots.filter(slot => !bookedTimes.includes(slot));
        setAvailableTimes(slots);
      } catch (error) {
        console.error("Fehler beim Laden der Zeiten:", error);
        setAvailableTimes(slots); // Allow all if fails, admin can reject
      }
    }
    checkAvailability();
  }, [selectedService, selectedStaff, date]);

  const handleNext = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && !selectedStaff) return;
    if (step === 3 && (!date || !time)) return;
    setDirection(1);
    setStep(s => s + 1);
  };

  const handlePrev = () => {
    if (step === 2) {
       setSelectedStaff(null);
       setDate(""); setTime("");
    }
    setDirection(-1);
    setStep(s => s - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "bookings"), {
        userId: user?.uid || "guest",
        serviceId: selectedService.id,
        service: selectedService.name,
        staffId: selectedStaff.id,
        staff: selectedStaff.name,
        date,
        time,
        duration: selectedService.duration,
        price: selectedService.price,
        customerInfo,
        status: "pending",
        createdAt: new Date().toISOString()
      });
      setDirection(1);
      setStep(5); // Success step
    } catch (error) {
      alert("Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const variants = {
    enter: (direction: number) => ({ x: direction > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.3 } },
    exit: (direction: number) => ({ x: direction > 0 ? -50 : 50, opacity: 0, transition: { duration: 0.3 } })
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const filteredServices = SERVICES.filter(s => s.categoryId === selectedCategoryId);
  const allowedStaffForService = selectedService ? dynamicStaff.filter(s => s.assignedServices.includes(selectedService.id)) : [];

  return (
    <div className="flex flex-col min-h-screen bg-background pt-24 pb-12">
      <section className="text-center py-12 md:py-16">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">Termin vereinbaren</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
               Wählen Sie Behandlung, Experte und Ihre Wunschzeit.
            </p>
         </div>
      </section>

      <section className="overflow-hidden flex-1">
         <div className="container mx-auto px-4 max-w-4xl">
            
            {/* Progress Bar */}
            <div className="flex justify-between items-center mb-12 relative px-4 md:px-12">
               <div className="absolute top-1/2 left-4 right-4 md:left-12 md:right-12 h-1 bg-border -z-10 -translate-y-1/2 rounded-full" />
               <div className="absolute top-1/2 left-4 md:left-12 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-500" style={{ width: `${((step - 1) / 3) * 100}%` }} />
               {[1, 2, 3, 4].map((num) => (
                 <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 shadow-sm ${step >= num ? "bg-primary text-primary-foreground" : "bg-card border-2 border-border text-muted-foreground"}`}>
                   {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
                 </div>
               ))}
            </div>

            <div className="bg-card border border-border shadow-2xl rounded-[2rem] p-6 md:p-12 min-h-[550px] relative flex flex-col">
              <AnimatePresence mode="wait" custom={direction}>
                
                {/* STEP 1: SERVICE */}
                {step === 1 && (
                  <motion.div key="step1" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" className="flex flex-col h-full flex-1">
                    <h2 className="text-2xl md:text-3xl font-serif text-primary mb-6">Was dürfen wir für Sie tun?</h2>
                    
                    {/* Category Tabs */}
                    <div className="flex overflow-x-auto gap-2 pb-4 mb-6 scrollbar-hide">
                      {SERVICE_CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => { setSelectedCategoryId(cat.id); setSelectedService(null); }}
                          className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategoryId === cat.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 content-start">
                      {filteredServices.map(service => (
                        <div 
                          key={service.id} 
                          onClick={() => setSelectedService(service)}
                          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${selectedService?.id === service.id ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' : 'border-border hover:border-primary/40 bg-background'}`}
                        >
                          <h3 className="font-semibold text-lg text-foreground mb-3">{service.name}</h3>
                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> {service.duration} Min</span>
                            <span className="flex items-center gap-2 font-medium">Ab {service.price} €</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: STAFF */}
                {step === 2 && (
                  <motion.div key="step2" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" className="flex flex-col h-full flex-1">
                    <h2 className="text-2xl md:text-3xl font-serif text-primary mb-2">Ihr Wunsch-Experte</h2>
                    <p className="text-muted-foreground mb-8">Wählen Sie Ihre bevorzugte Spezialistin für "{selectedService?.name}".</p>
                    
                    {allowedStaffForService.length === 0 ? (
                       <div className="text-orange-500 bg-orange-500/10 border border-orange-500/20 p-6 rounded-2xl flex-1 flex items-center justify-center text-center">
                         Für diese Leistung wurde noch kein Mitarbeiter zugewiesen. Bitte wählen Sie eine andere Leistung.
                       </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 content-start">
                        {allowedStaffForService.map(staff => (
                          <div 
                            key={staff.id} 
                            onClick={() => setSelectedStaff(staff)}
                            className={`p-6 rounded-3xl border-2 cursor-pointer transition-all flex items-center gap-6 ${selectedStaff?.id === staff.id ? 'border-primary bg-primary/5 shadow-lg scale-[1.02]' : 'border-border hover:border-primary/40 bg-background'}`}
                          >
                            <div className={`w-16 h-16 rounded-full ${staff.color || 'bg-primary'} text-white flex items-center justify-center font-serif text-2xl font-bold shadow-inner`}>
                              {staff.avatar}
                            </div>
                            <div>
                              <h3 className="font-serif text-xl text-foreground">{staff.name}</h3>
                              <span className="text-sm text-muted-foreground">{staff.role}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 3: DATE & TIME */}
                {step === 3 && (
                  <motion.div key="step3" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" className="flex flex-col h-full flex-1">
                    <h2 className="text-2xl md:text-3xl font-serif text-primary mb-2">Datum & Uhrzeit bei {selectedStaff?.name}</h2>
                    <p className="text-muted-foreground mb-8">Wählen Sie einen passenden Termin für <strong>{selectedService?.name}</strong> ({selectedService?.duration} Min).</p>
                    
                    <div className="flex-1 flex flex-col md:flex-row gap-8 lg:gap-12">
                       <div className="flex flex-col gap-3 w-full md:w-1/2">
                         <label className="text-sm font-medium text-foreground flex items-center gap-2">
                           <CalendarIcon className="w-4 h-4 text-primary" /> Wunschdatum
                         </label>
                         <input 
                           type="date" 
                           min={todayStr}
                           value={date}
                           onChange={(e) => { setDate(e.target.value); setTime(""); }}
                           className="h-14 w-full p-4 rounded-xl border-2 border-border bg-background focus:outline-none focus:border-primary shadow-sm"
                         />
                       </div>

                       <div className="flex flex-col gap-3 w-full md:w-1/2">
                         <label className="text-sm font-medium text-foreground flex items-center gap-2">
                           <Clock className="w-4 h-4 text-primary" /> Verfügbare Uhrzeiten
                         </label>
                         {!date ? (
                            <div className="h-14 flex items-center text-muted-foreground text-sm italic border-2 border-dashed border-border rounded-xl px-4 bg-muted/30">
                              Bitte wählen Sie zuerst ein Datum.
                            </div>
                         ) : availableTimes.length === 0 ? (
                           <div className="text-red-500 text-sm bg-red-500/10 p-4 rounded-xl border border-red-500/20">
                             Leider sind an diesem Tag keine Termine bei {selectedStaff?.name} verfügbar. Bitte wählen Sie einen anderen Tag.
                           </div>
                         ) : (
                           <div className="grid grid-cols-3 gap-3">
                             {availableTimes.map(t => (
                               <button
                                 key={t}
                                 onClick={() => setTime(t)}
                                 className={`px-3 py-3 rounded-xl border-2 transition-all font-medium text-sm ${time === t ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'bg-background border-border hover:border-primary/50 text-foreground'}`}
                               >
                                 {t}
                               </button>
                             ))}
                           </div>
                         )}
                       </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: CUSTOMER INFO */}
                {step === 4 && (
                  <motion.form key="step4" onSubmit={handleSubmit} custom={direction} variants={variants} initial="enter" animate="center" exit="exit" className="flex flex-col h-full flex-1">
                    <h2 className="text-2xl md:text-3xl font-serif text-primary mb-6">Letzter Schritt: Ihre Daten</h2>
                    
                    <div className="flex-1 flex flex-col gap-5">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                         <div className="flex flex-col gap-2">
                           <label className="text-sm font-medium text-muted-foreground">Vollständiger Name</label>
                           <input required type="text" value={customerInfo.name} onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})} className="h-12 bg-background border-2 border-border rounded-xl px-4 focus:border-primary focus:outline-none" />
                         </div>
                         <div className="flex flex-col gap-2">
                           <label className="text-sm font-medium text-muted-foreground">Telefonnummer</label>
                           <input type="tel" required value={customerInfo.phone} onChange={e => setCustomerInfo({...customerInfo, phone: e.target.value})} className="h-12 bg-background border-2 border-border rounded-xl px-4 focus:border-primary focus:outline-none" />
                         </div>
                       </div>
                       <div className="flex flex-col gap-2">
                         <label className="text-sm font-medium text-muted-foreground">E-Mail Adresse</label>
                         <input required type="email" value={customerInfo.email} onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})} className="h-12 bg-background border-2 border-border rounded-xl px-4 focus:border-primary focus:outline-none" />
                       </div>
                       <div className="flex flex-col gap-2">
                         <label className="text-sm font-medium text-muted-foreground">Besondere Wünsche oder Anmerkungen (Optional)</label>
                         <textarea value={customerInfo.notes} onChange={e => setCustomerInfo({...customerInfo, notes: e.target.value})} className="h-24 bg-background border-2 border-border rounded-xl p-4 focus:border-primary focus:outline-none resize-none"></textarea>
                       </div>
                    </div>

                    <div className="mt-8 p-5 bg-primary/5 border border-primary/20 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-6">
                       <div className="text-sm text-foreground flex-1">
                         <h4 className="font-serif text-lg text-primary mb-1">Zusammenfassung</h4>
                         <p><strong>{selectedService.name}</strong> ({selectedService.duration} Min) bei <strong>{selectedStaff.name}</strong>.</p>
                         <p>Termin: <strong>{new Date(date).toLocaleDateString()}</strong> um <strong>{time} Uhr</strong>.</p>
                       </div>
                       <Button type="submit" disabled={isSubmitting} size="lg" className="rounded-full shadow-lg font-serif tracking-widest text-base w-full sm:w-auto h-14 px-8">
                         {isSubmitting ? "Wird gebucht..." : "Verbindlich Buchen"}
                       </Button>
                    </div>
                  </motion.form>
                )}

                {/* SUCCESS */}
                {step === 5 && (
                  <motion.div key="step5" custom={direction} variants={variants} initial="enter" animate="center" exit="exit" className="flex flex-col items-center justify-center text-center h-full min-h-[450px] flex-1">
                    <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-inner border border-green-500/20">
                      <Sparkles className="w-12 h-12" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">Vielen Dank für Ihre Buchung!</h2>
                    <p className="text-muted-foreground max-w-lg text-lg mb-8">
                      Ihre Terminanfrage für {selectedService?.name} bei {selectedStaff?.name} ist erfolgreich eingegangen. Sie erhalten in Kürze eine Bestätigung.
                    </p>
                    <Button onClick={() => window.location.href = "/"} variant="outline" size="lg" className="rounded-full h-14 px-8 border-2 border-primary text-primary hover:bg-primary/10">
                      Zurück zur Startseite
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons for Steps 1-3 */}
              {step < 4 && (
                <div className="flex justify-between pt-8 mt-8 border-t border-border/50">
                  <Button variant="ghost" onClick={handlePrev} disabled={step === 1} className="rounded-full text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="w-5 h-5 mr-1" /> Zurück
                  </Button>
                  <Button 
                    onClick={handleNext} 
                    disabled={(step === 1 && !selectedService) || (step === 2 && !selectedStaff) || (step === 3 && (!date || !time))} 
                    className="rounded-full px-8 shadow-md"
                  >
                    Weiter <ChevronRight className="w-5 h-5 ml-1" />
                  </Button>
                </div>
              )}
            </div>

         </div>
      </section>
    </div>
  );
}
