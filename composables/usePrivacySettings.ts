// Cookie consent is collected by the Google AdSense privacy message (Privacy & messaging).
// This reopens that message so a visitor can change or withdraw consent. The message is only
// loaded for visitors it applies to (EEA, UK, Switzerland); elsewhere the call does nothing.
export const openPrivacySettings = () => {
  if (!import.meta.client) return;
  const w = window as any;
  w.googlefc = w.googlefc || {};
  w.googlefc.callbackQueue = w.googlefc.callbackQueue || [];
  w.googlefc.callbackQueue.push(() => w.googlefc.showRevocationMessage?.());
};
