"use client";
import { useCallback, useEffect, useState } from "react";

/** localStorage-backed state. Starts with `init` (so server and client match), then loads the saved value. */
export function useLocal<T>(key: string, init: T) {
  const [val, setVal] = useState<T>(init);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(`biovelu:${key}`);
      if (raw !== null) setVal(JSON.parse(raw) as T);
    } catch {}
    setReady(true);
  }, [key]);
  const set = useCallback(
    (next: T | ((p: T) => T)) => {
      setVal((p) => {
        const v = typeof next === "function" ? (next as (p: T) => T)(p) : next;
        try { localStorage.setItem(`biovelu:${key}`, JSON.stringify(v)); } catch {}
        return v;
      });
    },
    [key],
  );
  return [val, set, ready] as const;
}
