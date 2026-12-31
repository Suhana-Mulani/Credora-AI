import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { Menu, X } from "lucide-react";
import { Button } from "../common/Button.jsx";
import Logo from "../common/Logo.jsx";

const Nav = styled.nav`
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 12px;
  z-index: 30;
  padding: 0 16px;
  margin-top: 12px;
  border: 1px solid ${(p) => (p.$scrolled ? "#E6E1D9" : "transparent")};
  border-radius: 14px;
  background: ${(p) =>
    p.$scrolled ? "rgba(247,245,240,.96)" : "rgba(247,245,240,.88)"};
  box-shadow: ${(p) =>
    p.$scrolled ? "0 10px 30px rgba(25,25,25,.08)" : "none"};
  backdrop-filter: blur(16px);
  transition:
    background 0.24s,
    border-color 0.24s,
    box-shadow 0.24s;
`;
const Links = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  color: ${(p) => p.theme.landingMuted};
  font-size: 13px;
  @media (max-width: 820px) {
    display: none;
  }
`;
const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;
const NavItem = styled.a`
  position: relative;
  padding: 10px 12px;
  border-radius: 8px;
  color: ${(p) => (p.$active ? "#191919" : "#77736E")};
  font-weight: ${(p) => (p.$active ? 700 : 500)};
  transition:
    background 0.18s,
    color 0.18s,
    transform 0.18s,
    opacity 0.18s;
  &::after {
    content: "";
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 4px;
    height: 2px;
    border-radius: 2px;
    background: #e76f35;
    transform: ${(p) => (p.$active ? "scaleX(1)" : "scaleX(0)")};
    transform-origin: left;
    transition: transform 0.18s;
  }
  &:focus-visible {
    outline: 2px solid #e76f35;
    outline-offset: 2px;
  }
  @media (hover: hover) {
    &:hover {
      background: #191919;
      color: #fff;
      transform: scale(1.015);
    }
    &:hover::after {
      transform: scaleX(0);
    }
  }
`;
const RouteItem = styled(Link)`
  position: relative;
  padding: 10px 12px;
  border-radius: 8px;
  color: ${(p) => (p.$active ? "#191919" : "#77736E")};
  font-weight: ${(p) => (p.$active ? 700 : 500)};
  transition:
    background 0.18s,
    color 0.18s,
    transform 0.18s;
  &::after {
    content: "";
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 4px;
    height: 2px;
    border-radius: 2px;
    background: #e76f35;
    transform: ${(p) => (p.$active ? "scaleX(1)" : "scaleX(0)")};
    transform-origin: left;
    transition: transform 0.18s;
  }
  &:focus-visible {
    outline: 2px solid #e76f35;
    outline-offset: 2px;
  }
  @media (hover: hover) {
    &:hover {
      background: #191919;
      color: #fff;
      transform: scale(1.015);
    }
    &:hover::after {
      transform: scaleX(0);
    }
  }
`;
const LoginButton = styled(Link)`
  height: 38px;
  padding: 0 15px;
  border: 1px solid #e6e1d9;
  border-radius: 8px;
  background: #fff;
  color: #191919;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  transition: 0.18s;
  &:hover {
    border-color: #191919;
    background: #f7f5f0;
  }
  &:focus-visible {
    outline: 2px solid #e76f35;
    outline-offset: 2px;
  }
`;
const GetStarted = styled(Button)`
  height: 38px;
  padding: 0 17px;
  font-size: 13px;
  background: #e76f35;
  border-color: #e76f35;
  box-shadow: none;
  &:hover {
    background: #c95d2a;
    border-color: #c95d2a;
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid #191919;
    outline-offset: 2px;
  }
`;
const MobileButton = styled.button`
  display: none;
  width: 38px;
  height: 38px;
  border: 1px solid #e6e1d9;
  border-radius: 8px;
  background: #fff;
  color: #191919;
  place-items: center;
  @media (max-width: 820px) {
    display: grid;
  }
  &:focus-visible {
    outline: 2px solid #e76f35;
    outline-offset: 2px;
  }
`;
const MobileMenu = styled.div`
  display: none;
  @media (max-width: 820px) {
    display: grid;
    position: absolute;
    top: 84px;
    left: 0;
    right: 0;
    background: #f7f5f0;
    border: 1px solid #e6e1d9;
    border-radius: 12px;
    padding: ${(p) => (p.$open ? "18px" : "0 18px")};
    gap: 4px;
    color: #77736e;
    box-shadow: 0 18px 40px rgba(25, 25, 25, 0.12);
    max-height: ${(p) => (p.$open ? "430px" : "0")};
    opacity: ${(p) => (p.$open ? "1" : "0")};
    visibility: ${(p) => (p.$open ? "visible" : "hidden")};
    overflow: hidden;
    transform: ${(p) => (p.$open ? "translateY(0)" : "translateY(-8px)")};
    transition:
      max-height 0.28s ease,
      padding 0.28s ease,
      opacity 0.2s ease,
      transform 0.28s ease,
      visibility 0.2s;
  }
`;
const MobileItem = styled.a`
  padding: 11px 12px;
  border-radius: 8px;
  color: #191919;
  font-weight: 600;
  &:hover,
  &:focus-visible {
    background: #191919;
    color: #fff;
    outline: none;
  }
`;
const MobileRoute = styled(Link)`
  padding: 11px 12px;
  border-radius: 8px;
  color: #191919;
  font-weight: 600;
  &:hover,
  &:focus-visible {
    background: #191919;
    color: #fff;
    outline: none;
  }
`;

export default function Navbar() {
  const [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false),
    nav = useNavigate(),
    location = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Home", "/"],
    ["Platform", "#platform"],
    ["How It Works", "#how"],
    ["Features", "#features"],
    ["About Us", "#about"],
  ];
  const active = (h) =>
    h.startsWith("#")
      ? location.hash === h
      : location.pathname === "/" && location.hash === "";
  const close = () => setOpen(false);
  return (
    <Nav $scrolled={scrolled}>
      <Logo to="/" variant="dark" size={34} />
      <Links>
        {links.map(([t, h]) =>
          h.startsWith("#") ? (
            <NavItem
              key={t}
              href={h}
              $active={active(h)}
              aria-current={active(h) ? "page" : undefined}
            >
              {t}
            </NavItem>
          ) : (
            <RouteItem
              key={t}
              to={h}
              $active={active(h)}
              aria-current={active(h) ? "page" : undefined}
            >
              {t}
            </RouteItem>
          ),
        )}
      </Links>
      <Actions>
        <LoginButton to="/login">Login</LoginButton>
        <GetStarted primary onClick={() => nav("/login")}>
          Get Started
        </GetStarted>
        <MobileButton
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </MobileButton>
      </Actions>
      <MobileMenu $open={open}>
        {links.map(([t, h]) =>
          h.startsWith("#") ? (
            <MobileItem key={t} href={h} onClick={close}>
              {t}
            </MobileItem>
          ) : (
            <MobileRoute key={t} to={h} onClick={close}>
              {t}
            </MobileRoute>
          ),
        )}
        <MobileRoute to="/login" onClick={close}>
          Login
        </MobileRoute>
        <MobileRoute to="/login" onClick={close}>
          Get Started
        </MobileRoute>
      </MobileMenu>
    </Nav>
  );
}
