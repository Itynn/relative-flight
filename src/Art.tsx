import {memo,useEffect,useRef} from 'react'
import {stations,type Station} from './model'
export const Sky=memo(function Sky(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const c=ref.current!,g=c.getContext('2d')!
 function paint(){
 const w=c.clientWidth,h=c.clientHeight,dpr=Math.min(devicePixelRatio,2)
 c.width=w*dpr;c.height=h*dpr;g.scale(dpr,dpr)
 let seed=2186
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const gaussian=()=>Math.sqrt(-2*Math.log(1-rand()))*Math.cos(6.283*rand())
 // A granular galactic band, plotted in several offset streams.
 for(let i=0;i<68000;i++){
 const x=rand()*w, t=x/w, spread=gaussian()
 const ridge=.82-.64*t+.046*Math.sin(t*7.3)
 const offset=spread*(.074+.022*Math.sin(t*8))
 const y=(ridge+offset+.023*Math.sin(t*23+spread*.9))*h
 const ripple=Math.sin(28*t+5*spread+Math.sin(19*t-2*spread)*1.9)
 const dust=Math.exp(-2.4*Math.abs(spread-.4*Math.sin(t*28)))
 const knots=.62+.38*Math.sin(t*18+spread*1.5)**2
 const brightness=(.1+rand()*.28)*Math.exp(-.48*spread*spread)*knots*(1-.85*dust)*(.66+.34*ripple)
 g.fillStyle='rgba(198,198,181,'+brightness+')'
 const r=.27+rand()**2*1.18;g.fillRect(x,y,r,r)
 }
 for(let i=0;i<650;i++){const x=rand()*w,y=rand()*h,r=rand();g.fillStyle='rgba(224,229,223,'+(.18+rand()*.65)+')';g.fillRect(x,y,r*1.35+.3,r*1.35+.3);if(r>.976){g.fillRect(x-2,y+.5,5,.6);g.fillRect(x+.5,y-2,.6,5)}}
 }
 const ro=new ResizeObserver(paint);ro.observe(c);paint();return ()=>ro.disconnect()
 },[])
 return <canvas ref={ref} className="sky" aria-hidden="true"/>
})

export function MapChart({a,b,distance,selectingFrom,pick}:{
 a:Station; b:Station; distance:number; selectingFrom:boolean; pick:(s:Station)=>void
}){
 // Keep the original landmarks. Additional endpoints use two open spaces.
 const positions=[[24,68],[74,35],[39,29],[13,40],[53,72],[87,62],[63,18],[40,87],[85,85],[20,18],[57,43],[33,52]]
 const landmarks=stations.slice(0,10)
 const visible=[...landmarks,...[a,b].filter(s=>!landmarks.includes(s))].map((station,index)=>{
   const [x,y]=positions[index]
   return {station,x,y}
 })
 const start=visible.find(node=>node.station===a)!
 const end=visible.find(node=>node.station===b)!
 const midX=(start.x+end.x)/2, midY=(start.y+end.y)/2
 // Choose the clearer side of the route for the distance label.
 const score=(y:number)=>Math.min(...visible.map(s=>Math.hypot(s.x-midX,(s.y+3-y)*1.2)))
 const y1=Math.max(7,midY-8), y2=Math.min(94,midY+8)
 return <section className="map" aria-label={'星图，当前选择'+(selectingFrom?'出发地':'目的地')}>
   <Sky/>
   <svg className="sky-orbits" viewBox="0 0 400 290" aria-hidden="true">
     {[60,105,151,195].map(r=><circle key={r} cx="185" cy="150" r={r}/>)}
   </svg>
   <svg className="route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
     <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" strokeDasharray="4 5"/>
   </svg>
   <span className={visible.length>10?"distance simulated":"distance"} style={{left:midX+'%',top:(score(y1)>score(y2)?y1:y2)+'%'}}>{a.story||b.story?'模拟 · ':''}{distance.toFixed(2)} 光年</span>
   {visible.map(({station:s,x,y})=><button key={s.code} className={'star-node '+(s===a?'origin':s===b?'target':'')} style={{left:x+'%',top:y+'%'}} onClick={()=>pick(s)} aria-label={s.name+'，'+(s===a?'出发地':s===b?'目的地':('设为'+(selectingFrom?'出发地':'目的地')))}><i/><span>{s.name}</span></button>)}
 </section>
}

const streaks = Array.from({length:44},(_,i)=>({
 angle:(i*137.508)%360, radius:44+((i*37)%170), length:2+((i*19)%23),
 delay:-(i*.137)%2.8, opacity:.16+(i%5)/12,
}))

const PassingStars=memo(function PassingStars(){
 return <g transform="translate(212 149)">
   {streaks.map((s,i)=><g key={i} transform={'rotate('+s.angle+') translate('+s.radius+' 0)'} opacity={s.opacity}>
     <path className="streak" d={'M0 0 L'+s.length+' -.6 v1 Z'} fill="url(#flyby)" style={{animationDelay:s.delay+'s'}}/>
   </g>)}
 </g>
})

export function JourneyScene({progress}:{progress:number}){
 const x=90+218*progress
 const y=218-128*progress
 return <div className="journey-scene" aria-hidden="true">
   <div className="galactic-panorama"/>
   <svg viewBox="0 0 400 308">
     <defs>
       <linearGradient id="flyby"><stop stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#fff"/></linearGradient>
       <radialGradient id="exhaust"><stop stopColor="#fff"/><stop offset=".22" stopColor="#ededed" stopOpacity=".65"/><stop offset="1" stopColor="#ddd" stopOpacity="0"/></radialGradient>
     </defs>
     <PassingStars/>
     <g transform={'translate('+x+' '+y+') rotate(-30)'}>
       <ellipse cx="-51" cy="1" rx="44" ry="4" fill="url(#exhaust)" opacity=".55"/>
       <path d="M-170 2 -13 -.2 -13 2Z" fill="url(#flyby)"/>
       <ellipse cx="-14" cy="1" rx="7" ry="2.8" fill="url(#exhaust)"/>
       <g stroke="#eeede9" strokeLinejoin="round" strokeWidth="1.1">
         <path d="M-18 -13 -1 -9 25 0 -1 7 -18 13 -12 2Z" fill="#151515"/>
         <path d="M-18 -13 -8 -2 25 0 -3 -7Z" fill="#424242"/>
         <path d="M-18 13 -8 3 25 0 -4 6Z" fill="#303030"/>
         <path d="m-12 2 4-4 33 2-33 3Z" fill="#090909"/>
       </g>
     </g>
   </svg>
 </div>
}
