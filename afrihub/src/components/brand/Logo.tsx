import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
          <defs>
            <linearGradient id="afh-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7c5cff" />
              <stop offset="55%" stopColor="#22e3d6" />
              <stop offset="100%" stopColor="#ffcb52" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#afh-g)" opacity="0.18" />
          <rect x="2" y="2" width="36" height="36" rx="11" fill="none" stroke="url(#afh-g)" strokeWidth="1.5" />
          {/* « A » stylisé / nœud de connexion */}
          <path
            d="M20 10 L28 30 M20 10 L12 30 M15.5 23 H24.5"
            stroke="url(#afh-g)"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="20" cy="10" r="2.4" fill="#22e3d6" />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight">
          Afri<span className="text-gradient">Hub</span>
        </span>
      )}
    </span>
  );
}
