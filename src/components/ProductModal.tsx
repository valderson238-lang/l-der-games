import { useEffect, useState } from 'react';
import { Check, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppUrl, formatBRL, Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappDirect = buildWhatsAppUrl(
    `Olá, Líder Games Brasil! Tenho interesse no produto: ${product.name} (${formatBRL(
      product.pricePix
    )} no Pix). Gostaria de verificar disponibilidade e formas de envio/retirada.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-black/10 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Gallery */}
        <div className="md:col-span-6 bg-[#141416] p-4 sm:p-6 flex flex-col justify-between">
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-black">
            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={`${product.name} — foto ${activeImage + 1}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-opacity ${
                    activeImage === idx
                      ? 'border-[#F4750F] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-95'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} miniatura ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="text-xs font-semibold text-[#52525B] uppercase tracking-wider">
                {product.brand} · {product.condition}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do produto"
                className="p-1.5 rounded-lg text-[#52525B] hover:text-[#141416] hover:bg-black/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3
              id="modal-product-title"
              className="mt-2 font-display font-bold text-2xl text-[#141416] leading-tight"
            >
              {product.name}
            </h3>

            <p className="mt-3 text-sm text-[#3F3F46] leading-relaxed">{product.shortDesc}</p>

            <ul className="mt-5 space-y-2.5 border-t border-black/10 pt-5">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5 text-sm text-[#27272A]">
                  <Check className="w-4 h-4 text-[#F4750F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-black/10">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-[#71717A] block">Valor à vista no Pix</span>
                <span className="font-mono-num text-3xl font-bold text-[#141416]">
                  {formatBRL(product.pricePix)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#71717A] block">Cartão de crédito</span>
                <span className="font-mono-num text-sm font-semibold text-[#3F3F46]">
                  {product.installments}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F4750F] hover:bg-[#D96204] text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Adicionar ao Pedido</span>
              </button>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#141416] hover:bg-[#27272A] text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F4750F]" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
