import {useState,useEffect,useRef,type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {stations,voyage,yearAt,type Station} from './model'
import {MapChart,JourneyScene,Sky} from './Art'
import {saveTicket} from './ticket'
import {Ticket} from './BoardingPass'
import './style.css'

function Modal({title,close,children}:{title:string,close:()=>void,children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const dialog=ref.current!;dialog.showModal();return ()=>dialog.close()},[])
 return <dialog aria-label={title} ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}><section><header><h2>{title}</h2><button aria-label="关闭" onClick={close}>×</button></header>{children}</section></dialog>
}
function Arrow(){return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>}
function Download(){return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5"/></svg>}
function App(){
 const [a,A]=useState(stations[0]),[b,B]=useState(stations[1]),[beta,speed]=useState(.99),[age,setAge]=useState('')
 const [stage,phase]=useState<'plan'|'travel'|'arrived'>('plan'),[p,progress]=useState(0),[prior,history]=useState({t:0,q:0,legs:0})
 const [modal,open]=useState(''),[query,search]=useState(''),[saved,setSaved]=useState(false)
 const result=voyage(a,b,beta), ratio=stage==='travel'?p:1
 const t=prior.t+result.coordinate*ratio,q=prior.q+result.proper*ratio,gap=t-q,year=yearAt(t)
 useEffect(()=>{if(stage!=='travel')return
 let frame=0;const start=performance.now()
 function tick(now:number){const value=Math.min(1,(now-start)/6500);progress(value);if(value<1)frame=requestAnimationFrame(tick);else phase('arrived')}
 frame=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(frame)
 },[stage])
 const [fiction,setFiction]=useState(false)
 const show=(s:string,stories=false)=>{search('');setFiction(stories);open(s)}
 function launch(){progress(0);setSaved(false);setSaveError(false);phase('travel')}
 function goBack(){history({t,q,legs:prior.legs+1});A(b);B(a);launch()}
 function again(){history({t:0,q:0,legs:0});A(b);B(a);phase('plan');progress(0);show('to')}
 const [endpoint,setEndpoint]=useState<'from'|'to'>('to')
 const pass=useRef<SVGSVGElement>(null)
 const [saveError,setSaveError]=useState(false)
 useEffect(()=>{window.scrollTo(0,0)},[stage])
 function selectStar(s:Station){
   if(endpoint==='to'&&s===a){setEndpoint('from');return}
   if(endpoint==='from'&&s===b){setEndpoint('to');return}
   if(endpoint==='from')A(s);else B(s)
 }
 function swap(){A(b);B(a);open('')}
 function row(s:Station,side:'from'|'to'){
   const label=side==='from'?'出发地':'目的地'
   return <div className="form-row">
     <button className="endpoint" aria-pressed={side===endpoint} aria-label={'在星图上选择'+label} onClick={()=>setEndpoint(side)}>{label}{side===endpoint&&<small>星图选点</small>}</button>
     <button className="picker" aria-label={'选择'+label+'，'+s.name} onClick={()=>{setEndpoint(side);show(side,Boolean(s.story))}}>{s.story&&<small>虚构</small>}{s.name}<span className="chevron"/></button>
   </div>
 }
 async function download(){
   if(!pass.current)return
   try{await saveTicket(pass.current,'RELATIVE-'+a.code+'-'+b.code+'-'+year+'.png');setSaved(true);setSaveError(false)}
   catch{setSaveError(true)}
 }
 const choices=stations.filter(s=>s!==(modal==='from'?b:a)&&(query.trim()?[s.name,s.en,s.code,s.story].join(' ').toLowerCase().includes(query.trim().toLowerCase()):Boolean(s.story)===fiction))
 return <main className={'experience '+stage}>
   <header className="mast"><span className="brand">RELATIVE.</span>
   {stage==='plan'?<button className="date" aria-label="出发日期 2186年1月1日，设置航速" onClick={()=>open('settings')}>2186.01.01</button>:
    stage==='travel'?<button className="menu" aria-label="科学原理" onClick={()=>open('science')}><i/><i/></button>:<span className="imprint">相对时间旅行　—</span>}</header>
   {stage==='plan'&&<>
     <section className="intro"><h1>下一站，未来。</h1><p>选择你的航线，看看当你抵达时，<br/>故乡已经过去多久。</p></section>
     <div className="chart-wrap">
     <button className="fiction-link" onClick={()=>show(endpoint,true)}>✧ 科幻航站</button>
     <MapChart a={a} b={b} distance={result.distance} selectingFrom={endpoint==='from'} pick={selectStar}/></div>
     <div className="form">{row(a,'from')}{row(b,'to')}
     <label className="form-row age">年龄 <span>（选填）</span><input inputMode="numeric" type="text" pattern="[0-9]*" aria-label="出发时年龄（选填）" placeholder="请输入年龄" value={age} onChange={e=>{const v=e.target.value;if(v===''||(/^\d{1,3}$/.test(v)&&+v<=150))setAge(v)}}/></label></div>
     <button className="pill primary launch" onClick={launch}>启航 <Arrow/></button>
     <div className="science-link"><button onClick={()=>open('science')}>科学原理 ↗</button></div>
   </>}
   {stage==='travel'&&<>
     <section className="flight-title"><h1>航行中</h1><i/><div><p>{a.name} → {b.name}</p><small>{a.story||b.story?'模拟距离':'距离'} {result.distance.toFixed(2)} 光年 · 航速 {beta}c</small></div></section>
     <JourneyScene progress={p}/>
     <div className="clocks">{[['你的时间','舰载固有时间',q],['出发地时间','共同参考系',t]].map(([name,note,value])=><div className="clock" key={name}><div>{name}<small>（{note}）</small></div><strong className={Number(value)>=10000?'long-time':undefined}>{Number(value).toFixed(2).padStart(5,'0')}</strong><span>年</span></div>)}</div>
     <div className="progress"><progress aria-label="航行进度" value={p} max={1}/><span>{Math.floor(p*100)}%</span></div>
     <div className="delta">时间差　{gap.toFixed(2)} 年</div>
     <button className="pill outline skip" onClick={()=>{progress(1);phase('arrived')}}>跳过动画</button>
   </>}
   {stage==='arrived'&&<>
     <div className="arrival-sky" aria-hidden="true"><Sky/></div>
     <svg className="arrival-arc" viewBox="0 0 400 120" aria-hidden="true"><path d="M-25 145Q188-40 414 25" fill="none" stroke="#91918c" strokeWidth=".65"/><path d="m262 5 1.4 5.7 5.7 1.3-5.7 1.4L262 19l-1.4-5.6-5.6-1.4 5.6-1.3Z" fill="#eee"/></svg>
     <Ticket ref={pass} from={a} to={b} proper={q} coordinate={t} distance={result.distance*(prior.legs+1)} year={year} beta={beta} legs={prior.legs+1} age={age}/>
     <div className="actions"><button className="pill outline" onClick={download}><Download/>{saved?'再次保存':'保存票根'}</button><button className="pill primary" onClick={()=>{setEndpoint('to');again()}}>再次启航 <Arrow/></button></div>
     {saveError&&<p role="alert">图片生成失败，请重试。</p>}
     <div className="return"><button onClick={goBack}>返回出发地 ↩</button></div>
     <div className="horizon" aria-hidden="true"/>
   </>}
   {['from','to'].includes(modal)&&<Modal title={'选择'+(modal==='from'?'出发地':'目的地')} close={()=>open('')}>
     <input className="search" autoFocus placeholder="搜索星名或作品名" aria-label="搜索航站" value={query} onChange={e=>search(e.target.value)}/>
     <div className="catalog">{[false,true].map(stories=><button key={String(stories)} aria-pressed={!query&&stories===fiction} onClick={()=>{setFiction(stories);search('')}}>{stories?'科幻航站':'真实星空'} · {stations.filter(s=>Boolean(s.story)===stories).length}</button>)}</div>
     {choices.some(s=>s.story)&&<p className="simulation">科幻航站采用虚构坐标，航行时间按相对论计算。</p>}
     <div className="options" key={String(fiction)+query}>{choices.map(s=><button key={s.code} onClick={()=>{modal==='from'?A(s):B(s);open('')}}><span>{s.name}{!s.story&&<small>{voyage(modal==='from'?b:a,s,beta).distance.toFixed(2)} 光年</small>}{s.story&&<><small>《{s.story}》</small><em>{s.description}</em></>}</span>{s===(modal==='from'?a:b)&&<span>✓</span>}</button>)}{choices.length===0&&<p>没有找到匹配的航站。</p>}</div>
     <div className="pick-actions"><button onClick={()=>open('')}>在星图上选择 ↗</button><button onClick={swap}>交换起终点 ⇄</button></div>
   </Modal>}
   {modal==='settings'&&<Modal title="航行设置" close={()=>open('')}><p>出发日期　2186 年 1 月 1 日</p><label className="speed">巡航速度<select aria-label="巡航速度" value={beta} onChange={e=>speed(+e.target.value)}>{[.5,.9,.99,.999,.9999].map(v=><option key={v} value={v}>{v} c</option>)}</select></label><button className="pill primary" onClick={()=>open('')}>完成</button></Modal>}
 {modal==='science'&&<Modal title="科学原理" close={()=>open('')}><p>2186 年的航站与航行体验属于虚构设定。两只时钟的差异遵循狭义相对论。</p><h3>同一段旅程，两种时间</h3><pre>β = v / c　　γ = 1 / √(1 − β²)<br/>出发地 t = 距离 / β<br/>旅行者 τ = t / γ　　时间差 = t − τ</pre><p>距离用光年，时间用年。所有航站在模型中共同静止，参考时钟显示该参考系的坐标时间。光信号传播延迟、引力、恒星运动和加减速过程均忽略。返航在折返点瞬时转向，逐段累加固有时间。</p><h3>航站与距离</h3><p>使用 Hipparcos 新归算星表的赤经、赤纬与视差（历元 J1991.25），以 1000 / 视差（毫角秒）求得秒差距。地球近似位于太阳系原点。由各星赤经、赤纬和日心距离得到三维位置，再计算两站直线距离。星图为便于点选的示意图。</p><p>科幻航站的位置由本模拟设定，跨作品航线也共用同一套虚构空间坐标。三体星设在南门二附近。作品中的特殊引力和时间效应均忽略。</p><p>航行背景采用 ESO/S. Brunier 的银河实拍全景，画面经黑白处理与裁切。</p><div className="sources"><a href="https://www.eso.org/public/images/eso0932a/" target="_blank" rel="noreferrer">银河摄影原图 ↗</a><a href="https://heasarc.gsfc.nasa.gov/W3Browse/all/hipnewcat.html" target="_blank" rel="noreferrer">Hipparcos 星表 ↗</a><a href="https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation" target="_blank" rel="noreferrer">OpenStax 时间膨胀 ↗</a><a href="https://imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html" target="_blank" rel="noreferrer">NASA 恒星距离 ↗</a></div>{stage==='plan'&&<button className="setting-link" onClick={()=>open('settings')}>调整巡航速度　{beta} c ↗</button>}</Modal>}
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
