const projects = [
  {
    id: 1,
    featured: true,
    title: "Integração de vendas",
    shortDescription:
      "Microsserviço para integrar dados de vendas do PDV com o ERP TOTVS Protheus.",
    fullDescription:
      "<p>Integração entre PDV e TOTVS Protheus em .NET. O registro de vendas passou da madrugada seguinte para até 40 minutos após a emissão.</p><p>Atuei no desenvolvimento dos microsserviços, na modelagem em SQL Server e no provisionamento de Azure Functions e Service Bus com Terraform. Implementei validações fiscais, rollback, cancelamento de vendas e consultas ao Protheus.</p>",
    images: [
      "./assets/projects/sales/fluxo-principal.png",
      "./assets/projects/sales/cancelamento.png",
      "./assets/projects/sales/redes-de-seguranca.png",
    ],
  },
  {
    id: 2,
    title: "Monitoramento logístico",
    shortDescription: "Aplicação para gerenciar viagens e monitorar entregas.",
    fullDescription:
      "<p>Backend para gestão de viagens e entregas, integrado a uma plataforma de rastreamento de veículos.</p><p>Desenvolvi o controle das viagens, o acompanhamento dos caminhões e as notificações pelo Telegram.</p>",
    images: ["./assets/projects/logistics/telegram.png"],
  },
  {
    id: 3,
    title: "Pesquisa de clima",
    shortDescription:
      "Aplicação para pesquisas de clima, garantindo anonimato e controle de acesso para mais de 8.000 colaboradores.",
    fullDescription:
      "<p>Plataforma de pesquisa para mais de 8 mil colaboradores, com uma resposta por pessoa e armazenamento anônimo.</p><p>O acesso usa um token temporário enviado por SMS. O controle de participação é separado das respostas, sem vínculo entre as tabelas. Os resultados são consolidados por área e nível de gestão.</p>",
    images: ["./assets/projects/survey/banco_de_dados.png"],
  },
  {
    id: 4,
    title: "Integração de ponto",
    shortDescription:
      "Aplicação para gerenciar batidas de ponto de funcionários.",
    fullDescription:
      "<p>Integração entre PontoMais e TOTVS RM com processamento assíncrono. As batidas chegam por webhook e são enfileiradas no Service Bus.</p><p>Um consumidor consulta a matrícula no TOTVS RM, complementa os dados recebidos e persiste os registros em uma base centralizada.</p>",
    images: [
      "./assets/projects/timetracking/service_bus.png",
      "./assets/projects/timetracking/banco_de_dados.png",
    ],
  },
  {
    id: 5,
    featured: true,
    title: "CodingAgent",
    shortDescription:
      "Agente autônomo que transforma tarefas do Jira em pull requests prontos para revisão.",
    fullDescription:
      "<p>Plataforma que leva tarefas do Jira até pull requests prontos para revisão, executando o Claude Code em containers isolados.</p><p>Cada tarefa marcada como pronta passa por uma triagem com LLM: ela avalia se dá para implementar sem intervenção humana, escolhe o repositório e o modelo mais adequado e comenta a decisão no card. As tarefas aprovadas viram jobs no Azure Container Apps, orquestrados por Azure Functions e Service Bus. O agente clona o repositório, segue as skills e regras do time e abre o PR.</p><p>O mesmo motor revisa pull requests (bugs, segurança e padrões), com um segundo LLM filtrando os achados antes da publicação, e resolve os comentários deixados pelos revisores. Um painel em Angular com login Microsoft Entra ID acompanha execuções, logs em tempo real, consumo de tokens e custo por modelo.</p>",
    images: ["./assets/projects/codingagent/fluxo.png"],
  },
];
