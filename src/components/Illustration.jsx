import Icon from './Icon';
﻿const descriptions={
 'digital-team':'Illustration of technology professionals collaborating around a website, cloud and mobile interfaces.',
 collaboration:'Illustration of four technology professionals planning a digital project around a shared holographic table.',
 'connected-growth':'Illustration of professionals connecting websites, cloud tools and business growth around a blue globe.',
};

export default function Illustration({kind,className='',priority=false}){
 return <figure className={'team-illustration '+className}>
  <img src={'/illustrations/'+kind+'-960.webp'}
    srcSet={[480,960,1440].map(width=>'/illustrations/'+kind+'-'+width+'.webp '+width+'w').join(', ')}
    sizes="(max-width: 650px) calc(100vw - 40px), (max-width: 1100px) 45vw, 600px"
    width="1440" height="1080" alt={descriptions[kind]}
    loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async"/>
  <div className="illustration-accents" aria-hidden="true"><span className="scroll-accent accent-code"><Icon name="code" size={24}/></span><span className="scroll-accent accent-cloud"><Icon name="cloud" size={27}/></span><span className="scroll-accent accent-mobile"><Icon name="mobile" size={22}/></span></div>
 </figure>;
}
