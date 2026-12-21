import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import { AtelierSection } from "./components/atelier";
import { SiteFooter } from "./components/footer";
import { IngredientsSection } from "./components/ingredients";
import { SiteNav } from "./components/nav";
import { ReserveSection } from "./components/reserve";
import { ScrollFilm } from "./components/scroll-film";
import { ShelfSection } from "./components/shelf";
import "./reset.css";
import "./oriel.css";
import "./film.css";

function App() {
  const [scentId, setScentId] = useState<string | null>(null);
  const reserve = (id: string) => {
    setScentId(id);
    requestAnimationFrame(() => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" }));
  };
  return (
    <div className="oriel">
      <SiteNav />
      <main>
        <ScrollFilm />
        <ShelfSection onReserve={reserve} />
        <AtelierSection />
        <IngredientsSection />
        <ReserveSection scentId={scentId} />
      </main>
      <SiteFooter />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
