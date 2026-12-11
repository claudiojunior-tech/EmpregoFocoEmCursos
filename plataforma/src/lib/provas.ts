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
  ]
};
