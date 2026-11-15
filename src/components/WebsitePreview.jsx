import { useState } from 'react';

const examples = [
  { type: 'Retail', name: 'STUDIO / STORE', title: 'Everyday things.\nExtraordinary style.', copy: 'A considered collection for the way you live.', action: 'Explore collection', symbol: '✳' },
  { type: 'Hospitality', name: 'THE TABLE', title: 'Good food.\nGreat company.', copy: 'A welcoming space for your next favourite moment.', action: 'Explore the menu', symbol: '◒' },
  { type: 'Education', name: 'NEXT / ACADEMY', title: 'Big ideas\nstart here.', copy: 'Learning experiences built around your next step.', action: 'Discover courses', symbol: '↗' },
  { type: 'Services', name: 'FORM & CO.', title: 'Your ambition.\nOur expertise.', copy: 'Practical solutions for the business you want to build.', action: 'Meet the team', symbol: '◎' },
];

export default function WebsitePreview() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];

  return <div className="showcase">
    <div className="showcase-caption"><span className="small-dot" /> One team. Different possibilities.</div>
    <div className="preview-browser">
      <div className="preview-toolbar"><span aria-hidden="true">● ● ●</span><span>your-business.com</span><span aria-hidden="true">↗</span></div>
      <div className="preview-site" aria-live="polite" aria-atomic="true">
        <div className="preview-nav"><strong><span className="preview-brand-mark" aria-hidden="true">/</span> {example.name}</strong><span><a href="#about">About</a>&nbsp;&nbsp; / &nbsp;&nbsp;<a href="#services">Explore ↗</a></span></div>
        <div className="preview-body">
          <div className="preview-copy"><span className="preview-kicker">BUILT TO STAND OUT</span><h2>{example.title.split('\n')[0]}<br /><span>{example.title.split('\n')[1]}</span></h2><p>{example.copy}</p><a className="preview-action" href="#contact">Create a site like this <span aria-hidden="true">↗</span></a></div>
          <div className="preview-visual" aria-hidden="true">
            <div className="design-sheet sheet-back" />
            <div className="design-sheet sheet-front">
              <div className="sheet-toolbar"><i /><i /><i /></div>
              <div className="sheet-image"><span>↗</span></div>
              <div className="sheet-line" /><div className="sheet-line short" />
              <div className="sheet-blocks"><i /><i /><i /></div>
            </div>
            <span className="preview-visual-label">YOUR IDEAS.<br />THOUGHTFULLY BUILT.</span>
          </div>
        </div>
        <div className="preview-bottom"><span><i aria-hidden="true" /> MADE FOR YOUR PEOPLE</span><span>CONCEPT / 0{selected + 1}</span></div>
      </div>
    </div>
    <div className="preview-picker" aria-label="Choose an example industry">
      {examples.map((item, index) => <button key={item.type} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.type}</button>)}
    </div>
    <p className="preview-disclaimer">Illustrative concepts · Select an industry to explore</p>
  </div>;
}


