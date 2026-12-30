// Provas finais oficiais de cada curso.
// Conteúdo copiado dos formulários do Google Forms usados até então (um por curso).
// O gabarito (correctIndex, começando em 0) pode ser conferido e ajustado pelo
// painel admin em "Provas"; o ajuste feito no painel tem prioridade sobre este arquivo.

export interface QuestaoProva {
  question: string;
  options: string[];
  correctIndex: number;
}

/** Nota mínima para aprovação, em %. Mesma regra dos formulários: 6 acertos em 10. */
export const NOTA_MINIMA = 60;

export const PROVAS: Record<string, QuestaoProva[]> = {
  "assistente-contabil": [
    {
      "question": "Qual é o objeto de estudo da contabilidade?",
      "options": [
        "A publicidade da empresa",
        "O patrimônio das entidades",
        "A contratação de funcionários",
        "A produção industrial"
      ],
      "correctIndex": 1
    },
    {
      "question": "Pelo regime de competência, quando uma despesa deve ser reconhecida?",
      "options": [
        "Somente quando for paga",
        "Quando houver saldo bancário",
        "No período em que ocorrer",
        "Somente no encerramento anual"
      ],
      "correctIndex": 2
    },
    {
      "question": "No método das partidas dobradas, qual regra deve ser respeitada?",
      "options": [
        "O total de débitos deve ser igual ao total de créditos",
        "Todo lançamento deve ter apenas uma conta",
        "Os créditos devem superar os débitos",
        "Somente contas do ativo podem ser debitadas"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual livro contábil registra os fatos em ordem cronológica?",
      "options": [
        "Livro de Inventário",
        "Livro Caixa",
        "Livro Razão",
        "Livro Diário"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual é a finalidade da conciliação bancária?",
      "options": [
        "Definir o salário dos funcionários",
        "Comparar os registros contábeis com o extrato bancário e identificar diferenças",
        "Calcular o preço de venda",
        "Substituir o arquivamento de documentos"
      ],
      "correctIndex": 1
    },
    {
      "question": "No Simples Nacional, qual documento é utilizado para recolher diversos tributos de forma unificada?",
      "options": [
        "DAS",
        "Holerite",
        "Balanço Patrimonial",
        "Livro Razão"
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma folha apresenta salários de R$ 12.000,00. Qual é a provisão mensal de 13º salário, considerando 1/12?",
      "options": [
        "R$ 120",
        "R$ 600",
        "R$ 1.000",
        "R$ 12.000"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual demonstração apresenta ativos, passivos e patrimônio líquido em determinada data?",
      "options": [
        "Demonstração do Resultado do Exercício",
        "Fluxo de Caixa projetado",
        "Relatório de vendas",
        "Balanço Patrimonial"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual fórmula do Excel soma os valores das células C2 até C10?",
      "options": [
        "=MÉDIA(C2:C10)",
        "=SOMA(C2:C10)",
        "=MÁXIMO(C2:C10)",
        "=CONT.NÚM(C2:C10)"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao identificar diferença entre o extrato bancário e a contabilidade, o assistente contábil deve:",
      "options": [
        "Investigar a diferença, conferir os documentos e comunicar ao responsável",
        "Alterar o saldo sem documento",
        "Ignorar a diferença se for pequena",
        "Apagar o lançamento anterior"
      ],
      "correctIndex": 0
    }
  ],
  "assistente-rh": [
    {
      "question": "Qual é uma responsabilidade do Assistente de RH?",
      "options": [
        "Aprovar demissões sem autorização",
        "Organizar documentos e apoiar rotinas de pessoal",
        "Definir sozinho aumentos salariais",
        "Aplicar punições sem aprovação"
      ],
      "correctIndex": 1
    },
    {
      "question": "Segundo a LGPD, como o RH deve tratar dados pessoais dos colaboradores?",
      "options": [
        "Compartilhar dados livremente com gestores",
        "Guardar documentos sem controle de acesso",
        "Coletar apenas o necessário e restringir o acesso",
        "Enviar documentos por aplicativos pessoais"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual documento formaliza a solicitação de abertura de uma vaga?",
      "options": [
        "Requisição de pessoal",
        "Holerite",
        "Aviso de férias",
        "Termo de rescisão"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual técnica de seleção permite investigar experiências e comportamentos anteriores do candidato?",
      "options": [
        "Sorteio entre candidatos",
        "Entrevista por competências",
        "Consulta apenas ao currículo",
        "Escolha por indicação pessoal"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual é a finalidade do checklist de admissão?",
      "options": [
        "Substituir o exame admissional",
        "Eliminar o registro no eSocial",
        "Definir o salário sem aprovação",
        "Conferir documentos e informações necessários à contratação"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual documento estabelece condições negociadas entre sindicatos de empregados e de empresas de uma categoria?",
      "options": [
        "Currículo profissional",
        "Organograma",
        "Convenção Coletiva de Trabalho",
        "Ficha de entrevista"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual atividade integra a rotina mensal do Departamento Pessoal?",
      "options": [
        "Fechar o ponto e conferir ocorrências para a folha",
        "Escolher sozinho o diretor da empresa",
        "Divulgar salários individuais aos colegas",
        "Dispensar o arquivamento de documentos"
      ],
      "correctIndex": 0
    },
    {
      "question": "Um colaborador tem R$ 2.300,00 de proventos e R$ 1.110,00 de descontos. Qual é o salário líquido?",
      "options": [
        "R$ 3.410",
        "R$ 2.300",
        "R$ 1.110",
        "R$ 1.190"
      ],
      "correctIndex": 3
    },
    {
      "question": "Segundo a apostila, qual adicional é acrescido à remuneração das férias?",
      "options": [
        "Um quarto do salário",
        "Um terço constitucional",
        "Metade do salário",
        "Dois terços do salário"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual é um objetivo da integração de novos colaboradores (onboarding)?",
      "options": [
        "Evitar apresentar as regras internas",
        "Substituir todos os treinamentos futuros",
        "Apresentar a empresa, as regras e a equipe, facilitando a adaptação"
      ],
      "correctIndex": 2
    }
  ],
  "recrutamento-selecao": [
    {
      "question": "Antes de divulgar uma vaga, qual deve ser uma das primeiras ações do recrutador?",
      "options": [
        "Iniciar imediatamente as entrevistas.",
        "Alinhar com o gestor o perfil, requisitos e responsabilidades da vaga.",
        "Publicar a vaga e definir os critérios depois."
      ],
      "correctIndex": 1
    },
    {
      "question": "Na triagem de currículos, como o recrutador deve escolher quem avança?",
      "options": [
        "Pelo currículo visualmente mais bem elaborado.",
        "Pelo candidato com maior tempo de experiência.",
        "Comparando as evidências do currículo com os critérios definidos para a vaga."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a diferença entre requisito obrigatório e desejável?",
      "options": [
        "O obrigatório é essencial para a vaga; o desejável é um diferencial.",
        "Os dois possuem exatamente a mesma importância.",
        "O desejável deve eliminar quem não o possui."
      ],
      "correctIndex": 0
    },
    {
      "question": "Na entrevista por competências, para que serve o método STAR?",
      "options": [
        "Avaliar somente os conhecimentos técnicos.",
        "Investigar experiências por Situação, Tarefa, Ação e Resultado.",
        "Identificar características pessoais do candidato."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um candidato apresenta várias experiências de curta duração. Como o recrutador deve proceder?",
      "options": [
        "Eliminá-lo automaticamente.",
        "Considerar que ele não possui comprometimento.",
        "Investigar o contexto antes de tomar uma decisão."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é uma prática adequada durante uma entrevista de seleção?",
      "options": [
        "Fazer perguntas relacionadas às competências e buscar exemplos concretos.",
        "Tomar a decisão principalmente pela primeira impressão.",
        "Fazer perguntas sobre a vida pessoal para conhecer melhor o candidato."
      ],
      "correctIndex": 0
    },
    {
      "question": "Como o DISC deve ser utilizado no processo seletivo?",
      "options": [
        "Como único critério para decidir a contratação.",
        "Como ferramenta complementar, analisada junto às demais evidências.",
        "Para determinar definitivamente se o candidato terá bom desempenho."
      ],
      "correctIndex": 1
    },
    {
      "question": "Para que serve um scorecard no processo seletivo?",
      "options": [
        "Para avaliar candidatos com critérios, pesos e evidências definidos.",
        "Para substituir a entrevista do recrutador.",
        "Para classificar candidatos somente pelo tempo de experiência."
      ],
      "correctIndex": 0
    },
    {
      "question": "Como deve ser elaborado um parecer profissional de candidato?",
      "options": [
        "Com base principalmente na impressão pessoal do recrutador.",
        "Apenas informando se o candidato foi aprovado ou reprovado.",
        "Com evidências técnicas e comportamentais, pontos fortes, aderência e aspectos a validar."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual sequência representa melhor um processo de Recrutamento e Seleção?",
      "options": [
        "Entrevista → divulgação → triagem → definição do perfil → contratação.",
        "Alinhamento da vaga → divulgação/atração → triagem → entrevistas/avaliações → parecer/decisão → proposta.",
        "Divulgação → contratação → entrevista → análise do perfil."
      ],
      "correctIndex": 1
    }
  ],
  "auxiliar-administrativo": [
    {
      "question": "Qual atitude demonstra boa organização administrativa?",
      "options": [
        "Guardar tudo na área de trabalho",
        "Registrar prazos e prioridades",
        "Depender da memória",
        "Deixar documentos sem identificação"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao receber várias tarefas ao mesmo tempo, qual é a atitude mais adequada?",
      "options": [
        "Fazer primeiro a tarefa mais fácil",
        "Escolher qualquer uma para começar",
        "Verificar os prazos e definir as prioridades",
        "Deixar todas para o final do expediente"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a melhor forma de organizar documentos e arquivos digitais?",
      "options": [
        "Salvar todos na área de trabalho",
        "Usar nomes como “Documento1” e “Arquivo novo”",
        "Criar pastas organizadas e utilizar nomes claros nos arquivos",
        "Salvar os arquivos sem identificação"
      ],
      "correctIndex": 2
    },
    {
      "question": "Ao atender um cliente insatisfeito, o Auxiliar Administrativo deve:",
      "options": [
        "Discutir com o cliente",
        "Ouvir com atenção, registrar a situação e buscar a solução adequada",
        "Encerrar o atendimento",
        "Prometer uma solução sem consultar ninguém"
      ],
      "correctIndex": 1
    },
    {
      "question": "Antes de enviar um e-mail profissional, é importante:",
      "options": [
        "Utilizar muitas abreviações",
        "Enviar sem revisar",
        "Conferir o texto, os destinatários e os anexos",
        "Escrever somente o assunto"
      ],
      "correctIndex": 2
    },
    {
      "question": "No Excel, qual fórmula é utilizada para somar os valores das células A1 até A5?",
      "options": [
        "=SOMA(A1:A5)",
        "=MEDIA(A1:A5)",
        "=TOTAL(A1:A5)",
        "=VALOR(A1:A5)"
      ],
      "correctIndex": 0
    },
    {
      "question": "Ao perceber que o valor de uma cobrança está diferente do pedido aprovado, o que deve ser feito?",
      "options": [
        "Pagar normalmente",
        "Alterar o valor por conta própria",
        "Excluir a cobrança",
        "Conferir as informações e comunicar o responsável antes do pagamento"
      ],
      "correctIndex": 3
    },
    {
      "question": "Quais informações são importantes em um controle de contas a pagar?",
      "options": [
        "Apenas o nome do fornecedor",
        "Fornecedor, vencimento, valor e situação do pagamento",
        "Apenas o valor",
        "Somente a data do pagamento"
      ],
      "correctIndex": 1
    },
    {
      "question": "Como devem ser tratadas as informações confidenciais da empresa e dos colaboradores?",
      "options": [
        "Podem ser compartilhadas com qualquer colega",
        "Podem ser enviadas para o e-mail pessoal",
        "Devem ser mantidas em sigilo e compartilhadas somente quando necessário e autorizado",
        "Podem ser comentadas fora da empresa"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual comportamento é esperado de um bom Auxiliar Administrativo?",
      "options": [
        "Esperar o gestor lembrar todas as suas tarefas",
        "Tomar decisões importantes sem autorização",
        "Ser organizado, responsável, comunicativo e cumprir os prazos",
        "Evitar perguntar quando tiver dúvidas"
      ],
      "correctIndex": 2
    }
  ],
  "recepcionista": [
    {
      "question": "Qual é uma das principais responsabilidades do recepcionista?",
      "options": [
        "Prescrever medicamentos aos visitantes.",
        "Receber, orientar e encaminhar pessoas ao setor adequado.",
        "Autorizar descontos sem consultar a gestão.",
        "Tomar decisões técnicas de outros profissionais."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude demonstra ética profissional na recepção?",
      "options": [
        "Comentar dados de pacientes com conhecidos.",
        "Favorecer amigos na fila sem justificativa.",
        "Manter sigilo sobre informações de clientes e da empresa.",
        "Publicar fotos de documentos nas redes sociais."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a primeira etapa de um atendimento de qualidade apresentada na apostila?",
      "options": [
        "Acolhimento.",
        "Cobrança.",
        "Arquivamento.",
        "Encerramento sem orientação."
      ],
      "correctIndex": 0
    },
    {
      "question": "Ao receber uma ligação destinada a outro setor, qual é a conduta adequada?",
      "options": [
        "Desligar sem explicação.",
        "Informar dados pessoais do responsável.",
        "Ignorar a solicitação.",
        "Identificar a necessidade e transferir ou registrar o recado corretamente."
      ],
      "correctIndex": 3
    },
    {
      "question": "Antes de confirmar uma alteração de horário solicitada por um cliente, o recepcionista deve:",
      "options": [
        "Prometer o novo horário imediatamente.",
        "Conferir a agenda e a disponibilidade do profissional responsável.",
        "Cancelar todos os demais agendamentos.",
        "Registrar dois atendimentos no mesmo horário."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual prática contribui para a organização de documentos na recepção?",
      "options": [
        "Guardar documentos sem identificação.",
        "Deixar fichas com dados pessoais expostas no balcão.",
        "Classificar, identificar e arquivar documentos de forma organizada e segura.",
        "Descartar documentos importantes sem seguir procedimentos."
      ],
      "correctIndex": 2
    },
    {
      "question": "O atendimento humanizado exige que o recepcionista:",
      "options": [
        "Trate todas as pessoas com dignidade, paciência e respeito às necessidades individuais.",
        "Ignore dificuldades de comunicação do visitante.",
        "Atenda apenas quem consegue preencher formulários sozinho.",
        "Evite explicar procedimentos a pessoas idosas."
      ],
      "correctIndex": 0
    },
    {
      "question": "Diante de um cliente irritado com a demora, qual atitude é mais adequada?",
      "options": [
        "Responder no mesmo tom de voz.",
        "Culpar o cliente pelo atraso.",
        "Prometer uma solução que não pode garantir.",
        "Ouvir com calma, explicar a situação e buscar encaminhamento possível."
      ],
      "correctIndex": 3
    },
    {
      "question": "Em uma clínica, quando um paciente pede indicação de medicamento, o recepcionista deve:",
      "options": [
        "Indicar o medicamento que costuma usar.",
        "Encaminhar a dúvida ao profissional de saúde responsável.",
        "Consultar a internet e recomendar uma dose.",
        "Pedir a outro paciente que escolha o remédio."
      ],
      "correctIndex": 1
    },
    {
      "question": "Segundo a apostila, a LGPD protege dados pessoais:",
      "options": [
        "Somente quando publicados na internet.",
        "Apenas quando pertencem a funcionários.",
        "Tanto em registros digitais quanto em documentos de papel.",
        "Somente quando estão em bancos de dados de hospitais."
      ],
      "correctIndex": 2
    }
  ],
  "atendimento-cliente": [
    {
      "question": "O que melhor define um atendimento ao cliente de excelência?",
      "options": [
        "Atender o mais rápido possível",
        "Resolver a necessidade com clareza, respeito e responsabilidade",
        "Concordar com tudo que o cliente pedir"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude demonstra escuta ativa?",
      "options": [
        "Ouvir e confirmar se compreendeu corretamente",
        "Interromper para agilizar o atendimento",
        "Responder antes que o cliente termine"
      ],
      "correctIndex": 0
    },
    {
      "question": "Quando não for possível atender a uma solicitação, o profissional deve:",
      "options": [
        "Informar apenas que não pode resolver",
        "Prometer uma solução mesmo sem autorização",
        "Explicar a situação e apresentar alternativas possíveis"
      ],
      "correctIndex": 2
    },
    {
      "question": "Ao receber uma reclamação, qual deve ser a primeira atitude?",
      "options": [
        "Acolher o cliente e compreender o problema",
        "Defender imediatamente a empresa",
        "Transferir o atendimento sem explicações"
      ],
      "correctIndex": 0
    },
    {
      "question": "O que significa ter empatia no atendimento?",
      "options": [
        "Concordar com tudo que o cliente disser",
        "Reconhecer a situação do cliente e demonstrar disposição para ajudá-lo",
        "Sempre oferecer descontos"
      ],
      "correctIndex": 1
    },
    {
      "question": "No atendimento profissional pelo WhatsApp, é correto:",
      "options": [
        "Utilizar muitas abreviações",
        "Enviar somente mensagens de áudio",
        "Utilizar mensagens claras, objetivas e profissionais"
      ],
      "correctIndex": 2
    },
    {
      "question": "Diante de um cliente agressivo, o profissional deve:",
      "options": [
        "Manter postura profissional, estabelecer limites e seguir os procedimentos",
        "Responder no mesmo tom",
        "Discutir para mostrar que está correto"
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma boa venda consultiva começa com:",
      "options": [
        "Oferecer o produto mais caro",
        "Entender as necessidades do cliente antes de oferecer uma solução",
        "Insistir até conseguir realizar a venda"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao transferir um atendimento para outro setor, o correto é:",
      "options": [
        "Pedir que o cliente explique tudo novamente",
        "Transferir sem dar explicações",
        "Registrar as informações e repassar o contexto do atendimento"
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma promessa de prazo feita ao cliente deve ser:",
      "options": [
        "Realista e dentro daquilo que realmente pode ser cumprido",
        "Sempre o menor prazo possível",
        "Feita mesmo sem saber quando o problema será resolvido"
      ],
      "correctIndex": 0
    }
  ],
  "operador-caixa": [
    {
      "question": "Qual é uma das principais responsabilidades do Operador de Caixa?",
      "options": [
        "Apenas organizar produtos nas prateleiras",
        "Registrar vendas, receber pagamentos e conferir valores",
        "Definir os preços dos produtos"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma compra ficou em R$ 64,80 e o cliente pagou R$ 100,00. Qual é o troco?",
      "options": [
        "R$ 35,20",
        "R$ 34,20",
        "R$ 36,20"
      ],
      "correctIndex": 0
    },
    {
      "question": "O que significa realizar uma sangria no caixa?",
      "options": [
        "Colocar dinheiro para aumentar o troco",
        "Cancelar uma venda",
        "Fazer uma retirada controlada de dinheiro do caixa"
      ],
      "correctIndex": 2
    },
    {
      "question": "Ao perceber diferença de valor no fechamento do caixa, o operador deve:",
      "options": [
        "Completar com dinheiro próprio",
        "Conferir os registros e comunicar o responsável",
        "Ignorar se o valor for pequeno"
      ],
      "correctIndex": 1
    },
    {
      "question": "Em um pagamento via PIX, o cliente apresenta apenas uma imagem do comprovante. O operador deve:",
      "options": [
        "Confirmar o recebimento pelo procedimento autorizado pela empresa",
        "Liberar a compra imediatamente",
        "Confiar somente na imagem apresentada"
      ],
      "correctIndex": 0
    },
    {
      "question": "Em uma situação de conflito com um cliente, o correto é:",
      "options": [
        "Discutir para provar que está certo",
        "Ignorar a reclamação",
        "Manter a calma, ouvir e seguir os procedimentos da empresa"
      ],
      "correctIndex": 2
    },
    {
      "question": "Um produto custa R$ 150,00 e recebeu 10% de desconto. Qual será o valor final?",
      "options": [
        "R$ 140,00",
        "R$ 135,00",
        "R$ 125,00"
      ],
      "correctIndex": 1
    },
    {
      "question": "Sobre a senha utilizada para acessar o sistema do caixa:",
      "options": [
        "Deve ser pessoal e protegida",
        "Pode ser compartilhada com colegas",
        "Pode ficar anotada próxima ao computador"
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma pessoa liga dizendo ser do suporte e pede uma movimentação financeira para “testar o sistema”. O operador deve:",
      "options": [
        "Fazer a operação se o valor for pequeno",
        "Realizar imediatamente",
        "Não realizar e confirmar a solicitação pelos canais oficiais da empresa"
      ],
      "correctIndex": 2
    },
    {
      "question": "Quais características são importantes para um bom Operador de Caixa?",
      "options": [
        "Pressa, improvisação e informalidade",
        "Atenção, ética, organização, cordialidade e precisão",
        "Evitar pedir ajuda mesmo quando tiver dúvidas"
      ],
      "correctIndex": 1
    }
  ],
  "excel": [
    {
      "question": "O que é uma célula no Excel?",
      "options": [
        "Um arquivo completo",
        "O encontro de uma linha com uma coluna",
        "Um tipo de gráfico",
        "Uma guia da faixa de opções"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual extensão é o formato padrão de uma pasta de trabalho atual do Excel?",
      "options": [
        ".pdf",
        ".txt",
        ".xlsx",
        ".jpg"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual recurso altera a aparência de um valor sem modificar seu conteúdo real?",
      "options": [
        "Formatação de células",
        "Excluir planilha",
        "Classificação",
        "Filtro"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual fórmula soma os valores de B2 até B6?",
      "options": [
        "=MÉDIA(B2:B6)",
        "=SOMA(B2:B6)",
        "=CONT.SE(B2:B6)",
        "=MÁXIMO(B2:B6)"
      ],
      "correctIndex": 1
    },
    {
      "question": "Se A2 contém 200 e B2 contém 10%, qual fórmula calcula 10% de 200?",
      "options": [
        "=A2+B2",
        "=A2/B2",
        "=A2*B2",
        "=A2-B2"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual função calcula a média aritmética de um intervalo?",
      "options": [
        "=SOMA(A1:A10)",
        "=MÁXIMO(A1:A10)",
        "=CONT.NÚM(A1:A10)",
        "=MÉDIA(A1:A10)"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual função permite contar células que atendem a um critério?",
      "options": [
        "CONT.SE",
        "SOMASE",
        "PROCV",
        "CONCAT"
      ],
      "correctIndex": 0
    },
    {
      "question": "Para exibir somente registros que atendem a uma condição, qual recurso deve ser usado?",
      "options": [
        "Mesclar células",
        "Filtro",
        "Alterar zoom",
        "Inserir bordas"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual função procura um valor na primeira coluna de uma tabela e retorna um dado de outra coluna?",
      "options": [
        "MÉDIA",
        "SEERRO",
        "PROCV",
        "ARRED"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual recurso é indicado para resumir e analisar grandes listas de dados por categorias?",
      "options": [
        "Quebra de texto",
        "Tabela Dinâmica",
        "Cor da fonte",
        "Caixa de Nome"
      ],
      "correctIndex": 1
    }
  ],
  "word": [
    {
      "question": "Qual é a função da tecla Shift no teclado?",
      "options": [
        "Apagar palavras do texto.",
        "Digitar letras maiúsculas enquanto a tecla estiver pressionada.",
        "Salvar documentos automaticamente."
      ],
      "correctIndex": 1
    },
    {
      "question": "Para que serve a tecla Backspace?",
      "options": [
        "Apagar o caractere à esquerda do cursor.",
        "Criar uma nova página.",
        "Colocar o texto em negrito."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é a principal função do Microsoft Word?",
      "options": [
        "Editar vídeos.",
        "Criar e editar documentos de texto.",
        "Navegar na internet."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atalho é utilizado para copiar um texto selecionado?",
      "options": [
        "Ctrl + V",
        "Ctrl + Z",
        "Ctrl + C"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual atalho é utilizado para colar um texto copiado?",
      "options": [
        "Ctrl + V",
        "Ctrl + C",
        "Ctrl + X"
      ],
      "correctIndex": 0
    },
    {
      "question": "Para que serve o comando Negrito?",
      "options": [
        "Apagar o texto selecionado.",
        "Destacar o texto deixando as letras mais grossas.",
        "Alterar as margens da página."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual comando deixa o texto centralizado entre as margens?",
      "options": [
        "Alinhar à esquerda.",
        "Justificar.",
        "Centralizar."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a finalidade de salvar um documento?",
      "options": [
        "Guardar o arquivo para abrir e editar posteriormente.",
        "Excluir todo o texto digitado.",
        "Fechar o Microsoft Word."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual recurso do Word permite organizar informações em linhas e colunas?",
      "options": [
        "Cabeçalho.",
        "Tabela.",
        "Negrito."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual recurso permite procurar uma palavra específica em um documento?",
      "options": [
        "Localizar.",
        "Sublinhar.",
        "Espaçamento entre linhas."
      ],
      "correctIndex": 0
    }
  ],
  "cuidador-idosos": [
    {
      "question": "Qual é a principal função do cuidador de idosos?",
      "options": [
        "Realizar cirurgias em domicílio",
        "Apoiar as atividades diárias, a segurança e o bem-estar da pessoa idosa",
        "Prescrever medicamentos",
        "Substituir todos os profissionais de saúde"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude demonstra respeito à autonomia da pessoa idosa?",
      "options": [
        "Decidir tudo sem consultá-la",
        "Impedir que participe da rotina",
        "Ouvir suas preferências e incentivar escolhas seguras",
        "Ignorar suas opiniões"
      ],
      "correctIndex": 2
    },
    {
      "question": "Antes de auxiliar no banho, o cuidador deve:",
      "options": [
        "Verificar a segurança do ambiente, a temperatura da água e a privacidade",
        "Deixar o banheiro molhado",
        "Usar água muito quente",
        "Apressar o banho sem explicar o procedimento"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual medida ajuda a prevenir quedas em casa?",
      "options": [
        "Deixar fios espalhados no chão",
        "Apagar todas as luzes à noite",
        "Utilizar tapetes soltos",
        "Manter boa iluminação e caminhos livres de obstáculos"
      ],
      "correctIndex": 3
    },
    {
      "question": "Ao oferecer refeições a uma pessoa com dificuldade para engolir, o cuidador deve:",
      "options": [
        "Insistir em alimentos secos e duros",
        "Seguir as orientações da equipe de saúde e observar sinais de engasgo",
        "Deitá-la durante a refeição",
        "Oferecer líquidos rapidamente"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual situação exige atenção imediata e acionamento do serviço de emergência?",
      "options": [
        "Preferir dormir um pouco mais",
        "Querer conversar com familiares",
        "Apresentar dificuldade súbita para respirar",
        "Pedir uma refeição diferente"
      ],
      "correctIndex": 2
    },
    {
      "question": "Sobre os medicamentos, qual é a conduta correta do cuidador?",
      "options": [
        "Alterar doses conforme achar necessário",
        "Suspender medicamentos sem orientação",
        "Compartilhar remédios entre idosos",
        "Ajudar conforme prescrição e orientações da equipe responsável, sem modificar doses"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual cuidado ajuda a prevenir lesões por pressão em pessoas com mobilidade reduzida?",
      "options": [
        "Seguir o plano de reposicionamento e observar a integridade da pele",
        "Manter a mesma posição por longos períodos",
        "Massagear áreas avermelhadas com força",
        "Ignorar alterações na pele"
      ],
      "correctIndex": 0
    },
    {
      "question": "Como agir diante de uma pessoa idosa com alterações de memória?",
      "options": [
        "Corrigi-la de forma agressiva",
        "Comunicar-se com calma, usar frases simples e manter rotina previsível",
        "Discutir até que ela concorde",
        "Evitar qualquer contato social"
      ],
      "correctIndex": 1
    },
    {
      "question": "O que deve constar nos registros diários do cuidador?",
      "options": [
        "Somente opiniões pessoais",
        "Informações sem data",
        "Observações objetivas sobre alimentação, atividades e alterações relevantes",
        "Informações inventadas para completar o relatório"
      ],
      "correctIndex": 2
    }
  ],
  "auxiliar-farmacia": [
    {
      "question": "Qual é uma atividade permitida ao auxiliar de farmácia, sob supervisão?",
      "options": [
        "Prescrever antibióticos",
        "Organizar medicamentos e conferir validades",
        "Diagnosticar doenças",
        "Alterar a dose prescrita"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual sistema do corpo humano transporta oxigênio e nutrientes pelo sangue?",
      "options": [
        "Sistema cardiovascular",
        "Sistema digestório",
        "Sistema urinário",
        "Sistema tegumentar"
      ],
      "correctIndex": 0
    },
    {
      "question": "O que é princípio ativo de um medicamento?",
      "options": [
        "A cor da embalagem",
        "O nome da farmácia",
        "A substância responsável pela ação farmacológica",
        "O prazo de validade"
      ],
      "correctIndex": 2
    },
    {
      "question": "Como o medicamento genérico é identificado, segundo a apostila?",
      "options": [
        "Somente pelo nome comercial",
        "Pela tarja amarela com a letra G e identificação de genérico",
        "Pelo preço mais alto",
        "Pela ausência de princípio ativo"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao receber um cliente que pede indicação de medicamento, o auxiliar deve:",
      "options": [
        "Indicar o que já usou",
        "Escolher o mais vendido",
        "Sugerir aumentar a dose",
        "Encaminhar a dúvida ao farmacêutico"
      ],
      "correctIndex": 3
    },
    {
      "question": "O que significa PVPS no controle de estoque?",
      "options": [
        "Primeiro que Vence, Primeiro que Sai",
        "Primeiro que Vende",
        "Produto Valioso, Produto Seguro",
        "Primeiro que Volta"
      ],
      "correctIndex": 0
    },
    {
      "question": "No recebimento de medicamentos, qual conferência é adequada?",
      "options": [
        "Apenas a cor das caixas",
        "Somente o preço de venda",
        "Nota fiscal, lote, validade e integridade das embalagens",
        "Somente a quantidade de prateleiras"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual órgão federal brasileiro atua na regulação e vigilância sanitária de medicamentos?",
      "options": [
        "IBGE",
        "Anvisa",
        "Detran",
        "Correios"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual conduta contribui para a biossegurança na farmácia?",
      "options": [
        "Reutilizar luvas descartáveis",
        "Ignorar derramamentos",
        "Guardar resíduos em qualquer lixeira",
        "Higienizar as mãos e utilizar EPI conforme a atividade"
      ],
      "correctIndex": 3
    },
    {
      "question": "Se um produto apresenta lacre rompido, o auxiliar deve:",
      "options": [
        "Separar, identificar e comunicar ao farmacêutico",
        "Colocar em promoção",
        "Reembalar sem registro",
        "Vender normalmente"
      ],
      "correctIndex": 0
    }
  ],
  "porteiro": [
    {
      "question": "Qual é a principal responsabilidade do porteiro?",
      "options": [
        "Controlar o acesso e orientar visitantes conforme as regras",
        "Realizar investigações policiais",
        "Aplicar multas de trânsito",
        "Substituir o síndico em todas as decisões"
      ],
      "correctIndex": 0
    },
    {
      "question": "Ao receber um visitante sem autorização prévia, o porteiro deve:",
      "options": [
        "Permitir a entrada imediatamente",
        "Confirmar a autorização com o responsável antes de liberar o acesso",
        "Pedir que entre por outra portaria",
        "Entregar a chave de uma unidade"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual informação deve constar em um registro de ocorrência?",
      "options": [
        "Apenas a opinião pessoal do porteiro",
        "Somente o nome do condomínio",
        "Data, horário, fatos observados e providências adotadas",
        "Informações inventadas para completar o relatório"
      ],
      "correctIndex": 2
    },
    {
      "question": "Ao perceber uma situação de incêndio, qual é a conduta mais adequada?",
      "options": [
        "Ignorar até que alguém reclame",
        "Usar o elevador para verificar os andares",
        "Tentar combater qualquer incêndio sem treinamento",
        "Acionar o protocolo de emergência, comunicar responsáveis e pedir socorro quando necessário"
      ],
      "correctIndex": 3
    },
    {
      "question": "Sobre dados pessoais de moradores e visitantes, o porteiro deve:",
      "options": [
        "Compartilhá-los apenas quando houver necessidade e autorização adequada",
        "Divulgá-los em grupos públicos",
        "Fotografar documentos e publicar nas redes sociais",
        "Fornecer telefones a qualquer pessoa que solicitar"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual atitude demonstra atendimento profissional na portaria?",
      "options": [
        "Discutir com visitantes em voz alta",
        "Atender com educação, clareza e respeito",
        "Ignorar pessoas que pedem orientação",
        "Fazer comentários sobre a vida dos moradores"
      ],
      "correctIndex": 1
    },
    {
      "question": "Se uma encomenda chega à portaria, o procedimento correto é:",
      "options": [
        "Abrir a encomenda para conferir o conteúdo",
        "Entregá-la a qualquer visitante",
        "Seguir as regras do local, registrar o recebimento e encaminhar corretamente",
        "Deixá-la sem identificação em área pública"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a função básica do sistema de CFTV?",
      "options": [
        "Substituir todas as medidas de segurança",
        "Autorizar automaticamente a entrada de qualquer pessoa",
        "Garantir que nunca ocorrerão incidentes",
        "Auxiliar o monitoramento e o registro de imagens das áreas cobertas"
      ],
      "correctIndex": 3
    },
    {
      "question": "Quando uma pessoa tenta entrar sem se identificar, o porteiro deve:",
      "options": [
        "Manter a calma, explicar as regras e não liberar o acesso sem autorização",
        "Liberar o acesso para evitar conversa",
        "Abandonar a portaria",
        "Informar senhas e códigos de entrada"
      ],
      "correctIndex": 0
    },
    {
      "question": "Em uma troca de turno, qual procedimento é recomendado?",
      "options": [
        "Sair sem conversar com o próximo profissional",
        "Transmitir ocorrências, pendências e orientações relevantes ao colega",
        "Apagar todos os registros do turno",
        "Deixar as chaves em qualquer lugar"
      ],
      "correctIndex": 1
    }
  ],
  "apontador-obras": [
    {
      "question": "Qual é a principal responsabilidade do apontador de obras?",
      "options": [
        "Definir alterações no projeto estrutural.",
        "Registrar, conferir e organizar informações do dia a dia da obra.",
        "Autorizar pagamentos sem conferência.",
        "Executar serviços de concretagem."
      ],
      "correctIndex": 1
    },
    {
      "question": "Na construção civil, o termo \"efetivo\" corresponde a quê?",
      "options": [
        "À quantidade de trabalhadores presentes na obra.",
        "Ao volume de concreto utilizado.",
        "Ao custo total de equipamentos.",
        "Ao prazo contratual da obra."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um encarregado pede que o apontador registre horas que não foram trabalhadas. Qual é a conduta correta?",
      "options": [
        "Atender ao pedido para evitar conflito.",
        "Registrar as horas e apagar depois.",
        "Anotar os horários reais e comunicar a liderança, se necessário.",
        "Deixar a folha de ponto em branco para todos."
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma parede retangular mede 5 metros de comprimento e 3 metros de altura, sem vãos. Qual é sua área?",
      "options": [
        "8 m²",
        "30 m²",
        "15 m³",
        "15 m²"
      ],
      "correctIndex": 3
    },
    {
      "question": "Ao consultar uma prancha de projeto, qual medida deve prevalecer para o apontamento?",
      "options": [
        "A medida estimada visualmente no desenho.",
        "A cota indicada no projeto vigente.",
        "A medida de uma revisão antiga.",
        "A distância medida na tela do celular."
      ],
      "correctIndex": 1
    },
    {
      "question": "Para que serve o apontamento das atividades realizadas por cada equipe?",
      "options": [
        "Para distribuir custos por serviço e identificar paralisações.",
        "Para substituir todas as medições técnicas.",
        "Para dispensar o controle de frequência.",
        "Para autorizar automaticamente horas extras."
      ],
      "correctIndex": 0
    },
    {
      "question": "No recebimento de materiais, qual procedimento é adequado?",
      "options": [
        "Assinar a entrega antes da descarga.",
        "Conferir somente o nome do motorista.",
        "Comparar pedido, nota fiscal e material recebido, registrando divergências.",
        "Registrar a quantidade informada pelo fornecedor sem verificar."
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma obra tinha 120 sacos de cimento, recebeu 50 e consumiu 65. Qual é o estoque final?",
      "options": [
        "235 sacos",
        "105 sacos",
        "115 sacos",
        "95 sacos"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual informação deve constar no diário de obra?",
      "options": [
        "Apenas a previsão de vendas da construtora.",
        "Somente os nomes dos engenheiros.",
        "Opiniões pessoais sobre os trabalhadores.",
        "Condições do tempo, efetivo, serviços e ocorrências do dia."
      ],
      "correctIndex": 3
    },
    {
      "question": "Sobre a segurança no canteiro de obras, qual alternativa está correta?",
      "options": [
        "Acidentes e incidentes devem ser comunicados e registrados objetivamente.",
        "O apontador pode liberar qualquer serviço de risco.",
        "O uso de EPI dispensa todas as proteções coletivas.",
        "Treinamentos de segurança não precisam de registro."
      ],
      "correctIndex": 0
    }
  ],
  "auxiliar-logistica": [
    {
      "question": "Qual é uma das principais funções da logística?",
      "options": [
        "Apenas realizar vendas",
        "Planejar e controlar o fluxo de materiais, produtos e informações",
        "Somente contratar transportadoras"
      ],
      "correctIndex": 1
    },
    {
      "question": "O que deve ser feito ao receber uma mercadoria?",
      "options": [
        "Guardá-la imediatamente, sem conferir",
        "Conferir quantidade, identificação e condições dos produtos",
        "Encaminhá-la diretamente ao cliente"
      ],
      "correctIndex": 1
    },
    {
      "question": "O que é inventário de estoque?",
      "options": [
        "Uma lista de fornecedores",
        "A contagem física dos produtos para verificar os registros do estoque",
        "Um documento utilizado somente para transporte"
      ],
      "correctIndex": 1
    },
    {
      "question": "O método FEFO prioriza:",
      "options": [
        "O produto de maior valor",
        "O produto que chegou por último",
        "O produto com vencimento mais próximo"
      ],
      "correctIndex": 2
    },
    {
      "question": "Na logística, o que significa picking?",
      "options": [
        "Separação dos produtos de um pedido",
        "Transporte dos funcionários",
        "Compra de mercadorias"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é a finalidade do endereçamento no estoque?",
      "options": [
        "Definir o endereço residencial dos colaboradores",
        "Facilitar a localização e organização dos produtos",
        "Calcular o salário dos funcionários"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao encontrar uma mercadoria avariada, o auxiliar deve:",
      "options": [
        "Colocá-la normalmente no estoque",
        "Jogá-la fora imediatamente",
        "Registrar a ocorrência, separar o item conforme o procedimento e comunicar o responsável"
      ],
      "correctIndex": 2
    },
    {
      "question": "O que é logística reversa?",
      "options": [
        "Entregar mercadorias com maior velocidade",
        "Gerenciar o retorno de produtos, materiais ou embalagens",
        "Organizar os funcionários do estoque"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual sistema é utilizado especificamente para apoiar a gestão das operações de um armazém?",
      "options": [
        "CRM",
        "WMS",
        "Editor de texto"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma atitude adequada para um Auxiliar de Logística é:",
      "options": [
        "Fazer movimentações sem registrar para ganhar tempo",
        "Ignorar pequenas diferenças no estoque",
        "Manter organização, seguir os procedimentos e comunicar divergências"
      ],
      "correctIndex": 2
    }
  ],
  "suporte-ti": [
    {
      "question": "Qual é a principal função do suporte técnico N1?",
      "options": [
        "Desenvolver sistemas complexos.",
        "Realizar o atendimento inicial e resolver problemas conhecidos.",
        "Administrar todos os servidores da empresa.",
        "Definir o orçamento anual de TI."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual é a função da memória RAM?",
      "options": [
        "Armazenar arquivos permanentemente.",
        "Fornecer energia ao computador.",
        "Conectar o computador à internet.",
        "Manter temporariamente dados e programas em uso."
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual ferramenta do Windows permite acompanhar processos e o consumo de CPU e memória?",
      "options": [
        "Gerenciador de Tarefas.",
        "Explorador de Arquivos.",
        "Bloco de Notas.",
        "Calculadora."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é a função do DNS em uma rede?",
      "options": [
        "Controlar a temperatura do computador.",
        "Criar cópias de segurança.",
        "Traduzir nomes de domínio em endereços IP.",
        "Fornecer energia ao roteador."
      ],
      "correctIndex": 2
    },
    {
      "question": "O que significa SLA no gerenciamento de chamados?",
      "options": [
        "Sistema de Licenciamento de Aplicativos.",
        "Acordo de Nível de Serviço.",
        "Serviço de Limpeza de Arquivos.",
        "Sistema Local de Armazenamento."
      ],
      "correctIndex": 1
    },
    {
      "question": "Antes de acessar remotamente o computador de um usuário, o assistente deve:",
      "options": [
        "Desativar o antivírus.",
        "Solicitar a senha pessoal do usuário.",
        "Iniciar o acesso sem informar o usuário.",
        "Obter autorização e seguir as regras de segurança da empresa."
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual é a finalidade de realizar backups?",
      "options": [
        "Permitir a recuperação de dados em caso de perda ou falha.",
        "Aumentar a velocidade da internet.",
        "Substituir todas as atualizações do sistema.",
        "Eliminar a necessidade de senhas."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é a conduta adequada ao iniciar o diagnóstico de um problema técnico?",
      "options": [
        "Formatar o computador imediatamente.",
        "Trocar componentes sem realizar testes.",
        "Coletar informações sobre o problema e identificar os sintomas.",
        "Encerrar o chamado sem verificar a falha."
      ],
      "correctIndex": 2
    },
    {
      "question": "Como a inteligência artificial deve ser utilizada no suporte técnico?",
      "options": [
        "Executando qualquer comando sugerido sem análise.",
        "Como ferramenta de apoio, verificando as respostas e protegendo dados confidenciais.",
        "Compartilhando senhas corporativas para obter respostas melhores.",
        "Substituindo todos os procedimentos internos da empresa."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual procedimento faz parte do offboarding de um funcionário?",
      "options": [
        "Criar novos acessos sem autorização.",
        "Manter todas as contas do ex-funcionário ativas.",
        "Entregar novos equipamentos ao funcionário desligado.",
        "Revogar acessos conforme autorização e registrar a devolução dos equipamentos."
      ],
      "correctIndex": 3
    }
  ],
  "garcom": [
    {
      "question": "Qual é uma das principais responsabilidades do garçom?",
      "options": [
        "Preparar todos os alimentos",
        "Recepcionar clientes, registrar pedidos e servir alimentos e bebidas",
        "Administrar a folha de pagamento",
        "Realizar compras de fornecedores"
      ],
      "correctIndex": 1
    },
    {
      "question": "Como o garçom deve agir diante de uma reclamação?",
      "options": [
        "Ignorar o cliente",
        "Discutir com o cliente",
        "Culpar a cozinha",
        "Ouvir com atenção, manter a calma e buscar uma solução"
      ],
      "correctIndex": 3
    },
    {
      "question": "O que significa mise en place?",
      "options": [
        "Preparação e organização dos materiais antes do serviço",
        "Fechamento do caixa",
        "Limpeza exclusiva da cozinha",
        "Recebimento de pagamentos"
      ],
      "correctIndex": 0
    },
    {
      "question": "Como os objetos mais pesados devem ser posicionados na bandeja?",
      "options": [
        "Nas extremidades",
        "Todos de um único lado",
        "No centro da bandeja",
        "Fora da área de equilíbrio"
      ],
      "correctIndex": 2
    },
    {
      "question": "O que fazer quando um cliente informa que possui alergia alimentar?",
      "options": [
        "Garantir que qualquer prato é seguro",
        "Registrar a informação e consultar a cozinha",
        "Ignorar a informação",
        "Retirar qualquer ingrediente sem consultar a cozinha"
      ],
      "correctIndex": 1
    },
    {
      "question": "Como apresentar uma garrafa de bebida ao cliente?",
      "options": [
        "Com o rótulo visível",
        "Com o rótulo escondido",
        "Sem identificar a bebida",
        "Segurando a garrafa pela tampa"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual prática contribui para a segurança alimentar?",
      "options": [
        "Utilizar utensílios sujos",
        "Trabalhar com uniforme sujo",
        "Manipular alimentos sem higiene",
        "Higienizar as mãos e manter os utensílios limpos"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual é a finalidade da comanda?",
      "options": [
        "Controlar a frequência dos funcionários",
        "Registrar reservas de hotéis",
        "Registrar pedidos e controlar os itens consumidos",
        "Organizar currículos"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a postura adequada do garçom durante um evento?",
      "options": [
        "Conversar excessivamente com os convidados",
        "Manter a discrição, a cordialidade e a organização",
        "Utilizar o celular durante o atendimento",
        "Abandonar seu posto sem autorização"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude demonstra ética profissional?",
      "options": [
        "Cobrar corretamente e respeitar clientes e colegas",
        "Alterar valores sem autorização",
        "Divulgar dados pessoais dos clientes",
        "Esconder erros cometidos durante o atendimento"
      ],
      "correctIndex": 0
    }
  ],
  "manobrista": [
    {
      "question": "Qual é a principal função do manobrista?",
      "options": [
        "Realizar manutenção mecânica.",
        "Receber, manobrar, estacionar e entregar veículos com segurança.",
        "Limpar veículos.",
        "Fiscalizar documentos de todos os clientes."
      ],
      "correctIndex": 1
    },
    {
      "question": "Como atender um cliente insatisfeito?",
      "options": [
        "Ignorar a reclamação.",
        "Discutir com o cliente.",
        "Encerrar o atendimento imediatamente.",
        "Manter a calma, ouvir com atenção e buscar uma solução."
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual é a função dos sensores de estacionamento?",
      "options": [
        "Auxiliar na identificação de obstáculos durante as manobras.",
        "Substituir completamente os retrovisores.",
        "Aumentar a velocidade.",
        "Controlar o consumo de combustível."
      ],
      "correctIndex": 0
    },
    {
      "question": "O que significa a letra P no câmbio automático?",
      "options": [
        "Marcha à ré.",
        "Ponto morto.",
        "Posição de estacionamento (Parking).",
        "Posição de condução."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é uma prática correta de direção defensiva?",
      "options": [
        "Dirigir em alta velocidade.",
        "Manter baixa velocidade e observar pedestres e obstáculos.",
        "Usar o celular durante a manobra.",
        "Confiar exclusivamente nas câmeras."
      ],
      "correctIndex": 1
    },
    {
      "question": "O que fazer ao identificar uma avaria preexistente?",
      "options": [
        "Ignorar a avaria.",
        "Estacionar sem vistoria.",
        "Reparar o dano sem autorização.",
        "Registrar a avaria e comunicar ao cliente antes da manobra."
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual é a principal função do controlador de estacionamento?",
      "options": [
        "Controlar entradas, saídas, ocupação e disponibilidade de vagas.",
        "Realizar reparos mecânicos.",
        "Abastecer veículos.",
        "Lavar veículos."
      ],
      "correctIndex": 0
    },
    {
      "question": "Com tarifa de R$ 10,00 por hora, quanto custam três horas completas sem descontos?",
      "options": [
        "R$ 20",
        "R$ 25",
        "R$ 30",
        "R$ 40"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é um requisito para o manobrista conduzir veículos?",
      "options": [
        "Possuir apenas o certificado do curso.",
        "Possuir CNH válida e compatível com o veículo conduzido.",
        "Ter somente experiência informal.",
        "Ter autorização verbal do cliente, sem habilitação."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual deve ser a atitude do manobrista ao receber um veículo automático ou elétrico cujos comandos ele não conhece?",
      "options": [
        "Acelerar o veículo para testar seu funcionamento.",
        "Movimentar o veículo sem conhecer seus comandos.",
        "Solicitar orientação e identificar corretamente os comandos antes de iniciar a manobra.",
        "Utilizar os mesmos procedimentos de qualquer veículo sem realizar nenhuma conferência."
      ],
      "correctIndex": 2
    }
  ],
  "auxiliar-ecommerce": [
    {
      "question": "O que é e-commerce?",
      "options": [
        "Comércio realizado exclusivamente em lojas físicas.",
        "Compra e venda de produtos ou serviços por meios eletrônicos.",
        "Sistema utilizado apenas para controle financeiro."
      ],
      "correctIndex": 1
    },
    {
      "question": "O que caracteriza um marketplace?",
      "options": [
        "Uma plataforma digital exclusiva de uma única marca.",
        "Uma plataforma digital que reúne diferentes vendedores para comercializar produtos ou serviços.",
        "Uma ferramenta utilizada exclusivamente para pagamentos."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual é a finalidade do código SKU?",
      "options": [
        "Identificar e controlar os produtos e suas variações.",
        "Calcular salários.",
        "Registrar reclamações."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é a postura adequada no atendimento digital?",
      "options": [
        "Ignorar reclamações.",
        "Prometer prazos sem verificar a disponibilidade.",
        "Atender com cordialidade e profissionalismo."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a função de um sistema ERP no e-commerce?",
      "options": [
        "Criar exclusivamente imagens.",
        "Integrar vendas e estoque e outros processos de gestão.",
        "Substituir transportadoras."
      ],
      "correctIndex": 1
    },
    {
      "question": "O que significa picking na logística?",
      "options": [
        "Divulgação de produtos.",
        "Cancelamento de pedidos.",
        "Separação e coleta dos produtos no estoque para atender aos pedidos dos clientes."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é um objetivo do marketing digital no e-commerce?",
      "options": [
        "Atrair clientes e aumentar as vendas.",
        "Eliminar o atendimento.",
        "Impedir a divulgação."
      ],
      "correctIndex": 0
    },
    {
      "question": "Como utilizar a inteligência artificial no e-commerce?",
      "options": [
        "Sem conferir as informações.",
        "Compartilhando dados confidenciais.",
        "Como ferramenta de apoio com revisão humana e proteção de dados."
      ],
      "correctIndex": 2
    },
    {
      "question": "O que representa a taxa de conversão de visitantes em compradores?",
      "options": [
        "O percentual de visitantes que realizam uma compra.",
        "O número de funcionários.",
        "A quantidade de produtos armazenados."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é o prazo do direito de arrependimento em compras pela internet conforme estudado na apostila?",
      "options": [
        "7 dias.",
        "15 dias.",
        "30 dias."
      ],
      "correctIndex": 0
    }
  ],
  "teste-disc": [
    {
      "question": "O que significa a sigla DISC?",
      "options": [
        "Desenvolvimento, Inteligência, Segurança e Comunicação",
        "Dominância, Influência, Estabilidade e Conformidade",
        "Direção, Interação, Segurança e Controle",
        "Dominância, Integração, Sensibilidade e Comunicação"
      ],
      "correctIndex": 1
    },
    {
      "question": "O fator Dominância (D) está relacionado principalmente à maneira como a pessoa:",
      "options": [
        "Interage e influencia outras pessoas",
        "Responde às mudanças e ao ritmo do ambiente",
        "Segue regras e procedimentos",
        "Lida com problemas e desafios"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual característica está mais associada à alta Influência (I)?",
      "options": [
        "Preferência por estruturas rígidas",
        "Comunicação, persuasão e entusiasmo",
        "Busca por segurança e previsibilidade",
        "Atenção intensa aos detalhes"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma pessoa com alta Estabilidade (S) tende a apresentar:",
      "options": [
        "Impulsividade e competitividade",
        "Necessidade constante de mudanças",
        "Paciência, consistência e busca por segurança",
        "Forte necessidade de comandar"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual alternativa representa melhor a alta Conformidade (C)?",
      "options": [
        "Extroversão e persuasão",
        "Rapidez e competitividade",
        "Busca constante por interação social",
        "Organização, atenção aos detalhes e respeito a regras e procedimentos"
      ],
      "correctIndex": 3
    },
    {
      "question": "Sobre os fatores DISC, qual afirmação está correta?",
      "options": [
        "Um fator alto é sempre positivo",
        "Um fator baixo representa necessariamente uma deficiência",
        "Somente o fator predominante deve ser analisado",
        "Nenhum fator isolado é positivo ou negativo; a combinação dos fatores ajuda a compreender o perfil"
      ],
      "correctIndex": 3
    },
    {
      "question": "A Análise DISC pode ser utilizada em quais contextos?",
      "options": [
        "Somente em processos seletivos",
        "Apenas no desenvolvimento de líderes",
        "Exclusivamente para autoconhecimento",
        "Em diferentes contextos, como gestão de pessoas, recrutamento e seleção, formação de equipes e desenvolvimento"
      ],
      "correctIndex": 3
    }
  ],
  "assistente-dp": [
    {
      "question": "Qual é a principal responsabilidade do Departamento Pessoal?",
      "options": [
        "Planejar campanhas publicitárias",
        "Administrar as rotinas legais e financeiras dos empregados",
        "Definir os produtos vendidos pela empresa",
        "Gerenciar exclusivamente treinamentos"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual documento estabelece regras trabalhistas negociadas entre sindicatos de empregados e de empresas?",
      "options": [
        "Convenção Coletiva de Trabalho",
        "Nota fiscal de serviços",
        "Contrato de locação",
        "Ordem de compra"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual atitude está de acordo com o sigilo e a LGPD no DP?",
      "options": [
        "Compartilhar holerites em grupos",
        "Deixar atestados sobre a mesa",
        "Restringir o acesso aos dados pessoais a quem precisa deles",
        "Divulgar salários para outros setores por curiosidade"
      ],
      "correctIndex": 2
    },
    {
      "question": "Antes de concluir uma admissão, qual providência faz parte da rotina do DP?",
      "options": [
        "Dispensar a conferência de documentos",
        "Registrar apenas após o primeiro pagamento",
        "Ignorar o exame admissional",
        "Conferir documentos e providenciar o registro do trabalhador"
      ],
      "correctIndex": 3
    },
    {
      "question": "Para que serve o e-Social nas rotinas de Departamento Pessoal?",
      "options": [
        "Enviar informações trabalhistas, previdenciárias e fiscais aos órgãos competentes",
        "Substituir o controle interno de jornada por completo",
        "Criar campanhas de recrutamento",
        "Emitir notas fiscais de vendas"
      ],
      "correctIndex": 0
    },
    {
      "question": "O que deve ser conferido no controle de ponto para apuração da folha?",
      "options": [
        "Somente o nome do gestor",
        "Faltas, atrasos, horas extras e atestados",
        "Apenas os feriados do ano seguinte",
        "Somente o saldo bancário da empresa"
      ],
      "correctIndex": 1
    },
    {
      "question": "Em uma folha de pagamento, o que são proventos?",
      "options": [
        "Somente descontos previdenciários",
        "Multas aplicadas à empresa",
        "Valores que compõem a remuneração do trabalhador",
        "Somente o valor depositado de FGTS"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual adicional constitucional integra, em regra, a remuneração das férias?",
      "options": [
        "Metade do salário",
        "Um décimo do salário",
        "Dois terços do salário",
        "Um terço da remuneração de férias"
      ],
      "correctIndex": 3
    },
    {
      "question": "O 13º salário é um direito relacionado a qual rotina do DP?",
      "options": [
        "Pagamento da gratificação natalina",
        "Emissão de crachá de visitante",
        "Compra de material de escritório",
        "Controle de estoque"
      ],
      "correctIndex": 0
    },
    {
      "question": "Na rescisão do contrato de trabalho, qual é uma atribuição do DP?",
      "options": [
        "Apagar os registros do empregado",
        "Conferir verbas rescisórias e organizar documentos do desligamento",
        "Deixar de informar o desligamento ao eSocial",
        "Pagar valores sem conferência"
      ],
      "correctIndex": 1
    }
  ],
  "secretaria": [
    {
      "question": "Qual atitude demonstra ética e sigilo profissional na secretaria?",
      "options": [
        "Compartilhar salários com colegas",
        "Preservar informações confidenciais da empresa",
        "Comentar decisões da diretoria com visitantes",
        "Enviar documentos internos a contatos pessoais"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao atender um cliente insatisfeito, qual é a conduta adequada?",
      "options": [
        "Interromper para explicar quem errou",
        "Ignorar a reclamação",
        "Ouvir com atenção, demonstrar empatia e orientar os próximos passos",
        "Prometer solução imediata sem consultar o responsável"
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual documento registra os assuntos tratados e as decisões de uma reunião?",
      "options": [
        "Ata",
        "Circular",
        "Requerimento",
        "Declaração"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual frase está escrita corretamente para um comunicado profissional?",
      "options": [
        "Houveram problemas no atendimento.",
        "Fazem dois anos que a empresa abriu.",
        "A reunião será as 14h.",
        "A reunião será às 14h."
      ],
      "correctIndex": 3
    },
    {
      "question": "Segundo a Matriz de Eisenhower, como devem ser tratadas tarefas urgentes e importantes?",
      "options": [
        "Devem ser priorizadas e realizadas prontamente",
        "Devem ser sempre descartadas",
        "Devem ser adiadas indefinidamente",
        "Devem ser feitas somente após tarefas sem importância"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é uma providência adequada antes de uma reunião on-line?",
      "options": [
        "Enviar o link somente após o início",
        "Testar a conexão e os equipamentos e confirmar os participantes",
        "Dispensar a pauta e os horários",
        "Evitar conferir a plataforma de videoconferência"
      ],
      "correctIndex": 1
    },
    {
      "question": "De acordo com os cuidados de proteção de dados apresentados na apostila, a secretária deve:",
      "options": [
        "Deixar documentos com CPF expostos",
        "Enviar dados de clientes pelo aplicativo pessoal",
        "Coletar apenas os dados necessários e proteger os documentos",
        "Compartilhar senhas com todos os colegas"
      ],
      "correctIndex": 2
    },
    {
      "question": "No controle de materiais de escritório, quando o estoque atual fica abaixo do mínimo, o adequado é:",
      "options": [
        "Ignorar o controle até o material acabar",
        "Eliminar o registro do estoque",
        "Esperar a próxima auditoria anual",
        "Sinalizar a necessidade de reposição"
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual ferramenta é indicada para controlar estoque, contatos e caixa pequeno com fórmulas?",
      "options": [
        "Excel ou Google Planilhas",
        "Editor de imagens",
        "Reprodutor de vídeos",
        "Aplicativo de música"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual comportamento corresponde à etiqueta profissional ensinada no curso?",
      "options": [
        "Usar gírias e atender ligações pessoais durante reuniões",
        "Tratar todos com respeito e manter postura adequada",
        "Comentar assuntos internos com visitantes",
        "Desconsiderar as regras de vestimenta da empresa"
      ],
      "correctIndex": 1
    }
  ],
  "vigia": [
    {
      "question": "Qual é a prioridade na segurança patrimonial?",
      "options": [
        "Proteger apenas os equipamentos",
        "Preservar a vida e a integridade das pessoas",
        "Evitar todos os registros",
        "Controlar somente os veículos"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atividade exige formação específica de vigilante?",
      "options": [
        "Registrar visitantes na portaria",
        "Receber correspondências",
        "Abordar suspeitos em ronda de vigilância",
        "Conferir a iluminação do prédio"
      ],
      "correctIndex": 2
    },
    {
      "question": "Segundo a LGPD, como devem ser tratados os dados de visitantes?",
      "options": [
        "Compartilhados em grupos",
        "Coletados sem finalidade",
        "Fotografados no celular pessoal",
        "Coletados apenas quando necessários e protegidos"
      ],
      "correctIndex": 3
    },
    {
      "question": "Antes de liberar a entrada de um visitante, o profissional deve:",
      "options": [
        "Identificar, confirmar autorização e registrar",
        "Liberar se a pessoa estiver com pressa",
        "Aceitar apenas a palavra do visitante",
        "Deixar o portão aberto"
      ],
      "correctIndex": 0
    },
    {
      "question": "Ao encontrar um portão com defeito, a conduta correta é:",
      "options": [
        "Ignorar até o próximo turno",
        "Tentar desmontar o motor sem autorização",
        "Comunicar a irregularidade e registrá-la",
        "Divulgar a falha nas redes sociais"
      ],
      "correctIndex": 2
    },
    {
      "question": "Ao perceber sinais de invasão após disparo de alarme, deve-se:",
      "options": [
        "Entrar sozinho para verificar",
        "Proteger-se e acionar o apoio previsto",
        "Desligar todas as câmeras",
        "Compartilhar as senhas com visitantes"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude ajuda a evitar conflitos no atendimento?",
      "options": [
        "Falar mais alto que a pessoa",
        "Ameaçar o visitante",
        "Impedir a saída do visitante",
        "Ouvir, falar com calma e explicar as regras"
      ],
      "correctIndex": 3
    },
    {
      "question": "Em incêndio envolvendo equipamento elétrico energizado, deve-se:",
      "options": [
        "Evitar o uso de água no equipamento",
        "Jogar água imediatamente",
        "Bloquear a rota de fuga",
        "Entrar na fumaça sem treinamento"
      ],
      "correctIndex": 0
    },
    {
      "question": "Ao encontrar uma pessoa ferida, qual é a primeira conduta segura?",
      "options": [
        "Movimentá-la sem avaliar o local",
        "Oferecer medicamento",
        "Verificar a segurança do local e acionar socorro",
        "Deixar a pessoa sozinha sem avisar ninguém"
      ],
      "correctIndex": 2
    },
    {
      "question": "Como deve ser preenchido o livro de ocorrências?",
      "options": [
        "Com opiniões e comentários pessoais",
        "Com fatos, horários e providências em ordem cronológica",
        "Apenas no fim do mês",
        "Sem registrar a passagem de turno"
      ],
      "correctIndex": 1
    }
  ],
  "vendedor": [
    {
      "question": "Qual é o principal objetivo de um vendedor profissional?",
      "options": [
        "Oferecer sempre o produto mais caro.",
        "Identificar a necessidade do cliente e oferecer uma solução adequada.",
        "Encerrar o atendimento rapidamente.",
        "Conceder descontos sem autorização."
      ],
      "correctIndex": 1
    },
    {
      "question": "Como praticar a escuta ativa durante o atendimento?",
      "options": [
        "Interromper o cliente para apresentar ofertas.",
        "Ignorar as dúvidas do cliente.",
        "Ouvir com atenção e fazer perguntas para compreender a necessidade.",
        "Repetir o mesmo argumento sem ouvir."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual atitude demonstra persuasão ética?",
      "options": [
        "Apresentar benefícios reais e respeitar a decisão do consumidor.",
        "Inventar uma promoção para acelerar a compra.",
        "Ocultar informações sobre o produto.",
        "Pressionar o cliente a comprar."
      ],
      "correctIndex": 0
    },
    {
      "question": "O que significa prospectar clientes?",
      "options": [
        "Registrar somente vendas concluídas.",
        "Cancelar pedidos antigos.",
        "Conferir o caixa da loja.",
        "Buscar e identificar potenciais clientes."
      ],
      "correctIndex": 3
    },
    {
      "question": "Como agir quando um cliente apresenta uma objeção ao preço?",
      "options": [
        "Discutir com o cliente.",
        "Compreender a objeção e explicar o valor do produto com argumentos honestos.",
        "Prometer desconto sem autorização.",
        "Ignorar a dúvida e finalizar o pedido."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual é uma boa prática no atendimento pelo WhatsApp Business?",
      "options": [
        "Enviar mensagens repetidas sem necessidade.",
        "Compartilhar dados pessoais de outros clientes.",
        "Responder com clareza, cordialidade e profissionalismo.",
        "Utilizar informações falsas sobre estoque."
      ],
      "correctIndex": 2
    },
    {
      "question": "Para que serve um sistema CRM?",
      "options": [
        "Organizar dados, contatos e oportunidades de venda.",
        "Substituir todos os vendedores.",
        "Emitir exclusivamente folhas de pagamento.",
        "Eliminar a necessidade de acompanhar clientes."
      ],
      "correctIndex": 0
    },
    {
      "question": "O que os indicadores de vendas ajudam a acompanhar?",
      "options": [
        "Apenas a aparência da loja.",
        "Somente o horário de almoço.",
        "Exclusivamente o número de fornecedores.",
        "Metas, desempenho e resultados comerciais."
      ],
      "correctIndex": 3
    },
    {
      "question": "Como utilizar a inteligência artificial nas vendas de forma responsável?",
      "options": [
        "Publicar qualquer resposta gerada sem conferir.",
        "Usar como apoio e revisar as informações antes de enviá-las.",
        "Inserir dados pessoais de clientes sem os cuidados necessários.",
        "Substituir a comunicação com o cliente por informações inventadas."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual é a finalidade do pós-venda?",
      "options": [
        "Evitar qualquer contato após o pagamento.",
        "Impedir que o cliente faça reclamações.",
        "Acompanhar a satisfação do cliente e fortalecer o relacionamento.",
        "Oferecer produtos sem considerar a necessidade do cliente."
      ],
      "correctIndex": 2
    }
  ],
  "assistente-financeiro": [
    {
      "question": "Qual é a principal função de um Assistente Financeiro?",
      "options": [
        "Contratar funcionários",
        "Controlar pagamentos, recebimentos e movimentações financeiras",
        "Realizar campanhas de publicidade",
        "Organizar a produção da empresa"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma empresa possui R$ 1.000,00 em caixa, recebe R$ 500,00 e paga R$ 200,00. Qual é o saldo final?",
      "options": [
        "R$ 1.100,00",
        "R$ 1.500,00",
        "R$ 1.300,00",
        "R$ 1.700,00"
      ],
      "correctIndex": 2
    },
    {
      "question": "O que significa contas a pagar?",
      "options": [
        "Valores que a empresa precisa pagar",
        "Valores que os clientes devem à empresa",
        "Dinheiro recebido das vendas",
        "Lucro acumulado da empresa"
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma empresa vendeu R$ 800,00 em produtos, mas o cliente ainda não pagou. Esse valor deve ser registrado em:",
      "options": [
        "Contas a pagar",
        "Despesas administrativas",
        "Saldo bancário disponível",
        "Contas a receber"
      ],
      "correctIndex": 3
    },
    {
      "question": "O que é fluxo de caixa?",
      "options": [
        "Um relatório de contratação",
        "O controle das entradas e saídas de dinheiro",
        "Uma lista de produtos vendidos",
        "O cadastro de fornecedores"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma conta de R$ 400,00 recebeu um desconto de R$ 50,00. Quanto a empresa deverá pagar?",
      "options": [
        "R$ 450,00",
        "R$ 400,00",
        "R$ 350,00",
        "R$ 300,00"
      ],
      "correctIndex": 2
    },
    {
      "question": "Para que serve a conciliação bancária?",
      "options": [
        "Conferir se os registros financeiros correspondem ao extrato bancário",
        "Calcular o salário dos funcionários",
        "Definir o preço de venda dos produtos",
        "Cadastrar novos clientes"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual documento é utilizado para registrar formalmente uma venda de mercadorias?",
      "options": [
        "Currículo profissional",
        "Folha de ponto",
        "Lista de presença",
        "Nota fiscal"
      ],
      "correctIndex": 3
    },
    {
      "question": "No Excel, qual fórmula soma os valores das células A1 até A5?",
      "options": [
        "=MULT(A1:A5)",
        "=SOMA(A1:A5)",
        "=MÉDIA(A1:A5)",
        "=MÁXIMO(A1:A5)"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma empresa recebeu R$ 5.000,00 e teve despesas de R$ 3.500,00 no mês. Considerando somente esses valores, qual foi a diferença entre recebimentos e despesas?",
      "options": [
        "R$ 8.500,00",
        "R$ 3.500,00",
        "R$ 1.500,00",
        "R$ 2.500,00"
      ],
      "correctIndex": 2
    }
  ],
  "frentista": [
    {
      "question": "Um motorista de caminhão-tanque pede ao frentista recém-contratado que ajude a conectar a mangueira de descarga. O frentista não recebeu treinamento para isso. Qual é a conduta correta?",
      "options": [
        "Ajudar, pois o motorista tem experiência.",
        "Recusar com educação e chamar o encarregado.",
        "Conectar só a mangueira, sem abrir a válvula.",
        "Pedir que o motorista assine um termo e ajudar."
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma picape tem a inscrição \"Diesel S10\" na tampa do tanque. Qual combustível deve ser abastecido?",
      "options": [
        "Gasolina comum.",
        "Etanol hidratado.",
        "Óleo diesel S10.",
        "Óleo diesel S500, por ser mais barato."
      ],
      "correctIndex": 2
    },
    {
      "question": "O bico desarmou com R$ 97,40 e o cliente pede para \"arredondar para R$ 100\". O que fazer?",
      "options": [
        "Completar devagar.",
        "Completar e não cobrar a diferença.",
        "Não completar e explicar o motivo de segurança.",
        "Trocar de bico e completar."
      ],
      "correctIndex": 2
    },
    {
      "question": "Segundo a NR-20, um posto de serviço com inflamáveis é enquadrado como instalação:",
      "options": [
        "Classe I.",
        "Classe II.",
        "Classe III.",
        "Não se enquadra na NR-20."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual prática é proibida pelo Anexo IV da NR-20?",
      "options": [
        "Usar uniforme fornecido pelo empregador.",
        "Usar flanela ou estopa para conter respingos.",
        "Fazer hemograma semestral.",
        "Usar material absorvente do kit."
      ],
      "correctIndex": 1
    },
    {
      "question": "Sobre o EPI, de acordo com a NR-06, é correto afirmar:",
      "options": [
        "O trabalhador deve comprar o próprio EPI.",
        "Qualquer luva protege contra combustíveis.",
        "O empregador deve fornecê-lo gratuitamente, adequado ao risco e com CA.",
        "O EPI substitui as proteções coletivas."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual agente NÃO deve ser lançado em jato sobre gasolina em chamas?",
      "options": [
        "Pó químico.",
        "Água.",
        "Espuma.",
        "Dióxido de carbono."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um cliente recusa a oferta de aditivo. A atitude correta é:",
      "options": [
        "Insistir até ele aceitar.",
        "Dizer que o carro vai estragar.",
        "Respeitar a decisão e seguir o atendimento cordialmente.",
        "Chamar o gerente para convencê-lo."
      ],
      "correctIndex": 2
    },
    {
      "question": "O cliente pede R$ 120,00 de combustível a R$ 6,00 o litro e paga com R$ 150,00. Quantos litros e qual o troco?",
      "options": [
        "20 L e R$ 30,00.",
        "25 L e R$ 30,00.",
        "20 L e R$ 20,00.",
        "18 L e R$ 30,00."
      ],
      "correctIndex": 0
    },
    {
      "question": "O destino correto do óleo lubrificante usado é:",
      "options": [
        "Canaleta da pista.",
        "Lixo comum.",
        "Recipiente próprio e coleta por empresa autorizada para rerrefino.",
        "Rede de esgoto, diluído em água."
      ],
      "correctIndex": 2
    }
  ],
  "fiscal-loja": [
    {
      "question": "Qual alternativa descreve corretamente a atuação do fiscal de loja?",
      "options": [
        "Realizar revistas pessoais em clientes sempre que houver suspeita.",
        "Atuar na prevenção de perdas observando fatos e procedimentos, registrando e comunicando a liderança.",
        "Portar arma e exercer as atividades privativas do vigilante.",
        "Deter clientes até a chegada da polícia sempre que a antena disparar."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um produto vencido retirado da gôndola e registrado é um exemplo de:",
      "options": [
        "Perda desconhecida.",
        "Roubo.",
        "Perda conhecida de natureza operacional.",
        "Fraude comercial."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é a diferença entre DVR e NVR?",
      "options": [
        "O DVR grava câmeras analógicas; o NVR grava câmeras IP pela rede.",
        "O DVR é uma câmera de teto e o NVR é uma câmera externa.",
        "Os dois são antenas antifurto de modelos diferentes.",
        "O NVR só funciona sem energia elétrica."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um prestador de serviço chega para consertar um equipamento sem ordem de serviço. O procedimento correto é:",
      "options": [
        "Liberar a entrada, pois a manutenção é urgente.",
        "Impedir a entrada segurando o prestador pelo braço.",
        "Pedir que ele entre pela porta dos clientes sem registro.",
        "Solicitar identificação, confirmar a autorização com o responsável e registrar a entrada."
      ],
      "correctIndex": 3
    },
    {
      "question": "A antena antifurto dispara e a cliente apresenta o comprovante, mas se recusa a mostrar a sacola. O fiscal deve:",
      "options": [
        "Respeitar a recusa, não insistir nem reter a cliente, registrar e comunicar a liderança.",
        "Bloquear a porta até que ela mostre a sacola.",
        "Pedir em voz alta que ela abra a sacola na frente dos demais clientes.",
        "Chamar a cliente de suspeita no relatório."
      ],
      "correctIndex": 0
    },
    {
      "question": "O sistema registra 150 unidades e a contagem física encontrou 142. Com custo unitário de R$ 25,00, a divergência e o seu valor são:",
      "options": [
        "+8 unidades e R$ 200,00 de sobra.",
        "−8 unidades e R$ 175,00.",
        "−8 unidades e R$ 200,00, sem que isso comprove furto.",
        "−8 unidades, comprovando automaticamente um furto."
      ],
      "correctIndex": 2
    },
    {
      "question": "Um produto tem preço de R$ 7,99 na gôndola e R$ 8,49 no sistema do caixa. O cliente deve pagar:",
      "options": [
        "R$ 8,49, pois vale o preço do sistema.",
        "R$ 7,99, o menor preço, conforme a legislação de afixação de preços.",
        "A média entre os dois preços.",
        "O preço que o gerente decidir no momento."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude representa uma técnica verbal de desescalada?",
      "options": [
        "Falar mais alto que o cliente para impor respeito.",
        "Dizer \"calma!\" e encerrar a conversa.",
        "Ameaçar chamar a polícia para assustar o cliente.",
        "Falar em tom baixo, validar o sentimento e oferecer escolhas ao cliente."
      ],
      "correctIndex": 3
    },
    {
      "question": "Sobre o certificado deste curso livre e a Lei nº 14.967/2024 (Estatuto da Segurança Privada), é correto afirmar que:",
      "options": [
        "O certificado não habilita para atividades de segurança privada, como a de vigilante, que exigem formação em escola autorizada pela Polícia Federal.",
        "O certificado substitui o curso de formação de vigilante.",
        "O fiscal de loja pode portar arma após concluir o curso.",
        "A lei permite que o fiscal realize revistas pessoais."
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma loja teve perdas de R$ 4.000,00 e faturamento de R$ 200.000,00 no mês. O percentual de perdas é:",
      "options": [
        "0,5%.",
        "20%.",
        "4%.",
        "2%."
      ],
      "correctIndex": 3
    }
  ],
  "assistente-ia": [
    {
      "question": "Uma empresa quer explicar aos colaboradores a relação entre os conceitos de IA. Qual afirmação está correta?",
      "options": [
        "A IA generativa é a área mais ampla e inclui toda a inteligência artificial.",
        "Machine Learning é uma parte da inteligência artificial, e o Deep Learning é uma parte do Machine Learning.",
        "Deep Learning e Machine Learning são técnicas sem relação com a inteligência artificial.",
        "Sistemas baseados em regras são um tipo de Deep Learning."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um assistente gerou um relatório citando uma pesquisa com nome, ano e percentuais, mas a pesquisa não foi encontrada em nenhuma fonte. Esse fenômeno é chamado de:",
      "options": [
        "Janela de contexto.",
        "Tokenização.",
        "Multimodalidade.",
        "Alucinação."
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual prompt segue melhor as boas práticas de engenharia de prompts para um relatório?",
      "options": [
        "\"Atue como assistente administrativo. Com os dados fictícios fornecidos, elabore um relatório mensal de atendimento em tabelas, com conclusão objetiva, sem inventar informações ausentes.\"",
        "\"Faça um relatório.\"",
        "\"Escreva um relatório muito bom e completo sobre tudo.\"",
        "\"Relatório de atendimento, rápido.\""
      ],
      "correctIndex": 0
    },
    {
      "question": "Em Python, o comando idade = input(\"Idade: \") recebe o valor 30. O que é necessário para somar 5 a esse valor?",
      "options": [
        "Nada, pois input() sempre devolve um número.",
        "Usar print() antes da soma.",
        "Converter o valor com int(), pois input() devolve texto.",
        "Colocar a soma entre aspas."
      ],
      "correctIndex": 2
    },
    {
      "question": "Ao treinar um modelo de Machine Learning, por que se separa uma parte dos dados para teste?",
      "options": [
        "Para medir o desempenho do modelo em dados que ele não viu durante o treinamento.",
        "Para aumentar a quantidade de dados de treino.",
        "Para eliminar a necessidade de rotular os dados.",
        "Para garantir que o modelo tenha 100% de acurácia."
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma automação recebeu da API o código de resposta 429. Qual é a interpretação e a ação adequadas?",
      "options": [
        "Recurso não encontrado; trocar o endpoint.",
        "Limite de requisições excedido; aguardar e tentar novamente de forma controlada.",
        "Requisição criada com sucesso; nenhuma ação.",
        "Erro de sintaxe no Python; reinstalar a biblioteca."
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma escola quer que seu assistente virtual responda com base no regulamento atualizado e cite a fonte. Qual técnica é a mais indicada?",
      "options": [
        "Aumentar a temperatura do modelo.",
        "Usar apenas um chatbot de menu fixo.",
        "Fazer o fine-tuning a cada nova pergunta.",
        "RAG (Retrieval-Augmented Generation), que busca trechos dos documentos antes de gerar a resposta."
      ],
      "correctIndex": 3
    },
    {
      "question": "Em um fluxo automatizado que usa IA para preparar respostas a clientes, qual etapa reduz o risco de enviar uma resposta incorreta?",
      "options": [
        "Enviar automaticamente todas as respostas geradas.",
        "Remover o tratamento de erros para o fluxo ficar mais rápido.",
        "Incluir validação da resposta e aprovação humana antes do envio.",
        "Usar mensagens em massa para todos os contatos."
      ],
      "correctIndex": 2
    },
    {
      "question": "Um colega deseja colar a planilha com dados reais de clientes em uma ferramenta de IA gratuita não autorizada pela empresa. Qual a conduta correta?",
      "options": [
        "Orientar a não usar dados reais em ferramentas não autorizadas, seguindo a política da empresa e a LGPD.",
        "Permitir, desde que a ferramenta seja famosa.",
        "Permitir, se a planilha for enviada à noite.",
        "Apagar a planilha original para evitar vazamentos."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um projeto de IA atendeu 600 solicitações no mês, com custo total de R$ 120,00 no período. Qual é o custo médio por atendimento, considerando apenas esse custo?",
      "options": [
        "R$ 2,00",
        "R$ 0,20",
        "R$ 0,02",
        "R$ 5,00"
      ],
      "correctIndex": 1
    }
  ],
  "oratoria": [
    {
      "question": "No processo de comunicação, o que é o feedback?",
      "options": [
        "O canal utilizado para transmitir a mensagem, como a voz ou o vídeo.",
        "A resposta do receptor, que permite ao emissor verificar se a mensagem foi compreendida.",
        "Qualquer ruído que atrapalha a transmissão da mensagem.",
        "O conteúdo principal que o emissor deseja transmitir."
      ],
      "correctIndex": 1
    },
    {
      "question": "Durante uma apresentação, Joana esquece o próximo tópico e sente o coração acelerar. Segundo o protocolo estudado, qual é a conduta mais adequada?",
      "options": [
        "Pedir desculpas várias vezes ao público e encerrar a apresentação.",
        "Acelerar a fala para que ninguém perceba o esquecimento.",
        "Explicar ao público, em detalhes, todos os sintomas que está sentindo.",
        "Fazer uma breve pausa, respirar, consultar as palavras-chave e retomar o raciocínio."
      ],
      "correctIndex": 3
    },
    {
      "question": "Qual é a orientação correta para treinar trava-línguas?",
      "options": [
        "Priorizar a clareza: começar devagar e aumentar a velocidade apenas quando a articulação estiver adequada.",
        "Falar o mais rápido possível desde a primeira repetição.",
        "Treinar somente em silêncio, lendo mentalmente.",
        "Forçar a voz em volume alto para fortalecer as pregas vocais."
      ],
      "correctIndex": 0
    },
    {
      "question": "Sobre a interpretação da linguagem corporal, assinale a afirmativa correta.",
      "options": [
        "Braços cruzados sempre indicam que a pessoa está mentindo.",
        "Desviar o olhar é prova de insegurança e desonestidade.",
        "Nenhum gesto isolado permite determinar com segurança se alguém está mentindo ou inseguro.",
        "A linguagem corporal é um método infalível para ler pensamentos."
      ],
      "correctIndex": 2
    },
    {
      "question": "Em uma entrevista, pedem: \"Conte uma situação em que você resolveu um problema.\" Qual método é o mais indicado e o que significa?",
      "options": [
        "PREP: Ponto, Razão, Exemplo e Ponto.",
        "STAR: Situação, Tarefa, Ação e Resultado.",
        "5W2H: sete perguntas para planejar uma ação.",
        "Técnica dos três pontos: três ideias principais."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um colega pede, pela terceira vez no mês, que você cubra o turno dele, mas você tem um compromisso. Qual resposta é assertiva?",
      "options": [
        "\"Desta vez não vou conseguir, já tenho um compromisso. Posso ajudar a procurar outra pessoa.\"",
        "\"Tá bom, de novo...\" (aceitando, mas irritado).",
        "\"Você é folgado e só pensa em você!\"",
        "\"Nossa, que surpresa você me pedir isso...\" (em tom irônico)."
      ],
      "correctIndex": 0
    },
    {
      "question": "Ao final de uma apresentação com sessão de perguntas, qual é a prática recomendada?",
      "options": [
        "Encerrar com \"bom, acho que é isso\".",
        "Terminar imediatamente após a última pergunta, mesmo que tenha sido fraca.",
        "Pedir desculpas pelos erros cometidos durante a fala.",
        "Após as perguntas, fazer um encerramento curto com resumo e chamada para ação."
      ],
      "correctIndex": 3
    },
    {
      "question": "Um candidato ficou dois anos fora do mercado cuidando de um familiar. Como deve comunicar isso na entrevista?",
      "options": [
        "Omitir o período e inventar um emprego para não perder a vaga.",
        "Fazer uma explicação longa, com muitos detalhes pessoais e pedidos de desculpa.",
        "Explicar com honestidade e brevidade, mostrando o que desenvolveu e sua disponibilidade atual.",
        "Dizer que não quer falar sobre o assunto e mudar de tema."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual é um cuidado correto ao usar assistentes de inteligência artificial para treinar oratória?",
      "options": [
        "Não compartilhar dados confidenciais, informações de clientes ou gravações de terceiros sem autorização.",
        "Usar a IA para diagnosticar transtornos de ansiedade.",
        "Decorar palavra por palavra as respostas geradas pela IA.",
        "Aceitar todas as avaliações da IA como definitivas, sem análise crítica."
      ],
      "correctIndex": 0
    },
    {
      "question": "Durante a apresentação de resultados à diretoria, você recebe uma pergunta cuja resposta não sabe. Qual é a conduta mais profissional?",
      "options": [
        "Inventar um número aproximado para não demonstrar insegurança.",
        "Dizer: \"Não disponho dessa informação neste momento, mas posso verificá-la e retornar.\"",
        "Ignorar a pergunta e seguir para o próximo slide.",
        "Responder que a pergunta não é relevante para a reunião."
      ],
      "correctIndex": 1
    }
  ],
  "lideranca-equipe": [
    {
      "question": "Daniela foi promovida a encarregada e passou a fazer sozinha as tarefas atrasadas para evitar cobrar ex-colegas. Qual atitude está mais alinhada à liderança eficiente?",
      "options": [
        "Continuar fazendo as tarefas para preservar as amizades.",
        "Advertir publicamente os ex-colegas para mostrar autoridade.",
        "Conversar individualmente com fatos, aplicar as mesmas regras a todos e acompanhar os combinados.",
        "Pedir ao gerente que transfira os ex-colegas de setor."
      ],
      "correctIndex": 2
    },
    {
      "question": "Sobre o uso do DISC e do modelo dos quatro animais nas empresas, é correto afirmar:",
      "options": [
        "São diagnósticos psicológicos e devem definir contratações.",
        "São ferramentas de reflexão sobre tendências comportamentais e não devem ser critério exclusivo de contratação, promoção ou desligamento.",
        "Classificam as pessoas de forma definitiva.",
        "Substituem a entrevista por competências."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um líder percebe que uma colaboradora tem chorado e feito muitas horas extras. Qual a conduta adequada?",
      "options": [
        "Dizer que ela provavelmente está com depressão.",
        "Ignorar, pois saúde é assunto pessoal.",
        "Conversar em particular, ajustar a distribuição do trabalho e encaminhar ao RH/apoio especializado, sem diagnosticar.",
        "Comentar a situação com a equipe para que todos ajudem."
      ],
      "correctIndex": 2
    },
    {
      "question": "A técnica SBI orienta o feedback a partir de:",
      "options": [
        "Situação, Comportamento observável e Impacto.",
        "Salário, Benefícios e Incentivos.",
        "Sentimento, Bronca e Intimidação.",
        "Sinceridade, Brevidade e Ironia."
      ],
      "correctIndex": 0
    },
    {
      "question": "Em uma pesquisa eNPS com 50 respostas, houve 22 promotores, 18 neutros e 10 detratores. O eNPS é:",
      "options": [
        "+12.",
        "+24.",
        "+44.",
        "−24."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual prática está correta em um processo seletivo?",
      "options": [
        "Perguntar à candidata se pretende engravidar.",
        "Exigir \"boa aparência\" e idade máxima no anúncio.",
        "Usar entrevista estruturada com perguntas por competências e critérios definidos previamente.",
        "Escolher o candidato com quem o entrevistador mais se identificou."
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma avaliação de desempenho justa deve considerar:",
      "options": [
        "Apenas a impressão do último mês.",
        "Evidências, condições de trabalho, recursos disponíveis e critérios previamente comunicados.",
        "A simpatia do colaborador.",
        "A mesma nota para todos, para evitar conflitos."
      ],
      "correctIndex": 1
    },
    {
      "question": "Em um mês houve 4 admissões, 2 desligamentos e média de 50 colaboradores. Pela metodologia que usa a média de admissões e desligamentos, o turnover é:",
      "options": [
        "4%.",
        "6%.",
        "8%.",
        "12%."
      ],
      "correctIndex": 1
    },
    {
      "question": "Desde 26 de maio de 2026, a NR-01 exige expressamente que o gerenciamento de riscos ocupacionais inclua os fatores de riscos psicossociais. Esse gerenciamento deve focar principalmente:",
      "options": [
        "Nas condições e na organização do trabalho, como metas, jornada, autonomia e relações.",
        "No diagnóstico psicológico individual feito pelo líder.",
        "Apenas em palestras motivacionais.",
        "Na identificação dos colaboradores \"mais fracos\"."
      ],
      "correctIndex": 0
    },
    {
      "question": "Sobre o uso de inteligência artificial na gestão de pessoas, é correto:",
      "options": [
        "Inserir atestados e avaliações nominais para a IA decidir desligamentos.",
        "Usar dados fictícios ou anonimizados, revisar o resultado e manter as decisões sobre pessoas com o julgamento humano.",
        "Aceitar as respostas sem revisão, pois a IA não erra.",
        "Usar a IA para ranquear e excluir candidatos automaticamente."
      ],
      "correctIndex": 1
    }
  ],
  "assistente-compras": [
    {
      "question": "Um assistente de compras recebe de um colega o pedido para aprovar uma compra de R$ 15.000,00, embora sua alçada não permita. Qual a atitude correta?",
      "options": [
        "Aprovar, pois o colega é de confiança.",
        "Recusar e orientar que a aprovação seja feita por quem tem a alçada definida na política.",
        "Dividir a compra em dois pedidos menores para caber na sua alçada.",
        "Emitir o pedido e pedir a aprovação depois."
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma solicitação chega com o texto \"comprar luvas\", sem tipo, tamanho, unidade e quantidade. O que fazer antes de cotar?",
      "options": [
        "Cotar o modelo mais barato do mercado.",
        "Comprar a mesma quantidade da última compra.",
        "Cotar vários modelos e deixar o fornecedor decidir.",
        "Devolver ao solicitante pedindo as informações que faltam para completar a solicitação."
      ],
      "correctIndex": 3
    },
    {
      "question": "Na matriz com pesos Qualidade 30%, Preço 25%, Prazo 25%, Atendimento 10% e Documentação 10%, um fornecedor tem notas 9, 7, 8, 9 e 10. Qual a nota ponderada?",
      "options": [
        "8,35",
        "8,60",
        "7,90",
        "8,00"
      ],
      "correctIndex": 0
    },
    {
      "question": "Fornecedor A: 100 unidades a R$ 25,00 + frete de R$ 200,00. Fornecedor B: 100 unidades a R$ 26,00 com frete grátis. Considerando apenas o custo total, qual a conclusão?",
      "options": [
        "A é melhor, pois tem menor preço unitário.",
        "Os dois têm o mesmo custo total.",
        "B é melhor, com custo total de R$ 2.600,00 contra R$ 2.700,00 de A.",
        "Não é possível comparar sem saber a marca."
      ],
      "correctIndex": 2
    },
    {
      "question": "O que significa BATNA em uma negociação de compras?",
      "options": [
        "O preço máximo que o fornecedor aceita receber.",
        "A melhor alternativa disponível caso não se chegue a um acordo.",
        "O desconto mínimo exigido pela política.",
        "A faixa em que comprador e vendedor podem fechar negócio."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um pedido de 1.000 caixas teve entregas de 400 e 350 caixas. Qual o saldo pendente (backorder)?",
      "options": [
        "250 caixas.",
        "350 caixas.",
        "600 caixas.",
        "750 caixas."
      ],
      "correctIndex": 0
    },
    {
      "question": "Consumo médio diário de 20 unidades, prazo de reposição de 5 dias e estoque de segurança de 30 unidades. Qual o ponto de pedido?",
      "options": [
        "100 unidades.",
        "150 unidades.",
        "30 unidades.",
        "130 unidades."
      ],
      "correctIndex": 3
    },
    {
      "question": "O que é o three-way match?",
      "options": [
        "A cotação com três fornecedores.",
        "O pagamento em três parcelas.",
        "A conferência entre pedido de compra, nota fiscal e mercadoria recebida antes de liberar o pagamento.",
        "A aprovação da compra por três gestores."
      ],
      "correctIndex": 2
    },
    {
      "question": "De 100 pedidos avaliados, 85 foram entregues no prazo e completos. Qual indicador e resultado correspondem a essa informação?",
      "options": [
        "OTIF de 85%.",
        "Saving de 85%.",
        "Giro de estoque de 85 vezes.",
        "Índice de compras emergenciais de 15%."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um fornecedor oferece um \"agrado\" pessoal ao assistente caso seja escolhido na cotação. Qual a conduta correta?",
      "options": [
        "Aceitar, desde que o fornecedor tenha o menor preço.",
        "Recusar a vantagem e comunicar pelos canais da empresa, mantendo a escolha por critérios objetivos.",
        "Aceitar e não contar a ninguém.",
        "Escolher o fornecedor, mas recusar o presente depois."
      ],
      "correctIndex": 1
    }
  ],
  "gerente": [
    {
      "question": "Um gerente de supermercado monta a escala de caixas e repositores por horário de pico. Qual função administrativa ele está exercendo principalmente?",
      "options": [
        "Controle",
        "Organização",
        "Direção",
        "Planejamento estratégico"
      ],
      "correctIndex": 1
    },
    {
      "question": "Segundo a liderança situacional, qual estilo é mais indicado para um colaborador recém-contratado, entusiasmado, mas que ainda comete erros de procedimento?",
      "options": [
        "Delegar",
        "Apoiar",
        "Direcionar (muita orientação)",
        "Liberal (não interferir)"
      ],
      "correctIndex": 2
    },
    {
      "question": "Efetivo médio de 50 pessoas, 7 admissões e 3 desligamentos no mês. Pela metodologia [(admissões + desligamentos) ÷ 2] ÷ efetivo médio, o turnover é:",
      "options": [
        "6%",
        "10%",
        "14%",
        "20%"
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual fala representa uma comunicação assertiva diante de atrasos de um colaborador?",
      "options": [
        "\"Tudo bem, não tem problema.\"",
        "\"Você é irresponsável, da próxima vez está na rua!\"",
        "\"Você chegou 30 minutos atrasado hoje e na segunda. Preciso que esteja no horário. O que está acontecendo?\"",
        "Ignorar o fato para evitar conflito."
      ],
      "correctIndex": 2
    },
    {
      "question": "Na Matriz GUT, um problema com Gravidade 5, Urgência 4 e Tendência 3 tem prioridade igual a:",
      "options": [
        "12",
        "20",
        "60",
        "35"
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma loja faturou R$ 100.000,00 em 500 vendas. O ticket médio é:",
      "options": [
        "R$ 50,00",
        "R$ 200,00",
        "R$ 500,00",
        "R$ 2.000,00"
      ],
      "correctIndex": 1
    },
    {
      "question": "Custos e despesas fixas de R$ 30.000,00 e margem de contribuição de 40%. O ponto de equilíbrio é:",
      "options": [
        "R$ 12.000,00",
        "R$ 42.000,00",
        "R$ 75.000,00",
        "R$ 120.000,00"
      ],
      "correctIndex": 2
    },
    {
      "question": "Consumo médio de 40 unidades por dia, prazo de entrega de 5 dias e estoque de segurança de 120 unidades. O ponto de reposição é:",
      "options": [
        "200 unidades",
        "160 unidades",
        "320 unidades",
        "600 unidades"
      ],
      "correctIndex": 2
    },
    {
      "question": "Sobre o cargo de gerente e o controle de jornada, é correto afirmar:",
      "options": [
        "Todo gerente está automaticamente dispensado de controle de ponto e horas extras.",
        "A exclusão do controle de jornada exige poderes reais de gestão e padrão salarial com gratificação de, no mínimo, 40%, conforme o art. 62, II, da CLT.",
        "Basta constar o título \"gerente\" na carteira de trabalho.",
        "Gerentes nunca podem receber horas extras."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual atitude representa uso responsável de inteligência artificial na gestão?",
      "options": [
        "Colar a planilha com nomes, CPF e salários dos colaboradores em uma ferramenta gratuita.",
        "Deixar a IA decidir quem será desligado.",
        "Usar dados fictícios ou anonimizados e revisar o conteúdo gerado antes de utilizá-lo.",
        "Enviar o texto da IA à diretoria sem conferir os números."
      ],
      "correctIndex": 2
    }
  ],
  "telemarketing": [
    {
      "question": "No telemarketing receptivo:",
      "options": [
        "A empresa liga para o cliente para oferecer produtos e serviços.",
        "O cliente procura a empresa pelo telefone ou pelos canais digitais.",
        "O atendimento acontece apenas de forma presencial.",
        "Todo o atendimento é feito somente por robôs."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual técnica ajuda a evitar erros e retrabalho, confirmando que o operador entendeu corretamente o pedido do cliente?",
      "options": [
        "Paráfrase: repetir com as próprias palavras o que o cliente disse e confirmar.",
        "Falar mais rápido para encerrar a ligação logo.",
        "Interromper o cliente para ganhar tempo.",
        "Usar gírias para criar intimidade com o cliente."
      ],
      "correctIndex": 0
    },
    {
      "question": "Sobre transferências e escalonamentos no SAC, qual é a conduta correta?",
      "options": [
        "Transferir sempre que a ligação ficar difícil, para encerrar logo o atendimento.",
        "Desligar sem avisar quando não souber a resposta.",
        "Transferir ou escalonar somente conforme as regras, explicando ao cliente e repassando o histórico, nunca para se livrar dele.",
        "Pedir que o cliente ligue mais tarde, sem informar protocolo."
      ],
      "correctIndex": 2
    },
    {
      "question": "Na venda consultiva por telefone, o operador deve:",
      "options": [
        "Oferecer o produto mais caro logo no início da ligação.",
        "Insistir até o cliente aceitar a oferta.",
        "Prometer benefícios que o produto não tem para fechar a venda.",
        "Entender as necessidades do cliente antes de oferecer e apresentar os benefícios, sempre com verdade."
      ],
      "correctIndex": 3
    },
    {
      "question": "Um candidato digitou 1.500 toques em 5 minutos em um teste de digitação. Considerando que cada palavra corresponde a 5 toques, qual foi a velocidade em palavras por minuto (PPM)?",
      "options": [
        "300 PPM",
        "60 PPM",
        "75 PPM",
        "30 PPM"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma dívida de R$ 600,00 recebeu 20% de desconto para acordo e foi parcelada em 4 vezes iguais. Qual é o valor de cada parcela?",
      "options": [
        "R$ 120,00",
        "R$ 150,00",
        "R$ 30,00",
        "R$ 480,00"
      ],
      "correctIndex": 0
    },
    {
      "question": "Durante uma ligação, o cliente passa a ofender e ameaçar o operador. A conduta adequada é:",
      "options": [
        "Responder no mesmo tom para impor respeito.",
        "Desligar imediatamente sem registrar nada.",
        "Seguir a política da empresa, registrar a ocorrência e acionar a supervisão.",
        "Expor o cliente nas redes sociais."
      ],
      "correctIndex": 2
    },
    {
      "question": "O que o indicador FCR (First Contact Resolution) mede?",
      "options": [
        "O tempo médio de duração dos atendimentos.",
        "A resolução da demanda do cliente já no primeiro contato.",
        "O percentual de ligações abandonadas na fila.",
        "O tempo de espera até o cliente ser atendido."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um cliente pergunta se precisa informar a senha do cartão para confirmar o cadastro. O operador deve:",
      "options": [
        "Orientar que nunca informe senhas ou códigos, pois eles não devem ser solicitados no atendimento.",
        "Pedir a senha para agilizar a confirmação.",
        "Anotar a senha no CRM para os próximos atendimentos.",
        "Pedir que o cliente envie a senha pelo WhatsApp."
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual é o uso responsável da inteligência artificial no telemarketing?",
      "options": [
        "Colar dados reais de clientes em ferramentas de IA para gerar respostas.",
        "Deixar o chatbot responder tudo, sem passar o histórico ao operador.",
        "Usar abreviações nas mensagens para ganhar tempo.",
        "Usar a IA para treinar e revisar textos, sem inserir dados de clientes."
      ],
      "correctIndex": 3
    }
  ],
  "auxiliar-faturamento": [
    {
      "question": "Uma empresa faturou hoje uma venda de R$ 4.800,00 com boleto para 30 dias. O que é correto afirmar?",
      "options": [
        "O valor já entrou no caixa e é o lucro da venda.",
        "A venda gerou uma conta a receber; o dinheiro entra no pagamento do boleto.",
        "Como é a prazo, a nota fiscal só deve ser emitida no vencimento.",
        "O valor deve ser registrado como despesa."
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao conferir um pedido, o auxiliar percebe desconto de 15%, acima da alçada do vendedor (10%). Qual a conduta correta?",
      "options": [
        "Emitir a nota e avisar depois.",
        "Reduzir o desconto por conta própria.",
        "Não emitir e solicitar autorização ao responsável pela alçada.",
        "Cancelar o pedido no sistema."
      ],
      "correctIndex": 2
    },
    {
      "question": "Qual afirmação sobre DANFE e XML está correta?",
      "options": [
        "O DANFE é o documento fiscal; o XML é opcional.",
        "O XML autorizado é o documento fiscal; o DANFE é sua representação auxiliar.",
        "DANFE e XML são documentos de operações diferentes.",
        "O XML só é necessário em vendas a consumidor final."
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma distribuidora de Goiás revende mercadoria a um cliente contribuinte de Minas Gerais. O CFOP dessa saída começará, em regra, por qual dígito?",
      "options": [
        "1",
        "2",
        "5",
        "6"
      ],
      "correctIndex": 3
    },
    {
      "question": "Pedido de R$ 2.000,00 com desconto de 10%. Qual o valor após o desconto?",
      "options": [
        "R$ 1.800,00",
        "R$ 1.900,00",
        "R$ 2.200,00",
        "R$ 200,00"
      ],
      "correctIndex": 0
    },
    {
      "question": "Após transmitir uma NF-e, quando ela pode ser considerada autorizada?",
      "options": [
        "Assim que o botão “Transmitir” é clicado.",
        "Quando o DANFE é impresso.",
        "Quando há retorno de autorização com protocolo do sistema autorizador.",
        "Quando o cliente recebe o e-mail."
      ],
      "correctIndex": 2
    },
    {
      "question": "A NF-e saiu com o número do endereço do destinatário digitado errado; o cliente é o mesmo e os valores estão corretos. Qual procedimento é o mais adequado, em regra?",
      "options": [
        "Carta de Correção Eletrônica.",
        "Inutilização da numeração.",
        "Nota complementar.",
        "Emitir outra nota igual sem cancelar a primeira."
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma nota de R$ 6.000,00 foi parcelada em 3 vezes iguais e o cliente pagou a primeira parcela. Qual o saldo pendente?",
      "options": [
        "R$ 2.000,00",
        "R$ 3.000,00",
        "R$ 4.000,00",
        "R$ 6.000,00"
      ],
      "correctIndex": 2
    },
    {
      "question": "Sobre a Reforma Tributária do consumo, é correto afirmar que:",
      "options": [
        "ICMS e ISS já foram extintos.",
        "A CBS substitui PIS e COFINS, e o IBS substituirá gradualmente ICMS e ISS, com convivência de tributos durante a transição.",
        "O IBS é um imposto exclusivamente federal.",
        "As notas fiscais não terão nenhuma alteração."
      ],
      "correctIndex": 1
    },
    {
      "question": "Qual uso da inteligência artificial é adequado na rotina de faturamento?",
      "options": [
        "Inserir XML reais de clientes para a IA conferir.",
        "Usar a IA como fonte única para definir o CFOP de produtos novos.",
        "Pedir à IA exercícios de cálculo com dados fictícios e revisar as respostas.",
        "Compartilhar a senha do certificado para a IA emitir notas."
      ],
      "correctIndex": 2
    }
  ],
  "lideranca-estacionamentos": [
    {
      "question": "Rafael foi promovido de manobrista a líder e dois antigos colegas passaram a chegar atrasados e a fazer piadas sobre a promoção diante de clientes. Qual é a conduta mais adequada?",
      "options": [
        "Ignorar para manter a amizade e evitar conflitos.",
        "Repreender os dois em voz alta na frente da equipe para mostrar autoridade.",
        "Conversar com cada um em particular, apresentar os fatos e combinar expectativas iguais para todos.",
        "Pedir ao supervisor que transfira os dois para outra unidade imediatamente."
      ],
      "correctIndex": 2
    },
    {
      "question": "Sobre os modelos DISC e dos quatro animais, é correto afirmar que:",
      "options": [
        "Servem para decidir sozinhos quem será contratado ou desligado.",
        "São ferramentas educativas para adaptar a comunicação e não são diagnósticos psicológicos.",
        "Medem a inteligência e a capacidade profissional do colaborador.",
        "Só podem ser usados com manobristas experientes."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um manobrista entregou um veículo sem conferir o ticket. Qual feedback segue o método SBI?",
      "options": [
        "“Você é desatento e sempre faz tudo errado.”",
        "“Hoje, às 10h, na entrega do térreo, você entregou o veículo sem conferir o ticket, e a chave poderia ter ido para a pessoa errada.”",
        "“Se acontecer de novo, você está fora.”",
        "“Todo mundo erra, deixa para lá.”"
      ],
      "correctIndex": 1
    },
    {
      "question": "Na seleção de manobristas, a avaliação prática de condução deve ser:",
      "options": [
        "Dispensada se o candidato tiver CNH.",
        "Feita com o veículo de um cliente, para ser mais realista.",
        "Presencial, em área controlada, por profissional autorizado pela empresa.",
        "Substituída pela conclusão deste curso online."
      ],
      "correctIndex": 2
    },
    {
      "question": "Em um sábado de evento, três manobristas faltam. Qual medida é adequada?",
      "options": [
        "Suprimir os intervalos dos presentes para cobrir as ausências.",
        "Acionar volantes ou reserva, priorizar postos críticos, comunicar o supervisor e registrar as ausências.",
        "Pedir que os operadores de caixa sem habilitação ajudem a manobrar.",
        "Aumentar a velocidade das manobras para compensar."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um cliente alega dano no veículo na entrega. O líder deve:",
      "options": [
        "Prometer ressarcimento imediato para evitar reclamação.",
        "Negar o dano e encerrar o atendimento.",
        "Acolher o cliente, registrar os fatos com fotos autorizadas e encaminhar ao setor responsável, sem prometer indenização.",
        "Descontar o valor do manobrista que recebeu o veículo."
      ],
      "correctIndex": 2
    },
    {
      "question": "Um cliente apresenta o comprovante de PIX na tela do celular. A conduta correta do caixa é:",
      "options": [
        "Liberar a saída apenas pelo comprovante mostrado.",
        "Confirmar o recebimento no sistema ou extrato autorizado antes de liberar.",
        "Pedir que o cliente envie o comprovante para o WhatsApp pessoal do caixa.",
        "Recusar qualquer pagamento por PIX."
      ],
      "correctIndex": 1
    },
    {
      "question": "Na avaliação de desempenho, a prática correta é:",
      "options": [
        "Avaliar com base apenas na simpatia pelo colaborador.",
        "Considerar somente os acontecimentos da última semana.",
        "Usar critérios objetivos e evidências, evitando favoritismo e discriminação.",
        "Penalizar ausências justificadas por atestado."
      ],
      "correctIndex": 2
    },
    {
      "question": "Após um raspão leve, o encarregado quer descontar o conserto do salário do manobrista. Segundo o art. 462 da CLT:",
      "options": [
        "O desconto é sempre permitido, sem análise.",
        "O desconto por dano só é possível se acordado ou em caso de dolo, após apuração e análise do RH/DP.",
        "O líder pode decidir e anunciar o desconto à equipe.",
        "O desconto é obrigatório em todos os casos."
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma unidade atendeu 5.000 veículos e registrou 5 avarias. Qual é o índice de avarias registradas?",
      "options": [
        "1%",
        "0,5%",
        "0,10%",
        "10%"
      ],
      "correctIndex": 2
    }
  ],
  "marketing-digital": [
    {
      "question": "Uma marmitaria percebe que 70% dos pedidos vêm de trabalhadores de um prédio comercial e passa a criar conteúdos e ofertas pensando em \"Carlos, 41 anos, gerente, que tem 40 minutos de almoço\". O que a empresa criou?",
      "options": [
        "Um funil de vendas",
        "Uma persona baseada em dados reais",
        "Uma análise SWOT",
        "Uma palavra-chave de cauda longa"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma loja quer pedir aos clientes que avaliem a empresa no Google. Qual atitude está de acordo com as boas práticas e as regras apresentadas no curso?",
      "options": [
        "Oferecer desconto apenas para quem der 5 estrelas",
        "Pedir a amigos que publiquem avaliações positivas",
        "Pedir aos clientes reais uma avaliação honesta, sem condicionar benefícios à nota",
        "Apagar as avaliações negativas"
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma social media percebe que um post teve alcance de 1.000 contas e 1.500 impressões. O que isso significa?",
      "options": [
        "1.500 pessoas diferentes viram o post",
        "1.000 pessoas diferentes viram o post, e ele foi exibido 1.500 vezes",
        "O post teve 1.500 curtidas",
        "O post foi compartilhado 1.000 vezes"
      ],
      "correctIndex": 1
    },
    {
      "question": "Ao exportar no Canva uma arte para o feed com bastante texto, qual opção é a mais indicada para manter nitidez?",
      "options": [
        "PNG",
        "MP4",
        "PDF Impressão para publicar no Instagram",
        "GIF"
      ],
      "correctIndex": 0
    },
    {
      "question": "Qual texto comercial está de acordo com a ética e o Código de Defesa do Consumidor?",
      "options": [
        "\"Últimas unidades!\" (com estoque cheio)",
        "\"Emagreça 10 kg em 15 dias, garantido\"",
        "\"Turma com 30 vagas; inscrições até 15/03 ou até preencher\" (informações verdadeiras)",
        "\"O melhor curso do mundo, aprovado por todos\""
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma eletricista que atende em domicílio quer aparecer no Google Maps. Qual orientação está correta?",
      "options": [
        "Criar perfis em vários endereços falsos para aparecer em mais bairros",
        "Colocar \"Melhor Eletricista Barato\" no nome da empresa",
        "Criar o Google Perfil da Empresa com o nome real e configurar a área de atendimento",
        "Usar um endereço de escritório virtual onde não há atendimento"
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma campanha teve investimento de R$ 300,00 e gerou 15 vendas atribuídas. Qual é o CPA?",
      "options": [
        "R$ 4,50",
        "R$ 15,00",
        "R$ 20,00",
        "R$ 45,00"
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma loja quer enviar promoções por e-mail. Qual prática é a correta?",
      "options": [
        "Comprar uma lista de 20 mil e-mails para ganhar tempo",
        "Enviar apenas para contatos que autorizaram, com link visível de descadastramento",
        "Enviar promoções várias vezes por dia para todos",
        "Esconder o link de descadastramento"
      ],
      "correctIndex": 1
    },
    {
      "question": "Um profissional pediu a uma IA estatísticas sobre o mercado e recebeu números com uma citação de pesquisa. Qual é a conduta correta antes de publicar?",
      "options": [
        "Publicar, pois a IA não erra",
        "Verificar os dados em fontes confiáveis e, se não forem confirmados, não usá-los",
        "Arredondar os números para parecerem mais confiáveis",
        "Retirar a fonte e manter os números"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma freelancer calculou custo total de R$ 800,00 para um serviço e deseja margem de 20% sobre o preço final. Qual é o preço calculado?",
      "options": [
        "R$ 960,00",
        "R$ 1.000,00",
        "R$ 820,00",
        "R$ 1.600,00"
      ],
      "correctIndex": 1
    }
  ],
  "auxiliar-escritorio": [
    {
      "question": "O gerente pede: “Resolva aquele assunto do contrato”. Lucas, auxiliar de escritório, não sabe de qual contrato se trata. Qual é a atitude mais adequada?",
      "options": [
        "Escolher o contrato mais recente e enviá-lo ao cliente.",
        "Aguardar que o gerente volte a cobrar.",
        "Confirmar qual é o contrato, o que deve ser feito e para quando.",
        "Pedir que outro colega assuma a tarefa."
      ],
      "correctIndex": 2
    },
    {
      "question": "Um portador entrega um conjunto de guias e o auxiliar percebe que falta uma página. Como deve proceder?",
      "options": [
        "Registrar o recebimento com a situação “Pendente”, anotar o que falta e avisar o remetente.",
        "Registrar como completo e avisar depois.",
        "Descartar o conjunto, por estar incompleto.",
        "Arquivar as guias sem registro até a página chegar."
      ],
      "correctIndex": 0
    },
    {
      "question": "O auxiliar precisa enviar o mesmo comunicado a 50 clientes, sem que um veja o endereço de e-mail do outro. Qual campo deve usar para os clientes?",
      "options": [
        "Para.",
        "CC.",
        "Assunto.",
        "CCO."
      ],
      "correctIndex": 3
    },
    {
      "question": "Bianca vai sair da mesa por alguns minutos e a tela mostra dados de clientes. Qual ação protege as informações sem fechar o trabalho?",
      "options": [
        "Pressionar Windows + D para mostrar a área de trabalho.",
        "Pressionar Windows + L para bloquear o computador.",
        "Pressionar Ctrl + P.",
        "Diminuir o brilho da tela."
      ],
      "correctIndex": 1
    },
    {
      "question": "Em uma planilha, B2 tem o valor da conta (R$ 200,00) e C2, o valor pago (R$ 150,00). O que mostrará a fórmula =SE(C2>=B2;\"Pago\";\"Pendente\")?",
      "options": [
        "Pago.",
        "50.",
        "Pendente.",
        "Verdadeiro."
      ],
      "correctIndex": 2
    },
    {
      "question": "O escritório usa 1 resma de papel por dia, o fornecedor entrega em 3 dias úteis e a segurança é de 2 resmas. Qual é o estoque mínimo?",
      "options": [
        "5 resmas.",
        "3 resmas.",
        "6 resmas.",
        "2 resmas."
      ],
      "correctIndex": 0
    },
    {
      "question": "Chega um e-mail, em nome de um fornecedor, informando nova conta bancária e pedindo pagamento imediato. O que o auxiliar deve fazer?",
      "options": [
        "Encaminhar o pagamento para não atrasar.",
        "Responder ao e-mail perguntando se é verdade.",
        "Alterar o cadastro e avisar o Financeiro depois.",
        "Não encaminhar o pagamento e confirmar pelo telefone oficial que já consta no cadastro."
      ],
      "correctIndex": 3
    },
    {
      "question": "Ao conferir um espelho de ponto, o auxiliar nota que falta a marcação de volta do intervalo de um colega. Qual é o procedimento correto?",
      "options": [
        "Preencher com o horário habitual do colega.",
        "Registrar a ocorrência, solicitar a justificativa e encaminhar ao Departamento Pessoal.",
        "Apagar as demais marcações do dia.",
        "Ignorar, pois o colega estava presente."
      ],
      "correctIndex": 1
    },
    {
      "question": "Para usar uma ferramenta de inteligência artificial na revisão de um texto de trabalho, a prática correta é:",
      "options": [
        "Substituir dados pessoais e confidenciais por dados fictícios e conferir o resultado.",
        "Enviar o documento original, com nomes e CPF, para maior precisão.",
        "Usar a resposta sem ler, porque a ferramenta não erra.",
        "Informar a senha do sistema para a ferramenta buscar o arquivo."
      ],
      "correctIndex": 0
    },
    {
      "question": "Em um mês, foram recebidas 50 demandas e 45 foram concluídas no prazo. Qual é o índice de cumprimento de prazos?",
      "options": [
        "45%.",
        "95%.",
        "90%.",
        "5%."
      ],
      "correctIndex": 2
    }
  ],
  "gerente-posto": [
    {
      "question": "Renata chega ao posto e, no mesmo momento, descobre que um frentista faltou, que o caixa da noite tem diferença de R$ 18,00 e que um bico está pingando combustível. Qual deve ser a primeira providência?",
      "options": [
        "Conferir a diferença do caixa da noite.",
        "Isolar o bico com segurança e acionar a assistência autorizada.",
        "Publicar a vaga para contratar outro frentista.",
        "Enviar o relatório mensal à direção."
      ],
      "correctIndex": 1
    },
    {
      "question": "Um frentista com ótimas vendas chegou atrasado quatro vezes em duas semanas. Qual é a conduta mais adequada do gerente?",
      "options": [
        "Ignorar, porque ele vende bem.",
        "Chamar a atenção dele na frente dos clientes.",
        "Conversar em particular, apresentar os fatos, ouvir a causa e combinar a correção com data de revisão.",
        "Retirar o valor dos atrasos do caixa do turno."
      ],
      "correctIndex": 2
    },
    {
      "question": "Um colaborador terminou o turno às 23h. Para respeitar o descanso mínimo entre duas jornadas, ele só poderá iniciar o próximo turno a partir de:",
      "options": [
        "10h do dia seguinte.",
        "6h do dia seguinte.",
        "7h do dia seguinte.",
        "8h do dia seguinte."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um tanque abriu o dia com 10.000 litros, recebeu 5.000 e vendeu 3.500. A medição autorizada indicou 11.470 litros. Qual é a interpretação correta?",
      "options": [
        "Houve furto de 30 litros.",
        "A medição deve ser alterada para 11.500 litros.",
        "Sobraram 30 litros.",
        "Há falta de 30 litros em relação ao teórico (0,26%), que deve ser registrada e acompanhada, sem concluir a causa."
      ],
      "correctIndex": 3
    },
    {
      "question": "No fechamento, o turno registrou R$ 2.500,00 em dinheiro, R$ 3.200,00 em Pix, R$ 8.500,00 em cartões e R$ 1.800,00 em vendas faturadas. É correto afirmar que:",
      "options": [
        "O faturamento foi de R$ 5.700,00.",
        "O faturamento foi de R$ 16.000,00, e o recebimento imediato, de R$ 5.700,00.",
        "O recebimento imediato foi de R$ 16.000,00.",
        "O valor a receber é de R$ 8.500,00."
      ],
      "correctIndex": 1
    },
    {
      "question": "Na loja de conveniência, chegaram dois lotes de iogurte. O lote que chegou por último vence primeiro. Qual lote deve ser vendido antes?",
      "options": [
        "O que chegou primeiro, pelo PEPS.",
        "O de maior quantidade.",
        "O que vence primeiro, pelo PVPS.",
        "O mais caro."
      ],
      "correctIndex": 2
    },
    {
      "question": "Durante uma fiscalização, o agente pede um certificado que está no escritório de contabilidade. O gerente deve:",
      "options": [
        "Informar onde o documento está, providenciar o envio e registrar a pendência.",
        "Dizer que o documento não é necessário.",
        "Apresentar um documento parecido.",
        "Impedir a continuidade da fiscalização."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um motorista quer abastecer com o motor ligado porque está com pressa. O frentista pede orientação ao gerente. O que ele deve orientar?",
      "options": [
        "Abastecer apenas a metade do tanque.",
        "Abastecer rapidamente, com atenção.",
        "Pedir que o motorista assine um termo.",
        "Não iniciar o abastecimento até que o motor seja desligado, explicando o motivo com educação."
      ],
      "correctIndex": 3
    },
    {
      "question": "Após uma troca de óleo, restaram 20 litros de óleo lubrificante usado. Qual é o destino correto?",
      "options": [
        "Descartar no ralo com bastante detergente.",
        "Armazenar em recipiente identificado e entregar a coletor autorizado, arquivando o certificado.",
        "Colocar no lixo comum, em garrafa fechada.",
        "Doar para queima."
      ],
      "correctIndex": 1
    },
    {
      "question": "O gerente quer usar uma ferramenta de inteligência artificial para preparar uma avaliação de desempenho. Qual é o uso responsável?",
      "options": [
        "Inserir nome, salário e atestados do colaborador para obter um texto mais completo.",
        "Enviar o texto gerado sem ler, para ganhar tempo.",
        "Usar dados fictícios ou anônimos, revisar o resultado e tomar a decisão pessoalmente.",
        "Deixar a ferramenta decidir quem será desligado."
      ],
      "correctIndex": 2
    }
  ],
  "gerente-supermercado": [
    {
      "question": "Às 7h40, faltando 20 minutos para a abertura, a gerente encontra quatro situações: câmara de laticínios acima do padrão de temperatura, uma etiqueta de preço desatualizada, um fornecedor sem horário marcado e um relatório atrasado. Qual deve ser tratada primeiro?",
      "options": [
        "A etiqueta de preço, porque pode ser trocada rapidamente",
        "O fornecedor, para não perder uma condição comercial",
        "A câmara de laticínios, pelo risco à saúde do consumidor",
        "O relatório, porque a direção aguarda os números"
      ],
      "correctIndex": 2
    },
    {
      "question": "Um repositor deixou oito produtos sem etiqueta. Qual atitude do gerente segue o modelo de feedback corretivo ensinado no curso?",
      "options": [
        "Falar em particular, apresentar o fato e o impacto, combinar a correção e marcar uma data de revisão",
        "Comentar o erro na frente da equipe para servir de exemplo",
        "Dizer que ele é desatento e que sempre erra",
        "Corrigir sozinho as etiquetas e não comentar nada"
      ],
      "correctIndex": 0
    },
    {
      "question": "O gerente está montando a escala de uma equipe de mercearia. Considerando a regra geral apresentada na apostila, qual modelo está correto?",
      "options": [
        "Seis dias de 7h20 e uma folga por semana",
        "Sete dias de 6 horas, sem folga na semana de promoção",
        "Seis dias de 8 horas, com uma folga a cada quinze dias",
        "Cinco dias de 8 horas, dois repousos semanais e 11 horas entre jornadas"
      ],
      "correctIndex": 3
    },
    {
      "question": "O encarregado informa que a proteção do moedor de carne está solta, e há clientes esperando no açougue. O que o gerente deve fazer?",
      "options": [
        "Autorizar o uso com cuidado até o fim do movimento",
        "Interromper o uso, sinalizar o equipamento e acionar manutenção habilitada",
        "Prender a proteção com fita e continuar o atendimento",
        "Pedir ao funcionário mais experiente que opere a máquina"
      ],
      "correctIndex": 1
    },
    {
      "question": "Um produto vende, em média, 30 unidades por dia. O fornecedor entrega em 5 dias e a loja mantém 50 unidades de estoque de segurança. Com que quantidade em estoque o pedido deve ser feito?",
      "options": [
        "80 unidades",
        "150 unidades",
        "200 unidades",
        "250 unidades"
      ],
      "correctIndex": 2
    },
    {
      "question": "A nota fiscal indica 50 caixas, mas o conferente contou 48, e o motorista pede que o documento seja assinado logo. Qual é o procedimento correto?",
      "options": [
        "Registrar a divergência antes de assinar, comunicar o responsável e lançar a quantidade real conforme orientação do fiscal",
        "Assinar o recebimento de 50 caixas e reclamar depois",
        "Lançar 50 caixas no sistema para não atrasar o estoque",
        "Descontar o valor das duas caixas do salário do conferente"
      ],
      "correctIndex": 0
    },
    {
      "question": "Um produto custa R$ 10,00 e é vendido por R$ 15,00. Desconsiderando tributos e demais despesas, qual alternativa apresenta corretamente o markup sobre o custo e a margem bruta sobre a venda?",
      "options": [
        "Markup de 33,33% e margem de 50%",
        "Markup de 50% e margem de 50%",
        "Markup de 15% e margem de 5%",
        "Markup de 50% e margem de 33,33%"
      ],
      "correctIndex": 3
    },
    {
      "question": "Na gôndola, o café está com etiqueta de R$ 9,90, mas o caixa registra R$ 12,90. O que o gerente deve orientar?",
      "options": [
        "Cobrar R$ 12,90, porque é o preço do sistema",
        "Cobrar R$ 9,90 e corrigir a causa da divergência",
        "Cobrar a média dos dois valores",
        "Suspender a venda e pedir que o cliente volte depois"
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma operadora ficou sabendo que receberia um prêmio pelo maior número de itens passados por minuto. De acordo com o conteúdo sobre a NR-17, essa prática é:",
      "options": [
        "Recomendada, porque reduz as filas",
        "Permitida, se todos concordarem por escrito",
        "Vedada, porque não se pode avaliar ou premiar operador de checkout pelo número de mercadorias ou compras",
        "Obrigatória em lojas com mais de dez caixas"
      ],
      "correctIndex": 2
    },
    {
      "question": "O gerente quer usar uma ferramenta de inteligência artificial para elaborar um relatório. Qual conduta está de acordo com a apostila?",
      "options": [
        "Usar dados fictícios ou autorizados, pedir que não invente informações e revisar o resultado",
        "Copiar a folha de pagamento com nomes e salários para ganhar tempo",
        "Aceitar as leis e os cálculos apresentados sem conferir",
        "Deixar que a ferramenta decida quem deve ser demitido"
      ],
      "correctIndex": 0
    }
  ],
  "recepcionista-hospitalar": [
    {
      "question": "Júlia está na recepção quando a filha de um paciente pergunta: \"O exame do meu pai deu alguma coisa grave?\". O resultado está disponível no sistema. O que Júlia deve fazer?",
      "options": [
        "Abrir o resultado e dizer se há valores fora do normal.",
        "Acolher a filha e chamar a equipe de saúde responsável para conversar com ela.",
        "Responder que está tudo bem, para que a família fique mais tranquila.",
        "Imprimir o resultado e pedir que ela pesquise o significado na internet."
      ],
      "correctIndex": 1
    },
    {
      "question": "No pronto atendimento, dona Lúcia, de 72 anos, é a próxima do guichê por prioridade legal. Atrás dela, um rapaz de 25 anos relata dor no peito. Qual é a conduta correta?",
      "options": [
        "Atender dona Lúcia e registrar o rapaz somente quando chegar a vez dele.",
        "Pedir ao rapaz documento e carteirinha antes de avisar a equipe.",
        "Decidir que o caso do rapaz é o mais grave e atribuir a ele uma cor de risco.",
        "Acionar a equipe assistencial para o rapaz na hora e seguir com dona Lúcia no guichê."
      ],
      "correctIndex": 3
    },
    {
      "question": "Há dois pacientes chamados José Carlos da Silva na sala de espera. Como confirmar qual deles fará o exame agora?",
      "options": [
        "Pedir que diga nome completo, data de nascimento e nome da mãe.",
        "Chamar \"José Carlos\" e atender quem se levantar primeiro.",
        "Confirmar pelo número da cadeira ou do leito em que está.",
        "Perguntar \"o senhor é o José Carlos da Silva?\" e seguir com quem disser que sim."
      ],
      "correctIndex": 0
    },
    {
      "question": "O pedido médico traz a sigla \"EEG\". Antes de agendar, o recepcionista deve:",
      "options": [
        "Marcar eletrocardiograma, que é o exame mais comum.",
        "Perguntar os sintomas do paciente para descobrir qual é o exame.",
        "Confirmar o nome por extenso e entregar somente o preparo aprovado.",
        "Orientar jejum e suspensão de medicamentos, por segurança do paciente."
      ],
      "correctIndex": 2
    },
    {
      "question": "No portal, o plano de Paulo aparece como \"ATIVO\", mas a ressonância exige autorização prévia e ainda não há senha. O que isso significa?",
      "options": [
        "O plano está ativo, mas falta solicitar a autorização do exame.",
        "O exame já está liberado, porque o plano está ativo no portal.",
        "O exame foi negado e o paciente deve ser dispensado.",
        "A recepção pode criar uma senha provisória até a resposta."
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma mãe chega com o filho com grande dificuldade para respirar e sem nenhum documento. Qual é a primeira ação?",
      "options": [
        "Abrir o cadastro com os dados que ela souber de memória.",
        "Solicitar um depósito, por não haver carteirinha do convênio.",
        "Acionar imediatamente a equipe assistencial e completar o cadastro depois.",
        "Pedir que ela busque a certidão da criança em casa."
      ],
      "correctIndex": 2
    },
    {
      "question": "No fechamento, o fundo de troco era de R$ 100,00 e entraram R$ 450,00 em dinheiro. Foram contados R$ 545,00 na gaveta. O que o operador deve concluir e fazer?",
      "options": [
        "Sobraram R$ 95,00; guardar para o próximo turno.",
        "Faltam R$ 5,00; recontar, registrar e comunicar ao financeiro.",
        "Está correto, porque o fundo não entra na conta da gaveta.",
        "Faltam R$ 5,00; completar com dinheiro próprio e não informar."
      ],
      "correctIndex": 1
    },
    {
      "question": "Em uma planilha, a situação dos pacientes está nas células D2 a D7. Qual fórmula conta quantos têm a situação \"Faltou\"?",
      "options": [
        "=SOMA(D2:D7)",
        "=MÉDIA(D2:D7;\"Faltou\")",
        "=PROCV(D2:D7)",
        "=CONT.SE(D2:D7;\"Faltou\")"
      ],
      "correctIndex": 3
    },
    {
      "question": "Um recepcionista percebe que enviou o comprovante de um paciente para o telefone errado. O que deve fazer?",
      "options": [
        "Apagar a mensagem e não comentar, para evitar preocupação na equipe.",
        "Comunicar o incidente na hora à liderança e ao encarregado de dados.",
        "Esperar para ver se alguém reclama.",
        "Pedir ao paciente que troque de número de telefone."
      ],
      "correctIndex": 1
    },
    {
      "question": "Uma recepcionista quer usar uma ferramenta de inteligência artificial não contratada pelo hospital. Qual uso está de acordo com o que foi estudado?",
      "options": [
        "Colar o prontuário de um paciente para receber um resumo.",
        "Inserir sintomas de um paciente para definir a prioridade do atendimento.",
        "Pedir um modelo genérico de aviso de atraso, sem dados reais, e revisar o texto antes de usar.",
        "Enviar a foto de um exame, trocando o nome pelas iniciais do paciente."
      ],
      "correctIndex": 2
    }
  ],
  "encarregado-limpeza": [
    {
      "question": "Às 7h15, uma auxiliar informa que o sanitário da recepção está sem papel, o cliente pede uma sala pronta para as 9h e há um piso molhado sem placa na entrada. Qual deve ser a primeira ação do encarregado?",
      "options": [
        "Preparar a sala, porque foi pedido do cliente.",
        "Repor o papel, porque é tarefa diária.",
        "Sinalizar e secar a entrada, porque há risco imediato para as pessoas.",
        "Escrever o relatório do dia."
      ],
      "correctIndex": 2
    },
    {
      "question": "Uma encarregada recém-promovida percebe que uma amiga da equipe chega atrasada com frequência. Qual conduta demonstra liderança adequada?",
      "options": [
        "Conversar em particular, apresentar os fatos, ouvir o motivo e combinar a mudança, como faria com qualquer pessoa.",
        "Não comentar, para preservar a amizade.",
        "Chamar a atenção dela na reunião, para mostrar autoridade.",
        "Marcar o ponto por ela até a situação melhorar."
      ],
      "correctIndex": 0
    },
    {
      "question": "Uma área de 2.800 m² será atendida com índice hipotético de 700 m² por trabalhador. Qual é a interpretação correta?",
      "options": [
        "São necessárias 7 pessoas, sem ajuste.",
        "A estimativa inicial é de 4 pessoas, que precisa ser ajustada conforme ambientes, frequência, pausas e exigências do contrato.",
        "São necessárias 2 pessoas, com hora extra diária.",
        "O índice de 700 m² vale para qualquer lugar."
      ],
      "correctIndex": 1
    },
    {
      "question": "Durante a limpeza de um box, o desincrustante ácido não removeu a mancha e o auxiliar pensa em aplicar água sanitária por cima. O encarregado deve:",
      "options": [
        "Autorizar, se ele usar máscara.",
        "Autorizar, se o box for grande.",
        "Pedir que aplique os dois ao mesmo tempo, para economizar tempo.",
        "Impedir, porque a combinação pode liberar gás tóxico, e orientar o uso conforme o rótulo e a FDS."
      ],
      "correctIndex": 3
    },
    {
      "question": "Na inspeção antes do uso, a lavadora de piso apresenta o cabo elétrico com um corte coberto por fita. O procedimento correto é:",
      "options": [
        "Usar somente em piso seco.",
        "Retirar de uso, etiquetar, registrar e encaminhar à manutenção autorizada.",
        "Colocar mais fita e continuar.",
        "Pedir que o operador mais experiente use."
      ],
      "correctIndex": 1
    },
    {
      "question": "A recepção de um hospital pede que o quarto seja liberado antes do tempo de contato do desinfetante previsto no protocolo. O encarregado deve:",
      "options": [
        "Cumprir o protocolo, informar o horário real de liberação e comunicar o setor responsável.",
        "Liberar e completar a limpeza depois.",
        "Assinar o checklist para não atrasar a internação.",
        "Trocar o desinfetante por álcool, por conta própria."
      ],
      "correctIndex": 0
    },
    {
      "question": "Um auxiliar precisa aplicar um produto corrosivo, mas os óculos de proteção indicados acabaram. Qual é a decisão correta?",
      "options": [
        "Permitir com óculos de grau.",
        "Permitir se a tarefa durar menos de cinco minutos.",
        "Suspender a tarefa, direcionar o auxiliar a uma atividade segura e solicitar a reposição.",
        "Aplicar o produto no lugar dele."
      ],
      "correctIndex": 2
    },
    {
      "question": "O consumo de um item é de 6 unidades por dia, o fornecedor entrega em 5 dias e o estoque de segurança é de 12 unidades. Em que quantidade o pedido deve ser feito?",
      "options": [
        "Quando restarem 12 unidades.",
        "Quando restarem 30 unidades.",
        "Quando restarem 72 unidades.",
        "Quando restarem 42 unidades."
      ],
      "correctIndex": 3
    },
    {
      "question": "O cliente pede que a equipe lave a fachada do prédio, serviço que não está no contrato. O encarregado deve:",
      "options": [
        "Mandar fazer, para evitar reclamação.",
        "Explicar com cortesia, registrar o pedido, encaminhar ao supervisor e combinar um retorno.",
        "Combinar um valor diretamente com o cliente.",
        "Responder que o problema não é dele."
      ],
      "correctIndex": 1
    },
    {
      "question": "O encarregado usou inteligência artificial para escrever um relatório mensal. Antes de enviar, ele deve:",
      "options": [
        "Enviar direto, porque a ferramenta não erra contas.",
        "Incluir nomes e atestados para o texto ficar completo.",
        "Conferir fatos e cálculos, retirar dados pessoais e corrigir o que não puder comprovar.",
        "Pedir que a própria ferramenta garanta que está correto."
      ],
      "correctIndex": 2
    }
  ]
};
