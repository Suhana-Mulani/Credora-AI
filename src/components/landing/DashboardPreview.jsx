import styled from "styled-components";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, CheckCircle2, Gauge } from "lucide-react";

const Frame = styled.div`
  background: #171d19;
  border: 1px solid #344238;
  border-radius: 16px;
  padding: 14px;
  box-shadow: 0 28px 70px rgba(32, 37, 34, 0.22);
  overflow: hidden;
`;
const TooltipBox = styled.div`
  background: #f7f5f0;
  border: 1px solid #e6e1d9;
  border-radius: 8px;
  padding: 9px 11px;
  box-shadow: 0 12px 30px rgba(25, 25, 25, 0.32);
  color: #191919;
`;
const TooltipTitle = styled.div`
  font-size: 10px;
  font-weight: 800;
  margin-bottom: 5px;
`;
const TooltipText = styled.div`
  font-size: 9px;
  color: #77736e;
  line-height: 1.5;
`;
const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 8px 14px;
  color: #a1ada3;
  font-size: 11px;
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  @media (max-width: 650px) {
    grid-template-columns: 1fr 1fr;
  }
`;
const Metric = styled.div`
  background: #202923;
  border: 1px solid #344238;
  border-radius: 9px;
  padding: 12px;
  small {
    display: block;
    color: #a1ada3;
    font-size: 9px;
    margin-bottom: 7px;
  }
  strong {
    font-size: 15px;
    color: #f1f4ef;
  }
`;
const Body = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 8px;
  margin-top: 8px;
  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;
const Panel = styled.div`
  background: #202923;
  border: 1px solid #344238;
  border-radius: 9px;
  padding: 13px;
`;
const PanelTitle = styled.div`
  font-size: 10px;
  color: #a1ada3;
  margin-bottom: 10px;
`;
const RiskRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 0;
  border-bottom: 1px solid #344238;
  color: #f1f4ef;
  font-size: 11px;
  &:last-child {
    border: 0;
  }
`;
const RiskDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${(p) => p.color};
  margin-right: 7px;
  display: inline-block;
`;
const Chart = styled.div`
  height: 122px;
`;
const data = [
  { m: "Jul", risk: 42, repay: 62 },
  { m: "Aug", risk: 48, repay: 65 },
  { m: "Sep", risk: 44, repay: 68 },
  { m: "Oct", risk: 57, repay: 71 },
  { m: "Nov", risk: 52, repay: 74 },
  { m: "Dec", risk: 62, repay: 76 },
];

function PreviewTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <TooltipBox>
      <TooltipTitle>{label}</TooltipTitle>
      {payload.map((x) => (
        <TooltipText key={x.dataKey}>
          {x.name === "risk" ? "Risk" : "Repayment"}: {x.value}
        </TooltipText>
      ))}
    </TooltipBox>
  );
}

export default function DashboardPreview() {
  return (
    <Frame>
      <Top>
        <span>Credora AI · Risk Intelligence</span>
        <span>LIVE SYNTHETIC DEMO</span>
      </Top>
      <Grid>
        <Metric>
          <small>PORTFOLIO EXPOSURE</small>
          <strong>₹84.6Cr</strong>
        </Metric>
        <Metric>
          <small>HIGH-RISK BORROWERS</small>
          <strong>38</strong>
        </Metric>
        <Metric>
          <small>EARLY WARNINGS</small>
          <strong>124</strong>
        </Metric>
        <Metric>
          <small>POTENTIAL NPA</small>
          <strong>₹2.4Cr</strong>
        </Metric>
      </Grid>
      <Body>
        <Panel>
          <PanelTitle>Repayment behaviour & risk trend</PanelTitle>
          <Chart>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid stroke="#344238" strokeDasharray="3 3" />
                <XAxis dataKey="m" hide />
                <YAxis hide />
                <Tooltip content={<PreviewTooltip />} />
                <Line dataKey="repay" stroke="#F7F5F0" strokeWidth={2} />
                <Line dataKey="risk" stroke="#D94B45" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Chart>
        </Panel>
        <Panel>
          <PanelTitle>Recent borrower assessments</PanelTitle>
          <RiskRow>
            <span>
              <RiskDot color="#EF5B64" />
              Aarav Sharma
            </span>
            <strong>78</strong>
          </RiskRow>
          <RiskRow>
            <span>
              <RiskDot color="#D94B45" />
              Nisha Patel
            </span>
            <strong>62</strong>
          </RiskRow>
          <RiskRow>
            <span>
              <RiskDot color="#E6A23C" />
              Meera Iyer
            </span>
            <strong>46</strong>
          </RiskRow>
          <RiskRow>
            <span>
              <RiskDot color="#27966B" />
              Rohan Kapoor
            </span>
            <strong>18</strong>
          </RiskRow>
        </Panel>
      </Body>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 8,
          marginTop: 8,
        }}
      >
        <Panel>
          <PanelTitle>Credit score</PanelTitle>
          <strong style={{ color: "#FFFFFF", fontSize: 22 }}>782</strong>
          <div style={{ color: "#A1ADA3", fontSize: 9 }}>
            Historical bureau score
          </div>
        </Panel>
        <Panel>
          <PanelTitle>Internal risk</PanelTitle>
          <strong style={{ color: "#EF5B64", fontSize: 22 }}>78/100</strong>
          <div style={{ color: "#A1ADA3", fontSize: 9 }}>
            Illustrative future distress
          </div>
        </Panel>
        <Panel>
          <PanelTitle>Risk distribution</PanelTitle>
          <div
            style={{ display: "flex", gap: 10, color: "#A1ADA3", fontSize: 9 }}
          >
            <span>
              <CheckCircle2 size={11} color="#27966B" /> Low
            </span>
            <span>
              <AlertTriangle size={11} color="#E6A23C" /> Medium
            </span>
            <span>
              <Gauge size={11} color="#EF5B64" /> High
            </span>
          </div>
        </Panel>
      </div>
    </Frame>
  );
}
