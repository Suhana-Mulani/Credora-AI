import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { AlertTriangle, ArrowRight, BrainCircuit, CheckCircle2, ChevronRight, CircleDollarSign, Gauge, Search, ShieldAlert, Users } from 'lucide-react'
import DashboardShell from './DashboardShell.jsx'

const Page=styled.div`max-width:1240px;margin:auto`
const Header=styled.header`display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:24px;h1{font-size:34px;line-height:1.1;margin:0 0 8px;color:#191919}p{font-size:14px;color:#77736E;margin:0}@media(max-width:760px){align-items:flex-start;flex-direction:column}`
const Card=styled.section`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:22px;box-shadow:0 8px 24px rgba(25,25,25,.035)`
const Grid=styled.div`display:grid;grid-template-columns:repeat(${p=>p.cols||3},1fr);gap:14px;@media(max-width:900px){grid-template-columns:1fr 1fr}@media(max-width:620px){grid-template-columns:1fr}`
const SearchRow=styled.div`display:flex;gap:10px;margin-bottom:16px;@media(max-width:620px){flex-direction:column}`
const SearchBox=styled.label`height:42px;flex:1;border:1px solid #E6E1D9;border-radius:9px;background:#fff;display:flex;align-items:center;gap:9px;padding:0 13px;color:#77736E;input{border:0;outline:0;width:100%;color:#191919;background:none}`
const Select=styled.select`height:42px;padding:0 13px;border:1px solid #E6E1D9;border-radius:9px;background:#fff;color:#191919`
const Table=styled.table`width:100%;border-collapse:collapse;font-size:12px;th{text-align:left;color:#77736E;font-size:10px;padding:13px 15px;border-bottom:1px solid #E6E1D9}td{padding:14px 15px;border-bottom:1px solid #EFEBE5;color:#77736E}tr:last-child td{border:0}tbody tr:hover{background:#FAF8F4}`
const Badge=styled.span`display:inline-flex;padding:5px 8px;border-radius:20px;font-size:10px;font-weight:800;color:${p=>p.$color};background:${p=>p.$bg}`
const Action=styled.button`border:0;background:none;color:#E76F35;font-size:11px;font-weight:800;display:flex;align-items:center;gap:4px`
const Metric=styled.div`padding:18px;border:1px solid #E6E1D9;border-radius:12px;background:#fff;small{display:block;color:#77736E;font-size:10px;margin-bottom:8px}strong{display:block;font-size:28px;color:#191919}`
const Insight=styled.div`padding:16px;border:1px solid #E6E1D9;border-radius:12px;background:#fff;h3{font-size:14px;margin:0 0 8px;color:#191919}p{font-size:12px;color:#77736E;line-height:1.55;margin:0}`
const Empty=styled.div`padding:18px;border:1px dashed #E6E1D9;border-radius:10px;background:#F7F5F0;color:#77736E;font-size:12px`
const ListRow=styled.div`display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid #EFEBE5;&:last-child{border:0}`
const RowText=styled.div`strong{font-size:13px;color:#191919}p{font-size:11px;color:#77736E;margin:5px 0 0}`
const Status=styled.button`border:1px solid #E6E1D9;border-radius:8px;background:#fff;color:#191919;padding:8px 11px;font-size:10px;font-weight:700`

const riskBadge=b=>b==='Critical'||b==='High'?['#D94B45','#FBE8E7']:b==='Moderate'?['#A66A16','#FFF2D7']:['#27966B','#E8F4EE']
export function BorrowersPage({borrowers=[]}){
 const [q,setQ]=useState(''),[cat,setCat]=useState('All'),nav=useNavigate()
 const rows=borrowers.filter(b=>(b.name.toLowerCase().includes(q.toLowerCase())||b.id.includes(q))&&(cat==='All'||b.cat===cat))
 return <DashboardShell><Page><Header><div><h1>Borrowers</h1><p>Search and review borrower credit, risk and repayment records.</p></div></Header><SearchRow><SearchBox><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search borrower or ID"/></SearchBox><Select value={cat} onChange={e=>setCat(e.target.value)}><option>All</option><option>Low</option><option>Moderate</option><option>High</option><option>Critical</option></Select></SearchRow><Card style={{padding:0,overflow:'hidden'}}><Table><thead><tr><th>Borrower</th><th>ID</th><th>Credit score</th><th>Internal risk</th><th>Category</th><th>Outstanding</th><th></th></tr></thead><tbody>{rows.map(b=><tr key={b.id}><td><strong>{b.name}</strong><br/><span>{b.employment}</span></td><td>{b.id}</td><td>{b.credit}</td><td>{b.risk}/100</td><td><Badge $color={riskBadge(b.cat)[0]} $bg={riskBadge(b.cat)[1]}>{b.cat}</Badge></td><td>{b.outstanding}</td><td><Action onClick={()=>nav('/borrower/'+b.id)}>View <ChevronRight size={12}/></Action></td></tr>)}</tbody></Table>{!rows.length&&<Empty>No borrowers match the current search or filter.</Empty>}</Card></Page></DashboardShell>
}
export function ProfilePage({borrowers=[]}){
 const {id}=useParams(),nav=useNavigate(),b=borrowers.find(x=>x.id===id)||borrowers[0]
 if(!b)return <DashboardShell><Empty>No borrower profile available.</Empty></DashboardShell>
 return <DashboardShell><Page><Header><div><h1>{b.name}</h1><p>{b.id} · {b.employment} · Synthetic borrower</p></div><Action onClick={()=>nav('/borrowers')}>← Back to borrowers</Action></Header><Grid cols={4}><Metric><small>Credit score</small><strong>{b.credit}</strong></Metric><Metric><small>Internal risk</small><strong>{b.risk}/100</strong></Metric><Metric><small>Risk category</small><strong>{b.cat}</strong></Metric><Metric><small>Outstanding</small><strong>{b.outstanding}</strong></Metric></Grid><Grid cols={2} style={{marginTop:16}}><Card><h2>Credit information</h2>{[['Score source',b.scoreSource],['Last updated',b.updated],['Credit history',b.history],['Active accounts',b.active],['Reported overdue',b.overdue],['Credit enquiries','3']].map(([t,v])=><ListRow key={t}><RowText><strong>{t}</strong></RowText><strong>{v}</strong></ListRow>)}</Card><Card><h2>Explainable risk factors</h2>{[['Repayment delays',b.delay],['Partial payments',b.partial],['Missed payments',b.missed],['Balance index',b.balance],['Income stability','Review required']].map(([t,v])=><ListRow key={t}><RowText><strong>{t}</strong><p>Current demo supporting value</p></RowText><strong>{v}</strong></ListRow>)}</Card></Grid></Page></DashboardShell>
}
export function AlertsPage({alerts=[]}){
 const [filter,setFilter]=useState('All'),rows=alerts.filter(a=>filter==='All'||a.severity===filter)
 return <DashboardShell><Page><Header><div><h1>Early Warning Centre</h1><p>Detected borrower distress signals and suggested preventive actions.</p></div></Header><SearchRow>{['All','Critical','High','Moderate'].map(x=><Status key={x} onClick={()=>setFilter(x)} style={{background:x===filter?'#191919':'#fff',color:x===filter?'#fff':'#191919'}}>{x}</Status>)}</SearchRow><Grid cols={1}>{rows.map(a=><Card key={a.borrower} style={{padding:20}}><ListRow><RowText><strong>{a.borrower} · {a.type}</strong><p>{a.factor}</p></RowText><Badge $color={a.severity==='Critical'? '#D94B45':'#A66A16'} $bg={a.severity==='Critical'? '#FBE8E7':'#FFF2D7'}>{a.severity}</Badge></ListRow><ListRow><RowText><strong>Suggested action</strong><p>{a.action}</p></RowText><span>{a.date}</span></ListRow></Card>)}</Grid></Page></DashboardShell>
}
export function InterventionPage(){
 const [list,setList]=useState([{borrower:'Aarav Sharma',action:'Call borrower and offer structured review',status:'Pending'},{borrower:'Nisha Patel',action:'Review transaction pattern',status:'In progress'}])
 return <DashboardShell><Page><Header><div><h1>Preventive Interventions</h1><p>Track human-reviewed follow-ups and intervention status.</p></div></Header><Card>{list.map((x,i)=><ListRow key={i}><RowText><strong>{x.borrower}</strong><p>{x.action}</p></RowText><Status onClick={()=>setList(list.map((y,j)=>j===i?{...y,status:y.status==='Pending'?'In progress':'Completed'}:y))}>{x.status}</Status></ListRow>)}</Card></Page></DashboardShell>
}
export function AuditPage(){
 const rows=['Risk score viewed · Aarav Sharma · 30 Dec 2025','Borrower profile opened · Credit Risk Manager · 30 Dec 2025','Intervention status updated · Collection Agent · 29 Dec 2025','Demo login · Administrator · 29 Dec 2025']
 return <DashboardShell><Page><Header><div><h1>Assessment History & Audit</h1><p>Demonstration activity trail for responsible use.</p></div></Header><Card>{rows.map(x=><ListRow key={x}><RowText><strong>{x}</strong></RowText></ListRow>)}</Card></Page></DashboardShell>
}
