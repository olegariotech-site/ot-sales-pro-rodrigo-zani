// Business information supplied by the project owner; final professional confirmation pending.
export const profile = {
 name: 'Rodrigo Zani', initials: 'RZ', role: 'Consultor Comercial Renault',
 company: 'Grupo Sinal', unit: 'Renault Alphaville — SP', specialty: 'Utilitários & frotas',
 confirmed: false,
 experience: [['25+', 'anos no setor automotivo'], ['8', 'anos de experiência Renault'], ['4', 'anos de experiência em gestão']],
 contact: { whatsapp: '5519992977109', approved: false },
 portrait: null,
};
export const theme = {carbon:'#101114', graphite:'#27292D', white:'#F5F5F5', accent:'#FFCC00', titanium:'#A7ADB5'};
export const publication = {
 demo: true, publicUrl: null, expectedBase: '/ot-sales-pro-rodrigo-zani/',
 robots: 'noindex, nofollow', version: '0.1.0',
};
export const ot = {
 name:'OLEGARIO TECH', whatsapp:'5511912459144', approved:false,
 message:'Olá, Alexandre! Conheci o perfil do Rodrigo Zani e quero meu OT SALES PRO. Podemos conversar?',
};
export const steps = [
 {key:'segment', short:'Segmento', question:'Em qual segmento está a sua operação?', options:['Logística e distribuição','Comércio e entregas','Construção e serviços','Transporte de passageiros','Outro segmento']},
 {key:'need', short:'Necessidade', question:'O que o veículo precisa fazer?', options:['Transportar cargas','Fazer entregas urbanas','Transportar passageiros','Receber uma implementação especial','Renovar a frota','Avaliar mobilidade elétrica']},
 {key:'quantity', short:'Quantidade', question:'Quantos veículos você está planejando?', options:['1 veículo','2 a 5 veículos','6 a 10 veículos','Mais de 10 veículos','Ainda estou dimensionando']},
 {key:'timing', short:'Momento', question:'Quando você pretende dar o próximo passo?', options:['Agora','Em até 3 meses','De 3 a 6 meses','Estou pesquisando']},
];
export const solutions = [
 ['Logística e distribuição','Carga, rotas e frequência como ponto de partida.','Logística e distribuição','Transportar cargas'],
 ['Entregas urbanas','Uma conversa sobre percursos e rotina de entregas.','Comércio e entregas','Fazer entregas urbanas'],
 ['Transporte de passageiros','A operação e os passageiros no centro da escolha.','Transporte de passageiros','Transportar passageiros'],
 ['Construção e serviços','Ferramentas, materiais e deslocamentos da equipe.','Construção e serviços','Transportar cargas'],
 ['Renovação de frotas','Planejamento da próxima etapa da sua operação.',null,'Renovar a frota'],
 ['Implementações especiais','Necessidades específicas para avaliar em conjunto.',null,'Receber uma implementação especial'],
 ['Mobilidade elétrica','Rotas e recarga para uma análise contextualizada.',null,'Avaliar mobilidade elétrica'],
];
