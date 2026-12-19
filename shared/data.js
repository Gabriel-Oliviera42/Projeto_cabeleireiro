/**
 * ============================================================================
 * DADOS CENTRALIZADOS DO SALÃO (EDITE APENAS ESTE ARQUIVO)
 * ============================================================================
 * Todas as 6 versões visuais e a vitrine principal leem este mesmo arquivo.
 * Hoje ele contém dados FICTÍCIOS e REALISTAS para apresentação.
 *
 * Quando a profissional aprovar uma versão:
 * 1. Troque nome, telefone (apenas dígitos com 55 + DDD), horários, endereço
 *    e serviços abaixo.
 * 2. Substitua as fotos ilustrativas em /assets/images/ por fotos reais dela.
 * 3. Mude `isDemo: false` para esconder a barra discreta de demonstração.
 * ============================================================================
 */
window.SALON_DATA = {
  isDemo: true,
  demoNotice: "Modelo ilustrativo com nomes, preços e fotos de demonstração.",

  brand: {
    ownerFirstName: "Camila",
    ownerFullName: "Camila Rocha",
    studioName: "Espaço Camila",
    shortWordmark: "Camila",
    tagline: "Cuidado com seu cabelo, pertinho de você.",
    subtitle: "Escova, chapinha, hidratação e finalização em um espaço reservado e acolhedor no bairro.",
    cityState: "Campinas, SP",
    neighborhood: "Jardim Primavera",
    // Usado nas versões que mostram endereço completo (V5) e nos links de mapa
    streetAddress: "Rua das Acácias, 214",
    addressReference: "Portão bege ao lado da padaria da esquina (espaço na garagem).",
    privacyNote: "Atendimento em espaço residencial. O número exato é enviado ao confirmar o horário no WhatsApp.",
    mapsQuery: "Jardim Primavera, Campinas, SP",
  },

  contact: {
    // Formato: 55 + DDD + número (somente dígitos)
    whatsappDigits: "5519900000000",
    phoneDisplay: "(19) 90000-0000",
    instagramHandle: "@espacocamila.exemplo",
    instagramUrl: "https://instagram.com/",
    defaultMessage: "Oi, Camila! Vi seu site e queria ver os horários disponíveis.",
    bookingPolicy: "Atendimento com hora marcada para cuidar de você sem pressa.",
    walkInNote: "Consulte no WhatsApp se houver encaixe no mesmo dia.",
  },

  story: {
    title: "Um espaço pequeno, feito com carinho",
    paragraphs: [
      "Comecei atendendo amigas e vizinhas com um secador, uma chapinha boa e muita atenção aos detalhes. Hoje o cantinho ganhou espelho, lavatório e horário próprio aqui na garagem de casa.",
      "O foco é deixar você pronta e confiante para o dia a dia ou para o fim de semana, em um ambiente tranquilo, limpo e sem a correria de salão cheio.",
    ],
    quote: "Você não precisa atravessar a cidade para sair com o cabelo leve e bem cuidado.",
  },

  // Serviços principais (foco feminino, o que ela já domina)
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

  // Bloco transparente para serviços que ela está praticando
  practiceServices: {
    heading: "Novos serviços em prática",
    note: "Estou estudando e aperfeiçoando corte feminino, corte masculino simples e barba. Quando abro vaga para prática, atendo com tempo extra e valor especial.",
    items: [
      {
        id: "pratica-pontas",
        name: "Aparar pontas (em prática)",
        price: "Valor simbólico",
        duration: "Consultar",
      },
      {
        id: "pratica-masculino",
        name: "Corte simples ou barba (em prática)",
        price: "Valor simbólico",
        duration: "Consultar",
      },
    ],
    ctaLabel: "Consultar vagas de prática",
    ctaMessage: "Oi, Camila! Queria saber se você tem vaga para os novos serviços em prática.",
  },

  // dayIndex: 0 = domingo, 1 = segunda ... 6 = sábado (usado para o status "Aberto agora")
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
      answer: "Meu foco principal hoje são cuidados femininos como escova, chapinha e hidratação. Também estou praticando cortes simples e barba sob consulta de horário.",
    },
  ],

  priceFootnote: "Valores ilustrativos para cabelo curto a médio. Fios longos ou muito volumosos são confirmados no WhatsApp.",

  // Descrição das 6 versões exibidas na vitrine principal (index.html)
  versions: [
    {
      id: "v1-luz-da-manha",
      title: "Luz da Manhã",
      style: "Editorial quente e intimista",
      summary: "Visual de revista leve com tons de linho, café e caramelo. Destaca a história dela e traz lista de serviços elegante.",
      tests: "História curta, preços iniciais visíveis e privacidade (mostra só o bairro).",
      path: "./v1-luz-da-manha/index.html",
      previewImage: "./assets/images/v1_hero.jpg",
      swatches: ["#F6F1E9", "#2C1E16", "#A46B39"],
      paletteLabel: "Linho, café e caramelo",
      bestFor: "Quem quer passar calma, cuidado pessoal e proximidade.",
    },
    {
      id: "v2-sol-de-sabado",
      title: "Sol de Sábado",
      style: "Pop brasileiro, solar e alegre",
      summary: "Amarelo-manteiga, coral-goiaba e azul vivo. Ritmo descontraído com galeria de resultados em estilo álbum.",
      tests: "Galeria em destaque, aviso automático de aberto ou fechado e foco no Instagram.",
      path: "./v2-sol-de-sabado/index.html",
      previewImage: "./assets/images/v2_result_2.jpg",
      swatches: ["#FFF4C2", "#D94330", "#1E3F8A"],
      paletteLabel: "Manteiga, goiaba e azul",
      bestFor: "Quem quer cara jovem, animada e alinhada com Instagram.",
    },
    {
      id: "v3-folha-e-brilho",
      title: "Folha e Brilho",
      style: "Botânico e spa em casa",
      summary: "Branco mineral, verde-eucalipto e argila suave. Sensação de pausa tranquila e autocuidado no bairro.",
      tests: "Seletor de serviços que monta a mensagem do WhatsApp e perguntas frequentes.",
      path: "./v3-folha-e-brilho/index.html",
      previewImage: "./assets/images/v3_hero.jpg",
      swatches: ["#EEF2EC", "#1F3B2D", "#B87255"],
      paletteLabel: "Sálvia, floresta e argila",
      bestFor: "Quem quer destacar hidratação, leveza e atendimento sem pressa.",
    },
    {
      id: "v4-vinho-e-seda",
      title: "Vinho e Seda",
      style: "Noturno acolhedor e marcante",
      summary: "Fundo bordô profundo com champanhe e marfim. Fotografia de alto contraste valorizando o brilho do cabelo.",
      tests: "Preços ocultos (consultar no WhatsApp) e destaque para produção de eventos.",
      path: "./v4-vinho-e-seda/index.html",
      previewImage: "./assets/images/v4_hero.jpg",
      swatches: ["#1C0D11", "#D8B37C", "#F6EFE6"],
      paletteLabel: "Bordô, champanhe e marfim",
      bestFor: "Quem prefere um visual sofisticado e combina valores no chat.",
    },
    {
      id: "v5-caderno-de-bairro",
      title: "Caderno de Bairro",
      style: "Retrô afetivo e artesanal",
      summary: "Papel creme, telha e verde-musgo inspirados em papelaria e ficha de salão brasileira. Direto e muito legível.",
      tests: "Endereço completo com Maps e Waze, além de destaque para serviços em prática.",
      path: "./v5-caderno-de-bairro/index.html",
      previewImage: "./assets/images/v5_tools.jpg",
      swatches: ["#F4ECE0", "#B5462A", "#264635"],
      paletteLabel: "Papel, telha e musgo",
      bestFor: "Quem quer autenticidade, cara de salão de rua querido e fácil de achar.",
    },
    {
      id: "v6-fio-e-forma",
      title: "Fio e Forma",
      style: "Gráfico, ousado e minimalista",
      summary: "Branco giz, preto tinta e um único destaque vermelho-cereja. Tipografia de cartaz contemporâneo, sem fotos obrigatórias.",
      tests: "Formato ultra-enxuto (estilo link na bio) com abas e sem galeria.",
      path: "./v6-fio-e-forma/index.html",
      previewImage: null,
      swatches: ["#FAFAFA", "#111111", "#C81D32"],
      paletteLabel: "Giz, tinta e cereja",
      bestFor: "Quem ainda tem poucas fotos e quer algo moderno, rápido e diferente.",
    },
  ],
};
