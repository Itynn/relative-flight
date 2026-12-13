import {forwardRef} from 'react'
import {stations,type Station} from './model'

type TicketProps={
 from:Station; to:Station; proper:number; coordinate:number; distance:number;
 beta:number; year:number; legs:number; age:string
}
const ink='#f2f1ed'
const fonts='"Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif'

export const Ticket=forwardRef<SVGSVGElement,TicketProps>(function Ticket(props,ref){
 const {from,to,proper,coordinate,distance,beta,year,age,legs}=props
 const extra=age?28:0, height=510+extra
 const flight=String(stations.indexOf(from)*stations.length+stations.indexOf(to)+1).padStart(2,'0')
 const values=[
   ['你的时间','舰载固有时间',proper],
   ['故乡时间','共同参考系',coordinate],
   ['时间差','故乡 − 你',coordinate-proper],
 ] as const
 let barcodeX=39
 const barcode=Array.from({length:90},(_,i)=>{
   const width=1+(i*13+Number(flight)*(i%3))%4
   const x=barcodeX
   barcodeX+=width+1+(i*7%3)
   return <rect key={i} x={x} y={451+extra} width={width} height="20"/>
 })
 return <svg className="ticket" ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox={'0 0 356 '+height} role="img" aria-labelledby="pass-title pass-desc" fontFamily={fonts} fill={ink} fontWeight="400">
 <title id="pass-title">已抵达{to.name}，星际航行票根</title>
 <desc id="pass-desc">{from.name}至{to.name}，{legs}段航程累计。你的时间{proper.toFixed(2)}年，故乡时间{coordinate.toFixed(2)}年，时间差{(coordinate-proper).toFixed(2)}年。抵达年份{year}。</desc>
 <path d={`M20 2H336Q354 2 354 20V162C334 165 334 193 354 196V${height-21}Q354 ${height-2} 334 ${height-2}H22Q2 ${height-2} 2 ${height-22}V196C22 193 22 165 2 162V22Q2 2 22 2Z`} fill="#0a0a0a" stroke={ink} strokeWidth="1.1"/>
 <text x="27" y="34" fontSize="14" letterSpacing="3">已抵达</text>
 <text x="25" y="78" fontSize={to.name.length>4?30:to.name.length>3?34:40} letterSpacing="2">{to.name}</text>
 <path d="M240 26v54M24 96h308" fill="none" stroke="#a6a6a3" strokeWidth=".75"/>
 <text x="252" y="39" fontSize="10" letterSpacing="1.5">航班号</text>
 <text x="252" y="58" fontSize="11" letterSpacing=".5">R-2186-{flight}</text>
 <g stroke={ink} strokeWidth=".9" fill="none"><path d="M61 129Q178 91 295 129"/><circle cx="55" cy="130" r="4.6"/><circle cx="301" cy="130" r="4.6" fill={ink}/></g>
 <path d="m177 106 8 4-8 4Z" fill={ink}/>
 <g fontSize="13" textAnchor="middle" letterSpacing="1"><text x="55" y="154">{from.name}</text><text x="301" y="154">{to.name}</text></g>
 {values.map(([label,note,n],i)=>{
   const y=173+58*i
   return <g key={label}><path d={'M29 '+y+'h298'} stroke="#aaa" strokeWidth=".7"/>
   <text x="34" y={y+31} fontSize="18">{label}</text><text x="34" y={y+47} fontSize="9.5" fill="#c2c1bd" letterSpacing="1">（{note}）</text>
   <text textAnchor="end" x="292" y={y+46} fontSize={n>=100000?28:n>=10000?31:n>=1000?35:45} fontWeight="350" letterSpacing="-1.9">{n.toFixed(2)}</text><text x="300" y={y+43} fontSize="18">年</text></g>
 })}
 <g stroke="#aaa" strokeWidth=".75"><path d="M26 348h304M122 362v32M233 362v32"/></g>
 <g fontSize="10" letterSpacing=".8"><text x="31" y="370">出发年份</text><text x="142" y="370">抵达年份</text><text x="251" y="370">{legs>1?'累计距离':'航行距离'}</text></g>
 <g fontSize="17"><text x="31" y="393">2186 <tspan fontSize="12">年</tspan></text><text x="142" y="393">{year} <tspan fontSize="12">年</tspan></text><text x="251" y="393" fontSize={distance>=10000?11:distance>=1000?14:17}>{distance.toFixed(2)} <tspan fontSize="10">光年</tspan></text></g>
 <text x="178" y="418" textAnchor="middle" fill="#cecdc8" fontSize="10.3" letterSpacing=".65">{legs>1?legs+' 段累计　·　':''}航行速度 {beta} c　 |　 洛伦兹因子 γ = {(1/Math.sqrt(1-beta*beta)).toFixed(2)}</text>
 {age&&<text x="178" y="443" textAnchor="middle" fontSize="12">你 {(Number(age)+proper).toFixed(2)} 岁　 /　 同龄人 {(Number(age)+coordinate).toFixed(2)} 岁</text>}
 <path d={'M26 '+(434+extra)+'h304'} stroke="#aaa" strokeWidth=".8"/>
 <g transform={`translate(39 0) scale(${278/(barcodeX-39)} 1) translate(-39 0)`}>{barcode}</g>
 <text x="178" y={490+extra} textAnchor="middle" fontSize="10" letterSpacing="4">{from.story||to.story?'科幻航线 · 虚构坐标':'相对论航行模拟'}</text>
 </svg>
})
