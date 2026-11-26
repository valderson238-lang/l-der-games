import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#111114] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <BrandMark variant="on-dark" />
            <p className="mt-4 text-sm text-white/75 max-w-sm leading-relaxed">
              Especialistas em PlayStation, Xbox, Nintendo e acessórios originais. Compra segura na
              loja física ou por chamada de vídeo para todo o Brasil.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4750F] mb-3">
              Navegação
            </p>
            <a href="#catalogo" className="block text-white/80 hover:text-white transition-colors">
              Catálogo de Consoles
            </a>
            <a href="#troca" className="block text-white/80 hover:text-white transition-colors">
              Venda seu Game Usado
            </a>
            <a href="#avaliacoes" className="block text-white/80 hover:text-white transition-colors">
              Avaliações de Clientes
            </a>
            <a href="#loja" className="block text-white/80 hover:text-white transition-colors">
              Sobre a Loja
            </a>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4750F] mb-3">
              Canais Oficiais
            </p>
            <a
              href={STORE_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-white/90 hover:text-[#F4750F] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#F4750F] shrink-0" aria-hidden="true" />
              <span>WhatsApp {STORE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-white/90 hover:text-[#F4750F] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#F4750F] shrink-0" aria-hidden="true" />
              <span>@lidergamesbrasil</span>
            </a>

            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-white/90 hover:text-[#F4750F] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#F4750F] shrink-0" aria-hidden="true" />
              <span>Localização e Avaliações no Google</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Líder Games Brasil. Todos os direitos reservados.</p>
          <p>#CORREPRACÁ · Atendimento presencial e online</p>
        </div>
      </div>
    </footer>
  );
}
