import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatBRL, Product, STORE_INFO } from '../data/catalog';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Pix' | 'Cartão'>('Pix');
  const [deliveryMethod, setDeliveryMethod] = useState<'Retirada na loja' | 'Envio / Entrega'>(
    'Retirada na loja'
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPix = items.reduce((sum, i) => sum + i.product.pricePix * i.quantity, 0);
  const totalCard = items.reduce((sum, i) => sum + i.product.priceCard * i.quantity, 0);
  const displayTotal = paymentMethod === 'Pix' ? totalPix : totalCard;

  const orderMessage = [
    'Olá, Líder Games Brasil! Gostaria de finalizar meu pedido:',
    '',
    ...items.map(
      (i) =>
        `• ${i.quantity}x ${i.product.name} — ${formatBRL(
          (paymentMethod === 'Pix' ? i.product.pricePix : i.product.priceCard) * i.quantity
        )}`
    ),
    '',
    `Total estimado (${paymentMethod}): ${formatBRL(displayTotal)}`,
    `Recebimento: ${deliveryMethod}`,
    customerName.trim() ? `Nome: ${customerName.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const whatsappCheckoutUrl =
    items.length > 0 ? buildWhatsAppUrl(orderMessage) : STORE_INFO.whatsappBaseUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Seu Pedido"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F4750F]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#141416]">Seu Pedido</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="p-2 rounded-lg text-[#52525B] hover:text-[#141416] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#F4750F]/10 flex items-center justify-center text-[#F4750F]">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display font-bold text-lg text-[#141416]">
                Sua lista de pedido está vazia
              </p>
              <p className="mt-1.5 text-sm text-[#52525B] max-w-xs">
                Escolha seus consoles, controles ou jogos no catálogo para enviar seu orçamento direto no WhatsApp.
              </p>
              <a
                href="#catalogo"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 bg-[#F4750F] text-white text-sm font-bold rounded-xl hover:bg-[#D96204] transition-colors"
              >
                Ver Catálogo
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => {
                const unitPrice = paymentMethod === 'Pix' ? product.pricePix : product.priceCard;
                return (
                  <div
                    key={product.id}
                    className="flex gap-3.5 pb-4 border-b border-black/10 last:border-b-0"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#141416]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-sm text-[#141416] leading-snug line-clamp-2">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remover ${product.name}`}
                          className="p-1 text-[#71717A] hover:text-red-600 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#F7F7F8]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Diminuir quantidade"
                            className="p-1.5 text-[#141416] hover:bg-black/5 cursor-pointer rounded-l-lg"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono-num text-xs font-bold px-2.5 text-[#141416]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Aumentar quantidade"
                            className="p-1.5 text-[#141416] hover:bg-black/5 cursor-pointer rounded-r-lg"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono-num text-sm font-bold text-[#141416]">
                          {formatBRL(unitPrice * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Checkout Options */}
              <div className="pt-4 border-t border-black/10 space-y-4">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#52525B] mb-2">
                    Forma de pagamento
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Pix', 'Cartão'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-[#141416] text-white border-[#141416]'
                            : 'bg-white text-[#3F3F46] border-black/15 hover:border-black/30'
                        }`}
                      >
                        {method === 'Pix' ? 'À vista no Pix' : 'Cartão até 12x'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#52525B] mb-2">
                    Como deseja receber
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Retirada na loja', 'Envio / Entrega'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDeliveryMethod(opt)}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          deliveryMethod === opt
                            ? 'bg-[#F4750F] text-white border-[#F4750F]'
                            : 'bg-white text-[#3F3F46] border-black/15 hover:border-black/30'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#52525B] mb-1.5"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Como prefere ser chamado(a)"
                    className="w-full bg-[#F7F7F8] border border-black/15 rounded-xl px-3.5 py-2.5 text-sm text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#F4750F]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-black/10 bg-[#F7F7F8]">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-sm font-semibold text-[#52525B]">
                Total estimado ({paymentMethod})
              </span>
              <span className="font-mono-num text-2xl font-bold text-[#141416]">
                {formatBRL(displayTotal)}
              </span>
            </div>

            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#F4750F] hover:bg-[#D96204] text-white font-bold text-sm px-5 py-3.5 rounded-xl shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Finalizar Pedido pelo WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full mt-2.5 py-2 text-xs font-semibold text-[#71717A] hover:text-[#141416] cursor-pointer"
            >
              Limpar lista
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
