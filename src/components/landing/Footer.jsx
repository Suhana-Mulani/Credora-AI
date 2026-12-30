import styled from 'styled-components'
import { Link } from 'react-router-dom'
import Logo from '../common/Logo.jsx'

const FooterWrap=styled.footer`background:#171D19;color:#FFFFFF;padding:54px 0 28px`
const Grid=styled.div`display:grid;grid-template-columns:1.5fr repeat(3,1fr);gap:42px;@media(max-width:760px){grid-template-columns:1fr 1fr}`
const Copy=styled.p`color:#A1ADA3;font-size:13px;line-height:1.7;max-width:320px;margin:18px 0`
const Column=styled.div`display:grid;gap:12px;color:#A1ADA3;font-size:13px;h4{color:#FFFFFF;margin:0 0 6px}`
const Bottom=styled.div`border-top:1px solid #344238;margin-top:42px;padding-top:24px;color:#A1ADA3;font-size:12px`

export default function Footer(){return <FooterWrap><Grid><div><Logo variant="light" size={34}/><Copy>AI-powered credit risk intelligence for NBFCs. Synthetic prototype for demonstration and evaluation.</Copy></div><Column><h4>Product</h4><a href="#platform">Platform</a><a href="#features">Features</a><a href="#how">How it works</a></Column><Column><h4>Company</h4><a href="#about">About us</a><Link to="/login">Login</Link><Link to="/register">Get started</Link></Column><Column><h4>Contact</h4><span>contact@credora.ai</span><span>Demo enquiries</span><span>Privacy · Terms</span></Column></Grid><Bottom>© 2026 Credora AI · Synthetic demo · Not a lending decision system</Bottom></FooterWrap>}
