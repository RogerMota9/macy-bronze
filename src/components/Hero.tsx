import { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES, STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { scrollToTarget } from '../hooks/useLenis';

interface HeroProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Hero({ onSelectService }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const handleServiceCardClick = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    scrollToTarget('#servicos');
  };

  return (
    <section
      id="topo"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-[#0b0c0f]"
    >
      {/* Background image with slow zoom */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {!imgError ? (
          <img
            src={STUDIO_IMAGES.heroTerrace}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover animate-hero-zoom opacity-55"
          />
        ) : null}
        {/* Gradient veil from #4A1830 to #0b0c0f */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(145deg, rgba(74, 24, 48, 0.88) 0%, rgba(11, 12, 15, 0.84) 55%, rgba(11, 12, 15, 0.96) 100%)',
          }}
        />
        {/* Subtle geometric grid */}
        <div className="absolute inset-0 hero-grid-pattern opacity-70" />
        {/* Blurred ambient color blobs */}
        <div className="absolute -top-28 -left-20 w-[420px] h-[420px] rounded-full bg-[#C2477A]/25 blur-[120px]" />
        <div className="absolute -bottom-32 right-0 w-[480px] h-[480px] rounded-full bg-[#4A1830]/60 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Hero proposition & actions */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-medium tracking-wide text-[#FBEAF1]/85">
              Bronzeamento e estética em Maracanaú, CE
            </p>

            <h1 className="text-[clamp(2.5rem,4.8vw,4.35rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
              O bronze que você{' '}
              <span className="font-[family-name:var(--font-italiana)] font-normal tracking-normal text-[#FBEAF1]">
                merece
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
              A Macy bronze oferece serviços de bronzeamento e cuidados com a pele para valorizar sua
              aparência e autoestima em Maracanaú, CE.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#C2477A] hover:bg-[#b03c6c] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 shadow-[0_14px_30px_-8px_rgba(194,71,122,0.6)] hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/18 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#FBEAF1]" />
                <span>Ligar agora</span>
              </a>

              <a
                href={STUDIO_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/6 hover:bg-white/14 border border-white/15 text-white/90 hover:text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#FBEAF1]" />
                <span>Enviar e-mail</span>
              </a>
            </div>
          </div>

          {/* Right column: Glass card with full logo + clickable 4 services */}
          <div className="lg:col-span-5">
            <div className="rounded-[20px] bg-white/[0.06] backdrop-blur-xl border border-white/15 p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)]">
              <div className="pb-5 border-b border-white/12">
                <BrandLogo variant="full" theme="dark" emblemSize="md" />
              </div>

              <div className="mt-4 divide-y divide-white/10">
                {SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleServiceCardClick(service.title)}
                    className="group w-full py-3.5 flex items-center justify-between gap-4 text-left transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2477A] rounded-lg"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="text-xs font-semibold tabular-nums text-[#C2477A] shrink-0">
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm sm:text-[15px] font-semibold text-white/92 group-hover:text-white truncate">
                          {service.title}
                        </p>
                        <p className="text-xs text-white/55 mt-0.5">{service.category}</p>
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-[#C2477A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
