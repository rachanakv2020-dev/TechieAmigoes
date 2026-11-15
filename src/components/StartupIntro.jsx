const highlights = [
  'TechieAmigoes — building ideas into reality',
  'Business websites · Landing pages · Portfolios',
  'For local businesses, growing brands & new ventures',
  'Thoughtful design. Responsive development. Personal attention.',
];

export default function StartupIntro() {
  return <div className="startup-intro">
    <div className="container startup-intro-heading">
      <div><span className="eyebrow">MEET TECHIEAMIGOES</span><p>Your web design and development team for businesses across industries.</p></div>
    </div>
    <div className="startup-ticker">
      <div className="startup-ticker-track">
        {[false, true].map((duplicate) => <div className="startup-ticker-group" key={String(duplicate)} aria-hidden={duplicate ? true : undefined}>
          {highlights.map((text) => <span key={text}><i aria-hidden="true">✦</i>{text}</span>)}
        </div>)}
      </div>
    </div>
  </div>;
}
