import {steps,profile} from './config.js';
import {contextDescription} from './data/missions.js';
import {catalog} from './catalog.js';
export function fleetSummary(answers, context = {}) {
 const entries=steps.map(step=>[step.short, step.options.includes(answers[step.key]) ? answers[step.key] : null]);
 if(entries.some(([,value])=>!value)) return null;
 const model = catalog.find(item => item.id === context.modelId);
 const intro = [contextDescription(context),model ? `Modelo de interesse: ${model.name}` : ''].filter(Boolean).join('\n');
 return `Olá, ${profile.name.split(' ')[0]}! Quero conversar sobre utilitários e frotas.\n\n${intro ? intro + '\n\n' : ''}${entries.map(([label,value])=>`${label}: ${value}`).join('\n')}\n\nPodemos avaliar as opções para a minha operação?`;
}
export function validChoice(step,value){return steps[step]?.options.includes(value) ?? false;}
