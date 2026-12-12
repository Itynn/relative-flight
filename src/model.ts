// HEASARC HIPNEWCAT, ICRS positions at epoch J1991.25. RA/Dec in degrees, parallax in mas.
const lightYears = (parallaxMas:number) => 3261.563777167433 / parallaxMas
// The map layout is a separate schematic and never enters the distance calculation.
export const stations = [
  {name:'地球', en:'Earth', code:'SOL', ra:0, dec:0, ly:0, x:24, y:68},
  {name:'织女星', en:'Vega', code:'VEG', hip:91262, ra:279.2341082, dec:38.7829933, ly:lightYears(130.23), x:74, y:35},
  {name:'天狼星', en:'Sirius', code:'SIR', hip:32349, ra:101.2885411, dec:-16.7131431, ly:lightYears(379.21), x:39, y:29},
  {name:'南门二', en:'Alpha Centauri A', code:'ACA', hip:71683, ra:219.9204081, dec:-60.8351452, ly:lightYears(754.81), x:13, y:40},
  {name:'南河三', en:'Procyon', code:'PRO', hip:37279, ra:114.8272420, dec:5.2275076, ly:lightYears(284.56), x:53, y:72},
  {name:'大角星', en:'Arcturus', code:'ARC', hip:69673, ra:213.9181141, dec:19.1872705, ly:lightYears(88.83), x:87, y:62},
  {name:'牛郎星', en:'Altair', code:'ALT', hip:97649, ra:297.6945082, dec:8.8673847, ly:lightYears(194.95), x:63, y:18},
  {name:'巴纳德星', en:"Barnard's Star", code:'BAR', hip:87937, ra:269.4540226, dec:4.6682878, ly:lightYears(548.31), x:40, y:87},
  {name:'北河三', en:'Pollux', code:'POL', hip:37826, ra:116.3306829, dec:28.0263102, ly:lightYears(96.54), x:85, y:85},
  {name:'北极星', en:'Polaris', code:'NTH', hip:11767, ra:37.9461430, dec:89.2641378, ly:lightYears(7.54), x:20, y:18},
]
export type Station = typeof stations[number]
export function point(s:Station) {
  const a = s.ra * Math.PI/180, d = s.dec * Math.PI/180
  return [s.ly*Math.cos(d)*Math.cos(a), s.ly*Math.cos(d)*Math.sin(a), s.ly*Math.sin(d)]
}
export function voyage(a:Station,b:Station,beta:number) {
  if (!(beta>0 && beta<1) || a===b) throw new RangeError('请选择不同航站和有效亚光速')
  const dest = point(b)
  const distance = Math.hypot(...point(a).map((v,i)=>v-dest[i]))
  const coordinate=distance/beta, proper=coordinate*Math.sqrt((1-beta)*(1+beta))
  return {distance, coordinate, proper, gap:coordinate-proper}
}
export const yearAt=(years:number)=>new Date(Date.UTC(2186,0,1)+years*365.25*86400000).getUTCFullYear()
