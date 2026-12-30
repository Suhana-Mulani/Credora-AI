import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled, { keyframes } from 'styled-components'
import { ArrowRight, CheckCircle2, Eye, EyeOff, LoaderCircle, ShieldCheck } from 'lucide-react'
import Logo from '../common/Logo.jsx'
import LoginVisual from './LoginVisual.jsx'

const enter=keyframes`from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}`
const spin=keyframes`to{transform:rotate(360deg)}`
const Page=styled.main`min-height:100vh;background:#F7F5F0;padding:24px;display:grid;place-items:center;@media(max-width:600px){padding:0}`
const Card=styled.div`width:min(1180px,100%);min-height:720px;display:grid;grid-template-columns:1.15fr .85fr;background:#F7F5F0;border:1px solid #E6E1D9;border-radius:22px;overflow:hidden;box-shadow:0 26px 80px rgba(25,25,25,.16);animation:${enter} .45s ease-out;@media(max-width:900px){grid-template-columns:1fr;max-width:720px}`
const FormPanel=styled.section`padding:42px 56px;background:#F7F5F0;display:grid;align-content:start;@media(max-width:900px){padding:38px 32px}@media(max-width:600px){padding:28px 22px}`
const FormWrap=styled.div`margin-top:42px`
const Eyebrow=styled.div`color:#E76F35;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-bottom:10px`
const Title=styled.h1`font-size:30px;line-height:1.15;margin:0 0 9px;color:#191919`
const Sub=styled.p`color:#77736E;font-size:14px;line-height:1.6;margin:0`
const Form=styled.form`display:grid;gap:15px;margin-top:24px`
const Field=styled.div`display:grid;gap:7px`
const Label=styled.label`font-size:12px;font-weight:700;color:#191919`
const Input=styled.input`width:100%;height:45px;padding:0 13px;border:1px solid ${p=>p.error?'#D94B45':'#E6E1D9'};border-radius:9px;background:#fff;color:#191919;outline:none;transition:border-color .18s,box-shadow .18s;&:focus{border-color:#E76F35;box-shadow:0 0 0 3px #E76F3518}&::placeholder{color:#AAA59F}`
const Select=styled.select`width:100%;height:45px;padding:0 13px;border:1px solid ${p=>p.error?'#D94B45':'#E6E1D9'};border-radius:9px;background:#fff;color:#191919;outline:none;&:focus{border-color:#E76F35;box-shadow:0 0 0 3px #E76F3518}`
const PasswordWrap=styled.div`position:relative`
const EyeButton=styled.button`position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:#77736E;padding:5px`
const Error=styled.div`font-size:11px;color:#D94B45`
const Strength=styled.div`display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:2px`
const Bar=styled.span`height:3px;border-radius:3px;background:${p=>p.active?p.color:'#E6E1D9'}`
const StrengthText=styled.div`font-size:10px;color:${p=>p.color};margin-top:2px`
const Terms=styled.label`display:flex;align-items:flex-start;gap:9px;font-size:12px;color:#77736E;line-height:1.5;input{accent-color:#E76F35;margin-top:2px}`
const Submit=styled.button`height:47px;border:0;border-radius:9px;background:#E76F35;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;gap:9px;box-shadow:0 8px 22px rgba(231,111,53,.22);transition:.18s;&:hover:not(:disabled){background:#C95D2A;transform:translateY(-1px)}&:disabled{opacity:.55;cursor:not-allowed}`
const Spinner=styled(LoaderCircle)`animation:${spin} 1s linear infinite`
const Feedback=styled.div`padding:11px 12px;border-radius:9px;background:${p=>p.error?'#FBE8E7':'#E8F4EE'};color:${p=>p.error?'#D94B45':'#27966B'};font-size:12px;display:flex;align-items:center;gap:8px`
const SignIn=styled.div`margin-top:18px;text-align:center;font-size:12px;color:#77736E;a{color:#E76F35;font-weight:700}`
const DemoNote=styled.div`display:flex;gap:7px;align-items:flex-start;color:#77736E;font-size:10px;line-height:1.5;margin-top:8px`

const roles=['Administrator','Credit Risk Manager','Collection Agent']
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/

function passwordScore(password){
 return [password.length>=8,/[A-Z]/.test(password),/[0-9]/.test(password),/[^A-Za-z0-9]/.test(password)].filter(Boolean).length
}

export default function RegistrationPage(){
 const nav=useNavigate(),[show,setShow]=useState(false),[showConfirm,setShowConfirm]=useState(false),[loading,setLoading]=useState(false),[success,setSuccess]=useState(false),[error,setError]=useState('')
 const [values,setValues]=useState({name:'',email:'',password:'',confirm:'',role:'',terms:false})
 const [touched,setTouched]=useState({})
 const score=useMemo(()=>passwordScore(values.password),[values.password])
 const strength=score===0?['', '#E6E1D9']:score===1?['Weak','#D94B45']:score===2?['Fair','#E6A23C']:score===3?['Good','#27966B']:['Strong','#27966B']
 const errors={}
 if(!values.name.trim())errors.name='Full name is required.'
 if(!values.email.trim())errors.email='Work email is required.'
 else if(!emailPattern.test(values.email))errors.email='Enter a valid work email.'
 if(!values.password)errors.password='Password is required.'
 else if(values.password.length<8)errors.password='Use at least 8 characters.'
 if(!values.confirm)errors.confirm='Confirm your password.'
 else if(values.confirm!==values.password)errors.confirm='Passwords do not match.'
 if(!values.role)errors.role='Select your role.'
 if(!values.terms)errors.terms='Accept the terms to continue.'
 const valid=Object.keys(errors).length===0
 const change=e=>{const {name,value,type,checked}=e.target;setValues(v=>({...v,[name]:type==='checkbox'?checked:value}))}
 const blur=e=>setTouched(t=>({...t,[e.target.name]:true}))
 const submit=e=>{
  e.preventDefault()
  if(loading||!valid)return
  const stored=(localStorage.getItem('credora_demo_registrations')||'').split('|').filter(Boolean)
  if(stored.includes(values.email.trim().toLowerCase())){setError('An account with this work email already exists in this demo.');return}
  setLoading(true);setError('');setSuccess(false)
  window.setTimeout(()=>{
   localStorage.setItem('credora_demo_registrations',[...stored,values.email.trim().toLowerCase()].join('|'))
   setLoading(false);setSuccess(true);window.setTimeout(()=>nav('/dashboard'),850)
  },700)
 }
 return <Page><Card><LoginVisual/><FormPanel><Logo to="/" variant="dark" size={38}/><FormWrap><Eyebrow>Create your Credora workspace</Eyebrow><Title>Create your account</Title><Sub>Use your work details to start the Credora AI demo workspace.</Sub><Form onSubmit={submit} noValidate>
  <Field><Label htmlFor="name">Full name</Label><Input id="name" name="name" value={values.name} onChange={change} onBlur={blur} error={touched.name&&errors.name} placeholder="e.g. Aarav Sharma"/>{touched.name&&errors.name&&<Error>{errors.name}</Error>}</Field>
  <Field><Label htmlFor="email">Work email</Label><Input id="email" name="email" type="email" value={values.email} onChange={change} onBlur={blur} error={touched.email&&errors.email} placeholder="name@organisation.com"/>{touched.email&&errors.email&&<Error>{errors.email}</Error>}</Field>
  <Field><Label htmlFor="password">Password</Label><PasswordWrap><Input id="password" name="password" type={show?'text':'password'} value={values.password} onChange={change} onBlur={blur} error={touched.password&&errors.password} placeholder="Create a strong password"/><EyeButton type="button" onClick={()=>setShow(!show)} aria-label={show?'Hide password':'Show password'}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</EyeButton></PasswordWrap>{values.password&&<><Strength>{[1,2,3,4].map(i=><Bar key={i} active={i<=score} color={strength[1]}/>)}</Strength><StrengthText color={strength[1]}>{strength[0]} password</StrengthText></>}{touched.password&&errors.password&&<Error>{errors.password}</Error>}</Field>
  <Field><Label htmlFor="confirm">Confirm password</Label><PasswordWrap><Input id="confirm" name="confirm" type={showConfirm?'text':'password'} value={values.confirm} onChange={change} onBlur={blur} error={touched.confirm&&errors.confirm} placeholder="Re-enter your password"/><EyeButton type="button" onClick={()=>setShowConfirm(!showConfirm)} aria-label={showConfirm?'Hide confirmation':'Show confirmation'}>{showConfirm?<EyeOff size={17}/>:<Eye size={17}/>}</EyeButton></PasswordWrap>{touched.confirm&&errors.confirm&&<Error>{errors.confirm}</Error>}</Field>
  <Field><Label htmlFor="role">Role</Label><Select id="role" name="role" value={values.role} onChange={change} onBlur={blur} error={touched.role&&errors.role}><option value="">Select a role</option>{roles.map(r=><option key={r}>{r}</option>)}</Select>{touched.role&&errors.role&&<Error>{errors.role}</Error>}</Field>
  <Terms><input name="terms" type="checkbox" checked={values.terms} onChange={change} onBlur={blur}/>I agree to the Terms and Conditions and Privacy Policy.</Terms>{touched.terms&&errors.terms&&<Error>{errors.terms}</Error>}
  {error&&<Feedback error><ShieldCheck size={15}/>{error}</Feedback>}
  {success&&<Feedback><CheckCircle2 size={15}/>Account created. Opening the demo workspace...</Feedback>}
  <Submit disabled={!valid||loading||success}>{loading?<><Spinner size={17}/>Creating account...</>:success?<><CheckCircle2 size={17}/>Account created</>:<>Create Account <ArrowRight size={16}/></>}</Submit>
  <DemoNote><ShieldCheck size={13}/>Demo registration is local only. No API request is sent and no live account is created.</DemoNote>
 </Form><SignIn>Already have an account? <Link to="/login">Sign in</Link></SignIn></FormWrap></FormPanel></Card></Page>
}
