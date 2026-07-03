"use client";
import { useState } from "react";
import MobileNav from "./MobileNav";
import Navbar from "./Navbar";

const ResponsiveNav = ({ theme, setTheme, systemTheme }) => {
  const [showNav, setShowNav] = useState(false);

  const openMenu = () => {
    setShowNav(true);
  };
  const closeMenu = () => {
    setShowNav(false);
  };
  return (
    <>
      <Navbar
        theme={theme}
        setTheme={setTheme}
        systemTheme={systemTheme}
        openMenu={openMenu}
      />
      <MobileNav showNav={showNav} closeMenu={closeMenu} />
    </>
  );
};

export default ResponsiveNav;
