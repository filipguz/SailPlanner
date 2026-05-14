"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "amber" | "green" | "red" | "gray";
  size?: "sm" | "md";
  pulse?: boolean;
}

const variantStyles = {
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  red: "bg-red-500/10 text-red-400 border-red-500/20",
  gray: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

export function Badge({ children, variant = "cyan", size = "md", pulse }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide uppercase
        ${variantStyles[variant]}
        ${size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs"}
      `}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping
              ${variant === "cyan" ? "bg-cyan-400" : variant === "amber" ? "bg-amber-400" : variant === "green" ? "bg-emerald-400" : "bg-red-400"}
            `}
          />
          <span
            className={`relative inline-flex rounded-full h-1.5 w-1.5
              ${variant === "cyan" ? "bg-cyan-400" : variant === "amber" ? "bg-amber-400" : variant === "green" ? "bg-emerald-400" : "bg-red-400"}
            `}
          />
        </span>
      )}
      {children}
    </span>
  );
}
