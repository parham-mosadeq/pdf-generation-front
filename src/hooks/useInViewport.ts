// useInViewport.ts
import { useEffect, useRef, useState } from "react";

type UseInViewportOptions = IntersectionObserverInit & {
  once?: boolean;
};

export function useInViewport<T extends Element>(
  options: UseInViewportOptions = {}
) {
  const {
    once = true,
    root = null,
    rootMargin = "0px",
    threshold = 0,
  } = options;

  const ref = useRef<T | null>(null);
  const [isInViewport, setIsInViewport] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInViewport(true);

          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsInViewport(false);
        }
      },
      {
        root,
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once, root, rootMargin, threshold]);

  return {
    ref,
    isInViewport,
  };
}
