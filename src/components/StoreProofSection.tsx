import { ExternalLink, Instagram, MapPin, Star, Video } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { PixelHeart } from './BrandMark';

export function StoreProofSection() {
  return (
    <section id="avaliacoes" className="py-16 lg:py-20 bg-[#F7F7F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Real Physical Storefront & Video-Call Buying */}
          <div
            id="loja"
            className="lg:col-span-7 bg-white rounded-2xl border border-black/10 overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full bg-[#141416]">
              <img
                src={STORE_INFO.storePhoto}
                alt="Fachada e vitrine física da loja Líder Games Brasil"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F4750F]">
                  Loja Física & Atendimento Online
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#141416] mt-1 tracking-tight">
                  Mais de 16 anos conectando jogadores com confiança
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
                  Visite nossas vitrines repletas de consoles lacrados, controles especiais e mídias
                  físicas — ou compre de qualquer lugar do Brasil com conferência ao vivo por chamada
                  de vídeo antes do envio.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Video className="w-5 h-5 text-[#F4750F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#141416]">Compra por Chamada de Vídeo</p>
                    <p className="text-xs text-[#52525B] mt-0.5">
                      Mostramos o produto lacrado, número de série e embalagem em tempo real.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F4750F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#141416]">Localização Oficial</p>
                    <a
                      href={STORE_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4750F] hover:underline mt-0.5"
                    >
                      <span>Ver endereço e rota no Google</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Signature Orange Pixel-Grid Review Card ("LÍDER NAS REDES") */}
          <div className="lg:col-span-5 lider-pixel-bg rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-lg">
            <div className="pointer-events-none absolute top-5 right-5 rotate-12 opacity-90">
              <PixelHeart className="w-9 h-9" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/90">
                Líder nas Redes
              </p>
              <h3 className="font-display font-extrabold text-3xl text-white mt-1 leading-tight">
                Quem compra recomenda
              </h3>

              {/* Fabiano D Avila Real Customer Review Card */}
              <div className="mt-6 bg-white text-[#141416] rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-black/10">
                  <div>
                    <p className="font-display font-bold text-lg text-[#141416]">Fabiano D Avila</p>
                    <p className="text-xs text-[#52525B]">Compra online via chamada de vídeo</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#F4750F]" aria-label="5 de 5 estrelas">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-[#F4750F]" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-4 text-sm sm:text-base text-[#27272A] leading-relaxed">
                  &ldquo;Fiz minha compra totalmente on-line, fizemos chamada de vídeo, apresentaram
                  os produtos e como seria todo o esquema de pagamento e entrega. Time realmente
                  muito bom. Estão de parabéns. Com certeza iremos fazer mais negócios...&rdquo;
                </blockquote>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/25 flex flex-wrap items-center justify-between gap-3">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:underline"
              >
                <span>Ver avaliações no Google</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#141416] hover:bg-[#141416] hover:text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-lg transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#F4750F]" aria-hidden="true" />
                <span>@lidergamesbrasil</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
