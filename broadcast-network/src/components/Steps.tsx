export function Steps() {
  return (
    <section className="steps-section">
      <div className="section-inner">
        <div className="steps-header">
          <div className="steps-header-text">
            <h2 className="steps-title">Operationalize Your Signal</h2>
            <p className="steps-subtitle">Three steps from account creation to your first global broadcast.</p>
          </div>
          <div className="steps-divider"></div>
        </div>

        <div className="steps-grid">
          <div className="steps-line"></div>

          <div className="step-item">
            <div className="step-circle outline">1</div>
            <h4 className="step-title">Authenticate</h4>
            <p className="step-desc">Establish your enterprise credentials and configure your secure transmission environment.</p>
          </div>

          <div className="step-item">
            <div className="step-circle outline">2</div>
            <h4 className="step-title">Draft &amp; Test</h4>
            <p className="step-desc">Compose your message across Voice, SMS, or Email and use our sandbox to verify signal integrity.</p>
          </div>

          <div className="step-item">
            <div className="step-circle filled">3</div>
            <h4 className="step-title">Broadcast</h4>
            <p className="step-desc">Trigger your campaign. Watch real-time delivery metrics update as your message reaches the world.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
