"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DesignDirection } from "@/types/content";

const STORAGE_KEY = "tth-design-direction-v3";

type DesignContextValue = {
  direction: DesignDirection;
  setDirection: (next: DesignDirection) => void;
  toggleDirection: () => void;
  hydrated: boolean;
};

const DesignContext = createContext<DesignContextValue | null>(null);

export function DesignProvider({ children }: { children: ReactNode }) {
  const [direction, setDirectionState] = useState<DesignDirection>("experimental");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "editorial" || saved === "experimental") {
        setDirectionState(saved);
      }
    } catch {
      // Ignore storage access errors.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-design", direction);
  }, [direction]);

  const setDirection = useCallback((next: DesignDirection) => {
    setDirectionState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  const toggleDirection = useCallback(() => {
    setDirectionState((prev) => {
      const next: DesignDirection = prev === "editorial" ? "experimental" : "editorial";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors.
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ direction, setDirection, toggleDirection, hydrated }),
    [direction, setDirection, toggleDirection, hydrated]
  );

  return (
    <DesignContext.Provider value={value}>
      <div
        data-design={direction}
        className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] font-body transition-colors duration-300"
      >
        {children}
      </div>
    </DesignContext.Provider>
  );
}

export function useDesign(): DesignContextValue {
  const ctx = useContext(DesignContext);
  if (!ctx) {
    throw new Error("useDesign must be used within a DesignProvider");
  }
  return ctx;
}
