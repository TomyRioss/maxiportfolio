"use client";

import { useEffect, useState } from "react";
import { MobileNav } from "./mobile-nav";

const navigation = [
  ["Servicios", "#servicios"],
  ["Proyectos", "#proyectos"],
  ["Sobre mí", "#sobre-mi"],
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label="Inicio">
          <span className="wordmark-name">[Nombre y apellido]</span>
          <span className="wordmark-tagline">negocios &amp; tecnología</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
          <a className="button button-small" href="#contacto">
            Trabajemos juntos
          </a>
        </nav>

        <MobileNav links={navigation} />
      </div>
    </header>
  );
}
