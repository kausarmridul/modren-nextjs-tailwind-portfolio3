"use client";
import { NavLinks } from "@/app/assets";
import Logo from "@/components/helper/Logo";
import ThemeToggler from "@/components/helper/ThemeToggler";
import { Download, MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = ({ openMenu, theme, setTheme, systemTheme }) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      if (window.scrollY < 90) setNavBg(false);
    };

    window.addEventListener("scroll", handler);
    return () => {
      window.removeEventListener("scroll", handler);
    };
  }, []);
  return (
    <div
      className={`transition-all duration-500 h-[12vh] z-2000  w-full ${navBg ? "dark:bg-gray-800 fixed bg-white shadow-md" : "absolute"}`}
    >
      <div className="flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto">
        {/* Logo */}
        <Logo />
        {/* NavLinks */}
        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link) => (
            <a
              href={link.href}
              key={link.id}
              className="dark:text-white text-black hover:text-yellow-500 dark:hover:text-yellow-200 font-semibold transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>
        {/* Button */}
        <div className="flex items-center space-x-4">
          <a
            href="#"
            className="box-border relative z-20 inline-flex items-center justify-center w-auto px-6 sm:px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-indigo-600 rounded-md group ring-offset-2 ring-1 ring-indigo-300 ring-offset-indigo-200 hover:ring-offset-indigo-500 ease-in-out focus:outline-none"
          >
            <span className="relative z-20 flex items-center space-x-2 text-sm">
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </span>
          </a>
          {/* Theme Toggler */}
          <ThemeToggler
            theme={theme}
            setTheme={setTheme}
            systemTheme={systemTheme}
          />
          {/* Burger Menu */}
          <MenuIcon
            className="w-8 h-8 cursor-pointer text-black dark:text-white lg:hidden"
            onClick={openMenu}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
