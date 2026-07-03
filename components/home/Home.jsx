"use client";
import { useEffect } from "react";
import ScrollToTop from "../helper/ScrollToTop";
import About from "./about/About";
import Contact from "./contact/Contact";
import Experience from "./experience/Experience";
import Footer from "./footer/Footer";
import Hero from "./hero/Hero";
import ResponsiveNav from "./navbar/ResponsiveNav";
import Projects from "./projects/Projects";
import Review from "./review/Review";
import Skills from "./skills/Skills";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "next-themes";
import { ToastContainer } from "react-toastify";

const Home = () => {
  const { theme, setTheme, systemTheme } = useTheme();
  useEffect(() => {
    const initAOS = async () => {
      await import("aos");
      AOS.init({
        duration: 1000,
        easing: "ease",
        once: true,
      });
    };
    initAOS();
  }, []);
  return (
    <>
      <ResponsiveNav
        theme={theme}
        setTheme={setTheme}
        systemTheme={systemTheme}
      />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Review />
      <Contact />
      <Footer />
      <ScrollToTop />
      <ToastContainer
        autoClose={3000}
        pauseOnFocusLoss={false}
        theme={theme === "dark" ? "dark" : "light"}
      />
    </>
  );
};

export default Home;
