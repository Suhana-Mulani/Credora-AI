import { useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ChartCard, ChartHeader, ChartSurface, ChartLegend, LegendItem, LegendDot, TooltipBox, TooltipTitle, TooltipText } from './ChartPrimitives.jsx'

const colors={Low:'#27966B',Medium:'#E6A23C',High:'#D94B45',Critical:'#EF5B64'}
function TooltipView({active,payload}){if(!active||!payload?.length)return null;const x=payload[0].payload;return <TooltipBox><TooltipTitle>{x.label}</TooltipTitle><TooltipText>{x.count.toLocaleString()} borrowers · {x.value}%</TooltipText></TooltipBox>}

export default function RiskDonut({data=[],total=0}){
 const [selected,setSelected]=useState(null)
 const low=data.find(x=>x.name==='Low')?.value||0
 const medium=data.find(x=>x.name==='Moderate')?.value||0
 const high=(data.find(x=>x.name==='High')?.value||0)+(data.find(x=>x.name==='Critical')?.value||0)
 const rows=[{name:'Low',label:'Low Risk',value:low,count:Math.round(total*low/100),color:colors.Low},{name:'Medium',label:'Medium Risk',value:medium,count:Math.round(total*medium/100),color:colors.Medium},{name:'High',label:'High Risk',value:high,count:Math.round(total*high/100),color:colors.High}]
 if(!data.length)return <ChartCard><ChartHeader><div><h2>Portfolio Risk Distribution</h2><p>Current borrower risk mix</p></div></ChartHeader><ChartSurface height={280}><div style={{height:'100%',display:'grid',placeItems:'center',color:'#77736E',fontSize:12}}>No risk distribution data available.</div></ChartSurface></ChartCard>
 return <ChartCard><ChartHeader><div><h2>Portfolio Risk Distribution</h2><p>High includes critical · interactive legend</p></div></ChartHeader><ChartSurface height={280}><div style={{height:'100%',position:'relative'}}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={rows} dataKey="value" nameKey="label" innerRadius={68} outerRadius={104} paddingAngle={2} stroke="#F7F5F0" strokeWidth={2} cornerRadius={3} animationDuration={800} activeIndex={selected===null?undefined:rows.findIndex(x=>x.name===selected)} onMouseEnter={(_,i)=>setSelected(rows[i].name)} onMouseLeave={()=>setSelected(null)}>{rows.map(x=><Cell key={x.name} fill={x.color} opacity={selected&&selected!==x.name? .35:1}/>)}</Pie><Tooltip content={<TooltipView/>}/></PieChart></ResponsiveContainer><div style={{position:'absolute',inset:0,display:'grid',placeContent:'center',textAlign:'center',pointerEvents:'none'}}><strong style={{fontSize:24,color:'#191919'}}>{total.toLocaleString()}</strong><span style={{fontSize:9,color:'#77736E',letterSpacing:.12}}>BORROWERS</span></div></div></ChartSurface><ChartLegend>{rows.map(x=><LegendItem key={x.name} $muted={selected&&selected!==x.name} onClick={()=>setSelected(selected===x.name?null:x.name)}><LegendDot color={x.color}/>{x.label} · {x.value}%</LegendItem>)}</ChartLegend></ChartCard>
}
