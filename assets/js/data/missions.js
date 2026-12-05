export const missions = [
  {id:'logistica',name:'Logística e distribuição',text:'Carga, rotas e frequência da operação.',segment:'Logística e distribuição',need:'Transportar cargas'},
  {id:'entregas',name:'Entregas urbanas',text:'Percursos e rotina de entregas.',segment:'Comércio e entregas',need:'Fazer entregas urbanas'},
  {id:'passageiros',name:'Transporte de passageiros',text:'A rotina de quem transporta pessoas.',segment:'Transporte de passageiros',need:'Transportar passageiros'},
  {id:'construcao',name:'Construção e serviços',text:'Materiais, ferramentas e equipe.',segment:'Construção e serviços',need:'Transportar cargas'},
  {id:'refrigerado',name:'Transporte refrigerado',short:'Refrigerado',text:'Uma necessidade para análise de implementação.',segment:'Logística e distribuição',need:'Receber uma implementação especial',conversion:true},
  {id:'oficina',name:'Oficina móvel',text:'Estrutura de trabalho que acompanha a operação.',segment:'Construção e serviços',need:'Receber uma implementação especial',conversion:true},
  {id:'comercio',name:'Comércio móvel',text:'Seu ponto de atendimento em movimento.',segment:'Comércio e entregas',need:'Receber uma implementação especial',conversion:true},
  {id:'especiais',name:'Aplicações especiais',text:'Necessidades específicas para conversar.',segment:'Outro segmento',need:'Receber uma implementação especial',conversion:true},
  {id:'renovacao',name:'Renovação de frotas',text:'Planejamento da próxima etapa.',segment:null,need:'Renovar a frota'},
  {id:'eletrica',name:'Mobilidade elétrica',text:'Operação, rotas e possibilidades de recarga.',segment:null,need:'Avaliar mobilidade elétrica'},
];
export const missionById = id => missions.find(mission => mission.id === id);
export function contextDescription(context = {}) {
  const mission = missionById(context.missionId);
  return mission ? `${context.source === 'conversion' ? 'Aplicação em análise' : 'Atividade de origem'}: ${mission.name}` : '';
}
