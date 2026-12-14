import { PROCESS_STEPS } from '../data/studioData';

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="relative py-20 sm:py-28 bg-[#0b0c0f] text-white overflow-hidden"
    >
      {/* Subtle blurred ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[380px] h-[380px] rounded-full bg-[#4A1830]/45 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[320px] h-[320px] rounded-full bg-[#C2477A]/18 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C2477A] tracking-wide">Atendimento</p>
          <h2 className="mt-2.5 text-[clamp(2rem,3.5vw,2.75rem)] font-extrabold tracking-tight text-white [text-wrap:balance]">
            Como funciona
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-white/75">
            Um atendimento simples e organizado para você conquistar o bronze ideal com conforto.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Connecting line across the 3 steps on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-10 right-10 h-px bg-gradient-to-r from-[#C2477A]/70 via-white/20 to-[#C2477A]/70"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.number}
                className="relative group rounded-[20px] bg-white/[0.04] border border-white/10 p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#C2477A]/45"
              >
                {/* Mobile vertical connector */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="md:hidden absolute -bottom-8 left-11 w-px h-8 bg-white/15"
                  />
                )}

                <div className="relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0b0c0f] border border-[#C2477A]/55 text-lg font-bold tabular-nums text-[#C2477A] shadow-[0_8px_24px_-8px_rgba(194,71,122,0.45)]">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-white/72">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
