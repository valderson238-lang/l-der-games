import { useState } from 'react';
import { ArrowRight, MessageCircle, RefreshCw } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

const DEVICE_OPTIONS = [
  'PlayStation 4 (Fat / Slim / Pro)',
  'Xbox One / Xbox Series S',
  'Nintendo Switch (V1 / V2 / OLED)',
  'Jogos em Mídia Física (Lote ou Avulso)',
  'Controles & Acessórios Originais',
];

const CONDITION_OPTIONS = [
  'Completo (caixa, cabos e controle original)',
  'Bom estado (console + cabos + 1 controle)',
  'Mídias físicas conservadas sem riscos',
];

const GOAL_OPTIONS = [
  'Receber pagamento na hora (Pix)',
  'Dar de entrada em um PlayStation 5',
  'Dar de entrada em um PS5 Pro',
  'Dar de entrada em um Xbox Series X / S',
];

export function TradeInSection() {
  const [device, setDevice] = useState(DEVICE_OPTIONS[0]);
  const [condition, setCondition] = useState(CONDITION_OPTIONS[0]);
  const [goal, setGoal] = useState(GOAL_OPTIONS[1]);
  const [notes, setNotes] = useState('');

  const whatsappMessage = [
    'Olá, Líder Games Brasil! Gostaria de avaliar meu usado:',
    `• Item: ${device}`,
    `• Estado: ${condition}`,
    `• Interesse: ${goal}`,
    notes.trim() ? `• Detalhes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <section id="troca" className="py-16 lg:py-20 bg-white border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Visual Showcase from Brand Assets */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm aspect-[4/4.3]">
              <img
                src="/assets/aistudio/Seu_jogo_est__parado_na_estante__Ent_o_est__na_hora_de_transformar_aquele_game_que_voc__j__zerou_em_uma_nova_oportunidade_____Na_L_der_Games__v_JPG__c9d13a8f.jpg"
                alt="Compramos o seu game usado e pagamos na hora na Líder Games"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="rounded-2xl overflow-hidden border border-black/10 lider-pixel-bg-subtle p-5 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/90">
                  Dê um up na sua gameplay
                </p>
                <p className="font-display font-bold text-lg mt-0.5">
                  Saia do PS4 ou Xbox antigo direto para a nova geração.
                </p>
              </div>
              <RefreshCw className="w-7 h-7 shrink-0 text-white/90" aria-hidden="true" />
            </div>
          </div>

          {/* Right Interactive Trade-In Quote Builder */}
          <div className="lg:col-span-7 bg-[#F7F7F8] rounded-2xl border border-black/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4750F]">
                Troca Inteligente & Compra Imediata
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#141416] mt-1 tracking-tight [text-wrap:balance]">
                Compramos seu game usado e pagamos na hora
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
                Seu console ou jogo está parado na estante? Monte sua pré-avaliação abaixo e receba
                a cotação direto no nosso WhatsApp para vender à vista ou usar como parte do pagamento.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="trade-device"
                    className="block text-xs font-bold uppercase tracking-wider text-[#27272A] mb-2"
                  >
                    1. O que você deseja negociar?
                  </label>
                  <select
                    id="trade-device"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm font-medium text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#F4750F]"
                  >
                    {DEVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="trade-condition"
                    className="block text-xs font-bold uppercase tracking-wider text-[#27272A] mb-2"
                  >
                    2. Estado de conservação
                  </label>
                  <select
                    id="trade-condition"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm font-medium text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#F4750F]"
                  >
                    {CONDITION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#27272A] mb-2">
                    3. O que você prefere fazer?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {GOAL_OPTIONS.map((opt) => {
                      const active = goal === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setGoal(opt)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-left border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F4750F] text-white border-[#F4750F] shadow-sm'
                              : 'bg-white text-[#27272A] border-black/10 hover:border-[#F4750F]/50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trade-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#27272A] mb-2"
                  >
                    4. Detalhes extras (opcional)
                  </label>
                  <input
                    id="trade-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: PS4 Slim 1TB + 2 controles + GTA V e FIFA"
                    className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#141416] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#F4750F]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#52525B]">
                Avaliação rápida em minutos · Pagamento na hora após conferência.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#141416] hover:bg-[#F4750F] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enviar Avaliação no WhatsApp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
