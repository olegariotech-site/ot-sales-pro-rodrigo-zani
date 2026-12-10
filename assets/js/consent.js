export const sessionMarkers = {
  intro: 'ot-rz:intro:v1',
  experience: 'ot-rz:experience:v1',
};

export const consentPolicy = {
  version: 1,
  storageKey: 'ot-rz:privacy-preferences',
  categories: {analytics: false, marketing: false},
};

export function effectiveChoices(record, policy = consentPolicy) {
  return Object.fromEntries(Object.entries(policy.categories).map(([category, enabled]) => [
    category, enabled === true && record?.version === policy.version && record.choices?.[category] === true,
  ]));
}

export function readPreferences() {
  try {
    return JSON.parse(localStorage.getItem(consentPolicy.storageKey));
  } catch {
    return null;
  }
}

// This flag records acknowledgement only; it never enables optional categories.
export const noticePolicy = {storageKey: 'ot-rz:privacy-notice:v1'};
