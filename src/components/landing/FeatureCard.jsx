import styled from 'styled-components'

const Card=styled.article`padding:26px;border:1px solid ${p=>p.theme.landingBorder};border-radius:12px;background:${p=>p.theme.landingSurface};transition:border-color .18s,transform .18s,box-shadow .18s;&:hover{border-color:${p=>p.theme.landingAccent};transform:translateY(-2px);box-shadow:0 14px 34px rgba(32,37,34,.08)}`
const Icon=styled.div`width:42px;height:42px;border-radius:10px;background:${p=>p.theme.landingAccentSoft};color:${p=>p.theme.landingAccent};display:grid;place-items:center;margin-bottom:20px`
const Title=styled.h3`font-size:18px;margin:0 0 10px;color:${p=>p.theme.landingText}`
const Copy=styled.p`font-size:14px;line-height:1.65;color:${p=>p.theme.landingMuted};margin:0`

export default function FeatureCard({icon:IconComponent,title,copy}) {
 return <Card><Icon><IconComponent size={21}/></Icon><Title>{title}</Title><Copy>{copy}</Copy></Card>
}
