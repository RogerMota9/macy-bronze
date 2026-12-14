import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';
import { scrollToTarget } from '../hooks/useLenis';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0b0c0f]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.22)]'
            : 'bg-[#0b0c0f]/45 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark on a single line */}
          <a
            href="#topo"
            onClick={(e) => handleAnchorClick(e, '#topo')}
            aria-label="Macy bronze - Ir para o topo"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2477A] rounded-lg"
          >
            <BrandLogo variant="header" theme="dark" />
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C2477A] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={STUDIO_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#C2477A] hover:bg-[#b03c6c] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-[0_8px_24px_-6px_rgba(194,71,122,0.55)]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Chamar no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl border border-white/15 bg-white/10 text-white hover:bg-white/15 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[70] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#0b0c0f]/75 backdrop-blur-sm"
          />
          <div className="fixed top-0 right-0 bottom-0 w-[82%] max-w-xs bg-[#0b0c0f] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <BrandLogo variant="header" theme="dark" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2" aria-label="Menu móvel">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="px-4 py-3.5 rounded-2xl text-base font-medium text-white/90 hover:text-white hover:bg-white/8 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href={STUDIO_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#C2477A] text-white text-sm font-semibold shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chamar no WhatsApp</span>
              </a>
              <p className="text-xs text-white/60 text-center">
                {STUDIO_INFO.addressSeparated}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
