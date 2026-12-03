// Catálogo oficial - Sopa do Engenhão & Crepe do Engenhão
// Categorias: Sopas Tradicionais, Sopas Especiais, Quentinhas, Crepes, Acompanhamentos e Bebidas

const PRODUCTS_DATA = [
  // =========================================================================
  // 1. SOPAS TRADICIONAIS (P 300ml: R$ 15,00 | M 500ml: R$ 20,00 | G 700ml: R$ 25,00)
  // =========================================================================
  {
    id: "caldo-abobora",
    name: "Caldo de Abóbora",
    category: "sopas",
    description: "Linguiça, bacon e vem com carne seca.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/caldo-abobora.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "feijao-mexicano",
    name: "Feijão Mexicano",
    category: "sopas",
    description: "Feijão vermelho, com carne moída, linguiça, bacon, pedacinhos de cenoura, batata, azeitona e uma pitadinha de pimenta calabresa.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/feijao-mexicano.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "vaca-atolada",
    name: "Vaca Atolada",
    category: "sopas",
    description: "É um caldo de aipim com linguiça, bacon e costela de boi macia.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/vaca-atolada.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "caldo-aipim",
    name: "Caldo de Aipim",
    category: "sopas",
    description: "Vem com linguiça e bacon.",
    price: 15.00,
    badge: "Tradicional",
    image: "images/caldo-aipim.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "caldo-verde",
    name: "Caldo Verde",
    category: "sopas",
    description: "É um caldo de batata com linguiça, bacon e couve fininha.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/caldo-verde.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "sopa-ervilha",
    name: "Sopa de Ervilha",
    category: "sopas",
    description: "Linguiça e bacon.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/sopa-ervilha.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "angu-baiana",
    name: "Angu à Baiana",
    category: "sopas",
    description: "É a polenta e o molho é feito de miúdos de boi (língua, coração, bife, linguiça e bacon).",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/angu-baiana.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "mocoto",
    name: "Mocotó",
    category: "sopas",
    description: "É o mocotó com bucho, linguiça, bacon, batata, cenoura.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/mocoto.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "sopa-legumes",
    name: "Sopa de Legumes",
    category: "sopas",
    description: "Batata, cenoura, chuchu, abobrinha, batata doce, repolho, inhame e carne macia.",
    price: 15.00,
    badge: "Disponível Hoje",
    image: "images/sopa-legumes.jpg",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "feijao-amigo",
    name: "Feijão Amigo",
    category: "sopas",
    description: "Feijão preto batido, com linguiça e bacon.",
    price: 15.00,
    badge: "Especial",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=700&q=80",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 15.00 },
      { id: "500ml", name: "M (500ml)", price: 20.00 },
      { id: "700ml", name: "G (700ml)", price: 25.00 }
    ],
    allowsAddons: true
  },
  {
    id: "creme-baroa-camarao",
    name: "Creme de Batata Baroa com Camarão",
    category: "especiais",
    description: "Creme aveludado de batata baroa (mandioquinha) preparado com camarões selecionados e tempero especial.",
    price: 20.00,
    badge: "Disponível Hoje",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=700&q=80",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 20.00 },
      { id: "500ml", name: "M (500ml)", price: 25.00 },
      { id: "700ml", name: "G (700ml)", price: 30.00 }
    ],
    allowsAddons: true
  },
  {
    id: "bobo-camarao",
    name: "Bobó de Camarão",
    category: "especiais",
    description: "Tradicional bobó cremoso com base de aipim, leite de coco, azeite de dendê e fartos camarões refogados.",
    price: 20.00,
    badge: "Especial",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 20.00 },
      { id: "500ml", name: "M (500ml)", price: 25.00 },
      { id: "700ml", name: "G (700ml)", price: 30.00 }
    ],
    allowsAddons: true
  },
  {
    id: "caldo-baroa-frango",
    name: "Caldo de Batata Baroa com Frango",
    category: "especiais",
    description: "Creme encorpado de batata baroa com peito de frango desfiado suculento e cheiro-verde.",
    price: 20.00,
    badge: "Especial",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80",
    hasSizes: true,
    sizes: [
      { id: "300ml", name: "P (300ml)", price: 20.00 },
      { id: "500ml", name: "M (500ml)", price: 25.00 },
      { id: "700ml", name: "G (700ml)", price: 30.00 }
    ],
    allowsAddons: true
  },

  // =========================================================================
  // 3. QUENTINHAS & ALMOÇO (Base: Arroz, feijão, farofa e salada)
  // =========================================================================
  {
    id: "quentinha-alcatra",
    name: "Quentinha: Bife de Alcatra",
    category: "quentinhas",
    description: "Bife de alcatra suculento grelhado. Acompanha base completa: arroz branco soltinho, feijão fresquinho, farofa crocante e salada do dia.",
    price: 27.00,
    badge: "Almoço Fixo",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "quentinha-frango-milanesa",
    name: "Quentinha: Frango à Milanesa",
    category: "quentinhas",
    description: "Filé de frango empanado crocante e douradinho. Acompanha base completa: arroz, feijão, farofa e salada fresca.",
    price: 25.00,
    badge: "Mais Pedido",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "quentinha-frango-acebolado",
    name: "Quentinha: Filé de Frango Acebolado",
    category: "quentinhas",
    description: "Filé de frango grelhado bem temperado com cebolas douradas. Acompanha arroz, feijão, farofa e salada.",
    price: 23.00,
    badge: "Almoço Fixo",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "quentinha-figado",
    name: "Quentinha: Fígado Acebolado",
    category: "quentinhas",
    description: "Fígado bovino macio e suculento refogado com bastante cebola. Acompanha arroz, feijão, farofa e salada.",
    price: 22.00,
    badge: "Almoço Fixo",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "quentinha-calabresa",
    name: "Quentinha: Linguiça Calabresa",
    category: "quentinhas",
    description: "Fartas rodelas de linguiça calabresa acebolada no capricho. Acompanha arroz, feijão, farofa e salada.",
    price: 22.00,
    badge: "Almoço Fixo",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "quentinha-omelete",
    name: "Quentinha: Omelete da Casa",
    category: "quentinhas",
    description: "Omelete fofinha recheada e temperada com carinho. Acompanha arroz, feijão, farofa e salada.",
    price: 20.00,
    badge: "Econômico",
    image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },

  // --- CARDÁPIO DO DIA (R$ 25,00 CADA) ---
  {
    id: "prato-segunda",
    name: "Segunda: Panqueca com Salada Tropical",
    category: "quentinhas",
    description: "Cardápio do Dia (Segunda-feira): Panqueca artesanal com recheio especial e molho, acompanhada de salada tropical e arroz.",
    price: 25.00,
    badge: "Segunda-feira",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    isDaySpecial: true,
    dayOfWeek: 1,
    dayName: "Segunda-feira"
  },
  {
    id: "prato-terca",
    name: "Terça: Picadinho de Carne com Legumes",
    category: "quentinhas",
    description: "Cardápio do Dia (Terça-feira): Picadinho de carne suculenta com cenoura, batata e legumes, arroz soltinho, feijão e farofa.",
    price: 25.00,
    badge: "Terça-feira",
    image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    isDaySpecial: true,
    dayOfWeek: 2,
    dayName: "Terça-feira"
  },
  {
    id: "prato-quarta",
    name: "Quarta: Parmegiana de Frango com Batata Frita",
    category: "quentinhas",
    description: "Cardápio do Dia (Quarta-feira): Filé de frango empanado, gratinado com queijo derretido e molho de tomate, arroz e batata frita.",
    price: 25.00,
    badge: "Quarta-feira",
    image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    isDaySpecial: true,
    dayOfWeek: 3,
    dayName: "Quarta-feira"
  },
  {
    id: "prato-quinta",
    name: "Quinta: Almôndegas com Macarrão",
    category: "quentinhas",
    description: "Cardápio do Dia (Quinta-feira): Almôndegas de carne bovina ao molho de tomate caseiro acompanhadas de macarrão ao dente.",
    price: 25.00,
    badge: "Quinta-feira",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    isDaySpecial: true,
    dayOfWeek: 4,
    dayName: "Quinta-feira"
  },
  {
    id: "prato-sexta",
    name: "Sexta: Feijoada Tradicional Completa",
    category: "quentinhas",
    description: "Cardápio do Dia (Sexta-feira): Feijoada carioca completa com carnes nobres, arroz branco, couve refogada e farofa crocante.",
    price: 25.00,
    badge: "Sexta-feira",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    isDaySpecial: true,
    dayOfWeek: 5,
    dayName: "Sexta-feira"
  },
  {
    id: "prato-sabado",
    name: "Sábado: Estrogonofe com Arroz e Batata Palha",
    category: "quentinhas",
    description: "Cardápio do Dia (Sábado): Delicioso estrogonofe cremoso de carne ou frango, servido com arroz branco e batata palha crocante.",
    price: 25.00,
    badge: "Sábado",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    isDaySpecial: true,
    dayOfWeek: 6,
    dayName: "Sábado"
  },

  // =========================================================================
  // 4. CREPES DO ENGENHÃO (Clássicos R$ 20 | Especiais R$ 22 | Doces R$ 23)
  // =========================================================================
  // --- CREPES SALGADOS CLÁSSICOS (R$ 20,00) ---
  {
    id: "crepe-salgado-frango",
    name: "Crepe Clássico: Frango",
    category: "crepes",
    description: "Massa leve e douradinha na chapa recheada com frango desfiado temperado com ervas especiais.",
    price: 20.00,
    badge: "Clássico R$ 20",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-salgado-queijo",
    name: "Crepe Clássico: Queijo",
    category: "crepes",
    description: "Farta camada de queijo derretido bem quentinho envolvido na massa crocante de crepe francês.",
    price: 20.00,
    badge: "Clássico R$ 20",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-salgado-calabresa",
    name: "Crepe Clássico: Calabresa",
    category: "crepes",
    description: "Calabresa moída/fatiada no ponto com queijo derretido na massa dourada.",
    price: 20.00,
    badge: "Clássico R$ 20",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },

  // --- CREPES SALGADOS ESPECIAIS (R$ 22,00) ---
  {
    id: "crepe-esp-frango-catupiry",
    name: "Crepe Especial: Frango com Catupiry",
    category: "crepes",
    description: "Frango desfiado suculento com bastante requeijão cremoso tipo Catupiry original.",
    price: 22.00,
    badge: "Especial R$ 22",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-esp-frango-cheddar",
    name: "Crepe Especial: Frango com Cheddar",
    category: "crepes",
    description: "Frango desfiado temperado coberto com cheddar cremoso e queijo derretido.",
    price: 22.00,
    badge: "Especial R$ 22",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-esp-queijo-presunto",
    name: "Crepe Especial: Queijo com Presunto",
    category: "crepes",
    description: "O sabor tradicional do misto quente em uma massa fininha, queijo derretido e presunto magro.",
    price: 22.00,
    badge: "Especial R$ 22",
    image: "https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-esp-4queijos",
    name: "Crepe Especial: 4 Queijos",
    category: "crepes",
    description: "Mussarela, provolone, parmesão e requeijão cremoso fundidos em um sabor irresistível.",
    price: 22.00,
    badge: "Especial R$ 22",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-esp-calabresa-catupiry",
    name: "Crepe Especial: Calabresa com Catupiry",
    category: "crepes",
    description: "Calabresa fatiada combinada com o toque cremoso do Catupiry e orégano.",
    price: 22.00,
    badge: "Especial R$ 22",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },
  {
    id: "crepe-esp-calabresa-cheddar",
    name: "Crepe Especial: Calabresa com Cheddar",
    category: "crepes",
    description: "Calabresa refogada envolvida em queijo cheddar aveludado e queijo derretido.",
    price: 22.00,
    badge: "Especial R$ 22",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-salgado", name: "Extra no Salgado (+ recheio)", price: 3.00, icon: "🧀" }
    ]
  },

  // --- CREPES DOCES (R$ 23,00) ---
  {
    id: "crepe-doce-morango-nutella",
    name: "Crepe Doce: Morango com Nutella",
    category: "crepes",
    description: "Massa fininha e quentinha com generosa camada de Nutella pura e fatias de morango fresco.",
    price: 23.00,
    badge: "Doce R$ 23",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-doce", name: "Extra no Doce (+ recheio)", price: 5.00, icon: "🍫" }
    ]
  },
  {
    id: "crepe-doce-banana-nutella",
    name: "Crepe Doce: Banana com Nutella",
    category: "crepes",
    description: "Nutella cremosa aquecida com fatias de banana fresca e pitadinha de canela.",
    price: 23.00,
    badge: "Doce R$ 23",
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-doce", name: "Extra no Doce (+ recheio)", price: 5.00, icon: "🍫" }
    ]
  },
  {
    id: "crepe-doce-leite-coco",
    name: "Crepe Doce: Doce de Leite com Coco",
    category: "crepes",
    description: "Doce de leite artesanal cremoso salpicado com coco ralado fresco.",
    price: 23.00,
    badge: "Doce R$ 23",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-doce", name: "Extra no Doce (+ recheio)", price: 5.00, icon: "🥥" }
    ]
  },
  {
    id: "crepe-doce-leite-banana",
    name: "Crepe Doce: Doce de Leite com Banana",
    category: "crepes",
    description: "Doce de leite caseiro quentinho com rodelas de banana e leve toque de canela.",
    price: 23.00,
    badge: "Doce R$ 23",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: true,
    addonsList: [
      { id: "extra-doce", name: "Extra no Doce (+ recheio)", price: 5.00, icon: "🍯" }
    ]
  },

  // =========================================================================
  // 5. ACOMPANHAMENTOS
  // =========================================================================
  {
    id: "acomp-mini-torradas",
    name: "Porção de Mini Torradas da Casa",
    category: "acompanhamentos",
    description: "Mini torradas douradinhas e crocantes feitas no azeite e ervas finas. Combinação perfeita para o seu caldo!",
    price: 4.00,
    badge: "Crocante",
    image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },

  // =========================================================================
  // 6. BEBIDAS (Cervejas, Refrigerantes, Sucos e Águas)
  // =========================================================================
  // --- CERVEJAS E ENERGÉTICOS ---
  {
    id: "bebida-heineken",
    name: "Heineken (Heinkein)",
    category: "bebidas",
    description: "Cerveja puro malte Premium, super gelada.",
    price: 10.00,
    badge: "Cerveja",
    image: "https://images.unsplash.com/photo-1618886614638-80e3c15cd819?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-cerveja-latao",
    name: "Cerveja Latão",
    category: "bebidas",
    description: "Cerveja latão gelada (Brahma, Antarctica ou Império).",
    price: 8.00,
    badge: "Latão",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    hasFlavors: true,
    flavorTitle: "Escolha a Marca da Cerveja",
    flavors: ["Brahma", "Antarctica", "Império"]
  },
  {
    id: "bebida-chopp-vinho",
    name: "Chopp de Vinho",
    category: "bebidas",
    description: "Chopp sabor vinho tinto suave, servido bem gelado.",
    price: 15.00,
    badge: "Especial",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-red-bull",
    name: "Red Bull Energy Drink",
    category: "bebidas",
    description: "Energético Red Bull tradicional (lata 250ml) bem gelado.",
    price: 15.00,
    badge: "Energético",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },

  // --- REFRIGERANTES ---
  {
    id: "bebida-refri-lata",
    name: "Refrigerante Lata 350ml",
    category: "bebidas",
    description: "Refrigerante lata 350ml bem geladinho. Escolha o seu sabor favorito!",
    price: 8.00,
    badge: "Lata 350ml",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    hasFlavors: true,
    flavorTitle: "Escolha o Sabor do Refrigerante",
    flavors: ["Coca-Cola", "Coca-Cola Zero / Light", "Guaraná Antarctica", "Fanta Laranja", "Fanta Uva", "Água Tônica"]
  },
  {
    id: "bebida-coca-600",
    name: "Coca-Cola 600 ml",
    category: "bebidas",
    description: "Garrafa de Coca-Cola 600ml gelada.",
    price: 10.00,
    badge: "600ml",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-guarana-1l",
    name: "Guaraná Antarctica 1 Litro",
    category: "bebidas",
    description: "Garrafa de Guaraná Antarctica 1 Litro gelada para compartilhar.",
    price: 10.00,
    badge: "1 Litro",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-refri-2l",
    name: "Refrigerante 2 Litros",
    category: "bebidas",
    description: "Garrafa de 2 Litros gelada para compartilhar com a família. Escolha o sabor!",
    price: 18.00,
    badge: "Família 2L",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    hasFlavors: true,
    flavorTitle: "Escolha o Sabor do Refrigerante 2L",
    flavors: ["Coca-Cola Tradicional", "Coca-Cola Zero", "Guaraná Antarctica", "Fanta Laranja"]
  },
  {
    id: "bebida-h2o",
    name: "H2O",
    category: "bebidas",
    description: "Garrafa de H2OH! levemente gaseificada com suco de limão (500ml).",
    price: 8.00,
    badge: "Refrescante",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },

  // --- SUCOS, CHÁS E ISOTÔNICOS ---
  {
    id: "bebida-matte",
    name: "Matte da Casa",
    category: "bebidas",
    description: "Chá mate tostado geladinho clássico carioca.",
    price: 7.00,
    badge: "Chá Gelado",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-guaravita",
    name: "Guaravita",
    category: "bebidas",
    description: "O clássico copinho de Guaravita carioca bem gelado (Copo 290ml).",
    price: 3.00,
    badge: "Tradicional",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-guaraviton",
    name: "Guaraviton",
    category: "bebidas",
    description: "Bebida energética de guaraná saborosa e refrescante (500ml).",
    price: 8.00,
    badge: "500ml",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-gatorade",
    name: "Gatorade (500ml)",
    category: "bebidas",
    description: "Isotônico Gatorade para reposição de energia e hidratação. Escolha o sabor!",
    price: 10.00,
    badge: "Isotônico",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    hasFlavors: true,
    flavorTitle: "Escolha o Sabor do Gatorade",
    flavors: ["Limão", "Laranja", "Uva", "Frutas Vermelhas"]
  },
  {
    id: "bebida-del-valle",
    name: "Suco Del Valle",
    category: "bebidas",
    description: "Suco Del Valle bem gelado e refrescante. Escolha o seu sabor favorito!",
    price: 10.00,
    badge: "Suco",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false,
    hasFlavors: true,
    flavorTitle: "Escolha o Sabor do Suco",
    flavors: ["Uva", "Pêssego", "Maracujá", "Manga"]
  },

  // --- ÁGUAS ---
  {
    id: "bebida-agua-sem-gas",
    name: "Água Mineral (500ml)",
    category: "bebidas",
    description: "Água mineral natural sem gás (500ml).",
    price: 3.00,
    badge: "Pura",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-agua-com-gas",
    name: "Água Mineral com Gás (500ml)",
    category: "bebidas",
    description: "Água mineral gaseificada refrescante (500ml).",
    price: 5.00,
    badge: "Com Gás",
    image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  },
  {
    id: "bebida-agua-1-5l",
    name: "Água Mineral 1,5 L",
    category: "bebidas",
    description: "Garrafa grande de água mineral 1,5 Litro.",
    price: 8.00,
    badge: "1,5 Litro",
    image: "https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=700&q=80",
    hasSizes: false,
    allowsAddons: false
  }
];

// Adicionais padrão de sopas
const AVAILABLE_ADDONS = [
  { id: "add-torradinhas", name: "Porção de Mini Torradas", price: 4.00, icon: "🍞" }
];

// Informações gerais da loja
const STORE_CONFIG = {
  name: "Sopa do Engenhão",
  tagline: "Sabor que aquece, qualidade que abraça! ❤️",
  phoneDisplay: "(21) 98270-8202",
  whatsappNumber: "5521982708202",
  googleMapsUrl: "https://maps.app.goo.gl/F81dD7dgwYGNriAF8",
  instagramUrl: "https://www.instagram.com/sopadoengenhao/",
  address: "R. José dos Reis, 183 - Engenho de Dentro, Rio de Janeiro - RJ, 20756-115",
  coords: {
    lat: -22.8908,
    lng: -43.2944
  },
  openingHours: "Todos os dias: 11:00 às 00:00",
  scheduleRules: {
    quentinhas: "11:00 às 16:00",
    sopasAndCrepes: "a partir das 17:00 às 00:00",
    bebidasAndAcomp: "11:00 às 00:00"
  },
  estimatedPickupTime: "20 - 30 min",
  estimatedDeliveryTime: "40 min",
  deliveryRules: {
    maxDistanceKm: 5.0,
    tier1MaxKm: 1.0,
    tier1Fee: 6.00,
    tier2MaxKm: 5.0,
    tier2Fee: 10.00
  }
};

// Regras oficiais de horários e turnos
const STORE_SCHEDULE = {
  openHour: 11,
  openMinute: 0,
  closeHour: 24, // 00:00 (meia-noite)
  closeMinute: 0,
  categories: {
    quentinhas: {
      name: "Quentinhas & Pratos",
      startHour: 11,
      startMinute: 0,
      endHour: 16,
      endMinute: 0,
      label: "Disponível das 11h às 16h"
    },
    sopas: {
      name: "Sopas Tradicionais",
      startHour: 17,
      startMinute: 0,
      endHour: 24,
      endMinute: 0,
      label: "Disponível a partir das 17h às 00h"
    },
    especiais: {
      name: "Sopas Especiais",
      startHour: 17,
      startMinute: 0,
      endHour: 24,
      endMinute: 0,
      label: "Disponível a partir das 17h às 00h"
    },
    crepes: {
      name: "Crepes do Engenhão",
      startHour: 17,
      startMinute: 0,
      endHour: 24,
      endMinute: 0,
      label: "Disponível a partir das 17h às 00h"
    },
    acompanhamentos: {
      name: "Acompanhamentos",
      startHour: 11,
      startMinute: 0,
      endHour: 24,
      endMinute: 0,
      label: "Disponível das 11h às 00h"
    },
    bebidas: {
      name: "Bebidas",
      startHour: 11,
      startMinute: 0,
      endHour: 24,
      endMinute: 0,
      label: "Disponível das 11h às 00h"
    }
  }
};
