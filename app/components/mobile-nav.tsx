"use client";

import { useState } from "react";

type NavigationLink = readonly [string, string];

export function MobileNav({ links }: { links: readonly NavigationLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav">
      <button
        className="mobile-nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((current) => !current)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <nav className="mobile-nav-panel" id="mobile-navigation" aria-label="Navegación móvil" hidden={!open}>
        {links.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#contacto" onClick={() => setOpen(false)}>
          Trabajemos juntos
        </a>
      </nav>
    </div>
  );
}
