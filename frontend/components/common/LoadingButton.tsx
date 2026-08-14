"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Extract properties supported by Button component in components/ui/button.tsx
interface LoadingButtonProps extends React.ComponentProps<typeof Button> {
  isLoading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
}

export function LoadingButton({
  isLoading = false,
  loadingText,
  children,
  className,
  disabled,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      disabled={disabled || isLoading}
      className={cn(
        "relative flex w-full items-center justify-center gap-2 overflow-hidden transition-all duration-300 font-semibold h-10 px-4 rounded-xl",
        "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 active:scale-[0.98]",
        "dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:shadow-indigo-500/10",
        isLoading && "pointer-events-none opacity-80",
        className
      )}
      {...props}
    >
      <motion.div
        className="flex items-center justify-center gap-2"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
      >
        {isLoading && (
          <motion.div
            initial={{ rotate: 0, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 360, scale: 1, opacity: 1 }}
            transition={{
              repeat: Infinity,
              duration: 1,
              ease: "linear",
            }}
          >
            <Loader2 className="h-4 w-4 animate-spin" />
          </motion.div>
        )}
        <span>{isLoading ? (loadingText || children) : children}</span>
      </motion.div>
    </Button>
  );
}

export default LoadingButton;
