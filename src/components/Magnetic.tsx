import { gsap } from "gsap";
import { PropsWithChildren, useEffect, useRef } from "react";

interface MagneticProps extends PropsWithChildren {
  block?: boolean;
  className?: string;
  strength?: number;
}

export function Magnetic({
  block = false,
  children,
  className = "",
  strength = 0.2
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const xTo = gsap.quickTo(element, "x", {
      duration: 0.45,
      ease: "power3.out",
      overwrite: true
    });
    const yTo = gsap.quickTo(element, "y", {
      duration: 0.45,
      ease: "power3.out",
      overwrite: true
    });

    const handleMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      xTo(offsetX * strength);
      yTo(offsetY * strength);
    };

    const handleLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.75,
        ease: "elastic.out(1, 0.38)",
        overwrite: true
      });
    };

    element.addEventListener("mousemove", handleMove);
    element.addEventListener("mouseleave", handleLeave);

    return () => {
      element.removeEventListener("mousemove", handleMove);
      element.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  return (
    <div
      className={`magnetic ${block ? "magnetic-block" : ""} ${className}`.trim()}
      data-cursor
      ref={ref}
    >
      {children}
    </div>
  );
}
