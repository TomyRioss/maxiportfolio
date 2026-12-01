"use client";

import { useEffect, useState } from "react";

const questions = [
  "¿Problemas para atender?",
  "¿Manejás ventas a mano?",
  "¿Sabés qué funciona y qué no?",
  "¿Sacás tus márgenes a mano?",
  "¿Qué empleado vendió más?",
  "¿Demasiadas consultas?",
  "¿Querés más turnos?",
  "¿Comisiones molestas?",
];

export function HeroQuestions() {
  const [index, setIndex] = useState(0);
  const [visibleText, setVisibleText] = useState(questions[0]);
  const [deleting, setDeleting] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setTimeout(() => setIsAnimating(!media.matches), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isAnimating) return;

    const current = questions[index];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && visibleText === current) {
      timer = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && visibleText.length === 0) {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((value) => (value + 1) % questions.length);
      }, 300);
    } else {
      timer = setTimeout(
        () => setVisibleText((value) => deleting ? value.slice(0, -1) : current.slice(0, value.length + 1)),
        deleting ? 32 : 70,
      );
    }

    return () => clearTimeout(timer);
  }, [deleting, index, isAnimating, visibleText]);

  if (!isAnimating) {
    return <span>{questions[0]}</span>;
  }

  return (
    <span aria-hidden="true">
      {visibleText}<span className="typing-cursor">|</span>
    </span>
  );
}
