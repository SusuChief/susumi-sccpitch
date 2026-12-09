import { useEffect, useRef } from "react";

/** Calls onView once the section is half visible (used for investor section analytics). */
export const useSectionView = (onView: () => void) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) onView(); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onView]);
  return ref;
};
