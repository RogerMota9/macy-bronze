interface BrandEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandEmblem({ size = 'md', className = '' }: BrandEmblemProps) {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9 rounded-tl-[6px] rounded-tr-full rounded-br-full rounded-bl-full'
      : size === 'lg'
        ? 'w-14 h-14 rounded-tl-[10px] rounded-tr-full rounded-br-full rounded-bl-full'
        : 'w-11 h-11 rounded-tl-[8px] rounded-tr-full rounded-br-full rounded-bl-full';

  const innerRadius =
    size === 'sm'
      ? 'rounded-tl-[4px] rounded-tr-full rounded-br-full rounded-bl-full'
      : size === 'lg'
        ? 'rounded-tl-[7px] rounded-tr-full rounded-br-full rounded-bl-full'
        : 'rounded-tl-[6px] rounded-tr-full rounded-br-full rounded-bl-full';

  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden shadow-[0_8px_20px_-6px_rgba(74,24,48,0.5)] ${dimensions} ${className}`}
      style={{
        background: 'linear-gradient(135deg, #C2477A 0%, #4A1830 100%)',
      }}
    >
      {/* Brilho suave no canto superior esquerdo */}
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0) 58%)',
        }}
      />

      {/* Contorno fino branco translúcido por dentro */}
      <span
        className={`pointer-events-none absolute inset-[2.5px] border border-white/35 ${innerRadius}`}
      />

      {/* Ícone minimalista de traço branco representando um sol com raios */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`relative z-10 ${iconSize}`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.2" />
        <path d="M12 19.3v2.2" />
        <path d="M4.93 4.93l1.55 1.55" />
        <path d="M17.52 17.52l1.55 1.55" />
        <path d="M2.5 12h2.2" />
        <path d="M19.3 12h2.2" />
        <path d="M4.93 19.07l1.55-1.55" />
        <path d="M17.52 6.48l1.55-1.55" />
      </svg>
    </span>
  );
}

interface BrandLogoProps {
  variant?: 'header' | 'full';
  theme?: 'dark' | 'light';
  emblemSize?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  variant = 'full',
  theme = 'light',
  emblemSize = variant === 'header' ? 'sm' : 'md',
  className = '',
}: BrandLogoProps) {
  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#16181d]';

  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <BrandEmblem size={emblemSize} />
        <span className={`text-[1.125rem] font-bold tracking-tight ${titleColor}`}>
          Macy bronze
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <BrandEmblem size={emblemSize} />
      <div className="flex flex-col leading-none">
        <span className={`text-xl font-bold tracking-tight ${titleColor}`}>
          Macy bronze
        </span>
        <span className="mt-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C2477A]">
          BRONZEAMENTO &amp; ESTÉTICA
        </span>
      </div>
    </div>
  );
}
