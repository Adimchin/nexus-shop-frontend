"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProp {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "scale";
}

const hiddenClasses = {
  up: "opacity-0 translate-y-8 blur-[2px]",
  left: "opacity-0 -translate-x-10 blur-[2px]",
  right: "opacity-0 translate-x-10 blur-[2px]",
  scale: "opacity-0 scale-95 translate-y-4 blur-[2px]",
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: RevealProp) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out motion-reduce:transition-none ${
        isVisible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0"
          : hiddenClasses[variant]
      }`}
    >
      {children}
    </div>
  );
}
