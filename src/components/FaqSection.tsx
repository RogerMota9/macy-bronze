import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="duvidas" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#C2477A] tracking-wide">Dúvidas</p>
            <h2 className="mt-2.5 text-[clamp(2rem,3.5vw,2.75rem)] font-extrabold tracking-tight text-[#16181d] [text-wrap:balance]">
              Perguntas frequentes
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#5b616e]">
              Informações diretas sobre atendimento, localização e agendamento na Macy bronze.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={item.question}
                  className={`rounded-[18px] border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#FBEAF1]/45 border-[#C2477A]/35 shadow-[0_12px_30px_-16px_rgba(194,71,122,0.22)]'
                      : 'bg-white border-[#16181d]/10 hover:border-[#16181d]/20'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer rounded-[18px]"
                    >
                      <span className="text-base sm:text-lg font-bold text-[#16181d]">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#C2477A] text-white rotate-180'
                            : 'bg-[#FBEAF1] text-[#C2477A]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#5b616e]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
