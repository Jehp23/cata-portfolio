"use client";

import { useEffect, useState } from "react";

/** Evita mismatch SSR/client en efectos con valores flotantes o DOM-only. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
