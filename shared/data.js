/**
 * ============================================================================
 * DADOS CENTRALIZADOS DO SALÃO (EDITE APENAS ESTE ARQUIVO)
 * ============================================================================
 * A versão principal independente (V7), o estúdio de logos e as outras 6
 * versões para apresentação presencial leem este mesmo arquivo.
 *
 * Já preenchidos: marca Márcia Bastos, nome completo Márcia Alessandra Oliveira,
 * WhatsApp 99726-5376 (DDD 35 assumido de Areado, MG), endereço com coordenadas
 * verificadas e valores iniciais de corte masculino (R$ 20) e barba (R$ 5).
 *
 * Ainda ilustrativos: Instagram, horários, serviços/valores femininos e fotos
 * em /assets/images/.
 *
 * Quando aprovar a versão final:
 * 1. Confirme o DDD do WhatsApp e ajuste horários, Instagram e preços abaixo.
 * 2. Substitua as fotos ilustrativas em /assets/images/ por fotos reais.
 * 3. Mude `isDemo: false` para esconder a barra flutuante nas versões 1 a 6.
 * ============================================================================
 */
window.SALON_DATA = {
  isDemo: true,
  demoNotice: "Protótipo em revisão: Instagram, horários, preços femininos e fotos ainda são ilustrativos.",
  timezone: "America/Sao_Paulo",

  brand: {
    ownerFirstName: "Márcia",
    ownerFullName: "Márcia Alessandra Oliveira",
    professionalName: "Márcia Bastos",
    professionalTitle: "Cabeleireira Profissional",
    studioName: "Márcia Bastos",
    shortWordmark: "Márcia",
    tagline: "Cuidado com seu cabelo, pertinho de você.",
    subtitle: "Escova, chapinha, hidratação e finalização em um espaço reservado e acolhedor em Areado.",
    cityState: "Areado, MG",
    // Opcional: preencha o bairro se quiser exibir junto à cidade
    neighborhood: "",
    postalCode: "37140-000",
    streetAddress: "Rua Olímpio Batista dos Santos, 170",
    // Opcional: adicione um ponto de referência real
    addressReference: "Atendimento em espaço reservado na garagem.",
    privacyNote: "Atendimento em espaço residencial em Areado. O endereço exato é confirmado ao agendar no WhatsApp.",
    mapsQuery: "Rua Olímpio Batista dos Santos, 170, Areado, MG, 37140-000, Brasil",
    coordinates: {
      lat: -21.3598577,
      lng: -46.1500314,
    },
  },

  contact: {
    // Formato: 55 + DDD + número (extraído da arte: 99726-5376; confirme o DDD 35)
    whatsappDigits: "5535997265376",
    phoneDisplay: "(35) 99726-5376",
    instagramHandle: "@marciabastos.exemplo",
    instagramUrl: "https://instagram.com/",
    defaultMessage: "Oi, Márcia! Vi seu site e queria ver os horários disponíveis.",
    bookingPolicy: "Atendimento com hora marcada para cuidar de você sem pressa.",
    walkInNote: "Consulte no WhatsApp se houver encaixe no mesmo dia.",
  },

  story: {
    title: "Um espaço reservado, feito com carinho",
    paragraphs: [
      "O espaço nasceu na garagem de casa, com atenção aos detalhes e foco em um atendimento tranquilo, limpo e acolhedor aqui em Areado.",
      "A ideia é deixar você pronta e confiante para o dia a dia ou para o fim de semana, com cuidado individual e sem a correria de salão cheio.",
    ],
    quote: "Você não precisa ir longe para sair com o cabelo leve e bem cuidado.",
  },

  // Serviços principais (foco feminino, valores ilustrativos para ajustar depois)
  services: [
    {
      id: "escova",
      name: "Escova modelada",
      description: "Liso alinhado ou pontas leves com movimento natural e proteção térmica.",
      duration: "45 min",
      price: "R$ 40",
      priceFrom: "a partir de R$ 40",
      category: "Finalização",
      featured: true,
    },
    {
      id: "chapinha",
      name: "Chapinha",
      description: "Alinhamento com brilho e acabamento duradouro no cabelo já limpo e seco.",
      duration: "35 min",
      price: "R$ 30",
      priceFrom: "a partir de R$ 30",
      category: "Finalização",
      featured: true,
    },
    {
      id: "escova-chapinha",
      name: "Escova com chapinha",
      description: "Combinação completa para um liso mais polido e resistente para a semana toda.",
      duration: "1h15",
      price: "R$ 55",
      priceFrom: "a partir de R$ 55",
      category: "Finalização",
      featured: true,
    },
    {
      id: "lavagem-hidratacao",
      name: "Lavagem e hidratação",
      description: "Reposição de água e maciez com máscara escolhida para o estado atual do fio.",
      duration: "40 min",
      price: "R$ 45",
      priceFrom: "a partir de R$ 45",
      category: "Tratamento",
      featured: true,
    },
    {
      id: "hidratacao-escova",
      name: "Hidratação com escova",
      description: "Cuidado completo: limpa, trata e já sai finalizada com toque sedoso.",
      duration: "1h20",
      price: "R$ 75",
      priceFrom: "a partir de R$ 75",
      category: "Tratamento",
      featured: false,
    },
    {
      id: "finalizacao-cachos",
      name: "Finalização de cachos e ondas",
      description: "Fitagem leve e secagem com difusor para definição sem pesar.",
      duration: "50 min",
      price: "R$ 45",
      priceFrom: "a partir de R$ 45",
      category: "Finalização",
      featured: false,
    },
    {
      id: "producao-festa",
      name: "Escova e ondas para eventos",
      description: "Acabamento caprichado para aniversário, casamento, formatura ou sair no sábado.",
      duration: "1h15",
      price: "R$ 70",
      priceFrom: "a partir de R$ 70",
      category: "Ocasiões",
      featured: false,
    },
  ],

  // Serviços em prática (valores iniciais)
  practiceServices: {
    heading: "Corte masculino e barba (em prática)",
    note: "Além dos atendimentos femininos, também estou praticando corte de cabelo masculino e barba, com tempo extra e valores iniciais para esta fase. Os preços podem ser reajustados com o tempo.",
    items: [
      {
        id: "pratica-cabelo",
        name: "Corte de cabelo masculino",
        price: "R$ 20",
        duration: "Consultar",
      },
      {
        id: "pratica-barba",
        name: "Barba",
        price: "R$ 5",
        duration: "Consultar",
      },
    ],
    ctaLabel: "Consultar horários",
    ctaMessage: "Oi, Márcia! Queria consultar horário para corte masculino ou barba (em prática).",
  },

  // dayIndex: 0 = domingo, 1 = segunda ... 6 = sábado (avaliado no fuso de Brasília)
  hours: [
    { day: "Segunda-feira", shortDay: "Seg", dayIndex: 1, open: null, close: null, label: "Fechado" },
    { day: "Terça-feira", shortDay: "Ter", dayIndex: 2, open: "09:00", close: "18:30", label: "09:00 às 18:30" },
    { day: "Quarta-feira", shortDay: "Qua", dayIndex: 3, open: "09:00", close: "18:30", label: "09:00 às 18:30" },
    { day: "Quinta-feira", shortDay: "Qui", dayIndex: 4, open: "09:00", close: "19:30", label: "09:00 às 19:30" },
    { day: "Sexta-feira", shortDay: "Sex", dayIndex: 5, open: "09:00", close: "20:00", label: "09:00 às 20:00" },
    { day: "Sábado", shortDay: "Sáb", dayIndex: 6, open: "08:30", close: "17:00", label: "08:30 às 17:00" },
    { day: "Domingo", shortDay: "Dom", dayIndex: 0, open: null, close: null, label: "Fechado" },
  ],

  payments: ["Pix", "Dinheiro", "Cartão de débito", "Cartão de crédito"],

  faq: [
    {
      question: "Preciso agendar antes ou posso passar direto?",
      answer: "De preferência agende pelo WhatsApp para garantir o seu horário sem espera. Se precisar de algo no mesmo dia, mande uma mensagem que eu aviso se houver encaixe.",
    },
    {
      question: "O valor da escova e da chapinha muda conforme o tamanho do cabelo?",
      answer: "Os valores iniciais valem para cabelos curtos e médios. Para fios muito longos ou com bastante volume, eu confirmo o valor certinho antes de começar.",
    },
    {
      question: "Você já faz lavagem no local?",
      answer: "Sim, o espaço tem lavatório próprio. Se quiser vir apenas para chapinha, pode trazer o cabelo já lavado e totalmente seco.",
    },
    {
      question: "Você atende apenas mulheres?",
      answer: "O foco principal hoje são cuidados femininos como escova, chapinha e hidratação. Também estou praticando corte masculino (R$ 20) e barba (R$ 5) com horário combinado.",
    },
  ],

  priceFootnote: "Valores ilustrativos para cabelo curto a médio. Fios longos ou muito volumosos são confirmados no WhatsApp.",

  // Versão principal independente (link separado para enviar direto à cliente)
  featuredVersion: {
    id: "v7-esmeralda-e-ouro",
    title: "Esmeralda e Ouro",
    style: "Site principal inspirado na identidade atual dela",
    summary: "Verde-esmeralda profundo, dourado champanhe e a logo oficial redesenhada em vetor a partir da foto da conta dela. Fica totalmente isolada das outras 6 versões.",
    tests: "Logo oficial em SVG, seletor completo de serviços para WhatsApp, status ao vivo e mapa interativo.",
    path: "./v7-esmeralda-e-ouro/index.html",
    previewImage: "./assets/images/v7_hero.jpg",
    swatches: ["#05190F", "#E3BE75", "#F7F2E7"],
    paletteLabel: "Esmeralda, ouro e marfim",
  },

  // Outras 6 versões alternativas para apresentação presencial (a barra flutuante circula apenas entre estas 6)
  versions: [
    {
      id: "v1-luz-da-manha",
      title: "Luz da Manhã",
      style: "Editorial quente e intimista",
      summary: "Visual de revista leve com tons de linho, café e caramelo. Destaca a história dela e traz lista de serviços elegante.",
      tests: "História curta, preços iniciais (com corte R$ 20 e barba R$ 5) e privacidade (sem número na página).",
      path: "./v1-luz-da-manha/index.html",
      previewImage: "./assets/images/v1_hero.jpg",
      swatches: ["#F6F1E9", "#2C1E16", "#A46B39"],
      paletteLabel: "Linho, café e caramelo",
    },
    {
      id: "v2-sol-de-sabado",
      title: "Sol de Sábado",
      style: "Pop brasileiro, solar e alegre",
      summary: "Amarelo-manteiga, coral-goiaba e azul vivo. Ritmo descontraído com galeria de resultados em estilo álbum.",
      tests: "Galeria em destaque, status ao vivo de aberto/fechado, Instagram e botão direto para o Google Maps.",
      path: "./v2-sol-de-sabado/index.html",
      previewImage: "./assets/images/v2_result_2.jpg",
      swatches: ["#FFF4C2", "#D94330", "#1E3F8A"],
      paletteLabel: "Manteiga, goiaba e azul",
    },
    {
      id: "v3-folha-e-brilho",
      title: "Folha e Brilho",
      style: "Botânico e spa em casa",
      summary: "Branco mineral, verde-eucalipto e argila suave. Sensação de pausa tranquila e autocuidado.",
      tests: "Seletor de serviços (inclui corte R$ 20 e barba R$ 5) que monta o WhatsApp, FAQ e link do Maps.",
      path: "./v3-folha-e-brilho/index.html",
      previewImage: "./assets/images/v3_hero.jpg",
      swatches: ["#EEF2EC", "#1F3B2D", "#B87255"],
      paletteLabel: "Sálvia, floresta e argila",
    },
    {
      id: "v4-vinho-e-seda",
      title: "Vinho e Seda",
      style: "Noturno acolhedor e marcante",
      summary: "Fundo bordô profundo com champanhe e marfim. Fotografia de alto contraste valorizando o brilho do cabelo.",
      tests: "Preços sob consulta no WhatsApp, destaque para eventos e modo privacidade (sem número na página).",
      path: "./v4-vinho-e-seda/index.html",
      previewImage: "./assets/images/v4_hero.jpg",
      swatches: ["#1C0D11", "#D8B37C", "#F6EFE6"],
      paletteLabel: "Bordô, champanhe e marfim",
    },
    {
      id: "v5-caderno-de-bairro",
      title: "Caderno de Bairro",
      style: "Retrô afetivo e artesanal",
      summary: "Papel creme, telha e verde-musgo inspirados em papelaria e ficha de salão brasileira. Direto e muito legível.",
      tests: "Endereço completo com mapa interativo, atalhos Google Maps e Waze e bloco corte R$ 20 / barba R$ 5.",
      path: "./v5-caderno-de-bairro/index.html",
      previewImage: "./assets/images/v5_tools.jpg",
      swatches: ["#F4ECE0", "#B5462A", "#264635"],
      paletteLabel: "Papel, telha e musgo",
    },
    {
      id: "v6-fio-e-forma",
      title: "Fio e Forma",
      style: "Gráfico, ousado e minimalista",
      summary: "Branco giz, preto tinta e um único destaque vermelho-cereja. Tipografia de cartaz nítida, sem fotos obrigatórias.",
      tests: "Formato enxuto com abas e mapa interativo carregado dentro da aba Local e contato.",
      path: "./v6-fio-e-forma/index.html",
      previewImage: null,
      swatches: ["#FAFAFA", "#111111", "#C81D32"],
      paletteLabel: "Giz, tinta e cereja",
    },
  ],
};
