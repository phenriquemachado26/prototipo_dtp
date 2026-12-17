"use strict";

const resolucoes = [
  { id: "resolucao-024-2026", numero: "024/2026", assunto: "Protocolos de atendimento ao cidadão", publicacao: "2026-11-18", descricao: "Estabelece orientações para o registro e o encaminhamento de solicitações aos canais de atendimento. A norma fixa prazos de resposta, critérios de priorização por natureza da demanda e os procedimentos para encaminhamento entre unidades quando o atendimento inicial não for suficiente para a solução completa do pedido. Também define os responsáveis por acompanhar o cumprimento dos prazos em cada unidade, os registros mínimos que devem constar no sistema de protocolo e as hipóteses em que a solicitação poderá ser reclassificada. Por fim, a resolução prevê a divulgação periódica de indicadores de atendimento e estabelece que eventuais dúvidas de interpretação sejam dirimidas pela área responsável pela gestão de processos administrativos.", pdfs: [
    { nome: "Texto da resolução", arquivo: "resolucao-024-2026.pdf" },
    { nome: "Anexo I - Formulário padrão", arquivo: "resolucao-024-2026-anexo-1.pdf" },
  ] },
  { id: "resolucao-013-2026", numero: "013/2026", assunto: "Capacitação em segurança pública", publicacao: "2026-08-12", descricao: "Define diretrizes para o planejamento de atividades de formação e atualização profissional." },
  { id: "resolucao-006-2026", numero: "006/2026", assunto: "Gestão de documentos administrativos", publicacao: "2026-03-25", descricao: "Disciplina o registro, a classificação e o encaminhamento de documentos administrativos." },
  { id: "resolucao-031-2025", numero: "031/2025", assunto: "Integração de informações operacionais", publicacao: "2025-11-07", descricao: "Estabelece orientações para o compartilhamento de informações entre unidades da Secretaria. O texto detalha os fluxos de solicitação e resposta entre áreas operacionais, os formatos de registro aceitos para troca de dados e os prazos máximos para atendimento de pedidos classificados como urgentes. Define ainda os papéis de cada unidade na validação das informações recebidas, os mecanismos de controle de acesso aplicáveis a cada tipo de dado compartilhado e as diretrizes para auditoria periódica dos registros de integração. A resolução reforça a necessidade de observância das normas de proteção de dados pessoais em todas as etapas do processo.", pdfs: [
    { nome: "Texto da resolução", arquivo: "resolucao-031-2025.pdf" },
    { nome: "Anexo I - Fluxos de solicitação", arquivo: "resolucao-031-2025-anexo-1.pdf" },
    { nome: "Anexo II - Diretrizes de auditoria", arquivo: "resolucao-031-2025-anexo-2.pdf" },
  ] },
  { id: "resolucao-015-2025", numero: "015/2025", assunto: "Comitê de acompanhamento de projetos", publicacao: "2025-06-17", descricao: "Descreve as atribuições e a composição do comitê responsável pelo acompanhamento de projetos institucionais." },
  { id: "resolucao-009-2024", numero: "009/2024", assunto: "Padronização de relatórios de atividades", publicacao: "2024-03-04", descricao: "Define o conteúdo mínimo dos relatórios de atividades das unidades administrativas.", pdfs: [
    { nome: "Texto da resolução", arquivo: "resolucao-009-2024.pdf" },
    { nome: "Anexo I - Modelo de relatório", arquivo: "resolucao-009-2024-anexo-1.pdf" },
    { nome: "Anexo II - Tabela de indicadores", arquivo: "resolucao-009-2024-anexo-2.pdf" },
    { nome: "Anexo III - Cronograma de entregas", arquivo: "resolucao-009-2024-anexo-3.pdf" },
  ] },
  { id: "resolucao-001-2022", numero: "001/2022", assunto: "Critérios de escala de serviço", publicacao: "2022-01-01", descricao: "Dispõe sobre critérios de escala de serviço no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-001-2023", numero: "001/2023", assunto: "Uso de equipamentos de proteção individual", publicacao: "2023-02-08", descricao: "Dispõe sobre uso de equipamentos de proteção individual no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-001-2024", numero: "001/2024", assunto: "Procedimentos de ocorrências policiais", publicacao: "2024-03-15", descricao: "Dispõe sobre procedimentos de ocorrências policiais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-001-2025", numero: "001/2025", assunto: "Gestão de almoxarifado e materiais", publicacao: "2025-04-22", descricao: "Dispõe sobre gestão de almoxarifado e materiais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-001-2026", numero: "001/2026", assunto: "Normas de conduta em viaturas oficiais", publicacao: "2026-05-02", descricao: "Dispõe sobre normas de conduta em viaturas oficiais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-002-2022", numero: "002/2022", assunto: "Atendimento psicossocial a servidores", publicacao: "2022-06-09", descricao: "Dispõe sobre atendimento psicossocial a servidores no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-002-2023", numero: "002/2023", assunto: "Controle de acesso a unidades administrativas", publicacao: "2023-07-16", descricao: "Dispõe sobre controle de acesso a unidades administrativas no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-002-2024", numero: "002/2024", assunto: "Padronização de uniformes e fardamento", publicacao: "2024-08-23", descricao: "Dispõe sobre padronização de uniformes e fardamento no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-002-2025", numero: "002/2025", assunto: "Registro de ocorrências ambientais", publicacao: "2025-09-03", descricao: "Dispõe sobre registro de ocorrências ambientais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-002-2026", numero: "002/2026", assunto: "Procedimentos de perícia técnica", publicacao: "2026-10-10", descricao: "Dispõe sobre procedimentos de perícia técnica no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-003-2022", numero: "003/2022", assunto: "Gestão de frotas de viaturas", publicacao: "2022-11-17", descricao: "Dispõe sobre gestão de frotas de viaturas no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-003-2023", numero: "003/2023", assunto: "Treinamento de tiro e uso de força", publicacao: "2023-12-24", descricao: "Dispõe sobre treinamento de tiro e uso de força no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-003-2024", numero: "003/2024", assunto: "Controle de armamento institucional", publicacao: "2024-01-04", descricao: "Dispõe sobre controle de armamento institucional no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-003-2025", numero: "003/2025", assunto: "Normas de arquivamento de processos", publicacao: "2025-02-11", descricao: "Dispõe sobre normas de arquivamento de processos no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-003-2026", numero: "003/2026", assunto: "Critérios para concessão de diárias", publicacao: "2026-03-18", descricao: "Dispõe sobre critérios para concessão de diárias no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-004-2022", numero: "004/2022", assunto: "Procedimentos de custódia de bens apreendidos", publicacao: "2022-04-25", descricao: "Dispõe sobre procedimentos de custódia de bens apreendidos no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-004-2023", numero: "004/2023", assunto: "Gestão de convênios e parcerias", publicacao: "2023-05-05", descricao: "Dispõe sobre gestão de convênios e parcerias no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-004-2024", numero: "004/2024", assunto: "Normas de uso de sistemas corporativos", publicacao: "2024-06-12", descricao: "Dispõe sobre normas de uso de sistemas corporativos no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-004-2025", numero: "004/2025", assunto: "Critérios de avaliação de desempenho", publicacao: "2025-07-19", descricao: "Dispõe sobre critérios de avaliação de desempenho no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-004-2026", numero: "004/2026", assunto: "Procedimentos de atendimento a emergências", publicacao: "2026-08-26", descricao: "Dispõe sobre procedimentos de atendimento a emergências no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-005-2022", numero: "005/2022", assunto: "Normas de segurança da informação", publicacao: "2022-09-06", descricao: "Dispõe sobre normas de segurança da informação no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-005-2023", numero: "005/2023", assunto: "Gestão de estágios e aprendizagem", publicacao: "2023-10-13", descricao: "Dispõe sobre gestão de estágios e aprendizagem no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-005-2024", numero: "005/2024", assunto: "Critérios de lotação de pessoal", publicacao: "2024-11-20", descricao: "Dispõe sobre critérios de lotação de pessoal no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-005-2025", numero: "005/2025", assunto: "Procedimentos de prestação de contas", publicacao: "2025-12-27", descricao: "Dispõe sobre procedimentos de prestação de contas no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-01", numero: "01", numeroContinuo: true, assunto: "Instituição do sistema unificado de protocolo eletrônico", publicacao: "2027-01-01", descricao: "Dispõe sobre instituição do sistema unificado de protocolo eletrônico no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-02", numero: "02", numeroContinuo: true, assunto: "Critérios de digitalização de processos administrativos", publicacao: "2027-01-06", descricao: "Dispõe sobre critérios de digitalização de processos administrativos no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-03", numero: "03", numeroContinuo: true, assunto: "Procedimentos de atendimento remoto ao cidadão", publicacao: "2027-01-11", descricao: "Dispõe sobre procedimentos de atendimento remoto ao cidadão no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-04", numero: "04", numeroContinuo: true, assunto: "Normas de uso de assinatura eletrônica em atos oficiais", publicacao: "2027-01-16", descricao: "Dispõe sobre normas de uso de assinatura eletrônica em atos oficiais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-05", numero: "05", numeroContinuo: true, assunto: "Padronização de ofícios e comunicações internas", publicacao: "2027-01-21", descricao: "Dispõe sobre padronização de ofícios e comunicações internas no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-06", numero: "06", numeroContinuo: true, assunto: "Critérios de priorização de perícias técnicas", publicacao: "2027-01-26", descricao: "Dispõe sobre critérios de priorização de perícias técnicas no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-07", numero: "07", numeroContinuo: true, assunto: "Gestão de indicadores de desempenho operacional", publicacao: "2027-01-31", descricao: "Dispõe sobre gestão de indicadores de desempenho operacional no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-08", numero: "08", numeroContinuo: true, assunto: "Procedimentos de registro de ocorrências por aplicativo", publicacao: "2027-02-05", descricao: "Dispõe sobre procedimentos de registro de ocorrências por aplicativo no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-09", numero: "09", numeroContinuo: true, assunto: "Normas de acessibilidade em unidades de atendimento", publicacao: "2027-02-10", descricao: "Dispõe sobre normas de acessibilidade em unidades de atendimento no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-10", numero: "10", numeroContinuo: true, assunto: "Critérios de rodízio de escala em unidades policiais", publicacao: "2027-02-15", descricao: "Dispõe sobre critérios de rodízio de escala em unidades policiais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-11", numero: "11", numeroContinuo: true, assunto: "Procedimentos de guarda de provas digitais", publicacao: "2027-02-20", descricao: "Dispõe sobre procedimentos de guarda de provas digitais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-12", numero: "12", numeroContinuo: true, assunto: "Normas de uso de câmeras corporais", publicacao: "2027-02-25", descricao: "Dispõe sobre normas de uso de câmeras corporais no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-13", numero: "13", numeroContinuo: true, assunto: "Critérios de avaliação de unidades descentralizadas", publicacao: "2027-03-02", descricao: "Dispõe sobre critérios de avaliação de unidades descentralizadas no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-14", numero: "14", numeroContinuo: true, assunto: "Procedimentos de resposta a incidentes cibernéticos", publicacao: "2027-03-07", descricao: "Dispõe sobre procedimentos de resposta a incidentes cibernéticos no âmbito da Secretaria da Segurança Pública." },
  { id: "resolucao-2027-c01", numero: "01", numeroContinuo: true, conjunta: "SEDUC", assunto: "Cooperação entre segurança pública e rede estadual de ensino", publicacao: "2027-01-01", descricao: "Dispõe, em conjunto com a Secretaria da Educação (SEDUC), sobre cooperação entre segurança pública e rede estadual de ensino." },
  { id: "resolucao-2027-c02", numero: "02", numeroContinuo: true, conjunta: "SFP", assunto: "Procedimentos conjuntos de execução orçamentária em projetos de segurança", publicacao: "2027-01-05", descricao: "Dispõe, em conjunto com a Secretaria da Fazenda e Planejamento (SFP), sobre procedimentos conjuntos de execução orçamentária em projetos de segurança." },
  { id: "resolucao-2027-c03", numero: "03", numeroContinuo: true, conjunta: "SES", assunto: "Protocolo conjunto de atendimento a vítimas de violência", publicacao: "2027-01-10", descricao: "Dispõe, em conjunto com a Secretaria da Saúde (SES), sobre protocolo conjunto de atendimento a vítimas de violência." },
  { id: "resolucao-2027-c04", numero: "04", numeroContinuo: true, conjunta: "SEDUC", assunto: "Programa conjunto de educação para o trânsito nas escolas estaduais", publicacao: "2027-01-15", descricao: "Dispõe, em conjunto com a Secretaria da Educação (SEDUC), sobre programa conjunto de educação para o trânsito nas escolas estaduais." },
  { id: "resolucao-2027-c05", numero: "05", numeroContinuo: true, conjunta: "SJC", assunto: "Cooperação conjunta em políticas de justiça restaurativa", publicacao: "2027-01-20", descricao: "Dispõe, em conjunto com a Secretaria da Justiça e Cidadania (SJC), sobre cooperação conjunta em políticas de justiça restaurativa." },
  { id: "resolucao-2027-c06", numero: "06", numeroContinuo: true, conjunta: "SES", assunto: "Integração conjunta de dados de ocorrências com a rede de saúde", publicacao: "2027-01-25", descricao: "Dispõe, em conjunto com a Secretaria da Saúde (SES), sobre integração conjunta de dados de ocorrências com a rede de saúde." },
];

const convenios = [
  { id: "convenio-018-2026", numero: "018/2026", objeto: "Cooperação para ações de prevenção", tipo: "BASE COMUNITÁRIA DE SEGURANÇA", interessado: "Prefeitura Municipal de Campinas", municipio: "Campinas", assinatura: "2026-11-03", publicacao: "2026-11-10", inicio: "2026-11-10", encerramento: "2028-11-09", descricao: "Convênio voltado ao fortalecimento de ações preventivas em parceria com o município envolvido." },
  { id: "convenio-011-2026", numero: "011/2026", objeto: "Modernização da infraestrutura de comunicação", tipo: "INSTALAÇÃO E MANUTENÇÃO DE UNIDADE POLICIAL", interessado: "Prefeitura Municipal de São Paulo", municipio: "São Paulo", assinatura: "2026-07-29", publicacao: "2026-08-05", inicio: "2026-08-15", encerramento: "2028-08-14", descricao: "Convênio destinado à modernização de equipamentos e sistemas de comunicação utilizados no apoio às atividades operacionais. O instrumento prevê a substituição de equipamentos obsoletos, a ampliação da cobertura de rede em áreas identificadas como prioritárias e a capacitação das equipes responsáveis pela operação dos novos sistemas. Também estabelece cronograma de implantação por etapas, indicadores de desempenho a serem acompanhados periodicamente pelas partes e as responsabilidades de manutenção preventiva e corretiva durante toda a vigência do ajuste. Eventuais aditivos deverão ser formalizados antes do término do prazo vigente, mediante justificativa técnica.", pdfs: [
    { nome: "Texto do convênio", arquivo: "convenio-011-2026.pdf" },
    { nome: "Anexo I - Plano de implantação", arquivo: "convenio-011-2026-anexo-1.pdf" },
  ] },
  { id: "convenio-004-2026", numero: "004/2026", objeto: "Formação de equipes de atendimento", tipo: "ESTÁGIO OBRIGATÓRIO", interessado: "Instituto de Ensino e Pesquisa - INSPER", municipio: "Santos", assinatura: "2026-03-02", publicacao: "2026-03-09", inicio: "2026-03-09", encerramento: "2027-03-08", descricao: "Convênio para capacitação de equipes locais responsáveis pelo atendimento ao público." },
  { id: "convenio-021-2025", numero: "021/2025", objeto: "Integração de centros de atendimento", tipo: "ACORDO DE COOPERAÇÃO TÉCNICA - GERAL", interessado: "Prefeitura Municipal de Sorocaba", municipio: "Sorocaba", assinatura: "2025-11-14", publicacao: "2025-11-21", inicio: "2025-12-01", encerramento: "2027-11-30", descricao: "Convênio firmado para a integração operacional entre os centros de atendimento envolvidos, com o objetivo de padronizar procedimentos e ampliar a capacidade de resposta a solicitações recebidas pelos canais compartilhados. O ajuste prevê a definição de protocolos comuns de triagem, a troca periódica de relatórios de desempenho entre as partes envolvidas e a realização de reuniões de acompanhamento a cada trimestre. Estabelece também critérios para substituição de equipamentos compartilhados, hipóteses de suspensão temporária do atendimento integrado e o procedimento para comunicação formal de eventuais incidentes operacionais identificados durante a execução do convênio.", pdfs: [
    { nome: "Texto do convênio", arquivo: "convenio-021-2025.pdf" },
    { nome: "Anexo I - Protocolos de triagem", arquivo: "convenio-021-2025-anexo-1.pdf" },
    { nome: "Anexo II - Cronograma de reuniões", arquivo: "convenio-021-2025-anexo-2.pdf" },
  ] },
  { id: "convenio-008-2025", numero: "008/2025", objeto: "Capacitação em gestão de riscos", tipo: "CURSO DE ATUALIZAÇÃO DE GCM - ACADEPOL", interessado: "Academia de Polícia Dr. Coriolano Nogueira Cobra - ACADEPOL", municipio: "São Paulo", assinatura: "2025-05-28", publicacao: "2025-06-04", inicio: "2025-06-04", encerramento: "2026-06-03", descricao: "Convênio destinado à qualificação de servidores em práticas de gestão de riscos operacionais." },
  { id: "convenio-005-2024", numero: "005/2024", objeto: "Apoio ao planejamento integrado", tipo: "TERMO DE COOPERAÇÃO", interessado: "Prefeitura Municipal de Ribeirão Preto", municipio: "Ribeirão Preto", assinatura: "2024-02-26", publicacao: "2024-03-06", inicio: "2024-03-06", encerramento: "2026-03-05", descricao: "Convênio destinado ao apoio técnico para o planejamento integrado de ações entre as partes envolvidas, com previsão de elaboração conjunta de diagnósticos situacionais e de planos de ação específicos para cada área prioritária identificada. O instrumento estabelece reuniões periódicas de alinhamento, a definição de responsáveis técnicos por frente de trabalho e os critérios de revisão do planejamento sempre que houver mudança relevante no cenário operacional. Prevê ainda a produção de relatórios consolidados ao final de cada ciclo de planejamento, a serem encaminhados às áreas competentes para conhecimento e eventual adoção de medidas complementares.", pdfs: [
    { nome: "Texto do convênio", arquivo: "convenio-005-2024.pdf" },
    { nome: "Anexo I - Diagnóstico situacional", arquivo: "convenio-005-2024-anexo-1.pdf" },
    { nome: "Anexo II - Plano de ação", arquivo: "convenio-005-2024-anexo-2.pdf" },
    { nome: "Anexo III - Relatório consolidado", arquivo: "convenio-005-2024-anexo-3.pdf" },
  ] },
  { id: "convenio-001-2024", numero: "001/2024", objeto: "Cooperação para patrulhamento comunitário", tipo: "ACORDO DE COOPERAÇÃO", interessado: "Prefeitura Municipal de São Paulo", municipio: "São Paulo", assinatura: "2024-04-01", publicacao: "2024-04-08", inicio: "2024-04-08", encerramento: "2025-04-08", descricao: "Convênio destinado a cooperação para patrulhamento comunitário, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-001-2025", numero: "001/2025", objeto: "Apoio à perícia criminal municipal", tipo: "ACORDO DE COOPERAÇÃO TÉCNICA - CESSÃO DE ESTAGIÁRIOS", interessado: "Pontifícia Universidade Católica de Campinas - PUC-Campinas", municipio: "Campinas", assinatura: "2025-05-06", publicacao: "2025-05-13", inicio: "2025-05-14", encerramento: "2027-05-14", descricao: "Convênio destinado a apoio à perícia criminal municipal, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-001-2026", numero: "001/2026", objeto: "Modernização de central de monitoramento", tipo: "ACORDO DE COOPERAÇÃO TÉCNICA - CESSÃO DE FUNCIONÁRIOS", interessado: "Prefeitura Municipal de Santos", municipio: "Santos", assinatura: "2026-06-11", publicacao: "2026-06-18", inicio: "2026-06-20", encerramento: "2029-06-20", descricao: "Convênio destinado a modernização de central de monitoramento, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-001-2022", numero: "001/2022", objeto: "Capacitação em primeiros socorros", tipo: "ACORDO DE COOPERAÇÃO TÉCNICA - GERAL", interessado: "Corpo de Bombeiros Voluntários de Sorocaba", municipio: "Sorocaba", assinatura: "2022-07-16", publicacao: "2022-07-23", inicio: "2022-07-26", encerramento: "2023-07-26", descricao: "Convênio destinado a capacitação em primeiros socorros, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-001-2023", numero: "001/2023", objeto: "Ampliação de rede de videomonitoramento", tipo: "ATIVIDADE DELEGADA - PC", interessado: "Prefeitura Municipal de Ribeirão Preto", municipio: "Ribeirão Preto", assinatura: "2023-08-21", publicacao: "2023-08-28", inicio: "2023-09-01", encerramento: "2025-09-01", descricao: "Convênio destinado a ampliação de rede de videomonitoramento, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-002-2024", numero: "002/2024", objeto: "Apoio logístico a unidades policiais", tipo: "ATIVIDADE DELEGADA PM", interessado: "Prefeitura Municipal de Guarulhos", municipio: "Guarulhos", assinatura: "2024-09-26", publicacao: "2024-10-03", inicio: "2024-10-08", encerramento: "2027-10-08", descricao: "Convênio destinado a apoio logístico a unidades policiais, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-002-2025", numero: "002/2025", objeto: "Cooperação para prevenção de incêndios", tipo: "ATIVIDADE DELEGADA PM - AMBIENTAL", interessado: "Prefeitura Municipal de Osasco", municipio: "Osasco", assinatura: "2025-10-04", publicacao: "2025-10-11", inicio: "2025-10-17", encerramento: "2026-10-17", descricao: "Convênio destinado a cooperação para prevenção de incêndios, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-002-2026", numero: "002/2026", objeto: "Qualificação de guardas municipais", tipo: "ATIVIDADE DELEGADA PM - SAMU", interessado: "Prefeitura Municipal de São Bernardo do Campo", municipio: "São Bernardo do Campo", assinatura: "2026-11-09", publicacao: "2026-11-16", inicio: "2026-11-23", encerramento: "2028-11-23", descricao: "Convênio destinado a qualificação de guardas municipais, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-002-2022", numero: "002/2022", objeto: "Apoio técnico a sistemas de comunicação", tipo: "BASE COMUNITÁRIA DE SEGURANÇA", interessado: "Prefeitura Municipal de Santo André", municipio: "Santo André", assinatura: "2022-12-14", publicacao: "2022-12-21", inicio: "2022-12-29", encerramento: "2025-12-29", descricao: "Convênio destinado a apoio técnico a sistemas de comunicação, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-002-2023", numero: "002/2023", objeto: "Integração de bases de dados criminais", tipo: "BASE COMUNITÁRIA DE SEGURANÇA DISTRITAL", interessado: "Prefeitura Municipal de Bauru", municipio: "Bauru", assinatura: "2023-01-19", publicacao: "2023-01-26", inicio: "2023-02-04", encerramento: "2024-02-04", descricao: "Convênio destinado a integração de bases de dados criminais, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-003-2024", numero: "003/2024", objeto: "Cooperação para patrulhamento rodoviário", tipo: "CONSTRUÇÃO - REFORMA - AMPLIAÇÃO", interessado: "Prefeitura Municipal de São José dos Campos", municipio: "São José dos Campos", assinatura: "2024-02-24", publicacao: "2024-03-02", inicio: "2024-03-02", encerramento: "2026-03-02", descricao: "Convênio destinado a cooperação para patrulhamento rodoviário, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-003-2025", numero: "003/2025", objeto: "Reforma de unidade de atendimento", tipo: "CONVÊNIO GERAL", interessado: "Prefeitura Municipal de Piracicaba", municipio: "Piracicaba", assinatura: "2025-03-02", publicacao: "2025-03-09", inicio: "2025-03-10", encerramento: "2028-03-10", descricao: "Convênio destinado a reforma de unidade de atendimento, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-003-2026", numero: "003/2026", objeto: "Apoio a programas de vizinhança solidária", tipo: "CURSO DE ATUALIZAÇÃO DE GCM - ACADEPOL", interessado: "Prefeitura Municipal de Jundiaí", municipio: "Jundiaí", assinatura: "2026-04-07", publicacao: "2026-04-14", inicio: "2026-04-16", encerramento: "2027-04-16", descricao: "Convênio destinado a apoio a programas de vizinhança solidária, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-003-2022", numero: "003/2022", objeto: "Cessão de servidores para cooperação técnica", tipo: "DEJEC", interessado: "Prefeitura Municipal de Araraquara", municipio: "Araraquara", assinatura: "2022-05-12", publicacao: "2022-05-19", inicio: "2022-05-22", encerramento: "2024-05-22", descricao: "Convênio destinado a cessão de servidores para cooperação técnica, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-003-2023", numero: "003/2023", objeto: "Fornecimento de combustível para viaturas", tipo: "DEJEM", interessado: "Posto Marília Combustíveis Ltda.", municipio: "Marília", assinatura: "2023-06-17", publicacao: "2023-06-24", inicio: "2023-06-28", encerramento: "2026-06-28", descricao: "Convênio destinado a fornecimento de combustível para viaturas, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-004-2024", numero: "004/2024", objeto: "Manutenção preventiva de frota policial", tipo: "EMENDA PARLAMENTAR - LOA", interessado: "Prefeitura Municipal de Presidente Prudente", municipio: "Presidente Prudente", assinatura: "2024-07-22", publicacao: "2024-07-29", inicio: "2024-08-03", encerramento: "2025-08-03", descricao: "Convênio destinado a manutenção preventiva de frota policial, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-004-2025", numero: "004/2025", objeto: "Capacitação em direitos humanos", tipo: "ESTÁGIO OBRIGATÓRIO", interessado: "Universidade de Franca - UNIFRAN", municipio: "Franca", assinatura: "2025-08-27", publicacao: "2025-09-03", inicio: "2025-09-09", encerramento: "2027-09-09", descricao: "Convênio destinado a capacitação em direitos humanos, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-005-2026", numero: "005/2026", objeto: "Apoio a ações de trânsito urbano", tipo: "FORNECIMENTO DE COMBUSTÍVEL", interessado: "Prefeitura Municipal de Limeira", municipio: "Limeira", assinatura: "2026-09-05", publicacao: "2026-09-12", inicio: "2026-09-19", encerramento: "2029-09-19", descricao: "Convênio destinado a apoio a ações de trânsito urbano, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-004-2022", numero: "004/2022", objeto: "Cooperação para fiscalização ambiental", tipo: "INSTALAÇÃO E MANUTENÇÃO DE UNIDADE POLICIAL", interessado: "Prefeitura Municipal de Americana", municipio: "Americana", assinatura: "2022-10-10", publicacao: "2022-10-17", inicio: "2022-10-25", encerramento: "2023-10-25", descricao: "Convênio destinado a cooperação para fiscalização ambiental, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-004-2023", numero: "004/2023", objeto: "Doação de equipamentos de proteção", tipo: "MANUTENÇÃO DE VIATURAS", interessado: "Universidade de Taubaté - UNITAU", municipio: "Taubaté", assinatura: "2023-11-15", publicacao: "2023-11-22", inicio: "2023-12-01", encerramento: "2025-12-01", descricao: "Convênio destinado a doação de equipamentos de proteção, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-006-2024", numero: "006/2024", objeto: "Apoio a eventos de segurança comunitária", tipo: "MURALHA PAULISTA", interessado: "Prefeitura Municipal de Sertãozinho", municipio: "Sertãozinho", assinatura: "2024-12-20", publicacao: "2024-12-27", inicio: "2024-12-27", encerramento: "2027-12-27", descricao: "Convênio destinado a apoio a eventos de segurança comunitária, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-005-2025", numero: "005/2025", objeto: "Modernização de postos de identificação", tipo: "PÁTIO UNIFICADO", interessado: "Prefeitura Municipal de Barueri", municipio: "Barueri", assinatura: "2025-01-25", publicacao: "2025-02-01", inicio: "2025-02-02", encerramento: "2026-02-02", descricao: "Convênio destinado a modernização de postos de identificação, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-006-2026", numero: "006/2026", objeto: "Cooperação técnica em perícia digital", tipo: "POSTO DO IIRGD", interessado: "Instituto de Criminalística - IC", municipio: "Mogi das Cruzes", assinatura: "2026-02-03", publicacao: "2026-02-10", inicio: "2026-02-12", encerramento: "2028-02-12", descricao: "Convênio destinado a cooperação técnica em perícia digital, com acompanhamento periódico das partes envolvidas." },
  { id: "convenio-005-2022", numero: "005/2022", objeto: "Apoio à construção de base comunitária", tipo: "PROTOCOLO DE INTENÇÕES", interessado: "Prefeitura Municipal de Indaiatuba", municipio: "Indaiatuba", assinatura: "2022-03-08", publicacao: "2022-03-15", inicio: "2022-03-18", encerramento: "2025-03-18", descricao: "Convênio destinado a apoio à construção de base comunitária, com acompanhamento periódico das partes envolvidas." },
];

const camposConvenio = {
  assinatura: "Data da assinatura",
  publicacao: "Data da publicação",
  inicio: "Início da vigência",
  encerramento: "Encerramento da vigência",
  tipo: "Tipo de ajuste",
  interessado: "Interessado",
  municipio: "Município",
};

const meses = Array.from({ length: 12 }, (_, index) => {
  const nome = new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" }).format(Date.UTC(2026, index, 1));
  return nome.charAt(0).toUpperCase() + nome.slice(1);
});

const rotulosData = {
  publicacao: "Publicação",
  assinatura: "Assinatura",
  inicio: "Início da vigência",
  encerramento: "Encerramento da vigência",
};

const rotulosMes = Object.fromEntries(meses.map((nome, index) => [String(index + 1).padStart(2, "0"), nome]));

function resolverRotulo(mapa, textoDigitado) {
  const valor = (textoDigitado || "").trim();
  if (!valor) return null;
  const alvo = normalizar(valor);
  const [codigo] = Object.entries(mapa).find(([, rotulo]) => normalizar(rotulo) === alvo) ?? [];
  return codigo ?? null;
}

function resolverValor(valoresValidos, textoDigitado) {
  const valor = (textoDigitado || "").trim();
  if (!valor) return "";
  const alvo = normalizar(valor);
  return valoresValidos.find(candidato => normalizar(candidato) === alvo) ?? "";
}

function valoresDeLista(lista) {
  return lista ? [...lista.options].map(opcao => opcao.value) : [];
}

function normalizar(texto) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

function dataLegivel(data) {
  return data.split("-").reverse().join("/");
}

function dataPorExtenso(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia} de ${meses[Number(mes) - 1].toLowerCase()} de ${ano}`;
}

function tituloResolucao(registro) {
  if (!registro.numeroContinuo) return `Resolução SSP nº ${registro.numero}`;
  const data = dataPorExtenso(registro.publicacao);
  return registro.conjunta
    ? `RESOLUÇÃO CONJUNTA ${registro.numero}-SSP/${registro.conjunta}, de ${data}`
    : `RESOLUÇÃO ${registro.numero}-SSP, de ${data}`;
}

function elemento(tag, texto, classe) {
  const item = document.createElement(tag);
  if (texto) item.textContent = texto;
  if (classe) item.className = classe;
  return item;
}

function dataHtml(data) {
  const item = elemento("time", dataLegivel(data));
  item.dateTime = data;
  return item;
}

function criarDescricao(texto, idBase) {
  const contentor = elemento("div", "", "description-wrap");
  const paragrafo = elemento("p", texto, "description");
  paragrafo.id = `descricao-${idBase}`;
  const botao = elemento("button", "Ver mais", "toggle-description");
  botao.type = "button";
  botao.hidden = true;
  botao.setAttribute("aria-expanded", "false");
  botao.setAttribute("aria-controls", paragrafo.id);
  contentor.append(paragrafo, botao);
  return contentor;
}

function cartao(registro, convenio) {
  const item = elemento("article", "", "record");
  const titulo = convenio ? `Convênio nº ${registro.numero}` : tituloResolucao(registro);
  const cabecalho = elemento("div");
  const nome = elemento("h3", titulo);
  nome.id = registro.id;
  item.setAttribute("aria-labelledby", nome.id);
  cabecalho.append(nome, elemento("p", convenio ? registro.objeto : registro.assunto));

  let pdf;
  if (registro.pdfs && registro.pdfs.length > 1) {
    pdf = elemento("button", "Abrir PDF", "pdf-link");
    pdf.type = "button";
    pdf.setAttribute("aria-haspopup", "dialog");
    pdf.setAttribute("aria-label", `Abrir lista de PDFs: ${titulo}`);
    pdf.addEventListener("click", () => abrirListaPdfs(titulo, registro.pdfs));
  } else {
    pdf = elemento("a", "Abrir PDF", "pdf-link");
    const arquivo = registro.pdfs?.[0]?.arquivo ?? `${registro.id}.pdf`;
    pdf.href = `pdf/${arquivo}`;
    pdf.target = "_blank";
    pdf.rel = "noopener";
    pdf.setAttribute("aria-label", `Abrir PDF de exemplo: ${titulo} (nova aba)`);
  }
  item.append(cabecalho, pdf);

  if (convenio) {
    const detalhes = elemento("dl", "", "record-details");
    for (const [campo, rotulo] of Object.entries(camposConvenio)) {
      const grupo = elemento("div");
      const valor = elemento("dd");
      valor.append(/^\d{4}-/.test(registro[campo]) ? dataHtml(registro[campo]) : registro[campo]);
      grupo.append(elemento("dt", rotulo), valor);
      detalhes.append(grupo);
    }
    item.append(detalhes, criarDescricao(registro.descricao, registro.id));
  } else {
    if (!registro.numeroContinuo) {
      const publicacao = elemento("p", "Publicação em ", "published");
      publicacao.append(dataHtml(registro.publicacao));
      cabecalho.append(publicacao);
    }
    cabecalho.append(criarDescricao(registro.descricao, registro.id));
  }
  return item;
}

function filtrar(registros, filtros) {
  const termos = normalizar(filtros.termo).trim().split(/\s+/).filter(Boolean);
  return registros.filter(registro => {
    const [ano, mes] = registro[filtros.data].split("-");
    const partesTexto = Object.values(registro).filter(valor => typeof valor === "string");
    if (registro.assunto !== undefined) partesTexto.push(tituloResolucao(registro));
    if (registro.pdfs) partesTexto.push(...registro.pdfs.map(anexo => anexo.nome));
    const texto = normalizar(partesTexto.join(" "));
    const [numero, anoRegistro] = registro.numero.split("/");
    return termos.every(termo => {
      if (/^\d+\/\d{4}$/.test(termo)) {
        const [numeroBusca, anoBusca] = termo.split("/");
        return Number(numeroBusca) === Number(numero) && anoBusca === anoRegistro;
      }
      return texto.includes(termo);
    })
      && (!filtros.ano || filtros.ano === ano)
      && (!filtros.mes || filtros.mes === mes)
      && (!filtros.tipo || filtros.tipo === registro.tipo)
      && (!filtros.interessado || filtros.interessado === registro.interessado)
      && (!filtros.municipio || filtros.municipio === registro.municipio);
  }).sort((a, b) => b[filtros.data].localeCompare(a[filtros.data]));
}

function montarConsulta(painel, registros, convenio) {
  painel.append(document.querySelector("#consulta-modelo").content.cloneNode(true));
  const form = painel.querySelector("form");
  const campos = form.elements;
  campos.termo.placeholder = convenio ? "Buscar convênios..." : "Busca de resoluções e resoluções conjuntas...";
  campos.termo.setAttribute("aria-label", convenio
    ? "Buscar convênios por número, objeto ou município"
    : "Buscar resoluções por número, assunto ou palavra-chave");

  const dica = form.querySelector(".search-hint");
  dica.id = `dica-busca-${convenio ? "convenios" : "resolucoes"}`;
  dica.textContent = convenio
    ? "Você pode buscar por palavras-chave, como número do convênio, objeto do ajuste ou município."
    : "Você pode buscar por palavras-chave, como número da resolução, assunto ou trechos da descrição.";
  campos.termo.setAttribute("aria-describedby", dica.id);

  if (convenio) {
    form.classList.add("agreement-filters");
    painel.querySelector(".year-label").textContent = "Ano";
    painel.querySelector(".month-label").textContent = "Mês";
  } else {
    form.querySelectorAll(".agreement-field").forEach(campo => campo.remove());
    const camposFiltro = form.querySelector(".filter-fields");
    const grupoPeriodo = camposFiltro.querySelector(".filter-group");
    if (grupoPeriodo) {
      const camposGrupo = grupoPeriodo.querySelector(".filter-group-fields");
      camposFiltro.classList.add("filter-fields-flat");
      grupoPeriodo.replaceWith(...camposGrupo.children);
    }
  }

  function ligarLista(nome) {
    const campo = form.querySelector(`[name="${nome}"]`);
    if (!campo) return null;
    const lista = campo.nextElementSibling;
    lista.id = `lista-${nome}-${convenio ? "convenios" : "resolucoes"}`;
    campo.setAttribute("list", lista.id);
    return lista;
  }
  const listaAno = ligarLista("ano");
  const listaMes = ligarLista("mes");
  const listaTipo = ligarLista("tipo");
  const listaInteressado = ligarLista("interessado");
  const listaMunicipio = ligarLista("municipio");
  ligarLista("data");

  if (convenio) {
    const municipios = [...new Set(registros.map(registro => registro.municipio))];
    municipios.sort((a, b) => a.localeCompare(b, "pt-BR"));
    municipios.forEach(nome => listaMunicipio.append(new Option(nome)));

    const interessados = [...new Set(registros.map(registro => registro.interessado))];
    interessados.sort((a, b) => a.localeCompare(b, "pt-BR"));
    interessados.forEach(nome => listaInteressado.append(new Option(nome)));
  }

  meses.forEach(nome => listaMes.append(new Option(nome)));

  function atualizarAnos() {
    const data = resolverRotulo(rotulosData, campos.data?.value) ?? "publicacao";
    const anoAnterior = campos.ano.value;
    const anos = [...new Set(registros.map(registro => registro[data].slice(0, 4)))].sort().reverse();
    listaAno.replaceChildren(...anos.map(ano => new Option(ano)));
    if (!anos.includes(anoAnterior)) campos.ano.value = "";
  }

  let encontrados = [];
  let pagina = 1;

  function renderizar() {
    const tamanho = Number(campos.tamanho.value);
    const total = encontrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / tamanho));
    pagina = Math.min(Math.max(pagina, 1), totalPaginas);
    const inicio = (pagina - 1) * tamanho;
    const resultados = painel.querySelector(".results");
    resultados.replaceChildren(...encontrados.slice(inicio, inicio + tamanho).map(registro => cartao(registro, convenio)));
    if (!total) {
      resultados.append(elemento("p", "Nenhum resultado encontrado. Revise os filtros ou limpe a busca.", "empty"));
    }
    painel.querySelector(".result-count").textContent = total
      ? `Exibindo ${inicio + 1}–${Math.min(inicio + tamanho, total)} de ${total} resultado${total === 1 ? "" : "s"}`
      : "0 resultados";
    painel.querySelector(".pagination-status").textContent = `Página ${pagina} de ${totalPaginas}`;
    painel.querySelector(".pagina-primeira").disabled = pagina === 1;
    painel.querySelector(".pagina-anterior").disabled = pagina === 1;
    painel.querySelector(".pagina-proxima").disabled = pagina === totalPaginas;
    painel.querySelector(".pagina-ultima").disabled = pagina === totalPaginas;
    ajustarDescricoes(painel);
  }

  function buscar() {
    const bruto = Object.fromEntries(new FormData(form));
    const filtros = {
      termo: bruto.termo,
      data: resolverRotulo(rotulosData, bruto.data) ?? "publicacao",
      ano: resolverValor(valoresDeLista(listaAno), bruto.ano),
      mes: resolverRotulo(rotulosMes, bruto.mes) ?? "",
      tipo: resolverValor(valoresDeLista(listaTipo), bruto.tipo),
      interessado: resolverValor(valoresDeLista(listaInteressado), bruto.interessado),
      municipio: resolverValor(valoresDeLista(listaMunicipio), bruto.municipio),
    };
    encontrados = filtrar(registros, filtros);
    pagina = 1;
    renderizar();
  }

  form.addEventListener("input", evento => {
    if (evento.target === campos.termo) {
      buscar();
      return;
    }
    if (!evento.target.hasAttribute("list")) return;
    if (evento.target === campos.data) atualizarAnos();
    buscar();
  });
  form.addEventListener("change", evento => {
    if (evento.target.tagName !== "SELECT") return;
    buscar();
  });
  form.addEventListener("submit", evento => {
    evento.preventDefault();
    buscar();
  });
  form.addEventListener("reset", () => {
    setTimeout(() => {
      atualizarAnos();
      buscar();
    }, 0);
  });
  painel.querySelector(".pagina-primeira").addEventListener("click", () => { pagina = 1; renderizar(); });
  painel.querySelector(".pagina-anterior").addEventListener("click", () => { pagina -= 1; renderizar(); });
  painel.querySelector(".pagina-proxima").addEventListener("click", () => { pagina += 1; renderizar(); });
  painel.querySelector(".pagina-ultima").addEventListener("click", () => { pagina = Infinity; renderizar(); });

  atualizarAnos();
  buscar();
}

function ajustarDescricoes(painel) {
  painel.querySelectorAll(".description-wrap").forEach(contentor => {
    const paragrafo = contentor.querySelector(".description");
    const botao = contentor.querySelector(".toggle-description");
    paragrafo.classList.remove("expanded");
    botao.setAttribute("aria-expanded", "false");
    botao.textContent = "Ver mais";
    botao.hidden = paragrafo.scrollHeight <= paragrafo.clientHeight + 1;
  });
}

document.addEventListener("click", evento => {
  const botao = evento.target.closest(".toggle-description");
  if (!botao) return;
  const paragrafo = botao.previousElementSibling;
  const expandir = botao.getAttribute("aria-expanded") !== "true";
  document.querySelectorAll('.toggle-description[aria-expanded="true"]').forEach(outro => {
    if (outro === botao) return;
    outro.setAttribute("aria-expanded", "false");
    outro.textContent = "Ver mais";
    outro.previousElementSibling.classList.remove("expanded");
  });
  botao.setAttribute("aria-expanded", String(expandir));
  botao.textContent = expandir ? "Ver menos" : "Ver mais";
  paragrafo.classList.toggle("expanded", expandir);
});

const pdfDialog = document.querySelector("#pdf-dialog");
const pdfDialogTitulo = pdfDialog.querySelector("#pdf-dialog-titulo");
const pdfDialogContagem = pdfDialog.querySelector(".pdf-dialog-contagem");
const pdfDialogLista = pdfDialog.querySelector(".pdf-dialog-list");

function abrirListaPdfs(titulo, pdfs) {
  pdfDialogTitulo.textContent = titulo;
  pdfDialogContagem.textContent = `${pdfs.length} arquivos disponíveis`;
  pdfDialogLista.replaceChildren(...pdfs.map(arquivo => {
    const item = elemento("li");
    const link = elemento("a", arquivo.nome, "pdf-dialog-link");
    link.href = `pdf/${arquivo.arquivo}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.addEventListener("click", () => pdfDialog.close());
    item.append(link);
    return item;
  }));
  pdfDialog.showModal();
}

pdfDialog.querySelector(".pdf-dialog-fechar").addEventListener("click", () => pdfDialog.close());
pdfDialog.addEventListener("click", evento => {
  if (evento.target === pdfDialog) pdfDialog.close();
});

const abas = [...document.querySelectorAll('[role="tab"]')];
const paineis = abas.map(aba => document.getElementById(aba.getAttribute("aria-controls")));
montarConsulta(paineis[0], resolucoes, false);
montarConsulta(paineis[1], convenios, true);

function selecionarAba(indice) {
  abas.forEach((aba, atual) => {
    const selecionada = atual === indice;
    aba.setAttribute("aria-selected", String(selecionada));
    aba.tabIndex = selecionada ? 0 : -1;
    paineis[atual].hidden = !selecionada;
  });
  ajustarDescricoes(paineis[indice]);
}

abas.forEach((aba, indice) => {
  aba.addEventListener("click", () => selecionarAba(indice));
  aba.addEventListener("keydown", evento => {
    const destinos = { ArrowLeft: (indice + abas.length - 1) % abas.length, ArrowRight: (indice + 1) % abas.length, Home: 0, End: abas.length - 1 };
    if (!Object.hasOwn(destinos, evento.key)) return;
    evento.preventDefault();
    selecionarAba(destinos[evento.key]);
    abas[destinos[evento.key]].focus();
  });
});

const menus = [...document.querySelectorAll(".portal-nav details")];
for (const menu of menus) {
  const links = document.querySelectorAll(`[data-footer-group="${menu.dataset.menu}"] li`);
  const lista = menu.querySelector("ul");
  for (const link of links) {
    if (!link.querySelector("[aria-current]")) lista.append(link.cloneNode(true));
  }
  lista.addEventListener("click", evento => {
    if (evento.target.closest("a")) menu.open = false;
  });
  menu.addEventListener("keydown", evento => {
    if (evento.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });
}
document.addEventListener("click", evento => {
  for (const menu of menus) {
    if (menu.open && !menu.contains(evento.target)) menu.open = false;
  }
});

const controlesFonte = [...document.querySelectorAll("[data-font-change]")];
let tamanhoFonte = 100;
for (const controle of controlesFonte) {
  controle.addEventListener("click", () => {
    tamanhoFonte += 6.25 * Number(controle.dataset.fontChange);
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
    controlesFonte[0].disabled = tamanhoFonte === 131.25;
    controlesFonte[1].disabled = tamanhoFonte === 87.5;
  });
}

const contraste = document.querySelector("#contraste");
contraste.addEventListener("click", () => {
  const ativo = document.documentElement.classList.toggle("high-contrast");
  contraste.setAttribute("aria-pressed", String(ativo));
});
