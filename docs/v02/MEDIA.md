# Inventário fotográfico — V0.2

São **28 slots independentes**: hero, retrato, aplicação profissional, 21 vistas do catálogo e quatro transformações. Todos usam placeholders identificados e nenhum possui fotografia configurada. Os tamanhos abaixo são recomendações de exportação, não imagens já recebidas.

| Slot | Uso | Proporção | Desktop recomendado | Mobile recomendado | Enquadramento |
|---|---|---|---|---|---|
| `hero` | Hero automotivo | 8:5 | 1920 × 1200 px | 960 × 600 px | cover / center |
| `portrait` | Retrato profissional | 3:4 | 900 × 1200 px | 600 × 800 px | cover / top |
| `application` | Aplicação profissional | 8:5 | 1440 × 900 px | 960 × 600 px | cover / center |
| `master-pro.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `master-pro.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-pro.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-furgao.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `master-furgao.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-furgao.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-vitre.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `master-vitre.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-vitre.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-minibus.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `master-minibus.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-minibus.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-chassi.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `master-chassi.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `master-chassi.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `kangoo.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `kangoo.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `kangoo.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `kangoo-e-tech.exterior` | Exterior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | contain / center |
| `kangoo-e-tech.gallery` | Galeria do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `kangoo-e-tech.interior` | Interior do veículo | 8:5 | 1800 × 1125 px | 960 × 600 px | cover / center |
| `conversion.refrigerado` | Transformação em análise | 3:2 | 1440 × 960 px | 900 × 600 px | cover / center |
| `conversion.oficina` | Transformação em análise | 3:2 | 1440 × 960 px | 900 × 600 px | cover / center |
| `conversion.comercio` | Transformação em análise | 3:2 | 1440 × 960 px | 900 × 600 px | cover / center |
| `conversion.especiais` | Transformação em análise | 3:2 | 1440 × 960 px | 900 × 600 px | cover / center |

## Inserção sem alteração estrutural

Em assets/js/data/media.js, preencher apenas o asset do slot aprovado, com approved, alt, width, height, desktop e mobile. Cada variante declara src e width. Usar caminhos locais ./assets/images/ e formatos WebP/AVIF ou raster compatível; o renderizador rejeita URLs externas, caminhos com travessia e assets não aprovados. O build verifica existência das variantes aprovadas.

O picture usa source mobile e srcset; a imagem tem dimensões intrínsecas, decoding async e carregamento lazy fora do hero. Hero/retrato preparados com prioridade de carregamento. CSS reserva o quadro antes da imagem. Dimensões CSS do quadro permanecem estáveis ao trocar placeholder por imagem; isso reduz risco de CLS, mas a métrica deverá ser medida novamente.

Exportar, por exemplo, variantes desktop de 900 e 1800 px e mobile de 480 e 960 px, respeitando o limite recomendado do slot. Para o retrato, manter rosto, mãos relevantes e área segura para o recorte 3:4; a posição top usa foco em 50%/20%. Exteriores usam contain para preservar o veículo; galeria e interior usam cover, exigindo revisão de enquadramento.

No mobile, a aplicação geral ocupa quadro panorâmico 8:3 para reduzir altura, com cover; fotografias desse slot precisam de área segura central. Transformações preservam 3:2 em miniaturas. O hero mantém composição de duas mídias com retrato sobreposto, sem ocultar título ou CTA.

Não colocar originais ou fotografias ainda não autorizadas no repositório público. Seleção, licenças, autorização de divulgação, correções visuais, alt e cortes individuais serão homologados pela direção OT. Nenhuma imagem europeia está sendo usada como especificação brasileira.
