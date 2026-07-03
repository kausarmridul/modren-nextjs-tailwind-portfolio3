"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-4 animate-spin hover:animate-none right-4">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="bg-blue-700 cursor-pointer text-white w-12 h-12 rounded-full flex items-center justify-center focus:outline-none"
        >
          <ArrowUp />
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;
