export default function GlobalLoading() {
  return (
    <div className="route-loading-shell">
      <div className="route-loading-sidebar">
        <div className="route-loading-brand shimmer-block" />
        <div className="route-loading-stack">
          <div className="route-loading-chip shimmer-block" />
          <div className="route-loading-chip shimmer-block" />
          <div className="route-loading-chip shimmer-block" />
          <div className="route-loading-chip shimmer-block" />
          <div className="route-loading-chip shimmer-block" />
        </div>
      </div>

      <main className="route-loading-main">
        <div className="route-loading-top shimmer-block" />
        <div className="route-loading-grid">
          <div className="route-loading-card shimmer-block" />
          <div className="route-loading-card shimmer-block" />
          <div className="route-loading-card shimmer-block" />
        </div>
        <div className="route-loading-panel shimmer-block" />
        <div className="route-loading-panel shimmer-block" />
      </main>
    </div>
  );
}
