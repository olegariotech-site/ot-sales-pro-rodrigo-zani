export const steps = [
  {key:'segment',short:'Segmento',question:'Em qual segmento está a sua operação?',options:['Logística e distribuição','Comércio e entregas','Construção e serviços','Transporte de passageiros','Outro segmento']},
  {key:'need',short:'Necessidade',question:'O que o veículo precisa fazer?',options:['Transportar cargas','Fazer entregas urbanas','Transportar passageiros','Receber uma implementação especial','Renovar a frota','Avaliar mobilidade elétrica']},
  {key:'quantity',short:'Quantidade',question:'Quantos veículos você está planejando?',options:['1 veículo','2 a 5 veículos','6 a 10 veículos','Mais de 10 veículos','Ainda estou dimensionando']},
  {key:'timing',short:'Momento',question:'Quando você pretende dar o próximo passo?',options:['Agora','Em até 3 meses','De 3 a 6 meses','Estou pesquisando']},
];
// Extension contract only. These fields do not produce questions or technical recommendations in V0.2.
export const futureOperationalFields = ['load','volume','passengers','dailyMileage','operationalNeed'];
