import React, { useState } from "react";
import { Language, TRANSLATIONS } from "../types";
import { Logo } from "./Logo";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

export interface CustomUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export default function LoginView({ onLogin, lang }: { onLogin: (user: CustomUser) => void, lang: Language }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      onLogin({
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "Utente",
        photoURL: user.photoURL || undefined
      });
    } catch (err: any) {
      console.error(err);
      setError(err.code === "auth/unauthorized-domain" ? "Dominio non autorizzato. Aggiungi questo URL ai domini autorizzati nella Firebase Console (Authentication -> Settings -> Authorized domains)." : err.code === "auth/operation-not-allowed" ? "L'accesso con Google non è abilitato. Abilitalo nella Firebase Console (Authentication -> Sign-in method)." : "Errore durante l'accesso con Google. Assicurati di aver configurato tutto correttamente su Firebase.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-400/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-purple-400/10 blur-[100px]" />
      </div>

      <div className="w-full max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200/50 dark:border-slate-700/50 relative z-10">
        <div className="flex flex-col items-center mb-10">
          <Logo className="w-16 h-16 mb-6 drop-shadow-md" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-display text-center tracking-tight">FinanceBro</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-center text-sm md:text-base leading-relaxed">
            Accedi per gestire le tue finanze e ottenere consigli personalizzati.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        <button 
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold transition-all shadow-sm active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span>Accedi con Google</span>
            </>
          )}
        </button>

        <p className="mt-8 text-xs text-center text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
          Accedendo, accetti che i tuoi dati vengano salvati in modo sicuro e sincronizzati sui tuoi dispositivi.
        </p>
      </div>
    </div>
  );
}
