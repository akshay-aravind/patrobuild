"use client";

import { useSyncExternalStore } from "react";
import { motionBootScript } from "@/lib/motion";

const subscribe = () => () => {};

/**
 * The inline script that switches motion on before first paint. It only needs to exist in the
 * server HTML: hydration renders it (server snapshot) so markup matches, the next client render
 * drops it, and a client-side remount (language switch) never creates a <script> React can't run.
 */
export default function MotionBoot() {
  const fromServer = useSyncExternalStore(subscribe, () => false, () => true);
  return fromServer ? <script dangerouslySetInnerHTML={{ __html: motionBootScript }} /> : null;
}
