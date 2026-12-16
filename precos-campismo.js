/* =====================================================================
   PREÇÁRIO DE CAMPISMO — usado pela calculadora (calculadora.html)
   Fonte: Reservas (Sanda), 15 de dezembro de 2026 — preçário 2027
   (parcelas e campismo livre). Preços por noite, em euros.
   Para mudar um preço, muda só o número.
   Épocas: baixa 01/10–30/06 · média 01/07–31/07 e 01/09–30/09 · alta 01/08–31/08
   ===================================================================== */
window.PRECOS_CAMPISMO = {
  atualizado: "15 de dezembro de 2026",
  //                         baixa  média  alta
  adulto:                   [6.30,  7.90,  8.60],
  crianca7a14:              [4.00,  4.80,  5.50],   // crianças dos 6 aos 11 anos (até aos 5 anos: grátis; a partir dos 12: adulto)
  carro:                    [5.50,  6.80,  8.20],   // nas parcelas, o 1.º carro está incluído (paga-se o carro extra)
  mota:                     [5.00,  5.50,  5.90],
  atrelado:                 [6.30,  7.40,  8.40],
  cao:                      [3.70,  4.20,  4.70],
  eletricidade:             [6.30,  6.30,  6.30],
  taxaResiduos: 0.30,       // por pessoa (a partir dos 6 anos) e por noite
  acsi: 23.00,              // cartão ACSI / ADAC CampCard / Camping Key Europe, por noite
  // períodos do cartão ACSI (mês-dia, inclusive)
  acsiPeriodos: [["01-01","06-15"],["09-15","12-31"]],
  // tipo "parcela": parcelas reservadas online (o 1.º carro está incluído)
  // tipo "livre": campismo livre, sem reserva (preço da tenda ou do veículo)
  alojamentos: [
    {id:"parcela-p",  tipo:"parcela", nome:"Parcela pequena (15–20 m²)",   precos:[10.00, 12.50, 14.00]},
    {id:"parcela-m",  tipo:"parcela", nome:"Parcela média (30–40 m²)",     precos:[12.50, 15.00, 22.00]},
    {id:"parcela-g",  tipo:"parcela", nome:"Parcela grande (50–65 m²)",    precos:[16.00, 20.00, 24.00]},
    {id:"parcela-xl", tipo:"parcela", nome:"Parcela XL (mais de 65 m²)",   precos:[18.00, 25.00, 30.00]},
    {id:"livre-p",    tipo:"livre",   nome:"Autocaravana, caravana ou van até 5 m, ou tenda até 5 m²",              precos:[7.40, 8.60, 10.00]},
    {id:"livre-m",    tipo:"livre",   nome:"Autocaravana, caravana ou autocarro de 5 a 7 m, ou tenda com mais de 5 m²", precos:[8.70, 10.70, 12.80]},
    {id:"livre-g",    tipo:"livre",   nome:"Autocaravana ou caravana com mais de 7 m, camião, autocarro ou tiny house", precos:[10.10, 12.80, 15.60]},
    {id:"tejadilho",  tipo:"livre",   nome:"Tenda de tejadilho (no carro)",                                         precos:[7.10, 8.40, 9.70]},
    {id:"nenhum",     tipo:"livre",   nome:"Sem alojamento (só pessoas ou visita)",                                 precos:[0, 0, 0]}
  ],
  // descontos
  estadaLonga: [
    // estadas com mais de 3 noites: desconto nas noites deste período
    {de:"11-01", ate:"04-15", pct:22, semEletricidade:true},
    {de:"04-16", ate:"05-31", pct:10, semEletricidade:true}
  ],
  // os descontos nunca incidem na eletricidade
  familiaPct: 10,           // famílias com 3 crianças até aos 11 anos (não com cartão ACSI)
  ciclistaPct: 10,          // ciclistas com tenda (não acumulável)
  cartao10Pct: 10           // cartões Siesta Camper e Mundo Campista: 10%, exceto eletricidade (não acumulável)
};
