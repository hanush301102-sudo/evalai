"use client";

import { Toaster } from "@/components/ui/toaster";
import React from "react";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
