"use client";

import { gsap } from "@/lib/gsap";

/** Pinned storytelling is used on roomy desktop screens only. */
export const DESKTOP = "(min-width: 961px) and (min-height: 540px)";
export const MOBILE = "(max-width: 960px), (max-height: 539px)";

/** Scale a section's content so it always fits inside one viewport while pinned. */
export function fitContent(content: HTMLElement) {
  gsap.set(content, { clearProps: "width,maxWidth,marginLeft,marginRight,paddingLeft,paddingRight,flex" });
  gsap.set(content, { scale: 1 });
  const h = content.offsetHeight;
  const avail = window.innerHeight - 120; // room for the fixed nav + breathing space
  const s = Math.max(0.5, Math.min(1, avail / h));
  gsap.set(content, { scale: s, transformOrigin: "50% 50%" });
  // Scaling shrinks the content toward the middle and leaves empty side gutters.
  // Make the box wider by 1/s so, once scaled, it still spans exactly the same width.
  if (s < 1 && content.parentElement) {
    const parentW = content.parentElement.clientWidth;
    const w = content.offsetWidth;
    const cs = getComputedStyle(content);
    const newW = w / s;
    gsap.set(content, {
      maxWidth: "none",
      flex: "none",
      width: newW,
      marginLeft: (parentW - newW) / 2,
      marginRight: 0,
      paddingLeft: parseFloat(cs.paddingLeft) / s,
      paddingRight: parseFloat(cs.paddingRight) / s,
    });
  }
}

/**
 * Pins `el` for `screens` viewport-heights and returns a scrubbed timeline that
 * is driven by the scroll position. Content is auto-fitted to the viewport.
 */
export function pinStory(
  el: HTMLElement,
  content: HTMLElement,
  screens: number,
  vars: gsap.TimelineVars = {},
) {
  el.classList.add("pinned");
  fitContent(content);
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    ...vars,
    scrollTrigger: {
      trigger: el,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * screens)}`,
      pin: true,
      scrub: 0.9,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefreshInit: () => fitContent(content),
    },
  });
  const undo = () => {
    el.classList.remove("pinned");
    gsap.set(content, { clearProps: "transform,width,maxWidth,marginLeft,marginRight,paddingLeft,paddingRight,flex" });
  };
  return { tl, st: tl.scrollTrigger!, undo };
}
