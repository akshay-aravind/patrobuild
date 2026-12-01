/** Run work when the main thread is idle, optionally after a delay. Returns a cancel function. */
export const whenIdle = (cb: () => void, delay = 0, timeout = 2500) => {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
  let idleId = 0;
  const t = window.setTimeout(() => {
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(cb, { timeout });
    else cb();
  }, delay);
  return () => {
    window.clearTimeout(t);
    if (idleId) w.cancelIdleCallback?.(idleId);
  };
};
