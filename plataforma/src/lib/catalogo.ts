// Catálogo oficial de cursos da plataforma (gerado a partir do site público).
// A plataforma sincroniza esta lista com o banco automaticamente (ver cursos-sync.ts).
// Para adicionar um curso: inclua um item aqui com um slug único.

export interface CursoCatalogo {
  slug: string;
  title: string;
  category: string;
  icon: string;
  image: string;
  hours: number;
  description: string;
  // Link da avaliação final no Google Forms (null = ainda não definido)
  avaliacaoUrl: string | null;
}

export const CATALOGO: CursoCatalogo[] = [
  {
    "slug": "assistente-financeiro",
    "title": "Assistente Financeiro",
    "category": "Finanças e Contabilidade",
    "icon": "fa-chart-line",
    "image": "/img/cursos/assistente-financeiro.jpg",
    "hours": 100,
    "description": "Aprenda a controlar fluxo de caixa, contas a pagar e receber, conciliação bancária e gestão de tesouraria, e esteja preparado para atuar como Assistente Financeiro.",
    "avaliacaoUrl": "https://forms.gle/GoKJDay8ZetaqrjP9"
  },
  {
    "slug": "assistente-contabil",
    "title": "Assistente Contábil",
    "category": "Finanças e Contabilidade",
    "icon": "fa-calculator",
    "image": "/img/cursos/assistente-contabil.jpg",
    "hours": 100,
    "description": "Aprenda a organizar rotinas financeiras, conciliação, lançamentos, tributos e documentos, e esteja preparado para atuar como Assistente Contábil.",
    "avaliacaoUrl": "https://forms.gle/asvcd8pLW4rDVZub7"
  },
  {
    "slug": "assistente-rh",
    "title": "Assistente de RH",
    "category": "Recursos Humanos",
    "icon": "fa-id-card",
    "image": "/img/cursos/assistente-rh.jpg",
    "hours": 100,
    "description": "Aprenda sobre processos de admissão, demissão, folha de pagamento, recrutamento e seleção, e esteja preparado para atuar como Assistente de RH.",
    "avaliacaoUrl": "https://forms.gle/4HALHCLYs4ghvhGs7"
  },
  {
    "slug": "recrutamento-selecao",
    "title": "Recrutamento e Seleção",
    "category": "Recursos Humanos",
    "icon": "fa-users-viewfinder",
    "image": "/img/cursos/recrutamento-selecao.jpg",
    "hours": 100,
    "description": "Capacite-se em triagem de currículos, condução de entrevistas por competências, dinâmicas de grupo e atração de talentos.",
    "avaliacaoUrl": "https://forms.gle/1fiF9Dh4TiwT3SA47"
  },
  {
    "slug": "auxiliar-administrativo",
    "title": "Auxiliar Administrativo",
    "category": "Administração",
    "icon": "fa-briefcase",
    "image": "/img/cursos/auxiliar-administrativo.jpg",
    "hours": 50,
    "description": "Prepare-se para uma das áreas que mais contratam no Brasil: gestão de documentos, organização de escritório e processos internos.",
    "avaliacaoUrl": "https://forms.gle/nK3aLs41U3dspQG1A"
  },
  {
    "slug": "recepcionista",
    "title": "Recepcionista",
    "category": "Atendimento e Vendas",
    "icon": "fa-bell-concierge",
    "image": "/img/cursos/recepcionista.jpg",
    "hours": 100,
    "description": "Qualificação profissional para atuar na recepção de empresas, clínicas, hotéis e escritórios, com foco em atendimento e organização.",
    "avaliacaoUrl": "https://forms.gle/kuomKNK1zqeS4vsa8"
  },
  {
    "slug": "atendimento-cliente",
    "title": "Atendimento ao Cliente de Excelência",
    "category": "Atendimento e Vendas",
    "icon": "fa-headset",
    "image": "/img/cursos/atendimento-cliente.jpg",
    "hours": 100,
    "description": "Aprenda técnicas de comunicação assertiva, fidelização, resolução de conflitos e atendimento presencial e digital de alto padrão.",
    "avaliacaoUrl": "https://forms.gle/3CFiEhEtt6TufyRA7"
  },
  {
    "slug": "operador-caixa",
    "title": "Operador de Caixa",
    "category": "Atendimento e Vendas",
    "icon": "fa-cash-register",
    "image": "/img/cursos/operador-caixa.jpg",
    "hours": 100,
    "description": "Domine abertura e fechamento de caixa, registro de produtos, meios de pagamento, sangria e atendimento ágil no ponto de venda.",
    "avaliacaoUrl": "https://forms.gle/Lserynr3VVNeTNDMA"
  },
  {
    "slug": "excel",
    "title": "Excel do Básico ao Intermediário",
    "category": "Informática",
    "icon": "fa-file-excel",
    "image": "/img/cursos/excel.jpg",
    "hours": 100,
    "description": "Aprenda a criar planilhas inteligentes, fórmulas, funções, gráficos e formatações passo a passo, e domine a principal ferramenta do escritório.",
    "avaliacaoUrl": "https://forms.gle/5G3MmRuzJDqM8X5H7"
  },
  {
    "slug": "word",
    "title": "Microsoft Word do Básico ao Intermediário",
    "category": "Informática",
    "icon": "fa-file-word",
    "image": "/img/cursos/word.jpg",
    "hours": 100,
    "description": "Aprenda a criar documentos profissionais, relatórios, tabelas e formatações passo a passo, e domine a ferramenta essencial do escritório.",
    "avaliacaoUrl": "https://forms.gle/so9Pox1wrsqahm3Y7"
  },
  {
    "slug": "cuidador-idosos",
    "title": "Cuidador de Idosos",
    "category": "Saúde e Cuidados",
    "icon": "fa-hand-holding-heart",
    "image": "/img/cursos/cuidador-idosos.jpg",
    "hours": 100,
    "description": "Formação humanizada sobre cuidados diários, saúde, alimentação, medicamentos, prevenção de quedas e qualidade de vida na terceira idade.",
    "avaliacaoUrl": "https://forms.gle/CCi66T6t5xXxBYqA9"
  },
  {
    "slug": "auxiliar-farmacia",
    "title": "Auxiliar de Farmácia",
    "category": "Saúde e Cuidados",
    "icon": "fa-prescription-bottle-medical",
    "image": "/img/cursos/auxiliar-farmacia.jpg",
    "hours": 100,
    "description": "Aprenda rotinas de atendimento, dispensação de medicamentos, controle de estoque, organização e noções farmacológicas para atuar como Auxiliar de Farmácia.",
    "avaliacaoUrl": "https://forms.gle/m1L1XajTTACnpB3t9"
  },
  {
    "slug": "porteiro",
    "title": "Porteiro e Controlador de Acesso",
    "category": "Operações e Segurança",
    "icon": "fa-building-shield",
    "image": "/img/cursos/porteiro.jpg",
    "hours": 100,
    "description": "Aprenda as técnicas essenciais de vigilância, atendimento e controle de acesso para atuar com profissionalismo em condomínios e empresas.",
    "avaliacaoUrl": "https://forms.gle/LoDE99wEcRPkCQf18"
  },
  {
    "slug": "apontador-obras",
    "title": "Apontador de Obras",
    "category": "Operações e Segurança",
    "icon": "fa-helmet-safety",
    "image": "/img/cursos/apontador-obras.jpg",
    "hours": 100,
    "description": "Aprenda a controlar mão de obra, materiais, serviços e registros da obra, e esteja preparado para atuar como Apontador de Obras.",
    "avaliacaoUrl": "https://forms.gle/MsrfJLV2jmNDZJiMA"
  },
  {
    "slug": "auxiliar-logistica",
    "title": "Auxiliar de Logística",
    "category": "Operações e Segurança",
    "icon": "fa-boxes-stacked",
    "image": "/img/cursos/auxiliar-logistica.jpg",
    "hours": 100,
    "description": "Aprenda controle de estoque, armazenamento, expedição, recebimento de mercadorias, inventário e cadeia de suprimentos.",
    "avaliacaoUrl": "https://forms.gle/z9M2CeVB5XnWAF8t9"
  },
  {
    "slug": "suporte-ti",
    "title": "Assistente de Suporte Técnico de TI",
    "category": "Informática",
    "icon": "fa-screwdriver-wrench",
    "image": "/img/cursos/suporte-ti.jpg",
    "hours": 100,
    "description": "Aprenda a instalar, configurar e manter computadores, redes e sistemas operacionais, prestando suporte técnico presencial e remoto em empresas.",
    "avaliacaoUrl": "https://forms.gle/kdsxStupEthGBZ8E9"
  },
  {
    "slug": "garcom",
    "title": "Garçom",
    "category": "Gastronomia",
    "icon": "fa-wine-glass",
    "image": "/img/cursos/garcom.jpg",
    "hours": 100,
    "description": "Formação completa em atendimento de mesa, etiqueta profissional, harmonização básica, serviço de bebidas e técnicas para atuar em restaurantes, bares e eventos.",
    "avaliacaoUrl": "https://forms.gle/ySGSYRKTTnN3msgT9"
  },
  {
    "slug": "manobrista",
    "title": "Manobrista e Controlador de Estacionamento",
    "category": "Trânsito e Transporte",
    "icon": "fa-car-side",
    "image": "/img/cursos/manobrista.jpg",
    "hours": 100,
    "description": "Aprenda técnicas de manobra segura, direção defensiva, atendimento ao cliente e controle de fluxo em estacionamentos, shoppings e valet services.",
    "avaliacaoUrl": "https://forms.gle/mcDYeLVM7aoaLgih7"
  },
  {
    "slug": "auxiliar-ecommerce",
    "title": "Auxiliar de E-commerce",
    "category": "E-commerce e Digital",
    "icon": "fa-store",
    "image": "/img/cursos/auxiliar-ecommerce.jpg",
    "hours": 100,
    "description": "Capacite-se para gerenciar lojas virtuais, cadastrar produtos, atender clientes online, processar pedidos e apoiar operações de vendas digitais.",
    "avaliacaoUrl": "https://forms.gle/XeJkQPiGCLcniYcp7"
  },
  {
    "slug": "teste-disc",
    "title": "Avaliação Comportamental – Teste de DISC",
    "category": "Recursos Humanos",
    "icon": "fa-brain",
    "image": "/img/cursos/teste-disc.jpg",
    "hours": 100,
    "description": "Aprenda a aplicar e interpretar o teste DISC para identificar perfis comportamentais, melhorar processos seletivos, desenvolvimento de equipes e autoconhecimento profissional.",
    "avaliacaoUrl": "https://forms.gle/DgMaDBuDw2cNmLwdA"
  },
  {
    "slug": "assistente-dp",
    "title": "Assistente de Departamento Pessoal",
    "category": "Administração",
    "icon": "fa-file-contract",
    "image": "/img/cursos/assistente-dp.jpg",
    "hours": 100,
    "description": "Domine rotinas de admissão, folha de pagamento, benefícios, rescisão, eSocial e legislação trabalhista para atuar como Assistente de DP.",
    "avaliacaoUrl": "https://forms.gle/eR6Xq9uHPL9YuQ8S6"
  },
  {
    "slug": "secretaria",
    "title": "Secretária",
    "category": "Administração",
    "icon": "fa-user-tie",
    "image": "/img/cursos/secretaria.jpg",
    "hours": 100,
    "description": "Formação completa para atuar como Secretária: atendimento ao público, redação empresarial, gestão de agenda, organização de reuniões e eventos, arquivo e rotinas administrativas.",
    "avaliacaoUrl": "https://forms.gle/LVqZV4Z8peozBhhE9"
  },
  {
    "slug": "vigia",
    "title": "Vigia",
    "category": "Operações e Segurança",
    "icon": "fa-eye",
    "image": "/img/cursos/vigia.jpg",
    "hours": 100,
    "description": "Aprenda técnicas de vigilância patrimonial, rondas, monitoramento, prevenção de perdas e procedimentos de segurança para atuar como Vigia profissional.",
    "avaliacaoUrl": "https://forms.gle/JxhHeZuAxTnbizsG6"
  },
  {
    "slug": "frentista",
    "title": "Frentista",
    "category": "Operações e Segurança",
    "icon": "fa-gas-pump",
    "image": "/img/cursos/frentista.jpg",
    "hours": 100,
    "description": "Aprenda a rotina da pista, tipos de combustíveis, operação das bombas, NR-20, segurança, atendimento, vendas e operação de caixa para atuar como Frentista em postos de combustíveis.",
    "avaliacaoUrl": null
  },
  {
    "slug": "vendedor",
    "title": "Vendedor(a)",
    "category": "Atendimento e Vendas",
    "icon": "fa-handshake",
    "image": "/img/cursos/vendedor.jpg",
    "hours": 100,
    "description": "Aprenda técnicas de vendas, atendimento consultivo, negociação, fechamento e pós-venda para atuar como Vendedor(a) no comércio e em empresas.",
    "avaliacaoUrl": "https://forms.gle/3h81LGUKrLChK2jq5"
  },
  {
    "slug": "fiscal-loja",
    "title": "Fiscal de Loja",
    "category": "Operações e Segurança",
    "icon": "fa-user-shield",
    "image": "/img/cursos/fiscal-loja.jpg",
    "hours": 100,
    "description": "Aprenda prevenção de perdas, monitoramento por CFTV, controle de acesso, inventário, fiscalização de caixas, gestão de conflitos e os limites legais da abordagem para atuar como Fiscal de Loja no varejo.",
    "avaliacaoUrl": null
  },
  {
    "slug": "assistente-ia",
    "title": "Assistente de Desenvolvimento de Inteligência Artificial",
    "category": "Informática",
    "icon": "fa-robot",
    "image": "/img/cursos/assistente-ia.jpg",
    "hours": 100,
    "description": "Aprenda IA generativa, engenharia de prompts, Python, ciência de dados, APIs, chatbots, automação, segurança e LGPD para atuar como Assistente de Desenvolvimento de Inteligência Artificial.",
    "avaliacaoUrl": null
  },
  {
    "slug": "oratoria",
    "title": "Oratória: Estratégias para Falar em Público",
    "category": "Liderança e Carreira",
    "icon": "fa-microphone",
    "image": "/img/cursos/oratoria.jpg",
    "hours": 100,
    "description": "Vença o nervosismo e aprenda técnicas de voz, dicção, linguagem corporal, improvisação, storytelling e comunicação assertiva para falar com segurança em entrevistas, reuniões, apresentações e vídeos.",
    "avaliacaoUrl": null
  },
  {
    "slug": "lideranca-equipe",
    "title": "Liderança de Equipe e Gestão de Pessoas",
    "category": "Liderança e Carreira",
    "icon": "fa-people-group",
    "image": "/img/cursos/lideranca-equipe.jpg",
    "hours": 100,
    "description": "Aprenda a liderar pessoas com estilos de liderança, inteligência emocional, feedback, gestão de conflitos, motivação, avaliação de desempenho e indicadores para coordenar equipes com resultados.",
    "avaliacaoUrl": null
  },
  {
    "slug": "assistente-compras",
    "title": "Assistente de Compras",
    "category": "Administração",
    "icon": "fa-cart-flatbed",
    "image": "/img/cursos/assistente-compras.jpg",
    "hours": 100,
    "description": "Aprenda a rotina do setor de compras: solicitações, cadastro e avaliação de fornecedores, cotação, negociação, pedidos, controle de estoque, documentação fiscal, custos e indicadores para atuar como Assistente de Compras.",
    "avaliacaoUrl": null
  },
  {
    "slug": "gerente",
    "title": "Gerente",
    "category": "Liderança e Carreira",
    "icon": "fa-user-tie",
    "image": "/img/cursos/gerente.jpg",
    "hours": 100,
    "description": "Aprenda administração, liderança de equipes, gestão de pessoas, planejamento, vendas, finanças, operações, legislação trabalhista e indicadores para assumir a gerência de lojas, setores e pequenas empresas.",
    "avaliacaoUrl": null
  },
  {
    "slug": "telemarketing",
    "title": "Operador de Telemarketing",
    "category": "Atendimento e Vendas",
    "icon": "fa-headset",
    "image": "/img/cursos/telemarketing.jpg",
    "hours": 100,
    "description": "Aprenda telemarketing ativo e receptivo, SAC, atendimento humanizado, vendas e negociação, CRM e digitação, cobrança e retenção, metas e indicadores, NR-17, CDC e LGPD para atuar como Operador de Telemarketing.",
    "avaliacaoUrl": null
  },
  {
    "slug": "auxiliar-faturamento",
    "title": "Auxiliar de Faturamento",
    "category": "Administração",
    "icon": "fa-file-invoice-dollar",
    "image": "/img/cursos/auxiliar-faturamento.jpg",
    "hours": 100,
    "description": "Aprenda rotinas de faturamento, pedidos e cadastros, emissão e conferência de notas fiscais (NF-e, NFS-e), CFOP, NCM e CST, tributos e cálculos, cancelamentos e carta de correção, integração com estoque e financeiro, Reforma Tributária e uso de ERP para atuar como Auxiliar de Faturamento.",
    "avaliacaoUrl": null
  },
  {
    "slug": "lideranca-estacionamentos",
    "title": "Liderança e Gestão de Pessoas Aplicada a Estacionamentos e Manobristas",
    "category": "Liderança e Carreira",
    "icon": "fa-square-parking",
    "image": "/img/cursos/lideranca-estacionamentos.jpg",
    "hours": 100,
    "description": "Formação para líderes, encarregados e supervisores de estacionamentos e serviços de valet: liderança de equipes de manobristas, comunicação e feedback, escalas e operação, segurança e gestão de ocorrências, atendimento ao cliente, avaliação de desempenho, legislação trabalhista e indicadores.",
    "avaliacaoUrl": null
  },
  {
    "slug": "marketing-digital",
    "title": "Marketing Digital e Redes Sociais",
    "category": "E-commerce e Digital",
    "icon": "fa-bullhorn",
    "image": "/img/cursos/marketing-digital.jpg",
    "hours": 100,
    "description": "Aprenda marketing digital do zero: comportamento do consumidor, branding, gestão de redes sociais, criação de conteúdo com Canva e CapCut, copywriting, WhatsApp Business, SEO e Google, tráfego pago no Meta Ads e Google Ads, e-commerce, inteligência artificial e métricas.",
    "avaliacaoUrl": null
  },
  {
    "slug": "auxiliar-escritorio",
    "title": "Auxiliar de Escritório",
    "category": "Administração",
    "icon": "fa-folder-open",
    "image": "/img/cursos/auxiliar-escritorio.jpg",
    "hours": 100,
    "description": "Aprenda as rotinas de um escritório: organização de documentos e protocolos, atendimento e comunicação, Word e Excel, agendas e reuniões, rotinas financeiras e de faturamento, apoio ao RH e DP, sistemas empresariais e inteligência artificial para atuar como Auxiliar de Escritório.",
    "avaliacaoUrl": null
  },
  {
    "slug": "gerente-posto",
    "title": "Gerente de Posto de Combustível",
    "category": "Liderança e Carreira",
    "icon": "fa-gas-pump",
    "image": "/img/cursos/gerente-posto.jpg",
    "hours": 100,
    "description": "Formação para gerentes e encarregados de postos de combustíveis: liderança de frentistas, escalas e legislação trabalhista, controle de estoque de combustíveis, fechamento de caixa, loja de conveniência, compras e fiscalização, segurança e NRs, gestão ambiental e indicadores.",
    "avaliacaoUrl": null
  },
  {
    "slug": "gerente-supermercado",
    "title": "Gerente de Supermercado",
    "category": "Liderança e Carreira",
    "icon": "fa-cart-shopping",
    "image": "/img/cursos/gerente-supermercado.jpg",
    "hours": 100,
    "description": "Formação para gerentes e encarregados de supermercados: liderança de equipes, escalas e legislação trabalhista, gestão dos setores da loja, estoque, inventário e prevenção de perdas, compras e recebimento, fechamento de caixa e rentabilidade, comercial e merchandising, segurança alimentar, NRs e indicadores.",
    "avaliacaoUrl": null
  },
  {
    "slug": "recepcionista-hospitalar",
    "title": "Recepcionista Hospitalar",
    "category": "Saúde e Cuidados",
    "icon": "fa-hospital",
    "image": "/img/cursos/recepcionista-hospitalar.jpg",
    "hours": 100,
    "description": "Aprenda a atuar na recepção de hospitais e clínicas: atendimento humanizado, cadastro de pacientes e prontuários, agendamento de consultas e exames, convênios, autorizações e guias TISS, pronto atendimento e internação, faturamento hospitalar, sistemas de gestão, LGPD e segurança do paciente.",
    "avaliacaoUrl": null
  },
  {
    "slug": "encarregado-limpeza",
    "title": "Encarregado de Limpeza",
    "category": "Liderança e Carreira",
    "icon": "fa-broom",
    "image": "/img/cursos/encarregado-limpeza.jpg",
    "hours": 100,
    "description": "Formação para encarregados e líderes de equipes de limpeza e conservação: liderança e gestão de pessoas, escalas e dimensionamento, produtos químicos e técnicas profissionais, equipamentos e tratamento de pisos, higienização de ambientes, segurança, EPIs e biossegurança, controle de materiais e custos, gestão de contratos e inspeção de qualidade.",
    "avaliacaoUrl": null
  }
];
