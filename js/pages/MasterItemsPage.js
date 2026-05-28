window.DinoApp = window.DinoApp || {};

DinoApp.MasterItemsPage = function({ items, onAdd, onEdit, onDelete }) {
  return (
    <div>
      <div className="page-title">📦 MASTER ITEMS</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
        <button className="btn btn-primary" onClick={onAdd}>➕ ADD ITEM</button>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          NO ITEMS IN CATALOG<br />
          <button className="btn btn-primary" style={{ marginTop: '12px' }} onClick={onAdd}>➕ ADD YOUR FIRST ITEM</button>
        </div>
      ) : (
        <div className="retro-table-wrap">
          <table className="retro-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>ITEM NAME</th>
                <th>UNIT</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td><code>{item.sku}</code></td>
                  <td>{item.name}</td>
                  <td style={{ textAlign: 'center' }}>{item.unit}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button className="btn btn-sm" onClick={() => onEdit(item)} style={{ marginRight: '4px' }}>✏️ EDIT</button>
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>🗑 DEL</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '7px', marginTop: '8px', opacity: 0.6 }}>
        TOTAL: {items.length} ITEM{items.length !== 1 ? 'S' : ''}
      </div>
    </div>
  );
};