"use client";

import { ChevronDown, UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UserMenu() {
  return (
    <Button variant="outline" className="rounded-full border-slate-200 bg-white px-3 py-2 text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600">
          <UserCircle2 className="h-5 w-5 text-white" />
        </div>
        <div className="hidden text-left sm:block">
          <p className="text-sm font-medium text-slate-900">Alicia Chen</p>
          <p className="text-xs text-slate-500">Operations Lead</p>
        </div>
        <ChevronDown className="h-4 w-4" />
      </div>
    </Button>
  );
}
