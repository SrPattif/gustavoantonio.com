const projects = [
  {
    id: 1,
    title: "Integração de vendas",
    shortDescription:
      "Microsserviço para integrar dados de vendas do PDV com o ERP TOTVS Protheus.",
    fullDescription:
      "<p>Integração entre PDV e TOTVS Protheus em .NET. O registro de vendas passou da madrugada seguinte para até 40 minutos após a emissão.</p><p>Atuei no desenvolvimento dos microsserviços, na modelagem em SQL Server e no provisionamento de Azure Functions e Service Bus com Terraform. Implementei validações fiscais, rollback, cancelamento de vendas e consultas ao Protheus.</p>",
    images: [
      "./assets/projects/sales/fluxo_integracao.png",
      "./assets/projects/sales/ciclo_de_vida.png",
      "./assets/projects/sales/banco_de_dados.jpeg",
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
];
