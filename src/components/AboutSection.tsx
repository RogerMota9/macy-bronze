import { DIFFERENTIALS, STUDIO_IMAGES } from '../data/studioData';
import { BrandEmblem, BrandLogo } from './BrandLogo';
import { CurtainImage, ScrollWordReveal } from './CinemaEffects';

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 sm:py-28 bg-[#FBEAF1] text-[#16181d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Vertical welcoming studio photo with floating emblem */}
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <CurtainImage
                src={STUDIO_IMAGES.aboutReception}
                alt="Recepção acolhedora do estúdio Macy bronze"
                curtainColor="#4A1830"
                className="aspect-[3/4] rounded-[20px] shadow-[0_24px_50px_-18px_rgba(74,24,48,0.28)]"
              />

              {/* Brand emblem floating in the bottom corner */}
              <div className="absolute -bottom-5 right-5 sm:right-6 z-20 p-3 rounded-[18px] bg-white shadow-[0_16px_36px_-10px_rgba(74,24,48,0.25)] border border-[#4A1830]/10">
                <BrandEmblem size="lg" />
              </div>
            </div>
          </div>

          {/* Right: Brand title + word-by-word scroll reveal */}
          <div className="lg:col-span-7 pt-4 lg:pt-0">
            <BrandLogo variant="full" theme="light" emblemSize="md" />

            <h2 className="sr-only">Macy bronze</h2>

            <ScrollWordReveal
              text="A Macy bronze é um espaço dedicado ao bronzeamento e aos cuidados com a pele em Maracanaú, CE, pensado para valorizar sua beleza e autoestima."
              className="mt-7 text-[clamp(1.625rem,3vw,2.375rem)] font-bold leading-[1.28] tracking-tight text-[#16181d] [text-wrap:balance]"
            />
          </div>
        </div>

        {/* Differentials: Por que nos escolher */}
        <div className="mt-20 pt-14 border-t border-[#4A1830]/12">
          <div className="max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16181d]">
              Por que nos escolher
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.number}
                className="rounded-[18px] bg-white p-6 sm:p-7 shadow-[0_12px_34px_-16px_rgba(74,24,48,0.14)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="inline-block text-sm font-bold tabular-nums text-[#C2477A]">
                  {item.number}
                </span>
                <h4 className="mt-3 text-lg sm:text-xl font-bold tracking-tight text-[#16181d]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#5b616e]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
