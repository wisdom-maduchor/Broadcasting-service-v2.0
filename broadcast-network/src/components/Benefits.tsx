export function Benefits() {
  return (
    <section className="benefits-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Precision-Engineered Channels</h2>
          <p className="section-desc">Every signal is optimized for maximum deliverability and impact across our global infrastructure.</p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <span className="material-symbols-outlined benefit-icon">settings_voice</span>
            <h4 className="benefit-title">Broadcast Voice</h4>
            <p className="benefit-desc">High-fidelity voice automated signaling with zero-latency global routing.</p>
          </div>

          <div className="benefit-card">
            <span className="material-symbols-outlined benefit-icon">sms</span>
            <h4 className="benefit-title">Smart SMS</h4>
            <p className="benefit-desc">Tier-1 direct connections ensuring your message hits the handset in seconds.</p>
          </div>

          <div className="benefit-card">
            <span className="material-symbols-outlined benefit-icon">mail</span>
            <h4 className="benefit-title">Verified Email</h4>
            <p className="benefit-desc">Enterprise-grade deliverability with automated reputation management.</p>
          </div>

          <div className="benefit-card">
            <span className="material-symbols-outlined benefit-icon">fax</span>
            <h4 className="benefit-title">Legacy Fax</h4>
            <p className="benefit-desc">Modern IP-based faxing for industries where physical records remain vital.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
