import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SectionCardProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
};

export function SectionCard({ title, description, action, children, className, icon }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3 }}
      className={cn("h-full", className)}
    >
      <Card className="h-full border-border bg-card shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {icon ? <div className="rounded-full bg-primary/10 p-2 text-primary">{icon}</div> : null}
              <CardTitle className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground">{title}</CardTitle>
            </div>
            {description ? <CardDescription className="max-w-xl text-sm text-muted-foreground">{description}</CardDescription> : null}
          </div>
          {action}
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  );
}
