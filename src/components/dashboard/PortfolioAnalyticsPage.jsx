import { useMemo, useState } from 'react'
import styled from 'styled-components'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity, ArrowDownRight, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, CircleDollarSign, Gauge, Layers3, Search, ShieldAlert, SlidersHorizontal, Users } from 'lucide-react'
import DashboardShell from './DashboardShell.jsx'

const Page=styled.div`max-width:1320px;margin:auto`
const Header=styled.header`display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:22px;h1{font-size:34px;line-height:1.1;margin:0 0 8px;color:#191919}p{font-size:13px;color:#77736E;margin:0;max-width:700px;line-height:1.55}@media(max-width:760px){align-items:flex-start;flex-direction:column}`
const Demo=styled.span`display:inline-flex;align-items:center;gap:6px;font-size:9px;font-weight:800;letter-spacing:.1em;color:#A66A16;background:#FFF2D7;border:1px solid #E9CF98;padding:6px 9px;border-radius:20px;white-space:nowrap`
const Toolbar=styled.div`display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap`
const ViewTabs=styled.div`display:flex;padding:3px;background:#EBE7E0;border-radius:9px`
const Tab=styled.button`border:0;border-radius:7px;padding:8px 13px;background:${p=>p.$active?'#191919':'transparent'};color:${p=>p.$active?'#fff':'#77736E'};font-size:11px;font-weight:700`
const Filters=styled.div`display:flex;gap:8px;flex-wrap:wrap`
const Control=styled.label`height:38px;display:flex;align-items:center;gap:7px;border:1px solid #E6E1D9;border-radius:8px;background:#fff;padding:0 10px;color:#77736E;font-size:10px;input,select{border:0;outline:0;background:none;color:#191919;font-size:11px;min-width:0}`
const Select=styled.select`height:38px;border:1px solid #E6E1D9;border-radius:8px;background:#fff;padding:0 10px;color:#191919;font-size:11px`
const Card=styled.section`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:20px;box-shadow:0 7px 22px rgba(25,25,25,.035);min-width:0`
const KpiGrid=styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;@media(max-width:1050px){grid-template-columns:repeat(2,1fr)}@media(max-width:620px){grid-template-columns:1fr}`
const Kpi=styled(Card)`padding:18px;position:relative;overflow:hidden`
const KpiTop=styled.div`display:flex;justify-content:space-between;align-items:flex-start;gap:10px`
const KpiLabel=styled.div`font-size:10px;color:#77736E;font-weight:700;text-transform:uppercase;letter-spacing:.08em`
const Icon=styled.div`width:32px;height:32px;border-radius:8px;background:${p=>p.$bg};color:${p=>p.$color};display:grid;place-items:center`
const KpiValue=styled.strong`display:block;font-size:30px;line-height:1;margin-top:14px;color:#191919;letter-spacing:-.03em`
const KpiDesc=styled.span`display:block;font-size:10px;color:#77736E;margin-top:8px`
const Change=styled.span`display:inline-flex;align-items:center;gap:3px;margin-top:10px;font-size:10px;font-weight:800;color:${p=>p.$down?'#D94B45':'#27966B'}`
const SparkWrap=styled.div`position:absolute;right:14px;bottom:14px;width:92px;height:36px;opacity:.85`
const Grid=styled.div`display:grid;grid-template-columns:${p=>p.$cols||'1fr 1fr'};gap:16px;margin-bottom:16px;@media(max-width:900px){grid-template-columns:1fr}`
const CardHead=styled.div`display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:14px;h2{font-size:15px;margin:0 0 5px;color:#191919}p{font-size:10px;color:#77736E;margin:0}`
const Chart=styled.div`height:${p=>p.$height||270}px`
const Legend=styled.div`display:flex;flex-wrap:wrap;gap:12px;margin-top:10px`
const LegendItem=styled.div`font-size:10px;color:#77736E;display:flex;align-items:center;gap:6px`
const Dot=styled.span`width:8px;height:8px;border-radius:2px;background:${p=>p.$color}`
const RiskGrid=styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px;@media(max-width:620px){grid-template-columns:1fr}`
const RiskItem=styled.div`border:1px solid #E6E1D9;border-left:3px solid ${p=>p.$color};border-radius:9px;padding:13px;background:#FAF8F4`
const RiskName=styled.div`font-size:11px;font-weight:800;color:${p=>p.$color};margin-bottom:7px`
const RiskValue=styled.strong`display:block;font-size:21px;color:#191919`
const RiskCount=styled.span`display:block;font-size:10px;color:#77736E;margin-top:4px`
const TableCard=styled(Card)`padding:0;overflow:hidden`
const TableToolbar=styled.div`display:flex;justify-content:space-between;align-items:center;gap:10px;padding:17px 20px;border-bottom:1px solid #E6E1D9;flex-wrap:wrap`
const SearchBox=styled.label`height:38px;width:260px;display:flex;align-items:center;gap:8px;border:1px solid #E6E1D9;border-radius:8px;padding:0 10px;color:#77736E;input{border:0;outline:0;width:100%;background:none;color:#191919;font-size:11px}@media(max-width:620px){width:100%}`
const TableWrap=styled.div`overflow-x:auto`
const Table=styled.table`width:100%;border-collapse:collapse;font-size:11px;min-width:900px;th{text-align:left;color:#77736E;font-size:9px;text-transform:uppercase;letter-spacing:.06em;padding:12px 16px;border-bottom:1px solid #E6E1D9;background:#FAF8F4;cursor:pointer}td{padding:14px 16px;border-bottom:1px solid #EFEBE5;color:#77736E}tbody tr:hover{background:#FAF8F4}tbody tr:last-child td{border:0}`
const Badge=styled.span`display:inline-flex;padding:5px 8px;border-radius:20px;font-size:9px;font-weight:800;color:${p=>p.$color};background:${p=>p.$bg}`
const Pagination=styled.div`display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-top:1px solid #E6E1D9;font-size:10px;color:#77736E`
const PageButton=styled.button`width:32px;height:32px;border:1px solid #E6E1D9;border-radius:7px;background:#fff;color:#191919;display:grid;place-items:center;&:disabled{opacity:.35;cursor:not-allowed}`
const Empty=styled.div`padding:26px;text-align:center;color:#77736E;font-size:11px`
const TooltipBox=styled.div`background:#191919;border:1px solid #343434;border-radius:8px;padding:9px 11px;box-shadow:0 10px 26px rgba(25,25,25,.25)`
const TooltipTitle=styled.div`font-size:10px;font-weight:800;color:#fff;margin-bottom:4px`
const TooltipText=styled.div`font-size:9px;color:#A1ADA3;line-height:1.45`

const COLORS={low:'#27966B',medium:'#E6A23C',high:'#D94B45',orange:'#E76F35',charcoal:'#191919',muted:'#77736E'}
const monthData=[
 {m:'Jan',growth:78.2,repay:91.8,default:3.1,approved:84,rejected:16},{m:'Feb',growth:79.1,repay:92.1,default:3.0,approved:86,rejected:14},
 {m:'Mar',growth:80.4,repay:92.8,default:2.9,approved:82,rejected:18},{m:'Apr',growth:81.2,repay:93.1,default:2.8,approved:88,rejected:12},
 {m:'May',growth:82.5,repay:93.6,default:2.7,approved:89,rejected:11},{m:'Jun',growth:81.8,repay:93.2,default:2.8,approved:85,rejected:15},
 {m:'Jul',growth:83.1,repay:93.9,default:2.6,approved:91,rejected:9},{m:'Aug',growth:84.0,repay:94.2,default:2.5,approved:90,rejected:10},
 {m:'Sep',growth:83.6,repay:94.0,default:2.6,approved:87,rejected:13},{m:'Oct',growth:84.8,repay:94.5,default:2.4,approved:92,rejected:8},
 {m:'Nov',growth:85.3,repay:94.7,default:2.3,approved:93,rejected:7},{m:'Dec',growth:84.6,repay:94.1,default:2.4,approved:90,rejected:10}
]
const riskData=[{name:'Low Risk',key:'low',value:42,count:524,color:COLORS.low},{name:'Medium Risk',key:'medium',value:35,count:437,color:COLORS.medium},{name:'High Risk',key:'high',value:23,count:287,color:COLORS.high}]
const loanData=[{name:'Personal',value:26,color:'#191919'},{name:'Business',value:24,color:'#E76F35'},{name:'Home',value:18,color:'#27966B'},{name:'Vehicle',value:17,color:'#E6A23C'},{name:'Education',value:15,color:'#77736E'}]
const creditData=[{range:'300–499',value:8},{range:'500–599',value:14},{range:'600–699',value:23},{range:'700–799',value:34},{range:'800–850',value:21}]
const repaymentData=[{name:'On-time',value:68,color:'#27966B'},{name:'Delayed',value:21,color:'#E6A23C'},{name:'Partial',value:7,color:'#E76F35'},{name:'Missed',value:4,color:'#D94B45'}]
const activity=[
 {id:'LS-1001',name:'Aarav Sharma',score:782,amount:1200000,risk:'High',status:'Delayed',date:'2026-12-14'},
 {id:'LS-1002',name:'Meera Iyer',score:741,amount:850000,risk:'Medium',status:'On-time',date:'2026-12-11'},
 {id:'LS-1003',name:'Rohan Kapoor',score:816,amount:1800000,risk:'Low',status:'On-time',date:'2026-12-10'},
 {id:'LS-1004',name:'Nisha Patel',score:695,amount:1500000,risk:'High',status:'Partial',date:'2026-12-09'},
 {id:'LS-1005',name:'Kabir Singh',score:618,amount:650000,risk:'High',status:'Missed',date:'2026-12-08'},
 {id:'LS-1006',name:'Ishita Rao',score:765,amount:950000,risk:'Low',status:'On-time',date:'2026-11-28'},
 {id:'LS-1007',name:'Dev Malhotra',score:704,amount:1100000,risk:'Medium',status:'Delayed',date:'2026-11-24'},
 {id:'LS-1008',name:'Zoya Khan',score:825,amount:2200000,risk:'Low',status:'On-time',date:'2026-11-19'},
 {id:'LS-1009',name:'Vihaan Gupta',score:671,amount:780000,risk:'Medium',status:'On-time',date:'2026-10-30'},
 {id:'LS-1010',name:'Anaya Bose',score:638,amount:560000,risk:'High',status:'Delayed',date:'2026-10-18'},
 {id:'LS-1011',name:'Reyansh Joshi',score:792,amount:1350000,risk:'Low',status:'On-time',date:'2026-09-22'},
 {id:'LS-1012',name:'Tara Menon',score:728,amount:900000,risk:'Medium',status:'Partial',date:'2026-09-12'}
]

function ChartTooltip({active,payload,label}){
 if(!active||!payload?.length)return null
 return <TooltipBox><TooltipTitle>{label||payload[0]?.name}</TooltipTitle>{payload.map((p,i)=><TooltipText key={i}>{p.name}: {typeof p.value==='number'?p.value.toLocaleString():p.value}{p.name==='Portfolio Growth'?' Cr':''}{p.name==='Repayment Performance'||p.name==='Default Rate'?'%':''}</TooltipText>)}</TooltipBox>
}
function SparkChart({data,color}){
 return <ResponsiveContainer width="100%" height="100%"><AreaChart data={data.map((v,i)=>({i,v}))}><defs><linearGradient id={'spark'+color.replace('#','')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".25"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs><Area type="monotone" dataKey="v" stroke={color} fill={'url(#spark'+color.replace('#','')+')'} strokeWidth={2} dot={false} isAnimationActive/></AreaChart></ResponsiveContainer>
}
function KpiCard({label,value,desc,change,down,icon:IconType,bg,color,spark}){
 return <Kpi><KpiTop><KpiLabel>{label}</KpiLabel><Icon $bg={bg} $color={color}><IconType size={16}/></Icon></KpiTop><KpiValue>{value}</KpiValue><KpiDesc>{desc}</KpiDesc><Change $down={down}>{down?<ArrowDownRight size={12}/>:<ArrowUpRight size={12}/>} {change} vs previous period</Change><SparkWrap><SparkChart data={spark} color={color}/></SparkWrap></Kpi>
}
function ChartCard({title,sub,children,legend}){
 return <Card><CardHead><div><h2>{title}</h2><p>{sub}</p></div></CardHead>{children}{legend&&<Legend>{legend}</Legend>}</Card>
}

export default function PortfolioAnalyticsPage({borrowers=[]}){
 const [view,setView]=useState('Overview'),[risk,setRisk]=useState('All'),[start,setStart]=useState('2026-01-01'),[end,setEnd]=useState('2026-12-31'),[query,setQuery]=useState(''),[status,setStatus]=useState('All'),[sort,setSort]=useState('date'),[dir,setDir]=useState('desc'),[page,setPage]=useState(1)
 const pageSize=5
 const filteredMonths=useMemo(()=>monthData.filter(x=>{const d=new Date('2026-'+String(monthData.indexOf(x)+1).padStart(2,'0')+'-01');return d>=new Date(start)&&d<=new Date(end)}),[start,end])
 const riskFactor=risk==='All'?1:risk==='Low'?0.42:risk==='Medium'?0.35:0.23
 const kpis=[
  ['Total Portfolio Value','₹84.6Cr','Illustrative portfolio exposure','+4.8%',false,CircleDollarSign,'#EEE9E2','#77736E',[78,79,80,81,82,84]],
  ['Total Loans','1,248','Illustrative active loan accounts','+6.2%',false,Layers3,'#FBE4DA','#E76F35',[1100,1140,1180,1210,1230,1248]],
  ['Average Credit Score','718','Illustrative portfolio average','+1.9%',false,Gauge,'#E8F4EE','#27966B',[692,698,704,710,714,718]],
  ['Portfolio at Risk','8.7%','Illustrative 30+ day overdue','-0.6%',true,ShieldAlert,'#FFF2D7','#E6A23C',[10.2,9.8,9.5,9.2,9.0,8.7]],
  ['Default Rate','2.4%','Illustrative annualized default','-0.2%',true,Activity,'#FBE8E7','#D94B45',[3.1,3.0,2.8,2.7,2.5,2.4]],
  ['Repayment Performance','94.1%','Illustrative on-time and partial','+1.1%',false,Users,'#E8F4EE','#27966B',[91,92,92.5,93.2,93.8,94.1]]
 ].map(x=>risk==='All'?x:[x[0],x[1],x[2]+' · '+risk+' risk view',x[3],x[4],x[5],x[6],x[7],x[8]])
 const rows=useMemo(()=>activity.filter(x=>(risk==='All'||x.risk===risk)&&(status==='All'||x.status===status)&&x.date>=start&&x.date<=end&&(x.name.toLowerCase().includes(query.toLowerCase())||x.id.toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>{const av=sort==='amount'?a.amount:sort==='score'?a.score:a.date,bv=sort==='amount'?b.amount:sort==='score'?b.score:b.date;return (av>bv?1:av<bv?-1:0)*(dir==='asc'?1:-1)}),[risk,status,start,end,query,sort,dir])
 const pages=Math.max(1,Math.ceil(rows.length/pageSize)),paged=rows.slice((page-1)*pageSize,page*pageSize)
 const setSortKey=k=>{if(sort===k)setDir(dir==='asc'?'desc':'asc');else{setSort(k);setDir('asc')}setPage(1)}
 const riskRows=risk==='All'?riskData:riskData.filter(x=>x.key===risk.toLowerCase())
 const riskLegend=riskRows.map(x=><LegendItem key={x.key}><Dot $color={x.color}/>{x.name} {x.value}%</LegendItem>)
 const loanLegend=loanData.map(x=><LegendItem key={x.name}><Dot $color={x.color}/>{x.name} {x.value}%</LegendItem>)
 const repayLegend=repaymentData.map(x=><LegendItem key={x.name}><Dot $color={x.color}/>{x.name} {x.value}%</LegendItem>)
 return <DashboardShell><Page><Header><div><h1>Portfolio Analytics</h1><p>Premium financial intelligence for portfolio exposure, credit risk, repayment behavior and trend monitoring. Current values are clearly identified illustrative demo data because no live analytics backend is connected.</p></div><Demo>ILLUSTRATIVE DEMO DATA</Demo></Header>
 <Toolbar><ViewTabs>{['Overview','Risk','Performance'].map(x=><Tab key={x} $active={view===x} onClick={()=>setView(x)}>{x}</Tab>)}</ViewTabs><Filters><Control><CalendarDays size={13}/>From<input type="date" value={start} onChange={e=>{setStart(e.target.value);setPage(1)}}/></Control><Control><CalendarDays size={13}/>To<input type="date" value={end} onChange={e=>{setEnd(e.target.value);setPage(1)}}/></Control><Select value={risk} onChange={e=>{setRisk(e.target.value);setPage(1)}}><option>All</option><option>Low</option><option>Medium</option><option>High</option></Select><Select value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}><option>All</option><option>On-time</option><option>Delayed</option><option>Partial</option><option>Missed</option></Select></Filters></Toolbar>
 {view==='Overview'&&<>
 <KpiGrid>{kpis.map((x,i)=><KpiCard key={x[0]} label={x[0]} value={x[1]} desc={x[2]} change={x[3]} down={x[4]} icon={x[5]} bg={x[6]} color={x[7]} spark={x[8]}/>)}</KpiGrid>
 <Grid $cols="1fr 1fr"><ChartCard title="Risk Distribution" sub="Illustrative borrower concentration" legend={riskLegend}><Chart $height={250}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={riskRows} dataKey="count" nameKey="name" innerRadius={68} outerRadius={102} paddingAngle={3} stroke="#fff" strokeWidth={2}>{riskRows.map(x=><Cell key={x.key} fill={x.color}/>)}</Pie><Tooltip content={<ChartTooltip/>}/></PieChart></ResponsiveContainer></Chart></ChartCard>
 <ChartCard title="Loan Distribution" sub="Illustrative category share" legend={loanLegend}><Chart $height={250}><ResponsiveContainer width="100%" height="100%"><BarChart data={loanData} layout="vertical" margin={{left:12,right:12}}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" horizontal={false}/><XAxis type="number" hide/><YAxis type="category" dataKey="name" width={65} tick={{fontSize:10,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Bar dataKey="value" name="Share" radius={[0,5,5,0]}>{loanData.map(x=><Cell key={x.name} fill={x.color}/>)}</Bar></BarChart></ResponsiveContainer></Chart></ChartCard></Grid>
 <Grid $cols="1fr 1fr"><ChartCard title="Credit Score Distribution" sub="Illustrative borrower score bands"><Chart $height={250}><ResponsiveContainer width="100%" height="100%"><BarChart data={creditData}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="range" tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Bar dataKey="value" name="Borrowers" fill="#191919" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></Chart></ChartCard>
 <ChartCard title="Repayment Status" sub="Illustrative repayment mix" legend={repayLegend}><Chart $height={250}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={repaymentData} dataKey="value" nameKey="name" innerRadius={68} outerRadius={102} paddingAngle={3} stroke="#fff" strokeWidth={2}>{repaymentData.map(x=><Cell key={x.name} fill={x.color}/>)}</Pie><Tooltip content={<ChartTooltip/>}/></PieChart></ResponsiveContainer></Chart></ChartCard></Grid>
 <ChartCard title="Monthly Portfolio Growth" sub="Illustrative portfolio value in ₹ crore"><Chart $height={300}><ResponsiveContainer width="100%" height="100%"><AreaChart data={filteredMonths}><defs><linearGradient id="portfolioGrowth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E76F35" stopOpacity=".28"/><stop offset="1" stopColor="#E76F35" stopOpacity="0"/></linearGradient></defs><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" tick={{fontSize:10,fill:'#77736E'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Area type="monotone" dataKey="growth" name="Portfolio Growth" stroke="#E76F35" fill="url(#portfolioGrowth)" strokeWidth={2.5} animationDuration={650}/></AreaChart></ResponsiveContainer></Chart></ChartCard>
 </>}
 {view==='Risk'&&<>
 <Grid $cols="1fr 1fr"><ChartCard title="Risk Category Analysis" sub="Borrowers and portfolio share"><Chart $height={290}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={riskRows} dataKey="count" nameKey="name" innerRadius={74} outerRadius={108} paddingAngle={3} stroke="#fff">{riskRows.map(x=><Cell key={x.key} fill={x.color}/>)}</Pie><Tooltip content={<ChartTooltip/>}/></PieChart></ResponsiveContainer></Chart></ChartCard><Card><CardHead><div><h2>Risk Level Interpretation</h2><p>Color-coded exposure summary</p></div></CardHead><RiskGrid>{riskRows.map(x=><RiskItem key={x.key} $color={x.color}><RiskName $color={x.color}>{x.name}</RiskName><RiskValue>{x.value}%</RiskValue><RiskCount>{Math.round(x.count*riskFactor).toLocaleString()} illustrative borrowers</RiskCount></RiskItem>)}</RiskGrid><p style={{fontSize:10,color:'#77736E',lineHeight:1.6,margin:'14px 0 0'}}>Low risk indicates stronger observed repayment behavior; medium risk requires monitoring; high risk requires heightened review. These are illustrative classifications, not lending decisions.</p></Card></Grid>
 <ChartCard title="Portfolio at Risk Trend" sub="Illustrative 30+ day overdue exposure"><Chart $height={300}><ResponsiveContainer width="100%" height="100%"><LineChart data={filteredMonths}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" tick={{fontSize:10,fill:'#77736E'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Line type="monotone" dataKey="default" name="Default Rate" stroke="#D94B45" strokeWidth={2.5} dot={{r:3,fill:'#D94B45'}} activeDot={{r:5}} animationDuration={650}/></LineChart></ResponsiveContainer></Chart></ChartCard>
 </>}
 {view==='Performance'&&<>
 <Grid $cols="1fr 1fr"><ChartCard title="Monthly Repayment Trends" sub="Illustrative repayment performance"><Chart $height={290}><ResponsiveContainer width="100%" height="100%"><LineChart data={filteredMonths}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" tick={{fontSize:10,fill:'#77736E'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Line type="monotone" dataKey="repay" name="Repayment Performance" stroke="#27966B" strokeWidth={2.5} dot={false} animationDuration={650}/></LineChart></ResponsiveContainer></Chart></ChartCard>
 <ChartCard title="Approval vs Rejection" sub="Illustrative application outcome share"><Chart $height={290}><ResponsiveContainer width="100%" height="100%"><BarChart data={filteredMonths}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" tick={{fontSize:10,fill:'#77736E'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Bar dataKey="approved" name="Approved" fill="#27966B" radius={[4,4,0,0]}/><Bar dataKey="rejected" name="Rejected" fill="#D94B45" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></Chart></ChartCard></Grid>
 <ChartCard title="Portfolio Growth Over Time" sub="Illustrative value in ₹ crore"><Chart $height={300}><ResponsiveContainer width="100%" height="100%"><AreaChart data={filteredMonths}><defs><linearGradient id="perfGrowth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#191919" stopOpacity=".22"/><stop offset="1" stopColor="#191919" stopOpacity="0"/></linearGradient></defs><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" tick={{fontSize:10,fill:'#77736E'}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:9,fill:'#77736E'}} axisLine={false} tickLine={false}/><Tooltip content={<ChartTooltip/>}/><Area type="monotone" dataKey="growth" name="Portfolio Growth" stroke="#191919" fill="url(#perfGrowth)" strokeWidth={2.5} animationDuration={650}/></AreaChart></ResponsiveContainer></Chart></ChartCard>
 </>}
 <TableCard><TableToolbar><div><h2 style={{fontSize:15,margin:'0 0 4px'}}>Recent Portfolio Activity</h2><p style={{fontSize:10,color:'#77736E',margin:0}}>Illustrative borrower applications and repayment records</p></div><SearchBox><Search size={14}/><input value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Search borrower or ID"/></SearchBox></TableToolbar><TableWrap><Table><thead><tr><th onClick={()=>setSortKey('name')}>Borrower / ID</th><th onClick={()=>setSortKey('score')}>Credit Score</th><th onClick={()=>setSortKey('amount')}>Loan Amount</th><th>Risk Category</th><th>Repayment Status</th><th onClick={()=>setSortKey('date')}>Application Date</th></tr></thead><tbody>{paged.map(x=><tr key={x.id}><td><strong style={{color:'#191919'}}>{x.name}</strong><br/><span>{x.id}</span></td><td>{x.score}</td><td>₹{x.amount.toLocaleString('en-IN')}</td><td><Badge $color={x.risk==='Low'? '#27966B':x.risk==='Medium'? '#A66A16':'#D94B45'} $bg={x.risk==='Low'? '#E8F4EE':x.risk==='Medium'? '#FFF2D7':'#FBE8E7'}>{x.risk}</Badge></td><td>{x.status}</td><td>{new Date(x.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td></tr>)}</tbody></Table></TableWrap>{!paged.length&&<Empty>No records match the current filters.</Empty>}<Pagination><span>{rows.length?`${(page-1)*pageSize+1}–${Math.min(page*pageSize,rows.length)} of ${rows.length}`:'0 records'}</span><div style={{display:'flex',gap:6}}><PageButton disabled={page===1} onClick={()=>setPage(page-1)}><ChevronLeft size={14}/></PageButton><PageButton disabled={page>=pages} onClick={()=>setPage(page+1)}><ChevronRight size={14}/></PageButton></div></Pagination></TableCard>
 </Page></DashboardShell>
}
