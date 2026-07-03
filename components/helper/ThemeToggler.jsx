"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggler = ({ theme, setTheme, systemTheme }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mountCheck = () => {
      setMounted(true);
    };
    mountCheck();
  }, []);
  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;
  return (
    <button
      onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
      className="p-2 transition-all w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex flex-col justify-center items-center"
    >
      {currentTheme === "dark" ? (
        <Sun className="text-white w-7 h-7 cursor-pointer" />
      ) : (
        <Moon className="text-black w-7 h-7 cursor-pointer" />
      )}
    </button>
  );
};

export default ThemeToggler;
