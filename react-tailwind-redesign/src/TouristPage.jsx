import React,{useEffect,useRef,useState} from "react";
import {motion,useTransform,useReducedMotion,useMotionValue,useSpring} from "framer-motion";
import {ArrowRight,ArrowUpRight,ChevronLeft,Compass,Globe2,Mouse,MessageCircle,Plane,MapPin} from "lucide-react";
import "./tourist.css";
const WHATSAPP="https://wa.me/966572020028";
const destinations=[
 {title:"MALAYSIA",subtitle:"Kuala Lumpur",src:"https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=760&q=85"},
 {title:"THAILAND",subtitle:"Bangkok",src:"https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=760&q=85"},
 {title:"QATAR",subtitle:"Doha",src:"https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=760&q=85"},
 {title:"UNITED KINGDOM",subtitle:"London",src:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=760&q=85"},
 {title:"UAE",subtitle:"Dubai",src:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=760&q=85"},
 {title:"FRANCE",subtitle:"Paris",src:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=760&q=85"},
 {title:"JAPAN",subtitle:"Tokyo",src:"https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=760&q=85"},
 {title:"INDONESIA",subtitle:"Bali",src:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=760&q=85"},
 {title:"ITALY",subtitle:"Rome",src:"https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=760&q=85"}
];
const packageData=[["Malaysia","MY","Tourist Visa","299","6–8 days","Visa consultancy & document guidance","Malaysia"],["Thailand","TH","Tourist E-Visa","249","6–8 days","E-visa application guidance","Thailand"],["Qatar","QA","Visit Visa","149","3–5 days","Visit visa consultation","Qatar"],["United Kingdom","GB","Visitor Visa","549","2–3 weeks","Visitor visa documentation support","United Kingdom"],["United Arab Emirates","AE","Tourist Visa","269","5–7 days","Travel visa application assistance","UAE"],["France","FR","Schengen Visa","599","2–4 weeks","Schengen documents & appointment guidance","France"],["Japan","JP","Tourist Visa","349","2–3 weeks","Tourism visa application consultancy","Japan"],["Indonesia","ID","Visit Visa","229","5–7 days","Visit visa document guidance","Indonesia"],["Italy","IT","Schengen Visa","599","2–4 weeks","Schengen application support","Italy"]].map(([country,code,type,price,duration,description,key])=>({...destinations.find(d=>d.title.toLowerCase()===key.toLowerCase())||destinations.find(d=>d.title.toLowerCase()===country.toLowerCase()),country,code,type,price,duration,description}));
const cards=destinations.map((item,i)=>{
 const angle=i*137.5*Math.PI/180;
 return {item,index:i,cos:Math.cos(angle),sin:Math.sin(angle),rx:.27+(i%3)*.085,ry:.24+(i%2)*.10,rotation:(i%2? -1:1)*(3+(i%5)*2)};
});
const spring={stiffness:60,damping:25,mass:.5};
function useParallax(active){
 const rawX=useMotionValue(0),rawY=useMotionValue(0);
 const x=useSpring(rawX,spring),y=useSpring(rawY,spring);
 useEffect(()=>{if(!active)return;const move=e=>{rawX.set((e.clientX/window.innerWidth-.5)*2);rawY.set((e.clientY/window.innerHeight-.5)*2)};
 window.addEventListener("pointermove",move,{passive:true});return()=>window.removeEventListener("pointermove",move)},[active,rawX,rawY]);
 return {x,y};
}
function TunnelCard({card,progress,pointer,total,stage,still}){
 const staggerSpan=.57,start=card.index/total*(1-staggerSpan),end=start+staggerSpan;
 const local=useTransform(progress,[start,end],[0,1]);
 const z=useTransform(local,[0,1],[stage.mobile?-1100:-1650,stage.mobile?350:490]);
 const opacity=useTransform(local,[0,.15,.82,.98],[0,1,1,0]);
 const width=stage.mobile?Math.max(128,Math.min(175,stage.width*.39)):Math.max(165,Math.min(267,stage.width*.19));
 const baseX=card.cos*(stage.width*card.rx),baseY=card.sin*(stage.height*card.ry),strength=stage.mobile?16:39;
 const transform=useTransform([z,pointer.x,pointer.y],([depth,px,py])=>`translate3d(calc(-50% + ${baseX-px*strength}px),calc(-50% + ${baseY-py*strength}px),${depth}px) rotateZ(${card.rotation}deg)`);
 return <motion.a href={WHATSAPP+"?text="+encodeURIComponent("Hello KH DREAM, I would like tourist visa guidance for "+card.item.title)} target="_blank" rel="noreferrer" className="tunnel-card" style={{width,transform:still?undefined:transform,opacity:still?1:opacity,zIndex:card.index+1,...(still?{left:`${15+(card.index%3)*34}%`,top:`${23+Math.floor(card.index/3)*24}%`,transform:"translate(-50%,-50%) scale(.73)"}:{})}} aria-label={"Visa guidance for "+card.item.title}>
  <img src={card.item.src} alt={card.item.subtitle+", "+card.item.title} loading={card.index<4?"eager":"lazy"}/><span className="tunnel-card-shade"/><span className="tunnel-card-copy"><small>EXPLORE</small><strong>{card.item.title}</strong><em>{card.item.subtitle}</em></span>
 </motion.a>
}
export default function TouristPage(){
 const el=useRef(null),raw=useMotionValue(0),reduce=useReducedMotion(),smooth=useSpring(raw,{stiffness:80,damping:30,restDelta:.0001});
 const [stage,setStage]=useState({width:1440,height:650,mobile:false});
 const [selectedPackage,setSelectedPackage]=useState(null);
 const pointer=useParallax(!reduce);
 useEffect(()=>{document.title="Tourist & Visit Visa | KH DREAM SERVICES LTD";const resize=()=>{const r=el.current?.getBoundingClientRect();setStage({width:r?.width||window.innerWidth,height:r?.height||window.innerHeight,mobile:window.innerWidth<768})};resize();window.addEventListener("resize",resize);return()=>window.removeEventListener("resize",resize)},[]);
 useEffect(()=>{const node=el.current;if(!node||reduce)return;
 const wheel=e=>{const current=raw.get(),next=Math.max(0,Math.min(1,current+e.deltaY*.00075));if((e.deltaY>0&&current<.995)||(e.deltaY<0&&current>.005)){e.preventDefault();raw.set(next)}};
 let startY=0;const touchStart=e=>{startY=e.touches[0].clientY};
 const touchMove=e=>{const delta=startY-e.touches[0].clientY,current=raw.get();if((delta>0&&current<.99)||(delta<0&&current>.01)){e.preventDefault();raw.set(Math.max(0,Math.min(1,current+delta*.0017)));startY=e.touches[0].clientY}};
 node.addEventListener("wheel",wheel,{passive:false});node.addEventListener("touchstart",touchStart,{passive:true});node.addEventListener("touchmove",touchMove,{passive:false});
 return()=>{node.removeEventListener("wheel",wheel);node.removeEventListener("touchstart",touchStart);node.removeEventListener("touchmove",touchMove)};
 },[raw,reduce]);
 const titleScale=useTransform(smooth,[0,.5,1],[.82,1,1.25]);
 const titleOpacity=useTransform(smooth,[0,.14,.85,1],[1,1,1,.3]);
 const hintOpacity=useTransform(smooth,[0,.12],[1,0]);
 return <div className="tourist-page">
 <nav className="tourist-nav"><a href="#home" className="tourist-back"><ChevronLeft size={16}/> Back to Home</a><span className="tourist-brand">KH <b>DREAM</b> <small>SERVICES LTD</small></span><a href={WHATSAPP} target="_blank" rel="noreferrer" className="tourist-contact">Visa Consultation <ArrowUpRight size={16}/></a></nav>
 <section ref={el} className="tourist-tunnel" style={{perspective:stage.mobile?"900px":"1200px",transformStyle:"preserve-3d"}}>
 <div className="tunnel-pattern"/><div className="tunnel-glow"/><div className="tunnel-ring near"/><div className="tunnel-ring far"/>
 <motion.div className="tunnel-heading" style={reduce?{}:{scale:titleScale,opacity:titleOpacity}}>
 <p className="tunnel-kicker"><span/> KH DREAM • TOURIST &amp; VISIT VISA</p>
 <h1>YOUR WORLD.<br/><em>OUR GUIDANCE.</em></h1>
 <p>Discover destinations worldwide with trusted visa consultancy and travel support from Saudi Arabia.</p>
 <a href="#tour-packages" className="tunnel-cta">Explore Tour Packages <ArrowRight size={18}/></a>
 </motion.div>
 <div className="tunnel-stage" style={{transformStyle:"preserve-3d"}}>{cards.map(c=><TunnelCard key={c.item.title} card={c} progress={smooth} pointer={pointer} total={cards.length} stage={stage} still={!!reduce}/>)}</div>
 <motion.div className="tunnel-scroll-hint" style={reduce?{}:{opacity:hintOpacity}}><Mouse size={18}/><span>SCROLL TO EXPLORE</span><span className="tunnel-hint-line"/></motion.div>
 <div className="tunnel-mini-actions"><button type="button" onClick={()=>raw.set(Math.max(0,raw.get()-.17))} aria-label="Previous destinations">←</button><button type="button" onClick={()=>raw.set(Math.min(1,raw.get()+.17))} aria-label="Next destinations">→</button></div>
 </section>
 <section className="tourist-below" id="tour-packages"><div className="tourist-below-head"><div><span>POPULAR DESTINATIONS</span><h2>Explore Our <em>Tour Packages.</em></h2><p>Discover destinations and explore sample tourist &amp; visit visa consultancy packages from Saudi Arabia. All prices are demos, not confirmed quotations.</p></div><a href={WHATSAPP} target="_blank" rel="noreferrer">Get Visa Guidance <ArrowRight size={16}/></a></div>
 <div className="tourist-package-grid">{packageData.map(item=><article key={item.code} className="tourist-package-card"><div className="tourist-package-photo"><img src={item.src} alt={item.country+" travel destination"} loading="lazy"/><img className="tourist-package-flag" src={"https://flagcdn.com/w80/"+item.code.toLowerCase()+".png"} alt={item.country+" flag"} loading="lazy"/><span className="tourist-package-type">{item.type}</span></div><div className="tourist-package-content"><div className="tourist-package-name"><h3>{item.country}</h3><span>From Saudi Arabia</span></div><p>{item.description}</p><div className="tourist-package-bottom"><div><small>DEMO PRICE · SAR</small><strong>﷼ {item.price}<span> /person</span></strong></div><button type="button" onClick={()=>setSelectedPackage(item)}>View Details <ArrowUpRight size={16}/></button></div></div></article>)}</div>
 <p className="tourist-demo-disclaimer">* Prices and processing periods shown here are illustrative only. Availability, requirements and final service charges must be confirmed before booking.</p>
 </section>
 
 {selectedPackage&&<div className="tourist-modal-backdrop" onMouseDown={e=>{if(e.currentTarget===e.target)setSelectedPackage(null)}} role="dialog" aria-modal="true" aria-label={selectedPackage.country+" tour package details"}><div className="tourist-modal"><button className="tourist-modal-close" onClick={()=>setSelectedPackage(null)} aria-label="Close details">×</button><div className="tourist-modal-title"><img src={"https://flagcdn.com/w80/"+selectedPackage.code.toLowerCase()+".png"} alt=""/><div><span>KH DREAM • TOURIST &amp; VISIT VISA</span><h3>{selectedPackage.country} — {selectedPackage.type}</h3></div></div><p>Our team can guide eligible Saudi residents and Iqama holders through document preparation and the relevant application process.</p><div className="tourist-modal-info"><div><small>DEMO PRICE</small><strong>SAR {selectedPackage.price}</strong></div><div><small>ESTIMATED DURATION (DEMO)</small><strong>{selectedPackage.duration}</strong></div></div><h4>Consultancy includes</h4><ul><li>Eligibility and document checklist guidance</li><li>Application preparation consultation</li><li>Process and next-step assistance</li></ul><p className="tourist-modal-note">All details above are examples. Actual eligibility, visa decisions, processing times and costs depend on the destination and applicant.</p><a href={WHATSAPP+"?text="+encodeURIComponent("Hello KH DREAM, I want full details and an actual quotation for "+selectedPackage.country+" "+selectedPackage.type+".")} target="_blank" rel="noreferrer" className="tourist-modal-cta">Enquire on WhatsApp <ArrowUpRight size={17}/></a></div></div>}
city:hintOpacity}}><Mouse size={18}/><span>SCROLL TO EXPLORE</span><span className="tunnel-hint-line"/></motion.div>
 <div className="tunnel-mini-actions"><button type="button" onClick={()=>raw.set(Math.max(0,raw.get()-.17))} aria-label="Previous destinations">←</button><button type="button" onClick={()=>raw.set(Math.min(1,raw.get()+.17))} aria-label="Next destinations">→</button></div>
 </section>
 <section className="tourist-below"><div className="tourist-below-head"><div><span>KH DREAM DESTINATIONS</span><h2>Explore the world with <em>confidence.</em></h2><p>Consultancy for eligible travellers and Saudi Iqama holders. Visa requirements depend on nationality, residency and destination.</p></div><a href={WHATSAPP} target="_blank" rel="noreferrer">Get Visa Guidance <ArrowRight size={16}/></a></div><div className="tourist-destination-grid">{destinations.slice(0,6).map(item=><a key={item.title} href={WHATSAPP+"?text="+encodeURIComponent("Please share tourist visa details for "+item.title)} target="_blank" rel="noreferrer"><img loading="lazy" src={item.src} alt={item.subtitle}/><span>{item.title}<ArrowUpRight size={16}/></span></a>)}</div></section>

 <footer className="tourist-footer"><span>© KH DREAM SERVICES LTD · Riyadh | Jeddah</span><a href="#home">Return to Homepage</a></footer>
 </div>
}