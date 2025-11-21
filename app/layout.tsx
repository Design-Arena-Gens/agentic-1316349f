"use client";

import "@/app/globals.css";
import { Source_Sans_3 } from "next/font/google";
import { ReactNode, useEffect, useState } from "react";

const font = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans"
});

type Theme = "light" | "dark";

export default function RootLayout({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem("theme") as Theme | null;
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggle = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("theme", next);
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <html lang="fr" className={`${font.variable} font-sans`}>
      <body>
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-400">
                  Atelier Agentique
                </p>
                <h1 className="text-2xl font-semibold">Forge IA pour Make</h1>
              </div>
              <button
                onClick={toggle}
                className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-sm text-slate-100 shadow transition hover:border-brand-500 hover:text-brand-200"
                type="button"
              >
                Mode {theme === "dark" ? "clair" : "sombre"}
              </button>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
          <footer className="border-t border-slate-800 bg-slate-900/60">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <span>© {new Date().getFullYear()} Atelier Agentique</span>
              <span>
                Conçu pour générer des scénarios Make enrichis d’agents IA.
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
