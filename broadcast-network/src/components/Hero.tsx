export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlEMoImSMqJXnQnYWtVcBYbPRWCh0ftNmAnmOV8hs-sWiVBZIFPUGwVPNkdKFf9l4b7xLAkWmEq_JDPhE9VSB7gf2WXPsNNWQJKiuuMCRd4U3yt32atlYVLNvzrKQ2BgRRlp190YQmCHUyIRAzNUhTmnU-W0OMEsDp-9b37jzpE6-WX5P8ElOZCTX-A8EF7q8tQJCHGYJxbF4IIRhoIWYk5SEEZD7d6-jPrpImWmaj2mFtx1kc7YBnVp9vWRsKEtHq7WB2SRVIX60U"
          alt="digital-signal-abstract"
        />
      </div>

      <div className="hero-inner">
        {/* Left: Text Content */}
        <div className="max-w-2xl">
          <span className="hero-badge">Live Signal Active</span>
          <h1 className="hero-title">
            The Infrastructure of{' '}
            <span className="italic-accent">Absolute</span> Clarity.
          </h1>
          <p className="hero-desc">
            High-stakes broadcasting for modern enterprises. Seamlessly deploy Voice, SMS, Email, and Fax signals through a single editorial-grade command center.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary">Start Now</button>
            <button className="btn-hero-secondary">Learn More</button>
          </div>
        </div>

        {/* Right: Monitor Panel */}
        <div className="hero-panel-wrap">
          <div className="glass-panel hero-panel">
            <div className="hero-panel-header">
              <h3 className="hero-panel-title">Network Throughput</h3>
              <div className="live-indicator">
                <div className="live-dot"></div>
                <span className="live-label">Live Monitor</span>
              </div>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill"></div>
            </div>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-label">Success Rate</div>
                <div className="stat-value">99.98%</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Active Signals</div>
                <div className="stat-value">12.4k</div>
              </div>
            </div>
          </div>
          <div className="hero-glow"></div>
        </div>
      </div>
    </section>
  );
}
