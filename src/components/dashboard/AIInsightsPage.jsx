import { useMemo, useState } from 'react'
import styled from 'styled-components'
import { AlertTriangle, ArrowRight, BrainCircuit, CheckCircle2, ChevronRight, Lightbulb, Search, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react'
import DashboardShell from './DashboardShell.jsx'

const Page=styled.div`max-width:1320px;margin:auto;animation:pageIn .28s ease-out;@keyframes pageIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`
const Header=styled.header`margin-bottom:22px;h1{font-size:30px;font-weight:700;line-height:1.15;margin:0 0 8px;color:#191919}p{font-size:14px;line-height:1.55;color:#77736E;margin:0;max-width:760px}`
const KpiGrid=styled.div`display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:18px;@media(max-width:1050px){grid-template-columns:1fr 1fr}@media(max-width:620px){grid-template-columns:1fr}`
const Kpi=styled.article`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:20px;box-shadow:0 7px 22px rgba(25,25,25,.035);transition:.18s;&:hover{transform:translateY(-2px);border-color:#D8C6BC}`
const KpiTop=styled.div`display:flex;justify-content:space-between;align-items:center`
const Icon=styled.div`width:36px;height:36px;border-radius:9px;background:${p=>p.$bg};color:${p=>p.$color};display:grid;place-items:center`
const KpiLabel=styled.div`font-size:12px;color:#77736E;font-weight:600`
const KpiValue=styled.strong`display:block;font-size:30px;line-height:1;margin-top:15px;color:#191919`
const KpiSub=styled.span`display:block;font-size:12px;color:#77736E;margin-top:8px`
const Toolbar=styled.div`display:flex;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap`
const SearchBox=styled.label`height:42px;width:320px;display:flex;align-items:center;gap:9px;border:1px solid #E6E1D9;border-radius:9px;background:#fff;padding:0 12px;color:#77736E;input{border:0;outline:0;width:100%;background:none;color:#191919;font-size:14px}@media(max-width:620px){width:100%}`
const Select=styled.select`height:42px;border:1px solid #E6E1D9;border-radius:9px;background:#fff;color:#191919;padding:0 12px;font-size:13px`
const Grid=styled.div`display:grid;grid-template-columns:minmax(0,1.45fr) minmax(310px,.55fr);gap:16px;@media(max-width:900px){grid-template-columns:1fr}`
const InsightGrid=styled.div`display:grid;gap:14px`
const InsightCard=styled.article`background:#fff;border:1px solid #E6E1D9;border-left:3px solid ${p=>p.$color};border-radius:14px;padding:22px;box-shadow:0 7px 22px rgba(25,25,25,.035);transition:.18s;&:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(25,25,25,.07)}`
const InsightTop=styled.div`display:flex;justify-content:space-between;gap:14px`
const Badge=styled.span`display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border-radius:20px;background:${p=>p.$bg};color:${p=>p.$color};font-size:11px;font-weight:700`
const InsightTitle=styled.h2`font-size:17px;font-weight:600;line-height:1.35;margin:12px 0 8px;color:#191919`
const InsightText=styled.p`font-size:14px;line-height:1.65;color:#77736E;margin:0`
const Metric=styled.div`display:flex;gap:18px;margin-top:16px;padding-top:14px;border-top:1px solid #EFEBE5;strong{font-size:26px;line-height:1;color:#191919}span{display:block;font-size:11px;color:#77736E;margin-top:5px}`
const View=styled.button`border:0;background:none;color:#E76F35;font-size:13px;font-weight:600;display:flex;align-items:center;gap:5px;padding:8px 0`
const Detail=styled.aside`background:#191919;color:#fff;border-radius:14px;padding:22px;position:sticky;top:96px;height:max-content;h2{font-size:20px;line-height:1.35;margin:12px 0 10px}p{font-size:14px;line-height:1.65;color:#A1ADA3;margin:0}`
const DetailBadge=styled.div`display:inline-flex;padding:6px 9px;border-radius:20px;background:${p=>p.$bg};color:${p=>p.$color};font-size:11px;font-weight:700`
const DetailBlock=styled.div`margin-top:18px;padding-top:16px;border-top:1px solid #343434;h3{font-size:13px;margin:0 0 8px;color:#fff}p{font-size:13px;line-height:1.6;color:#A1ADA3;margin:0}`
const Action=styled.div`margin-top:18px;padding:14px;border-radius:10px;background:#FFFFFF0A;border:1px solid #343434;strong{display:block;font-size:13px;margin-bottom:7px}span{display:block;font-size:13px;line-height:1.55;color:#A1ADA3}`
const Empty=styled.div`padding:32px;text-align:center;border:1px dashed #E6E1D9;border-radius:14px;background:#fff;color:#77736E;font-size:14px`

const riskColors={Critical:['#D94B45','#FBE8E7'],High:['#E76F35','#FBE4DA'],Medium:['#A66A16','#FFF2D7'],Low:['#27966B','#E8F4EE']}
const demo=[
 {id:'I-1001',borrower:'Aarav Sharma',title:'Repeated EMI delays indicate rising repayment distress',risk:'Critical',metric:'3',metricLabel:'consecutive delays',description:'The borrower has three consecutive EMI delays, two partial payments and a falling illustrative balance index. The pattern is materially different from prior repayment behavior.',support:'Current demo pattern: 3 delays, 2 partial payments, 1 missed payment.',action:'Initiate a human-reviewed repayment conversation and offer a structured review before escalation.',icon:AlertTriangle},
 {id:'I-1002',borrower:'Nisha Patel',title:'Declining balance index requires proactive review',risk:'High',metric:'31%',metricLabel:'balance decline',description:'The illustrative closing balance declined 31% over four months while credit utilization remained elevated.',support:'Supporting data: balance index 51/100; 2 recorded EMI delays.',action:'Review recent transactions and request updated income evidence.',icon:TrendingUp},
 {id:'I-1003',borrower:'Meera Iyer',title:'Income variability may affect future repayment stability',risk:'Medium',metric:'18%',metricLabel:'inflow variance',description:'Recent inflow variability increased, though the current repayment record remains mostly on-time.',support:'Supporting data: 1 delay, 0 missed payments, 741 illustrative credit score.',action:'Monitor next two repayment cycles and request updated income evidence if variance increases.',icon:Lightbulb},
 {id:'I-1004',borrower:'Rohan Kapoor',title:'Strong repayment behavior supports stable exposure',risk:'Low',metric:'816',metricLabel:'credit score',description:'The illustrative credit score and repayment record remain strong with no missed payments or delays.',support:'Supporting data: 0 delays, 0 missed payments, 82 balance index.',action:'Maintain standard monitoring and avoid unnecessary intervention.',icon:CheckCircle2}
]

export default function AIInsightsPage({alerts=[]}){
 const [query,setQuery]=useState(''),[risk,setRisk]=useState('All'),[selected,setSelected]=useState(demo[0])
 const rows=useMemo(()=>demo.filter(x=>(risk==='All'||x.risk===risk)&&(x.borrower.toLowerCase().includes(query.toLowerCase())||x.title.toLowerCase().includes(query.toLowerCase()))),[query,risk])
 const critical=demo.filter(x=>x.risk==='Critical').length
 return <DashboardShell><Page><Header><h1>AI Insights</h1><p>Explainable risk observations and suggested human-reviewed actions for the current illustrative portfolio. Insights are decision support, not lending decisions.</p></Header>
 <KpiGrid>{[
  ['Total Insights',demo.length,'Illustrative generated observations',BrainCircuit,'#EEE9E2','#77736E'],
  ['Critical Alerts',critical,'Immediate human review',ShieldAlert,'#FBE8E7','#D94B45'],
  ['Risk Patterns',3,'Repayment and income patterns',Sparkles,'#FFF2D7','#A66A16'],
  ['Recommendations',demo.length,'Suggested preventive actions',Lightbulb,'#E8F4EE','#27966B']
 ].map(([label,value,sub,I,bg,color])=><Kpi key={label}><KpiTop><KpiLabel>{label}</KpiLabel><Icon $bg={bg} $color={color}><I size={17}/></Icon></KpiTop><KpiValue>{value}</KpiValue><KpiSub>{sub}</KpiSub></Kpi>)}</KpiGrid>
 <Toolbar><SearchBox><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search insights or borrower"/></SearchBox><Select value={risk} onChange={e=>setRisk(e.target.value)}><option>All</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></Select></Toolbar>
 <Grid><InsightGrid>{rows.map(x=>{const [color,bg]=riskColors[x.risk];return <InsightCard key={x.id} $color={color}><InsightTop><Badge $color={color} $bg={bg}><AlertTriangle size={12}/>{x.risk} risk</Badge><span style={{fontSize:11,color:'#77736E'}}>{x.borrower}</span></InsightTop><InsightTitle>{x.title}</InsightTitle><InsightText>{x.description}</InsightText><Metric><div><strong>{x.metric}</strong><span>{x.metricLabel}</span></div></Metric><View onClick={()=>setSelected(x)}>View details <ChevronRight size={14}/></View></InsightCard>})}{!rows.length&&<Empty>No insights match the current search and risk filter.</Empty>}</InsightGrid>
 <Detail><DetailBadge $color={riskColors[selected.risk][0]} $bg={riskColors[selected.risk][1]}>{selected.risk} risk</DetailBadge><h2>{selected.title}</h2><p>{selected.description}</p><DetailBlock><h3>Supporting data</h3><p>{selected.support}</p></DetailBlock><DetailBlock><h3>Why this matters</h3><p>The observation highlights a pattern for analyst review. It should be validated with current borrower records and human judgment.</p></DetailBlock><Action><strong>Suggested action</strong><span>{selected.action}</span></Action></Detail></Grid>
 </Page></DashboardShell>
}
