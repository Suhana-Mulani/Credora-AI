import { useMemo, useState } from 'react'
import styled from 'styled-components'
import { AlertTriangle, BrainCircuit, CheckCircle2, CircleDollarSign, Gauge, ShieldAlert, TrendingDown } from 'lucide-react'
import DashboardShell from './DashboardShell.jsx'

const Page=styled.div`width:100%;margin:auto`
const Header=styled.header`display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:24px;@media(max-width:760px){align-items:flex-start;flex-direction:column}`
const Title=styled.h1`font-size:34px;line-height:1.1;margin:0 0 8px;color:#191919`
const Subtitle=styled.p`font-size:14px;color:#77736E;margin:0`
const Selector=styled.select`height:42px;min-width:210px;padding:0 13px;border:1px solid #E6E1D9;border-radius:9px;background:#fff;color:#191919;font-size:12px;outline:none;&:focus{border-color:#E76F35;box-shadow:0 0 0 3px #E76F3518}`
const Hero=styled.section`background:#191919;color:#fff;border-radius:18px;padding:28px;display:grid;grid-template-columns:1fr 1.15fr;gap:34px;box-shadow:0 18px 42px rgba(25,25,25,.12);@media(max-width:900px){grid-template-columns:1fr}`
const HeroLeft=styled.div`display:grid;align-content:center`
const Eyebrow=styled.div`font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${p=>p.$color||'#E76F35'};margin-bottom:12px`
const HeroScore=styled.div`display:flex;align-items:end;gap:12px;margin:8px 0 14px`
const Score=styled.strong`font-size:58px;line-height:.9;letter-spacing:-3px`
const ScoreMax=styled.span`font-size:14px;color:#A1ADA3;margin-bottom:6px`
const Badge=styled.span`display:inline-flex;align-items:center;gap:7px;padding:7px 10px;border-radius:20px;background:${p=>p.$bg};color:${p=>p.$color};font-size:11px;font-weight:800;letter-spacing:.08em`
const HeroText=styled.p`color:#A1ADA3;font-size:14px;line-height:1.65;margin:16px 0 0;max-width:560px`
const HeroMeta=styled.div`display:flex;gap:18px;flex-wrap:wrap;margin-top:22px;color:#A1ADA3;font-size:11px;strong{color:#fff}`
const HeroRight=styled.div`display:grid;align-content:center`
const ProgressTrack=styled.div`height:10px;border-radius:10px;background:#FFFFFF18;overflow:hidden;margin:12px 0 8px`
const Progress=styled.div`height:100%;width:${p=>p.$score}%;background:${p=>p.$color};border-radius:10px`
const Scale=styled.div`display:flex;justify-content:space-between;color:#A1ADA3;font-size:9px`
const HeroInsight=styled.div`margin-top:22px;padding:16px;border:1px solid #FFFFFF18;border-radius:12px;background:#FFFFFF08;color:#A1ADA3;font-size:12px;line-height:1.6;strong{display:block;color:#fff;margin-bottom:5px}`
const KpiGrid=styled.div`display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px;@media(max-width:1100px){grid-template-columns:1fr 1fr}@media(max-width:620px){grid-template-columns:1fr}`
const Kpi=styled.section`background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:20px;box-shadow:0 8px 24px rgba(25,25,25,.035);min-height:174px`
const KpiTop=styled.div`display:flex;justify-content:space-between;align-items:center`
const Icon=styled.div`width:36px;height:36px;border-radius:9px;background:${p=>p.$bg};color:${p=>p.$color};display:grid;place-items:center`
const KpiLabel=styled.div`font-size:12px;font-weight:700;color:#77736E`
const KpiValue=styled.strong`display:block;font-size:34px;line-height:1;margin-top:16px;color:#191919`
const KpiSub=styled.div`font-size:11px;color:#77736E;margin-top:8px;line-height:1.5`
const MiniProgress=styled.div`height:5px;border-radius:5px;background:#E6E1D9;margin-top:12px;overflow:hidden;span{display:block;width:${p=>p.$width}%;height:100%;background:${p=>p.$color};border-radius:5px}`
const Section=styled.section`margin-top:16px;background:#fff;border:1px solid #E6E1D9;border-radius:14px;padding:22px;box-shadow:0 8px 24px rgba(25,25,25,.035)`
const SectionHeader=styled.div`display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:18px;h2{font-size:22px;margin:0 0 6px;color:#191919}p{font-size:12px;color:#77736E;margin:0;line-height:1.5}`
const AIGrid=styled.div`display:grid;grid-template-columns:.95fr 1.05fr;gap:16px;@media(max-width:900px){grid-template-columns:1fr}`
const Summary=styled.div`background:#191919;color:#fff;border-radius:13px;padding:22px`
const SummaryTitle=styled.div`display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;margin-bottom:12px`
const SummaryText=styled.p`color:#A1ADA3;font-size:13px;line-height:1.65;margin:0`
const InsightGrid=styled.div`display:grid;grid-template-columns:1fr 1fr;gap:12px;@media(max-width:620px){grid-template-columns:1fr}`
const Insight=styled.div`border:1px solid #E6E1D9;border-radius:11px;padding:16px;background:${p=>p.$positive?'#F4FAF7':'#FFF9F7'}`
const InsightTitle=styled.div`display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:#191919;margin-bottom:10px`
const InsightItem=styled.div`font-size:12px;color:#77736E;line-height:1.55;padding:7px 0;border-top:1px solid #E6E1D9`
const FactorGrid=styled.div`display:grid;grid-template-columns:repeat(2,1fr);gap:12px;@media(max-width:760px){grid-template-columns:1fr}`
const Factor=styled.article`border:1px solid #E6E1D9;border-radius:12px;padding:17px;background:#fff`
const FactorTop=styled.div`display:flex;justify-content:space-between;align-items:flex-start;gap:12px`
const FactorName=styled.h3`font-size:15px;margin:0;color:#191919`
const Severity=styled.span`padding:5px 8px;border-radius:20px;background:${p=>p.$bg};color:${p=>p.$color};font-size:9px;font-weight:800`
const FactorText=styled.p`font-size:12px;color:#77736E;line-height:1.55;margin:11px 0 0`
const FactorData=styled.div`margin-top:13px;padding-top:12px;border-top:1px solid #E6E1D9;display:flex;justify-content:space-between;gap:12px;font-size:10px;color:#77736E;strong{color:#191919}`
const Empty=styled.div`padding:14px;border:1px dashed #E6E1D9;border-radius:10px;background:#F7F5F0;color:#77736E;font-size:12px;line-height:1.55`

const riskColors={Critical:'#EF5B64',High:'#D94B45',Moderate:'#E6A23C',Low:'#27966B'}
const riskBg={Critical:'#EF5B6418',High:'#D94B4518',Moderate:'#E6A23C18',Low:'#27966B18'}
const classification=b=>b.cat==='Critical'?'HIGH':b.cat==='High'?'HIGH':b.cat==='Moderate'?'MEDIUM':'LOW'

export default function RiskAssessmentPage({borrowers=[]}) {
 const [selected,setSelected]=useState(borrowers[0]?.id||'')
 const borrower=useMemo(()=>borrowers.find(b=>b.id===selected)||borrowers[0],[borrowers,selected])
 if(!borrower)return <Page><Empty>No borrower assessment data is available.</Empty></Page>
 const category=classification(borrower)
 const color=riskColors[borrower.cat==='Critical'?'Critical':borrower.cat==='High'?'High':borrower.cat==='Moderate'?'Moderate':'Low']
 const factors=[
  {name:'Repeated EMI delays',severity:'High',text:'Recent repayment timing has changed from the borrower historical pattern.',data:`${borrower.delay} recorded delays`,impact:'Raises current distress risk'},
  {name:'Partial payments',severity:borrower.partial?'High':'Low',text:'Partial EMI payments can reduce repayment consistency.',data:`${borrower.partial} recorded partial payments`,impact:'Weakens repayment stability'},
  {name:'Missed payments',severity:borrower.missed?'Critical':'Low',text:'Missed payments are a direct warning signal for repayment distress.',data:`${borrower.missed} recorded missed payments`,impact:'Strong negative impact'},
  {name:'Declining balance',severity:'High',text:'The illustrative balance index has declined over recent months.',data:`Current index ${borrower.balance}/100`,impact:'Indicates financial pressure'},
  {name:'Income instability',severity:'Moderate',text:'Income stability is an important supporting indicator, but no exact income history is available in the current demo record.',data:'Exact history unavailable',impact:'Requires analyst review'}
 ]
 const positive=[
  `Historical credit score of ${borrower.credit} is still strong relative to the illustrative 300–900 scale.`,
  `${borrower.history} of reported credit history is available.`,
  `Outstanding loan information remains available for current review.`
 ]
 const negative=[
  `${borrower.delay} recorded EMI delays contribute to current distress risk.`,
  `${borrower.partial} recorded partial payments indicate repayment inconsistency.`,
  `${borrower.missed} recorded missed payments are a direct warning signal.`,
  `Illustrative balance index has declined to ${borrower.balance}/100.`
 ]
 return <DashboardShell><Page><Header><div><Title>Risk Assessment</Title><Subtitle>Borrower-level credit risk intelligence for professional analyst review.</Subtitle></div><Selector value={selected} onChange={e=>setSelected(e.target.value)}>{borrowers.map(b=><option key={b.id} value={b.id}>{b.name} · {b.id}</option>)}</Selector></Header>
  <Hero><HeroLeft><Eyebrow $color={color}>Overall risk assessment</Eyebrow><HeroScore><Score>{borrower.risk}</Score><ScoreMax>/100</ScoreMax></HeroScore><Badge $bg={riskBg[borrower.cat==='Critical'?'Critical':borrower.cat==='High'?'High':borrower.cat==='Moderate'?'Moderate':'Low']} $color={color}>{category} RISK</Badge><HeroText>{borrower.cat==='Critical'||borrower.cat==='High'?'Recent repayment behaviour shows multiple warning signals that require focused analyst review.':borrower.cat==='Moderate'?'Recent behaviour shows some emerging signals that should be monitored and reviewed.':'Recent behaviour currently appears stable, but ongoing monitoring remains important.'}</HeroText><HeroMeta><span>Borrower <strong>{borrower.name}</strong></span><span>ID <strong>{borrower.id}</strong></span><span>Assessment <strong>{borrower.updated}</strong></span></HeroMeta></HeroLeft><HeroRight><Eyebrow $color="#A1ADA3">Risk score indicator</Eyebrow><ProgressTrack><Progress $score={borrower.risk} $color={color}/></ProgressTrack><Scale><span>0 Low</span><span>50 Moderate</span><span>100 Critical</span></Scale><HeroInsight><strong>Why this classification</strong>The internal risk score combines recent repayment delays, missed and partial payments, declining balance signals and income stability indicators. It is an illustrative internal score, not a probability of default.</HeroInsight></HeroRight></Hero>
  <KpiGrid>
   <Kpi><KpiTop><KpiLabel>Credit Score</KpiLabel><Icon $bg="#E76F3518" $color="#E76F35"><Gauge size={18}/></Icon></KpiTop><KpiValue>{borrower.credit}</KpiValue><KpiSub>Historical bureau score · illustrative 300–900 scale</KpiSub><MiniProgress $width={Math.max(0,(borrower.credit-300)/6)} $color="#E76F35"/></Kpi>
   <Kpi><KpiTop><KpiLabel>Repayment Behaviour</KpiLabel><Icon $bg="#E6A23C18" $color="#E6A23C"><TrendingDown size={18}/></Icon></KpiTop><KpiValue>Unavailable</KpiValue><KpiSub>On-time history is unavailable. Recorded delays: {borrower.delay}; partial: {borrower.partial}; missed: {borrower.missed}.</KpiSub></Kpi>
   <Kpi><KpiTop><KpiLabel>Debt-to-Income Ratio</KpiLabel><Icon $bg="#D94B4518" $color="#D94B45"><CircleDollarSign size={18}/></Icon></KpiTop><KpiValue>Unavailable</KpiValue><KpiSub>Exact monthly income and debt obligations are not present in the current demo record.</KpiSub></Kpi>
   <Kpi><KpiTop><KpiLabel>Risk Factors</KpiLabel><Icon $bg="#D94B4518" $color="#D94B45"><ShieldAlert size={18}/></Icon></KpiTop><KpiValue>{factors.filter(f=>f.severity==='High'||f.severity==='Critical').length}</KpiValue><KpiSub>High / critical factors identified from current demo fields.</KpiSub></Kpi>
  </KpiGrid>
  <Section><SectionHeader><div><h2>AI Risk Analysis</h2><p>Explainable assessment summary based only on current synthetic fields.</p></div></SectionHeader><AIGrid><Summary><SummaryTitle><BrainCircuit size={18} color="#E76F35"/>AI assessment summary</SummaryTitle><SummaryText>{borrower.name} has a historical credit score of {borrower.credit}, but recent repayment and balance signals indicate {category.toLowerCase()} current risk. The internal score of {borrower.risk}/100 is an illustrative rule-based estimate, not a probability of default.</SummaryText></Summary><InsightGrid><Insight $positive><InsightTitle><CheckCircle2 size={16} color="#27966B"/>Positive indicators</InsightTitle>{positive.map(x=><InsightItem key={x}>{x}</InsightItem>)}</Insight><Insight><InsightTitle><AlertTriangle size={16} color="#D94B45"/>Negative indicators</InsightTitle>{negative.map(x=><InsightItem key={x}>{x}</InsightItem>)}</Insight></InsightGrid></AIGrid></Section>
  <Section><SectionHeader><div><h2>Risk Factors</h2><p>Individual factors contributing to the current illustrative assessment.</p></div></SectionHeader><FactorGrid>{factors.map(f=><Factor key={f.name}><FactorTop><FactorName>{f.name}</FactorName><Severity $bg={f.severity==='Critical'?'#EF5B6418':f.severity==='High'?'#D94B4518':f.severity==='Moderate'?'#E6A23C18':'#27966B18'} $color={f.severity==='Critical'?'#EF5B64':f.severity==='High'?'#D94B45':f.severity==='Moderate'?'#E6A23C':'#27966B'}>{f.severity}</Severity></FactorTop><FactorText>{f.text}</FactorText><FactorData><span>Supporting data <strong>{f.data}</strong></span><span>Impact <strong>{f.impact}</strong></span></FactorData></Factor>)}</FactorGrid></Section>
 </Page></DashboardShell>
}
