// Dados de pré-carga da frota RM Veículos — direto dos contratos, CRLVs e estudos de
// rentabilidade já existentes (conferido com o Rafael). Usado só pela função de seed em
// firestore.js (idempotente: nunca sobrescreve doc já existente).

export const MODELO_PADRAO = 'BYD Dolphin GS 180EV';
export const VALOR_SEMANAL_PADRAO = 1500;
export const CAUCAO_PADRAO = 2500;
export const PROTECAO_VEICULAR_MENSAL = 300;
export const TAXA_ADMINISTRACAO_MENSAL = 1500;
export const MULTA_ATRASO_DIARIA = 50;

// Tabela oficial de revisões BYD Dolphin, vigente desde 01/09/2026 (peças + mão de obra).
// Usada para calcular sozinho qual é a próxima revisão de cada carro a partir da última feita.
// Revisões até 100 mil km são gratuitas (garantia) — "valor" ali é só a referência de tabela,
// não é cobrado. A partir de 120 mil km o proprietário paga de verdade.
export const TABELA_REVISAO_BYD = [
  { km: 60000, valor: 393, gratuita: true },
  { km: 80000, valor: 1292, gratuita: true },
  { km: 100000, valor: 758, gratuita: true },
  { km: 120000, valor: 1292, gratuita: false },
  { km: 140000, valor: 393, gratuita: false },
];

// ---- Veículos ---------------------------------------------------------------------------

export const VEICULOS_SEED = [
  {
    id: 'veiculo-ssf4h14',
    placa: 'SSF4H14',
    modelo: MODELO_PADRAO,
    cor: 'Preta',
    anoFabricacao: '2023',
    anoModelo: '2024',
    renavam: '01372721190',
    chassi: 'LC0CE4CC1R0008672',
    proprietarioNome: 'Rafael Abner Machado Maciel',
    tipoReceita: 'total', // é seu — a renda é o aluguel inteiro, menos financiamento/gastos
    valorCompra: 120000,
    dataInicioOperacao: '2026-05-29',
    kmInicial: 52993, // termo de vistoria assinado com o Geudivaldo, 29/05/2026
    kmAtual: 93826,
    dataLeituraAtual: '2026-12-21',
    protecaoVeicularMensal: 315.22, // boleto Adarco real (29/10/2026) — o valor padrão da tabela (R$300) tava desatualizado só pro SSF
    status: 'ativo',
  },
  {
    id: 'veiculo-smm4d01',
    placa: 'SMM4D01',
    modelo: MODELO_PADRAO,
    cor: 'Preta',
    anoFabricacao: '2023',
    anoModelo: '2024',
    renavam: '01380386702',
    chassi: 'LC0CE4CC5R0010358',
    proprietarioNome: 'Douglas Martins Soares',
    tipoReceita: 'administracao', // de terceiro — a renda é a taxa fixa de administração
    valorCompra: 117000,
    dataInicioOperacao: '2026-06-16',
    kmInicial: 57078,
    kmAtual: 88514, // conferido no estudo de rentabilidade de 21/10/2026
    dataLeituraAtual: '2026-10-21',
    protecaoVeicularMensal: PROTECAO_VEICULAR_MENSAL,
    taxaAdministracaoMensal: TAXA_ADMINISTRACAO_MENSAL,
    administracaoPrimeiroMesValor: 750, // o Douglas pagou só metade (15 dias) no mês do Max, que começou dia 16
    status: 'ativo',
  },
  {
    id: 'veiculo-sgy7c19',
    placa: 'SGY7C19',
    modelo: MODELO_PADRAO,
    cor: 'Amarela',
    anoFabricacao: '2023',
    anoModelo: '2024',
    renavam: '01369841830',
    chassi: 'LC0CE4CC2R0007269',
    proprietarioNome: 'Luiz Claudio Cardoso Maciel',
    tipoReceita: 'administracao',
    valorCompra: 118000,
    dataInicioOperacao: '2026-04-27', // 1º contrato (Gustavo), não o do Herbert
    administracaoDesde: '2026-10-13', // só passou a cobrar taxa de administração a partir do Herbert — o Gustavo não teve
    kmInicial: 29000, // km que o carro tinha na compra
    protecaoVeicularMensal: PROTECAO_VEICULAR_MENSAL,
    taxaAdministracaoMensal: 1000, // caiu de 1.500 pra 1.000 a partir de 09/12/2026 — o Luiz Claudio passou a ter 2 carros (SGY7C19 + TUZ8B18), R$1.000 em cada, somando os mesmos R$2.000 totais
    status: 'ativo',
  },
  {
    id: 'veiculo-tuz8b18',
    placa: 'TUZ8B18',
    modelo: MODELO_PADRAO,
    cor: 'Preta',
    anoFabricacao: '2024',
    anoModelo: '2025',
    renavam: '01430056662',
    chassi: 'LC0CE4CC5S0010415',
    proprietarioNome: 'Luiz Claudio Cardoso Maciel',
    tipoReceita: 'administracao',
    dataInicioOperacao: '2026-12-09',
    administracaoDesde: '2026-12-09', // carro novo — administração já começa no 1º mês, sem rateio (igual o Herbert no SGY, não é caso do Douglas/Max)
    kmInicial: 25370, // termo de vistoria do Weslley, 09/12/2026
    kmAtual: 27792,
    dataLeituraAtual: '2026-12-21',
    // A 1ª revisão foi feita por tempo (carro rodou pouco antes do Weslley); a 2ª (próxima, ainda
    // não feita) já tem alvo fixo definido pelo fabricante/oficina em 38.000km, fora do padrão
    // normal da tabela BYD (+20.000 do último).
    proximaRevisaoKmAlvo: 38000,
    protecaoVeicularMensal: PROTECAO_VEICULAR_MENSAL,
    taxaAdministracaoMensal: 1000, // 2º carro do Luiz Claudio — R$1.000 (o outro, SGY7C19, também caiu pra R$1.000), somando R$2.000 totais
    status: 'ativo',
  },
];

// ---- Financiamentos (só do veículo próprio — SSF) -----------------------------------------

export const FINANCIAMENTOS_SEED = [
  {
    id: 'financiamento-ssf-1',
    veiculoId: 'veiculo-ssf4h14',
    instituicao: 'Caixa',
    numeroContrato: '0304944-42',
    parcela: 1356.03,
    jurosAoMes: 1.6,
    diaVencimento: 5,
  },
  {
    id: 'financiamento-ssf-2',
    veiculoId: 'veiculo-ssf4h14',
    instituicao: 'Caixa',
    numeroContrato: '0301751-23',
    parcela: 1320.23,
    jurosAoMes: 1.5,
    diaVencimento: 5,
  },
];

// ---- Locações (histórico de locatários por veículo) ---------------------------------------
// diaPagamento: dia da semana atual de cobrança (todos migraram para segunda-feira a partir de
// 09/11/2026 — contratos antigos ficam registrados com o dia que valia na época, por histórico).

export const LOCACOES_SEED = [
  // --- SSF4H14 ---
  {
    id: 'locacao-ssf-geudivaldo',
    veiculoId: 'veiculo-ssf4h14',
    locatarioNome: 'Geudivaldo Ribeiro de Souza',
    dataRetirada: '2026-05-29',
    dataFim: '2026-08-05',
    valorSemanal: 1550,
    diaPagamento: 'quinta',
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (29/05) — já contada como a 1ª das "10 semanas" abaixo, não é extra
    caucaoValor: 3000,
    caucaoStatus: 'retida',
    observacoes: 'Caução de R$3.000 retida integralmente. Mesmo assim ainda ficou devendo R$1.307,14 (R$807,14 de diárias em aberto + R$500,00 de orçamento de polimento/reparo).',
    // Aluguel contratual do período (10 semanas × R$1.550 = R$15.500, já contando a retirada
    // 29/05 como a 1ª semana) menos os R$807,14 de diárias que ficaram em aberto e nunca foram
    // recebidas (nem com a caução, que foi toda usada e ainda assim não cobriu tudo). Os R$500 de
    // polimento/reparo em aberto não entram aqui — não são aluguel, e também nunca foram recebidos.
    aluguelTotalReal: 14692.86,
    status: 'encerrada',
  },
  {
    id: 'locacao-ssf-denilson',
    veiculoId: 'veiculo-ssf4h14',
    locatarioNome: 'Denilson Araujo Vieira',
    dataRetirada: '2026-08-06',
    dataFim: '2026-10-19',
    valorSemanal: 1500,
    diaPagamento: 'quinta',
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (06/08, que por coincidência já é quinta — não muda o total)
    caucaoValor: CAUCAO_PADRAO,
    caucaoStatus: 'parcial',
    observacoes: 'Caução de R$2.500: reteve R$1.500 (4 diárias e meia em atraso + R$200 de atraso = aluguel; R$100 de pneu + o resto de polimento = gastos) e devolveu R$1.000. Ainda falta acertar R$150 (metade do conserto do carregador portátil, que quebrou enquanto estava com ele — ele não pagou).',
    status: 'encerrada',
  },
  {
    id: 'locacao-ssf-luiza',
    veiculoId: 'veiculo-ssf4h14',
    locatarioNome: 'Luiza Cristina Moreira Bastos',
    locatarioCpf: '021.886.991-65',
    dataRetirada: '2026-10-28',
    kmRetirada: 79891, // revisão foi feita no dia anterior ao contrato dela
    dataFim: '2027-04-28',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'quarta',
    diaPagamentoAnterior: 'segunda',
    dataTrocaDiaPagamento: '2026-12-02',
    // histórico completo de mudanças de dia (quinta -> segunda -> quarta); diaPagamentoEm() usa isso
    historicoDiaPagamento: [
      { dia: 'quinta', desde: '2026-10-28' },
      { dia: 'segunda', desde: '2026-11-09' },
      { dia: 'quarta', desde: '2026-12-02' },
    ],
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (28/10); o ciclo regular de quinta só recomeça depois dessa semana
    caucaoValor: CAUCAO_PADRAO,
    caucaoStatus: 'recebida',
    multaRescisoria: 750,
    status: 'ativa',
  },

  // --- SMM4D01 ---
  {
    id: 'locacao-smm-max',
    veiculoId: 'veiculo-smm4d01',
    locatarioNome: 'Max Benicio Félix',
    dataRetirada: '2026-06-16',
    dataFim: '2026-07-27',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'quarta',
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia (R$1.500) já na retirada, 16/06 — já somado no aluguelTotalReal abaixo
    caucaoValor: 3000,
    caucaoStatus: 'parcial',
    observacoes: 'Da caução de R$3.000 prevista em contrato, só pagou R$1.357,00 (nunca completou o valor cheio). Na devolução, foram retidas as 5 diárias de 22 a 26/07 (R$1.071,43). Foram devolvidos R$285,57. Ainda falta receber R$458,25 de multa, que ele está pagando aos poucos em lavagens do carro.',
    // Total conferido no Estudo de Rentabilidade (21/10/2026): 5 semanas pagas + as 5 diárias
    // retidas da caução (22-26/07) contando como aluguel recebido, mais R$1.500 da semana cheia
    // paga na retirada (16/06), que o estudo original não tinha contado.
    aluguelTotalReal: 9964.43,
    status: 'encerrada',
  },
  {
    id: 'locacao-smm-matheus-alves',
    veiculoId: 'veiculo-smm4d01',
    locatarioNome: 'Matheus Alves de Sousa',
    dataRetirada: '2026-08-05',
    dataFim: '2026-10-14',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'terca',
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia (R$1.500) já na retirada, 05/08 — já somado no aluguelTotalReal abaixo
    caucaoValor: CAUCAO_PADRAO,
    caucaoStatus: 'parcial',
    observacoes: 'Caução de R$2.500 NÃO foi devolvida integralmente. Descontos: 2 diárias em atraso na devolução (09 e 13/10, R$428,57), multa (R$104,00), lavagem (R$120,00), pneu (R$399,00) e retrovisor (R$300,00) — total descontado R$1.351,57. Foram devolvidos R$1.148,43.',
    // Total conferido no Estudo de Rentabilidade (21/10/2026): semanas pagas + as 2 diárias
    // retidas da caução (09 e 13/10) contando como aluguel recebido, mais R$1.500 da semana cheia
    // paga na retirada (05/08), que o estudo original não tinha contado.
    aluguelTotalReal: 15366.07,
    status: 'encerrada',
  },
  {
    id: 'locacao-smm-matheus-pereira',
    veiculoId: 'veiculo-smm4d01',
    locatarioNome: 'Matheus Pereira dos Santos',
    locatarioCpf: '025.744.181-66',
    dataRetirada: '2026-10-15',
    kmRetirada: 87156, // termo de vistoria dele, 15/10/2026
    dataFim: '2027-04-15',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'segunda',
    diaPagamentoAnterior: 'quinta',
    dataTrocaDiaPagamento: '2026-11-02', // trocou de dia uma semana antes da Luiza
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (15/10, quinta — mesmo dia do diaPagamentoAnterior, então na prática não muda nada aqui)
    caucaoValor: CAUCAO_PADRAO,
    caucaoStatus: 'recebida',
    multaRescisoria: 750,
    status: 'ativa',
  },

  // --- SGY7C19 ---
  // Gustavo foi o 1º motorista; depois ficou 45 dias parado (sem locatário) até o Herbert.
  {
    id: 'locacao-sgy-gustavo',
    veiculoId: 'veiculo-sgy7c19',
    locatarioNome: 'Gustavo Esser de Oliveira',
    dataRetirada: '2026-04-27',
    dataFim: '2026-08-29',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'segunda',
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (27/04, que por coincidência já é segunda — não muda o total)
    caucaoValor: null,
    caucaoStatus: '',
    observacoes: 'Depois dele o carro ficou 45 dias parado (sem locatário) até o Herbert assumir em 13/10/2026.',
    status: 'encerrada',
  },
  {
    id: 'locacao-sgy-herbert',
    veiculoId: 'veiculo-sgy7c19',
    locatarioNome: 'Herbert Vieira Pedroza',
    locatarioCpf: '062.524.541-50',
    dataRetirada: '2026-10-13',
    kmRetirada: 62455, // termo de vistoria dele, 13/10/2026
    dataFim: '2027-04-13',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'segunda',
    diaPagamentoAnterior: 'terca',
    dataTrocaDiaPagamento: '2026-11-02', // trocou de dia uma semana antes da Luiza
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (13/10, terça — mesmo dia do diaPagamentoAnterior, então na prática não muda nada aqui)
    caucaoValor: CAUCAO_PADRAO,
    caucaoStatus: 'recebida',
    multaRescisoria: 750,
    status: 'ativa',
  },
  {
    id: 'locacao-tuz-weslley',
    veiculoId: 'veiculo-tuz8b18',
    locatarioNome: 'Weslley Crisostomo Nogueira da Silva',
    locatarioCpf: '016.337.411-25',
    dataRetirada: '2026-12-09',
    kmRetirada: 25370, // termo de vistoria dele, 09/12/2026
    dataFim: '2027-06-09',
    valorSemanal: VALOR_SEMANAL_PADRAO,
    diaPagamento: 'segunda',
    diaPagamentoAnterior: 'quarta',
    dataTrocaDiaPagamento: '2026-12-21', // mudou de quarta pra segunda — a semana de 16/12 foi parcial (5 diárias) fazendo a ponte até a segunda
    primeiraCobrancaNaRetirada: true, // pagou a semana cheia já na retirada (09/12, que já era quarta — não mudava o total, no esquema antigo)
    caucaoValor: CAUCAO_PADRAO,
    caucaoStatus: 'recebida',
    multaRescisoria: 750,
    status: 'ativa',
  },
];

// ---- Manutenções (última revisão feita — a próxima é calculada sozinha pela tabela BYD) ---

export const MANUTENCOES_SEED = [
  {
    id: 'manutencao-ssf-rev1',
    veiculoId: 'veiculo-ssf4h14',
    tipo: 'revisao',
    dataRealizada: '2026-10-27',
    kmRealizado: 79891,
    status: 'concluida',
  },
  {
    id: 'manutencao-smm-rev1',
    veiculoId: 'veiculo-smm4d01',
    tipo: 'revisao',
    dataRealizada: '2026-09-03',
    kmRealizado: 80215,
    status: 'concluida',
  },
  {
    id: 'manutencao-sgy-rev1',
    veiculoId: 'veiculo-sgy7c19',
    tipo: 'revisao',
    dataRealizada: '2026-07-13',
    kmRealizado: 59947,
    status: 'concluida',
  },
  // Troca de peças fora do ciclo normal de revisão, cobertas pela garantia BYD (sem custo pro
  // proprietário — por isso valor 0, não entra como gasto no relatório).
  {
    id: 'manutencao-smm-caixa-direcao',
    veiculoId: 'veiculo-smm4d01',
    tipo: 'outro',
    dataRealizada: '2026-09-01', // mês conferido (set/2026); dia exato não registrado
    valor: 0,
    status: 'concluida',
    observacoes: 'Caixa de direção (peça original) trocada na garantia da BYD — sem custo pro proprietário.',
  },
  {
    id: 'manutencao-smm-motor-cambio',
    veiculoId: 'veiculo-smm4d01',
    tipo: 'outro',
    dataRealizada: '2026-11-15', // ainda não trocado fisicamente; já contabilizado a pedido do proprietário
    valor: 0,
    status: 'concluida',
    observacoes: 'Motorzinho (atuador) do câmbio — troca na garantia da BYD, prevista pra próxima revisão. Já lançado aqui mesmo antes da troca física, a pedido do proprietário.',
  },
];

function diasEntreISO(a, b) {
  return Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000);
}

function somarDiasISO(iso, dias) {
  const [ano, mes, dia] = iso.split('-').map(Number);
  const d = new Date(ano, mes - 1, dia + dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Calcula a próxima revisão prevista, em 3 partes:
// - kmPrevisto: sempre última revisão + 20.000 (espaçamento fixo da BYD) — o dado confiável.
// - dataLimite: sempre última revisão + 1 ano — prazo oficial, fixo, não é estimativa.
// - dataEstimativa: quando é que o km previsto deve ser atingido na prática, pela média de uso —
//   só usa pontos de km (retirada do motorista atual, última revisão, leitura mais recente do
//   veículo) que caem DENTRO do contrato do locatário ativo, pra não misturar o ritmo de um
//   motorista que já saiu com o de quem está no carro agora. Sem pelo menos 2 pontos dentro do
//   contrato atual, fica null (sem dado suficiente ainda) — nesse caso só vale o dataLimite.
export function calcularProximaRevisao(veiculo, manutencao, locacaoAtiva) {
  const kmUltimaRevisao = manutencao.kmRealizado;
  const dataUltimaRevisao = manutencao.dataRealizada;

  const [ano, mes, dia] = dataUltimaRevisao.split('-').map(Number);
  const dataLimite = `${ano + 1}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;

  // Revisão feita "por tempo" (sem leitura de km na visita, ex: TUZ8B18) — sem km não dá pra
  // projetar o próximo marco pela tabela BYD (+20.000 do último). Nesse caso só segue se o veículo
  // tiver um alvo de km travado manualmente (proximaRevisaoKmAlvo — ex: TUZ8B18, cujo plano de
  // revisão é diferente do padrão BYD, com a 3ª revisão marcada pro fabricante/oficina em 38.000km,
  // não pelo cálculo automático); sem nenhum dos dois, só o prazo oficial (último + 1 ano) vale.
  if (kmUltimaRevisao == null && veiculo?.proximaRevisaoKmAlvo == null) {
    return { kmPrevisto: null, valorPrevisto: null, gratuita: null, dataLimite, dataEstimativa: null };
  }

  const kmPrevisto = veiculo?.proximaRevisaoKmAlvo ?? (kmUltimaRevisao + 20000);

  const marcoProximo = TABELA_REVISAO_BYD.reduce((melhor, m) =>
    Math.abs(m.km - kmPrevisto) < Math.abs(melhor.km - kmPrevisto) ? m : melhor
  );

  let dataEstimativa = null;
  if (locacaoAtiva?.dataRetirada) {
    const pontos = [];
    if (locacaoAtiva.kmRetirada != null) pontos.push({ km: locacaoAtiva.kmRetirada, data: locacaoAtiva.dataRetirada });
    if (kmUltimaRevisao != null && dataUltimaRevisao >= locacaoAtiva.dataRetirada) pontos.push({ km: kmUltimaRevisao, data: dataUltimaRevisao });
    if (veiculo?.kmAtual != null && veiculo?.dataLeituraAtual && veiculo.dataLeituraAtual >= locacaoAtiva.dataRetirada) {
      pontos.push({ km: veiculo.kmAtual, data: veiculo.dataLeituraAtual });
    }
    pontos.sort((a, b) => a.data.localeCompare(b.data));
    if (pontos.length >= 2) {
      const base = pontos[0];
      const recente = pontos[pontos.length - 1];
      const dias = diasEntreISO(base.data, recente.data);
      const kmRodados = recente.km - base.km;
      if (dias > 0 && kmRodados > 0) {
        const mediaKmDia = kmRodados / dias;
        const kmRestante = kmPrevisto - recente.km;
        dataEstimativa = somarDiasISO(recente.data, Math.round(kmRestante / mediaKmDia));
      }
    }
  }

  return { kmPrevisto, valorPrevisto: marcoProximo.valor, gratuita: marcoProximo.gratuita, dataLimite, dataEstimativa };
}
