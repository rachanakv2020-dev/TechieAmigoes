import Icon from './Icon';

const capabilities = [
 ['monitor', 'Websites'], ['code', 'Web Applications'], ['cart', 'E-commerce'],
 ['design', 'Digital Experiences'], ['growth', 'Room to Grow'],
];

export default function ScrollRibbon() {
 return <div className="motion-ribbon" aria-hidden="true"><div className="motion-ribbon-track">
  {[...capabilities, ...capabilities].map(([icon,label],index)=><span key={index}><Icon name={icon} size={25}/>{label}<i/></span>)}
 </div></div>;
}
