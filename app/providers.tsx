"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { PageTransition } from "@/components/PageTransition";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <PageTransition>{children}</PageTransition>
    </ThemeProvider>
  );
}

