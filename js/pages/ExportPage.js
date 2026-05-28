window.DinoApp = window.DinoApp || {};

DinoApp.ExportPage = function({ items, systemStock, actualStock }) {
  const { triggerCSVDownload } = DinoApp.Utils;

  const handleExportMaster = () => {
    const headers = ['SKU', 'ITEM NAME', 'UNIT'];
    const rows = items.map(it => [it.sku, it.name, it.unit]);
    const timestamp = new Date().toISOString().slice(0, 10);
    triggerCSVDownload(`dino-master-items-${timestamp}.csv`, headers, rows);
  };

  const handleExportOpname = () => {
    const headers = ['SKU', 'ITEM NAME', 'SYSTEM STOCK', 'ACTUAL STOCK', 'DIFFERENCE', 'STATUS'];
    const rows = items.map(it => {
      const sys = systemStock[it.sku] ?? 0;
      const act = actualStock[it.sku];
      const actVal = act !== undefined && act !== '' ? act : '';
      const diff = (act !== undefined && act !== '') ? (act - sys) : '';
      let status = '';
      if (act !== undefined && act !== '') {
        if (act - sys === 0) status = 'OK';
        else if (act - sys < 0) status = 'MISSING';
        else status = 'EXTRA';
      }
      return [it.sku, it.name, sys, actVal, diff, status];
    });
    const timestamp = new Date().toISOString().slice(0, 10);
    triggerCSVDownload(`dino-stock-opname-${timestamp}.csv`, headers, rows);
  };

  const checkedCount = items.filter(it => actualStock[it.sku] !== undefined && actualStock[it.sku] !== '').length;

  return (
    <div>
      <div className="page-title">💾 SAVE DATA</div>
      <div style={{ textAlign: 'center', marginBottom: '20px', fontFamily: 'var(--font-pixel)', fontSize: '8px', letterSpacing: '1px', opacity: 0.7 }}>
        EXPORT YOUR DATA AS CSV FILES
      </div>
      <div style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ border: 'var(--border)', padding: '20px', boxShadow: 'var(--shadow)', textAlign: 'center', background: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', letterSpacing: '1px', marginBottom: '8px' }}>
            📦 MASTER ITEMS CSV
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.6, marginBottom: '12px' }}>
            {items.length} items in catalog
          </div>
          <button className="btn btn-block btn-primary" onClick={handleExportMaster} disabled={items.length === 0}>
            💾 EXPORT MASTER CSV
          </button>
        </div>
        <div style={{ border: 'var(--border)', padding: '20px', boxShadow: 'var(--shadow)', textAlign: 'center', background: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', letterSpacing: '1px', marginBottom: '8px' }}>
            🎯 STOCK OPNAME CSV
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.6, marginBottom: '12px' }}>
            {checkedCount}/{items.length} items checked
          </div>
          <button className="btn btn-block btn-primary" onClick={handleExportOpname} disabled={items.length === 0}>
            💾 EXPORT STOCK OPNAME CSV
          </button>
        </div>
        <div style={{ border: 'var(--border)', padding: '16px', background: '#fdfcf7', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '8px', letterSpacing: '1px', marginBottom: '8px' }}>
            📊 DATA SUMMARY
          </div>
          <div>Master Items: {items.length}</div>
          <div>System Stock Entries: {Object.keys(systemStock).filter(k => systemStock[k] !== undefined && systemStock[k] !== '').length}</div>
          <div>Actual Stock Entries: {checkedCount}</div>
          <div>Storage: Local Browser Storage</div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '16px', fontFamily: 'var(--font-pixel)', fontSize: '7px', opacity: 0.5, letterSpacing: '1px' }}>
        DATA PERSISTS IN YOUR BROWSER • NO SERVER REQUIRED
      </div>
    </div>
  );
};