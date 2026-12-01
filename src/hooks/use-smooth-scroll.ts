"use client";

import { useCallback, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import type Lenis from "lenis";
import { SmoothScrollContext } from "@/components/layout/smooth-scroll";

const NAV_OFFSET = -84;

/**
 * Smooth in-page scrolling shared by the nav, CTAs, palette and footer.
 * Cross-page targets navigate home first; SmoothScroll consumes the
 * pending target right after mount.
 */
export function useSmoothScroll() {
  const lenis = useContext(SmoothScrollContext);
  const router = useRouter();
  const pathname = usePathname();

  const scrollToHash = useCallback(
    (hash: string) => {
      const target = hash.startsWith("#") ? hash : `#${hash}`;
      if (pathname !== "/") {
        try {
          sessionStorage.setItem("pending-scroll", target);
        } catch {
          // storage unavailable — navigation alone still lands on the section
        }
        router.push(`/${target}`);
        return;
      }
      if (lenis) {
        lenis.scrollTo(target, { offset: NAV_OFFSET });
      } else {
        document
          .querySelector(target)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis, pathname, router]
  );

  const scrollToTop = useCallback(() => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [lenis]);

  return { scrollToHash, scrollToTop };
}
