// Divisão de cada apostila em unidades de estudo (páginas do PDF, começando em 1).
// Gerado a partir do Sumário / cabeçalhos dos módulos das apostilas revisadas.
// Módulos longos são divididos em partes de até ~12 páginas, para o estudo não ficar cansativo.
// Se a apostila enviada tiver outro número de páginas, a plataforma divide em partes de ~8 páginas.
export interface UnidadeEstudo {
  titulo: string;
  de: number;
  ate: number;
  tipo: "intro" | "modulo" | "encerramento";
  horas?: string | null;
}

export const UNIDADES: Record<string, { paginas: number; unidades: UnidadeEstudo[] }> = {
 "apontador-obras": {
  "paginas": 82,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à Profissão de Apontador de Obras",
    "de": 9,
    "ate": 13,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 02 – A Construção Civil: Etapas, Serviços e Equipe da Obra",
    "de": 14,
    "ate": 18,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 03 – Ética, Postura e Comunicação no Canteiro de Obras",
    "de": 19,
    "ate": 23,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 04 – Matemática Aplicada à Obra",
    "de": 24,
    "ate": 28,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 05 – Noções de Leitura e Interpretação de Projetos",
    "de": 29,
    "ate": 33,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 06 – Apontamento de Mão de Obra e Controle de Frequência",
    "de": 34,
    "ate": 38,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 07 – Noções de Legislação Trabalhista para o Apontador",
    "de": 39,
    "ate": 43,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 08 – Controle de Materiais, Recebimento e Almoxarifado",
    "de": 44,
    "ate": 48,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 09 – Controle de Equipamentos, Máquinas e Ferramentas",
    "de": 49,
    "ate": 52,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 10 – Medição de Serviços e Apropriação de Custos",
    "de": 53,
    "ate": 57,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 11 – Diário de Obra, Relatórios e Registros",
    "de": 58,
    "ate": 62,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 12 – Segurança do Trabalho na Construção Civil",
    "de": 63,
    "ate": 67,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 13 – Informática e Planilhas Aplicadas ao Apontamento",
    "de": 68,
    "ate": 72,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 14 – Meio Ambiente, Resíduos e Organização do Canteiro",
    "de": 73,
    "ate": 76,
    "tipo": "modulo",
    "horas": "4 horas"
   },
   {
    "titulo": "Módulo 15 – Preparação para o Mercado de Trabalho",
    "de": 77,
    "ate": 81,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 82,
    "ate": 82,
    "tipo": "encerramento"
   }
  ]
 },
 "assistente-contabil": {
  "paginas": 118,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à Contabilidade",
    "de": 9,
    "ate": 19,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Princípios e Fundamentos Contábeis",
    "de": 20,
    "ate": 29,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Plano de Contas e Lançamentos Contábeis",
    "de": 30,
    "ate": 39,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Escrituração Contábil",
    "de": 40,
    "ate": 50,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Rotinas do Departamento Contábil",
    "de": 51,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Noções de Contabilidade Fiscal e Tributária",
    "de": 61,
    "ate": 73,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Contabilidade Aplicada à Folha de Pagamento",
    "de": 74,
    "ate": 82,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Demonstrações Contábeis",
    "de": 83,
    "ate": 92,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Excel e Sistemas Contábeis",
    "de": 93,
    "ate": 102,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Prática Profissional do Assistente Contábil",
    "de": 103,
    "ate": 115,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 116,
    "ate": 118,
    "tipo": "encerramento"
   }
  ]
 },
 "assistente-dp": {
  "paginas": 82,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução ao Departamento Pessoal",
    "de": 9,
    "ate": 13,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 02 – Fundamentos da Legislação Trabalhista",
    "de": 14,
    "ate": 18,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 03 – Ética, Sigilo, LGPD e Atendimento ao Colaborador",
    "de": 19,
    "ate": 23,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 04 – Matemática e Planilhas Aplicadas ao DP",
    "de": 24,
    "ate": 28,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 05 – Admissão de Funcionários",
    "de": 29,
    "ate": 34,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 06 – Contratos de Trabalho e Alterações Contratuais",
    "de": 35,
    "ate": 39,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 07 – eSocial, DCTFWeb e FGTS Digital",
    "de": 40,
    "ate": 44,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 08 – Jornada de Trabalho e Controle de Ponto",
    "de": 45,
    "ate": 49,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 09 – Folha de Pagamento: Salário e Proventos",
    "de": 50,
    "ate": 53,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 10 – Descontos, Encargos e Tributos sobre a Folha",
    "de": 54,
    "ate": 58,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 11 – Férias",
    "de": 59,
    "ate": 62,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 12 – 13º Salário e Benefícios",
    "de": 63,
    "ate": 66,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 13 – Afastamentos, Licenças e Estabilidades",
    "de": 67,
    "ate": 71,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 14 – Rescisão do Contrato de Trabalho",
    "de": 72,
    "ate": 76,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 15 – Rotinas do DP, Saúde e Segurança e Mercado de Trabalho",
    "de": 77,
    "ate": 81,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 82,
    "ate": 82,
    "tipo": "encerramento"
   }
  ]
 },
 "assistente-financeiro": {
  "paginas": 87,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 5,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos e organização financeira",
    "de": 6,
    "ate": 14,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Matemática financeira aplicada",
    "de": 15,
    "ate": 21,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Contas a pagar",
    "de": 22,
    "ate": 29,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Contas a receber e cobrança",
    "de": 30,
    "ate": 36,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Fluxo de caixa",
    "de": 37,
    "ate": 44,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Conciliação bancária",
    "de": 45,
    "ate": 52,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Documentos e controles",
    "de": 53,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Excel aplicado ao financeiro",
    "de": 61,
    "ate": 68,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Orçamento e indicadores",
    "de": 69,
    "ate": 76,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Simulações e rotina profissional",
    "de": 77,
    "ate": 87,
    "tipo": "modulo",
    "horas": "10 horas"
   }
  ]
 },
 "assistente-rh": {
  "paginas": 67,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da Gestão de Pessoas",
    "de": 9,
    "ate": 14,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Comunicação, Ética e LGPD no RH",
    "de": 15,
    "ate": 20,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Recrutamento",
    "de": 21,
    "ate": 26,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Seleção e Entrevistas",
    "de": 27,
    "ate": 32,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Admissão e Contratos de Trabalho",
    "de": 33,
    "ate": 38,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Legislação Trabalhista e Jornada de Trabalho",
    "de": 39,
    "ate": 44,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Departamento Pessoal e Controle de Ponto",
    "de": 45,
    "ate": 50,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Folha de Pagamento, Encargos e Benefícios",
    "de": 51,
    "ate": 55,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Férias, 13º Salário, Afastamentos e Rescisão",
    "de": 56,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Treinamento, Desempenho, Indicadores e Rotina Profissional",
    "de": 61,
    "ate": 66,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 67,
    "ate": 67,
    "tipo": "encerramento"
   }
  ]
 },
 "atendimento-cliente": {
  "paginas": 57,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 6,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do Atendimento de Excelência",
    "de": 7,
    "ate": 9,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Perfil, Necessidades e Comportamento do Cliente",
    "de": 10,
    "ate": 12,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Comunicação Profissional e Linguagem Positiva",
    "de": 13,
    "ate": 15,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 04 – Escuta Ativa, Empatia e Inteligência Emocional",
    "de": 16,
    "ate": 18,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 05 – Atendimento Presencial",
    "de": 19,
    "ate": 21,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 06 – Telefone, WhatsApp, Chat, E-mail e Redes Sociais",
    "de": 22,
    "ate": 24,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 07 – Experiência e Jornada do Cliente",
    "de": 25,
    "ate": 27,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Reclamações, Conflitos e Clientes Difíceis",
    "de": 28,
    "ate": 30,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Solução de Problemas e Tomada de Decisão",
    "de": 31,
    "ate": 33,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Vendas, Fidelização e Pós-venda",
    "de": 34,
    "ate": 36,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 11 – Qualidade, Indicadores e Melhoria Contínua",
    "de": 37,
    "ate": 39,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 12 – Ética, Privacidade, LGPD e Atendimento Inclusivo",
    "de": 40,
    "ate": 42,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 13 – Rotinas, Scripts e Padronização",
    "de": 43,
    "ate": 45,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 14 – Prática Profissional e Estudos de Caso",
    "de": 46,
    "ate": 57,
    "tipo": "modulo"
   }
  ]
 },
 "auxiliar-administrativo": {
  "paginas": 39,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 6,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – A profissão de Auxiliar Administrativo",
    "de": 7,
    "ate": 7,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 02 – Estrutura da empresa e relacionamento entre setores",
    "de": 8,
    "ate": 8,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 03 – Organização da rotina e gestão de prioridades",
    "de": 9,
    "ate": 10,
    "tipo": "modulo",
    "horas": "4 horas"
   },
   {
    "titulo": "Módulo 04 – Documentos, protocolo, arquivo e correspondências",
    "de": 11,
    "ate": 12,
    "tipo": "modulo",
    "horas": "4 horas"
   },
   {
    "titulo": "Módulo 05 – Atendimento ao público, clientes e fornecedores",
    "de": 13,
    "ate": 14,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 06 – Comunicação empresarial na rotina administrativa",
    "de": 15,
    "ate": 16,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 07 – Agenda, reuniões, compromissos e apoio à gestão",
    "de": 17,
    "ate": 18,
    "tipo": "modulo",
    "horas": "2 horas"
   },
   {
    "titulo": "Módulo 08 – Rotinas financeiras administrativas",
    "de": 19,
    "ate": 20,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 09 – Compras, cotações e relacionamento com fornecedores",
    "de": 21,
    "ate": 22,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 10 – Estoque, materiais e patrimônio",
    "de": 23,
    "ate": 24,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 11 – Cadastros e atualização de informações",
    "de": 25,
    "ate": 25,
    "tipo": "modulo",
    "horas": "2 horas"
   },
   {
    "titulo": "Módulo 12 – Apoio ao RH e Departamento Pessoal",
    "de": 26,
    "ate": 27,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 13 – Ética, sigilo, proteção de informações e postura",
    "de": 28,
    "ate": 29,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 14 – Resolução de problemas, conflitos e imprevistos",
    "de": 30,
    "ate": 30,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Módulo 15 – Qualidade, produtividade e melhoria das rotinas",
    "de": 31,
    "ate": 31,
    "tipo": "modulo",
    "horas": "2 horas"
   },
   {
    "titulo": "Módulo 16 – Simulações completas da função",
    "de": 32,
    "ate": 33,
    "tipo": "modulo",
    "horas": "4 horas"
   },
   {
    "titulo": "Módulo 17 – Preparação para atuar na função e revisão final",
    "de": 34,
    "ate": 35,
    "tipo": "modulo",
    "horas": "2 horas"
   },
   {
    "titulo": "Caderno de casos práticos e revisão geral",
    "de": 36,
    "ate": 39,
    "tipo": "encerramento"
   }
  ]
 },
 "auxiliar-ecommerce": {
  "paginas": 135,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 11,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do Comércio Eletrônico",
    "de": 12,
    "ate": 22,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Plataformas de E-commerce e Marketplaces",
    "de": 23,
    "ate": 33,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Cadastro de Produtos, Catálogos e Anúncios",
    "de": 34,
    "ate": 44,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Atendimento Digital, Vendas e Negociação",
    "de": 45,
    "ate": 56,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Gerenciamento de Pedidos e Sistemas ERP",
    "de": 57,
    "ate": 66,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Controle de Estoque, Logística e Expedição",
    "de": 67,
    "ate": 77,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Marketing Digital e Estratégias de Vendas On-line",
    "de": 78,
    "ate": 87,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Inteligência Artificial e Ferramentas Digitais Aplicadas ao E-commerce",
    "de": 88,
    "ate": 97,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Excel, Precificação e Indicadores de Desempenho",
    "de": 98,
    "ate": 109,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Legislação, Segurança Digital e Prática Profissional + Projeto Prático Final (parte 1 de 2)",
    "de": 110,
    "ate": 121,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Legislação, Segurança Digital e Prática Profissional + Projeto Prático Final (parte 2 de 2)",
    "de": 122,
    "ate": 132,
    "tipo": "modulo"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 133,
    "ate": 135,
    "tipo": "encerramento"
   }
  ]
 },
 "auxiliar-farmacia": {
  "paginas": 86,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à Profissão de Auxiliar de Farmácia",
    "de": 9,
    "ate": 17,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Noções de Anatomia e Fisiologia Humana",
    "de": 18,
    "ate": 24,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Introdução à Farmacologia",
    "de": 25,
    "ate": 31,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Classificação e Identificação de Medicamentos",
    "de": 32,
    "ate": 39,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Atendimento ao Cliente em Farmácias",
    "de": 40,
    "ate": 46,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Organização e Armazenamento de Medicamentos",
    "de": 47,
    "ate": 53,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Controle de Estoque e Rotinas Administrativas",
    "de": 54,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Legislação Farmacêutica e Vigilância Sanitária",
    "de": 61,
    "ate": 68,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Biossegurança e Segurança no Ambiente Farmacêutico",
    "de": 69,
    "ate": 76,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Prática Profissional do Auxiliar de Farmácia",
    "de": 77,
    "ate": 84,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 85,
    "ate": 86,
    "tipo": "encerramento"
   }
  ]
 },
 "auxiliar-logistica": {
  "paginas": 74,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 6,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à Logística e Cadeia de Suprimentos",
    "de": 7,
    "ate": 10,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Processos e Fluxos Logísticos",
    "de": 11,
    "ate": 15,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Recebimento e Conferência",
    "de": 16,
    "ate": 19,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 04 – Gestão e Controle de Estoques",
    "de": 20,
    "ate": 24,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 05 – Inventário",
    "de": 25,
    "ate": 28,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 06 – Armazenagem e Endereçamento",
    "de": 29,
    "ate": 32,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 07 – Movimentação de Materiais e Segurança",
    "de": 33,
    "ate": 36,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Picking, Packing e Expedição",
    "de": 37,
    "ate": 40,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Transporte e Distribuição",
    "de": 41,
    "ate": 44,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Documentos e Registros",
    "de": 45,
    "ate": 48,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 11 – Sistemas e Tecnologia",
    "de": 49,
    "ate": 52,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 12 – Logística Reversa e Sustentabilidade",
    "de": 53,
    "ate": 56,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 13 – Indicadores, Qualidade e Melhoria Contínua",
    "de": 57,
    "ate": 60,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 14 – Comunicação, Ética e Empregabilidade",
    "de": 61,
    "ate": 74,
    "tipo": "modulo"
   }
  ]
 },
 "cuidador-idosos": {
  "paginas": 37,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 5,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão de cuidador",
    "de": 6,
    "ate": 8,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Envelhecimento e necessidades da pessoa idosa",
    "de": 9,
    "ate": 11,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Ética, direitos e cuidado humanizado",
    "de": 12,
    "ate": 14,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 04 – Higiene, banho e cuidados com a pele",
    "de": 15,
    "ate": 17,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 05 – Alimentação, hidratação e nutrição",
    "de": 18,
    "ate": 20,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 06 – Mobilidade, posicionamento e prevenção de quedas",
    "de": 21,
    "ate": 23,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 07 – Condições de saúde comuns na velhice",
    "de": 24,
    "ate": 26,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Medicamentos e acompanhamento da saúde",
    "de": 27,
    "ate": 29,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Primeiros socorros e emergências",
    "de": 30,
    "ate": 32,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Saúde emocional e comunicação",
    "de": 33,
    "ate": 34,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 11 – Cuidados domiciliares, rotina e registros",
    "de": 35,
    "ate": 37,
    "tipo": "modulo"
   }
  ]
 },
 "excel": {
  "paginas": 113,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução ao Microsoft Excel",
    "de": 9,
    "ate": 19,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Formatação e Organização de Planilhas",
    "de": 20,
    "ate": 30,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Cálculos e Fórmulas Básicas",
    "de": 31,
    "ate": 40,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Funções Essenciais do Excel",
    "de": 41,
    "ate": 50,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Organização e Tratamento de Dados",
    "de": 51,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Funções Intermediárias",
    "de": 61,
    "ate": 71,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Gráficos e Apresentação de Dados",
    "de": 72,
    "ate": 82,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Tabelas e Tabelas Dinâmicas",
    "de": 83,
    "ate": 92,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Excel Aplicado ao Mercado de Trabalho",
    "de": 93,
    "ate": 102,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Projeto Prático de Excel",
    "de": 103,
    "ate": 111,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 112,
    "ate": 113,
    "tipo": "encerramento"
   }
  ]
 },
 "garcom": {
  "paginas": 167,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 14,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão de garçom",
    "de": 15,
    "ate": 28,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Atendimento ao cliente, comunicação e inteligência emocional",
    "de": 29,
    "ate": 40,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Organização do salão, mise en place e montagem de mesas",
    "de": 41,
    "ate": 54,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Técnicas de serviço de alimentos e utilização de bandejas",
    "de": 55,
    "ate": 67,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Cardápios, gastronomia e conhecimento de alimentos",
    "de": 68,
    "ate": 79,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Serviço de bebidas, cafés e noções de vinhos",
    "de": 80,
    "ate": 91,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Higiene, segurança alimentar e prevenção de acidentes",
    "de": 92,
    "ate": 103,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Técnicas de vendas, comandas, sistemas e fechamento de contas (parte 1 de 2)",
    "de": 104,
    "ate": 111,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Técnicas de vendas, comandas, sistemas e fechamento de contas (parte 2 de 2)",
    "de": 112,
    "ate": 118,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Etiqueta profissional, hotelaria, buffets e eventos",
    "de": 119,
    "ate": 129,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Rotina profissional, legislação e preparação para o mercado de trabalho (com Projeto Prático Final) (parte 1 de 3)",
    "de": 130,
    "ate": 141,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Rotina profissional, legislação e preparação para o mercado de trabalho (com Projeto Prático Final) (parte 2 de 3)",
    "de": 142,
    "ate": 153,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Rotina profissional, legislação e preparação para o mercado de trabalho (com Projeto Prático Final) (parte 3 de 3)",
    "de": 154,
    "ate": 164,
    "tipo": "modulo"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 165,
    "ate": 167,
    "tipo": "encerramento"
   }
  ]
 },
 "manobrista": {
  "paginas": 161,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 12,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão de manobrista e controlador de estacionamento",
    "de": 13,
    "ate": 25,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Atendimento ao cliente, comunicação e inteligência emocional (parte 1 de 2)",
    "de": 26,
    "ate": 33,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Atendimento ao cliente, comunicação e inteligência emocional (parte 2 de 2)",
    "de": 34,
    "ate": 41,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Conhecimentos automotivos e identificação de veículos",
    "de": 42,
    "ate": 54,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Veículos manuais, automáticos, híbridos e elétricos",
    "de": 55,
    "ate": 66,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Técnicas de manobra, estacionamento e direção defensiva",
    "de": 67,
    "ate": 79,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Recebimento, vistoria, controle de chaves e entrega de veículos",
    "de": 80,
    "ate": 92,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Controle operacional de estacionamentos, sistemas e tecnologia",
    "de": 93,
    "ate": 104,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Operação de caixa, cobranças, tickets e controles financeiros",
    "de": 105,
    "ate": 116,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Segurança, prevenção de acidentes, legislação e responsabilidade profissional",
    "de": 117,
    "ate": 129,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Rotina profissional, inteligência artificial e preparação para o mercado de trabalho (parte 1 de 3)",
    "de": 130,
    "ate": 139,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Rotina profissional, inteligência artificial e preparação para o mercado de trabalho (parte 2 de 3)",
    "de": 140,
    "ate": 149,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Rotina profissional, inteligência artificial e preparação para o mercado de trabalho (parte 3 de 3)",
    "de": 150,
    "ate": 159,
    "tipo": "modulo"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 160,
    "ate": 161,
    "tipo": "encerramento"
   }
  ]
 },
 "operador-caixa": {
  "paginas": 56,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 7,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Profissão e ambiente de trabalho",
    "de": 8,
    "ate": 11,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Atendimento ao cliente",
    "de": 12,
    "ate": 16,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Matemática comercial aplicada",
    "de": 17,
    "ate": 22,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 04 – Equipamentos, PDV e registro de vendas",
    "de": 23,
    "ate": 27,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 05 – Meios de pagamento",
    "de": 28,
    "ate": 31,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 06 – Abertura, sangria, suprimento e fechamento",
    "de": 32,
    "ate": 36,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 07 – Fiscal, documentos e noções de defesa do consumidor",
    "de": 37,
    "ate": 40,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Prevenção de perdas, fraudes e segurança",
    "de": 41,
    "ate": 44,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Ética, dados e trabalho em equipe",
    "de": 45,
    "ate": 48,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Empregabilidade e prática profissional",
    "de": 49,
    "ate": 56,
    "tipo": "modulo"
   }
  ]
 },
 "porteiro": {
  "paginas": 51,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 6,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Profissão e responsabilidades",
    "de": 7,
    "ate": 10,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 02 – Ética e postura profissional",
    "de": 11,
    "ate": 13,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 03 – Comunicação e atendimento",
    "de": 14,
    "ate": 16,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 04 – Controle de acesso de pessoas",
    "de": 17,
    "ate": 19,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 05 – Controle de veículos",
    "de": 20,
    "ate": 22,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 06 – Encomendas e correspondências",
    "de": 23,
    "ate": 24,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 07 – Registros e passagem de turno",
    "de": 25,
    "ate": 27,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 08 – Equipamentos de portaria",
    "de": 28,
    "ate": 30,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 09 – Prevenção e percepção de riscos",
    "de": 31,
    "ate": 33,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 10 – Emergências e evacuação",
    "de": 34,
    "ate": 36,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 11 – Noções de primeiros socorros",
    "de": 37,
    "ate": 39,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 12 – Proteção de dados e LGPD",
    "de": 40,
    "ate": 42,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 13 – Rotinas em condomínios e empresas",
    "de": 43,
    "ate": 45,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 14 – Situações difíceis e resolução de conflitos",
    "de": 46,
    "ate": 47,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 15 – Empregabilidade e prática integrada",
    "de": 48,
    "ate": 51,
    "tipo": "modulo",
    "horas": "5 horas"
   }
  ]
 },
 "recepcionista": {
  "paginas": 91,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à Profissão de Recepcionista",
    "de": 9,
    "ate": 14,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 02 – Ética, Postura e Apresentação Profissional",
    "de": 15,
    "ate": 19,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 03 – Atendimento ao Público e Excelência no Atendimento",
    "de": 20,
    "ate": 25,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Comunicação Verbal, Escrita e Corporal",
    "de": 26,
    "ate": 32,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 05 – Atendimento Telefônico e Comunicação Digital",
    "de": 33,
    "ate": 38,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 06 – Técnicas de Recepção e Acolhimento de Visitantes",
    "de": 39,
    "ate": 43,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 07 – Organização de Agendas e Compromissos",
    "de": 44,
    "ate": 48,
    "tipo": "modulo",
    "horas": "7 horas"
   },
   {
    "titulo": "Módulo 08 – Rotinas Administrativas e Organização de Documentos",
    "de": 49,
    "ate": 54,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 09 – Informática Aplicada à Recepção",
    "de": 55,
    "ate": 59,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 10 – Atendimento Humanizado, Inclusão e Acessibilidade",
    "de": 60,
    "ate": 65,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 11 – Gestão de Conflitos e Situações Difíceis",
    "de": 66,
    "ate": 70,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 12 – Recepção em Empresas, Clínicas, Hotéis e Consultórios",
    "de": 71,
    "ate": 75,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 13 – LGPD, Sigilo e Proteção de Informações",
    "de": 76,
    "ate": 80,
    "tipo": "modulo",
    "horas": "5 horas"
   },
   {
    "titulo": "Módulo 14 – Organização do Ambiente e Produtividade",
    "de": 81,
    "ate": 85,
    "tipo": "modulo",
    "horas": "4 horas"
   },
   {
    "titulo": "Módulo 15 – Preparação para o Mercado de Trabalho",
    "de": 86,
    "ate": 90,
    "tipo": "modulo",
    "horas": "3 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 91,
    "ate": 91,
    "tipo": "encerramento"
   }
  ]
 },
 "recrutamento-selecao": {
  "paginas": 77,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 7,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do Recrutamento e Seleção",
    "de": 8,
    "ate": 12,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Planejamento e alinhamento da vaga",
    "de": 13,
    "ate": 17,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Atração de talentos e divulgação",
    "de": 18,
    "ate": 22,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 04 – Triagem estratégica de currículos",
    "de": 23,
    "ate": 31,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 05 – Entrevistas: preparação e condução",
    "de": 32,
    "ate": 35,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 06 – Entrevista por competências e STAR",
    "de": 36,
    "ate": 39,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 07 – Avaliação técnica e ferramentas de seleção",
    "de": 40,
    "ate": 43,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – DISC aplicado ao processo seletivo",
    "de": 44,
    "ate": 47,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Diversidade, inclusão, vieses e acessibilidade",
    "de": 48,
    "ate": 51,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Ética, LGPD e tratamento de dados",
    "de": 52,
    "ate": 55,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 11 – Parecer profissional e decisão",
    "de": 56,
    "ate": 59,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 12 – Feedback, proposta e experiência do candidato",
    "de": 60,
    "ate": 62,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 13 – Indicadores e melhoria contínua",
    "de": 63,
    "ate": 66,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 14 – Recrutamento para diferentes níveis",
    "de": 67,
    "ate": 69,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 15 – Projeto prático de R&S",
    "de": 70,
    "ate": 77,
    "tipo": "modulo"
   }
  ]
 },
 "secretaria": {
  "paginas": 53,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – A Profissão de Secretária: Perfil, Atribuições e Ética",
    "de": 9,
    "ate": 13,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Comunicação Profissional e Atendimento ao Público",
    "de": 14,
    "ate": 18,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Redação Empresarial e Correspondências",
    "de": 19,
    "ate": 23,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Língua Portuguesa Aplicada ao Secretariado",
    "de": 24,
    "ate": 28,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Gestão de Agenda, Tempo e Prioridades",
    "de": 29,
    "ate": 32,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Organização de Reuniões, Eventos e Viagens",
    "de": 33,
    "ate": 36,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Arquivo, Gestão de Documentos e Proteção de Dados",
    "de": 37,
    "ate": 40,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Rotinas Administrativas e Noções Financeiras",
    "de": 41,
    "ate": 44,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Informática e Ferramentas Digitais para Secretaria",
    "de": 45,
    "ate": 48,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Etiqueta, Imagem Profissional e Carreira",
    "de": 49,
    "ate": 52,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 53,
    "ate": 53,
    "tipo": "encerramento"
   }
  ]
 },
 "suporte-ti": {
  "paginas": 217,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 13,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos de Tecnologia da Informação e Suporte Técnico",
    "de": 14,
    "ate": 25,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Hardware, Componentes e Manutenção de Computadores (parte 1 de 2)",
    "de": 26,
    "ate": 33,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 02 – Hardware, Componentes e Manutenção de Computadores (parte 2 de 2)",
    "de": 34,
    "ate": 40,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Sistemas Operacionais, Windows e Instalação de Softwares (parte 1 de 2)",
    "de": 41,
    "ate": 48,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 03 – Sistemas Operacionais, Windows e Instalação de Softwares (parte 2 de 2)",
    "de": 49,
    "ate": 55,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 04 – Redes de Computadores, Internet e Conectividade",
    "de": 56,
    "ate": 69,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Help Desk, Service Desk, ITIL e Gerenciamento de Chamados",
    "de": 70,
    "ate": 83,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Suporte Remoto, Ferramentas Corporativas e Atendimento ao Usuário",
    "de": 84,
    "ate": 97,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Segurança da Informação, Backup e Proteção de Dados",
    "de": 98,
    "ate": 109,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Diagnóstico e Resolução de Problemas Técnicos (parte 1 de 3)",
    "de": 110,
    "ate": 118,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Diagnóstico e Resolução de Problemas Técnicos (parte 2 de 3)",
    "de": 119,
    "ate": 127,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 08 – Diagnóstico e Resolução de Problemas Técnicos (parte 3 de 3)",
    "de": 128,
    "ate": 135,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 09 – Inteligência Artificial, Excel e Produtividade Aplicados ao Suporte Técnico",
    "de": 136,
    "ate": 148,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final) (parte 1 de 6)",
    "de": 149,
    "ate": 159,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final) (parte 2 de 6)",
    "de": 160,
    "ate": 170,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final) (parte 3 de 6)",
    "de": 171,
    "ate": 181,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final) (parte 4 de 6)",
    "de": 182,
    "ate": 192,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final) (parte 5 de 6)",
    "de": 193,
    "ate": 203,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Infraestrutura Corporativa, Rotina Profissional e Preparação para o Mercado de Trabalho (inclui Projeto Prático Final) (parte 6 de 6)",
    "de": 204,
    "ate": 214,
    "tipo": "modulo"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 215,
    "ate": 217,
    "tipo": "encerramento"
   }
  ]
 },
 "teste-disc": {
  "paginas": 104,
  "unidades": [
   {
    "titulo": "Apresentação e objetivos da formação",
    "de": 1,
    "ate": 7,
    "tipo": "intro"
   },
   {
    "titulo": "Sobre a Análise DISC, sua história e aplicações",
    "de": 8,
    "ate": 12,
    "tipo": "modulo"
   },
   {
    "titulo": "Os fatores DISC: Dominância, Influência, Estabilidade e Conformidade",
    "de": 13,
    "ate": 25,
    "tipo": "modulo"
   },
   {
    "titulo": "Leitura dos gráficos Natural e Ajustado",
    "de": 26,
    "ate": 35,
    "tipo": "modulo"
   },
   {
    "titulo": "Tipos de perfis, fatores altos e baixos e aplicação da análise",
    "de": 36,
    "ate": 42,
    "tipo": "modulo"
   },
   {
    "titulo": "Competências, descrição de cargo, motivadores e gerenciamento de perfis",
    "de": 43,
    "ate": 54,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo A – Fundamentos revisados, ética e LGPD",
    "de": 55,
    "ate": 58,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo B – Comunicação e adaptação por perfil",
    "de": 59,
    "ate": 61,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo C – Perfis combinados e perfis especiais",
    "de": 62,
    "ate": 64,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo D – DISC no recrutamento e seleção",
    "de": 65,
    "ate": 69,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo E – Liderança, equipes e conflitos",
    "de": 70,
    "ate": 72,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo F – Leitura de gráficos e estudos de caso",
    "de": 73,
    "ate": 76,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo G – Projeto final: parecer comportamental",
    "de": 77,
    "ate": 78,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo H – Revisão, simulado e glossário (parte 1 de 3)",
    "de": 79,
    "ate": 87,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo H – Revisão, simulado e glossário (parte 2 de 3)",
    "de": 88,
    "ate": 96,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo H – Revisão, simulado e glossário (parte 3 de 3)",
    "de": 97,
    "ate": 104,
    "tipo": "modulo"
   }
  ]
 },
 "vendedor": {
  "paginas": 152,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 11,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão de vendedor(a)",
    "de": 12,
    "ate": 23,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Comunicação, atendimento e inteligência emocional",
    "de": 24,
    "ate": 35,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Comportamento do consumidor e psicologia das vendas",
    "de": 36,
    "ate": 44,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Técnicas de vendas e prospecção de clientes",
    "de": 45,
    "ate": 56,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Negociação, objeções e fechamento de vendas",
    "de": 57,
    "ate": 69,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Vendas digitais, WhatsApp Business e redes sociais",
    "de": 70,
    "ate": 81,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Rotinas comerciais, sistemas CRM e organização de clientes",
    "de": 82,
    "ate": 91,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Metas, comissões, indicadores e Excel aplicado às vendas",
    "de": 92,
    "ate": 103,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Inteligência artificial, marketing e produtividade em vendas",
    "de": 104,
    "ate": 114,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Pós-venda, fidelização, legislação e prática profissional (inclui o projeto prático final) (parte 1 de 3)",
    "de": 115,
    "ate": 126,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Pós-venda, fidelização, legislação e prática profissional (inclui o projeto prático final) (parte 2 de 3)",
    "de": 127,
    "ate": 138,
    "tipo": "modulo"
   },
   {
    "titulo": "Módulo 10 – Pós-venda, fidelização, legislação e prática profissional (inclui o projeto prático final) (parte 3 de 3)",
    "de": 139,
    "ate": 149,
    "tipo": "modulo"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 150,
    "ate": 152,
    "tipo": "encerramento"
   }
  ]
 },
 "vigia": {
  "paginas": 82,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à Segurança Patrimonial",
    "de": 9,
    "ate": 15,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Legislação e Ética Profissional",
    "de": 16,
    "ate": 23,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Controle de Acesso e Identificação",
    "de": 24,
    "ate": 31,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Segurança de Instalações e Prevenção de Riscos",
    "de": 32,
    "ate": 38,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Monitoramento e Sistemas Eletrônicos",
    "de": 39,
    "ate": 45,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Comunicação e Atendimento Profissional",
    "de": 46,
    "ate": 52,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Prevenção de Conflitos e Gerenciamento de Riscos",
    "de": 53,
    "ate": 59,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Prevenção de Incêndios e Emergências",
    "de": 60,
    "ate": 66,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Primeiros Socorros e Segurança Pessoal",
    "de": 67,
    "ate": 72,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Rotinas Operacionais e Prática Profissional",
    "de": 73,
    "ate": 79,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 80,
    "ate": 82,
    "tipo": "encerramento"
   }
  ]
 },
 "word": {
  "paginas": 37,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 4,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Teclado e primeiros contatos",
    "de": 5,
    "ate": 8,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Abrindo e conhecendo o Word",
    "de": 9,
    "ate": 11,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Digitação e correção",
    "de": 12,
    "ate": 14,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Salvar e organizar arquivos",
    "de": 15,
    "ate": 17,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Formatação de letras",
    "de": 18,
    "ate": 21,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Parágrafos e organização",
    "de": 22,
    "ate": 24,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Páginas e documentos",
    "de": 25,
    "ate": 26,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Tabelas, imagens e elementos",
    "de": 27,
    "ate": 29,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Documentos profissionais",
    "de": 30,
    "ate": 32,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Recursos intermediários e projeto",
    "de": 33,
    "ate": 37,
    "tipo": "modulo",
    "horas": "10 horas"
   }
  ]
 },
 "frentista": {
  "paginas": 86,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 7,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão de frentista e rotina dos postos de combustíveis",
    "de": 8,
    "ate": 13,
    "tipo": "modulo",
    "horas": "8 horas"
   },
   {
    "titulo": "Módulo 02 – Tipos de combustíveis, produtos automotivos e conhecimentos sobre veículos",
    "de": 14,
    "ate": 19,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Operação de bombas abastecedoras e procedimentos de abastecimento",
    "de": 20,
    "ate": 25,
    "tipo": "modulo",
    "horas": "12 horas"
   },
   {
    "titulo": "Módulo 04 – NR-20: segurança e saúde no trabalho com inflamáveis e combustíveis",
    "de": 26,
    "ate": 32,
    "tipo": "modulo",
    "horas": "12 horas"
   },
   {
    "titulo": "Módulo 05 – NR-20, Anexo IV: exposição ocupacional ao benzeno",
    "de": 33,
    "ate": 38,
    "tipo": "modulo",
    "horas": "6 horas"
   },
   {
    "titulo": "Módulo 06 – NR-06, NR-01, NR-09, NR-07, NR-17 e segurança ocupacional",
    "de": 39,
    "ate": 45,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – NR-23, prevenção de incêndios, emergências e primeiros socorros",
    "de": 46,
    "ate": 51,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Atendimento ao cliente, vendas e inteligência emocional",
    "de": 52,
    "ate": 58,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Operação de caixa, cálculos de abastecimento e controles financeiros",
    "de": 59,
    "ate": 64,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Proteção ambiental, serviços automotivos, tecnologia e preparação profissional",
    "de": 65,
    "ate": 69,
    "tipo": "modulo",
    "horas": "12 horas"
   },
   {
    "titulo": "Projeto prático final e materiais complementares",
    "de": 70,
    "ate": 76,
    "tipo": "encerramento"
   },
   {
    "titulo": "Glossário, inglês aplicado e preparação para o mercado",
    "de": 77,
    "ate": 83,
    "tipo": "encerramento"
   },
   {
    "titulo": "Considerações finais e referências",
    "de": 84,
    "ate": 86,
    "tipo": "encerramento"
   }
  ]
 },
 "fiscal-loja": {
  "paginas": 161,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 13,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da profissão de fiscal de loja",
    "de": 14,
    "ate": 24,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Prevenção de perdas e proteção do patrimônio",
    "de": 25,
    "ate": 34,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Monitoramento eletrônico, CFTV e equipamentos de segurança",
    "de": 35,
    "ate": 42,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Fiscalização do ambiente comercial e controle de acesso",
    "de": 43,
    "ate": 49,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Identificação de irregularidades, comunicação de ocorrências e limites de abordagem",
    "de": 50,
    "ate": 64,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Controle de estoque, inventário, recebimento e movimentação de mercadorias",
    "de": 65,
    "ate": 75,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Fiscalização de caixas, operações comerciais e prevenção de fraudes",
    "de": 76,
    "ate": 82,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Atendimento ao cliente, inteligência emocional e gestão de conflitos",
    "de": 83,
    "ate": 91,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Legislação, ética, segurança do trabalho e procedimentos de emergência",
    "de": 92,
    "ate": 101,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Relatórios, indicadores, Excel, tecnologia e preparação profissional",
    "de": 102,
    "ate": 110,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e guias profissionais",
    "de": 111,
    "ate": 135,
    "tipo": "encerramento"
   },
   {
    "titulo": "Materiais complementares, glossário e inglês profissional",
    "de": 136,
    "ate": 152,
    "tipo": "encerramento"
   },
   {
    "titulo": "Preparação para o mercado, considerações finais e referências",
    "de": 153,
    "ate": 161,
    "tipo": "encerramento"
   }
  ]
 },
 "assistente-ia": {
  "paginas": 218,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 13,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da inteligência artificial e mercado de trabalho",
    "de": 14,
    "ate": 24,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Inteligência artificial generativa e ferramentas do mercado",
    "de": 25,
    "ate": 35,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Engenharia de prompts e comandos profissionais",
    "de": 36,
    "ate": 45,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Lógica de programação e Python aplicado à IA",
    "de": 46,
    "ate": 58,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Ciência de dados, preparação de dados e Machine Learning",
    "de": 59,
    "ate": 70,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – APIs, integração de sistemas e desenvolvimento de soluções",
    "de": 71,
    "ate": 82,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Chatbots, assistentes virtuais e agentes de inteligência artificial",
    "de": 83,
    "ate": 93,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Automação de processos, No-Code e Low-Code",
    "de": 94,
    "ate": 101,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Testes, qualidade, segurança, ética e LGPD",
    "de": 102,
    "ate": 111,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Desenvolvimento de projetos e preparação profissional",
    "de": 112,
    "ate": 119,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e materiais complementares",
    "de": 120,
    "ate": 132,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de ferramentas, prompts e Python",
    "de": 133,
    "ate": 170,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de testes, indicadores e aplicações por segmento",
    "de": 171,
    "ate": 196,
    "tipo": "encerramento"
   },
   {
    "titulo": "Glossário, inglês técnico, preparação para o mercado e considerações finais",
    "de": 197,
    "ate": 218,
    "tipo": "encerramento"
   }
  ]
 },
 "oratoria": {
  "paginas": 216,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da oratória e comunicação humana",
    "de": 9,
    "ate": 18,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Controle do nervosismo, timidez, medo e ansiedade",
    "de": 19,
    "ate": 29,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Técnicas de voz, dicção, respiração e expressão verbal",
    "de": 30,
    "ate": 41,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Linguagem corporal, postura e presença profissional",
    "de": 42,
    "ate": 49,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Organização do pensamento, improvisação e discursos",
    "de": 50,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Comunicação assertiva, inteligência emocional e persuasão",
    "de": 61,
    "ate": 75,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Storytelling, apresentações, palestras e treinamentos",
    "de": 76,
    "ate": 85,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Oratória aplicada a entrevistas e ambientes empresariais",
    "de": 86,
    "ate": 96,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Oratória digital e inteligência artificial",
    "de": 97,
    "ate": 103,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Técnicas avançadas, desenvolvimento profissional e projeto final",
    "de": 104,
    "ate": 109,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Programa de treinamento de 30 dias e guia de 100 exercícios",
    "de": 110,
    "ate": 139,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de dicção, improvisação, vocabulário e situações difíceis",
    "de": 140,
    "ate": 157,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de entrevistas, storytelling e inteligência artificial",
    "de": 158,
    "ate": 180,
    "tipo": "encerramento"
   },
   {
    "titulo": "Aplicações profissionais e materiais complementares",
    "de": 181,
    "ate": 204,
    "tipo": "encerramento"
   },
   {
    "titulo": "Projeto prático final, glossário, considerações finais e referências",
    "de": 205,
    "ate": 216,
    "tipo": "encerramento"
   }
  ]
 },
 "lideranca-equipe": {
  "paginas": 134,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 11,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da liderança e gestão de pessoas",
    "de": 12,
    "ate": 22,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Estilos de liderança e perfis comportamentais",
    "de": 23,
    "ate": 31,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Inteligência emocional e psicologia comportamental",
    "de": 32,
    "ate": 39,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Comunicação, feedback e gestão de conflitos",
    "de": 40,
    "ate": 51,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Motivação, engajamento, cultura e clima organizacional",
    "de": 52,
    "ate": 60,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Recrutamento, seleção e desenvolvimento de talentos",
    "de": 61,
    "ate": 68,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Treinamento, avaliação de desempenho e PDI",
    "de": 69,
    "ate": 77,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Equipes de alto desempenho, metas e produtividade",
    "de": 78,
    "ate": 87,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Legislação trabalhista, ética e responsabilidade",
    "de": 88,
    "ate": 95,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Gestão estratégica, People Analytics, Excel e IA",
    "de": 96,
    "ate": 103,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e guias de feedback, indicadores e IA",
    "de": 104,
    "ate": 114,
    "tipo": "encerramento"
   },
   {
    "titulo": "Materiais complementares, glossário e inglês corporativo",
    "de": 115,
    "ate": 124,
    "tipo": "encerramento"
   },
   {
    "titulo": "Preparação para o mercado, plano de 90 dias e considerações finais",
    "de": 125,
    "ate": 134,
    "tipo": "encerramento"
   }
  ]
 },
 "assistente-compras": {
  "paginas": 164,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 9,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do departamento de compras e suprimentos",
    "de": 10,
    "ate": 20,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Solicitação de compras e planejamento de aquisições",
    "de": 21,
    "ate": 28,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Cadastro, homologação e avaliação de fornecedores",
    "de": 29,
    "ate": 36,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Cotação de preços e análise de propostas",
    "de": 37,
    "ate": 45,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Negociação comercial e relacionamento com fornecedores",
    "de": 46,
    "ate": 57,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Pedidos de compras, contratos e acompanhamento de entregas",
    "de": 58,
    "ate": 65,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Controle de estoque, logística e planejamento de materiais",
    "de": 66,
    "ate": 75,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Documentação fiscal, custos e controle financeiro",
    "de": 76,
    "ate": 85,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Excel, sistemas ERP e indicadores de desempenho",
    "de": 86,
    "ate": 97,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Compras estratégicas, inteligência artificial, compliance e carreira",
    "de": 98,
    "ate": 105,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e materiais complementares",
    "de": 106,
    "ate": 113,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de e-mails, indicadores, ferramentas de gestão e IA",
    "de": 114,
    "ate": 149,
    "tipo": "encerramento"
   },
   {
    "titulo": "Glossário, inglês profissional, preparação para o mercado e considerações finais",
    "de": 150,
    "ate": 164,
    "tipo": "encerramento"
   }
  ]
 },
 "gerente": {
  "paginas": 173,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 15,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da administração e gestão empresarial",
    "de": 16,
    "ate": 26,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Liderança, gestão de equipes e inteligência emocional",
    "de": 27,
    "ate": 38,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Gestão de pessoas, recrutamento, treinamento e desempenho",
    "de": 39,
    "ate": 49,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Comunicação assertiva, negociação e gestão de conflitos",
    "de": 50,
    "ate": 61,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Planejamento estratégico, metas e ferramentas de gestão",
    "de": 62,
    "ate": 75,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Gestão comercial, vendas, marketing e atendimento ao cliente",
    "de": 76,
    "ate": 85,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Gestão financeira, custos, orçamentos e resultados",
    "de": 86,
    "ate": 99,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Gestão operacional, estoques, compras e qualidade",
    "de": 100,
    "ate": 109,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Legislação trabalhista, ética, compliance e responsabilidade gerencial",
    "de": 110,
    "ate": 120,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Excel gerencial, inteligência artificial, indicadores e desenvolvimento profissional",
    "de": 121,
    "ate": 129,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e materiais complementares",
    "de": 130,
    "ate": 139,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de indicadores gerenciais e inteligência artificial",
    "de": 140,
    "ate": 152,
    "tipo": "encerramento"
   },
   {
    "titulo": "Glossário, inglês corporativo, preparação para o mercado e considerações finais",
    "de": 153,
    "ate": 173,
    "tipo": "encerramento"
   }
  ]
 },
 "telemarketing": {
  "paginas": 210,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 10,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do telemarketing e rotinas profissionais",
    "de": 11,
    "ate": 21,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Comunicação, oratória, dicção e atendimento humanizado",
    "de": 22,
    "ate": 34,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Telemarketing receptivo, SAC e resolução de problemas",
    "de": 35,
    "ate": 48,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Telemarketing ativo, prospecção, televendas e negociação",
    "de": 49,
    "ate": 59,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Informática, digitação, sistemas de atendimento e CRM",
    "de": 60,
    "ate": 70,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Cobrança, retenção e fidelização de clientes",
    "de": 71,
    "ate": 81,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Inteligência emocional, estresse e gestão de conflitos",
    "de": 82,
    "ate": 89,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Metas, indicadores e monitoria de qualidade",
    "de": 90,
    "ate": 98,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Legislação, NR-17, consumidor, LGPD e segurança",
    "de": 99,
    "ate": 108,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Atendimento digital, inteligência artificial e empregabilidade",
    "de": 109,
    "ate": 114,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e guia de scripts",
    "de": 115,
    "ate": 146,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de objeções, comunicação, digitação, português, indicadores e IA",
    "de": 147,
    "ate": 181,
    "tipo": "encerramento"
   },
   {
    "titulo": "Entrevistas, simulações, currículos e treinamento de 30 dias",
    "de": 182,
    "ate": 194,
    "tipo": "encerramento"
   },
   {
    "titulo": "Materiais complementares, glossário, inglês e considerações finais",
    "de": 195,
    "ate": 210,
    "tipo": "encerramento"
   }
  ]
 },
 "auxiliar-faturamento": {
  "paginas": 210,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 10,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do faturamento e rotinas profissionais",
    "de": 11,
    "ate": 21,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Cadastro de clientes, produtos, serviços e pedidos de vendas",
    "de": 22,
    "ate": 29,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Documentos fiscais eletrônicos e interpretação de notas fiscais",
    "de": 30,
    "ate": 41,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Classificação fiscal: CFOP, NCM, CEST, CST e CSOSN",
    "de": 42,
    "ate": 55,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Tributação brasileira e cálculos aplicados ao faturamento",
    "de": 56,
    "ate": 67,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Emissão de notas fiscais na prática e utilização de sistemas ERP",
    "de": 68,
    "ate": 88,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Cancelamentos, devoluções, carta de correção e rejeições fiscais",
    "de": 89,
    "ate": 101,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Integração com estoque, logística, financeiro e contabilidade",
    "de": 102,
    "ate": 107,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Reforma Tributária, legislação fiscal, LGPD e controles internos",
    "de": 108,
    "ate": 114,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Excel, inteligência artificial, empregabilidade e projeto final",
    "de": 115,
    "ate": 124,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Como ler e conferir uma nota fiscal do zero",
    "de": 125,
    "ate": 133,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de cálculos, erros, comunicação, indicadores e IA",
    "de": 134,
    "ate": 178,
    "tipo": "encerramento"
   },
   {
    "titulo": "Entrevistas, simulados, currículos e programa de 30 dias",
    "de": 179,
    "ate": 192,
    "tipo": "encerramento"
   },
   {
    "titulo": "Projeto prático final, materiais complementares, glossário e considerações finais",
    "de": 193,
    "ate": 210,
    "tipo": "encerramento"
   }
  ]
 },
 "lideranca-estacionamentos": {
  "paginas": 151,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 9,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos da liderança no segmento de estacionamentos",
    "de": 10,
    "ate": 20,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Gestão de pessoas, perfis comportamentais e inteligência emocional",
    "de": 21,
    "ate": 28,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Comunicação assertiva, oratória, feedback e gestão de conflitos",
    "de": 29,
    "ate": 39,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Recrutamento, seleção, integração e treinamento de manobristas",
    "de": 40,
    "ate": 47,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Gestão operacional, escalas e organização de equipes",
    "de": 48,
    "ate": 55,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Segurança operacional, prevenção de acidentes e gestão de ocorrências",
    "de": 56,
    "ate": 64,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Atendimento de excelência, gestão de clientes e contratos",
    "de": 65,
    "ate": 71,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Motivação, engajamento, avaliação de desempenho e formação de equipes",
    "de": 72,
    "ate": 79,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Legislação trabalhista, departamento pessoal, ética e segurança do trabalho",
    "de": 80,
    "ate": 87,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Indicadores de desempenho, controles do líder, inteligência artificial e gestão estratégica",
    "de": 88,
    "ate": 95,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Guia prático de situações reais de liderança",
    "de": 96,
    "ate": 114,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de feedback, reuniões, indicadores e inteligência artificial",
    "de": 115,
    "ate": 131,
    "tipo": "encerramento"
   },
   {
    "titulo": "Modelos práticos, programa de 30 dias e plano de 90 dias",
    "de": 132,
    "ate": 139,
    "tipo": "encerramento"
   },
   {
    "titulo": "Projeto prático final, glossário, inglês e considerações finais",
    "de": 140,
    "ate": 151,
    "tipo": "encerramento"
   }
  ]
 },
 "marketing-digital": {
  "paginas": 207,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 10,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Fundamentos do marketing digital e comportamento do consumidor",
    "de": 11,
    "ate": 22,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Branding, identidade visual e posicionamento digital",
    "de": 23,
    "ate": 33,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Redes sociais e gestão profissional de social media",
    "de": 34,
    "ate": 42,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Marketing de conteúdo, Canva, CapCut e produção visual",
    "de": 43,
    "ate": 54,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Copywriting, persuasão, funil de vendas e WhatsApp Business",
    "de": 55,
    "ate": 66,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Tráfego orgânico, SEO, Google e marketing local",
    "de": 67,
    "ate": 75,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Tráfego pago, Meta Ads e Google Ads",
    "de": 76,
    "ate": 88,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – E-commerce, marketplaces, e-mail marketing e automação",
    "de": 89,
    "ate": 98,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Inteligência artificial aplicada ao marketing digital",
    "de": 99,
    "ate": 106,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Métricas, Excel, planejamento e empreendedorismo digital",
    "de": 107,
    "ate": 116,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Guias de conteúdo, calendários editoriais e copywriting",
    "de": 117,
    "ate": 147,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de Canva, CapCut, tráfego pago, métricas e IA",
    "de": 148,
    "ate": 173,
    "tipo": "encerramento"
   },
   {
    "titulo": "Prospecção, precificação, entrevistas, simulados e portfólio",
    "de": 174,
    "ate": 191,
    "tipo": "encerramento"
   },
   {
    "titulo": "Programa de 30 dias, projeto final, glossário e considerações finais",
    "de": 192,
    "ate": 207,
    "tipo": "encerramento"
   }
  ]
 },
 "auxiliar-escritorio": {
  "paginas": 321,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 13,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão e funcionamento de um escritório",
    "de": 14,
    "ate": 25,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Organização de documentos, arquivos e protocolos",
    "de": 26,
    "ate": 41,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Atendimento, comunicação empresarial e português profissional",
    "de": 42,
    "ate": 58,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Informática, digitação e Microsoft Word",
    "de": 59,
    "ate": 70,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Microsoft Excel e planilhas administrativas",
    "de": 71,
    "ate": 96,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Rotinas administrativas, agendas, reuniões e controles internos",
    "de": 97,
    "ate": 107,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Rotinas financeiras, documentos fiscais e faturamento",
    "de": 108,
    "ate": 121,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Apoio ao RH, departamento pessoal e rotinas trabalhistas",
    "de": 122,
    "ate": 131,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Sistemas empresariais, inteligência artificial, ética e segurança",
    "de": 132,
    "ate": 143,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Produtividade, desenvolvimento profissional e preparação para o mercado de trabalho",
    "de": 144,
    "ate": 154,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Manual de procedimentos internos e banco de documentos",
    "de": 155,
    "ate": 225,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de informática, português, matemática, comunicação e IA",
    "de": 226,
    "ate": 267,
    "tipo": "encerramento"
   },
   {
    "titulo": "Erros comuns, entrevistas, simulados e currículos",
    "de": 268,
    "ate": 291,
    "tipo": "encerramento"
   },
   {
    "titulo": "Programa de 30 dias, projeto final, glossário e considerações finais",
    "de": 292,
    "ate": 321,
    "tipo": "encerramento"
   }
  ]
 },
 "gerente-posto": {
  "paginas": 240,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 10,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à gestão de postos de combustíveis",
    "de": 11,
    "ate": 23,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Liderança de equipes e gestão de pessoas",
    "de": 24,
    "ate": 40,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Departamento pessoal, escalas e legislação trabalhista",
    "de": 41,
    "ate": 52,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Combustíveis, controle de estoque e recebimento de produtos",
    "de": 53,
    "ate": 67,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Gestão financeira, fechamento de caixa e controle de resultados",
    "de": 68,
    "ate": 79,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Gestão comercial, vendas, atendimento e loja de conveniência",
    "de": 80,
    "ate": 89,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Compras, fornecedores, documentação fiscal e fiscalização",
    "de": 90,
    "ate": 100,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Segurança do trabalho, normas regulamentadoras e prevenção de acidentes",
    "de": 101,
    "ate": 114,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Gestão ambiental, manutenção, auditoria e procedimentos internos",
    "de": 115,
    "ate": 126,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Excel, sistemas de gestão, inteligência artificial e desenvolvimento gerencial",
    "de": 127,
    "ate": 149,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Procedimentos operacionais, documentos e formulários",
    "de": 150,
    "ate": 182,
    "tipo": "encerramento"
   },
   {
    "titulo": "Gestão de frentistas, integração, matemática financeira e erros comuns",
    "de": 183,
    "ate": 199,
    "tipo": "encerramento"
   },
   {
    "titulo": "Inteligência artificial, entrevistas, simulados e currículos",
    "de": 200,
    "ate": 222,
    "tipo": "encerramento"
   },
   {
    "titulo": "Programa de 30 dias, plano de 90 dias, projeto final e glossário",
    "de": 223,
    "ate": 240,
    "tipo": "encerramento"
   }
  ]
 },
 "gerente-supermercado": {
  "paginas": 280,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 13,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à gestão de supermercados",
    "de": 14,
    "ate": 24,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Liderança de equipes e gestão de pessoas",
    "de": 25,
    "ate": 39,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Departamento pessoal, escalas e legislação trabalhista",
    "de": 40,
    "ate": 51,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Gestão operacional dos setores do supermercado",
    "de": 52,
    "ate": 65,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Controle de estoque, inventários e prevenção de perdas",
    "de": 66,
    "ate": 77,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Compras, fornecedores, logística e documentação fiscal",
    "de": 78,
    "ate": 91,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Gestão financeira, fechamento de caixa e rentabilidade",
    "de": 92,
    "ate": 101,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Gestão comercial, merchandising, marketing e atendimento",
    "de": 102,
    "ate": 112,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Segurança alimentar, normas regulamentadoras, fiscalização e auditoria",
    "de": 113,
    "ate": 128,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Excel, sistemas de gestão, inteligência artificial e gestão estratégica",
    "de": 129,
    "ate": 157,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e procedimentos operacionais",
    "de": 158,
    "ate": 179,
    "tipo": "encerramento"
   },
   {
    "titulo": "Gestão de encarregados, integração e banco de documentos",
    "de": 180,
    "ate": 203,
    "tipo": "encerramento"
   },
   {
    "titulo": "Matemática financeira, situações reais e inteligência artificial",
    "de": 204,
    "ate": 238,
    "tipo": "encerramento"
   },
   {
    "titulo": "Entrevistas, simulados, glossário e considerações finais",
    "de": 239,
    "ate": 280,
    "tipo": "encerramento"
   }
  ]
 },
 "recepcionista-hospitalar": {
  "paginas": 246,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 8,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à recepção hospitalar e organização dos serviços de saúde",
    "de": 9,
    "ate": 18,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Atendimento humanizado, comunicação e acolhimento ao paciente",
    "de": 19,
    "ate": 26,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Cadastro de pacientes, documentação e prontuários",
    "de": 27,
    "ate": 36,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Agendamento de consultas, exames e procedimentos",
    "de": 37,
    "ate": 45,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Convênios médicos, autorizações, guias TISS e terminologia TUSS",
    "de": 46,
    "ate": 59,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Recepção de pronto atendimento, internação, alta e transferência",
    "de": 60,
    "ate": 68,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Faturamento hospitalar, atendimento particular e controles financeiros",
    "de": 69,
    "ate": 77,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Informática, Excel e sistemas de gestão hospitalar",
    "de": 78,
    "ate": 91,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Ética, LGPD, biossegurança, segurança do paciente e legislação",
    "de": 92,
    "ate": 101,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Inteligência emocional, produtividade, inteligência artificial e mercado de trabalho",
    "de": 102,
    "ate": 108,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Procedimentos operacionais e banco de documentos hospitalares",
    "de": 109,
    "ate": 160,
    "tipo": "encerramento"
   },
   {
    "titulo": "Guias de especialidades, convênios, atendimento e erros comuns",
    "de": 161,
    "ate": 192,
    "tipo": "encerramento"
   },
   {
    "titulo": "Informática, português, matemática, IA, entrevistas e simulados",
    "de": 193,
    "ate": 216,
    "tipo": "encerramento"
   },
   {
    "titulo": "Currículos, programa de 30 dias, projeto final, glossário e considerações finais",
    "de": 217,
    "ate": 246,
    "tipo": "encerramento"
   }
  ]
 },
 "encarregado-limpeza": {
  "paginas": 223,
  "unidades": [
   {
    "titulo": "Apresentação do curso",
    "de": 1,
    "ate": 10,
    "tipo": "intro"
   },
   {
    "titulo": "Módulo 01 – Introdução à profissão de encarregado de limpeza",
    "de": 11,
    "ate": 21,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 02 – Liderança de equipes e gestão de pessoas",
    "de": 22,
    "ate": 35,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 03 – Departamento pessoal, escalas e dimensionamento de equipes",
    "de": 36,
    "ate": 47,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 04 – Produtos químicos, materiais e técnicas de limpeza profissional",
    "de": 48,
    "ate": 62,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 05 – Equipamentos, máquinas e tratamento de superfícies",
    "de": 63,
    "ate": 73,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 06 – Planejamento operacional e higienização de diferentes ambientes",
    "de": 74,
    "ate": 85,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 07 – Segurança do trabalho, EPIs, normas regulamentadoras e biossegurança",
    "de": 86,
    "ate": 96,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 08 – Controle de materiais, estoque, custos e gestão de resíduos",
    "de": 97,
    "ate": 105,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 09 – Gestão de contratos, inspeção de qualidade e atendimento ao cliente",
    "de": 106,
    "ate": 116,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Módulo 10 – Excel, tecnologia, inteligência artificial e desenvolvimento profissional",
    "de": 117,
    "ate": 135,
    "tipo": "modulo",
    "horas": "10 horas"
   },
   {
    "titulo": "Projeto prático final e manual de procedimentos (POPs)",
    "de": 136,
    "ate": 155,
    "tipo": "encerramento"
   },
   {
    "titulo": "Documentos e formulários, integração, DDS e matemática aplicada",
    "de": 156,
    "ate": 180,
    "tipo": "encerramento"
   },
   {
    "titulo": "Situações profissionais, guia de IA, entrevistas e testes simulados",
    "de": 181,
    "ate": 206,
    "tipo": "encerramento"
   },
   {
    "titulo": "Currículos, programa de 30 dias, plano de 90 dias, glossário e considerações finais",
    "de": 207,
    "ate": 223,
    "tipo": "encerramento"
   }
  ]
 }
};

export function unidadesDoCurso(slug: string, totalPaginas: number | null): UnidadeEstudo[] {
  const u = UNIDADES[slug];
  if (u && (!totalPaginas || u.paginas === totalPaginas)) return u.unidades;
  if (!totalPaginas) return [];
  // Apostila com poucas páginas a mais ou a menos (ex.: versão antiga): ajusta o mapa.
  if (u && Math.abs(u.paginas - totalPaginas) <= 4) {
    const lista = u.unidades.filter((x) => x.de <= totalPaginas).map((x) => ({ ...x }));
    if (lista.length) {
      lista[lista.length - 1].ate = totalPaginas;
      return lista;
    }
  }
  const brutas = Math.max(1, Math.round(totalPaginas / 8));
  const tam = Math.ceil(totalPaginas / brutas);
  const faixas: [number, number][] = [];
  for (let de = 1; de <= totalPaginas; de += tam) faixas.push([de, Math.min(totalPaginas, de + tam - 1)]);
  return faixas.map(([de, ate], i) => ({ titulo: `Parte ${i + 1} de ${faixas.length}`, de, ate, tipo: "modulo" as const }));
}

// ─────────────────────────────────────────────────────────────────────────────
// Estrutura de estudo: 5 módulos por curso.
// Cada aula é um capítulo inteiro da apostila (partes de um mesmo capítulo são
// juntadas de volta), e cada módulo reúne capítulos inteiros — assim nenhum
// módulo termina no meio de um assunto. A apresentação entra no 1º módulo e as
// considerações finais no último.
// ─────────────────────────────────────────────────────────────────────────────

export const TOTAL_MODULOS = 5;
const PARTE = /\s*\(parte \d+ de \d+\)\s*$/i;

/** Título do capítulo sem o "Módulo 03 – " da apostila. */
export function tituloAula(t: string): string {
  return t.replace(/^m[óo]dulo\s+\d+\s*[–—-]\s*/i, "").trim();
}

/** Aulas do curso: um capítulo inteiro da apostila por aula. */
export function aulasDoCurso(slug: string, totalPaginas: number | null): UnidadeEstudo[] {
  const out: UnidadeEstudo[] = [];
  for (const u of unidadesDoCurso(slug, totalPaginas)) {
    const base = u.titulo.replace(PARTE, "");
    const ult = out[out.length - 1];
    if (ult && PARTE.test(u.titulo) && ult.titulo === base && ult.ate + 1 === u.de) ult.ate = u.ate;
    else out.push({ ...u, titulo: base });
  }
  return out;
}

export interface ModuloCurso {
  numero: number;
  topicos: string[]; // títulos das aulas, na ordem
  aulas: number[]; // índices em aulasDoCurso()
  horas: number | null;
  paginas: number;
}

/** Divide as aulas em até 5 módulos com tamanho parecido, sem quebrar capítulos. */
export function modulosDoCurso(slug: string, totalPaginas: number | null, horasCurso?: number): ModuloCurso[] {
  const aulas = aulasDoCurso(slug, totalPaginas);
  if (!aulas.length) return [];
  const pag = (i: number) => aulas[i].ate - aulas[i].de + 1;

  // Blocos indivisíveis: a apresentação gruda no 1º capítulo e o encerramento no último.
  const blocos: number[][] = [];
  let pendente: number[] = [];
  aulas.forEach((a, i) => {
    if (a.tipo === "intro") { pendente.push(i); return; }
    if (a.tipo === "encerramento" && blocos.length) { blocos[blocos.length - 1].push(...pendente, i); pendente = []; return; }
    blocos.push([...pendente, i]);
    pendente = [];
  });
  if (pendente.length) {
    if (blocos.length) blocos[blocos.length - 1].push(...pendente);
    else blocos.push(pendente);
  }

  // Partição contígua em K grupos que minimiza o maior grupo (em páginas).
  const K = Math.min(TOTAL_MODULOS, blocos.length);
  const tam = blocos.map((b) => b.reduce((s, i) => s + pag(i), 0));
  const n = tam.length;
  const pre = [0];
  for (const t of tam) pre.push(pre[pre.length - 1] + t);
  const INF = Number.MAX_SAFE_INTEGER;
  const dp: number[][] = Array.from({ length: K + 1 }, () => Array(n + 1).fill(INF));
  const corte: number[][] = Array.from({ length: K + 1 }, () => Array(n + 1).fill(0));
  dp[0][0] = 0;
  for (let k = 1; k <= K; k++) {
    for (let j = k; j <= n; j++) {
      for (let i = k - 1; i < j; i++) {
        if (dp[k - 1][i] === INF) continue;
        const v = Math.max(dp[k - 1][i], pre[j] - pre[i]);
        if (v < dp[k][j]) { dp[k][j] = v; corte[k][j] = i; }
      }
    }
  }
  const limites: [number, number][] = [];
  let j = n;
  for (let k = K; k >= 1; k--) { const i = corte[k][j]; limites.unshift([i, j]); j = i; }

  const totalPag = aulas.reduce((s, _, i) => s + pag(i), 0);
  return limites.map(([i, f], m) => {
    const idx = blocos.slice(i, f).flat();
    const paginas = idx.reduce((s, x) => s + pag(x), 0);
    const hs = idx.filter((x) => aulas[x].tipo === "modulo").map((x) => parseInt(aulas[x].horas ?? "", 10));
    let horas: number | null = hs.length && hs.every((h) => h > 0) ? hs.reduce((a, b) => a + b, 0) : null;
    if (horas === null && horasCurso) horas = Math.max(1, Math.round((horasCurso * paginas) / totalPag));
    return { numero: m + 1, topicos: idx.map((x) => tituloAula(aulas[x].titulo)), aulas: idx, horas, paginas };
  });
}
