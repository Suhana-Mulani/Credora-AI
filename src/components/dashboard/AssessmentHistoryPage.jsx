import { useMemo, useState } from 'react'
import styled from 'styled-components'
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Clock3, FileCheck2, Search, ShieldAlert, X } from 'lucide-react'
import DashboardShell from './DashboardShell.jsx'

const Page=styled.div`max-width:1320px;margin:auto;animation:pageIn .28s ease-out;@keyframes pageIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`
const Header=styled.header`margin-bottom:22px;h1{font-size:30px;font-weight:700;line-height:1.15;margin:0 0 8px;color:#191919}p{font-size:14px;line-height:1.55;color:#77736E;margin:0;max-width:760px}`
const KpiGrid=styled.div`display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:18px;@media(max-width:1120px){grid-template-columns:repeat(3,1fr)}@media(max-width:620px){grid-template-columns:1fr 1fr}`
const Kpi=styled.article`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:18px;box-shadow:0 7px 22px rgba(25,25,25,.035);transition:.18s;&:hover{transform:translateY(-2px);border-color:#D8C6BC}`
const KpiLabel=styled.div`font-size:12px;color:#77736E;font-weight:600`
const KpiValue=styled.strong`display:block;font-size:30px;line-height:1;margin-top:13px;color:#191919`
const KpiSub=styled.span`display:block;font-size:11px;color:#77736E;margin-top:7px`
const Card=styled.section`background:#fff;border:1px solid #E6E1D9;border-radius:14px;box-shadow:0 7px 22px rgba(25,25,25,.035);overflow:hidden`
const Toolbar=styled.div`display:flex;justify-content:space-between;gap:12px;padding:18px 20px;border-bottom:1px solid #E6E1D9;flex-wrap:wrap`
const SearchBox=styled.label`height:42px;width:300px;display:flex;align-items:center;gap:9px;border:1px solid #E6E1D9;border-radius:9px;padding:0 12px;color:#77736E;input{border:0;outline:0;width:100%;background:none;color:#191919;font-size:14px}@media(max-width:620px){width:100%}`
const Filters=styled.div`display:flex;gap:8px;flex-wrap:wrap`
const Select=styled.select`height:42px;border:1px solid #E6E1D9;border-radius:9px;background:#fff;color:#191919;padding:0 12px;font-size:13px`
const TableWrap=styled.div`overflow-x:auto`
const Table=styled.table`width:100%;border-collapse:collapse;min-width:980px;font-size:14px;th{text-align:left;color:#77736E;font-size:13px;font-weight:600;padding:14px 18px;border-bottom:1px solid #E6E1D9;background:#FAF8F4;cursor:pointer}td{padding:17px 18px;border-bottom:1px solid #EFEBE5;color:#77736E;vertical-align:middle}tbody tr:hover{background:#FAF8F4}tbody tr:last-child td{border:0}`
const Borrower=styled.div`strong{display:block;font-size:14px;color:#191919;margin-bottom:4px}span{font-size:12px;color:#77736E}`
const Score=styled.strong`font-size:16px;color:#191919`
const Badge=styled.span`display:inline-flex;padding:6px 9px;border-radius:20px;background:${p=>p.$bg};color:${p=>p.$color};font-size:11px;font-weight:700`
const Action=styled.button`height:36px;border:1px solid #E6E1D9;border-radius:8px;background:#fff;color:#191919;padding:0 11px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:5px;&:hover{border-color:#E76F35;color:#E76F35}`
const Pagination=styled.div`display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-top:1px solid #E6E1D9;font-size:12px;color:#77736E`
const PageButton=styled.button`width:34px;height:34px;border:1px solid #E6E1D9;border-radius:8px;background:#fff;color:#191919;display:grid;place-items:center;&:disabled{opacity:.35}`
const Empty=styled.div`padding:34px;text-align:center;color:#77736E;font-size:14px`
const Overlay=styled.div`position:fixed;inset:0;background:#0007;z-index:80`
const Drawer=styled.aside`position:fixed;right:0;top:0;bottom:0;width:min(520px,92vw);background:#fff;z-index:90;padding:24px;overflow-y:auto;box-shadow:-18px 0 50px rgba(25,25,25,.18);animation:drawerIn .22s ease-out;@keyframes drawerIn{from{transform:translateX(100%)}to{transform:none}}`
const DrawerHead=styled.div`display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding-bottom:18px;border-bottom:1px solid #E6E1D9;h2{font-size:20px;margin:0 0 6px;color:#191919}p{font-size:12px;color:#77736E;margin:0}`
const Close=styled.button`width:36px;height:36px;border:1px solid #E6E1D9;border-radius:8px;background:#fff;color:#191919;display:grid;place-items:center`
const DetailGrid=styled.div`display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0`
const Detail=styled.div`padding:14px;border:1px solid #E6E1D9;border-radius:10px;background:#FAF8F4;span{display:block;font-size:11px;color:#77736E;margin-bottom:6px}strong{font-size:16px;color:#191919}`
const DetailBlock=styled.div`padding:17px 0;border-bottom:1px solid #EFEBE5;h3{font-size:15px;margin:0 0 8px;color:#191919}p{font-size:14px;line-height:1.65;color:#77736E;margin:0}`

const assessments=[
 {id:'AS-25001',name:'Aarav Sharma',score:782,status:'Approved',risk:'High',date:'2026-12-30',amount:'₹12,00,000',officer:'R. Mehta',summary:'Approved with enhanced monitoring due to recent EMI delays.'},
 {id:'AS-25002',name:'Meera Iyer',score:741,status:'Under Review',risk:'Medium',date:'2026-12-28',amount:'₹8,50,000',officer:'S. Rao',summary:'Income variability requires additional evidence before final decision.'},
 {id:'AS-25003',name:'Rohan Kapoor',score:816,status:'Approved',risk:'Low',date:'2026-12-27',amount:'₹18,00,000',officer:'R. Mehta',summary:'Strong credit history and repayment behavior support approval.'},
 {id:'AS-25004',name:'Nisha Patel',score:695,status:'Rejected',risk:'High',date:'2026-12-25',amount:'₹15,00,000',officer:'A. Khan',summary:'Declining balance and repayment delays exceed current policy tolerance.'},
 {id:'AS-25005',name:'Kabir Singh',score:618,status:'Pending',risk:'High',date:'2026-12-22',amount:'₹6,50,000',officer:'S. Rao',summary:'Assessment awaiting updated income and repayment evidence.'},
 {id:'AS-25006',name:'Ishita Rao',score:765,status:'Approved',risk:'Low',date:'2026-12-18',amount:'₹9,50,000',officer:'R. Mehta',summary:'Stable repayment behavior and strong score support approval.'},
 {id:'AS-25007',name:'Dev Malhotra',score:704,status:'Under Review',risk:'Medium',date:'2026-12-14',amount:'₹11,00,000',officer:'A. Khan',summary:'Recent partial payments require analyst review.'},
 {id:'AS-25008',name:'Zoya Khan',score:825,status:'Approved',risk:'Low',date:'2026-12-10',amount:'₹22,00,000',officer:'S. Rao',summary:'Strong score and low utilization support approval.'},
 {id:'AS-25009',name:'Vihaan Gupta',score:671,status:'Pending',risk:'Medium',date:'2026-11-29',amount:'₹7,80,000',officer:'R. Mehta',summary:'Pending updated bureau and income documents.'},
 {id:'AS-25010',name:'Anaya Bose',score:638,status:'Rejected',risk:'High',date:'2026-11-21',amount:'₹5,60,000',officer:'A. Khan',summary:'Repeated delays and missed payments exceed risk limits.'},
 {id:'AS-25011',name:'Reyansh Joshi',score:792,status:'Approved',risk:'Low',date:'2026-11-12',amount:'₹13,50,000',officer:'S. Rao',summary:'Consistent repayment behavior supports approval.'},
 {id:'AS-25012',name:'Tara Menon',score:728,status:'Under Review',risk:'Medium',date:'2026-10-30',amount:'₹9,00,000',officer:'R. Mehta',summary:'Partial payments require a structured review.'}
]
const statusColors={Approved:['#27966B','#E8F4EE'],Rejected:['#D94B45','#FBE8E7'],Pending:['#A66A16','#FFF2D7'],'Under Review':['#E76F35','#FBE4DA']}
const riskColors={Low:['#27966B','#E8F4EE'],Medium:['#A66A16','#FFF2D7'],High:['#D94B45','#FBE8E7']}

export default function AssessmentHistoryPage(){
 const [query,setQuery]=useState(''),[status,setStatus]=useState('All'),[risk,setRisk]=useState('All'),[sort,setSort]=useState('date'),[dir,setDir]=useState('desc'),[page,setPage]=useState(1),[selected,setSelected]=useState(null)
 const pageSize=6
 const rows=useMemo(()=>assessments.filter(x=>(status==='All'||x.status===status)&&(risk==='All'||x.risk===risk)&&(x.name.toLowerCase().includes(query.toLowerCase())||x.id.toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>{const av=sort==='score'?a.score:sort==='name'?a.name:a.date,bv=sort==='score'?b.score:sort==='name'?b.name:b.date;return(av>bv?1:av<bv?-1:0)*(dir==='asc'?1:-1)}),[query,status,risk,sort,dir])
 const pages=Math.max(1,Math.ceil(rows.length/pageSize)),paged=rows.slice((page-1)*pageSize,page*pageSize)
 const setSortKey=k=>{if(sort===k)setDir(dir==='asc'?'desc':'asc');else{setSort(k);setDir('asc')}setPage(1)}
 const counts={Approved:assessments.filter(x=>x.status==='Approved').length,Rejected:assessments.filter(x=>x.status==='Rejected').length,Pending:assessments.filter(x=>x.status==='Pending').length,High:assessments.filter(x=>x.risk==='High').length}
 return <DashboardShell><Page><Header><h1>Assessment History</h1><p>Manage completed, pending and under-review credit assessments with clear status, risk and decision context.</p></Header>
 <KpiGrid>{[['Total Assessments',assessments.length,'Illustrative records'],['Approved',counts.Approved,'Decision complete'],['Rejected',counts.Rejected,'Decision complete'],['Pending',counts.Pending,'Awaiting action'],['High Risk',counts.High,'Elevated review']].map(([l,v,s])=><Kpi key={l}><KpiLabel>{l}</KpiLabel><KpiValue>{v}</KpiValue><KpiSub>{s}</KpiSub></Kpi>)}</KpiGrid>
 <Card><Toolbar><SearchBox><Search size={16}/><input value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Search borrower or assessment ID"/></SearchBox><Filters><Select value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}><option>All</option><option>Approved</option><option>Rejected</option><option>Pending</option><option>Under Review</option></Select><Select value={risk} onChange={e=>{setRisk(e.target.value);setPage(1)}}><option>All</option><option>Low</option><option>Medium</option><option>High</option></Select></Filters></Toolbar>
 <TableWrap><Table><thead><tr><th onClick={()=>setSortKey('name')}>Borrower / ID</th><th onClick={()=>setSortKey('score')}>Credit Score</th><th>Loan Amount</th><th>Status</th><th>Risk</th><th onClick={()=>setSortKey('date')}>Assessment Date</th><th>Action</th></tr></thead><tbody>{paged.map(x=>{const [sc,sb]=statusColors[x.status],[rc,rb]=riskColors[x.risk];return <tr key={x.id}><td><Borrower><strong>{x.name}</strong><span>{x.id}</span></Borrower></td><td><Score>{x.score}</Score></td><td>{x.amount}</td><td><Badge $color={sc} $bg={sb}>{x.status}</Badge></td><td><Badge $color={rc} $bg={rb}>{x.risk}</Badge></td><td>{new Date(x.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td><td><Action onClick={()=>setSelected(x)}>View <ChevronRight size={13}/></Action></td></tr>})}</tbody></Table></TableWrap>{!paged.length&&<Empty>No assessments match the current filters.</Empty>}<Pagination><span>{rows.length?`${(page-1)*pageSize+1}–${Math.min(page*pageSize,rows.length)} of ${rows.length}`:'0 records'}</span><div style={{display:'flex',gap:6}}><PageButton disabled={page===1} onClick={()=>setPage(page-1)}><ChevronLeft size={14}/></PageButton><PageButton disabled={page>=pages} onClick={()=>setPage(page+1)}><ChevronRight size={14}/></PageButton></div></Pagination></Card>
 {selected&&<><Overlay onClick={()=>setSelected(null)}/><Drawer><DrawerHead><div><h2>{selected.name}</h2><p>{selected.id} · Illustrative assessment</p></div><Close onClick={()=>setSelected(null)} aria-label="Close details"><X size={16}/></Close></DrawerHead><DetailGrid><Detail><span>Credit score</span><strong>{selected.score}</strong></Detail><Detail><span>Loan amount</span><strong>{selected.amount}</strong></Detail><Detail><span>Status</span><strong>{selected.status}</strong></Detail><Detail><span>Risk category</span><strong>{selected.risk}</strong></Detail></DetailGrid><DetailBlock><h3>Assessment summary</h3><p>{selected.summary}</p></DetailBlock><DetailBlock><h3>Decision context</h3><p>Assessment date: {new Date(selected.date).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}<br/>Review officer: {selected.officer}</p></DetailBlock><DetailBlock><h3>Responsible use</h3><p>This is an illustrative assessment record. Live decisions require validated bureau data, policy rules and authorized human review.</p></DetailBlock></Drawer></>}
 </Page></DashboardShell>
}
