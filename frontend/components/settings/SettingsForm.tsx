"use client";

import type { ReactNode } from "react";

export function SettingsForm({ children }: { children: ReactNode }) {
  return <div className="space-y-4">{children}</div>;
}
