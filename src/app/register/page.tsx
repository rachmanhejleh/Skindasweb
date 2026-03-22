"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Update Auth Profile
      await updateProfile(userCredential.user, { displayName: name });
      
      // Save user to Firestore users collection
      await setDoc(doc(db, "users", userCredential.user.uid), {
        name,
        email,
        role: "customer",
        createdAt: new Date().toISOString()
      });

      router.push("/profil");
    } catch (err: any) {
      setError(err.message || "Registrierung fehlgeschlagen.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-24">
      <div className="w-full max-w-md bg-card p-8 rounded-3xl border border-border shadow-2xl">
        <h1 className="text-3xl font-serif text-primary mb-2 text-center">Konto erstellen</h1>
        <p className="text-muted-foreground text-center mb-8">Werden Sie Teil der SKINDAS Familie.</p>
        
        {error && <div className="bg-red-500/10 text-red-500 p-3 rounded-xl text-sm mb-6">{error}</div>}

        <form onSubmit={handleRegister} className="flex flex-col gap-5">
           <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Vollständiger Name</label>
            <input 
              type="text" 
              required 
              className="h-12 rounded-xl border border-border bg-background px-4 focus:outline-none focus:border-primary transition-colors"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Email</label>
            <input 
              type="email" 
              required 
              className="h-12 rounded-xl border border-border bg-background px-4 focus:outline-none focus:border-primary transition-colors"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Passwort</label>
            <input 
              type="password" 
              required 
              className="h-12 rounded-xl border border-border bg-background px-4 focus:outline-none focus:border-primary transition-colors"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" className="rounded-xl h-14 font-serif text-lg mt-4">
            Registrieren
          </Button>
        </form>
        
        <p className="text-center mt-6 text-sm text-muted-foreground">
          Bereits ein Konto? <Link href="/login" className="text-primary hover:underline">Hier einloggen</Link>
        </p>
      </div>
    </div>
  );
}
