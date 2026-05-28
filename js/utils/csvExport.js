window.DinoApp = window.DinoApp || {};
DinoApp.Utils = DinoApp.Utils || {};

DinoApp.Utils.triggerCSVDownload = function(filename, headers, rows) {
  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => {
      const val = String(cell ?? '');
      return val.includes(',') || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val;
    }).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};