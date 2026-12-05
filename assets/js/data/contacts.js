// Number accuracy and permission to disclose/activate are independent decisions.
// Pending numbers must not be placed in public assets, even behind a disabled CTA.
export const channels = {
  automotive: { whatsapp: null, numberConfirmed: true, confirmedAt: '2026-12-04', disclosureApproved: false, activationApproved: false },
  ot: { whatsapp: null, disclosureApproved: false, activationApproved: false },
};
export const ot = {
  name: 'OLEGARIO TECH', approved: false,
  message: 'Olá, Alexandre! Conheci o perfil do Rodrigo Zani e quero meu OT SALES PRO. Podemos conversar?',
};
export function authorizedChannel(key, professionalConfirmed = false) {
  const channel = channels[key];
  return Boolean(channel && channel.disclosureApproved && channel.activationApproved &&
    (key !== 'automotive' || (channel.numberConfirmed && professionalConfirmed)) &&
    /^\d{10,15}$/.test(channel.whatsapp || ''));
}
