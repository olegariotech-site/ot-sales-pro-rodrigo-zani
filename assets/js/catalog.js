// Editorial catalog only: official family nomenclature checked 2026-12-04.
// Presence in Renault's catalog is not dealership stock or a commercial offer.
export const catalog = [
 {id:'master-pro',name:'Master Pro',family:'MASTER',category:'Carga',text:'Sua necessidade de transporte como ponto de partida para conhecer a linha Pro.',source:'https://www.renault.com.br/veiculos-utilitarios.html'},
 {id:'master-furgao',name:'Master Furgão',family:'MASTER',category:'Carga',text:'Uma conversa sobre carga, percursos e a configuração adequada à sua operação.',source:'https://www.renault.com.br/veiculos-utilitarios/master-furgao/versoes-e-precos.html'},
 {id:'master-vitre',name:'Master Vitré',family:'MASTER',category:'Carga',text:'Uma base para conversar sobre projetos e necessidades de transformação.',source:'https://www.renault.com.br/veiculos-utilitarios/master-vitre/versoes-e-precos.html'},
 {id:'master-minibus',name:'Master Minibus',family:'MASTER',category:'Passageiros',text:'Transporte de passageiros: vamos entender a rotina e avaliar as configurações.',note:'“Executiva” é referência histórica. Versão ou transformação ainda não confirmada; não apresentada como oferta atual.',source:'https://www.renault.com.br/veiculos-utilitarios/master-minibus/versoes-e-precos.html'},
 {id:'master-chassi',name:'Master Chassi Cabine',family:'MASTER',category:'Carga',text:'Ponto de partida para analisar carroceria, implementação e uso profissional.',source:'https://www.renault.com.br/veiculos-utilitarios.html'},
 {id:'kangoo',name:'Kangoo',family:'KANGOO',category:'Carga',text:'Entregas e rotina urbana para explorar em uma conversa consultiva.',source:'https://www.renault.com.br/veiculos-utilitarios.html'},
 {id:'kangoo-e-tech',name:'Kangoo E-Tech',family:'KANGOO',category:'Elétrico',text:'Mobilidade elétrica começa pela análise de rotas, operação e possibilidade de recarga.',source:'https://www.renault.com.br/electric-vehicles/kangoo-e-tech.html'},
];

// Technical fields remain empty until a Brazilian official source and content approval are available.
for (const model of catalog) {
  model.media = {exterior:`${model.id}.exterior`,gallery:`${model.id}.gallery`,interior:`${model.id}.interior`};
  model.technical = {dimensions:null,capacity:null,sheet:null,approved:false};
}
