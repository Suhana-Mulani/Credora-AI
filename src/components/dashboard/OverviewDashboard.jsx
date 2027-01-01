import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, ArrowUpRight, BrainCircuit, CheckCircle2, ChevronRight, CircleDollarSign, Gauge, ShieldAlert, Users } from 'lucide-react'
import RiskDonut from './charts/RiskDonut.jsx'
import TrendChart from './charts/TrendChart.jsx'
import ScoreDistribution from './charts/ScoreDistribution.jsx'
import RepaymentChart from './charts/RepaymentChart.jsx'
import { ChartCard, ChartHeader, ChartSurface, TooltipBox, TooltipTitle, TooltipText } from './charts/ChartPrimitives.jsx'

const Header=styled.div`display:flex;justify-content:space-between;align-items:end;margin-bottom:24px;h1{font-size:34px;font-weight:700;margin:0 0 6px}p{color:#77736E;font-size:13px;margin:0}`
const Demo=styled.span`font-size:10px;color:#77736E;background:#F4E3DA;border:1px solid #E8C8BA;padding:5px 8px;border-radius:20px`
const KpiGrid=styled.div`display:grid;grid-template-columns:repeat(6,1fr);gap:12px;@media(max-width:1180px){grid-template-columns:repeat(3,1fr)}@media(max-width:680px){grid-template-columns:1fr 1fr}`
const Kpi=styled.article`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:20px;box-shadow:0 6px 18px rgba(25,25,25,.035);transition:.18s;&:hover{transform:translateY(-2px);border-color:#D8C6BC}`
const KpiTop=styled.div`display:flex;justify-content:space-between;align-items:center;color:#7A7A74;font-size:11px`
const KpiIcon=styled.div`width:30px;height:30px;border-radius:8px;background:${p=>p.tone};color:${p=>p.color};display:grid;place-items:center`
const KpiValue=styled.strong`display:block;font-size:34px;margin-top:14px;color:#191919`
const KpiNote=styled.span`display:block;font-size:10px;color:#77736E;margin-top:5px`
const Grid=styled.div`display:grid;grid-template-columns:1.35fr .65fr;gap:16px;margin-top:16px;@media(max-width:900px){grid-template-columns:1fr}`
const Card=styled.section`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:20px;box-shadow:0 8px 24px rgba(25,25,25,.035)`
const CardTitle=styled.div`display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;h2{font-size:15px;margin:0;color:#191919}span{font-size:10px;color:#77736E}`
const Chart=styled.div`height:250px`
const RiskLegend=styled.div`display:grid;gap:9px;margin-top:12px`
const LegendRow=styled.div`display:flex;justify-content:space-between;font-size:11px;color:#77736E;strong{color:#191919}`
const Dot=styled.span`width:8px;height:8px;border-radius:2px;background:${p=>p.color};display:inline-block;margin-right:7px`
const AI=styled.section`background:#191919;color:#fff;border-radius:14px;padding:24px;margin-top:16px;display:grid;grid-template-columns:.9fr 1.1fr;gap:28px;@media(max-width:900px){grid-template-columns:1fr}`
const AIHeading=styled.div`h2{font-size:21px;margin:10px 0 9px}p{color:#A1ADA3;font-size:13px;line-height:1.65;margin:0}`
const AIGrid=styled.div`display:grid;grid-template-columns:1fr 1fr;gap:10px`
const AIPanel=styled.div`background:#242424;border:1px solid #343434;border-radius:9px;padding:14px;span{display:block;color:#A1ADA3;font-size:10px;margin-bottom:7px}strong{font-size:13px;color:#fff}`
const TableCard=styled(Card)`margin-top:16px;padding:0;overflow:hidden`
const Table=styled.table`width:100%;border-collapse:collapse;font-size:12px;th{text-align:left;color:#77736E;font-size:10px;padding:13px 16px;border-bottom:1px solid #E6E1D9}td{padding:14px 16px;border-bottom:1px solid #EFEBE5;color:#77736E}tr:last-child td{border:0}tbody tr:hover{background:#FAF8F4}`
const Badge=styled.span`display:inline-flex;padding:5px 8px;border-radius:20px;font-size:10px;font-weight:700;color:${p=>p.color};background:${p=>p.bg}`
const View=styled.button`border:0;background:none;color:#E76F35;font-size:11px;font-weight:700;display:flex;align-items:center;gap:3px`
const AlertGrid=styled.div`display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px;@media(max-width:900px){grid-template-columns:1fr}`
const Alert=styled.article`background:#fff;border:1px solid #E6E1D9;border-left:3px solid ${p=>p.color};border-radius:10px;padding:15px;h3{font-size:12px;margin:0 0 7px}p{font-size:11px;line-height:1.5;color:#7A7A74;margin:0}`
const ChartTooltip=({active,payload,label})=>!active||!payload?.length?null:<TooltipBox><TooltipTitle>{label}</TooltipTitle>{payload.map(x=><TooltipText key={x.dataKey}>{x.name}: {x.value.toLocaleString('en-IN')}</TooltipText>)}</TooltipBox>

const riskColors={Low:'#27966B',Moderate:'#E6A23C',High:'#D94B45',Critical:'#D94B45'}
const riskBadge={Low:['#27966B','#E8F4EE'],Moderate:['#A66A16','#FFF2D7'],High:['#D94B45','#FBE8E7'],Critical:['#B92F2A','#F9DEDC']}

export default function OverviewDashboard({borrowers=[],cash=[],pie=[],alerts=[],riskHistory=[],onTimeHistory=[]}){
 const nav=useNavigate()
 const avg=borrowers.length?Math.round(borrowers.reduce((s,b)=>s+b.credit,0)/borrowers.length):0
 const high=borrowers.filter(b=>b.cat==='High'||b.cat==='Critical').length
 const medium=borrowers.filter(b=>b.cat==='Moderate').length
 const low=borrowers.filter(b=>b.cat==='Low').length
 const kpis=[['Total borrowers','1,248','Synthetic portfolio',Users,'#FBE4DA','#E76F35'],['Average credit score',avg||'—','Demo borrower average',Gauge,'#E8F4EE','#27966B'],['High-risk borrowers',high||'—','Demo records',ShieldAlert,'#FBE8E7','#D94B45'],['Medium-risk borrowers',medium||'—','Demo records',AlertTriangle,'#FFF2D7','#E6A23C'],['Low-risk borrowers',low||'—','Demo records',CheckCircle2,'#E8F4EE','#27966B'],['Portfolio exposure','₹84.6Cr','Synthetic exposure',CircleDollarSign,'#EEE9E2','#77736E']]
 return <><Header><div><h1>Executive Overview</h1><p>Portfolio health, borrower risk and explainable AI intelligence.</p></div><Demo>SYNTHETIC DEMO DATA</Demo></Header><KpiGrid>{kpis.map(([t,v,n,I,bg,color])=><Kpi key={t}><KpiTop><span>{t}</span><KpiIcon tone={bg} color={color}><I size={15}/></KpiIcon></KpiTop><KpiValue>{v}</KpiValue><KpiNote>{n}</KpiNote></Kpi>)}</KpiGrid>
 <Grid><TrendChart data={cash}/><RiskDonut data={pie} total={1248}/></Grid>
 <Grid><ChartCard><ChartHeader><div><h2>Credit Risk Trend History</h2><p>Illustrative monthly high / medium / low distribution</p></div></ChartHeader><ChartSurface><ResponsiveContainer width="100%" height="100%"><LineChart data={riskHistory}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" stroke="#77736E" fontSize={10} tickLine={false}/><YAxis stroke="#77736E" fontSize={10} tickLine={false} axisLine={false}/><Tooltip content={<ChartTooltip/>}/><Line type="monotone" dataKey="high" name="High risk" stroke="#D94B45" strokeWidth={2.2} dot={false}/><Line type="monotone" dataKey="medium" name="Medium risk" stroke="#E6A23C" strokeWidth={2.2} dot={false}/><Line type="monotone" dataKey="low" name="Low risk" stroke="#27966B" strokeWidth={2.2} dot={false}/></LineChart></ResponsiveContainer></ChartSurface></ChartCard><ChartCard><ChartHeader><div><h2>On-time Repayment History</h2><p>Illustrative monthly on-time payment counts</p></div></ChartHeader><ChartSurface><ResponsiveContainer width="100%" height="100%"><LineChart data={onTimeHistory}><CartesianGrid stroke="#E6E1D9" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="m" stroke="#77736E" fontSize={10} tickLine={false}/><YAxis stroke="#77736E" fontSize={10} tickLine={false} axisLine={false}/><Tooltip content={<ChartTooltip/>}/><Line type="monotone" dataKey="onTime" name="On-time payments" stroke="#27966B" strokeWidth={2.5} dot={{r:3,fill:'#27966B',strokeWidth:0}}/></LineChart></ResponsiveContainer></ChartSurface></ChartCard></Grid>
 <Grid><ScoreDistribution borrowers={borrowers}/><RepaymentChart borrowers={borrowers}/></Grid>
 <AI><AIHeading><BrainCircuit size={22} color="#E76F35"/><h2>AI Risk Intelligence</h2><p>Explainable observations from the current synthetic borrower sample. This is not a live prediction or lending decision.</p></AIHeading><AIGrid><AIPanel><span>RISK CLASSIFICATION</span><strong>Critical · Aarav Sharma</strong></AIPanel><AIPanel><span>MAIN RISK FACTORS</span><strong>EMI delays · Partial payments · Falling balance</strong></AIPanel><AIPanel><span>CREDIT SCORE INSIGHT</span><strong>782 historical score · New distress signals</strong></AIPanel><AIPanel><span>REPAYMENT BEHAVIOUR</span><strong>3 consecutive delays · 1 missed payment</strong></AIPanel></AIGrid></AI>
 <TableCard><CardTitle style={{padding:'18px 20px 0'}}><h2>Recent Borrower Assessments</h2><span>Demo records</span></CardTitle><Table><thead><tr><th>Borrower</th><th>ID</th><th>Credit score</th><th>Risk category</th><th>Repayment</th><th>Assessment date</th><th></th></tr></thead><tbody>{borrowers.slice(0,5).map(b=><tr key={b.id}><td><strong>{b.name}</strong></td><td>{b.id}</td><td>{b.credit}</td><td><Badge color={riskBadge[b.cat]?.[0]} bg={riskBadge[b.cat]?.[1]}>{b.cat}</Badge></td><td>{b.missed?'Missed / delayed':'On time'}</td><td>{b.updated}</td><td><View onClick={()=>nav('/borrower/'+b.id)}>View <ChevronRight size={12}/></View></td></tr>)}</tbody></Table></TableCard>
 <AlertGrid>{alerts.slice(0,3).map(a=><Alert key={a.borrower} color={a.severity==='Critical'?'#D94B45':'#E6A23C'}><h3>{a.borrower} · {a.type}</h3><p>{a.factor}</p></Alert>)}</AlertGrid>
 </>
}
