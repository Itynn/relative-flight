// HEASARC HIPNEWCAT, ICRS positions at epoch J1991.25. RA/Dec in degrees, parallax in mas.
const lightYears = (parallaxMas:number) => 3261.563777167433 / parallaxMas
// The map layout is a separate schematic and never enters the distance calculation.
export type Station = {
  name:string; en:string; code:string; hip?:number
  ra:number; dec:number; ly:number
  story?:string; description?:string
}
export const stations:Station[] = [
  {name:'地球', en:'Earth', code:'SOL', ra:0, dec:0, ly:0},
  {name:'织女星', en:'Vega', code:'VEG', hip:91262, ra:279.2341082, dec:38.7829933, ly:lightYears(130.23)},
  {name:'天狼星', en:'Sirius', code:'SIR', hip:32349, ra:101.2885411, dec:-16.7131431, ly:lightYears(379.21)},
  {name:'南门二', en:'Alpha Centauri A', code:'ACA', hip:71683, ra:219.9204081, dec:-60.8351452, ly:lightYears(754.81)},
  {name:'南河三', en:'Procyon', code:'PRO', hip:37279, ra:114.8272420, dec:5.2275076, ly:lightYears(284.56)},
  {name:'大角星', en:'Arcturus', code:'ARC', hip:69673, ra:213.9181141, dec:19.1872705, ly:lightYears(88.83)},
  {name:'牛郎星', en:'Altair', code:'ALT', hip:97649, ra:297.6945082, dec:8.8673847, ly:lightYears(194.95)},
  {name:'巴纳德星', en:"Barnard's Star", code:'BAR', hip:87937, ra:269.4540226, dec:4.6682878, ly:lightYears(548.31)},
  {name:'北河三', en:'Pollux', code:'POL', hip:37826, ra:116.3306829, dec:28.0263102, ly:lightYears(96.54)},
  {name:'北极星', en:'Polaris', code:'NTH', hip:11767, ra:37.9461430, dec:89.2641378, ly:lightYears(7.54)},
  {name:'比邻星', en:'Proxima Centauri', code:'PRX', hip:70890, ra:217.4489474, dec:-62.6813519, ly:lightYears(771.64)},
  {name:'天苑四', en:'Epsilon Eridani', code:'ERI', hip:16537, ra:53.2350902, dec:-9.4583060, ly:lightYears(310.94)},
  {name:'印第安座ε', en:'Epsilon Indi', code:'IND', hip:108870, ra:330.8226648, dec:-56.7798058, ly:lightYears(276.06)},
  {name:'天仓五', en:'Tau Ceti', code:'TAU', hip:8102, ra:26.0213646, dec:-15.9395557, ly:lightYears(273.96)},
  {name:'北落师门', en:'Fomalhaut', code:'FOM', hip:113368, ra:344.4117730, dec:-29.6218368, ly:lightYears(129.81)},
  {name:'毕宿五', en:'Aldebaran', code:'ALD', hip:21421, ra:68.9800019, dec:16.5097616, ly:lightYears(48.94)},
  {name:'轩辕十四', en:'Regulus', code:'REG', hip:49669, ra:152.0935804, dec:11.9671952, ly:lightYears(41.13)},
  {name:'角宿一', en:'Spica', code:'SPI', hip:65474, ra:201.2983523, dec:-11.1612449, ly:lightYears(13.06)},
  {name:'老人星', en:'Canopus', code:'CAN', hip:30438, ra:95.9878779, dec:-52.6957179, ly:lightYears(10.55)},
  {name:'十字架二', en:'Acrux', code:'ACR', hip:60718, ra:186.6497559, dec:-63.0990567, ly:lightYears(10.13)},
  {name:'马腹一', en:'Hadar', code:'HAD', hip:68702, ra:210.9560192, dec:-60.3729789, ly:lightYears(8.32)},
  {name:'尾宿八', en:'Shaula', code:'SHA', hip:85927, ra:263.4021932, dec:-37.1037487, ly:lightYears(5.71)},
  {name:'参宿七', en:'Rigel', code:'RIG', hip:24436, ra:78.6344639, dec:-8.2016396, ly:lightYears(3.78)},
  {name:'天津四', en:'Deneb', code:'DEN', hip:102098, ra:310.3579728, dec:45.2803343, ly:lightYears(2.31)},
  // Fictional coordinates chosen for this simulation, in degrees and light years.
  {name:'三体星', en:'Trisolaris', code:'TRI', story:'三体', description:'三颗太阳下，下一次恒纪元还有多久？', ra:218, dec:-59, ly:4.2},
  {name:'蓝星', en:'Planet Blue', code:'BLU', story:'三体', description:'降落在蓝色海岸，等一封迟到的信。', ra:78, dec:15, ly:286},
  {name:'川陀', en:'Trantor', code:'TRA', story:'银河帝国 · 基地', description:'穿过金属穹顶，去帝国首都看一次日落。', ra:266.4, dec:-29, ly:26000},
  {name:'端点星', en:'Terminus', code:'TER', story:'银河帝国 · 基地', description:'在银河边缘，参与编写一部百科全书。', ra:89, dec:27, ly:23000},
  {name:'厄拉科斯', en:'Arrakis', code:'ARR', story:'沙丘', description:'趁沙暴来临前，沿着香料的气味着陆。', ra:137, dec:32, ly:310},
  {name:'索拉里斯', en:'Solaris', code:'SOS', story:'索拉里斯星', description:'这里的海洋，可能还记得你的梦。', ra:331, dec:-22, ly:59},
  {name:'米勒星', en:'Miller', code:'MIL', story:'星际穿越', description:'浪头越过地平线时，记得回到飞船。', ra:188, dec:41, ly:1200},
  {name:'曼恩星', en:'Mann', code:'MAN', story:'星际穿越', description:'冰云之下，一盏信标还亮着。', ra:182, dec:44, ly:1203},
  {name:'埃德蒙斯星', en:'Edmunds', code:'EDM', story:'星际穿越', description:'在遥远的营地，为新家点亮第一盏灯。', ra:184, dec:42, ly:1210},
  {name:'潘多拉', en:'Pandora', code:'PAN', story:'阿凡达', description:'夜幕降临，脚下的森林开始发光。', ra:220, dec:-60, ly:4.37},
  {name:'塔图因', en:'Tatooine', code:'TAT', story:'星球大战', description:'挑一座沙丘，等两次日落。', ra:40, dec:-12, ly:17200},
  {name:'纳布', en:'Naboo', code:'NAB', story:'星球大战', description:'从湖区出发，潜入水下城市。', ra:46, dec:-19, ly:15600},
  {name:'霍斯', en:'Hoth', code:'HOT', story:'星球大战', description:'穿过冰原，寻找雪地里的旧基地。', ra:26, dec:6, ly:21000},
  {name:'火神星', en:'Vulcan', code:'VUL', story:'星际迷航', description:'在红色山脊上练习一次心灵融合。', ra:62, dec:-8, ly:16.5},
  {name:'瑞沙', en:'Risa', code:'RIS', story:'星际迷航', description:'把舰桥交给副手，去海边休个假。', ra:76, dec:19, ly:90},
  {name:'卡拉丹', en:'Caladan', code:'CAL', story:'沙丘', description:'在海崖上听雨，明天就要去沙漠了。', ra:123, dec:24, ly:203},
  {name:'盖娅', en:'Gaia', code:'GAI', story:'银河帝国 · 基地', description:'试着和一整颗星球打个招呼。', ra:251, dec:-20, ly:16000},
  {name:'奥罗拉', en:'Aurora', code:'AUR', story:'银河帝国 · 机器人', description:'漫步在机器人照料的花园里。', ra:17, dec:-5, ly:12},
  {name:'马格拉西亚', en:'Magrathea', code:'MAG', story:'银河系漫游指南', description:'去行星工厂，定制一段海岸线。', ra:194, dec:32, ly:42000},
  {name:'赛博坦', en:'Cybertron', code:'CYB', story:'变形金刚', description:'金属城市深处，传来齿轮转动的声音。', ra:96, dec:-30, ly:8500},
]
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
// Gregorian dates repeat every 400 years. Reduce long trips before applying Date's range limit.
export function yearAt(years:number){
  const days=years*365.25
  const cycles=Math.floor(days/146097)
  return cycles*400+new Date(Date.UTC(2186,0,1)+(days%146097)*86400000).getUTCFullYear()
}
