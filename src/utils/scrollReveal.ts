import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Scroll speeds (px/s) at which a reveal starts speeding up, and reaches its fastest. */
const CALM_SPEED = 900;
const FAST_SPEED = 3500;
const MAX_TIME_SCALE = 5;

/** Normal scrolling plays the reveal as designed; faster scrolling plays it up to 5x quicker. */
function timeScaleFor(velocity: number) {
  const t = gsap.utils.clamp(0, 1, (Math.abs(velocity) - CALM_SPEED) / (FAST_SPEED - CALM_SPEED));
  return 1 + t * (MAX_TIME_SCALE - 1);
}

/**
 * A paused timeline that plays when `trigger` scrolls into view and reverses when it
 * scrolls back out below. Its speed follows the scroll speed, so a fast scroll doesn't
 * land on content that is still fading in. Call it inside useGSAP so it is cleaned up.
 */
export function revealOnScroll(trigger: Element | null) {
  const tl = gsap.timeline({ paused: true });
  ScrollTrigger.create({
    trigger,
    start: "top 88%",
    onEnter: (self) => {
      // Landing well inside the section (Back from a project, a jump link) has no scroll speed
      // to go by, but the content is already on screen: reveal it at top speed.
      const landedInside = self.scroll() - self.start > window.innerHeight * 0.5;
      tl.timeScale(landedInside ? MAX_TIME_SCALE : timeScaleFor(self.getVelocity())).play();
    },
    onLeaveBack: (self) => {
      tl.timeScale(timeScaleFor(self.getVelocity())).reverse();
    },
  });
  return tl;
}
