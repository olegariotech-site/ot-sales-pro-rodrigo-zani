import {steps,profile} from './config.js';
export function fleetSummary(answers) {
 const entries=steps.map(step=>[step.short, step.options.includes(answers[step.key]) ? answers[step.key] : null]);
 if(entries.some(([,value])=>!value)) return null;
 return `Olá, ${profile.name.split(' ')[0]}! Quero conversar sobre utilitários e frotas.\n\n${entries.map(([label,value])=>`${label}: ${value}`).join('\n')}\n\nPodemos avaliar as opções para a minha operação?`;
}
export function validChoice(step,value){return steps[step]?.options.includes(value) ?? false;}
