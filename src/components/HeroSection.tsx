import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_CAMPAIGNS, STORE_INFO } from '../data/catalog';
import { PixelHeart } from './BrandMark';

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = HERO_CAMPAIGNS[activeSlide];

  return (
    <section
      id="topo"
      className="relative overflow-hidden lider-pixel-bg text-white pt-8 pb-14 lg:pt-12 lg:pb-20"
    >
      {/* Decorative Pixel Hearts matching Image 1 */}
      <div className="pointer-events-none absolute top-14 right-8 hidden xl:block -rotate-12 opacity-90">
        <PixelHeart className="w-11 h-11 drop-shadow-md" />
      </div>
      <div className="pointer-events-none absolute bottom-10 left-8 hidden xl:block rotate-12 opacity-90">
        <PixelHeart className="w-9 h-9 drop-shadow-md" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Crisp white hairline rule inspired by top of Image 1 */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-white/40">
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/95">
            Líder Games Brasil · Pronta Entrega Nacional
          </span>
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-bold tracking-wide bg-white text-[#F4750F] px-3.5 py-1.5 rounded-md shadow-sm hover:bg-[#141416] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            #CORREPRACÁ
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Brand Message & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.04] tracking-tight text-white [text-wrap:balance]">
              Joysticks em mãos. A nova geração te aguarda.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/95 leading-relaxed max-w-xl">
              PlayStation 5, PS5 Pro, Xbox Series X/S, DualSense Edge e acervo em mídia física
              com garantia, atendimento por chamada de vídeo e pagamento na hora pelo seu game usado.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2.5 bg-[#141416] text-white hover:bg-white hover:text-[#141416] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={STORE_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-[#141416] hover:bg-white/90 font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-md transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#F4750F]" aria-hidden="true" />
                <span>Comprar no WhatsApp</span>
              </a>
            </div>

            {/* Clean unboxed trust indicators */}
            <div className="mt-9 pt-6 border-t border-white/25 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-white/95">
              <span>{STORE_INFO.yearsActive}</span>
              <span aria-hidden="true">·</span>
              <span>Compra ao vivo por chamada de vídeo</span>
              <span aria-hidden="true">·</span>
              <span>Retirada na loja ou envio seguro</span>
            </div>
          </div>

          {/* Right Column: Campaign Visual Switcher using the User's Exact Brand Visuals */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative rounded-2xl overflow-hidden bg-[#141416] shadow-2xl border-2 border-white/30 aspect-[4/4.2] w-full">
              <img
                src={current.image}
                alt={current.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-opacity duration-200"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                <p className="text-xs font-semibold tracking-wider text-[#FF9B42] uppercase">
                  {current.kicker}
                </p>
                <p className="font-display font-bold text-xl text-white mt-0.5">{current.title}</p>
                <p className="text-xs text-white/85 mt-1 line-clamp-2">{current.subtitle}</p>
              </div>
            </div>

            {/* Slide Switcher Tabs */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {HERO_CAMPAIGNS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer truncate ${
                    activeSlide === idx
                      ? 'bg-white text-[#141416] shadow-sm'
                      : 'bg-black/20 text-white/90 hover:bg-black/35'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
