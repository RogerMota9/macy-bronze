import { ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';
import { scrollToTarget } from '../hooks/useLenis';

export function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer className="bg-[#0b0c0f] text-white pt-16 sm:pt-24 pb-10 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant display brand name in Italiana */}
        <div className="pb-12 sm:pb-16 border-b border-white/10">
          <p className="font-[family-name:var(--font-italiana)] text-[clamp(3.25rem,12vw,9.5rem)] leading-[0.95] tracking-tight text-white select-none">
            Macy bronze
          </p>
        </div>

        {/* Brand logo + Anchor navigation + Facebook */}
        <div className="py-10 flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/10">
          <BrandLogo variant="full" theme="dark" emblemSize="md" />

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-white/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href={STUDIO_INFO.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FBEAF1] hover:text-[#C2477A] transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </nav>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-white/55">
          <p>© 2026 Macy bronze. Todos os direitos reservados.</p>
          <p>{STUDIO_INFO.cityState}</p>
        </div>
      </div>
    </footer>
  );
}
