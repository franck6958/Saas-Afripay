import { cn } from "@/lib/utils";

/**
 * Marques réelles dessinées en SVG inline (logos d'opérateurs & de services).
 * Chaque composant rend une tuile arrondie aux couleurs officielles de la marque,
 * prête à être posée sur le thème sombre « Midnight Aurora ».
 */
type BrandProps = {
  size?: number;
  className?: string;
  /** Coins arrondis de la tuile (px sur un viewBox 48). */
  radius?: number;
};

const TILE = 48;

function Tile({
  size = 40,
  className,
  children,
  label,
}: BrandProps & { children: React.ReactNode; label: string }) {
  return (
    <svg
      viewBox={`0 0 ${TILE} ${TILE}`}
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={cn("flex-none", className)}
    >
      {children}
    </svg>
  );
}

/* ────────────────────────── Opérateurs Mobile Money ────────────────────────── */

/** Canal+ — wordmark blanc sur carré noir. */
export function CanalPlusIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Canal+">
      <rect width={TILE} height={TILE} rx={radius} fill="#000000" />
      <text
        x="23"
        y="29"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="9.5"
        fontWeight={800}
        letterSpacing="0.4"
        fill="#ffffff"
      >
        CANAL
      </text>
      <text
        x="40.5"
        y="22.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="13"
        fontWeight={800}
        fill="#ffffff"
      >
        +
      </text>
    </Tile>
  );
}

/** Orange Money — « carré orange » officiel avec le mot orange en bas. */
export function OrangeMoneyIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Orange Money">
      <rect width={TILE} height={TILE} rx={radius} fill="#ff7900" />
      <text
        x="24"
        y="34"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="9"
        fontWeight={800}
        fill="#ffffff"
      >
        orange
      </text>
    </Tile>
  );
}

/** MTN MoMo — « MTN » bleu sur tuile jaune. */
export function MtnMomoIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="MTN MoMo">
      <rect width={TILE} height={TILE} rx={radius} fill="#ffcb05" />
      <text
        x="24"
        y="22"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="12.5"
        fontWeight={800}
        letterSpacing="0.5"
        fill="#004f9f"
      >
        MTN
      </text>
      <text
        x="24"
        y="35"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8.5"
        fontWeight={800}
        fill="#004f9f"
      >
        MoMo
      </text>
    </Tile>
  );
}

/** Résout l'icône d'un opérateur Mobile Money depuis son nom. */
export function ProviderIcon({
  provider,
  size,
  className,
  radius,
}: BrandProps & { provider: string }) {
  return provider.toLowerCase().includes("orange") ? (
    <OrangeMoneyIcon size={size} className={className} radius={radius} />
  ) : (
    <MtnMomoIcon size={size} className={className} radius={radius} />
  );
}

/* ────────────────────────── Services d'abonnement ────────────────────────── */

/** YouTube (Premium) — bouton play rouge sur tuile blanche. */
export function YouTubeIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="YouTube">
      <rect width={TILE} height={TILE} rx={radius} fill="#ffffff" />
      <rect x="8" y="15" width="32" height="18" rx="5.5" fill="#ff0000" />
      <path d="M21 20.2 L29.5 24 L21 27.8 Z" fill="#ffffff" />
    </Tile>
  );
}

/** Apple (One) — pomme blanche sur tuile noire. */
export function AppleIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Apple">
      <rect width={TILE} height={TILE} rx={radius} fill="#000000" />
      <g transform="translate(12 11) scale(1)">
        <path
          d="M17.05 12.04c-.03-2.6 2.13-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.79 1.3 10.34.86 1.25 1.89 2.65 3.23 2.6 1.3-.05 1.79-.84 3.36-.84 1.57 0 2.01.84 3.39.81 1.4-.02 2.28-1.27 3.13-2.53.99-1.45 1.4-2.85 1.42-2.92-.03-.01-2.72-1.04-2.75-4.13zM14.69 4.69c.71-.86 1.19-2.06 1.06-3.25-1.02.04-2.26.68-2.99 1.54-.66.76-1.23 1.98-1.08 3.15 1.14.09 2.3-.58 3.01-1.44z"
          fill="#ffffff"
        />
      </g>
    </Tile>
  );
}

/** Microsoft (365) — les quatre carrés sur tuile blanche. */
export function MicrosoftIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Microsoft">
      <rect width={TILE} height={TILE} rx={radius} fill="#ffffff" />
      <rect x="11" y="11" width="12" height="12" fill="#f25022" />
      <rect x="25" y="11" width="12" height="12" fill="#7fba00" />
      <rect x="11" y="25" width="12" height="12" fill="#00a4ef" />
      <rect x="25" y="25" width="12" height="12" fill="#ffb900" />
    </Tile>
  );
}

/** Deezer — égaliseur dégradé corail/violet sur tuile sombre. */
export function DeezerIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Deezer">
      <defs>
        <linearGradient id="deezer-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff0092" />
          <stop offset="55%" stopColor="#ff5b44" />
          <stop offset="100%" stopColor="#a238ff" />
        </linearGradient>
      </defs>
      <rect width={TILE} height={TILE} rx={radius} fill="#0c0a14" />
      <g fill="url(#deezer-g)">
        <rect x="9" y="27" width="6" height="11" rx="1.5" />
        <rect x="17" y="22" width="6" height="16" rx="1.5" />
        <rect x="25" y="16" width="6" height="22" rx="1.5" />
        <rect x="33" y="10" width="6" height="28" rx="1.5" />
      </g>
    </Tile>
  );
}

/** Spotify — ondes noires sur disque vert. */
export function SpotifyIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Spotify">
      <rect width={TILE} height={TILE} rx={radius} fill="#1db954" />
      <g
        fill="none"
        stroke="#000000"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M13 20.5c6-1.7 13.5-1.2 19 2" />
        <path d="M14 27c5-1.4 11-1 15.7 1.8" />
        <path d="M15 33c4-1.1 8.7-.8 12.5 1.4" />
      </g>
    </Tile>
  );
}

/** Netflix — « N » rouge sur tuile noire. */
export function NetflixIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Netflix">
      <rect width={TILE} height={TILE} rx={radius} fill="#000000" />
      <g fill="#e50914">
        <rect x="14" y="11" width="6" height="26" />
        <rect x="28" y="11" width="6" height="26" />
        <path d="M14 11 L34 37 L34 28 L20 11 Z" />
      </g>
    </Tile>
  );
}

/** Disney+ — wordmark blanc sur tuile bleu nuit. */
export function DisneyPlusIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Disney+">
      <rect width={TILE} height={TILE} rx={radius} fill="#0b1a4d" />
      <text
        x="21"
        y="29"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="12"
        fontStyle="italic"
        fontWeight={700}
        fill="#ffffff"
      >
        Disney
      </text>
      <text
        x="38.5"
        y="22"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="11"
        fontWeight={700}
        fill="#4fc3f7"
      >
        +
      </text>
    </Tile>
  );
}

/** Amazon Prime Video — « prime » blanc + sourire bleu sur tuile sombre. */
export function PrimeVideoIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Prime Video">
      <rect width={TILE} height={TILE} rx={radius} fill="#1a242f" />
      <text
        x="24"
        y="25"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="10"
        fontWeight={800}
        letterSpacing="0.3"
        fill="#ffffff"
      >
        prime
      </text>
      <path
        d="M14 31 q10 5 20 0"
        fill="none"
        stroke="#00a8e1"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </Tile>
  );
}

/** Showmax — « S » blanc sur tuile gradient indigo. */
export function ShowmaxIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Showmax">
      <defs>
        <linearGradient id="showmax-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c1a8a" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      <rect width={TILE} height={TILE} rx={radius} fill="url(#showmax-g)" />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="22"
        fontWeight={800}
        fill="#ffffff"
      >
        S
      </text>
    </Tile>
  );
}

/** Tuile générique pour un service non reconnu. */
function GenericServiceIcon({ size, className, radius = 11 }: BrandProps) {
  return (
    <Tile size={size} className={className} label="Service">
      <rect width={TILE} height={TILE} rx={radius} fill="#161427" />
      <path
        d="M24 13 L34 18.5 V29.5 L24 35 L14 29.5 V18.5 Z"
        fill="none"
        stroke="#7c5cff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M14 18.5 L24 24 L34 18.5 M24 24 V35" fill="none" stroke="#22e3d6" strokeWidth="2.2" />
    </Tile>
  );
}

/** Résout l'icône d'un service d'abonnement depuis son intitulé. */
export function ServiceIcon({
  name,
  size,
  className,
  radius,
}: BrandProps & { name: string }) {
  const n = name.toLowerCase();
  const props = { size, className, radius };
  if (n.includes("youtube")) return <YouTubeIcon {...props} />;
  if (n.includes("apple")) return <AppleIcon {...props} />;
  if (n.includes("microsoft") || n.includes("365")) return <MicrosoftIcon {...props} />;
  if (n.includes("deezer")) return <DeezerIcon {...props} />;
  if (n.includes("spotify")) return <SpotifyIcon {...props} />;
  if (n.includes("netflix")) return <NetflixIcon {...props} />;
  if (n.includes("disney")) return <DisneyPlusIcon {...props} />;
  if (n.includes("prime")) return <PrimeVideoIcon {...props} />;
  if (n.includes("showmax")) return <ShowmaxIcon {...props} />;
  if (n.includes("canal")) return <CanalPlusIcon {...props} />;
  return <GenericServiceIcon {...props} />;
}
