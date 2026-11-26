import { useMemo, useState } from 'react';
import { Eye, Plus, Search, X } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  formatBRL,
  PRODUCTS,
  Product,
  ProductCategory,
} from '../data/catalog';

interface CatalogSectionProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogSection({ onAddToCart, onSelectProduct }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'todos' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="catalogo" className="py-16 lg:py-20 bg-[#F7F7F8] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4750F]">
              Pronta Entrega na Loja
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#141416] mt-1 tracking-tight [text-wrap:balance]">
              Consoles, Controles e Jogos
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar PS5, Xbox, DualSense..."
              aria-label="Buscar produtos no catálogo"
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-black/15 rounded-xl text-sm text-[#141416] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#F4750F] focus:border-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#71717A] hover:text-[#141416] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Segmented Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Categorias">
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#F4750F] text-white shadow-sm'
                    : 'bg-white text-[#3F3F46] border border-black/10 hover:border-[#F4750F]/50 hover:text-[#141416]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 bg-white rounded-2xl border border-black/10 p-12 text-center">
            <p className="font-display font-bold text-xl text-[#141416]">
              Nenhum produto encontrado para &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#52525B] mt-2">
              Limpe os filtros ou fale diretamente com nossa equipe no WhatsApp para consultar o estoque atualizado.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('todos');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 bg-[#141416] text-white text-sm font-semibold rounded-lg hover:bg-[#F4750F] transition-colors cursor-pointer"
            >
              Mostrar todos os produtos
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const isAdded = justAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-black/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {/* 4:3 Product Image Lead */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full bg-[#141416] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4750F]"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="sr-only">Ver detalhes de {product.name}</span>
                  </button>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Unboxed Metadata Line */}
                      <div className="flex items-center gap-2 text-xs font-medium text-[#52525B] uppercase tracking-wide">
                        <span>{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D45B00] font-semibold">{product.availability}</span>
                      </div>

                      <h3 className="mt-2 font-display font-bold text-lg text-[#141416] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#F4750F] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#52525B] line-clamp-2 leading-relaxed">
                        {product.shortDesc}
                      </p>
                    </div>

                    {/* Pricing & Actions */}
                    <div className="mt-5 pt-4 border-t border-black/8">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <span className="text-xs text-[#71717A] block">À vista no Pix</span>
                          <span className="font-mono-num text-xl font-bold text-[#141416]">
                            {formatBRL(product.pricePix)}
                          </span>
                        </div>
                        <span className="text-xs text-[#52525B] text-right font-mono-num">
                          {product.installments}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-5 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-black/15 text-xs font-semibold text-[#141416] hover:bg-black/5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Detalhes</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`col-span-3 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            isAdded
                              ? 'bg-[#141416] text-white'
                              : 'bg-[#F4750F] text-white hover:bg-[#D96204]'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isAdded ? 'Adicionado' : 'Adicionar'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-[#71717A]">
          Valores de referência para pagamento à vista no Pix ou parcelado no cartão. Consulte condições especiais com seu console usado na troca via WhatsApp.
        </p>
      </div>
    </section>
  );
}
