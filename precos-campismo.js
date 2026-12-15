/* =====================================================================
   PREÇÁRIO DE CAMPISMO — usado pela calculadora (calculadora.html)
   Fonte: Receção / Direção, 15 de dezembro de 2026 (preços das parcelas).
   Preços por noite, em euros. Para mudar um preço, muda só o número.
   Épocas: baixa 01/10–30/06 · média 01/07–31/07 e 01/09–30/09 · alta 01/08–31/08
   ===================================================================== */
window.PRECOS_CAMPISMO = {
  atualizado: "15 de dezembro de 2026",
  //                         baixa  média  alta
  adulto:                   [6.00,  7.50,  8.20],
  crianca7a14:              [3.80,  4.60,  5.20],   // crianças dos 6 aos 11 anos (até aos 5 anos: grátis; a partir dos 12: adulto)
  carro:                    [5.20,  6.50,  7.80],
  mota:                     [4.80,  5.20,  5.60],
  atrelado:                 [6.00,  7.00,  8.00],
  cao:                      [3.50,  4.00,  4.50],
  eletricidade:             [6.00,  6.00,  6.00],
  taxaResiduos: 0.30,       // por pessoa (a partir dos 6 anos) e por noite
  acsi: 21.00,              // cartão ACSI / ADAC CampCard / Camping Key Europe, por noite
  // períodos do cartão ACSI (mês-dia, inclusive)
  acsiPeriodos: [["01-01","06-15"],["09-15","12-31"]],
  // parcelas (preço da parcela por noite; pessoas, veículos, cães e eletricidade pagam-se à parte)
  alojamentos: [
    {id:"parcela-p",  nome:"Parcela pequena (15–20 m²)",   precos:[10.00, 12.50, 14.00]},
    {id:"parcela-m",  nome:"Parcela média (30–40 m²)",     precos:[12.50, 15.00, 22.00]},
    {id:"parcela-g",  nome:"Parcela grande (50–65 m²)",    precos:[16.00, 20.00, 24.00]},
    {id:"parcela-xl", nome:"Parcela XL (mais de 65 m²)",   precos:[18.00, 25.00, 30.00]}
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
