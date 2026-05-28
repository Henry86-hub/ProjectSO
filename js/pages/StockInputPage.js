window.DinoApp = window.DinoApp || {};

DinoApp.StockInputPage = function({ items, systemStock, onUpdateStock }) {
  if (items.length === 0) {
    return (
      <div>
        <div className="page-title">📥 STOCK INPUT</div>
        <div className="empty-state">
          <span className="empty-icon">📦</span>
          NO ITEMS IN CATALOG YET<br />
          <span style={{ fontSize: '7px' }}>Go to MASTER ITEMS to add items first.</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-title">📥 STOCK INPUT</div>
      <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', letterSpacing: '1px', marginBottom: '8px', opacity: 0.7 }}>
        ▸ ENTER SYSTEM STOCK QUANTITIES BELOW
      </div>
      <div className="retro-table-wrap">
        <table className="retro-table">
          <thead>
            <tr>
              <th>#</th>
              <th>SKU</th>
              <th>ITEM NAME</th>
              <th>UNIT</th>
              <th>SYSTEM STOCK</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={item.id}>
                <td style={{ textAlign: 'center', opacity: 0.5, fontFamily: 'var(--font-pixel)', fontSize: '8px' }}>
                  {String(idx + 1).padStart(2, '0')}
                </td>
                <td><code>{item.sku}</code></td>
                <td>{item.name}</td>
                <td style={{ textAlign: 'center' }}>{item.unit}</td>
                <td style={{ textAlign: 'center' }}>
                  <input
                    type="number"
                    min="0"
                    className="cell-input"
                    value={systemStock[item.sku] ?? ''}
                    onChange={e => onUpdateStock(item.sku, e.target.value)}
                    placeholder="0"
                    style={{ width: '80px' }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', marginTop: '8px', opacity: 0.6 }}>
        TOTAL SYSTEM STOCK: {Object.values(systemStock).reduce((a, b) => a + (b || 0), 0)} UNITS
      </div>
    </div>
  );
};