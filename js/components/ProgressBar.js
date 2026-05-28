window.DinoApp = window.DinoApp || {};

DinoApp.ProgressBar = function({ checked, total }) {
  const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
  const isComplete = pct >= 100;
  return (
    <div>
      <div className="progress-wrap">
        <div
          className={`progress-bar ${isComplete ? 'complete' : ''}`}
          style={{ width: `${pct}%` }}
        ></div>
      </div>
      <div className="progress-label">
        PROGRESS: {checked}/{total} ITEMS CHECKED ({pct}%)
        {isComplete && ' 🏆 MISSION COMPLETE!'}
      </div>
    </div>
  );
};