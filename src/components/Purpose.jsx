import Icon from './Icon';
import Illustration from './Illustration';

export default function Purpose() {
  return (
    <section className="container purpose-section" aria-label="Our mission and vision">
      <div className="purpose-row">
        <Illustration kind="collaboration" className="purpose-illustration" />
        <div className="purpose-copy">
          <p className="eyebrow">01 / HOW WE PARTNER</p>
          <h2>Built Around Your Customers<span>.</span></h2>
          <p>Great technology only matters if your customers find it clear, fast, and easy to trust. We pair thoughtful interface design with clean, practical engineering so your website or product earns attention and drives action.</p>
          <p>From discovery through launch, you work directly with the people designing and building your product—no handoff gaps or guesswork.</p>
          <a className="text-link" href="/about">Meet our approach <Icon name="arrow-up-right" size={16} /></a>
        </div>
      </div>
      <div className="purpose-row reverse">
        <div className="purpose-copy">
          <p className="eyebrow">02 / LONG-TERM VISION</p>
          <h2>A Foundation That Scales With You<span>.</span></h2>
          <p>Whether you are launching your first flagship website or replacing clunky workflows with a custom web app, we build clean systems designed to adapt as your business grows.</p>
          <div className="purpose-values">
            <span><i><Icon name="check" size={13} /></i>Clear scope before code</span>
            <span><i><Icon name="check" size={13} /></i>Accessible on every screen</span>
            <span><i><Icon name="check" size={13} /></i>Ready for search &amp; speed</span>
          </div>
        </div>
        <Illustration kind="connected-growth" className="purpose-illustration" />
      </div>
    </section>
  );
}
