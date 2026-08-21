"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { InstituteCardData } from "@/components/institute/institute-card";

interface CompareContextType {
  comparedInstitutes: InstituteCardData[];
  addInstitute: (institute: InstituteCardData) => void;
  removeInstitute: (id: string) => void;
  clearCompare: () => void;
  isCompared: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [comparedInstitutes, setComparedInstitutes] = useState<InstituteCardData[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const stored = localStorage.getItem("edustay_compare");
      if (stored) {
        setComparedInstitutes(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse compared institutes from localStorage", e);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("edustay_compare", JSON.stringify(comparedInstitutes));
    }
  }, [comparedInstitutes, isMounted]);

  const addInstitute = (institute: InstituteCardData) => {
    setComparedInstitutes((prev) => {
      if (prev.length >= 3) {
        // Option 1: Replace the first one (FIFO)
        // return [...prev.slice(1), institute];
        // Option 2: Just return if max reached (we will handle max validation in UI)
        return prev;
      }
      if (prev.some((item) => item.id === institute.id)) return prev;
      return [...prev, institute];
    });
  };

  const removeInstitute = (id: string) => {
    setComparedInstitutes((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompare = () => {
    setComparedInstitutes([]);
  };

  const isCompared = (id: string) => {
    return comparedInstitutes.some((item) => item.id === id);
  };

  return (
    <CompareContext.Provider
      value={{
        comparedInstitutes,
        addInstitute,
        removeInstitute,
        clearCompare,
        isCompared,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
