import { useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';

export function FinalCtaSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#4A1830] text-white">
      {!imgError && (
        <img
          src={STUDIO_IMAGES.finalCtaBackdrop}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
      )}

      {/* Gradient from #4A1830 to #C2477A */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(74, 24, 48, 0.92) 0%, rgba(194, 71, 122, 0.86) 100%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold tracking-tight text-white [text-wrap:balance]">
          Entre em contato
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-white/90">
          Agende seu horário e descubra o bronzeamento ideal para realçar sua aparência e autoestima.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={STUDIO_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-[#4A1830] hover:bg-[#FBEAF1] text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 shadow-[0_14px_30px_-10px_rgba(11,12,15,0.45)] hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4 text-[#C2477A]" />
            <span>Chamar no WhatsApp</span>
          </a>

          <a
            href={STUDIO_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0b0c0f]/35 hover:bg-[#0b0c0f]/55 border border-white/25 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4" />
            <span>Ligar agora</span>
          </a>

          <a
            href={STUDIO_INFO.emailHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4" />
            <span>Enviar e-mail</span>
          </a>
        </div>
      </div>
    </section>
  );
}
