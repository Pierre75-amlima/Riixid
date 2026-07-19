import { useEffect, useState } from "react";

const KEY = "cp-cookies-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);
  if (!visible) return null;
  const set = (v: "accept" | "refuse") => {
    localStorage.setItem(KEY, v);
    setVisible(false);
  };
  return (
    <div className="fixed bottom-4 inset-x-4 z-50 md:inset-x-auto md:right-6 md:left-6">
      <div className="max-w-[1400px] mx-auto rounded-2xl bg-foreground text-background shadow-lg p-4 md:p-5 flex flex-col md:flex-row items-center gap-4">
        <p className="text-sm flex-1">
          🍪 Creativpills utilise des cookies pour améliorer votre expérience. Acceptez-les pour une navigation plus fluide et inspirante.
        </p>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => set("accept")} className="rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm font-semibold">J'accepte</button>
          <button onClick={() => set("refuse")} className="rounded-full border border-background/40 px-5 py-2 text-sm font-medium">Refuser</button>
        </div>
      </div>
    </div>
  );
}
