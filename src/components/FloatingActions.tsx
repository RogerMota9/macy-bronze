import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { scrollToTarget } from '../hooks/useLenis';

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {showBackToTop && (
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          aria-label="Voltar ao topo"
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#0b0c0f]/90 hover:bg-[#4A1830] text-white border border-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.3)] backdrop-blur-md text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-[#C2477A]" />
          <span className="hidden sm:inline">Voltar ao topo</span>
        </button>
      )}

      {/* Mobile-only floating round WhatsApp button */}
      <a
        href={STUDIO_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="pointer-events-auto md:hidden inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#C2477A] hover:bg-[#b03c6c] text-white shadow-[0_12px_30px_rgba(194,71,122,0.55)] transition-transform duration-200 active:scale-95"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
