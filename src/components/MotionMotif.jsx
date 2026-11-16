import Icon from './Icon';

const scenes = {
 services: { core:'monitor', icons:['code','layout','cart','mobile'], label:'Websites and digital products, connected' },
 industries: { core:'globe', icons:['education','health','business','rocket'], label:'Technology connecting different ambitions' },
 stack: { core:'code', icons:['component','file','cloud','zap'], label:'Modern tools working together' },
 launch: { core:'rocket', icons:['code','cloud','growth','sparkles'], label:'From idea to launch and growth' },
};

export default function MotionMotif({kind='services'}){
 const scene=scenes[kind];
 return <div className={'motion-scene motif-'+kind} aria-hidden="true">
  <svg className="motif-connectors" viewBox="0 0 300 200" fill="none"><ellipse cx="150" cy="100" rx="120" ry="64"/><path d="M47 53 150 100 253 53M47 147 150 100 253 147"/><circle cx="150" cy="100" r="42"/></svg>
  <span className="motif-core"><Icon name={scene.core} size={32}/></span>
  {scene.icons.map((icon,i)=><span className={'motif-node motif-node-'+i} key={icon}><Icon name={icon} size={25}/></span>)}
  <span className="motif-dot motif-dot-one"/><span className="motif-dot motif-dot-two"/>
 </div>;
}
