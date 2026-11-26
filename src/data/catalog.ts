export type ProductCategory = 'todos' | 'playstation' | 'xbox' | 'acessorios' | 'jogos';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'todos'>;
  categoryLabel: string;
  condition: string;
  availability: string;
  pricePix: number;
  priceCard: number;
  installments: string;
  shortDesc: string;
  specs: string[];
  images: string[];
  featured?: boolean;
}

export const STORE_INFO = {
  name: 'Líder Games Brasil',
  phoneDisplay: '(11) 97736-9270',
  whatsappNumber: '5511977369270',
  instagramUrl: 'https://www.instagram.com/lidergamesbrasil',
  googleMapsUrl: 'https://share.google/aBz2609g5dz5EAy6R',
  whatsappBaseUrl:
    'https://api.whatsapp.com/send/?phone=5511977369270&text=Ol%C3%A1%2C+gostaria+de+comprar+com+a+L%C3%ADder+Games+Brasil%21&type=phone_number&app_absent=0',
  yearsActive: '16+ anos de mercado',
  storePhoto: '/assets/aistudio/unnamed_b5bae900.webp',
  officialLogo: '/assets/aistudio/351283851_110905328678215_813945398654314414_n_1a044612.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send/?phone=${STORE_INFO.whatsappNumber}&text=${encodeURIComponent(
    message
  )}&type=phone_number&app_absent=0`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export const HERO_CAMPAIGNS = [
  {
    id: 'joysticks',
    kicker: 'LANÇAMENTOS & DESTAQUES',
    title: 'Joysticks em mãos',
    subtitle: 'Os consoles, controles e jogos mais aguardados com pronta entrega.',
    image:
      '/assets/aistudio/Novembro_chega_com_nostalgia__grandes_franquias_e_aventuras_para_todos_os_estilos_de_jogadores__E_tem_um_lan_amento_que_promete_movimentar_o_mundo_game_JPG__2577a8b1.jpg',
  },
  {
    id: 'nova-geracao',
    kicker: 'CONSOLES LACRADOS',
    title: 'A nova geração te aguarda',
    subtitle: 'PS5 Pro, PS5 Standard, Xbox Series X/S e Nintendo Switch na loja.',
    image:
      '/assets/aistudio/J__pensou_em_levar_sua_experi_ncia_gamer_para_outro_n_vel___Gr_ficos_mais_realistas__carregamentos_ultrarr_pidos_e_jogos_cada_vez_mais_imersivos_fa_JPG__b307c3a2.jpg',
  },
  {
    id: 'ps5-pro',
    kicker: 'MÁXIMA PERFORMANCE',
    title: 'Aproveite cada frame',
    subtitle: 'PlayStation 5 Pro com gráficos em 4K e PSSR disponível para retirada ou envio.',
    image:
      '/assets/aistudio/Mais_pot_ncia__mais_desempenho_e_uma_experi_ncia_ainda_mais_imersiva_para_quem_leva_games_a_s_rio.____O_PS5_Pro_entrega_gr_ficos_impressionantes__JPG__267a8f23.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ps5-standard-nacional',
    name: 'PlayStation 5 Standard — Nacional (Com Leitor)',
    brand: 'Sony PlayStation',
    category: 'playstation',
    categoryLabel: 'PlayStation 5',
    condition: 'Lacrado Nacional',
    availability: 'Pronta Entrega',
    pricePix: 3699,
    priceCard: 3999,
    installments: '12x de R$ 333 sem juros',
    shortDesc:
      'Console PS5 Slim com leitor de discos Ultra HD Blu-ray, SSD ultrarrápido de 1TB e controle sem fio DualSense incluso.',
    specs: [
      'Modelo Oficial Nacional com Garantia Sony Brasil',
      'SSD de alta velocidade de 1TB integrado',
      'Leitor de mídia física + compatibilidade com jogos de PS4',
      'Acompanha 1 controle DualSense branco original',
    ],
    images: [
      '/assets/aistudio/___PS5_Standard_-_Nacional__dispon_vel_na_L_der_Games___O_console_que_revolucionou_a_nova_gera__o_est__te_esperando_aqui_na_loja._____Ver_JPG__a1182ee2.jpg',
      '/assets/aistudio/___PS5_Standard_-_Nacional__dispon_vel_na_L_der_Games___O_console_que_revolucionou_a_nova_gera__o_est__te_esperando_aqui_na_loja._____V_JPG__2_83d4feef.jpg',
      '/assets/aistudio/___PS5_Standard_-_Nacional__dispon_vel_na_L_der_Games___O_console_que_revolucionou_a_nova_gera__o_est__te_esperando_aqui_na_loja._____V_JPG__1_e6fb4637.jpg',
      '/assets/aistudio/___PS5_Standard_-_Nacional__dispon_vel_na_L_der_Games___O_console_que_revolucionou_a_nova_gera__o_est__te_esperando_aqui_na_loja._____V_JPG__3_6f218cea.jpg',
    ],
    featured: true,
  },
  {
    id: 'ps5-pro-2tb',
    name: 'PlayStation 5 Pro — 2TB SSD',
    brand: 'Sony PlayStation',
    category: 'playstation',
    categoryLabel: 'PlayStation 5',
    condition: 'Lacrado',
    availability: 'Pronta Entrega',
    pricePix: 5899,
    priceCard: 6399,
    installments: '12x de R$ 533 sem juros',
    shortDesc:
      'O console mais poderoso da PlayStation: Ray Tracing avançado, PlayStation Spectral Super Resolution (PSSR) e 2TB de armazenamento.',
    specs: [
      'GPU aprimorada com renderização até 45% mais rápida',
      'Armazenamento SSD interno de 2TB',
      'Wi-Fi 7 e saída até 4K 120Hz / 8K',
      'Disponível com conferência ao vivo por chamada de vídeo',
    ],
    images: [
      '/assets/aistudio/Mais_pot_ncia__mais_desempenho_e_uma_experi_ncia_ainda_mais_imersiva_para_quem_leva_games_a_s_rio.____O_PS5_Pro_entrega_gr_ficos_impressionantes__JPG__267a8f23.jpg',
      '/assets/aistudio/A_nova_gera__o_chegou_trazendo_gr_ficos_impressionantes__carregamentos_ultrarr_pidos_e_experi_ncias_muito_mais_imersivas.__Se_voc__ainda_est__na__JPG__0df7befd.jpg',
    ],
    featured: true,
  },
  {
    id: 'xbox-series-x-black',
    name: 'Xbox Series X — 1TB SSD (Preto)',
    brand: 'Microsoft Xbox',
    category: 'xbox',
    categoryLabel: 'Xbox Series',
    condition: 'Lacrado',
    availability: 'Pronta Entrega',
    pricePix: 4199,
    priceCard: 4549,
    installments: '12x de R$ 379 sem juros',
    shortDesc:
      'Desempenho de verdade em 4K nativo até 120 FPS com leitor de discos e 12 teraflops de potência gráfica.',
    specs: [
      'SSD NVMe personalizado de 1TB com Quick Resume',
      'Leitor 4K UHD Blu-ray integrado',
      'Compatível com Xbox Game Pass e milhares de jogos clássicos',
      '1 controle sem fio Xbox Carbon Black incluso',
    ],
    images: [
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pro_JPG__2_02ef174b.jpg',
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pront_JPG__93297986.jpg',
    ],
    featured: true,
  },
  {
    id: 'xbox-series-x-white',
    name: 'Xbox Series X Digital — 1TB SSD (Branco)',
    brand: 'Microsoft Xbox',
    category: 'xbox',
    categoryLabel: 'Xbox Series',
    condition: 'Lacrado',
    availability: 'Pronta Entrega',
    pricePix: 3899,
    priceCard: 4229,
    installments: '12x de R$ 352 sem juros',
    shortDesc:
      'Toda a potência 4K 120 FPS do Series X no acabamento Robot White totalmente digital.',
    specs: [
      'SSD rápido de 1TB com arquitetura Xbox Velocity',
      'Edição totalmente digital no visual Robot White',
      'Suporte a Dolby Vision e Dolby Atmos em jogos',
      'Acompanha controle sem fio Robot White original',
    ],
    images: [
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pro_JPG__1_54d09b8d.jpg',
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pront_JPG__93297986.jpg',
    ],
  },
  {
    id: 'xbox-series-s-512',
    name: 'Xbox Series S — 512GB SSD',
    brand: 'Microsoft Xbox',
    category: 'xbox',
    categoryLabel: 'Xbox Series',
    condition: 'Lacrado',
    availability: 'Pronta Entrega',
    pricePix: 2299,
    priceCard: 2499,
    installments: '12x de R$ 208 sem juros',
    shortDesc:
      'A porta de entrada mais ágil para a nova geração, compacto e pronto para o Xbox Game Pass.',
    specs: [
      'Jogos até 120 FPS com loadings instantâneos',
      'SSD NVMe de 512GB e design ultra compacto',
      'Aceitamos seu console anterior como parte do pagamento',
      'Garantia da loja + envio para todo o Brasil',
    ],
    images: [
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pro_JPG__3_c207db53.jpg',
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pront_JPG__93297986.jpg',
    ],
  },
  {
    id: 'dualsense-edge-white',
    name: 'Controle Sem Fio DualSense Edge™ — Branco',
    brand: 'Sony PlayStation',
    category: 'acessorios',
    categoryLabel: 'Controles & Áudio',
    condition: 'Lacrado Original',
    availability: 'Pronta Entrega',
    pricePix: 1299,
    priceCard: 1419,
    installments: '12x de R$ 118 sem juros',
    shortDesc:
      'O controle PRO oficial da PlayStation com módulos de analógico substituíveis, botões traseiros e perfis personalizados.',
    specs: [
      'Botões traseiros mapeáveis (meia-cúpula e alavanca)',
      'Travas de curso ajustáveis nos gatilhos adaptáveis',
      'Acompanha estojo de transporte rígido e cabo trançado',
      'Troca rápida de perfis direto no controle',
    ],
    images: [
      '/assets/aistudio/Leve_sua_gameplay_para_um_novo_n_vel_com_o_DualSense_Edge___Desenvolvido_para_quem_busca_m_ximo_desempenho__ele_oferece_bot_es_personaliz_veis__perf_JPG__f78f846f.jpg',
    ],
    featured: true,
  },
  {
    id: 'dualsense-edge-midnight',
    name: 'Controle DualSense Edge™ — Midnight Black',
    brand: 'Sony PlayStation',
    category: 'acessorios',
    categoryLabel: 'Controles & Áudio',
    condition: 'Lacrado Original',
    availability: 'Pronta Entrega',
    pricePix: 1349,
    priceCard: 1469,
    installments: '12x de R$ 122 sem juros',
    shortDesc:
      'A edição Midnight Black do controle competitivo da Sony, com acabamento fosco profundo e desempenho profissional.',
    specs: [
      'Edição Midnight Black original Sony PlayStation',
      'Módulos de stick substituíveis e capas extras',
      'Resposta tátil imersiva e gatilhos adaptáveis',
      'Estojo de transporte exclusivo na cor preta',
    ],
    images: [
      '/assets/aistudio/___DualSense_Edge_Midnight_Black___O_controle_PRO_da_PlayStation__Ele_chegou_na_L_der_Games_Brasil_na_vers_o_mais_desejada_pelos_f_s__Midnigh_JPG__c8970a9b.jpg',
    ],
  },
  {
    id: 'pulse-elite-headset',
    name: 'Headset Sem Fio PULSE Elite™',
    brand: 'Sony PlayStation',
    category: 'acessorios',
    categoryLabel: 'Controles & Áudio',
    condition: 'Lacrado Original',
    availability: 'Pronta Entrega',
    pricePix: 899,
    priceCard: 979,
    installments: '10x de R$ 97 sem juros',
    shortDesc:
      'Drivers magnéticos planares com áudio sem perdas PlayStation Link, microfone retrátil com IA e suporte para PS5, PC e Mobile.',
    specs: [
      'Drivers magnéticos planares de nível estúdio',
      'Conexão PlayStation Link + Bluetooth simultâneo',
      'Bateria de até 30 horas com recarga rápida',
      'Acompanha suporte de carregamento para parede ou mesa',
    ],
    images: [
      '/assets/aistudio/Sua_gameplay_merece_ser_ouvida_em_todos_os_detalhes.__O_PULSE_Elite_entrega__udio_imersivo_e_liberdade_para_jogar_sem_fios__permitindo_que_voc__mergul_JPG__d81b5cda.jpg',
    ],
  },
  {
    id: 'midia-fisica-ps5',
    name: 'Acervo Mídia Física PS5 — Novos & Seminovos',
    brand: 'Multi-estúdios',
    category: 'jogos',
    categoryLabel: 'Jogos & Mídia Física',
    condition: 'Lacrado / Seminovo',
    availability: 'Consulte Títulos',
    pricePix: 189,
    priceCard: 209,
    installments: 'Até 3x sem juros',
    shortDesc:
      'Astro Bot, Monster Hunter Wilds, Returnal, LEGO Star Wars, Elden Ring, Tekken 8 e muito mais na vitrine da loja.',
    specs: [
      'Jogos originais em mídia física testados e com garantia',
      'Aceitamos seu jogo usado na troca ou compramos à vista',
      'Catálogo atualizado diariamente pelo WhatsApp',
      'Envio rápido ou retirada na hora na loja física',
    ],
    images: [
      '/assets/aistudio/___PS5_Standard_-_Nacional__dispon_vel_na_L_der_Games___O_console_que_revolucionou_a_nova_gera__o_est__te_esperando_aqui_na_loja._____V_JPG__2_83d4feef.jpg',
      '/assets/aistudio/__Toda_a_linha_Xbox_Series_dispon_vel_para_pronta_entrega___Se_voc__quer_desempenho_de_verdade__a_L_der_Games_Brasil_tem_Xbox_Series_S_e_X___pront_JPG__93297986.jpg',
    ],
  },
];

export const CATEGORY_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os Produtos' },
  { id: 'playstation', label: 'PlayStation 5' },
  { id: 'xbox', label: 'Xbox Series' },
  { id: 'acessorios', label: 'Controles & Áudio' },
  { id: 'jogos', label: 'Mídia Física' },
];
