import type Lenis from "lenis";

/** Module-level handle so any client component can stop, start or scroll Lenis. */
export const lenisRef: { current: Lenis | null } = { current: null };

/** True when the motion layer is on (the <head> script adds html.motion unless reduced motion is requested). */
export const motionOn = () => typeof document !== "undefined" && document.documentElement.classList.contains("motion");

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Runs before first paint. Turns the motion layer on, and off again if the app never boots. */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');setTimeout(function(){if(!window.__pbMotion)d.classList.remove('motion')},4000)}catch(e){}})();`;
