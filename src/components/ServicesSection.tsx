import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { CurtainImage } from './CinemaEffects';
import { scrollToTarget } from '../hooks/useLenis';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleRequestService = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    scrollToTarget('#contato');
  };

  return (
    <section id="servicos" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C2477A] tracking-wide">O que fazemos</p>
          <h2 className="mt-2.5 text-[clamp(2rem,3.5vw,2.75rem)] font-extrabold tracking-tight text-[#16181d] [text-wrap:balance]">
            Nossos serviços
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#5b616e]">
            Opções de bronzeamento e cuidados com a pele para um resultado uniforme e radiante.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group rounded-[20px] bg-white border border-[#16181d]/8 shadow-[0_14px_40px_-16px_rgba(22,24,29,0.1)] hover:shadow-[0_24px_48px_-16px_rgba(74,24,48,0.18)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden"
            >
              <div className="p-3 pb-0">
                <CurtainImage
                  src={service.image}
                  alt={service.alt}
                  curtainColor="#4A1830"
                  className="aspect-[4/3] rounded-[16px]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#5b616e]">
                    <span className="tabular-nums text-[#C2477A]">{service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl sm:text-2xl font-bold tracking-tight text-[#16181d]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#5b616e]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#16181d]/8">
                  <button
                    type="button"
                    onClick={() => handleRequestService(service.title)}
                    className="btn-shine inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#C2477A] hover:bg-[#b03c6c] text-white text-sm font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer"
                  >
                    <span>Solicitar atendimento</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
