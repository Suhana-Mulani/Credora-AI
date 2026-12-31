import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { Bell, BrainCircuit, ChevronDown, ClipboardList, Gauge, LayoutDashboard, Menu, Search, Settings, SlidersHorizontal, Users, X } from 'lucide-react'
import Logo from '../common/Logo.jsx'

const Wrap=styled.div`min-height:100vh;background:#F7F5F0;color:#191919;html[data-appearance='dark'] &{background:#101210;color:#F5F5F2}`
const Sidebar=styled.aside`position:fixed;inset:0 auto 0 0;width:248px;background:#191919;color:#FFFFFF;padding:24px 18px;z-index:40;box-shadow:10px 0 28px rgba(25,25,25,.08);@media(max-width:900px){transform:${p=>p.open?'translateX(0)':'translateX(-100%)'};transition:transform .22s}`
const WorkSpace=styled.div`margin:28px 8px 18px;padding:12px;border:1px solid #343434;border-radius:9px;background:#222;color:#A1ADA3;font-size:11px;strong{display:block;color:#fff;font-size:12px;margin-top:4px}`
const Nav=styled.nav`display:grid;gap:5px`
const NavItem=styled(NavLink)`display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:8px;color:#A1ADA3;font-size:13px;transition:.18s;&.active{background:#E76F3518;color:#E76F35;border-left:2px solid #E76F35}&:hover{background:#2A2A2A;color:#fff}`
const Main=styled.main`margin-left:248px;min-height:100vh;@media(max-width:900px){margin-left:0}`
const Topbar=styled.header`height:78px;position:sticky;top:0;z-index:30;background:#F7F5F0ee;backdrop-filter:blur(14px);border-bottom:1px solid #E6E1D9;display:flex;align-items:center;justify-content:space-between;padding:0 30px;html[data-appearance='dark'] &{background:#101210ee;border-color:#343734}@media(max-width:680px){padding:0 16px}`
const PageTitle=styled.div`strong{display:block;font-size:15px;color:#191919}span{font-size:11px;color:#7A7A74}`
const TopActions=styled.div`display:flex;align-items:center;gap:10px`
const SearchBox=styled.label`width:240px;height:38px;border:1px solid #E6E1D9;background:#fff;border-radius:8px;display:flex;align-items:center;gap:8px;padding:0 12px;color:#77736E;@media(max-width:760px){display:none}input{border:0;outline:0;background:none;width:100%;color:#191919}`
const IconButton=styled.button`width:38px;height:38px;border:1px solid #E6E1D9;background:#fff;border-radius:8px;color:#77736E;display:grid;place-items:center;position:relative;&:hover{border-color:#E76F35;color:#E76F35}`
const Profile=styled.div`display:flex;align-items:center;gap:9px;padding-left:5px;strong{display:block;font-size:12px;color:#191919}span{display:block;font-size:10px;color:#7A7A74}`
const Avatar=styled.div`width:34px;height:34px;border-radius:50%;background:#E76F35;color:#fff;display:grid;place-items:center;font-size:11px;font-weight:800`
const MenuButton=styled.button`display:none;background:none;border:0;color:#191919;@media(max-width:900px){display:grid}`
const Overlay=styled.div`display:none;@media(max-width:900px){display:${p=>p.open?'block':'none'};position:fixed;inset:0;background:#0006;z-index:35}`
const Content=styled.div`padding:30px;html[data-layout='compact'] &{padding:18px 24px}@media(max-width:680px){padding:22px 16px}`
const ProfilePanel=styled.div`position:absolute;left:18px;right:18px;bottom:22px;padding:12px;border:1px solid #343434;border-radius:10px;background:#222;display:flex;align-items:center;gap:10px;color:#fff;strong{display:block;font-size:11px}span{display:block;font-size:9px;color:#A1ADA3;margin-top:3px}`
const ProfileAvatar=styled.div`width:32px;height:32px;border-radius:50%;background:#E76F35;display:grid;place-items:center;font-size:10px;font-weight:800`
const Dropdown=styled.div`position:absolute;right:30px;top:64px;width:190px;background:#fff;border:1px solid #E6E1D9;border-radius:10px;padding:8px;box-shadow:0 14px 36px rgba(25,25,25,.12);z-index:50;display:${p=>p.open?'grid':'none'};gap:3px`
const DropdownItem=styled.button`border:0;background:none;text-align:left;padding:9px 10px;border-radius:7px;color:#191919;font-size:11px;&:hover{background:#F7F5F0;color:#E76F35}`

const items=[
 ['/dashboard','Overview',LayoutDashboard],
 ['/borrowers','Borrowers',Users],
 ['/risk-assessment','Risk Assessment',Gauge],
 ['/portfolio-analytics','Portfolio Analytics',SlidersHorizontal],
 ['/ai-insights','AI Insights',BrainCircuit],
 ['/assessment-history','Assessment History',ClipboardList],
 ['/settings','Settings',Settings]
]
const titles={'/dashboard':'Overview','/borrowers':'Borrowers','/risk-assessment':'Risk Assessment','/portfolio-analytics':'Portfolio Analytics','/ai-insights':'AI Insights','/assessment-history':'Assessment History','/settings':'Settings','/alerts':'Early Risk Alerts','/interventions':'Interventions','/audit':'Audit Log','/borrower':'Borrower Profile'}

export default function DashboardShell({children}){
 const [open,setOpen]=useState(false),[profileOpen,setProfileOpen]=useState(false),[profile,setProfile]=useState(()=>{try{return JSON.parse(localStorage.getItem('credora_profile'))||{name:'Admin Demo',role:'Credit Risk Manager'}}catch{return {name:'Admin Demo',role:'Credit Risk Manager'}}}),location=useLocation(),nav=useNavigate()
 useEffect(()=>{const refresh=()=>{try{setProfile(JSON.parse(localStorage.getItem('credora_profile'))||{name:'Admin Demo',role:'Credit Risk Manager'})}catch{}};window.addEventListener('credora-profile-updated',refresh);return()=>window.removeEventListener('credora-profile-updated',refresh)},[])
 const key=location.pathname.startsWith('/borrower/')?'/borrower':location.pathname
 const title=titles[key]||'Credora AI'
 const initials=profile.name?.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'AD'
 return <Wrap><Overlay open={open} onClick={()=>setOpen(false)}/><Sidebar open={open}><Logo to="/dashboard" variant="light" iconOnly size={34}/><WorkSpace>ACTIVE WORKSPACE<strong>NBFC Risk Intelligence</strong></WorkSpace><Nav>{items.map(([p,t,I])=><NavItem key={p} to={p} onClick={()=>setOpen(false)}><I size={17}/>{t}</NavItem>)}</Nav><ProfilePanel><ProfileAvatar>{initials}</ProfileAvatar><div><strong>{profile.name||'Admin Demo'}</strong><span>{profile.role||'Credit Risk Manager'}</span></div></ProfilePanel></Sidebar><Main><Topbar><div style={{display:'flex',alignItems:'center',gap:12}}><MenuButton onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</MenuButton><PageTitle><strong>{title}</strong><span>Credit risk intelligence workspace</span></PageTitle></div><TopActions><SearchBox><Search size={15}/><input onKeyDown={e=>{if(e.key==='Enter')nav('/borrowers')}} placeholder="Search borrowers..." aria-label="Search borrowers"/></SearchBox><IconButton aria-label="Notifications"><Bell size={17}/></IconButton><Profile onClick={()=>setProfileOpen(!profileOpen)} style={{cursor:'pointer'}}><Avatar>{initials}</Avatar><div><strong>{profile.name||'Admin Demo'}</strong><span>{profile.role||'Credit Risk Manager'}</span></div><ChevronDown size={14}/></Profile></TopActions><Dropdown open={profileOpen}><DropdownItem onClick={()=>nav('/settings')}>Profile & settings</DropdownItem><DropdownItem onClick={()=>nav('/audit')}>Audit log</DropdownItem><DropdownItem onClick={()=>nav('/login')}>Sign out</DropdownItem></Dropdown></Topbar><Content>{children}</Content></Main></Wrap>
}
