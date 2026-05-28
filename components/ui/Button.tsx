"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  href,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-chivo font-medium uppercase tracking-wide rounded-[10px] transition-all duration-300 cursor-pointer select-none";

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-8 py-[15px] text-[15px]",
    lg: "px-10 py-4 text-base",
  };

  const variants = {
    primary:
      "gradient-sky text-white hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-[0_0_24px_rgba(0,180,253,0.4)]",
    outline:
      "border border-n7-white text-n7-white bg-transparent hover:bg-white/5 hover:border-n7-sky active:scale-[0.98]",
    ghost:
      "text-n7-white bg-transparent hover:text-n7-sky transition-colors duration-200",
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
