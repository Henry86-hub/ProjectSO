window.DinoApp = window.DinoApp || {};

DinoApp.StatusBadge = function({ status }) {
  const map = {
    'OK': { cls: 'badge-ok', label: '✔ OK' },
    'MISSING': { cls: 'badge-missing', label: '✘ MISSING' },
    'EXTRA': { cls: 'badge-extra', label: '＋ EXTRA' },
  };
  const info = map[status] || { cls: 'badge-unchecked', label: '⏳ PENDING' };
  return <span className={`badge ${info.cls}`}>{info.label}</span>;
};