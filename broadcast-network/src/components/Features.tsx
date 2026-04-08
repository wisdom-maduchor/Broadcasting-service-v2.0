export function Features() {
  return (
    <section className="features-section">
      <div className="section-inner">
        <div className="features-grid">

          {/* Large card: Analytics */}
          <div className="feature-large">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlVNVDOszPkYCRuS7Ogh4-TdhGeJ0Xb0KnwK3g6aaKkOv2WDi-qaLp66WojB_g0Bo6xM0tDj3Xd02IQs4KYlFeFTJQjzko8aS06T6CAdXHZbOxDq5IbXsH1-Nxm9CJwfdtIiVqHanJ7w2TPJqVmO9fkqAQk7VrmzwT1iXtHtufAO_lRNFETapmx99GbYwm62qCYoLWS_qqq91G27dFzTrshWfVFrga3RNgP1YysVqm62ijb2KUv0yzN2fevRs0X9RYFUHSAUrs3TUA"
              alt="analytics-interface"
            />
            <div className="feature-img-overlay"></div>
            <div className="feature-content">
              <h3 className="feature-title">Real-time Analytics Engine</h3>
              <p className="feature-desc">Track every byte of data as it traverses our network. Visual precision for high-stakes decision making.</p>
            </div>
          </div>

          {/* Small card: Security */}
          <div className="feature-small">
            <div className="feature-icon-wrap primary-tint">
              <span className="material-symbols-outlined text-primary">security</span>
            </div>
            <h3 className="feature-small-title">Ironclad Security</h3>
            <p className="feature-small-desc">End-to-end encryption and multi-factor authentication protect your most sensitive broadcast signals.</p>
          </div>

          {/* Small card: Uptime */}
          <div className="feature-small">
            <div className="feature-icon-wrap tertiary-tint">
              <span className="material-symbols-outlined text-tertiary">speed</span>
            </div>
            <h3 className="feature-small-title">99.9% Uptime</h3>
            <p className="feature-small-desc">Our distributed edge network ensures your signals never go dark, no matter the volume.</p>
          </div>

          {/* Large card: API */}
          <div className="feature-large">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb2FWKdGmOpMkqK85kzkUQE-G93CCXWtJJw5e-jVhHn2Lewz3xPTE46tU2CqKEG92LGwDPB9xV8w5GFh0k-IE1NIIrl6I2hOPh-1Unt9gVbOTyGdrAM-fH5i2u8HaVnRakKnw8WM7rhaf5m9z82gD63epd_HEq4SV3mfzeYCh1G5033SlHnkoQYPW8bKawpQvFPzBFml5RpjZO3Xqe2p7tMPjdh5ysqFLRbkP2iDn4hHJiA_8L-OdZzdRHb9Nz6CsbZ8HVAm2E-nbe"
              alt="api-integration"
            />
            <div className="feature-img-overlay"></div>
            <div className="feature-content">
              <h3 className="feature-title">Developer-First API</h3>
              <p className="feature-desc">Integrate our broadcast engine into your existing stack with three lines of code. Built for scale.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
