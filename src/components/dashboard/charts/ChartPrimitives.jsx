import styled from 'styled-components'

export const ChartCard=styled.section`background:#fff;border:1px solid #E6E1D9;border-radius:12px;padding:20px;box-shadow:0 8px 24px rgba(25,25,25,.035);min-width:0`
export const ChartHeader=styled.div`display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:16px;h2{font-size:15px;margin:0 0 5px;color:#191919}p{font-size:10px;color:#77736E;margin:0}`
export const ChartSurface=styled.div`height:${p=>p.height||250}px;background:#F7F5F0;border:1px solid #E6E1D9;border-radius:10px;padding:${p=>p.pad||8}px`
export const ChartEmpty=styled.div`height:${p=>p.height||250}px;background:#F7F5F0;border:1px solid #E6E1D9;border-radius:10px;display:grid;place-items:center;text-align:center;color:#77736E;font-size:12px;padding:24px`
export const ChartLegend=styled.div`display:flex;flex-wrap:wrap;gap:12px;margin-top:12px`
export const LegendItem=styled.button`border:0;background:none;padding:3px;color:#77736E;font-size:10px;display:flex;align-items:center;gap:6px;cursor:pointer;opacity:${p=>p.$muted?'.42':'1'};transition:.18s;&:focus-visible{outline:2px solid #E76F35;outline-offset:2px}`
export const LegendDot=styled.span`width:8px;height:8px;border-radius:2px;background:${p=>p.color}`
export const TooltipBox=styled.div`background:#191919;border:1px solid #343434;border-radius:8px;padding:10px 12px;box-shadow:0 12px 30px rgba(25,25,25,.28);color:#fff`
export const TooltipTitle=styled.div`font-size:11px;font-weight:700;margin-bottom:5px`
export const TooltipText=styled.div`font-size:10px;color:#A1ADA3;line-height:1.5`
