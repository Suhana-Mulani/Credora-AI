import styled from 'styled-components'

export const Button = styled.button`
  border: 1px solid ${p => p.primary ? p.theme.landingAccent : p.theme.landingBorder};
  border-radius: 8px;
  padding: 13px 19px;
  background: ${p => p.primary ? p.theme.landingAccent : 'transparent'};
  color: ${p => p.primary ? '#fff' : p.theme.landingText};
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  box-shadow: ${p => p.primary ? '0 8px 24px rgba(184,95,55,.18)' : 'none'};
  transition: background .18s, border-color .18s, transform .18s, box-shadow .18s;
  &:hover { background: ${p => p.primary ? '#9E4E2C' : p.theme.landingSurface}; border-color: ${p => p.primary ? '#9E4E2C' : p.theme.landingAccent}; transform: translateY(-1px); }
`
