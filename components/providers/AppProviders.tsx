"use client";

import { GSAPProvider } from "@/components/providers/GSAPProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { Cursor } from "@/components/ui/Cursor";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <GSAPProvider>
        <Cursor />
        {children}
      </GSAPProvider>
    </ToastProvider>
  );
}
