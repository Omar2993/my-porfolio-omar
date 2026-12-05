
"use client";

import { useInView } from "react-intersection-observer";

export default function LazySection({ children }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "200px",
  });

  return (
    <section ref={ref}>
      {inView && children}
    </section>
  );
}
