import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { CURVES } from "./easings";

let registered = false;

/**
 * Register plugins once. ScrollTrigger.register() guards window access
 * internally, so this is safe to import from "use client" modules that
 * still get evaluated during SSR.
 */
function register() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  // cubic-bezier strings — the documented CustomEase input format
  CustomEase.create("out-expo", "0.16,1,0.3,1");
  CustomEase.create("out-quart", "0.25,1,0.5,1");
  CustomEase.create("in-out-quint", "0.83,0,0.17,1");
  gsap.defaults({ ease: "out-expo", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

register();

export { gsap, ScrollTrigger, useGSAP };
