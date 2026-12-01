// Dados do relatório — edite aqui e rode o build de novo.
// status: ok | parcial | aberto | enc | sem

export const periodo = { inicio: '14/09/2026', fim: '30/11/2026', atualizado: '30/11/2026', expira: '07/12/2026' };

export const tickets = [
  { u: 'Imboassica', d: '14–15/09', c: 'Hardware', t: 'Instalação de 2 leitores de código de barras nos caixas', x: 'Serviço pedido na primeira visita da Echo.', r: 'Echo', s: 'ok' },
  { u: 'Imboassica', d: '15/09', c: 'Impressão', t: 'Impressora de etiquetas Zebra falhando', x: 'O defeito vinha do uso de ribbon. Funcionamento restaurado. A Echo recomendou trocar por etiqueta térmica, sem ribbon.', r: 'Echo', s: 'ok' },
  { u: 'Imboassica', d: '15/09', c: 'Impressão', t: 'Epson da ADM falhando na tinta vermelha', x: 'A Echo não fornece suprimentos. A unidade foi orientada a acionar a Prisma.', r: 'Prisma', s: 'ok' },
  { u: 'Cabiúnas', d: '15/09', c: 'Hardware', t: 'Leitor de código de barras da balança desconfigurado', x: 'Configuração restaurada no local e atendente treinada para refazer o procedimento.', r: 'Echo', s: 'ok' },
  { u: 'Cabiúnas', d: '15–28/09', c: 'Impressão', t: 'Impressora locada da Prisma parando', x: 'Defeito físico (engrenagem). Afetava etiquetas de alimentos, avisos e o scanner das listas de presença dos clientes. A compra de uma impressora própria chegou a ser avaliada. Em 24/09 a Prisma trocou o equipamento (saiu a HP 7740, entrou uma Epson 6270) e a impressão foi normalizada.', r: 'Prisma', s: 'ok' },
  { u: 'Linhares', d: '15/09', c: 'Rede', t: 'Cabo de rede exposto na UTGC (exigência da Petrobras)', x: 'A Petrobras exigiu a correção sob risco de multa. Foi avaliada uma alternativa com Wi-Fi para os equipamentos.', r: 'TI / Unidade', s: 'ok' },
  { u: 'Linhares', d: '18–22/09', c: 'Rede', t: 'Adaptador Wi-Fi sem driver no PC do escritório (Base 13)', x: 'Adaptador genérico sem driver disponível. Resolvido com cabo de rede.', r: 'TI (remoto)', s: 'ok' },
  { u: 'Imboassica / Cabiúnas', d: '17/09–09/10', c: 'Suprimentos', t: 'Bobinas das maquininhas Cielo acabando', x: 'A entrega estava atrasada desde o início do contrato. A TI cobrou a Cielo e o envio chegou por volta de 09/10.', r: 'TI / Cielo', s: 'ok' },
  { u: 'Cabiúnas', d: '21/09', c: 'Rede', t: 'Cabo de rede para a Starlink', x: 'A Petrobras pedia 40 m; o cabo de 20 m mandado pela Echo por motoboy resolveu.', r: 'Echo', s: 'ok' },
  { u: 'Cabiúnas', d: '24/09', c: 'Hardware', t: 'PC da ADM com mau contato e lento', x: 'Conexão corrigida por acesso remoto. A lentidão vem da memória de 4 GB (ver Compras).', r: 'Echo (remoto)', s: 'ok' },
  { u: 'Imboassica', d: '25/09', c: 'Totem / Pagamento', t: 'Totem sem comunicação com a maquininha', x: 'Licença TEF-HUB da Elgin bloqueada por falta de pagamento. Os comprovantes foram enviados e o desbloqueio saiu no mesmo dia.', r: 'Financeiro / Echo', s: 'ok' },
  { u: 'Imboassica', d: '28/09', c: 'Rede', t: 'Internet caiu na unidade', x: 'O técnico do provedor (Giga) restabeleceu no local.', r: 'Provedor', s: 'ok' },
  { u: 'Imboassica', d: '29/09', c: 'Impressão', t: 'PC da nutricionista não imprimia (erro do Windows)', x: 'Atendido remotamente.', r: 'TI', s: 'ok' },
  { u: 'Imboassica', d: '14/09 → ~10/11', c: 'Catraca', t: 'Catraca de saída sem rede e parando', x: 'Visita em 18/09 sem acesso à sala de rede. Visita perdida em 05/10. A fabricante Tecnibra orientou desativar a catraca em 15/10. A equipe de TI da Petrobras esteve lá em 16/10. Um técnico avulso indicado pela Tecnibra consertou por volta de 10/11. O pagamento do técnico (~R$ 350) ficou programado.', r: 'Echo + Tecnibra + técnico avulso', s: 'ok' },
  { u: 'Cabiúnas', d: '01/10–27/10', c: 'Rede', t: 'Ativação da Starlink e nova rede interna', x: 'Assinatura do plano Residencial ativada e paga via PIX em 01/10. A antena estava desalinhada e precisou de equipe de altura da Petrobras (o técnico ficou parado esperando em 15/10). Foram instalados roteadores novos e a rede foi mapeada. Concluído com "100% funcionando".', r: 'Echo', s: 'ok' },
  { u: 'Imboassica', d: '07/10', c: 'Hardware', t: 'Maquininha Cielo com defeito', x: 'A tecla 5 não funciona e às vezes o crédito entra como débito. Pedida uma máquina nova à Cielo.', r: 'TI / Cielo', s: 'aberto' },
  { u: 'Imboassica', d: '09–13/10', c: 'Impressão', t: 'Impressora do aquário (própria) parada', x: 'Era só um problema de conexão. Resolvido pela Echo em 13/10.', r: 'Echo', s: 'ok' },
  { u: 'Linhares', d: '13/10', c: 'Impressão', t: 'Impressora sem imprimir a cor preta', x: 'Orientado verificar fita e configuração de impressão.', r: 'TI', s: 'ok' },
  { u: 'Linhares', d: '13/10–09/11', c: 'Sistemas', t: 'Totem e sistema de avaliação fora do ar', x: 'O sistema anterior tinha uma fatura de ~R$ 21 mil, que a diretoria decidiu não pagar. Foi substituído por um sistema de avaliação via tablet, ativo desde 09/11.', r: 'TI', s: 'ok' },
  { u: 'Imboassica', d: '13/10', c: 'Totem / Pagamento', t: 'Totem mostrando "terminal não habilitado"', x: 'Repassado à Echo e resolvido.', r: 'Echo', s: 'ok' },
  { u: 'Imboassica', d: '19/10', c: 'Impressão', t: 'Zebra imprimindo layout errado (3 etiquetas)', x: 'Ajuste remoto feito pela TI, com acompanhamento do técnico da Echo.', r: 'TI / Echo', s: 'ok' },
  { u: 'Imboassica', d: '21–22/10', c: 'Rede', t: 'Unidade sem internet por atraso de pagamento', x: 'Boleto do provedor repassado ao financeiro.', r: 'Financeiro', s: 'ok' },
  { u: 'Imboassica / Cabiúnas', d: '20/10–16/11', c: 'Pagamentos', t: 'Vales-refeição nas maquininhas Cielo', x: 'iFood, Swile, Picpay, Caju e Flash liberados com restrições (só a opção refeição). Alelo credenciado e passando em Imboassica desde 09/11. Em Cabiúnas, Alelo e Swile ainda não passam: falta fazer o mesmo cadastro com o CNPJ de Cabiúnas.', r: 'TI / Júlio / Débora', s: 'parcial' },
  { u: 'Imboassica', d: '26/10', c: 'Sistemas', t: 'Windows desconfigurado na ADM', x: 'Precisava da senha de administrador. Resolvido no mesmo dia.', r: 'Echo', s: 'ok' },
  { u: 'Imboassica', d: '15–30/10', c: 'Suprimentos', t: 'Bobinas do totem (diferentes das da Cielo)', x: 'Compra paga pelo financeiro em 29–30/10.', r: 'Financeiro', s: 'ok' },
  { u: 'Imboassica', d: '28/10–03/11', c: 'Totem / Pagamento', t: 'Totens parados por falta de pagamento (Elgin)', x: 'Boleto pago em 30/10. Os totens voltaram em 03/11, depois de uma verificação da Echo.', r: 'Financeiro / Echo', s: 'ok' },
  { u: 'Imboassica', d: '03–04/11', c: 'Sistemas', t: 'Erro ao acessar o e-mail corporativo', x: 'Acesso normalizado em 04/11.', r: 'TI', s: 'ok' },
  { u: 'Geral', d: '03–12/11', c: 'Sistemas', t: 'Acesso dos gestores ao Portal e app XMENU', x: 'Acessos criados para TI, Júlio e Zé Neto (o e-mail de acesso caía no spam) e troca de responsável depois do desligamento da preposta.', r: 'Echo / TI', s: 'ok' },
  { u: 'Imboassica / Cabiúnas', d: '06/11', c: 'Avaliação', t: 'Avaliação de clientes fora do padrão do contrato', x: 'Painel analógico com 4 opções; o contrato pede 5. A recomendação é colocar tablets (ver Compras).', r: 'TI', s: 'aberto' },
  { u: 'Imboassica', d: '09–17/11', c: 'Rede', t: 'Quedas de internet na unidade', x: '09/11: sem internet. 16/11: queda parcial (3 PCs). 17/11: a unidade inteira caiu por fatura da Giga+ em atraso (R$ 193,59). Foi paga, o modem reiniciado e um totem pediu a senha do Wi-Fi de novo.', r: 'Financeiro / Echo', s: 'ok' },
  { u: 'Geral', d: '18/11', c: 'Sistemas', t: 'Google Workspace suspenso (e-mails parados)', x: 'Suspensão por pagamento. Normalizado no mesmo dia.', r: 'TI / Financeiro', s: 'ok' },
  { u: 'Guanambi', d: '19/10–13/11', c: 'Hardware', t: 'TV para reuniões no escritório', x: 'A TI especificou uma TV de 50" com adaptador USB-C→HDMI e cabo HDMI de 3 m para notebook e iPhone. A compra ficou com a diretoria.', r: 'TI', s: 'ok' },
  // novos (conversas com Lenita, Vinícius/Echo e Beatriz)
  { u: 'Cabiúnas', d: '15/09', c: 'Pagamentos', t: 'PIX não funcionando no caixa', x: 'Problema relatado pela Echo durante a visita. A TI acionou a Cielo. Concluído.', r: 'TI / Cielo', s: 'ok' },
  { u: 'Linhares', d: '15/09–05/10', c: 'Hardware', t: 'TV do refeitório (UTGC) com cardápio digital', x: 'A diretoria pediu a TV sempre ligada. Fire Stick instalado pelo manutentor e player de cardápio configurado remotamente (funcionando em 30/09). O monitor fica em pé e entrava em repouso; a TI enviou o passo a passo para manter o aparelho ativo. Concluído.', r: 'TI + manutenção da unidade', s: 'ok' },
  { u: 'Linhares', d: '02/10', c: 'Sistemas', t: 'Treinamento para lançar o cardápio na TV', x: 'Pedido para treinar a colaboradora que vai lançar o cardápio, até as 15h e só pelo PC da unidade.', r: 'TI', s: 'ok' },
  { u: 'Linhares', d: '30/09', c: 'Ponto', t: 'Ajuste de hora no relógio de ponto Control iD (UTGC)', x: 'A unidade pediu como alterar a hora do aparelho. Concluído.', r: 'TI', s: 'ok' },
  { u: 'Linhares', d: '06/10', c: 'Impressão', t: '2 PCs da UTGC sem acesso à impressora', x: 'A TI pediu a mensagem de erro e como a impressora está conectada. O desfecho não ficou registrado.', r: 'TI', s: 'sem' },
  { u: 'Linhares', d: '06/10', c: 'Sistemas', t: 'Criação de e-mail corporativo para nova colaboradora', x: 'Encaminhado para aprovação da Luana antes de criar a conta no Google Workspace. Concluído.', r: 'TI / Luana', s: 'ok' },
  // novos (conversas com Iara/financeiro e Júlio)
  { u: 'Geral', d: '30/10 · 16/11', c: 'Sistemas', t: 'E-mail corporativo do financeiro', x: 'Conta criada para o financeiro em 30/10. Senha recuperada em 16/11.', r: 'TI', s: 'ok' },
  { u: 'Cabiúnas', d: '27/11', c: 'Totem / Pagamento', t: 'Totem bloqueado por licença TEF-HUB vencida', x: 'Boleto Elgin de R$ 120 vencido em 05/11. A Echo avisou do bloqueio e o financeiro pagou no mesmo dia.', r: 'Financeiro / Echo', s: 'ok' },
  { u: 'Geral', d: '26/11', c: 'Sistemas', t: 'Suspender e-mail corporativo de colaboradora desligada', x: 'Pedido da administração em 26/11. Confirmar no painel do Google Workspace se a conta foi suspensa.', r: 'TI', s: 'sem' },
];

// custos fixos mensais conhecidos
export const fixed = [
  { u: 'Imboassica', f: 'Echo Sistemas', i: 'Suporte Sistema XMENU', v: 1350, venc: 'dia 30' },
  { u: 'Imboassica', f: 'Echo Sistemas', i: 'Manutenção de infraestrutura (desde 01/10, 12 meses)', v: 875, venc: 'dia 30' },
  { u: 'Cabiúnas', f: 'Echo Sistemas', i: 'Suporte Sistema XMENU', v: 1290, venc: 'dia 30' },
  { u: 'Cabiúnas', f: 'Echo Sistemas', i: 'Manutenção de infraestrutura (desde 01/10, 12 meses)', v: 650, venc: 'dia 30' },
  { u: 'Cabiúnas / Linhares', f: 'Starlink', i: 'Assinatura (fatura de 10/11 paga via PIX)', v: 378, venc: 'dia 10' },
  { u: 'Cabiúnas', f: 'Elgin (TEF-HUB)', i: 'Licença do totem de autoatendimento (boleto)', v: 120, venc: 'dia 05' },
  { u: 'Cabiúnas', f: 'Internet 4G', i: 'Link 4G (sem contrato/fidelidade, desde 10/07)', v: 135, venc: 'dia 10' },
  { u: 'UTE', f: 'Internet 4G', i: 'Link 4G (sem contrato/fidelidade, desde 10/07)', v: 135, venc: 'dia 10' },
  { u: 'Linhares / Imboassica / Cabiúnas', f: 'Avaliação (tablet)', i: 'Avaliação via tablet (R$ 60 por unidade × 3)', v: 180, venc: 'mensal' },
];

export const variable = [
  { d: '18/09', u: 'Cabiúnas / UTE', i: 'Internet 4G de setembro (pago via PIX após vencimento)', v: 270, s: 'Pago' },
  { d: '15/09', u: 'Imboassica / Cabiúnas', i: '2 visitas avulsas da Echo (antes do contrato de infra)', v: null, s: 'Faturado à parte' },
  { d: '25/09', u: 'Imboassica', i: 'Boletos de licença TEF-HUB Elgin (totens), setembro', v: null, s: 'Pago' },
  { d: '01/10', u: 'Cabiúnas', i: 'Starlink: primeira assinatura, na ativação', v: null, s: 'Pago (PIX)' },
  { d: '~15/10', u: 'Imboassica / Cabiúnas', i: 'Faturas Echo vencidas em 30/09 (R$ 1.369,35 + R$ 1.308,49)', v: 2677.84, s: 'Pago com atraso' },
  { d: '~15/10', u: 'Imboassica / Cabiúnas', i: '↳ dos quais multa e juros pelo atraso', v: 37.84, s: 'Custo de atraso' },
  { d: '30/10', u: 'Imboassica', i: 'Boleto de licença TEF-HUB Elgin, 05/10', v: null, s: 'Pago' },
  { d: '29–30/10', u: 'Imboassica', i: 'Bobinas do totem', v: null, s: 'Pago' },
  { d: '30/10', u: 'Imboassica / Cabiúnas', i: '4 faturas Echo vencidas em 30/10 (valor contratual)', v: 4165, s: 'Em aberto (11/11)' },
  { d: 'Nov', u: 'Cabiúnas', i: 'Roteador Intelbras RX 3000. Orçados R$ 740 por 2; informado R$ 389 em 27/10', v: 389, s: 'Na fatura de novembro' },
  { d: '10–12/11', u: 'Cabiúnas / Linhares', i: 'Starlink: assinatura de novembro (o pagamento falhou em 11/11, com aviso de suspensão)', v: 378, s: 'Pago (PIX)' },
  { d: '12/11', u: 'Cabiúnas / UTE', i: 'Internet 4G de outubro e novembro (2 meses atrasados)', v: 540, s: 'Pagamento liberado' },
  { d: '16–17/11', u: 'Imboassica', i: 'Técnico avulso das catracas (provisionados R$ 500; valor exato na NF)', v: 350, s: 'Pago (comprovante 17/11)' },
  { d: '17/11', u: 'Imboassica', i: 'Fatura em negociação Giga+ (internet cortada)', v: 193.59, s: 'Pago' },
  { d: '18/11', u: 'Geral', i: 'Google Workspace', v: null, s: 'Pago / normalizado' },
  { d: '27/11', u: 'Cabiúnas', i: 'Licença TEF-HUB Elgin do totem (NF 124007-1, venceu em 05/11)', v: 120, s: 'Pago com atraso (27/11)' },
  { d: '01/11', u: 'Geral', i: 'Suporte de TI: outubro (NFS-e nº 8). Com multa e juros, R$ 3.706,77 em 30/11', v: 3600, s: 'Em aberto' },
  { d: '01/12', u: 'Geral', i: 'Suporte de TI: novembro, último mês do contrato', v: 3600, s: 'A vencer' },
  { d: '04/11', u: 'Linhares', i: 'Fatura do sistema anterior do totem (~R$ 21 mil)', v: null, s: 'Contestada, não será paga' },
];

export const timeline = [
  { d: '15/09', t: 'Internet 4G de Cabiúnas e UTE vencida desde 10/09. Paga em 18/09.', ok: true },
  { d: '25/09', t: 'Totens de Imboassica bloqueados pela Elgin por boletos em aberto. Pagos e desbloqueados no mesmo dia.', ok: true },
  { d: '08/10', t: 'Sistema de avaliação de Linhares fora do ar por falta de pagamento (o sistema anterior, de fatura alta). Substituído pela avaliação via tablet em 09/11.', ok: true },
  { d: '14–15/10', t: 'Faturas da Echo vencidas em 30/09. A central suspendeu as licenças do XMENU em 15/10, com multa e juros de R$ 37,84. Pagas em seguida.', ok: true },
  { d: '14/10', t: 'Internet 4G de outubro não paga (vencimento caiu num feriado). Ficou em aberto até 12/11.', ok: true },
  { d: '21–22/10', t: 'Imboassica sem internet por atraso no pagamento do provedor.', ok: true },
  { d: '28/10', t: 'Totens de Imboassica parados de novo (boleto Elgin de 05/10). Pago em 30/10 e normalizado em 03/11.', ok: true },
  { d: '03/11 → 11/11', t: '4 faturas da Echo vencidas em 30/10 (Sistema + Infra das duas unidades). Ainda em aberto na última cobrança registrada, em 11/11.', ok: false },
  { d: '11/11', t: 'O pagamento da Starlink (Cabiúnas e Linhares) falhou, com aviso de suspensão da conta. Pago via PIX em seguida.', ok: true },
  { d: '17/11', t: 'Imboassica inteira sem internet: fatura Giga+ de R$ 193,59 em atraso. Paga no mesmo dia.', ok: true },
  { d: '18/11', t: 'Google Workspace suspenso e e-mails da empresa parados. O aviso veio em 30/10 (cartão cadastrado inativo, 4 dias para regularizar). Normalizado no mesmo dia.', ok: true },
  { d: '27/11', t: 'Totem de Cabiúnas bloqueado: licença TEF-HUB Elgin de R$ 120 vencida desde 05/11. Paga em 27/11.', ok: true },
];

export const buys = [
  { u: 'Imboassica / Cabiúnas', i: '2 celulares fixos + suporte para o ponto eletrônico', st: 'Cotação enviada, aguardando o financeiro', v: null },
  { u: 'Cabiúnas', i: 'Computador novo', st: 'Pedido ao financeiro em 14/10', v: null },
  { u: 'Cabiúnas', i: 'Aumento de memória dos PCs (hoje 4 GB)', st: 'Recomendação da Echo', v: null },
  { u: 'Imboassica / Cabiúnas', i: '2 tablets + 2 suportes para avaliação de clientes', st: 'Recomendado em 06/11 (adequação ao contrato)', v: null },
  { u: 'Imboassica', i: 'Maquininha Cielo nova (tecla com defeito)', st: 'Pedido à Cielo', v: null },
  { u: 'Imboassica', i: 'Etiquetas Zebra (12 rolos, sem ribbon)', st: 'Enviado às compras em 28/10', v: 391 },
  { u: 'Imboassica / Cabiúnas', i: 'MealPass, app de controle de consumo proposto pela Echo (10–15 dias)', st: 'Aguardando decisão desde 20/10', v: null },
  { u: 'Linhares', i: 'Suporte presencial de TI (impressoras, computadores, rede)', st: 'Cotação em análise', v: null },
];

export const inventario = [
  { u: 'Imboassica', i: 'Maquininhas de cartão', q: '4' },
  { u: 'Cabiúnas', i: 'Maquininhas de cartão (2 caixas + autoatendimento)', q: '3' },
];

export const calendario = [
  { dia: '10', conta: 'Starlink: Cabiúnas e Linhares (PIX)', v: 378 },
  { dia: '10', conta: 'Internet 4G: Cabiúnas e UTE', v: 270 },
  { dia: '30', conta: 'Echo: Sistema XMENU + Infra (Imboassica e Cabiúnas)', v: 4165 },
  { dia: '05', conta: 'Licença TEF-HUB Elgin: totem de Cabiúnas', v: 120 },
  { dia: '05', conta: 'Licença TEF-HUB Elgin: totens de Imboassica', v: null },
  { dia: 'Mensal', conta: 'Internet Giga+ Imboassica', v: null },
  { dia: 'Mensal', conta: 'Google Workspace (cartão)', v: null },
];

export const fontes = 'Conversas de WhatsApp com Echo Sistemas (Maurício e Vinícius), Zé Neto, Júlio, Uanderson (internet 4G), Natália e Letícia (Imboassica), Beatriz (Cabiúnas), Lenita e Júlio Eloy (Linhares) e Iara (financeiro), além da fatura da Starlink de 10/11.';

// Quem presta serviço para quê
// tipo: Sistema | Infraestrutura | Equipamento | Pagamentos | Internet | Suporte
export const prestadores = [
  { n: 'Echo Sistemas', k: 'echo', p: 'Maurício (comercial/suporte) · Vinícius (técnico)', tipo: 'Sistema + Suporte', u: 'Imboassica, Cabiúnas',
    o: 'Sistema XMENU (caixa/PDV, Portal e app de gestão), suporte do sistema e manutenção de infraestrutura: rede, computadores, impressoras próprias, totens, leitores e balança. Visita mensal obrigatória.',
    nao: 'Não fornece suprimentos de impressora e não conserta catraca (só dá apoio).', custo: 'R$ 4.165,00/mês', pg: 'Boleto, dia 30', st: 'Ativo · 4 faturas em aberto desde 30/10' },
  { n: 'Prisma', k: 'prisma', p: '—', tipo: 'Equipamento', u: 'Cabiúnas, Imboassica',
    o: 'Locação, manutenção e suprimentos das impressoras multifuncionais da ADM (em Cabiúnas, a Epson 6270 que substituiu a HP em 24/09).',
    nao: '', custo: 'não informado', pg: '—', st: 'Ativo' },
  { n: 'Elgin', k: 'elgin', p: 'Portal de Boletos Elgin', tipo: 'Pagamentos', u: 'Imboassica, Cabiúnas',
    o: 'Licença TEF-HUB dos totens de autoatendimento, que liga o totem à maquininha. Licença vencida = totem bloqueado. 2ª via no portal com CNPJ da unidade + número da NF.',
    nao: '', custo: 'R$ 120,00/mês por licença (valor de Cabiúnas)', pg: 'Boleto, dia 05', st: 'Ativo · bloqueou 3 vezes no período' },
  { n: 'Cielo', k: 'cielo', p: 'Representante comercial', tipo: 'Pagamentos', u: 'Imboassica (4), Cabiúnas (3)',
    o: 'Maquininhas de cartão, bobinas e credenciamento de bandeiras de vale-refeição (iFood, Swile, Picpay, Caju, Flash).',
    nao: '', custo: 'taxas por transação (não levantadas)', pg: '—', st: 'Ativo · 1 máquina com defeito em Imboassica' },
  { n: 'Alelo', k: 'alelo', p: 'Credenciamento feito por Débora/Júlio', tipo: 'Pagamentos', u: 'Imboassica (Cabiúnas pendente)',
    o: 'Aceite do vale Alelo nas maquininhas. Credenciado em Imboassica; Cabiúnas precisa de cadastro com o CNPJ próprio.',
    nao: '', custo: 'não informado', pg: '—', st: 'Parcial' },
  { n: 'Giga+', k: 'giga', p: 'Central da Giga+', tipo: 'Internet', u: 'Imboassica',
    o: 'Internet fixa da unidade. O contrato está no CNPJ de Imboassica.',
    nao: '', custo: 'mensalidade não informada (fatura negociada de R$ 193,59)', pg: 'Boleto', st: 'Ativo · cortou 2 vezes por atraso' },
  { n: 'Internet 4G (Uanderson)', k: 'uanderson', p: 'Uanderson', tipo: 'Internet', u: 'Cabiúnas, UTE',
    o: 'Link de internet 4G, sem contrato de fidelidade, desde 10/07/2026.',
    nao: '', custo: 'R$ 135,00/mês por unidade', pg: 'PIX, dia 10', st: 'Ativo · em dia desde 12/11' },
  { n: 'Starlink', k: 'starlink', p: 'Conta Starlink (app)', tipo: 'Internet', u: 'Cabiúnas, Linhares',
    o: 'Internet via satélite (plano Residencial em Cabiúnas, ativado em 01/10).',
    nao: '', custo: 'R$ 378,00/mês', pg: 'PIX/cartão, dia 10', st: 'Ativo' },
  { n: 'Google Workspace', k: 'google', p: 'Painel de administração Google', tipo: 'Sistema', u: 'Todas',
    o: 'E-mails corporativos @bemnutrialimenta.com.br: criar e suspender contas, recuperar senhas.',
    nao: '', custo: 'não informado', pg: 'Cartão de crédito (PIX só depois de vencido)', st: 'Ativo · suspenso em 18/11' },
  { n: 'Tecnibra', k: 'tecnibra', p: 'Suporte técnico da fabricante', tipo: 'Equipamento', u: 'Imboassica',
    o: 'Fabricante das catracas. Orienta remotamente e indica técnico local.',
    nao: '', custo: '—', pg: '—', st: 'Sob demanda' },
  { n: 'Técnico avulso de catracas', k: 'catraca', p: 'Marcos Paulo (Macaé), indicado pela Tecnibra', tipo: 'Suporte', u: 'Imboassica',
    o: 'Manutenção presencial das catracas, cobrada por visita.',
    nao: '', custo: '~R$ 350 por atendimento', pg: 'PIX', st: 'Sob demanda' },
  { n: 'AbleSign', k: 'ablesign', p: 'Plataforma online', tipo: 'Sistema', u: 'Linhares (UTGC)',
    o: 'Player do cardápio digital na TV do refeitório (rodando em um Fire Stick).',
    nao: '', custo: 'não informado', pg: '—', st: 'Ativo' },
  { n: 'Control iD', k: 'controlid', p: 'Fabricante', tipo: 'Equipamento', u: 'Linhares (UTGC) e outras',
    o: 'Relógios de ponto eletrônico.',
    nao: '', custo: '—', pg: '—', st: 'Ativo' },
  { n: 'Sistema de avaliação via tablet', k: 'gustavo', p: 'Gustavo Rocha (MEI)', tipo: 'Sistema', u: 'Linhares, Imboassica, Cabiúnas',
    o: 'Avaliação de satisfação dos clientes no refeitório. Substituiu o sistema anterior de Linhares.',
    nao: '', custo: 'R$ 180,00/mês (R$ 60 por unidade × 3)', pg: '—', st: 'Ativo desde 09/11' },
  { n: 'Sistema anterior de avaliação/totem', k: 'anterior', p: 'Fornecedor anterior', tipo: 'Sistema', u: 'Linhares',
    o: 'Avaliação/totem usado antes em Linhares.', nao: '', custo: 'fatura de ~R$ 21 mil contestada', pg: '—', st: 'Desativado' },
  { n: 'Suporte de TI geral', k: 'gustavo', p: 'Gustavo Rocha (MEI)', tipo: 'Suporte', u: 'Todas',
    o: 'Atendimento às unidades, gestão dos fornecedores acima, Google Workspace, credenciamentos e este relatório.',
    nao: '', custo: 'R$ 3.600,00/mês', pg: 'NFS-e, dia 01', st: 'Encerrado em 30/11/2026' },
];

// "Deu problema, quem eu chamo?"
export const acionar = [
  ['Caixa/PDV, sistema XMENU, rede ou computador em Imboassica ou Cabiúnas', 'Echo Sistemas'],
  ['Impressora locada parada ou sem tinta/toner', 'Prisma'],
  ['Totem não passa cartão ou aparece "terminal não habilitado"', 'Primeiro conferir se a licença Elgin está paga; depois, Echo'],
  ['Maquininha com defeito, falta de bobina, bandeira de vale não passa', 'Cielo (Alelo: credenciamento próprio)'],
  ['Sem internet em Imboassica', 'Giga+ (conferir se a fatura está paga)'],
  ['Sem internet em Cabiúnas ou UTE', 'Internet 4G (Uanderson); em Cabiúnas, também a Starlink'],
  ['Sem internet em Linhares', 'Starlink'],
  ['Catraca parando ou sem rede', 'Tecnibra → técnico avulso'],
  ['E-mail suspenso, conta nova ou senha esquecida', 'Administrador do Google Workspace'],
  ['Visita técnica dentro de base Petrobras', 'Pedir liberação com antecedência; janela 9h–11h ou depois das 14h'],
];

// Acessos que precisam passar para a administração (sem senhas aqui)
export const acessos = [
  ['Google Workspace (administrador)', 'Criar/suspender e-mails, trocar o cartão de cobrança'],
  ['Conta Starlink', 'Pagamento das antenas de Cabiúnas e Linhares'],
  ['Portal e app XMENU', 'Júlio e Zé Neto já têm acesso desde 12/11'],
  ['Portal de Boletos Elgin', 'Acesso com CNPJ da unidade + número da NF'],
  ['Giga+ e Internet 4G', 'Contatos de cobrança e suporte das internets'],
  ['AbleSign e sistema de avaliação', 'Atualização do cardápio e dos painéis de Linhares'],
];

// Contratos e pagamentos por fornecedor (pedido da administração em 30/11)
// "a confirmar" = contrato assinado antes da TI atual; o documento está com o jurídico da Bem Nutri
export const contratos = [
  { f: 'Echo Sistemas', k: 'echo', o: 'Suporte do Sistema XMENU (caixa/PDV e gestão)', u: 'Imboassica, Cabiúnas', tipo: 'Prestação de serviço mensal', vig: 'A confirmar no jurídico (anterior à TI atual)', v: 'R$ 2.640,00/mês (R$ 1.350 + R$ 1.290)', venc: 'Dia 30 · boleto', ult: 'Venc. 30/09 pago ~15/10, com multa de R$ 37,84', ab: 'Venc. 30/10 (junto com a infraestrutura, 4 faturas de R$ 4.165,00 no total). Venc. 30/11 sem informação.' },
  { f: 'Echo Sistemas', k: 'echo', o: 'Manutenção de infraestrutura (rede, PCs, impressoras próprias, totens) com visita mensal', u: 'Imboassica, Cabiúnas', tipo: 'Prestação de serviço mensal', vig: '12 meses: 01/10/2026 a 30/09/2027', v: 'R$ 1.525,00/mês (R$ 875 + R$ 650)', venc: 'Dia 30 · boleto', ult: '—', ab: 'Venc. 30/10 e 30/11 (ver linha acima)' },
  { f: 'Internet 4G (Uanderson)', k: 'uanderson', o: 'Link de internet 4G', u: 'Cabiúnas, UTE', tipo: 'Mensal, sem fidelidade', vig: 'Desde 10/07/2026, sem prazo', v: 'R$ 270,00/mês (R$ 135 por unidade)', venc: 'Dia 10 · PIX', ult: 'Out. e nov. pagos em 12/11 (R$ 540,00)', ab: 'Próximo: 10/12' },
  { f: 'Starlink', k: 'starlink', o: 'Internet via satélite', u: 'Cabiúnas, Linhares', tipo: 'Assinatura mensal, sem fidelidade', vig: 'Cabiúnas desde 01/10/2026; Linhares a confirmar', v: 'R$ 378,00/mês', venc: 'Dia 10 · PIX/cartão', ult: 'Nov. pago ~12/11 (o pagamento tinha falhado em 11/11)', ab: 'Próximo: 10/12' },
  { f: 'Elgin', k: 'elgin', o: 'Licença TEF-HUB do totem de autoatendimento', u: 'Cabiúnas', tipo: 'Licença mensal', vig: 'A confirmar no jurídico', v: 'R$ 120,00/mês', venc: 'Dia 05 · boleto', ult: 'Venc. 05/11 pago em 27/11, depois de o totem ser bloqueado', ab: 'Próximo: 05/12' },
  { f: 'Elgin', k: 'elgin', o: 'Licença TEF-HUB dos totens de autoatendimento', u: 'Imboassica', tipo: 'Licença mensal', vig: 'A confirmar no jurídico', v: 'Não informado (provavelmente R$ 120 por totem)', venc: 'Dia 05 · boleto', ult: 'Venc. 05/10 pago em 30/10', ab: 'Venc. 05/11 sem informação' },
  { f: 'Giga+', k: 'giga', o: 'Internet fixa', u: 'Imboassica', tipo: 'Contrato de internet (CNPJ de Imboassica)', vig: 'A confirmar no jurídico', v: 'Mensalidade não informada', venc: 'Boleto', ult: 'Fatura negociada de R$ 193,59 paga em 17/11', ab: '—' },
  { f: 'Google Workspace', k: 'google', o: 'E-mails corporativos @bemnutrialimenta.com.br', u: 'Todas', tipo: 'Assinatura mensal', vig: 'Sem prazo', v: 'Não informado', venc: 'Cartão de crédito', ult: 'Regularizado em 18/11, depois da suspensão', ab: 'Conferir se o cartão cadastrado está ativo' },
  { f: 'Prisma', k: 'prisma', o: 'Locação, manutenção e suprimentos de impressoras da ADM', u: 'Cabiúnas, Imboassica', tipo: 'Locação', vig: 'A confirmar no jurídico', v: 'Não informado', venc: '—', ult: '—', ab: '—' },
  { f: 'Cielo', k: 'cielo', o: 'Maquininhas, bobinas e credenciamento de bandeiras', u: 'Imboassica, Cabiúnas', tipo: 'Credenciamento (taxa por transação)', vig: 'Indeterminado', v: 'Taxas não levantadas', venc: 'Desconto nas vendas', ult: '—', ab: '—' },
  { f: 'Sistema de avaliação via tablet (Gustavo Rocha, MEI)', k: 'gustavo', o: 'Avaliação de satisfação dos clientes', u: 'Linhares, Imboassica, Cabiúnas', tipo: 'Assinatura mensal', vig: 'Desde 09/11/2026', v: 'R$ 180,00/mês (R$ 60 por unidade)', venc: 'Mensal', ult: 'A confirmar', ab: '—' },
  { f: 'Suporte de TI (Gustavo Rocha, MEI)', k: 'gustavo', o: 'Suporte de TI de todas as unidades e gestão dos fornecedores', u: 'Todas', tipo: 'Prestação de serviço mensal', vig: 'Encerrado em 30/11/2026 (notificação de 24/11)', v: 'R$ 3.600,00/mês', venc: 'Dia 01 · NFS-e', ult: 'Último pagamento em 09/10', ab: 'Out. (NFS-e nº 8, venceu em 01/11): R$ 3.706,77 com encargos em 30/11. Nov.: R$ 3.600,00, vence em 01/12.' },
  { f: 'Técnico avulso de catracas', k: 'catraca', o: 'Conserto das catracas', u: 'Imboassica', tipo: 'Serviço avulso, sem contrato', vig: '—', v: '~R$ 350 por atendimento', venc: 'PIX', ult: 'Pago ~17/11', ab: '—' },
  { f: 'AbleSign', k: 'ablesign', o: 'Player do cardápio digital na TV do refeitório', u: 'Linhares (UTGC)', tipo: 'A confirmar', vig: 'A confirmar', v: 'Não informado', venc: '—', ult: '—', ab: '—' },
  { f: 'Sistema anterior de avaliação/totem', k: 'anterior', o: 'Avaliação/totem de Linhares (desativado)', u: 'Linhares', tipo: 'A confirmar no jurídico', vig: 'A confirmar', v: 'Fatura de ~R$ 21 mil', venc: '—', ult: '—', ab: 'Contestada; a diretoria decidiu não pagar' },
];

// Contatos dos fornecedores (tirados das conversas). tipo: tel | wa | email | url | txt
export const contatos = {
  echo: [
    { l: 'Maurício Aguiar (comercial e suporte)', tipo: 'txt', v: 'WhatsApp com a administração' },
    { l: 'Marcos Vinícius (técnico)', tipo: 'wa', v: '+55 22 99985-6264' },
    { l: 'Cobranças', tipo: 'txt', v: 'Enviadas ao WhatsApp e e-mail do financeiro' },
  ],
  prisma: [{ l: 'Prisma Soluções em Impressão', tipo: 'wa', v: '+55 22 97404-8006' }],
  elgin: [
    { l: 'Portal de Boletos (2ª via)', tipo: 'url', v: 'https://boletos.elgin.com.br/' },
    { l: 'CNPJ Imboassica', tipo: 'txt', v: '17.475.068/0008-04' },
    { l: 'CNPJ Cabiúnas', tipo: 'txt', v: '17.475.068/0009-87' },
  ],
  cielo: [{ l: 'Representante comercial', tipo: 'txt', v: 'Contato não registrado nas conversas' }],
  alelo: [{ l: 'Credenciamento', tipo: 'txt', v: 'Feito pela Débora (administração)' }],
  giga: [
    { l: 'Giga+ (atendimento e cobrança)', tipo: 'wa', v: '+55 22 2041-8560' },
    { l: 'Contrato', tipo: 'txt', v: 'No CNPJ de Imboassica' },
  ],
  uanderson: [
    { l: 'Uanderson', tipo: 'txt', v: 'WhatsApp com a administração' },
    { l: 'Chave PIX (CNPJ)', tipo: 'txt', v: '29.447.228/0001-06' },
  ],
  starlink: [{ l: 'Conta Starlink', tipo: 'url', v: 'https://www.starlink.com/account' }],
  google: [{ l: 'Painel de administração', tipo: 'url', v: 'https://admin.google.com' }],
  tecnibra: [
    { l: 'Laura (Tecnibra)', tipo: 'wa', v: '+55 32 8708-7015' },
    { l: 'Tecnibra Pontual', tipo: 'wa', v: '+55 32 8868-9079' },
  ],
  catraca: [
    { l: 'Marcos Paulo (Macaé)', tipo: 'wa', v: '+55 22 99897-6878' },
    { l: 'PIX (e-mail)', tipo: 'email', v: 'marcospaulo_macae@hotmail.com' },
  ],
  ablesign: [{ l: 'Painel do cardápio digital', tipo: 'url', v: 'https://app.ablesign.tv' }],
  controlid: [{ l: 'Fabricante', tipo: 'url', v: 'https://www.controlid.com.br' }],
  gustavo: [
    { l: 'Gustavo Rocha', tipo: 'email', v: 'gustarocha2019@gmail.com' },
    { l: 'WhatsApp', tipo: 'wa', v: '+55 77 99856-6563' },
  ],
  anterior: [{ l: 'Fornecedor anterior', tipo: 'txt', v: 'Contato com a diretoria' }],
};
