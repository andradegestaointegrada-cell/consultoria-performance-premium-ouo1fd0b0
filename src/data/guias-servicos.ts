// Blocos "resposta primeiro" de páginas de serviço: perguntas de comprador, fontes oficiais e responsável.
// Antes de editar, conferir a fonte oficial e a data de atualização de cada afirmação normativa.
import type { Guia } from '@/data/services'

const AUTOR =
  'Alexandre Andrade, auditor líder em ISO 9001, 14001 e 45001, com 17 anos em implantação e auditoria de sistemas de gestão.'
const DATA = '2026-11-28'

export const GUIAS: Record<string, Guia> = {
  'iso-9001': {
    h1: 'Consultoria ISO 9001:2026',
    resumo:
      'A AGI implanta e mantém o sistema de gestão da qualidade na ISO 9001:2026, publicada em 16/09/2026, e conduz a transição de quem já é certificado na versão 2015. A certificação é emitida por organismo acreditado, escolhido pela empresa. A AGI não certifica.',
    secoes: [
      {
        q: 'O que muda na ISO 9001:2026?',
        a: 'A revisão deixa o texto mais claro, reforça a liderança e a cultura da qualidade e dá mais clareza ao tratamento de riscos e oportunidades. Traz também um Anexo A novo, com os termos e a intenção dos requisitos. Quem já tem a versão 2015 adapta o que muda; não precisa refazer o sistema do zero.',
      },
      {
        q: 'Até quando vale a certificação ISO 9001:2015?',
        a: 'Organizações certificadas na versão 2015 têm até 30/09/2029 para concluir a transição. Novos certificados só são emitidos na edição 2026 a partir de 31/03/2028. Confirme as datas com o seu organismo certificador, porque o calendário das auditorias depende dele.',
      },
      {
        q: 'Como a AGI conduz a transição?',
        a: 'Começa pela análise de lacunas entre a versão 2015 e a 2026. Depois ajusta processos, documentos e indicadores com a equipe, treina quem executa e faz a auditoria interna. A auditoria de transição é feita pelo organismo certificador.',
      },
      {
        q: 'Quanto tempo leva?',
        a: 'Depende do porte da empresa e de quanto o sistema atual já está estruturado. Quem tem registros organizados avança mais rápido. O prazo realista sai do diagnóstico, que mede as lacunas antes de qualquer número.',
      },
    ],
    fontes: [
      {
        t: 'ISO: lançamento da ISO 9001:2026 (16/09/2026)',
        url: 'https://www.iso.org/news/2026/09/ISO9001-2026',
      },
    ],
    autor: AUTOR,
    atualizado: DATA,
  },

  'iso-14001': {
    h1: 'Consultoria ISO 14001:2026',
    resumo:
      'A AGI implanta e mantém o sistema de gestão ambiental na ISO 14001:2026, publicada em 15/04/2026. O trabalho começa pelo levantamento de aspectos, impactos e requisitos legais e termina com auditoria interna pronta para a avaliação externa. A certificação é emitida por organismo acreditado; a AGI não certifica.',
    secoes: [
      {
        q: 'A ISO 14001:2026 já está valendo?',
        a: 'Sim. A norma foi publicada em 15/04/2026 e substitui a edição 2015. Há um período de transição de cerca de três anos. A data final pode variar conforme o organismo, então confirme com o seu.',
      },
      {
        q: 'Por onde começar a transição?',
        a: 'Por um diagnóstico: análise de lacunas entre a versão 2015 e a 2026, levantamento de aspectos e impactos ambientais e das licenças e requisitos legais aplicáveis. O plano de ação sai daí.',
      },
      {
        q: 'Preciso regularizar as licenças antes?',
        a: 'O sistema exige gestão de requisitos legais, e a situação das licenças é verificada no diagnóstico. A AGI não substitui o licenciamento: estrutura a avaliação de conformidade, os controles e as evidências que o organismo vai cobrar. Pendências legais precisam de tratamento antes da auditoria externa.',
      },
    ],
    fontes: [
      {
        t: 'ISO: ISO 14001:2026 publicada (abril de 2026)',
        url: 'https://www.iso.org/news/2026/04/iso-14001-2026-published',
      },
    ],
    autor: AUTOR,
    atualizado: DATA,
  },

  'iatf-16949': {
    h1: 'Consultoria IATF 16949',
    resumo:
      'A AGI prepara fornecedores automotivos para a IATF 16949:2016, com as core tools (APQP, FMEA, PPAP, MSA e CEP) e os requisitos específicos de cada montadora, chamados CSRs. A certificação é emitida por organismo reconhecido pela IATF. A AGI não certifica.',
    secoes: [
      {
        q: 'Preciso ter a ISO 9001 certificada antes?',
        a: 'Não. A IATF 16949 complementa a ISO 9001, e as duas são aplicadas juntas no mesmo sistema. O diagnóstico mostra o que já existe e o que falta para o setor automotivo.',
      },
      {
        q: 'Quais são as core tools e quando cada uma entra?',
        a: 'APQP planeja o produto e o processo. FMEA analisa falhas de projeto e de processo. PPAP comprova que a peça atende às especificações antes da produção em série. MSA avalia a confiabilidade das medições. CEP controla o processo com dados. Cada uma entra conforme o lançamento de cada peça.',
      },
      {
        q: 'O que são as CSRs?',
        a: 'São os requisitos específicos de cada cliente: exigências que a montadora publica e acrescenta à norma, com prazos, documentação e controles próprios. Não se confundem com as Interpretações Sancionadas, que a IATF publica para esclarecer a norma. A AGI monta a matriz de CSRs aplicáveis e garante que a auditoria interna as cubra.',
      },
    ],
    fontes: [
      {
        t: 'IATF Global Oversight: normas, interpretações e comunicados',
        url: 'https://www.iatfglobaloversight.org/',
      },
    ],
    autor: AUTOR,
    atualizado: DATA,
  },

  'pbqp-h': {
    h1: 'Consultoria PBQP-H (SiAC)',
    resumo:
      'A AGI implanta o SiAC, o sistema de avaliação do PBQP-H, para construtoras: controle de serviços e materiais em obra, fichas de verificação e preparação para a avaliação do organismo acreditado. O regimento do SiAC foi elaborado com base na ISO 9001 e acrescenta exigências da construção civil. A AGI não avalia: prepara a construtora.',
    secoes: [
      {
        q: 'O que o SiAC exige além da ISO 9001?',
        a: 'Exigências específicas de processos da construção civil, como controle de serviços e materiais na obra, recebimento de materiais e fichas de verificação. O SiAC cobra evidência em campo, não só documento. Por isso o diagnóstico avalia também o canteiro.',
      },
      {
        q: 'Quem avalia a construtora?',
        a: 'Um organismo de avaliação da conformidade acreditado pela Cgcre/Inmetro para o SiAC. A AGI implementa, treina as equipes e faz a auditoria interna que antecede a avaliação externa.',
      },
      {
        q: 'Nível B ou nível A: qual buscar?',
        a: 'Depende do porte da construtora, do tipo de obra e das exigências de contratos e financiadores. O diagnóstico indica o nível adequado ao seu plano comercial e operacional, para evitar retrabalho de documentação.',
      },
    ],
    fontes: [
      {
        t: 'PBQP-H: perguntas frequentes sobre o SiAC',
        url: 'https://pbqp-h.cidades.gov.br/perguntas-frequentes',
      },
      {
        t: 'Inmetro/Cgcre: acreditação de organismos',
        url: 'https://www.gov.br/inmetro/pt-br/assuntos/acreditacao-reconhecimento-bpl/cgcre/acreditacao',
      },
    ],
    autor: AUTOR,
    atualizado: DATA,
  },

  sgi: {
    h1: 'Consultoria SGI: ISO 9001, 14001 e 45001 em um sistema',
    resumo:
      'A AGI integra ISO 9001, ISO 14001 e ISO 45001 em um só sistema de gestão, com uma estrutura de processos, riscos, auditorias e análise crítica. A integração segue a Estrutura Harmonizada da ISO, comum às três normas. A certificação pode ser um certificado com três escopos ou três certificados com auditorias combinadas.',
    secoes: [
      {
        q: 'Vale mais a pena integrar ou certificar separado?',
        a: 'Depende da estrutura da empresa. A integração reduz duplicidade: uma política, um programa de auditoria interna e uma análise crítica. Se a empresa já tem certificados separados, a migração é planejada sem parar as operações.',
      },
      {
        q: 'O que é a Estrutura Harmonizada?',
        a: 'É o modelo comum que a ISO usa nas normas de sistemas de gestão, com capítulos como contexto, liderança, planejamento, apoio, operação, avaliação e melhoria. Por isso as três normas podem compartilhar um só sistema, e o que muda é o requisito específico de cada uma.',
      },
      {
        q: 'Preciso ter uma norma certificada antes de integrar?',
        a: 'Não. O SGI pode nascer integrado, com diagnóstico único e implementação combinada. Também é comum partir de um certificado existente e incorporar as outras normas a ele.',
      },
    ],
    fontes: [
      {
        t: 'ISO: ISO 9001:2026 e a Estrutura Harmonizada',
        url: 'https://www.iso.org/news/2026/09/ISO9001-2026',
      },
    ],
    autor: AUTOR,
    atualizado: DATA,
  },
}
