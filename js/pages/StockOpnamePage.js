window.DinoApp = window.DinoApp || {};

DinoApp.StockOpnamePage = function({ items, systemStock, actualStock, onUpdateActual }) {
  const checkedCount = items.filter(item => actualStock[item.sku] !== undefined && actualStock[item.sku] !== '').length;
  const totalItems = items.length;
  const allChecked = totalItems > 0 && checkedCount >= totalItems;

  const getDiff = (item) => {
    const sys = systemStock[item.sku] ?? 0;
    const act = actualStock[item.sku];
    if (act === undefined || act === '') return null;
    return act - sys;
  };

  const getStatus = (item) => {
    const diff = getDiff(item);
    if (diff === null) return null;
    if (diff === 0) return 'OK';
    if (diff < 0) return 'MISSING';
    return 'EXTRA';
  };

  if (items.length === 0) {
    return (
      <div>
        <div className="page-title">🎯 MISSION: STOCK CHECK</div>
        <div className="empty-state">
          <span className="empty-icon">🎯</span>
          NO ITEMS TO CHECK<br />
          <span style={{ fontSize: '7px' }}>Add items in MASTER ITEMS first.</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-title">🎯 MISSION: STOCK CHECK</div>
      <div className={`mission-banner ${allChecked ? 'complete' : ''}`}>
        {allChecked ? '🏆 MISSION COMPLETE! ALL ITEMS CHECKED 🏆' : '⚡ MISSION ACTIVE — ENTER ACTUAL STOCK COUNTS ⚡'}
      </div>
      <DinoApp.ProgressBar checked={checkedCount} total={totalItems} />
      <div className="retro-table-wrap">
        <table className="retro-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>NAME</th>
              <th>SYS STOCK</th>
              <th>ACTUAL STOCK</th>
              <th>DIFF</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const diff = getDiff(item);
              const status = getStatus(item);
              const sysVal = systemStock[item.sku] ?? 0;
              return (
                <tr key={item.id}>
                  <td><code>{item.sku}</code></td>
                  <td>{item.name}</td>
                  <td style={{ textAlign: 'center', fontFamily: 'var(--font-pixel)', fontSize: '10px' }}>{sysVal}</td>
                  <td style={{ textAlign: 'center' }}>
                    <input
                      type="number"
                      min="0"
                      className="cell-input"
                      value={actualStock[item.sku] ?? ''}
                      onChange={e => onUpdateActual(item.sku, e.target.value)}
                      placeholder="?"
                      style={{ width: '80px' }}
                    />
                  </td>
                  <td style={{
                    textAlign: 'center',
                    fontFamily: 'var(--font-pixel)',
                    fontSize: '9px',
                    color: diff === null ? '#999' : diff === 0 ? 'var(--green)' : diff < 0 ? 'var(--red)' : 'var(--blue)',
                    fontWeight: 'bold'
                  }}>
                    {diff === null ? '---' : diff === 0 ? '0' : diff > 0 ? `+${diff}` : String(diff)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <DinoApp.StatusBadge status={status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '12px', fontFamily: 'var(--font-pixel)', fontSize: '8px', letterSpacing: '1px' }}>
        <span>✔ OK: {items.filter(i => getStatus(i) === 'OK').length}</span>
        <span style={{ color: 'var(--red)' }}>✘ MISSING: {items.filter(i => getStatus(i) === 'MISSING').length}</span>
        <span style={{ color: 'var(--blue)' }}>＋ EXTRA: {items.filter(i => getStatus(i) === 'EXTRA').length}</span>
        <span style={{ opacity: 0.5 }}>⏳ PENDING: {items.filter(i => getStatus(i) === null).length}</span>
      </div>
    </div>
  );
};