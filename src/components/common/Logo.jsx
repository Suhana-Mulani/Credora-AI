import { Link } from "react-router-dom";
import styled, { useTheme } from "styled-components";

const LogoWrap = styled.span`
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
`;
const LogoSvg = styled.svg`
  display: block;
  height: ${(p) => p.size}px;
  width: ${(p) => (p.iconOnly ? p.size : p.size * 4.85)}px;
`;

function MarkSvg({ iconOnly = false, size = 38, accent, word }) {
  const viewBox = iconOnly ? "0 0 48 48" : "0 0 220 48";
  return (
    <LogoSvg
      viewBox={viewBox}
      size={size}
      iconOnly={iconOnly}
      role="img"
      aria-label="Credora AI"
    >
      <path
        d="M24 3 L42 10 V24 C42 35 34 43 24 47 C14 43 6 35 6 24 V10 Z"
        fill="none"
        stroke={accent}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M35 15 C31 10 24 9 18 12 C11 16 10 25 15 31 C20 37 29 37 35 33"
        fill="none"
        stroke={word}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 28 L26 23 L31 26 L37 18"
        fill="none"
        stroke={accent}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="37" cy="18" r="2.2" fill={accent} />
      {!iconOnly && (
        <>
          <text
            x="57"
            y="31"
            fill={word}
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="-0.8"
          >
            Credora
          </text>
          <text
            x="153"
            y="31"
            fill={accent}
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="-0.8"
          >
            AI
          </text>
        </>
      )}
    </LogoSvg>
  );
}

export default function Logo({
  to,
  variant = "dark",
  iconOnly = false,
  size = 38,
}) {
  const theme = useTheme();
  const accent = theme.brandOrange;
  const word = variant === "light" ? theme.brandWhite : theme.brandCharcoal;
  const mark = (
    <MarkSvg iconOnly={iconOnly} size={size} accent={accent} word={word} />
  );
  if (to)
    return (
      <Link to={to} aria-label="Credora AI home">
        <LogoWrap>{mark}</LogoWrap>
      </Link>
    );
  return <LogoWrap aria-label="Credora AI">{mark}</LogoWrap>;
}
