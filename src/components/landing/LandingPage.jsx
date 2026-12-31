import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CircleDollarSign,
  Gauge,
  Landmark,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "./Navbar.jsx";
import DashboardPreview from "./DashboardPreview.jsx";
import FeatureCard from "./FeatureCard.jsx";
import Footer from "./Footer.jsx";
import SectionHeader from "./SectionHeader.jsx";
import { Button } from "../common/Button.jsx";

const Page = styled.main`
  background: ${(p) => p.theme.landingBg};
  color: ${(p) => p.theme.landingText};
  min-height: 100vh;
`;
const Container = styled.div`
  max-width: 1180px;
  margin: auto;
  padding: 0 24px;
`;
const Hero = styled.section`
  padding: 92px 0 70px;
  display: grid;
  grid-template-columns: 1fr 1.18fr;
  gap: 62px;
  align-items: center;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding-top: 62px;
  }
`;
const Eyebrow = styled.div`
  color: ${(p) => p.theme.landingAccent};
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 18px;
`;
const H1 = styled.h1`
  font-size: clamp(46px, 6vw, 74px);
  line-height: 0.98;
  letter-spacing: -3.8px;
  margin: 0 0 24px;
  color: ${(p) => p.theme.landingText};
  span {
    color: ${(p) => p.theme.landingAccent};
  }
`;
const Lead = styled.p`
  font-size: 18px;
  line-height: 1.7;
  color: ${(p) => p.theme.landingMuted};
  max-width: 610px;
  margin: 0;
`;
const Actions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 30px;
`;
const Section = styled.section`
  padding: 92px 0;
  background: ${(p) => (p.alt ? p.theme.landingSurface : p.theme.landingBg)};
  border-top: ${(p) => (p.alt ? "1px solid " + p.theme.landingBorder : "0")};
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(${(p) => p.cols || 3}, 1fr);
  gap: 18px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;
const Problem = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 70px;
  align-items: center;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;
const ProblemVisual = styled.div`
  background: ${(p) => p.theme.landingCharcoal};
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 24px 60px rgba(32, 37, 34, 0.18);
`;
const ProblemRow = styled.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 0;
  border-bottom: 1px solid #344238;
  color: #ffffff;
  &:last-child {
    border: 0;
  }
`;
const ProblemIcon = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #29352d;
  color: #d94b45;
  display: grid;
  place-items: center;
  flex: none;
`;
const Workflow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  position: relative;
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;
const Step = styled.article`
  position: relative;
  padding: 26px;
  border-left: 2px solid ${(p) => p.theme.landingAccent};
  background: ${(p) => p.theme.landingSurface};
  border-radius: 0 12px 12px 0;
`;
const StepNumber = styled.div`
  font-size: 12px;
  font-weight: 800;
  color: ${(p) => p.theme.landingAccent};
  letter-spacing: 0.12em;
  margin-bottom: 18px;
`;
const StepTitle = styled.h3`
  font-size: 21px;
  margin: 0 0 10px;
  color: ${(p) => p.theme.landingText};
`;
const StepCopy = styled.p`
  font-size: 14px;
  line-height: 1.65;
  color: ${(p) => p.theme.landingMuted};
  margin: 0;
`;
const Security = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;
const SecurityPanel = styled.div`
  background: ${(p) => p.theme.landingCharcoal};
  border-radius: 14px;
  padding: 34px;
  color: #ffffff;
`;
const SecurityItem = styled.div`
  display: flex;
  gap: 13px;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid #344238;
  &:last-child {
    border: 0;
  }
`;
const FAQ = styled.div`
  max-width: 820px;
  margin: auto;
`;
const FAQItem = styled.details`
  border-bottom: 1px solid ${(p) => p.theme.landingBorder};
  padding: 20px 0;
  summary {
    cursor: pointer;
    font-weight: 700;
    color: ${(p) => p.theme.landingText};
    font-size: 16px;
  }
  p {
    color: ${(p) => p.theme.landingMuted};
    line-height: 1.7;
    margin: 14px 0 0;
  }
`;
const Final = styled.section`
  background: ${(p) => p.theme.landingCharcoal};
  color: #ffffff;
  padding: 88px 0;
  text-align: center;
`;
const FinalTitle = styled.h2`
  font-size: clamp(38px, 5vw, 58px);
  line-height: 1.05;
  letter-spacing: -2px;
  max-width: 760px;
  margin: 0 auto 28px;
`;

const values = [
  [
    "Understand Borrower Risk",
    Gauge,
    "Convert credit scores, repayment history and financial indicators into a clear borrower risk view.",
  ],
  [
    "Analyse Repayment Behaviour",
    BarChart3,
    "Identify late EMIs, partial payments and changes in repayment patterns before they become serious.",
  ],
  [
    "Monitor Portfolio Exposure",
    BriefcaseBusiness,
    "Understand risk distribution, high-risk borrowers and potential exposure across the portfolio.",
  ],
];
const problems = [
  [
    "Fragmented borrower information",
    "Credit, repayment and financial data are often spread across disconnected systems.",
  ],
  [
    "Repayment behaviour is hard to interpret",
    "A missed EMI is visible, but the earlier signals are often missed.",
  ],
  [
    "Portfolio risk is reactive",
    "Teams need a clearer view of where risk is developing across the lending book.",
  ],
];
const features = [
  [
    "AI-powered borrower risk assessment",
    Sparkles,
    "Assess borrower risk using current signals and historical credit information.",
  ],
  [
    "Credit score integration",
    Gauge,
    "Use historical bureau scores while keeping them separate from internal predictive risk.",
  ],
  [
    "Repayment behaviour analysis",
    BarChart3,
    "Review late EMIs, partial payments and repayment consistency.",
  ],
  [
    "Risk categorisation",
    AlertTriangle,
    "View low, moderate, high and critical risk categories consistently.",
  ],
  [
    "Portfolio risk distribution",
    CircleDollarSign,
    "Understand borrower risk concentration and potential portfolio exposure.",
  ],
  [
    "Borrower profile management",
    Users,
    "Manage borrower profiles, loan details, credit data and risk insights in one place.",
  ],
  [
    "Explainable risk insights",
    ShieldCheck,
    "See the indicators that contributed to a risk score and why they matter.",
  ],
];
const faqs = [
  [
    "What is Credora AI?",
    "Credora AI is an AI-powered credit risk intelligence platform for NBFCs that brings borrower credit information, repayment behaviour and risk insights into one decision-support workspace.",
  ],
  [
    "Who can use the platform?",
    "NBFC administrators, credit risk managers and collection teams can use the platform for portfolio monitoring, borrower investigation and preventive follow-up.",
  ],
  [
    "How does borrower risk assessment work?",
    "The prototype uses rule-based simulated logic to analyse recent repayment and financial signals. Production models would require governed data, validation, calibration and human oversight.",
  ],
  [
    "Why is repayment history important?",
    "Repayment history reveals how a borrower behaves over time, including delays, partial payments and missed payments that may indicate emerging distress.",
  ],
  [
    "How are credit scores used?",
    "A historical credit score is presented as bureau creditworthiness. Credora internal risk is a separate estimate of recent future-distress signals.",
  ],
  [
    "Does AI independently approve or reject loans?",
    "No. Credora AI supports human review and informed decisions. It does not automate adverse credit decisions in the prototype.",
  ],
];

export default function LandingPage() {
  const nav = useNavigate();
  return (
    <Page>
      <Container>
        <Navbar />
      </Container>
      <Container>
        <Hero>
          <div>
            <Eyebrow>AI-powered credit risk intelligence for NBFCs</Eyebrow>
            <H1>
              See the Risk Behind <span>Every Lending Decision.</span>
            </H1>
            <Lead>
              Credora AI transforms borrower information, credit scores and
              repayment behaviour into actionable risk intelligence, helping
              NBFCs make more informed lending decisions.
            </Lead>
            <Actions>
              <Button primary onClick={() => nav("/dashboard")}>
                Explore the Platform <ArrowRight size={16} />
              </Button>
              <Button
                onClick={() => document.querySelector("#how").scrollIntoView()}
              >
                Discover How It Works
              </Button>
            </Actions>
          </div>
          <DashboardPreview />
        </Hero>
      </Container>
      <Section alt>
        <Container>
          <SectionHeader
            eyebrow="The platform value"
            title="Better borrower insights. More informed lending decisions."
            copy="Credora AI brings the borrower view, repayment behaviour and portfolio exposure together so NBFC teams can investigate risk earlier."
          />
          <Grid>
            {values.map(([t, I, c]) => (
              <FeatureCard key={t} icon={I} title={t} copy={c} />
            ))}
          </Grid>
        </Container>
      </Section>
      <Section>
        <Container>
          <Problem>
            <div>
              <SectionHeader
                eyebrow="The challenge"
                title="Borrower risk is harder to understand when information is fragmented."
                copy="Traditional monitoring often reacts after a borrower misses an EMI. The earlier signals are frequently scattered across credit reports, repayment records and transaction behaviour."
              />
              <Button
                onClick={() => document.querySelector("#how").scrollIntoView()}
              >
                See the workflow <ArrowRight size={15} />
              </Button>
            </div>
            <ProblemVisual>
              {problems.map(([t, c], i) => (
                <ProblemRow key={t}>
                  <ProblemIcon>
                    {i === 0 ? (
                      <Landmark size={17} />
                    ) : i === 1 ? (
                      <BarChart3 size={17} />
                    ) : (
                      <BriefcaseBusiness size={17} />
                    )}
                  </ProblemIcon>
                  <div>
                    <strong>{t}</strong>
                    <div
                      style={{
                        color: "#A1ADA3",
                        fontSize: 13,
                        lineHeight: 1.6,
                        marginTop: 5,
                      }}
                    >
                      {c}
                    </div>
                  </div>
                </ProblemRow>
              ))}
            </ProblemVisual>
          </Problem>
        </Container>
      </Section>
      <Section id="how" alt>
        <Container>
          <SectionHeader
            eyebrow="How it works"
            title="From borrower information to risk intelligence."
            copy="A clear three-step workflow turns fragmented data into explainable borrower and portfolio insights."
          />
          <Workflow>
            {[
              [
                "Borrower Data",
                "Collect borrower profile, credit score and repayment information.",
                Users,
              ],
              [
                "AI Risk Analysis",
                "Analyse financial indicators, repayment patterns and relevant risk factors.",
                Sparkles,
              ],
              [
                "Risk Intelligence",
                "Present risk categories, borrower insights and portfolio-level information.",
                Gauge,
              ],
            ].map(([t, c, I], i) => (
              <Step key={t}>
                <StepNumber>
                  0{i + 1} ·{" "}
                  {i === 0 ? "COLLECT" : i === 1 ? "ANALYSE" : "UNDERSTAND"}
                </StepNumber>
                <I size={22} color="#E76F35" />
                <StepTitle>{t}</StepTitle>
                <StepCopy>{c}</StepCopy>
              </Step>
            ))}
          </Workflow>
        </Container>
      </Section>
      <Section id="platform">
        <Container>
          <SectionHeader
            eyebrow="Product preview"
            title="A decision-support workspace built around borrower risk."
            copy="Review borrower profiles, creditworthiness, repayment history and portfolio exposure without losing the distinction between historical credit and current distress."
          />
          <DashboardPreview />
        </Container>
      </Section>
      <Section id="features" alt>
        <Container>
          <SectionHeader
            eyebrow="Key features"
            title="Risk intelligence that supports real NBFC workflows."
            copy="Each capability is designed around a practical decision, investigation or monitoring task."
          />
          <Grid cols={3}>
            {features.map(([t, I, c]) => (
              <FeatureCard key={t} icon={I} title={t} copy={c} />
            ))}
          </Grid>
        </Container>
      </Section>
      <Section id="about">
        <Container>
          <Security>
            <div>
              <SectionHeader
                eyebrow="Security & responsible lending"
                title="Human-reviewed intelligence, not automated lending decisions."
                copy="Credora AI is designed to support responsible investigation and decision-making. The prototype uses synthetic data and simulated logic."
              />
              <Button onClick={() => nav("/login")}>
                Explore the demo <ArrowRight size={15} />
              </Button>
            </div>
            <SecurityPanel>
              {[
                [
                  "Secure data handling",
                  "Use appropriate privacy and security considerations for borrower information.",
                ],
                [
                  "Role-based access",
                  "Different teams should see only the information required for their responsibilities.",
                ],
                [
                  "Explainable indicators",
                  "Risk scores should show the signals and factors that contributed.",
                ],
                [
                  "Responsible lending support",
                  "Human review remains essential for credit decisions and disputes.",
                ],
              ].map(([t, c]) => (
                <SecurityItem key={t}>
                  <ShieldCheck size={20} color="#E76F35" />
                  <div>
                    <strong>{t}</strong>
                    <div
                      style={{
                        color: "#A1ADA3",
                        fontSize: 13,
                        lineHeight: 1.6,
                        marginTop: 5,
                      }}
                    >
                      {c}
                    </div>
                  </div>
                </SecurityItem>
              ))}
            </SecurityPanel>
          </Security>
        </Container>
      </Section>
      <Section alt>
        <Container>
          <SectionHeader eyebrow="FAQ" title="Questions about Credora AI." />
          <FAQ>
            {faqs.map(([q, a]) => (
              <FAQItem key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </FAQItem>
            ))}
          </FAQ>
        </Container>
      </Section>
      <Final>
        <Container>
          <Eyebrow>Bring better intelligence to every lending decision</Eyebrow>
          <FinalTitle>
            Bring Better Intelligence to Every Lending Decision.
          </FinalTitle>
          <Button primary onClick={() => nav("/login")}>
            Get Started <ArrowRight size={16} />
          </Button>
        </Container>
      </Final>
      <Footer />
    </Page>
  );
}
