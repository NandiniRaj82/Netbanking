import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "dark";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variants = {
    default: "bg-n7-navy/60 text-n7-sky border border-n7-sky/20",
    outline: "border border-n7-white/20 text-n7-white/60",
    dark: "bg-white/5 text-n7-white/60 border border-white/5",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-chivo uppercase tracking-widest ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
