/* CEDEP Lubrificantes — shared prototype data (real catalogue content). */
window.CEDEP_DATA = (() => {
  const WHATSAPP = '5573991999147';
  const WHATSAPP_LABEL = '(73) 99199-9147';
  const GREETING = 'Olá, equipe CEDEP! Tudo bem?';
  const CLOSING = 'Se possível, poderiam me informar a disponibilidade e os valores de cada item?\n\nFico no aguardo. Obrigado!';

  const categories = [
    { id: 'oleos-para-motos', number: '01', name: 'Óleos para Motos', shortName: 'Óleos Motos', icon: 'bike', desc: 'Lubrificantes 4T e 2T minerais, semissintéticos e sintéticos para motocicletas.', specs: ['10W-30', '10W-40', '10W-50', '20W-50', '4T / 2T'] },
    { id: 'oleos-para-carros', number: '02', name: 'Óleos para Carros', shortName: 'Óleos Carros', icon: 'car', desc: 'Lubrificantes de motor sintéticos, semissintéticos e minerais para veículos leves.', specs: ['0W-20', '5W-30', '5W-40', '10W-40', '15W-40', '20W-50'] },
    { id: 'kits-de-revisao', number: '03', name: 'Kits de Revisão', shortName: 'Kits Revisão', icon: 'package-check', desc: 'Kits de revisão com óleo e filtros para diferentes viaturas.', specs: ['Óleo + Filtros', 'Sob consulta'] },
    { id: 'oleos-pesados-e-engrenagens', number: '04', name: 'Óleos para Pesados e Engrenagens', shortName: 'Pesados & Engrenagens', icon: 'truck', desc: 'Lubrificantes diesel pesado, caixas de câmbio, diferenciais e engrenagens industriais.', specs: ['15W-40', '85W-140', '75W-90', 'SAE 40', 'SAE 90 / 140', 'Balde 20L'] },
    { id: 'hidraulicos-e-transmissao', number: '05', name: 'Hidráulicos e Transmissão', shortName: 'Hidráulicos & ATF', icon: 'cog', desc: 'Fluidos ATF para transmissão automática, direção hidráulica e sistemas hidráulicos.', specs: ['ATF', 'ISO VG 68', 'Direção Hidráulica'] },
    { id: 'massas-consistentes-e-graxas', number: '06', name: 'Massas Consistentes e Graxas', shortName: 'Graxas & Massas', icon: 'cylinder', desc: 'Graxas de lítio, chassis, rolamentos, vaselina sólida industrial e pastas de montagem.', specs: ['MP 2 / MP 3', 'Base Lítio', 'Potes e Baldes'] },
    { id: 'sprays-tecnicos-e-manutencao', number: '07', name: 'Sprays Técnicos e Manutenção', shortName: 'Sprays Técnicos', icon: 'sparkles', desc: 'Desengripantes, limpa contatos, descarbonizantes, limpa freios e silicones spray.', specs: ['Desengripante', 'Limpa Contatos', 'Limpa TBI / Freios', 'Silicone Spray'] },
    { id: 'aditivos-motor-e-combustivel', number: '08', name: 'Aditivos para Motor e Combustível', shortName: 'Aditivos Motor', icon: 'flame', desc: 'Condicionadores de metais, tratamentos para óleo, diesel/DPF, flex e descarbonizantes.', specs: ['Condicionador de Metais', 'Diesel / DPF', 'Flex', 'Antifricção'] },
    { id: 'sistema-de-arrefecimento', number: '09', name: 'Sistema de Arrefecimento', shortName: 'Arrefecimento', icon: 'thermometer-snowflake', desc: 'Aditivos concentrados e prontos para uso, orgânicos, anticorrosivos, selantes e água desmineralizada.', specs: ['Concentrado', 'Pronto para Uso', 'Orgânico'] },
    { id: 'estetica-automotiva-e-limpeza', number: '10', name: 'Estética Automotiva e Limpeza', shortName: 'Estética & Limpeza', icon: 'droplets', desc: 'Ceras, polidores, lava autos, revitalizadores de plástico, pneu pretinho, APC e detailing.', specs: ['Detailing 3M', 'Ceras e Polidores', 'Lava Auto'] },
    { id: 'ambientadores-e-perfumes', number: '11', name: 'Ambientadores e Perfumes', shortName: 'Ambientadores', icon: 'wind', desc: 'Climatizadores, géis odorizantes, difusores de ventilação, sprays e frascos pendentes.', specs: ['Géis Odorizantes', 'Sprays', 'Difusores'] },
    { id: 'colas-e-selantes', number: '12', name: 'Colas e Selantes', shortName: 'Colas & Selantes', icon: 'layers', desc: 'Silicones de alta temperatura, adesivos para juntas, travas, espuma PU e fitas técnicas 3M.', specs: ['Silicone Alta Temp.', 'Cola Juntas', 'Fitas 3M'] },
    { id: 'pecas-de-substituicao', number: '13', name: 'Peças de Substituição', shortName: 'Filtros & Peças', icon: 'filter', desc: 'Filtros de óleo, ar, combustível e cabine, palhetas limpa-parabrisas e discos de tacógrafo.', specs: ['Filtros Automotivos', 'Palhetas', 'Discos Tacógrafo'] },
    { id: 'ferramentas-e-equipamentos', number: '14', name: 'Ferramentas e Equipamentos', shortName: 'Ferramentas & Oficina', icon: 'wrench', desc: 'Bombas manuais de óleo, aparelhos de sangria, máquina de solda, consumíveis e EPIs.', specs: ['Equipamento Oficinal', 'Solda Inverter', 'EPI 3M'] },
    { id: 'quimicos-base-e-tintas', number: '15', name: 'Químicos Base e Tintas', shortName: 'Químicos & Tintas', icon: 'paint-bucket', desc: 'Arla 32, fluido de freio DOT 4, protetivos anticorrosivos, soluções químicas e tintas spray.', specs: ['Arla 32', 'DOT 4', 'Tinta Spray / Verniz'] },
  ];

  const products = [
    {
      id: 'ypf-elaion-moto-4t', code: 'MOTO-001', name: 'Elaion Moto 4T', brand: 'YPF',
      categoryId: 'oleos-para-motos', categoryName: 'Óleos para Motos', type: 'Óleo para motor de moto 4T',
      description: 'Lubrificante 4 tempos da linha YPF Elaion Moto, disponível em três viscosidades SAE.',
      specs: ['4 Tempos (4T)', '10W-30', '10W-50', '20W-50'], viscosities: ['10W-30', '10W-50', '20W-50'],
      packaging: 'Embalagem 1L (consultar opções)', application: 'Motocicletas 4 tempos',
      image: '/images/products/ypf-elaion-moto-4t.png', featured: true, mostSearched: true,
    },
    {
      id: 'mobil-super-moto', code: 'MOTO-002', name: 'Super Moto', brand: 'Mobil',
      categoryId: 'oleos-para-motos', categoryName: 'Óleos para Motos', type: 'Óleo para motor de moto 4T',
      description: 'Proteção conjunta de motor, transmissão e embreagem em motocicletas 4 tempos.',
      specs: ['4 Tempos (4T)', '10W-30 MX', '20W-50 4T'], viscosities: ['10W-30', '20W-50'],
      packaging: 'Embalagem 1L', application: 'Motocicletas 4 tempos',
      image: '/images/products/mobil-super-moto.png', featured: true, mostSearched: true,
    },
    {
      id: 'shell-helix-hx8', code: 'CAR-004', name: 'Helix HX8', brand: 'Shell',
      categoryId: 'oleos-para-carros', categoryName: 'Óleos para Carros', type: 'Óleo de motor sintético',
      description: 'Lubrificante Shell Helix HX8 na viscosidade SAE 5W-30 para motores automotivos modernos.',
      specs: ['Helix HX8', '5W-30', 'Sintético'], viscosities: ['5W-30'],
      packaging: 'Embalagem 1L', application: 'Carros de passeio',
      image: '/images/products/shell-helix-hx8.png', featured: true, mostSearched: true,
    },
    {
      id: 'castrol-magnatec-gtx-edge', code: 'CAR-005', name: 'Magnatec / GTX / Edge', brand: 'Castrol',
      categoryId: 'oleos-para-carros', categoryName: 'Óleos para Carros', type: 'Óleo de motor',
      description: 'Família de lubrificantes Castrol para carros de passeio nas linhas Magnatec, GTX e Edge.',
      specs: ['Magnatec', 'GTX', 'Edge', '5W-40', '10W-40 A3/B4', '20W-50'], viscosities: ['5W-40', '10W-40', '20W-50'],
      packaging: 'Embalagem 1L', application: 'Carros de passeio',
      image: '/images/products/castrol-magnatec-gtx-edge.png', featured: true, mostSearched: true,
    },
    {
      id: 'havoline-prods-semissintetico-superior', code: 'CAR-007', name: 'ProDS / Semissintético / Superior SL', brand: 'Havoline',
      categoryId: 'oleos-para-carros', categoryName: 'Óleos para Carros', type: 'Óleo de motor',
      description: 'Linha Havoline para motores leves incluindo ProDS, Semissintético e Superior SL.',
      specs: ['ProDS', 'Semissintético', 'Superior SL', '0W-20', '5W-30', '15W-40', '20W-50'], viscosities: ['0W-20', '5W-30', '15W-40', '20W-50'],
      packaging: 'Embalagem 1L', application: 'Carros de passeio',
      image: '/images/products/havoline-prods-semissintetico-superior.png', featured: true, mostSearched: true,
    },
    {
      id: 'lubrax-valora-extremo-supera-tecno', code: 'CAR-008', name: 'Valora / Extremo / Supera / Tecno / Indicc', brand: 'Lubrax',
      categoryId: 'oleos-para-carros', categoryName: 'Óleos para Carros', type: 'Óleo de motor',
      description: 'Linha Lubrax para carros de passeio, com opções de 0W-20 a 20W-50.',
      specs: ['Valora', 'Extremo', 'Supera', '0W-20', '5W-30', '5W-40', '15W-40', '20W-50'], viscosities: ['0W-20', '5W-30', '5W-40', '15W-40', '20W-50'],
      packaging: 'Embalagem 1L', application: 'Carros de passeio',
      image: '/images/products/lubrax-valora-extremo-supera-tecno.png', featured: true, mostSearched: true,
    },
    {
      id: 'shell-rimula-r4x-spirax-s2a', code: 'PES-001', name: 'Rimula R4 X / Spirax S2 A', brand: 'Shell',
      categoryId: 'oleos-pesados-e-engrenagens', categoryName: 'Pesados & Engrenagens', type: 'Óleo diesel pesado e transmissão',
      description: 'Rimula R4 X para motor diesel 15W-40 e Spirax S2 A para engrenagens e diferenciais 85W-140.',
      specs: ['Rimula R4 X', 'Spirax S2 A', '15W-40', '85W-140'], viscosities: ['15W-40', '85W-140'],
      packaging: 'Baldes de 20L e embalagens menores (sob consulta)', application: 'Caminhões, ônibus, máquinas agrícolas e engrenagens',
      image: '/images/products/shell-rimula-r4x-spirax-s2a.png', featured: true, mostSearched: false,
    },
    {
      id: 'mobil-delvac-modern-power', code: 'PES-002', name: 'Delvac Modern / Delvac Power', brand: 'Mobil',
      categoryId: 'oleos-pesados-e-engrenagens', categoryName: 'Pesados & Engrenagens', type: 'Óleo para motor diesel pesado',
      description: 'Mobil Delvac Modern e Delvac Power na viscosidade SAE 15W-40 para serviço pesado.',
      specs: ['Delvac Modern', 'Delvac Power', '15W-40', 'Diesel Pesado'], viscosities: ['15W-40'],
      packaging: 'Balde 20L / galão / 1L (sob consulta)', application: 'Caminhões, frotas e equipamentos pesados',
      image: '/images/products/mobil-delvac-modern-power.png', featured: true, mostSearched: true,
    },
    {
      id: 'wd-40-produto-multiusos', code: 'SPR-001', name: 'Produto Multiusos', brand: 'WD-40',
      categoryId: 'sprays-tecnicos-e-manutencao', categoryName: 'Sprays Técnicos', type: 'Spray lubrificante e desengripante',
      description: 'Spray multiusos original WD-40 para lubrificação, proteção anticorrosiva e desengripamento.',
      specs: ['Spray 300ml', 'Multiusos', 'Desengripante e protetivo'], viscosities: [],
      packaging: 'Spray 300ml', application: 'Manutenção automotiva, oficinas e uso geral',
      image: '/images/products/wd-40-produto-multiusos.png', featured: true, mostSearched: true,
    },
    {
      id: 'bardahl-b12-plus', code: 'ADT-003', name: 'B12 Plus', brand: 'Bardahl',
      categoryId: 'aditivos-motor-e-combustivel', categoryName: 'Aditivos Motor', type: 'Aditivo de tratamento para óleo',
      description: 'Aditivo Bardahl B12 Plus para tratamento do óleo de motor, com película protetora antidesgaste.',
      specs: ['B12 Plus', 'Tratamento para óleo de motor'], viscosities: [],
      packaging: 'Frasco / lata 500ml', application: 'Motores leves e utilitários',
      image: '/images/products/var-bardahl-b12-plus-padrao.png', featured: true, mostSearched: true,
    },
    {
      id: 'bosch-aerofit-palhetas', code: 'PEC-002', name: 'Aerofit', brand: 'Bosch',
      categoryId: 'pecas-de-substituicao', categoryName: 'Filtros & Peças', type: 'Palhetas limpa-parabrisas',
      description: 'Palhetas Bosch Aerofit com lâmina flexível para varredura silenciosa e uniforme.',
      specs: ['Bosch Aerofit', 'Palhetas', 'Diversas polegadas / encaixes'], viscosities: [],
      packaging: 'Unidade / par', application: 'Parabrisas de veículos leves e utilitários',
      image: '/images/products/bosch-aerofit-palhetas.png', featured: true, mostSearched: false,
    },
    {
      id: '3m-auto-brilho-cera-polir-detailing', code: 'EST-001', name: 'Auto Brilho / Cera Brilho / Massa Polir / Car Wash', brand: '3M',
      categoryId: 'estetica-automotiva-e-limpeza', categoryName: 'Estética & Limpeza', type: 'Linha de detailing e polimento',
      description: 'Linha profissional 3M: Auto Brilho, Cera Brilho, Massa de Polir, Car Wash e Revitalizador.',
      specs: ['Auto Brilho', 'Cera Brilho', 'Massa de Polir', 'Car Wash', 'Revitalizador'], viscosities: [],
      packaging: 'Frascos e potes profissionais', application: 'Polimento, espelhamento e estética automotiva',
      image: '/images/products/3m-auto-brilho-cera-polir-detailing.png', featured: true, mostSearched: true,
    },
    {
      id: 'paraflu-aditivo-concentrado', code: 'ARR-003', name: 'Aditivo Concentrado', brand: 'Paraflu',
      categoryId: 'sistema-de-arrefecimento', categoryName: 'Arrefecimento', type: 'Fluido para radiador',
      description: 'Aditivo Paraflu para radiador, nas versões pronto para usar e concentrado.',
      specs: ['Pronto para Usar', 'Concentrado', 'Linha Paraflu'], viscosities: [],
      packaging: 'Frasco 1L', application: 'Sistema de arrefecimento automotivo',
      image: '/images/products/paraflu-aditivo-concentrado.png', featured: true, mostSearched: true,
    },
    {
      id: 'lubrax-atf-ta', code: 'HID-003', name: 'ATF TA', brand: 'Lubrax',
      categoryId: 'hidraulicos-e-transmissao', categoryName: 'Hidráulicos & ATF', type: 'Fluido de transmissão automática',
      description: 'Fluido Lubrax ATF TA para transmissões automáticas e sistemas de direção hidráulica.',
      specs: ['ATF TA', 'Transmissão Automática', 'Direção Hidráulica'], viscosities: ['ATF'],
      packaging: 'Embalagem 1L', application: 'Transmissão automática e direção hidráulica',
      image: '/images/products/lubrax-atf-ta.png', featured: false, mostSearched: true,
    },
    {
      id: 'glade-auto-sport-sensations', code: 'AMB-003', name: 'Auto Sport / Sensations', brand: 'Glade',
      categoryId: 'ambientadores-e-perfumes', categoryName: 'Ambientadores', type: 'Ambientador automotivo',
      description: 'Linha Glade para veículos: difusores de ventilação Auto Sport, Sensations, refis e aerossol.',
      specs: ['Auto Sport', 'Sensations', 'Difusor de ventilação', 'Spray'], viscosities: [],
      packaging: 'Difusores, latas e aerossóis', application: 'Ambientador de ventilação automotiva',
      image: '/images/products/glade-auto-sport-sensations.png', featured: false, mostSearched: false,
    },
    {
      id: '3m-adesivo-juntas-fitas-dupla-face', code: 'COL-003', name: 'Adesivo Juntas Diesel / Fitas Dupla Face', brand: '3M',
      categoryId: 'colas-e-selantes', categoryName: 'Colas & Selantes', type: 'Adesivos para juntas e fitas técnicas',
      description: 'Adesivo para juntas de motores diesel, fitas dupla face automotivas e fita isolante Imperial.',
      specs: ['Adesivo Juntas Diesel', 'Fitas Dupla Face', 'Fita Isolante Imperial'], viscosities: [],
      packaging: 'Bisnagas e rolos', application: 'Motores diesel, fixação de frisos e elétrica automotiva',
      image: '/images/products/3m-adesivo-juntas-fitas-dupla-face.png', featured: false, mostSearched: false,
    },
    {
      id: 'grand-prix-lava-auto-ceras', code: 'EST-005', name: 'Lava Auto / Cera Tradicional / Cera Rápida', brand: 'Grand Prix',
      categoryId: 'estetica-automotiva-e-limpeza', categoryName: 'Estética & Limpeza', type: 'Ceras e shampoos automotivos',
      description: 'Linha Grand Prix para lavagem, brilho e proteção da pintura.',
      specs: ['Lava Auto', 'Cera Tradicional', 'Cera Rápida', 'Impermeabilizadora'], viscosities: [],
      packaging: 'Latas e frascos', application: 'Lavagem, enceramento e proteção de pintura',
      image: '/images/products/grand-prix-lava-auto-ceras.png', featured: false, mostSearched: false,
    },
    {
      id: 'mann-racor-wega-filtros-automotivos', code: 'PEC-003', name: 'Filtros Automotivos', brand: 'Mann-Filter / Racor / Wega',
      categoryId: 'pecas-de-substituicao', categoryName: 'Filtros & Peças', type: 'Filtros e separadores',
      description: 'Filtros de óleo, ar, combustível e cabine, além de separadores Racor, em diversas aplicações.',
      specs: ['Mann-Filter', 'Racor', 'Wega', 'Óleo, Ar, Combustível, Cabine'], viscosities: [],
      packaging: 'Caixa individual', application: 'Linha leve, utilitários e linha pesada diesel',
      image: '/images/products/mann-racor-wega-filtros-automotivos.png', featured: false, mostSearched: false,
    },
    {
      id: 'ypf-grasa-63', code: 'GRX-005', name: 'Grasa 63', brand: 'YPF',
      categoryId: 'massas-consistentes-e-graxas', categoryName: 'Graxas & Massas', type: 'Graxa consistente em balde',
      description: 'Graxa consistente YPF Grasa 63 para aplicações automotivas, agrícolas e industriais.',
      specs: ['Grasa 63', 'Embalagem em balde'], viscosities: [],
      packaging: 'Balde', application: 'Lubrificação pesada e industrial',
      image: '/images/products/ypf-grasa-63.png', featured: false, mostSearched: false,
    },
  ];

  // Variations are the real SAE options in the catalogue; no invented packaging.
  products.forEach((p) => { p.variations = (p.viscosities || []).slice(); });

  const brands = [
    { name: 'Mobil', logo: '/images/brands/mobil.png' },
    { name: 'Shell', logo: '/images/brands/shell.png' },
    { name: 'Castrol', logo: '/images/brands/castrol.png' },
    { name: 'Lubrax', logo: '/images/brands/lubrax.png' },
    { name: 'Havoline', logo: '/images/brands/havoline.png' },
    { name: 'YPF', logo: '/images/brands/ypf.png' },
    { name: 'Texaco', logo: '/images/brands/texaco.png' },
    { name: '3M', logo: '/images/brands/3m.png' },
    { name: 'Bardahl', logo: '/images/brands/bardahl.png' },
    { name: 'WD-40', logo: '/images/brands/wd-40.png' },
  ];

  const testimonials = [
    { quote: 'Montei o carrinho com óleo 5W-30 e filtros, enviei pelo WhatsApp e em poucos minutos recebi valores e disponibilidade.', name: 'Carlos Henrique', role: 'Cliente particular', tags: ['Óleos para Carros', 'Filtros'] },
    { quote: 'Compramos lubrificantes em balde de 20L e graxas para a oficina. O atendimento sempre indica a especificação certa para cada motor.', name: 'Marcos Oliveira', role: 'Proprietário de oficina', tags: ['Oficina', 'Graxas'] },
    { quote: 'Encontrei o óleo 4T certinho para minha moto e ainda levei spray de corrente. O catálogo é fácil de navegar pelo celular.', name: 'Juliana Santos', role: 'Motociclista', tags: ['Óleos para Motos', 'Sprays'] },
    { quote: 'Abastecemos a frota de caminhões com óleo 15W-40 diesel e aditivo de radiador. Atendimento organizado do início ao fim.', name: 'Roberto Almeida', role: 'Gestor de frota', tags: ['Pesados', 'Arrefecimento'] },
  ];

  const vehicles = [
    { id: 'moto', label: 'Moto', icon: 'bike', categories: ['oleos-para-motos'] },
    { id: 'carro', label: 'Carro', icon: 'car', categories: ['oleos-para-carros', 'kits-de-revisao'] },
    { id: 'pesado', label: 'Caminhão / Ônibus', icon: 'truck', categories: ['oleos-pesados-e-engrenagens'] },
    { id: 'oficina', label: 'Oficina / Máquina', icon: 'wrench', categories: ['ferramentas-e-equipamentos', 'quimicos-base-e-tintas', 'colas-e-selantes'] },
  ];

  const uses = [
    { id: 'troca', label: 'Troca de óleo', hint: 'Motor, câmbio ou direção' },
    { id: 'revisao', label: 'Revisão completa', hint: 'Óleo, filtros e fluidos' },
    { id: 'manutencao', label: 'Manutenção de rotina', hint: 'Sprays, graxas e limpeza' },
    { id: 'nao-sei', label: 'Não sei / me ajude', hint: 'Fale com um especialista' },
  ];

  const viscosityOptions = ['0W-20', '5W-30', '5W-40', '10W-30', '10W-40', '15W-40', '20W-50', '85W-140', 'ATF', 'DOT 4'];

  function waUrl(message) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message);
  }

  function quoteUrl(items, notes) {
    const lines = (items || []).map((it) => {
      const p = it.product;
      const v = it.variation ? ' — ' + it.variation : '';
      return '- ' + it.qty + 'x ' + p.brand + ' ' + p.name + v;
    });
    const extra = notes ? '\n\n' + notes : '';
    return waUrl(GREETING + '\n\n' + (lines.join('\n') || '- (lista a definir)') + extra + '\n\n' + CLOSING);
  }

  const generalUrl = waUrl(GREETING + '\n\nGostaria de falar com a equipe comercial sobre disponibilidade de produtos e orçamento.\n\nFico no aguardo. Obrigado!');

  function singleUrl(product, variation, qty) {
    return waUrl(GREETING + '\n\n- ' + (qty || 1) + 'x ' + product.brand + ' ' + product.name + (variation ? ' — ' + variation : '') + '\n\n' + CLOSING);
  }

  return {
    WHATSAPP, WHATSAPP_LABEL, categories, products, brands, testimonials,
    vehicles, uses, viscosityOptions, waUrl, quoteUrl, generalUrl, singleUrl,
  };
})();
