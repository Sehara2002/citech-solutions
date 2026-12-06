"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const host = glow?.parentElement;
    if (!glow || !host) return;

    let pointerX = -1;
    let pointerY = -1;

    const updateGlow = () => {
      if (pointerX < 0 || pointerY < 0) return;

      const bounds = host.getBoundingClientRect();
      const inside =
        pointerX >= bounds.left &&
        pointerX <= bounds.right &&
        pointerY >= bounds.top &&
        pointerY <= bounds.bottom;

      if (!inside) {
        glow.classList.remove("is-active");
        return;
      }

      glow.style.setProperty("--cursor-glow-x", `${pointerX - bounds.left}px`);
      glow.style.setProperty("--cursor-glow-y", `${pointerY - bounds.top}px`);
      glow.classList.add("is-active");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        pointerX = -1;
        pointerY = -1;
        glow.classList.remove("is-active");
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      updateGlow();
    };

    const handlePointerLeave = () => {
      pointerX = -1;
      pointerY = -1;
      glow.classList.remove("is-active");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", updateGlow, { passive: true });
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", updateGlow);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
