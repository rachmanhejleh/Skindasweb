"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/profil");
    } catch (err: any) {
      setError(err.message || "Login fehlgeschlagen.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-24">
      <div className="w-full max-w-md bg-card p-8 rounded-3xl border border-border shadow-2xl">
        <h1 className="text-3xl font-serif text-primary mb-2 text-center">Willkommen zurück</h1>
        <p className="text-muted-foreground text-center mb-8">Bitte loggen Sie sich in Ihr Konto ein.</p>
        
        {error && <div className="bg-red-500/10 text-red-500 p-3 rounded-xl text-sm mb-6">{error}</div>}

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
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
          <Button type="submit" size="lg" className="rounded-xl h-14 font-serif text-lg mt-4 shrink-0 transition-opacity">
            Einloggen
          </Button>
        </form>
        
        <p className="text-center mt-6 text-sm text-muted-foreground">
          Noch kein Konto? <Link href="/register" className="text-primary hover:underline">Jetzt registrieren</Link>
        </p>
      </div>
    </div>
  );
}
