"use client";

import React from "react";
import { useTheme } from "@/context/theme-context";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  variant?: "navbar" | "drawer";
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("size-4 shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("size-4 shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function ThemeToggle({ className, variant = "navbar" }: ThemeToggleProps) {
  const { isDark, toggleTheme, setTheme } = useTheme();

  if (variant === "drawer") {
    return (
      <div
        className={cn(
          "flex flex-col gap-2 p-3 border-2 border-black bg-white/10 my-2",
          className
        )}
      >
        <span className="text-[11px] uppercase tracking-wider font-extrabold px-1 opacity-75">
          Theme Mode
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-label="Switch to Light Theme"
            className={cn(
              "py-2 px-3 text-xs font-extrabold uppercase tracking-wider border-2 flex items-center justify-center gap-1.5 cursor-pointer transition-all",
              !isDark
                ? "bg-[#DC143C] text-white border-[#003893] shadow-[3px_3px_0px_#003893]"
                : "bg-black/40 text-white border-white/60 hover:bg-white/10"
            )}
          >
            <SunIcon />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-label="Switch to Dark Theme"
            className={cn(
              "py-2 px-3 text-xs font-extrabold uppercase tracking-wider border-2 flex items-center justify-center gap-1.5 cursor-pointer transition-all",
              isDark
                ? "bg-[#DC143C] text-white border-white shadow-[3px_3px_0px_#003893]"
                : "bg-white text-[#003893] border-[#003893] hover:bg-[#003893] hover:text-white"
            )}
          >
            <MoonIcon />
            <span>Dark</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-theme-toggle="true"
      aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={cn(
        "inline-flex items-center gap-1.5 h-10 lg:h-12 px-3 text-xs font-extrabold uppercase tracking-wider border-[3px] cursor-pointer select-none transition-all duration-150",
        "bg-white text-[#003893] border-[#003893] shadow-[3px_3px_0px_#003893] hover:bg-[#DC143C] hover:text-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#003893] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#003893]",
        className
      )}
    >
      {isDark ? (
        <>
          <SunIcon />
          <span className="hidden xl:inline">Light</span>
        </>
      ) : (
        <>
          <MoonIcon />
          <span className="hidden xl:inline">Dark</span>
        </>
      )}
    </button>
  );
}
