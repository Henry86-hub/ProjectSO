// Global namespace
window.DinoApp = window.DinoApp || {};
DinoApp.Utils = DinoApp.Utils || {};

DinoApp.Utils.LS_KEYS = {
  masterItems: 'dino_master_items',
  systemStock: 'dino_system_stock',
  actualStock: 'dino_actual_stock',
};

DinoApp.Utils.loadFromLS = function(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

DinoApp.Utils.saveToLS = function(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch { /* ignore */ }
};