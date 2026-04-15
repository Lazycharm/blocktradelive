const SETTINGS_KEY = "blocktradelive_admin_settings";

const defaults = {
  siteName: "Blocktradelive",
  supportEmail: "support@blocktradelive.io",
  maintenanceMode: false,
  announcementEnabled: false,
  announcementText: "",
  defaultCurrency: "AED",
  providerApiKey: "",
};

export function loadSettings() {
  if (typeof window === "undefined") return { ...defaults };
  try {
    const stored = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) || "{}");
    return { ...defaults, ...stored };
  } catch {
    return { ...defaults };
  }
}

export function saveSettings(settings) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
