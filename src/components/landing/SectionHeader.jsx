import styled from 'styled-components'

const Wrap=styled.div`max-width:${p=>p.wide?'820px':'680px'};margin-bottom:42px`
const Eyebrow=styled.div`color:${p=>p.theme.landingAccent};font-size:12px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;margin-bottom:14px`
const Title=styled.h2`font-size:clamp(34px,4vw,52px);line-height:1.08;letter-spacing:-2px;margin:0 0 16px;color:${p=>p.theme.landingText}`
const Copy=styled.p`font-size:17px;line-height:1.7;color:${p=>p.theme.landingMuted};margin:0`

export default function SectionHeader({eyebrow,title,copy,wide=false}) {
 return <Wrap wide={wide}><Eyebrow>{eyebrow}</Eyebrow><Title>{title}</Title>{copy&&<Copy>{copy}</Copy>}</Wrap>
}
