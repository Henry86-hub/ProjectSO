window.DinoApp = window.DinoApp || {};

const { useState, useEffect } = React;

DinoApp.App = function () {
  const { LS_KEYS, loadFromLS, saveToLS } = DinoApp.Utils;
  const [page, setPage] = useState('dashboard');
  const [masterItems, setMasterItems] = useState(() => loadFromLS(LS_KEYS.masterItems, []));
  const [systemStock, setSystemStock] = useState(() => loadFromLS(LS_KEYS.systemStock, {}));
  const [actualStock, setActualStock] = useState(() => loadFromLS(LS_KEYS.actualStock, {}));
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formSku, setFormSku] = useState('');
  const [formName, setFormName] = useState('');
  const [formUnit, setFormUnit] = useState('pcs');

  useEffect(() => { saveToLS(LS_KEYS.masterItems, masterItems); }, [masterItems]);
  useEffect(() => { saveToLS(LS_KEYS.systemStock, systemStock); }, [systemStock]);
  useEffect(() => { saveToLS(LS_KEYS.actualStock, actualStock); }, [actualStock]);

  const openAddModal = () => {
    setEditingItem(null);
    setFormSku('');
    setFormName('');
    setFormUnit('pcs');
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormSku(item.sku);
    setFormName(item.name);
    setFormUnit(item.unit);
    setModalOpen(true);
  };

  const saveItem = () => {
    const trimmedSku = formSku.trim();
    const trimmedName = formName.trim();
    const trimmedUnit = formUnit.trim() || 'pcs';
    if (!trimmedSku || !trimmedName) return;

    if (editingItem) {
      const oldSku = editingItem.sku;
      setMasterItems(prev =>
        prev.map(it => it.id === editingItem.id
          ? { ...it, sku: trimmedSku, name: trimmedName, unit: trimmedUnit }
          : it
        )
      );
      if (oldSku !== trimmedSku) {
        setSystemStock(prev => {
          const next = { ...prev };
          if (next[oldSku] !== undefined) { next[trimmedSku] = next[oldSku]; delete next[oldSku]; }
          return next;
        });
        setActualStock(prev => {
          const next = { ...prev };
          if (next[oldSku] !== undefined) { next[trimmedSku] = next[oldSku]; delete next[oldSku]; }
          return next;
        });
      }
    } else {
      const newItem = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        sku: trimmedSku,
        name: trimmedName,
        unit: trimmedUnit,
      };
      setMasterItems(prev => [...prev, newItem]);
    }
    setModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (item) => {
    if (!window.confirm(`DELETE "${item.sku} - ${item.name}"?\n\n[Y/N]`)) return;
    setMasterItems(prev => prev.filter(it => it.id !== item.id));
    setSystemStock(prev => { const n = { ...prev }; delete n[item.sku]; return n; });
    setActualStock(prev => { const n = { ...prev }; delete n[item.sku]; return n; });
  };

  const updateSystemStock = (sku, value) => {
    const num = value === '' ? '' : parseInt(value, 10);
    setSystemStock(prev => {
      const next = { ...prev };
      if (num === '' || isNaN(num)) delete next[sku];
      else next[sku] = Math.max(0, num);
      return next;
    });
  };

  const updateActualStock = (sku, value) => {
    const num = value === '' ? '' : parseInt(value, 10);
    setActualStock(prev => {
      const next = { ...prev };
      if (num === '' || isNaN(num)) delete next[sku];
      else next[sku] = Math.max(0, num);
      return next;
    });
  };

  const navPages = [
    { key: 'dashboard', label: '🏠 HOME' },
    { key: 'master', label: '📦 ITEMS' },
    { key: 'stock-input', label: '📥 STOCK IN' },
    { key: 'stock-opname', label: '🎯 MISSION' },
    { key: 'export', label: '💾 SAVE' },
  ];

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <DinoApp.Dashboard onNavigate={setPage} itemCount={masterItems.length} />;
      case 'master':
        return <DinoApp.MasterItemsPage items={masterItems} onAdd={openAddModal} onEdit={openEditModal} onDelete={deleteItem} />;
      case 'stock-input':
        return <DinoApp.StockInputPage items={masterItems} systemStock={systemStock} onUpdateStock={updateSystemStock} />;
      case 'stock-opname':
        return <DinoApp.StockOpnamePage items={masterItems} systemStock={systemStock} actualStock={actualStock} onUpdateActual={updateActualStock} />;
      case 'export':
        return <DinoApp.ExportPage items={masterItems} systemStock={systemStock} actualStock={actualStock} />;
      default:
        return <DinoApp.Dashboard onNavigate={setPage} itemCount={masterItems.length} />;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-logo">
          <span className="dino-icon">🦕</span>
          <div>
            <div className="header-title">DINO INVENTORY SO</div>
            <div className="header-subtitle">STOCK OPNAME SYSTEM v1.0</div>
          </div>
        </div>
        <nav className="header-nav">
          {navPages.map(np => (
            <button
              key={np.key}
              className={`nav-btn ${page === np.key ? 'active' : ''}`}
              onClick={() => setPage(np.key)}
            >
              {np.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="main-content">
        {renderPage()}
      </main>

      <div className="pixel-divider">
        ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
      </div>
      <div style={{ textAlign: 'center', fontFamily: 'var(--font-pixel)', fontSize: '7px', opacity: 0.5, letterSpacing: '2px', marginTop: '4px' }}>
        PRESS START • INSERT COIN • © 2024 DINO INVENTORY SO BY HENDRY WITH AI
      </div>

      {modalOpen && (
        <DinoApp.RetroModal
          title={editingItem ? 'EDIT ITEM' : 'ADD NEW ITEM'}
          onClose={() => { setModalOpen(false); setEditingItem(null); }}
        >
          <div className="form-group">
            <label>SKU CODE:</label>
            <input
              type="text"
              value={formSku}
              onChange={e => setFormSku(e.target.value)}
              placeholder="e.g. SKU-001"
              autoFocus
              onKeyDown={e => { if (e.key === 'Enter') saveItem(); }}
            />
          </div>
          <div className="form-group">
            <label>ITEM NAME:</label>
            <input
              type="text"
              value={formName}
              onChange={e => setFormName(e.target.value)}
              placeholder="e.g. Widget Alpha"
              onKeyDown={e => { if (e.key === 'Enter') saveItem(); }}
            />
          </div>
          <div className="form-group">
            <label>UNIT:</label>
            <input
              type="text"
              value={formUnit}
              onChange={e => setFormUnit(e.target.value)}
              placeholder="pcs / box / kg"
              onKeyDown={e => { if (e.key === 'Enter') saveItem(); }}
            />
          </div>
          <div className="modal-actions">
            <button className="btn btn-danger" onClick={() => { setModalOpen(false); setEditingItem(null); }}>CANCEL</button>
            <button className="btn btn-primary" onClick={saveItem}>
              {editingItem ? '💾 UPDATE' : '➕ SAVE ITEM'}
            </button>
          </div>
        </DinoApp.RetroModal>
      )}
    </div>
  );
};