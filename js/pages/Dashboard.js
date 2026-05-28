window.DinoApp = window.DinoApp || {};

DinoApp.Dashboard = function({ onNavigate, itemCount }) {
  const cards = [
    { key: 'master', icon: '📦', label: 'MASTER ITEMS', desc: 'Manage item catalog', cls: '' },
    { key: 'stock-input', icon: '📥', label: 'STOCK INPUT', desc: 'Record system stock', cls: '' },
    { key: 'stock-opname', icon: '🎯', label: 'STOCK OPNAME', desc: 'MISSION MODE — Check inventory', cls: 'mission' },
    { key: 'export', icon: '💾', label: 'EXPORT DATA', desc: 'Save game file (CSV)', cls: '' },
  ];

  return (
    <div>
      <div className="page-title">DINO INVENTORY</div>
      <div style={{ textAlign: 'center', marginBottom: '16px', fontFamily: 'var(--font-pixel)', fontSize: '8px', letterSpacing: '1px' }}>
        SELECT A MISSION TO BEGIN <span className="cactus-decor">🌵</span>
      </div>
      <div className="dashboard-grid">
        {cards.map(card => (
          <div
            key={card.key}
            className={`dash-card ${card.cls}`}
            onClick={() => onNavigate(card.key)}
          >
            <span className="card-icon">{card.icon}</span>
            <span className="card-label">{card.label}</span>
            <span style={{ fontSize: '7px', opacity: 0.6, fontFamily: 'var(--font-mono)' }}>{card.desc}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '20px', fontFamily: 'var(--font-pixel)', fontSize: '7px', letterSpacing: '2px', opacity: 0.6 }}>
        ITEMS IN CATALOG: {itemCount} | HI-SCORE: ---
      </div>
    </div>
  );
};