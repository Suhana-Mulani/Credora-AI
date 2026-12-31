import styled, { keyframes } from "styled-components";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Logo from "../common/Logo.jsx";

const float = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}`;
const pulse = keyframes`0%,100%{opacity:.35;transform:scale(1)}50%{opacity:.7;transform:scale(1.08)}`;
const Visual = styled.section`
  position: relative;
  overflow: hidden;
  background: #191919;
  color: #fff;
  padding: 46px 48px;
  min-height: 720px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  @media (max-width: 900px) {
    min-height: 610px;
    padding: 38px 32px;
  }
  @media (max-width: 600px) {
    min-height: 520px;
    padding: 28px 20px;
  }
`;
const Orb = styled.div`
  position: absolute;
  width: ${(p) => p.size}px;
  height: ${(p) => p.size}px;
  border-radius: 50%;
  background: ${(p) => p.color};
  filter: blur(${(p) => p.blur}px);
  opacity: 0.16;
  left: ${(p) => p.left};
  top: ${(p) => p.top};
  animation: ${pulse} ${(p) => p.duration}s ease-in-out infinite;
`;
const GridPattern = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(#ffffff08 1px, transparent 1px),
    linear-gradient(90deg, #ffffff08 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: linear-gradient(to bottom, #000, transparent 75%);
`;
const Content = styled.div`
  position: relative;
  z-index: 2;
`;
const Headline = styled.h1`
  font-size: clamp(38px, 4.2vw, 58px);
  line-height: 1.02;
  letter-spacing: -2.6px;
  margin: 42px 0 18px;
  max-width: 620px;
  span {
    color: #e76f35;
  }
`;
const Copy = styled.p`
  font-size: 16px;
  line-height: 1.7;
  color: #a1ada3;
  max-width: 590px;
  margin: 0;
`;
const DemoLabel = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 20px;
  color: #a1ada3;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;
const Dashboard = styled.div`
  position: relative;
  z-index: 3;
  margin-top: 42px;
  animation: ${float} 6s ease-in-out infinite;
`;
const Frame = styled.div`
  background: #242424;
  border: 1px solid #3a3a3a;
  border-radius: 16px;
  padding: 12px;
  box-shadow:
    0 26px 70px rgba(0, 0, 0, 0.48),
    0 0 50px rgba(231, 111, 53, 0.08);
`;
const FrameTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 7px 12px;
  color: #a1ada3;
  font-size: 9px;
`;
const Dots = styled.div`
  display: flex;
  gap: 5px;
  span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #555;
  }
  span:first-child {
    background: #e76f35;
  }
`;
const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 7px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
`;
const Kpi = styled.div`
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 10px;
  small {
    display: block;
    color: #a1ada3;
    font-size: 7px;
    margin-bottom: 5px;
  }
  strong {
    font-size: 13px;
    color: #fff;
  }
`;
const Body = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 7px;
  margin-top: 7px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
const Panel = styled.div`
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 10px;
`;
const PanelTitle = styled.div`
  font-size: 8px;
  color: #a1ada3;
  margin-bottom: 7px;
`;
const Chart = styled.div`
  height: 92px;
`;
const RiskRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #3a3a3a;
  font-size: 8px;
  color: #ffffff;
  &:last-child {
    border: 0;
  }
`;
const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 6px;
  border-radius: 12px;
  background: ${(p) => p.bg};
  color: ${(p) => p.color};
  font-size: 7px;
`;
const BottomGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 7px;
  margin-top: 7px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
`;
const Insight = styled.div`
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 9px;
  display: flex;
  gap: 7px;
  align-items: flex-start;
  color: #a1ada3;
  font-size: 8px;
  line-height: 1.45;
  strong {
    display: block;
    color: #fff;
    font-size: 9px;
    margin-bottom: 3px;
  }
`;
const FloatingCard = styled.div`
  position: absolute;
  right: -18px;
  bottom: 28px;
  background: #f7f5f0;
  color: #191919;
  border-radius: 10px;
  padding: 11px 13px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.32);
  font-size: 9px;
  animation: ${float} 4.5s ease-in-out infinite;
  strong {
    display: block;
    font-size: 14px;
    margin-top: 4px;
  }
  @media (max-width: 600px) {
    display: none;
  }
`;
const TooltipBox = styled.div`
  background: #f7f5f0;
  border: 1px solid #e6e1d9;
  border-radius: 8px;
  padding: 9px 11px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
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
const riskData = [
  { name: "Low", value: 42, color: "#27966B" },
  { name: "Medium", value: 31, color: "#E6A23C" },
  { name: "High", value: 19, color: "#D94B45" },
];
const trend = [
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

export default function LoginVisual() {
  return (
    <Visual>
      <GridPattern />
      <Orb
        size={280}
        blur={70}
        color="#E76F35"
        left="-80px"
        top="-60px"
        duration={7}
      />
      <Orb
        size={220}
        blur={60}
        color="#27966B"
        left="72%"
        top="65%"
        duration={9}
      />
      <Content>
        <Logo variant="light" size={38} />
        <Headline>
          See Beyond <span>Credit Scores.</span>
        </Headline>
        <Copy>
          Transform borrower information and repayment behaviour into actionable
          credit risk intelligence.
        </Copy>
        <DemoLabel>
          <ShieldCheck size={13} color="#27966B" /> Illustrative product
          experience · Synthetic data
        </DemoLabel>
      </Content>
      <Dashboard>
        <Frame>
          <FrameTop>
            <Dots>
              <span />
              <span />
              <span />
            </Dots>
            <span>Credora AI · Borrower Risk Intelligence</span>
            <span>ILLUSTRATIVE</span>
          </FrameTop>
          <KpiGrid>
            <Kpi>
              <small>PORTFOLIO EXPOSURE</small>
              <strong>₹84.6Cr</strong>
            </Kpi>
            <Kpi>
              <small>HIGH-RISK BORROWERS</small>
              <strong>38</strong>
            </Kpi>
            <Kpi>
              <small>EARLY WARNINGS</small>
              <strong>124</strong>
            </Kpi>
            <Kpi>
              <small>POTENTIAL NPA</small>
              <strong>₹2.4Cr</strong>
            </Kpi>
          </KpiGrid>
          <Body>
            <Panel>
              <PanelTitle>Repayment behaviour & risk trend</PanelTitle>
              <Chart>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trend}>
                    <CartesianGrid stroke="#3A3A3A" strokeDasharray="3 3" />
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
              <PanelTitle>Borrower risk assessment</PanelTitle>
              <RiskRow>
                <span>Aarav Sharma</span>
                <Badge bg="#D94B4522" color="#D94B45">
                  <AlertTriangle size={7} />
                  Critical
                </Badge>
              </RiskRow>
              <RiskRow>
                <span>Nisha Patel</span>
                <Badge bg="#E76F3522" color="#E76F35">
                  <AlertTriangle size={7} />
                  High
                </Badge>
              </RiskRow>
              <RiskRow>
                <span>Meera Iyer</span>
                <Badge bg="#E6A23C22" color="#E6A23C">
                  Medium
                </Badge>
              </RiskRow>
              <RiskRow>
                <span>Rohan Kapoor</span>
                <Badge bg="#27966B22" color="#27966B">
                  <CheckCircle2 size={7} />
                  Low
                </Badge>
              </RiskRow>
            </Panel>
          </Body>
          <BottomGrid>
            <Panel>
              <PanelTitle>Credit score</PanelTitle>
              <strong style={{ fontSize: 20 }}>782</strong>
              <div style={{ fontSize: 7, color: "#A1ADA3" }}>
                Historical bureau score
              </div>
            </Panel>
            <Panel>
              <PanelTitle>Portfolio risk distribution</PanelTitle>
              <div style={{ height: 48 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskData}
                      dataKey="value"
                      innerRadius={15}
                      outerRadius={22}
                      paddingAngle={2}
                    >
                      {riskData.map((x) => (
                        <Cell key={x.name} fill={x.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Panel>
            <Panel>
              <PanelTitle>AI risk insight</PanelTitle>
              <Insight>
                <BrainCircuit size={13} color="#E76F35" />
                <div>
                  <strong>Distress signal detected</strong>Recent EMI delays and
                  falling balance indicate increasing repayment risk.
                </div>
              </Insight>
            </Panel>
          </BottomGrid>
        </Frame>
        <FloatingCard>
          <Sparkles size={12} color="#E76F35" /> Explainable AI insight
          <strong>78 / 100 Internal risk</strong>
        </FloatingCard>
      </Dashboard>
    </Visual>
  );
}
