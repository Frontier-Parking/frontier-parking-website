import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  iconOnly?: boolean;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
};

export default function Logo({
  className,
  iconOnly = false,
  variant = "dark",
  size = "md",
}: LogoProps) {
  const sizes = {
    sm: { icon: "w-8 h-8", text: "text-[15px]", gap: "gap-2" },
    md: { icon: "w-10 h-10", text: "text-[17px]", gap: "gap-2.5" },
    lg: { icon: "w-12 h-12", text: "text-xl", gap: "gap-3" },
  };

  const textColor = variant === "light" ? "text-white" : "text-charcoal";

  return (
    <span className={cn("inline-flex items-center", sizes[size].gap, className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(sizes[size].icon, "shrink-0")}
      >
        {/* Background with subtle rounded corners */}
        <rect width="48" height="48" rx="10" fill="#14291e" />

        {/* Inner border accent */}
        <rect x="2.5" y="2.5" width="43" height="43" rx="8" stroke="#1f5033" strokeWidth="0.75" fill="none" />

        {/* Stylized "F" — refined with serifs and weight */}
        <path
          d="M14 11.5h18.5v1.5l-1.2 1.2H18.8v7.3h11.5v1.4l-1 1H18.8v12.6H17l-1.2-1.2v-22L14 11.5z"
          fill="white"
        />

        {/* Decorative serif on F top */}
        <rect x="13" y="11" width="20.5" height="1" rx="0.5" fill="white" opacity="0.6" />

        {/* Gold location pin — detailed */}
        <g transform="translate(31, 27)">
          {/* Pin body */}
          <path
            d="M5 0C2.24 0 0 2.24 0 5c0 3.5 5 9 5 9s5-5.5 5-9c0-2.76-2.24-5-5-5z"
            fill="#c4a265"
          />
          {/* Inner circle */}
          <circle cx="5" cy="5" r="2.5" fill="#14291e" />
          {/* Highlight dot */}
          <circle cx="5" cy="4.5" r="1" fill="#c4a265" opacity="0.5" />
          {/* Pin shadow */}
          <ellipse cx="5" cy="14.5" rx="2.5" ry="0.7" fill="white" opacity="0.08" />
        </g>

        {/* Subtle parking lines at bottom */}
        <g opacity="0.12">
          <rect x="8" y="42" width="6" height="0.75" rx="0.375" fill="white" />
          <rect x="16" y="42" width="6" height="0.75" rx="0.375" fill="white" />
          <rect x="24" y="42" width="6" height="0.75" rx="0.375" fill="white" />
        </g>

        {/* Corner accent lines */}
        <path d="M6 6h4" stroke="#c4a265" strokeWidth="0.5" opacity="0.4" />
        <path d="M6 6v4" stroke="#c4a265" strokeWidth="0.5" opacity="0.4" />
        <path d="M42 42h-4" stroke="#c4a265" strokeWidth="0.5" opacity="0.4" />
        <path d="M42 42v-4" stroke="#c4a265" strokeWidth="0.5" opacity="0.4" />
      </svg>

      {!iconOnly && (
        <span className={cn("leading-none tracking-tight", sizes[size].text, textColor)}>
          <span className="font-semibold">Frontier</span>
          <span className="font-light opacity-60 ml-1">Parking</span>
        </span>
      )}
    </span>
  );
}
