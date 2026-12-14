const MARQUEE_SERVICES = [
  'Bronzeamento natural',
  'Bronzeamento em cabine',
  'Bronzeamento a jato',
  'Preparação e hidratação da pele',
];

export function MarqueeBand() {
  const repeated = [...MARQUEE_SERVICES, ...MARQUEE_SERVICES, ...MARQUEE_SERVICES, ...MARQUEE_SERVICES];

  return (
    <div
      aria-label="Serviços oferecidos pela Macy bronze"
      className="marquee-wrapper relative bg-[#C2477A] text-white py-4 overflow-hidden border-y border-white/15"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex items-center shrink-0">
            <span className="px-6 text-sm sm:text-[15px] font-semibold tracking-wide whitespace-nowrap">
              {label}
            </span>
            <span aria-hidden="true" className="text-white/55 text-xs select-none">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
