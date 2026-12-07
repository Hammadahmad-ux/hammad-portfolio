"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Lets the featured cards pin and stack while scrolling, but only on wide
 * screens where every card fits under the header; otherwise they just flow.
 */
export function FeaturedStack({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = ref.current;
    if (!stack) return;
    const check = () => {
      const tallest = Math.max(
        ...Array.from(stack.children, (card) => card.clientHeight),
      );
      // 104px header offset + 16px per stacked card edge + breathing room.
      const fits = tallest <= window.innerHeight - 104 - 48;
      stack.toggleAttribute("data-stick", window.innerWidth >= 1024 && fits);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(stack);
    window.addEventListener("resize", check);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
