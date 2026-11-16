import Icon from './Icon';
import Illustration from './Illustration';

export default function Purpose(){return <section className="container purpose-section" aria-label="Our mission and vision">
 <div className="purpose-row">
  <Illustration kind="collaboration" className="purpose-illustration"/>
  <div className="purpose-copy"><p className="eyebrow">01 / WHAT DRIVES US</p><h2>Our Mission<span>.</span></h2><p>To help ambitious businesses turn ideas into useful digital experiences. We bring thoughtful design and practical technology together to make your business easier to discover, understand and connect with.</p><p>From the first conversation to launch, we focus on clear decisions, meaningful collaboration and a solution built around your goals.</p><a className="text-link" href="/about">Get to know Techie Amigoes <Icon name="arrow-up-right" size={16}/></a></div>
 </div>
 <div className="purpose-row reverse">
  <div className="purpose-copy"><p className="eyebrow">02 / WHERE WE'RE HEADING</p><h2>Our Vision<span>.</span></h2><p>To be the technology partner businesses can grow with. We see a future where great digital experiences are accessible to every kind of ambition, from a founder's first idea to an established company's next chapter.</p><div className="purpose-values"><span><i><Icon name="check" size={13}/></i>Thoughtful by design</span><span><i><Icon name="check" size={13}/></i>Built for people</span><span><i><Icon name="check" size={13}/></i>Ready for what's next</span></div></div>
  <Illustration kind="connected-growth" className="purpose-illustration"/>
 </div>
 </section>;}
