import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import styled, { createGlobalStyle, keyframes, ThemeProvider } from 'styled-components'
import { theme } from './styles/theme.js'
import LandingPage from './components/landing/LandingPage.jsx'
import DashboardShell from './components/dashboard/DashboardShell.jsx'
import OverviewDashboard from './components/dashboard/OverviewDashboard.jsx'
import LoginVisual from './components/auth/LoginVisual.jsx'
import RegistrationPage from './components/auth/RegistrationPage.jsx'
import Logo from './components/common/Logo.jsx'
import FinancialHealthChart from './components/dashboard/charts/FinancialHealthChart.jsx'
import RiskAssessmentPage from './components/dashboard/RiskAssessmentPage.jsx'
import { BorrowersPage, ProfilePage, AlertsPage, InterventionPage, AuditPage } from './components/dashboard/AuthenticatedPages.jsx'
import PortfolioAnalyticsPage from './components/dashboard/PortfolioAnalyticsPage.jsx'
import SettingsPage from './components/dashboard/SettingsPage.jsx'
import AIInsightsPage from './components/dashboard/AIInsightsPage.jsx'
import AssessmentHistoryPage from './components/dashboard/AssessmentHistoryPage.jsx'
import { Area, AreaChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, ArrowRight, Bell, CheckCircle2, ChevronRight, CircleDollarSign, Eye, EyeOff, FileText, LayoutDashboard, LockKeyhole, Menu, Search, TrendingDown, Users } from 'lucide-react'

const Global = createGlobalStyle`
  :root{--surface-bg:${p=>p.theme.bg};--surface-sidebar:${p=>p.theme.sidebar};--surface-card:${p=>p.theme.card};--surface-elevated:${p=>p.theme.elevated};--surface-hover:${p=>p.theme.hover};--surface-border:${p=>p.theme.border};--surface-shadow:${p=>p.theme.shadow};--surface-shadow-elevated:${p=>p.theme.shadowElevated}}
  *{box-sizing:border-box} html{scroll-behavior:smooth} body{margin:0;background:${p=>p.theme.bg};color:${p=>p.theme.text};font-family:Inter,Arial,sans-serif} button,input,select{font:inherit} button,a{cursor:pointer} a{text-decoration:none;color:inherit} button{transition:background .18s,border-color .18s,color .18s,transform .18s} button:hover{filter:brightness(1.06)} ::selection{background:#E76F3555}
`
const Page=styled.div`min-height:100vh;background:${p=>p.theme.bg}`
const Container=styled.div`max-width:1180px;margin:auto;padding:0 24px`
const Btn=styled.button`border:0;border-radius:8px;padding:12px 18px;background:${p=>p.primary?'#E76F35':p.ghost?'transparent':'#fff'};color:${p=>p.ghost?'#77736E':'#fff'};font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:${p=>p.ghost?'1px solid #E6E1D9':'0'};box-shadow:${p=>p.primary?'0 7px 18px rgba(231,111,53,.18)':'none'}&:hover{background:${p=>p.ghost?'#F7F5F0':p.primary?'#C95D2A':'#F7F5F0'}`
const Eyebrow=styled.div`color:${p=>p.theme.accentSecondary};font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;margin-bottom:18px`
const Grid=styled.div`display:grid;grid-template-columns:repeat(${p=>p.cols||3},1fr);gap:18px;@media(max-width:900px){grid-template-columns:1fr 1fr}@media(max-width:600px){grid-template-columns:1fr}`
const Card=styled.div`background:#fff;border:1px solid #E6E1D9;border-radius:12px;padding:22px;box-shadow:0 8px 24px rgba(25,25,25,.035);transition:border-color .18s,background .18s;&:hover{border-color:#D8C6BC}`
const alertIn=keyframes`from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}`
const listFade=keyframes`from{opacity:.35}to{opacity:1}`
const AlertList=styled.div`animation:${listFade} .22s ease-out`
const AlertCard=styled(Card)`animation:${alertIn} .42s ease-out both;animation-delay:${p=>p.$delay||0}s;transition:border-color .18s,box-shadow .18s,transform .18s;&:hover{border-color:#E76F35;box-shadow:0 10px 28px rgba(25,25,25,.07);transform:translateY(-2px)}`
const RiskDistributionCard=styled(Card)`padding:20px`
const RiskChartLayout=styled.div`display:grid;grid-template-columns:minmax(210px,1fr) 170px;gap:16px;align-items:center;@media(max-width:1100px){grid-template-columns:1fr}`
const RiskChartSurface=styled.div`height:258px;background:#101412;border:1px solid #344238;border-radius:12px;position:relative;overflow:hidden`
const RiskChartWrap=styled.div`height:100%;width:100%;position:relative`
const RiskCenter=styled.div`position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none`
const RiskCenterValue=styled.strong`font-size:24px;color:#FFFFFF;line-height:1`
const RiskCenterLabel=styled.span`font-size:9px;color:#A1ADA3;letter-spacing:.12em;margin-top:7px`
const RiskLegend=styled.div`display:grid;gap:8px;background:#29352D;border:1px solid #344238;border-radius:12px;padding:12px`
const RiskLegendItem=styled.div`display:grid;grid-template-columns:10px 1fr auto;gap:8px;align-items:center;padding:7px 2px;border-bottom:1px solid #344238;&:last-child{border-bottom:0}`
const RiskLegendDot=styled.span`width:8px;height:8px;border-radius:2px;background:${p=>p.color}`
const RiskLegendName=styled.span`font-size:12px;color:#FFFFFF`
const RiskLegendCount=styled.strong`font-size:12px;color:#A1ADA3`
const RiskTooltipBox=styled.div`background:#29352D;border:1px solid #344238;border-radius:9px;padding:10px 12px;box-shadow:0 12px 30px rgba(0,0,0,.35)`
const RiskTooltipName=styled.div`font-size:12px;color:#FFFFFF;margin-bottom:5px`
const RiskTooltipValue=styled.div`font-size:12px;color:#A1ADA3`
const IconBox=styled.div`width:42px;height:42px;border-radius:11px;background:#E76F3518;color:${p=>p.theme.accentSecondary};display:grid;place-items:center;margin-bottom:18px`
const Muted=styled.p`color:#7A7A74;line-height:1.6;margin:0;font-size:14px`

const borrowers=[
 {id:'LS-1001',name:'Aarav Sharma',employment:'Salaried',income:'₹8–12L',loan:'₹12,00,000',outstanding:'₹17,40,000',emi:'₹28,500',status:'Active',credit:782,risk:78,cat:'Critical',scoreSource:'Illustrative bureau',updated:'14 Dec 2025',active:4,overdue:1,history:'8 years',delay:3,partial:2,missed:1,balance:42},
 {id:'LS-1002',name:'Meera Iyer',employment:'Self-employed',income:'₹6–8L',loan:'₹8,50,000',outstanding:'₹5,10,000',emi:'₹21,000',status:'Active',credit:741,risk:46,cat:'Moderate',scoreSource:'Illustrative bureau',updated:'11 Dec 2025',active:3,overdue:0,history:'6 years',delay:1,partial:0,missed:0,balance:68},
 {id:'LS-1003',name:'Rohan Kapoor',employment:'Salaried',income:'₹12–18L',loan:'₹18,00,000',outstanding:'₹10,80,000',emi:'₹39,500',status:'Active',credit:816,risk:18,cat:'Low',scoreSource:'Illustrative bureau',updated:'10 Dec 2025',active:5,overdue:0,history:'10 years',delay:0,partial:0,missed:0,balance:82},
 {id:'LS-1004',name:'Nisha Patel',employment:'Professional',income:'₹10–15L',loan:'₹15,00,000',outstanding:'₹9,20,000',emi:'₹34,000',status:'Active',credit:695,risk:62,cat:'High',scoreSource:'Illustrative bureau',updated:'09 Dec 2025',active:4,overdue:1,history:'7 years',delay:2,partial:1,missed:0,balance:51},
 {id:'LS-1005',name:'Kabir Singh',employment:'Salaried',income:'₹5–7L',loan:'₹6,50,000',outstanding:'₹4,20,000',emi:'₹17,500',status:'Overdue',credit:618,risk:86,cat:'Critical',scoreSource:'Illustrative bureau',updated:'08 Dec 2025',active:2,overdue:2,history:'5 years',delay:4,partial:2,missed:2,balance:31},
 {id:'LS-1006',name:'Ishita Rao',employment:'Professional',income:'₹9–14L',loan:'₹9,50,000',outstanding:'₹6,35,000',emi:'₹24,500',status:'Active',credit:765,risk:24,cat:'Low',scoreSource:'Illustrative bureau',updated:'07 Dec 2025',active:4,overdue:0,history:'8 years',delay:0,partial:0,missed:0,balance:79},
 {id:'LS-1007',name:'Dev Malhotra',employment:'Self-employed',income:'₹7–10L',loan:'₹11,00,000',outstanding:'₹7,85,000',emi:'₹30,000',status:'Active',credit:704,risk:54,cat:'Moderate',scoreSource:'Illustrative bureau',updated:'06 Dec 2025',active:3,overdue:1,history:'6 years',delay:1,partial:1,missed:0,balance:58},
 {id:'LS-1008',name:'Zoya Khan',employment:'Salaried',income:'₹14–20L',loan:'₹22,00,000',outstanding:'₹13,20,000',emi:'₹48,000',status:'Active',credit:825,risk:12,cat:'Low',scoreSource:'Illustrative bureau',updated:'05 Dec 2025',active:6,overdue:0,history:'11 years',delay:0,partial:0,missed:0,balance:88},
 {id:'LS-1009',name:'Vihaan Gupta',employment:'Salaried',income:'₹6–9L',loan:'₹7,80,000',outstanding:'₹5,45,000',emi:'₹20,500',status:'Active',credit:671,risk:49,cat:'Moderate',scoreSource:'Illustrative bureau',updated:'04 Dec 2025',active:3,overdue:0,history:'5 years',delay:1,partial:0,missed:0,balance:64},
 {id:'LS-1010',name:'Anaya Bose',employment:'Professional',income:'₹5–7L',loan:'₹5,60,000',outstanding:'₹4,10,000',emi:'₹16,000',status:'Overdue',credit:638,risk:72,cat:'High',scoreSource:'Illustrative bureau',updated:'03 Dec 2025',active:2,overdue:2,history:'4 years',delay:3,partial:1,missed:1,balance:39},
 {id:'LS-1011',name:'Reyansh Joshi',employment:'Salaried',income:'₹10–16L',loan:'₹13,50,000',outstanding:'₹8,25,000',emi:'₹34,500',status:'Active',credit:792,risk:21,cat:'Low',scoreSource:'Illustrative bureau',updated:'02 Dec 2025',active:5,overdue:0,history:'9 years',delay:0,partial:0,missed:0,balance:84},
 {id:'LS-1012',name:'Tara Menon',employment:'Self-employed',income:'₹7–11L',loan:'₹9,00,000',outstanding:'₹6,15,000',emi:'₹23,000',status:'Active',credit:728,risk:58,cat:'Moderate',scoreSource:'Illustrative bureau',updated:'01 Dec 2025',active:3,overdue:1,history:'7 years',delay:2,partial:1,missed:0,balance:55}
]
const cash=[{m:'Jul',cash:74,repay:61},{m:'Aug',cash:77,repay:65},{m:'Sep',cash:72,repay:68},{m:'Oct',cash:81,repay:70},{m:'Nov',cash:78,repay:73},{m:'Dec',cash:86,repay:76}]
const riskHistory=[
 {m:'Jul',high:230,medium:410,low:608},
 {m:'Aug',high:238,medium:402,low:608},
 {m:'Sep',high:232,medium:407,low:609},
 {m:'Oct',high:245,medium:397,low:606},
 {m:'Nov',high:249,medium:390,low:609},
 {m:'Dec',high:237,medium:387,low:624}
]
const onTimeHistory=[
 {m:'Jul',onTime:1098},
 {m:'Aug',onTime:1112},
 {m:'Sep',onTime:1105},
 {m:'Oct',onTime:1134},
 {m:'Nov',onTime:1151},
 {m:'Dec',onTime:1168}
]
const pie=[{name:'Low',value:42,color:'#27966B'},{name:'Moderate',value:31,color:'#E6A23C'},{name:'High',value:19,color:'#D94B45'},{name:'Critical',value:8,color:'#EF5B64'}]
const alerts=[
 {borrower:'Aarav Sharma',type:'Repeated EMI delays',severity:'Critical',date:'28 Dec 2025',factor:'3 consecutive delays, partial payments, falling balance',action:'Call borrower and offer structured review'},
 {borrower:'Kabir Singh',type:'Missed EMI',severity:'Critical',date:'27 Dec 2025',factor:'2 missed payments, declining income, high utilisation',action:'Escalate to collection manager'},
 {borrower:'Nisha Patel',type:'Declining balance',severity:'High',date:'25 Dec 2025',factor:'Closing balance down 31% in 4 months',action:'Review transaction pattern'},
 {borrower:'Meera Iyer',type:'Income instability',severity:'Moderate',date:'22 Dec 2025',factor:'Inflow variance increased',action:'Request updated income evidence'}
]

function RiskTooltip({active,payload}) {
 if(!active||!payload?.length)return null
 const entry=payload[0].payload
 return <RiskTooltipBox><RiskTooltipName>{entry.label}</RiskTooltipName><RiskTooltipValue>{entry.count.toLocaleString()} borrowers · {entry.value}%</RiskTooltipValue></RiskTooltipBox>
}

function Landing(){return <LandingPage/>}

function Auth({register=false}) {
 const nav=useNavigate(),[show,setShow]=useState(false),[err,setErr]=useState('')
 const submit=e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(!d.get('email')||!d.get('password')){setErr('Please complete the required fields.');return}nav('/dashboard')}
 return <Page><Container style={{minHeight:'100vh',display:'grid',placeItems:'center',paddingTop:24,paddingBottom:24}}><AuthCard><LoginVisual/><AuthFormPanel><Logo to="/" variant="dark" size={38}/><AuthFormContent><Eyebrow>{register?'Create demo account':'Welcome back'}</Eyebrow><h2 style={{fontSize:30,margin:'0 0 8px',color:'#191919'}}>{register?'Start your demo':'Login to Credora'}</h2><AuthMuted>{register?'Create a fictional NBFC workspace.':'Use any work email and password to enter the demo.'}</AuthMuted><form onSubmit={submit} style={{marginTop:24,display:'grid',gap:14}}>{register&&<AuthInput name="name" placeholder="Full name"/>}<AuthInput name="email" type="email" placeholder="Work email"/>{register&&<AuthInput name="org" placeholder="Organisation"/>}<div style={{position:'relative'}}><AuthInput name="password" type={show?'text':'password'} placeholder="Password"/><button type="button" onClick={()=>setShow(!show)} style={{position:'absolute',right:12,top:12,background:'none',border:0,color:'#7A7A74'}}>{show?<EyeOff/>:<Eye/>}</button></div>{!register&&<Link to="/forgot-password" style={{fontSize:12,color:'#E76F35',textAlign:'right'}}>Forgot password?</Link>}{err&&<div style={{color:'#D94B45',fontSize:'13px'}}>{err}</div>}<AuthBtn primary type="submit">{register?'Create account':'Login'} <ArrowRight size={16}/></AuthBtn></form><div style={{marginTop:18,textAlign:'center',fontSize:13,color:'#7A7A74'}}>{register?'Already have an account?':'New to Credora?'} <Link to={register?'/login':'/register'} style={{color:'#E76F35'}}>{register?'Login':'Create account'}</Link></div></AuthFormContent></AuthFormPanel></AuthCard></Container></Page>
}
const Input=styled.input`width:100%;padding:13px 14px;border-radius:9px;border:1px solid #E6E1D9;background:#fff;color:#191919;outline:none;&:focus{border-color:#E76F35}`
const AuthCard=styled.div`width:100%;max-width:1180px;min-height:720px;display:grid;grid-template-columns:1.15fr .85fr;background:#F7F5F0;border:1px solid #E6E1D9;border-radius:22px;overflow:hidden;box-shadow:0 26px 80px rgba(25,25,25,.16);@media(max-width:900px){grid-template-columns:1fr;max-width:720px}`
const AuthFormPanel=styled.div`padding:42px 56px;background:#F7F5F0;display:grid;align-content:start;@media(max-width:900px){padding:38px 32px}@media(max-width:600px){padding:30px 22px}`
const AuthFormContent=styled.div`margin-top:58px`
const AuthMuted=styled.p`color:#7A7A74;line-height:1.6;margin:0;font-size:14px`
const AuthInput=styled.input`width:100%;padding:13px 14px;border-radius:9px;border:1px solid #E6E1D9;background:#fff;color:#191919;outline:none;&:focus{border-color:#E76F35}`
const AuthBtn=styled(Btn)`background:${p=>p.primary?'#E76F35':'#fff'};color:#fff;box-shadow:${p=>p.primary?'0 8px 22px rgba(231,111,53,.22)':'none'}`

function ForgotPassword(){
 const [sent,setSent]=useState(false),[err,setErr]=useState('')
 const submit=e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(!d.get('email')){setErr('Please enter your work email.');return}setErr('');setSent(true)}
 return <Page><Container style={{minHeight:'100vh',display:'grid',placeItems:'center',paddingTop:24,paddingBottom:24}}><AuthCard><LoginVisual/><AuthFormPanel><Logo to="/" variant="dark" size={38}/><AuthFormContent><Eyebrow>Account recovery</Eyebrow><h2 style={{fontSize:30,margin:'0 0 8px',color:'#191919'}}>Forgot your password?</h2><AuthMuted>Enter your work email to request a password reset. This demo does not send live email.</AuthMuted><form onSubmit={submit} style={{marginTop:24,display:'grid',gap:14}}><AuthInput name="email" type="email" placeholder="Work email"/>{err&&<div style={{color:'#D94B45',fontSize:'13px'}}>{err}</div>}{sent&&<div style={{color:'#27966B',fontSize:'13px'}}>Reset request recorded for this demo.</div>}<AuthBtn primary type="submit">Request reset <ArrowRight size={16}/></AuthBtn></form><div style={{marginTop:18,textAlign:'center',fontSize:13,color:'#7A7A74'}}><Link to="/login" style={{color:'#E76F35'}}>Back to login</Link></div></AuthFormContent></AuthFormPanel></AuthCard></Container></Page>
}

function Shell({children}){return <DashboardShell>{children}</DashboardShell>}

function Dashboard(){
 return <DashboardShell><OverviewDashboard borrowers={borrowers} cash={cash} pie={pie} alerts={alerts} riskHistory={riskHistory} onTimeHistory={onTimeHistory}/></DashboardShell>
}

function Borrowers(){
 return <BorrowersPage borrowers={borrowers}/>
}

function Profile(){
 return <ProfilePage borrowers={borrowers}/>
}

function Alerts(){return <AlertsPage alerts={alerts}/>}
function Intervention(){return <InterventionPage/>}
function Audit(){return <AuditPage/>}
function Settings(){return <SettingsPage/>}

function AppRoutes(){
 return <Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<RegistrationPage/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/borrowers" element={<Borrowers/>}/><Route path="/borrower/:id" element={<Profile/>}/><Route path="/alerts" element={<Alerts/>}/><Route path="/interventions" element={<Intervention/>}/><Route path="/audit" element={<Audit/>}/><Route path="/risk-assessment" element={<RiskAssessmentPage borrowers={borrowers}/>}/><Route path="/portfolio-analytics" element={<PortfolioAnalyticsPage borrowers={borrowers} pie={pie}/>}/><Route path="/ai-insights" element={<AIInsightsPage alerts={alerts}/>}/><Route path="/assessment-history" element={<AssessmentHistoryPage/>}/><Route path="/settings" element={<Settings/>}/></Routes>
}
export default function App(){return <ThemeProvider theme={theme}><Global/><BrowserRouter><AppRoutes/></BrowserRouter></ThemeProvider>}

