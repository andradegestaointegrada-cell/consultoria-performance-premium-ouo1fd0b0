// Serviço(s) da AGI que cada artigo apoia: gera "Serviços relacionados" e "Leia também" nos artigos.
// A chave é o nome do arquivo em src/content/artigos; os ids de serviço são os de src/data/services.ts.
export const SERVICOS_DO_ARTIGO: Record<string, string[]> = {
  'analise-lacunas-transicao-iso-2026': ['iso-9001', 'iso-14001'],
  'dupla-materialidade-esg': ['esg'],
  'iso-14001-2026-janela-oportunidade': ['iso-14001'],
  'iso-37001-sistema-gestao-antissuborno': ['iso-37001'],
  'iso-42001-governanca-inteligencia-artificial': ['iso-42001'],
  'iso-9001-2026-sgq-preparado': ['iso-9001', 'sgi'],
  'lideranca-e-seguranca': ['iso-45001'],
  'nr-01-riscos-psicossociais': ['iso-45001'],
  'o-futuro-da-qualidade': ['iso-9001', 'iso-42001'],
  'pbqp-h-geric-credito-caixa': ['pbqp-h'],
  'pit-stop-sgi-formula-1': ['sgi'],
  'nr-01-inventario-riscos-psicossociais-passo-a-passo': ['iso-45001'],
  'iatf-16949-matriz-csr-core-tools': ['iatf-16949'],
  'custo-acreditacao-laboratorio-cgcre': ['iso-17025'],
  'iso-17020-tipos-independencia-organismo-inspecao': ['iso-17020'],
  'sassmaq-transportadora-como-se-preparar': ['sassmaq'],
  'como-comparar-propostas-consultoria-iso': ['iso-9001', 'sgi'],
}

/** Quem assina o conteúdo: o mesmo texto da página Sobre. */
export const AUTOR_ARTIGO =
  'auditor líder em ISO 9001, 14001 e 45001, com 17 anos em implantação e auditoria de sistemas de gestão'
