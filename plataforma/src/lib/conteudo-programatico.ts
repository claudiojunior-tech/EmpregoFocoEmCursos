// Conteúdo programático de cada curso (módulos e carga horária), extraído da
// Grade Curricular / Sumário das apostilas. Impresso no verso do certificado.
export interface ModuloCurso {
  titulo: string;
  horas: string | null;
}

export const CONTEUDO_PROGRAMATICO: Record<string, ModuloCurso[]> = {
  "apontador-obras": [
    {
      "titulo": "Introdução à Profissão de Apontador de Obras",
      "horas": "5 horas"
    },
    {
      "titulo": "A Construção Civil: Etapas, Serviços e Equipe da Obra",
      "horas": "8 horas"
    },
    {
      "titulo": "Ética, Postura e Comunicação no Canteiro de Obras",
      "horas": "5 horas"
    },
    {
      "titulo": "Matemática Aplicada à Obra",
      "horas": "8 horas"
    },
    {
      "titulo": "Noções de Leitura e Interpretação de Projetos",
      "horas": "7 horas"
    },
    {
      "titulo": "Apontamento de Mão de Obra e Controle de Frequência",
      "horas": "8 horas"
    },
    {
      "titulo": "Noções de Legislação Trabalhista para o Apontador",
      "horas": "6 horas"
    },
    {
      "titulo": "Controle de Materiais, Recebimento e Almoxarifado",
      "horas": "8 horas"
    },
    {
      "titulo": "Controle de Equipamentos, Máquinas e Ferramentas",
      "horas": "5 horas"
    },
    {
      "titulo": "Medição de Serviços e Apropriação de Custos",
      "horas": "8 horas"
    },
    {
      "titulo": "Diário de Obra, Relatórios e Registros",
      "horas": "6 horas"
    },
    {
      "titulo": "Segurança do Trabalho na Construção Civil",
      "horas": "8 horas"
    },
    {
      "titulo": "Informática e Planilhas Aplicadas ao Apontamento",
      "horas": "8 horas"
    },
    {
      "titulo": "Meio Ambiente, Resíduos e Organização do Canteiro",
      "horas": "4 horas"
    },
    {
      "titulo": "Preparação para o Mercado de Trabalho",
      "horas": "6 horas"
    }
  ],
  "assistente-contabil": [
    {
      "titulo": "Introdução à Contabilidade",
      "horas": "10 horas"
    },
    {
      "titulo": "Princípios e Fundamentos Contábeis",
      "horas": "10 horas"
    },
    {
      "titulo": "Plano de Contas e Lançamentos Contábeis",
      "horas": "10 horas"
    },
    {
      "titulo": "Escrituração Contábil",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotinas do Departamento Contábil",
      "horas": "10 horas"
    },
    {
      "titulo": "Noções de Contabilidade Fiscal e Tributária",
      "horas": "10 horas"
    },
    {
      "titulo": "Contabilidade Aplicada à Folha de Pagamento",
      "horas": "10 horas"
    },
    {
      "titulo": "Demonstrações Contábeis",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel e Sistemas Contábeis",
      "horas": "10 horas"
    },
    {
      "titulo": "Prática Profissional do Assistente Contábil",
      "horas": "10 horas"
    }
  ],
  "assistente-dp": [
    {
      "titulo": "Introdução ao Departamento Pessoal",
      "horas": "5 horas"
    },
    {
      "titulo": "Fundamentos da Legislação Trabalhista",
      "horas": "5 horas"
    },
    {
      "titulo": "Ética, Sigilo, LGPD e Atendimento ao Colaborador",
      "horas": "5 horas"
    },
    {
      "titulo": "Matemática e Planilhas Aplicadas ao DP",
      "horas": "8 horas"
    },
    {
      "titulo": "Admissão de Funcionários",
      "horas": "8 horas"
    },
    {
      "titulo": "Contratos de Trabalho e Alterações Contratuais",
      "horas": "6 horas"
    },
    {
      "titulo": "eSocial, DCTFWeb e FGTS Digital",
      "horas": "7 horas"
    },
    {
      "titulo": "Jornada de Trabalho e Controle de Ponto",
      "horas": "8 horas"
    },
    {
      "titulo": "Folha de Pagamento: Salário e Proventos",
      "horas": "8 horas"
    },
    {
      "titulo": "Descontos, Encargos e Tributos sobre a Folha",
      "horas": "8 horas"
    },
    {
      "titulo": "Férias",
      "horas": "6 horas"
    },
    {
      "titulo": "13º Salário e Benefícios",
      "horas": "6 horas"
    },
    {
      "titulo": "Afastamentos, Licenças e Estabilidades",
      "horas": "6 horas"
    },
    {
      "titulo": "Rescisão do Contrato de Trabalho",
      "horas": "8 horas"
    },
    {
      "titulo": "Rotinas do DP, Saúde e Segurança e Mercado de Trabalho",
      "horas": "6 horas"
    }
  ],
  "assistente-financeiro": [
    {
      "titulo": "Fundamentos e organização financeira",
      "horas": "10 horas"
    },
    {
      "titulo": "Matemática financeira aplicada",
      "horas": "10 horas"
    },
    {
      "titulo": "Contas a pagar",
      "horas": "10 horas"
    },
    {
      "titulo": "Contas a receber e cobrança",
      "horas": "10 horas"
    },
    {
      "titulo": "Fluxo de caixa",
      "horas": "10 horas"
    },
    {
      "titulo": "Conciliação bancária",
      "horas": "10 horas"
    },
    {
      "titulo": "Documentos e controles",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel aplicado ao financeiro",
      "horas": "10 horas"
    },
    {
      "titulo": "Orçamento e indicadores",
      "horas": "10 horas"
    },
    {
      "titulo": "Simulações e rotina profissional",
      "horas": "10 horas"
    }
  ],
  "assistente-rh": [
    {
      "titulo": "Fundamentos da Gestão de Pessoas",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação, Ética e LGPD no RH",
      "horas": "10 horas"
    },
    {
      "titulo": "Recrutamento",
      "horas": "10 horas"
    },
    {
      "titulo": "Seleção e Entrevistas",
      "horas": "10 horas"
    },
    {
      "titulo": "Admissão e Contratos de Trabalho",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação Trabalhista e Jornada de Trabalho",
      "horas": "10 horas"
    },
    {
      "titulo": "Departamento Pessoal e Controle de Ponto",
      "horas": "10 horas"
    },
    {
      "titulo": "Folha de Pagamento, Encargos e Benefícios",
      "horas": "10 horas"
    },
    {
      "titulo": "Férias, 13º Salário, Afastamentos e Rescisão",
      "horas": "10 horas"
    },
    {
      "titulo": "Treinamento, Desempenho, Indicadores e Rotina Profissional",
      "horas": "10 horas"
    }
  ],
  "atendimento-cliente": [
    {
      "titulo": "Fundamentos do Atendimento de Excelência",
      "horas": null
    },
    {
      "titulo": "Perfil, Necessidades e Comportamento do Cliente",
      "horas": null
    },
    {
      "titulo": "Comunicação Profissional e Linguagem Positiva",
      "horas": null
    },
    {
      "titulo": "Escuta Ativa, Empatia e Inteligência Emocional",
      "horas": null
    },
    {
      "titulo": "Atendimento Presencial",
      "horas": null
    },
    {
      "titulo": "Telefone, WhatsApp, Chat, E-mail e Redes Sociais",
      "horas": null
    },
    {
      "titulo": "Experiência e Jornada do Cliente",
      "horas": null
    },
    {
      "titulo": "Reclamações, Conflitos e Clientes Difíceis",
      "horas": null
    },
    {
      "titulo": "Solução de Problemas e Tomada de Decisão",
      "horas": null
    },
    {
      "titulo": "Vendas, Fidelização e Pós-venda",
      "horas": null
    },
    {
      "titulo": "Qualidade, Indicadores e Melhoria Contínua",
      "horas": null
    },
    {
      "titulo": "Ética, Privacidade, LGPD e Atendimento Inclusivo",
      "horas": null
    },
    {
      "titulo": "Rotinas, Scripts e Padronização",
      "horas": null
    },
    {
      "titulo": "Prática Profissional e Estudos de Caso",
      "horas": null
    }
  ],
  "auxiliar-administrativo": [
    {
      "titulo": "A profissão de Auxiliar Administrativo",
      "horas": "3 horas"
    },
    {
      "titulo": "Estrutura da empresa e relacionamento entre setores",
      "horas": "3 horas"
    },
    {
      "titulo": "Organização da rotina e gestão de prioridades",
      "horas": "4 horas"
    },
    {
      "titulo": "Documentos, protocolo, arquivo e correspondências",
      "horas": "4 horas"
    },
    {
      "titulo": "Atendimento ao público, clientes e fornecedores",
      "horas": "3 horas"
    },
    {
      "titulo": "Comunicação empresarial na rotina administrativa",
      "horas": "3 horas"
    },
    {
      "titulo": "Agenda, reuniões, compromissos e apoio à gestão",
      "horas": "2 horas"
    },
    {
      "titulo": "Rotinas financeiras administrativas",
      "horas": "3 horas"
    },
    {
      "titulo": "Compras, cotações e relacionamento com fornecedores",
      "horas": "3 horas"
    },
    {
      "titulo": "Estoque, materiais e patrimônio",
      "horas": "3 horas"
    },
    {
      "titulo": "Cadastros e atualização de informações",
      "horas": "2 horas"
    },
    {
      "titulo": "Apoio ao RH e Departamento Pessoal",
      "horas": "3 horas"
    },
    {
      "titulo": "Ética, sigilo, proteção de informações e postura",
      "horas": "3 horas"
    },
    {
      "titulo": "Resolução de problemas, conflitos e imprevistos",
      "horas": "3 horas"
    },
    {
      "titulo": "Qualidade, produtividade e melhoria das rotinas",
      "horas": "2 horas"
    },
    {
      "titulo": "Simulações completas da função",
      "horas": "4 horas"
    },
    {
      "titulo": "Preparação para atuar na função e revisão final",
      "horas": "2 horas"
    }
  ],
  "auxiliar-ecommerce": [
    {
      "titulo": "Fundamentos do Comércio Eletrônico",
      "horas": "10 horas"
    },
    {
      "titulo": "Plataformas de E-commerce e Marketplaces",
      "horas": "10 horas"
    },
    {
      "titulo": "Cadastro de Produtos, Catálogos e Anúncios",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento Digital, Vendas e Negociação",
      "horas": "10 horas"
    },
    {
      "titulo": "Gerenciamento de Pedidos e Sistemas ERP",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de Estoque, Logística e Expedição",
      "horas": "10 horas"
    },
    {
      "titulo": "Marketing Digital e Estratégias de Vendas On-line",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência Artificial e Ferramentas Digitais Aplicadas ao E-commerce",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel, Precificação e Indicadores de Desempenho",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação, Segurança Digital e Prática Profissional + Projeto Prático Final",
      "horas": "10 horas"
    }
  ],
  "auxiliar-farmacia": [
    {
      "titulo": "Introdução à Profissão de Auxiliar de Farmácia",
      "horas": "10 horas"
    },
    {
      "titulo": "Noções de Anatomia e Fisiologia Humana",
      "horas": "10 horas"
    },
    {
      "titulo": "Introdução à Farmacologia",
      "horas": "10 horas"
    },
    {
      "titulo": "Classificação e Identificação de Medicamentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento ao Cliente em Farmácias",
      "horas": "10 horas"
    },
    {
      "titulo": "Organização e Armazenamento de Medicamentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de Estoque e Rotinas Administrativas",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação Farmacêutica e Vigilância Sanitária",
      "horas": "10 horas"
    },
    {
      "titulo": "Biossegurança e Segurança no Ambiente Farmacêutico",
      "horas": "10 horas"
    },
    {
      "titulo": "Prática Profissional do Auxiliar de Farmácia",
      "horas": "10 horas"
    }
  ],
  "auxiliar-logistica": [
    {
      "titulo": "Introdução à Logística e Cadeia de Suprimentos",
      "horas": null
    },
    {
      "titulo": "Processos e Fluxos Logísticos",
      "horas": null
    },
    {
      "titulo": "Recebimento e Conferência",
      "horas": null
    },
    {
      "titulo": "Gestão e Controle de Estoques",
      "horas": null
    },
    {
      "titulo": "Inventário",
      "horas": null
    },
    {
      "titulo": "Armazenagem e Endereçamento",
      "horas": null
    },
    {
      "titulo": "Movimentação de Materiais e Segurança",
      "horas": null
    },
    {
      "titulo": "Picking, Packing e Expedição",
      "horas": null
    },
    {
      "titulo": "Transporte e Distribuição",
      "horas": null
    },
    {
      "titulo": "Documentos e Registros",
      "horas": null
    },
    {
      "titulo": "Sistemas e Tecnologia",
      "horas": null
    },
    {
      "titulo": "Logística Reversa e Sustentabilidade",
      "horas": null
    },
    {
      "titulo": "Indicadores, Qualidade e Melhoria Contínua",
      "horas": null
    },
    {
      "titulo": "Comunicação, Ética e Empregabilidade",
      "horas": null
    }
  ],
  "cuidador-idosos": [
    {
      "titulo": "Introdução à profissão de cuidador",
      "horas": null
    },
    {
      "titulo": "Envelhecimento e necessidades da pessoa idosa",
      "horas": null
    },
    {
      "titulo": "Ética, direitos e cuidado humanizado",
      "horas": null
    },
    {
      "titulo": "Higiene, banho e cuidados com a pele",
      "horas": null
    },
    {
      "titulo": "Alimentação, hidratação e nutrição",
      "horas": null
    },
    {
      "titulo": "Mobilidade, posicionamento e prevenção de quedas",
      "horas": null
    },
    {
      "titulo": "Condições de saúde comuns na velhice",
      "horas": null
    },
    {
      "titulo": "Medicamentos e acompanhamento da saúde",
      "horas": null
    },
    {
      "titulo": "Primeiros socorros e emergências",
      "horas": null
    },
    {
      "titulo": "Saúde emocional e comunicação",
      "horas": null
    },
    {
      "titulo": "Cuidados domiciliares, rotina e registros",
      "horas": null
    }
  ],
  "excel": [
    {
      "titulo": "Introdução ao Microsoft Excel",
      "horas": "10 horas"
    },
    {
      "titulo": "Formatação e Organização de Planilhas",
      "horas": "10 horas"
    },
    {
      "titulo": "Cálculos e Fórmulas Básicas",
      "horas": "10 horas"
    },
    {
      "titulo": "Funções Essenciais do Excel",
      "horas": "10 horas"
    },
    {
      "titulo": "Organização e Tratamento de Dados",
      "horas": "10 horas"
    },
    {
      "titulo": "Funções Intermediárias",
      "horas": "10 horas"
    },
    {
      "titulo": "Gráficos e Apresentação de Dados",
      "horas": "10 horas"
    },
    {
      "titulo": "Tabelas e Tabelas Dinâmicas",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel Aplicado ao Mercado de Trabalho",
      "horas": "10 horas"
    },
    {
      "titulo": "Projeto Prático de Excel",
      "horas": "10 horas"
    }
  ],
  "garcom": [
    {
      "titulo": "Introdução à profissão de garçom",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento ao cliente, comunicação e inteligência emocional",
      "horas": "10 horas"
    },
    {
      "titulo": "Organização do salão, mise en place e montagem de mesas",
      "horas": "10 horas"
    },
    {
      "titulo": "Técnicas de serviço de alimentos e utilização de bandejas",
      "horas": "10 horas"
    },
    {
      "titulo": "Cardápios, gastronomia e conhecimento de alimentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Serviço de bebidas, cafés e noções de vinhos",
      "horas": "10 horas"
    },
    {
      "titulo": "Higiene, segurança alimentar e prevenção de acidentes",
      "horas": "10 horas"
    },
    {
      "titulo": "Técnicas de vendas, comandas, sistemas e fechamento de contas",
      "horas": "10 horas"
    },
    {
      "titulo": "Etiqueta profissional, hotelaria, buffets e eventos",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotina profissional, legislação e preparação para o mercado de trabalho (com Projeto Prático Final)",
      "horas": "10 horas"
    }
  ],
  "manobrista": [
    {
      "titulo": "Introdução à profissão de manobrista e controlador de estacionamento",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento ao cliente, comunicação e inteligência emocional",
      "horas": "10 horas"
    },
    {
      "titulo": "Conhecimentos automotivos e identificação de veículos",
      "horas": "10 horas"
    },
    {
      "titulo": "Veículos manuais, automáticos, híbridos e elétricos",
      "horas": "10 horas"
    },
    {
      "titulo": "Técnicas de manobra, estacionamento e direção defensiva",
      "horas": "10 horas"
    },
    {
      "titulo": "Recebimento, vistoria, controle de chaves e entrega de veículos",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle operacional de estacionamentos, sistemas e tecnologia",
      "horas": "10 horas"
    },
    {
      "titulo": "Operação de caixa, cobranças, tickets e controles financeiros",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança, prevenção de acidentes, legislação e responsabilidade profissional",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotina profissional, inteligência artificial e preparação para o mercado de trabalho",
      "horas": "10 horas"
    }
  ],
  "operador-caixa": [
    {
      "titulo": "Profissão e ambiente de trabalho",
      "horas": null
    },
    {
      "titulo": "Atendimento ao cliente",
      "horas": null
    },
    {
      "titulo": "Matemática comercial aplicada",
      "horas": null
    },
    {
      "titulo": "Equipamentos, PDV e registro de vendas",
      "horas": null
    },
    {
      "titulo": "Meios de pagamento",
      "horas": null
    },
    {
      "titulo": "Abertura, sangria, suprimento e fechamento",
      "horas": null
    },
    {
      "titulo": "Fiscal, documentos e noções de defesa do consumidor",
      "horas": null
    },
    {
      "titulo": "Prevenção de perdas, fraudes e segurança",
      "horas": null
    },
    {
      "titulo": "Ética, dados e trabalho em equipe",
      "horas": null
    },
    {
      "titulo": "Empregabilidade e prática profissional",
      "horas": null
    }
  ],
  "porteiro": [
    {
      "titulo": "Profissão e responsabilidades",
      "horas": "6 horas"
    },
    {
      "titulo": "Ética e postura profissional",
      "horas": "6 horas"
    },
    {
      "titulo": "Comunicação e atendimento",
      "horas": "7 horas"
    },
    {
      "titulo": "Controle de acesso de pessoas",
      "horas": "8 horas"
    },
    {
      "titulo": "Controle de veículos",
      "horas": "7 horas"
    },
    {
      "titulo": "Encomendas e correspondências",
      "horas": "6 horas"
    },
    {
      "titulo": "Registros e passagem de turno",
      "horas": "7 horas"
    },
    {
      "titulo": "Equipamentos de portaria",
      "horas": "7 horas"
    },
    {
      "titulo": "Prevenção e percepção de riscos",
      "horas": "7 horas"
    },
    {
      "titulo": "Emergências e evacuação",
      "horas": "8 horas"
    },
    {
      "titulo": "Noções de primeiros socorros",
      "horas": "7 horas"
    },
    {
      "titulo": "Proteção de dados e LGPD",
      "horas": "6 horas"
    },
    {
      "titulo": "Rotinas em condomínios e empresas",
      "horas": "7 horas"
    },
    {
      "titulo": "Situações difíceis e resolução de conflitos",
      "horas": "6 horas"
    },
    {
      "titulo": "Empregabilidade e prática integrada",
      "horas": "5 horas"
    }
  ],
  "recepcionista": [
    {
      "titulo": "Introdução à Profissão de Recepcionista",
      "horas": "5 horas"
    },
    {
      "titulo": "Ética, Postura e Apresentação Profissional",
      "horas": "6 horas"
    },
    {
      "titulo": "Atendimento ao Público e Excelência no Atendimento",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação Verbal, Escrita e Corporal",
      "horas": "8 horas"
    },
    {
      "titulo": "Atendimento Telefônico e Comunicação Digital",
      "horas": "8 horas"
    },
    {
      "titulo": "Técnicas de Recepção e Acolhimento de Visitantes",
      "horas": "8 horas"
    },
    {
      "titulo": "Organização de Agendas e Compromissos",
      "horas": "7 horas"
    },
    {
      "titulo": "Rotinas Administrativas e Organização de Documentos",
      "horas": "8 horas"
    },
    {
      "titulo": "Informática Aplicada à Recepção",
      "horas": "8 horas"
    },
    {
      "titulo": "Atendimento Humanizado, Inclusão e Acessibilidade",
      "horas": "6 horas"
    },
    {
      "titulo": "Gestão de Conflitos e Situações Difíceis",
      "horas": "6 horas"
    },
    {
      "titulo": "Recepção em Empresas, Clínicas, Hotéis e Consultórios",
      "horas": "8 horas"
    },
    {
      "titulo": "LGPD, Sigilo e Proteção de Informações",
      "horas": "5 horas"
    },
    {
      "titulo": "Organização do Ambiente e Produtividade",
      "horas": "4 horas"
    },
    {
      "titulo": "Preparação para o Mercado de Trabalho",
      "horas": "3 horas"
    }
  ],
  "recrutamento-selecao": [
    {
      "titulo": "Fundamentos do Recrutamento e Seleção",
      "horas": null
    },
    {
      "titulo": "Planejamento e alinhamento da vaga",
      "horas": null
    },
    {
      "titulo": "Atração de talentos e divulgação",
      "horas": null
    },
    {
      "titulo": "Triagem estratégica de currículos",
      "horas": null
    },
    {
      "titulo": "Entrevistas: preparação e condução",
      "horas": null
    },
    {
      "titulo": "Entrevista por competências e STAR",
      "horas": null
    },
    {
      "titulo": "Avaliação técnica e ferramentas de seleção",
      "horas": null
    },
    {
      "titulo": "DISC aplicado ao processo seletivo",
      "horas": null
    },
    {
      "titulo": "Diversidade, inclusão, vieses e acessibilidade",
      "horas": null
    },
    {
      "titulo": "Ética, LGPD e tratamento de dados",
      "horas": null
    },
    {
      "titulo": "Parecer profissional e decisão",
      "horas": null
    },
    {
      "titulo": "Feedback, proposta e experiência do candidato",
      "horas": null
    },
    {
      "titulo": "Indicadores e melhoria contínua",
      "horas": null
    },
    {
      "titulo": "Recrutamento para diferentes níveis",
      "horas": null
    },
    {
      "titulo": "Projeto prático de R&S",
      "horas": null
    }
  ],
  "secretaria": [
    {
      "titulo": "A Profissão de Secretária: Perfil, Atribuições e Ética",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação Profissional e Atendimento ao Público",
      "horas": "10 horas"
    },
    {
      "titulo": "Redação Empresarial e Correspondências",
      "horas": "10 horas"
    },
    {
      "titulo": "Língua Portuguesa Aplicada ao Secretariado",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão de Agenda, Tempo e Prioridades",
      "horas": "10 horas"
    },
    {
      "titulo": "Organização de Reuniões, Eventos e Viagens",
      "horas": "10 horas"
    },
    {
      "titulo": "Arquivo, Gestão de Documentos e Proteção de Dados",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotinas Administrativas e Noções Financeiras",
      "horas": "10 horas"
    },
    {
      "titulo": "Informática e Ferramentas Digitais para Secretaria",
      "horas": "10 horas"
    },
    {
      "titulo": "Etiqueta, Imagem Profissional e Carreira",
      "horas": "10 horas"
    }
  ],
  "suporte-ti": [
    {
      "titulo": "Fundamentos de Tecnologia da Informação e Suporte Técnico",
      "horas": "10 horas"
    },
    {
      "titulo": "Hardware, Componentes e Manutenção de Computadores",
      "horas": "10 horas"
    },
    {
      "titulo": "Sistemas Operacionais, Windows e Instalação de Softwares",
      "horas": "10 horas"
    },
    {
      "titulo": "Redes de Computadores, Internet e Conectividade",
      "horas": "10 horas"
    },
    {
      "titulo": "Help Desk, Service Desk, ITIL e Gerenciamento de Chamados",
      "horas": "10 horas"
    },
    {
      "titulo": "Suporte Remoto, Ferramentas Corporativas e Atendimento ao Usuário",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança da Informação, Backup e Proteção de Dados",
      "horas": "10 horas"
    },
    {
      "titulo": "Diagnóstico e Resolução de Problemas Técnicos",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência Artificial, Excel e Produtividade Aplicados ao Suporte Técnico",
      "horas": "10 horas"
    },
    {
      "titulo": "Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final)",
      "horas": "10 horas"
    }
  ],
  "teste-disc": [
    {
      "titulo": "Parte 1 – Apresentação, objetivos e história da Análise Comportamental DISC",
      "horas": null
    },
    {
      "titulo": "Parte 1 – Os fatores DISC: Dominância, Influência, Estabilidade e Conformidade",
      "horas": null
    },
    {
      "titulo": "Parte 1 – Leitura dos gráficos Natural e Ajustado e suas alterações",
      "horas": null
    },
    {
      "titulo": "Parte 1 – Tipos de perfis, fatores altos e baixos e aplicação da análise DISC",
      "horas": null
    },
    {
      "titulo": "Parte 1 – Radar das competências, descrição de cargo, motivadores e gerenciamento de perfis",
      "horas": null
    },
    {
      "titulo": "Módulo A – Fundamentos revisados, ética e LGPD",
      "horas": null
    },
    {
      "titulo": "Módulo B – Comunicação e adaptação por perfil",
      "horas": null
    },
    {
      "titulo": "Módulo C – Perfis combinados e perfis especiais",
      "horas": null
    },
    {
      "titulo": "Módulo D – DISC no recrutamento e seleção",
      "horas": null
    },
    {
      "titulo": "Módulo E – Liderança, equipes e conflitos",
      "horas": null
    },
    {
      "titulo": "Módulo F – Leitura de gráficos e estudos de caso",
      "horas": null
    },
    {
      "titulo": "Módulo G – Projeto final: parecer comportamental",
      "horas": null
    },
    {
      "titulo": "Módulo H – Revisão, simulado e glossário",
      "horas": null
    }
  ],
  "vendedor": [
    {
      "titulo": "Introdução à profissão de vendedor(a)",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação, atendimento e inteligência emocional",
      "horas": "10 horas"
    },
    {
      "titulo": "Comportamento do consumidor e psicologia das vendas",
      "horas": "10 horas"
    },
    {
      "titulo": "Técnicas de vendas e prospecção de clientes",
      "horas": "10 horas"
    },
    {
      "titulo": "Negociação, objeções e fechamento de vendas",
      "horas": "10 horas"
    },
    {
      "titulo": "Vendas digitais, WhatsApp Business e redes sociais",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotinas comerciais, sistemas CRM e organização de clientes",
      "horas": "10 horas"
    },
    {
      "titulo": "Metas, comissões, indicadores e Excel aplicado às vendas",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência artificial, marketing e produtividade em vendas",
      "horas": "10 horas"
    },
    {
      "titulo": "Pós-venda, fidelização, legislação e prática profissional (inclui o projeto prático final)",
      "horas": "10 horas"
    }
  ],
  "vigia": [
    {
      "titulo": "Introdução à Segurança Patrimonial",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação e Ética Profissional",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de Acesso e Identificação",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança de Instalações e Prevenção de Riscos",
      "horas": "10 horas"
    },
    {
      "titulo": "Monitoramento e Sistemas Eletrônicos",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação e Atendimento Profissional",
      "horas": "10 horas"
    },
    {
      "titulo": "Prevenção de Conflitos e Gerenciamento de Riscos",
      "horas": "10 horas"
    },
    {
      "titulo": "Prevenção de Incêndios e Emergências",
      "horas": "10 horas"
    },
    {
      "titulo": "Primeiros Socorros e Segurança Pessoal",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotinas Operacionais e Prática Profissional",
      "horas": "10 horas"
    }
  ],
  "word": [
    {
      "titulo": "Teclado e primeiros contatos",
      "horas": "10 horas"
    },
    {
      "titulo": "Abrindo e conhecendo o Word",
      "horas": "10 horas"
    },
    {
      "titulo": "Digitação e correção",
      "horas": "10 horas"
    },
    {
      "titulo": "Salvar e organizar arquivos",
      "horas": "10 horas"
    },
    {
      "titulo": "Formatação de letras",
      "horas": "10 horas"
    },
    {
      "titulo": "Parágrafos e organização",
      "horas": "10 horas"
    },
    {
      "titulo": "Páginas e documentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Tabelas, imagens e elementos",
      "horas": "10 horas"
    },
    {
      "titulo": "Documentos profissionais",
      "horas": "10 horas"
    },
    {
      "titulo": "Recursos intermediários e projeto",
      "horas": "10 horas"
    }
  ],
  "frentista": [
    {
      "titulo": "Introdução à profissão de frentista e rotina dos postos de combustíveis",
      "horas": "8 horas"
    },
    {
      "titulo": "Tipos de combustíveis, produtos automotivos e conhecimentos sobre veículos",
      "horas": "10 horas"
    },
    {
      "titulo": "Operação de bombas abastecedoras e procedimentos de abastecimento",
      "horas": "12 horas"
    },
    {
      "titulo": "NR-20: segurança e saúde no trabalho com inflamáveis e combustíveis",
      "horas": "12 horas"
    },
    {
      "titulo": "NR-20, Anexo IV: exposição ocupacional ao benzeno",
      "horas": "6 horas"
    },
    {
      "titulo": "NR-06, NR-01, NR-09, NR-07, NR-17 e segurança ocupacional",
      "horas": "10 horas"
    },
    {
      "titulo": "NR-23, prevenção de incêndios, emergências e primeiros socorros",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento ao cliente, vendas e inteligência emocional",
      "horas": "10 horas"
    },
    {
      "titulo": "Operação de caixa, cálculos de abastecimento e controles financeiros",
      "horas": "10 horas"
    },
    {
      "titulo": "Proteção ambiental, serviços automotivos, tecnologia e preparação profissional",
      "horas": "12 horas"
    }
  ],
  "fiscal-loja": [
    {
      "titulo": "Fundamentos da profissão de fiscal de loja",
      "horas": "10 horas"
    },
    {
      "titulo": "Prevenção de perdas e proteção do patrimônio",
      "horas": "10 horas"
    },
    {
      "titulo": "Monitoramento eletrônico, CFTV e equipamentos de segurança",
      "horas": "10 horas"
    },
    {
      "titulo": "Fiscalização do ambiente comercial e controle de acesso",
      "horas": "10 horas"
    },
    {
      "titulo": "Identificação de irregularidades, comunicação de ocorrências e limites de abordagem",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de estoque, inventário, recebimento e movimentação de mercadorias",
      "horas": "10 horas"
    },
    {
      "titulo": "Fiscalização de caixas, operações comerciais e prevenção de fraudes",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento ao cliente, inteligência emocional e gestão de conflitos",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação, ética, segurança do trabalho e procedimentos de emergência",
      "horas": "10 horas"
    },
    {
      "titulo": "Relatórios, indicadores, Excel, tecnologia e preparação profissional",
      "horas": "10 horas"
    }
  ],
  "assistente-ia": [
    {
      "titulo": "Fundamentos da inteligência artificial e mercado de trabalho",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência artificial generativa e ferramentas do mercado",
      "horas": "10 horas"
    },
    {
      "titulo": "Engenharia de prompts e comandos profissionais",
      "horas": "10 horas"
    },
    {
      "titulo": "Lógica de programação e Python aplicado à IA",
      "horas": "10 horas"
    },
    {
      "titulo": "Ciência de dados, preparação de dados e Machine Learning",
      "horas": "10 horas"
    },
    {
      "titulo": "APIs, integração de sistemas e desenvolvimento de soluções",
      "horas": "10 horas"
    },
    {
      "titulo": "Chatbots, assistentes virtuais e agentes de inteligência artificial",
      "horas": "10 horas"
    },
    {
      "titulo": "Automação de processos, No-Code e Low-Code",
      "horas": "10 horas"
    },
    {
      "titulo": "Testes, qualidade, segurança, ética e LGPD",
      "horas": "10 horas"
    },
    {
      "titulo": "Desenvolvimento de projetos e preparação profissional",
      "horas": "10 horas"
    }
  ],
  "oratoria": [
    {
      "titulo": "Fundamentos da oratória e comunicação humana",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle do nervosismo, timidez, medo e ansiedade",
      "horas": "10 horas"
    },
    {
      "titulo": "Técnicas de voz, dicção, respiração e expressão verbal",
      "horas": "10 horas"
    },
    {
      "titulo": "Linguagem corporal, postura e presença profissional",
      "horas": "10 horas"
    },
    {
      "titulo": "Organização do pensamento, improvisação e discursos",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação assertiva, inteligência emocional e persuasão",
      "horas": "10 horas"
    },
    {
      "titulo": "Storytelling, apresentações, palestras e treinamentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Oratória aplicada a entrevistas e ambientes empresariais",
      "horas": "10 horas"
    },
    {
      "titulo": "Oratória digital e inteligência artificial",
      "horas": "10 horas"
    },
    {
      "titulo": "Técnicas avançadas, desenvolvimento profissional e projeto final",
      "horas": "10 horas"
    }
  ],
  "lideranca-equipe": [
    {
      "titulo": "Fundamentos da liderança e gestão de pessoas",
      "horas": "10 horas"
    },
    {
      "titulo": "Estilos de liderança e perfis comportamentais",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência emocional e psicologia comportamental",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação, feedback e gestão de conflitos",
      "horas": "10 horas"
    },
    {
      "titulo": "Motivação, engajamento, cultura e clima organizacional",
      "horas": "10 horas"
    },
    {
      "titulo": "Recrutamento, seleção e desenvolvimento de talentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Treinamento, avaliação de desempenho e PDI",
      "horas": "10 horas"
    },
    {
      "titulo": "Equipes de alto desempenho, metas e produtividade",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação trabalhista, ética e responsabilidade",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão estratégica, People Analytics, Excel e IA",
      "horas": "10 horas"
    }
  ],
  "assistente-compras": [
    {
      "titulo": "Fundamentos do departamento de compras e suprimentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Solicitação de compras e planejamento de aquisições",
      "horas": "10 horas"
    },
    {
      "titulo": "Cadastro, homologação e avaliação de fornecedores",
      "horas": "10 horas"
    },
    {
      "titulo": "Cotação de preços e análise de propostas",
      "horas": "10 horas"
    },
    {
      "titulo": "Negociação comercial e relacionamento com fornecedores",
      "horas": "10 horas"
    },
    {
      "titulo": "Pedidos de compras, contratos e acompanhamento de entregas",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de estoque, logística e planejamento de materiais",
      "horas": "10 horas"
    },
    {
      "titulo": "Documentação fiscal, custos e controle financeiro",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel, sistemas ERP e indicadores de desempenho",
      "horas": "10 horas"
    },
    {
      "titulo": "Compras estratégicas, inteligência artificial, compliance e carreira",
      "horas": "10 horas"
    }
  ],
  "gerente": [
    {
      "titulo": "Fundamentos da administração e gestão empresarial",
      "horas": "10 horas"
    },
    {
      "titulo": "Liderança, gestão de equipes e inteligência emocional",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão de pessoas, recrutamento, treinamento e desempenho",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação assertiva, negociação e gestão de conflitos",
      "horas": "10 horas"
    },
    {
      "titulo": "Planejamento estratégico, metas e ferramentas de gestão",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão comercial, vendas, marketing e atendimento ao cliente",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão financeira, custos, orçamentos e resultados",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão operacional, estoques, compras e qualidade",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação trabalhista, ética, compliance e responsabilidade gerencial",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel gerencial, inteligência artificial, indicadores e desenvolvimento profissional",
      "horas": "10 horas"
    }
  ],
  "telemarketing": [
    {
      "titulo": "Fundamentos do telemarketing e rotinas profissionais",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação, oratória, dicção e atendimento humanizado",
      "horas": "10 horas"
    },
    {
      "titulo": "Telemarketing receptivo, SAC e resolução de problemas",
      "horas": "10 horas"
    },
    {
      "titulo": "Telemarketing ativo, prospecção, televendas e negociação",
      "horas": "10 horas"
    },
    {
      "titulo": "Informática, digitação, sistemas de atendimento e CRM",
      "horas": "10 horas"
    },
    {
      "titulo": "Cobrança, retenção e fidelização de clientes",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência emocional, estresse e gestão de conflitos",
      "horas": "10 horas"
    },
    {
      "titulo": "Metas, indicadores e monitoria de qualidade",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação, NR-17, consumidor, LGPD e segurança",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento digital, inteligência artificial e empregabilidade",
      "horas": "10 horas"
    }
  ],
  "auxiliar-faturamento": [
    {
      "titulo": "Fundamentos do faturamento e rotinas profissionais",
      "horas": "10 horas"
    },
    {
      "titulo": "Cadastro de clientes, produtos, serviços e pedidos de vendas",
      "horas": "10 horas"
    },
    {
      "titulo": "Documentos fiscais eletrônicos e interpretação de notas fiscais",
      "horas": "10 horas"
    },
    {
      "titulo": "Classificação fiscal: CFOP, NCM, CEST, CST e CSOSN",
      "horas": "10 horas"
    },
    {
      "titulo": "Tributação brasileira e cálculos aplicados ao faturamento",
      "horas": "10 horas"
    },
    {
      "titulo": "Emissão de notas fiscais na prática e utilização de sistemas ERP",
      "horas": "10 horas"
    },
    {
      "titulo": "Cancelamentos, devoluções, carta de correção e rejeições fiscais",
      "horas": "10 horas"
    },
    {
      "titulo": "Integração com estoque, logística, financeiro e contabilidade",
      "horas": "10 horas"
    },
    {
      "titulo": "Reforma Tributária, legislação fiscal, LGPD e controles internos",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel, inteligência artificial, empregabilidade e projeto final",
      "horas": "10 horas"
    }
  ],
  "lideranca-estacionamentos": [
    {
      "titulo": "Fundamentos da liderança no segmento de estacionamentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão de pessoas, perfis comportamentais e inteligência emocional",
      "horas": "10 horas"
    },
    {
      "titulo": "Comunicação assertiva, oratória, feedback e gestão de conflitos",
      "horas": "10 horas"
    },
    {
      "titulo": "Recrutamento, seleção, integração e treinamento de manobristas",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão operacional, escalas e organização de equipes",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança operacional, prevenção de acidentes e gestão de ocorrências",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento de excelência, gestão de clientes e contratos",
      "horas": "10 horas"
    },
    {
      "titulo": "Motivação, engajamento, avaliação de desempenho e formação de equipes",
      "horas": "10 horas"
    },
    {
      "titulo": "Legislação trabalhista, departamento pessoal, ética e segurança do trabalho",
      "horas": "10 horas"
    },
    {
      "titulo": "Indicadores de desempenho, controles do líder, inteligência artificial e gestão estratégica",
      "horas": "10 horas"
    }
  ],
  "marketing-digital": [
    {
      "titulo": "Fundamentos do marketing digital e comportamento do consumidor",
      "horas": "10 horas"
    },
    {
      "titulo": "Branding, identidade visual e posicionamento digital",
      "horas": "10 horas"
    },
    {
      "titulo": "Redes sociais e gestão profissional de social media",
      "horas": "10 horas"
    },
    {
      "titulo": "Marketing de conteúdo, Canva, CapCut e produção visual",
      "horas": "10 horas"
    },
    {
      "titulo": "Copywriting, persuasão, funil de vendas e WhatsApp Business",
      "horas": "10 horas"
    },
    {
      "titulo": "Tráfego orgânico, SEO, Google e marketing local",
      "horas": "10 horas"
    },
    {
      "titulo": "Tráfego pago, Meta Ads e Google Ads",
      "horas": "10 horas"
    },
    {
      "titulo": "E-commerce, marketplaces, e-mail marketing e automação",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência artificial aplicada ao marketing digital",
      "horas": "10 horas"
    },
    {
      "titulo": "Métricas, Excel, planejamento e empreendedorismo digital",
      "horas": "10 horas"
    }
  ],
  "auxiliar-escritorio": [
    {
      "titulo": "Introdução à profissão e funcionamento de um escritório",
      "horas": "10 horas"
    },
    {
      "titulo": "Organização de documentos, arquivos e protocolos",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento, comunicação empresarial e português profissional",
      "horas": "10 horas"
    },
    {
      "titulo": "Informática, digitação e Microsoft Word",
      "horas": "10 horas"
    },
    {
      "titulo": "Microsoft Excel e planilhas administrativas",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotinas administrativas, agendas, reuniões e controles internos",
      "horas": "10 horas"
    },
    {
      "titulo": "Rotinas financeiras, documentos fiscais e faturamento",
      "horas": "10 horas"
    },
    {
      "titulo": "Apoio ao RH, departamento pessoal e rotinas trabalhistas",
      "horas": "10 horas"
    },
    {
      "titulo": "Sistemas empresariais, inteligência artificial, ética e segurança",
      "horas": "10 horas"
    },
    {
      "titulo": "Produtividade, desenvolvimento profissional e preparação para o mercado de trabalho",
      "horas": "10 horas"
    }
  ],
  "gerente-posto": [
    {
      "titulo": "Introdução à gestão de postos de combustíveis",
      "horas": "10 horas"
    },
    {
      "titulo": "Liderança de equipes e gestão de pessoas",
      "horas": "10 horas"
    },
    {
      "titulo": "Departamento pessoal, escalas e legislação trabalhista",
      "horas": "10 horas"
    },
    {
      "titulo": "Combustíveis, controle de estoque e recebimento de produtos",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão financeira, fechamento de caixa e controle de resultados",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão comercial, vendas, atendimento e loja de conveniência",
      "horas": "10 horas"
    },
    {
      "titulo": "Compras, fornecedores, documentação fiscal e fiscalização",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança do trabalho, normas regulamentadoras e prevenção de acidentes",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão ambiental, manutenção, auditoria e procedimentos internos",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel, sistemas de gestão, inteligência artificial e desenvolvimento gerencial",
      "horas": "10 horas"
    }
  ],
  "gerente-supermercado": [
    {
      "titulo": "Introdução à gestão de supermercados",
      "horas": "10 horas"
    },
    {
      "titulo": "Liderança de equipes e gestão de pessoas",
      "horas": "10 horas"
    },
    {
      "titulo": "Departamento pessoal, escalas e legislação trabalhista",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão operacional dos setores do supermercado",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de estoque, inventários e prevenção de perdas",
      "horas": "10 horas"
    },
    {
      "titulo": "Compras, fornecedores, logística e documentação fiscal",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão financeira, fechamento de caixa e rentabilidade",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão comercial, merchandising, marketing e atendimento",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança alimentar, normas regulamentadoras, fiscalização e auditoria",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel, sistemas de gestão, inteligência artificial e gestão estratégica",
      "horas": "10 horas"
    }
  ],
  "recepcionista-hospitalar": [
    {
      "titulo": "Introdução à recepção hospitalar e organização dos serviços de saúde",
      "horas": "10 horas"
    },
    {
      "titulo": "Atendimento humanizado, comunicação e acolhimento ao paciente",
      "horas": "10 horas"
    },
    {
      "titulo": "Cadastro de pacientes, documentação e prontuários",
      "horas": "10 horas"
    },
    {
      "titulo": "Agendamento de consultas, exames e procedimentos",
      "horas": "10 horas"
    },
    {
      "titulo": "Convênios médicos, autorizações, guias TISS e terminologia TUSS",
      "horas": "10 horas"
    },
    {
      "titulo": "Recepção de pronto atendimento, internação, alta e transferência",
      "horas": "10 horas"
    },
    {
      "titulo": "Faturamento hospitalar, atendimento particular e controles financeiros",
      "horas": "10 horas"
    },
    {
      "titulo": "Informática, Excel e sistemas de gestão hospitalar",
      "horas": "10 horas"
    },
    {
      "titulo": "Ética, LGPD, biossegurança, segurança do paciente e legislação",
      "horas": "10 horas"
    },
    {
      "titulo": "Inteligência emocional, produtividade, inteligência artificial e mercado de trabalho",
      "horas": "10 horas"
    }
  ],
  "encarregado-limpeza": [
    {
      "titulo": "Introdução à profissão de encarregado de limpeza",
      "horas": "10 horas"
    },
    {
      "titulo": "Liderança de equipes e gestão de pessoas",
      "horas": "10 horas"
    },
    {
      "titulo": "Departamento pessoal, escalas e dimensionamento de equipes",
      "horas": "10 horas"
    },
    {
      "titulo": "Produtos químicos, materiais e técnicas de limpeza profissional",
      "horas": "10 horas"
    },
    {
      "titulo": "Equipamentos, máquinas e tratamento de superfícies",
      "horas": "10 horas"
    },
    {
      "titulo": "Planejamento operacional e higienização de diferentes ambientes",
      "horas": "10 horas"
    },
    {
      "titulo": "Segurança do trabalho, EPIs, normas regulamentadoras e biossegurança",
      "horas": "10 horas"
    },
    {
      "titulo": "Controle de materiais, estoque, custos e gestão de resíduos",
      "horas": "10 horas"
    },
    {
      "titulo": "Gestão de contratos, inspeção de qualidade e atendimento ao cliente",
      "horas": "10 horas"
    },
    {
      "titulo": "Excel, tecnologia, inteligência artificial e desenvolvimento profissional",
      "horas": "10 horas"
    }
  ]
};
