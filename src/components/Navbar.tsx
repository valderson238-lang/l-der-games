import { ShoppingBag } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 lider-pixel-bg border-b border-white/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
        >
          <BrandMark variant="on-orange" className="scale-90 origin-left" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-white/95"
        >
          <a
            href="#catalogo"
            className="hover:text-white hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Catálogo
          </a>
          <a
            href="#troca"
            className="hover:text-white hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Venda seu Game
          </a>
          <a
            href="#avaliacoes"
            className="hover:text-white hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Avaliações
          </a>
          <a
            href="#loja"
            className="hover:text-white hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            A Loja
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 bg-white text-[#141416] hover:bg-[#141416] hover:text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="w-4 h-4 text-[#F4750F]" aria-hidden="true" />
            <span>Pedido</span>
            <span className="font-mono-num text-xs font-bold px-1.5 py-0.5 rounded bg-[#F4750F] text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
