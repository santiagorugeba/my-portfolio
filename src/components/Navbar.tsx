// src/components/Navbar.tsx
import React from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

type LinkItem = { id: string; label: string; href: string };

const LINKS: LinkItem[] = [
  { id: "home",       label: "Home",        href: "#home" },
  { id: "about",      label: "About",       href: "#about" },
  { id: "projects",   label: "Proyectos",   href: "#projects" },
  { id: "experience", label: "Experiencia", href: "#experience" },
  { id: "contact",    label: "Contacto",    href: "#contact" },
];

// easing para una sensación natural
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Scroll suave con duración en ms y compensación por header fijo.
 * - id: id del elemento destino (sin #)
 * - duration: tiempo del scroll en ms (ej. 900)
 * - headerSelector: selector del header fijo para calcular offset
 */
function smoothScrollToId(
  id: string,
  duration = 900,
  headerSelector = "#siteHeader"
) {
  const el = document.getElementById(id);
  if (!el) return;

  // altura del header flotante para no tapar la sección
  const header = document.querySelector(headerSelector) as HTMLElement | null;
  const headerH = header?.offsetHeight ?? 72;

  const startY = window.scrollY;
  const targetY =
    el.getBoundingClientRect().top + window.scrollY - (headerH + 12); // 12px de colchón
  const diff = targetY - startY;

  let start: number | null = null;

  function step(ts: number) {
    if (start === null) start = ts;
    const elapsed = ts - start;
    const pct = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(pct);

    window.scrollTo(0, startY + diff * eased);

    if (elapsed < duration) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export default function Navbar() {
  // Email & LinkedIn
  const MAIL = "mailto:santiagoo.rugeeb@gmail.com";
  const LINKEDIN = profile?.links?.linkedin || "#";

  return (
    <header
      id="siteHeader"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1100px,92vw)]"
      // mantiene tu forma "glass" y posición centrada
    >
      <nav className="glass rounded-2xl px-5 md:px-6 py-3 flex items-center justify-between">
        {/* Marca */}
        <div className="font-semibold tracking-wide text-brand-light">
          Santiago Ruge
        </div>

        {/* Links (desktop) */}
        <ul className="hidden md:flex gap-6 text-brand-light/80">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();                   // evita salto brusco
                  smoothScrollToId(l.id, 900, "#siteHeader"); // <<< duración en ms
                }}
                className="hover:text-brand-accent transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Acciones derechas (toggle opcional, mail, linkedin) */}
        <div className="flex items-center gap-3">
          {/* Si no quieres el toggle por ahora, comenta la línea de abajo */}
          <ThemeToggle />

          <a
            href={MAIL}
            className="icon-btn"
            aria-label="Email"
            title="Email"
          >
            ✉️
          </a>

          <a
            href={LINKEDIN}
            className="icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
            rel="noopener noreferrer"
            target="_blank"
          >
            in
          </a>
        </div>
      </nav>
    </header>
  );
}
