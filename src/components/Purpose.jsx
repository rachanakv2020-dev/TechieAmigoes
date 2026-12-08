import Icon from './Icon';
import Illustration from './Illustration';

export default function Purpose() {
  return (
    <section className="container purpose-section" aria-label="Our mission and vision">
      <div className="purpose-row">
        <Illustration kind="collaboration" className="purpose-illustration" />
        <div className="purpose-copy">
          <p className="eyebrow">HOW WE PARTNER</p>
          <h2>Built around your customers.</h2>
          <p>
            Great technology only matters if your customers find it clear, fast, and easy to trust.
            We pair thoughtful interface design with clean, practical engineering so your website
            or product earns attention and drives action.
          </p>
          <p>
            From discovery through launch, you work directly with the people designing and building
            your product—no handoff gaps or guesswork.
          </p>
          <a className="text-link" href="/services#approach">
            See our process <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      </div>
      <div className="purpose-row reverse">
        <div className="purpose-copy">
          <p className="eyebrow">LONG-TERM VISION</p>
          <h2>A foundation that scales with you.</h2>
          <p>
            Whether you are launching your first flagship website or replacing clunky workflows with
            a custom web app, we build clean systems designed to adapt as your business grows.
          </p>
          <div className="purpose-values">
            <span>
              <Icon name="check" size={14} /> Clear scope before code
            </span>
            <span>
              <Icon name="check" size={14} /> Accessible on every screen
            </span>
            <span>
              <Icon name="check" size={14} /> Ready for search &amp; speed
            </span>
          </div>
        </div>
        <Illustration kind="connected-growth" className="purpose-illustration" />
      </div>
    </section>
  );
}
