"use client";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex shrink-0 items-center gap-2.5">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${
          compact ? "h-8 w-8" : isDark ? "h-10 w-10" : "h-9 w-9 sm:h-10 sm:w-10"
        }`}
      >
        {/* Crisp geometric pitched roofline + gutter eave return */}
        <path
          d="M4 19L20 6L33 16.5V21H37V17"
          stroke={isDark ? "#60A5FA" : "#2563EB"}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Structural steel cross-beam & upright columns */}
        <path
          d="M9 22H31M13 22V34M27 22V34M9 34H31"
          stroke={isDark ? "#FFFFFF" : "#0F172A"}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-ui text-lg font-extrabold tracking-tight sm:text-xl ${
              isDark ? "text-white" : "text-navy"
            }`}
          >
            N.J
          </span>
          <span
            className={`font-ui text-[11px] font-semibold tracking-normal sm:text-xs ${
              isDark ? "text-gold" : "text-gold-hover"
            }`}
          >
            Gutters and steel work
          </span>
        </div>
      )}
    </div>
  );
}
