import { useEffect, useState } from "react";
import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { NavLink } from "react-router-dom";
import { MdLightMode } from "react-icons/md";
import { PiGithubLogoFill } from "react-icons/pi";
import { IoLogoInstagram } from "react-icons/io5";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import sakshi from "./images/sakshi.jpeg";
import linkedin from "./images/linkdin.png";

const Navbar = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  const [text] = useTypewriter({
    words: ["Sakshi Soni", "Web-Developer", "Coder"],
    loop: true,
    typeSpeed: 90,
    deleteSpeed: 80,
  });

  return (
    <>
      {/* Navbar */}
      <div className="navbar bg-[#bcb4a6] w-full">
        <div className="main-nav flex flex-wrap justify-between items-center px-4 py-3">
          <div className="title text-[20px] font-serif">PORTFOLIO</div>
          <div className="components flex flex-wrap justify-center items-center gap-4">
            <NavLink to={"/"} className="text-[18px] font-serif">
              Home
            </NavLink>
            <NavLink to={"/About"} className="text-[18px] font-serif">
              About
            </NavLink>
            <NavLink to={"/Technicalskill"} className="text-[18px] font-serif">
              Skill
            </NavLink>
            <NavLink to={"/Project"} className="text-[18px] font-serif">
              Project
            </NavLink>
            <NavLink to={"/Contact"} className="text-[18px] font-serif">
              Contact
            </NavLink>
            <MdLightMode size={"1.5rem"} className="cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="other-section flex flex-col md:flex-row items-center justify-center mt-10 px-4 gap-8">
        <div className="text-section text-center md:text-left">
          <h1 className="text-4xl font-serif text-white">I am</h1>
          <span className="font-serif text-white text-2xl">{text}</span>
          <Cursor cursorStyle="|" />
        </div>
      </div>

      {/* About Paragraph */}
      <div className="para px-6 md:px-20 mt-10 flex flex-col md:flex-row items-center justify-center gap-10">
        <p className="text-white font-serif text-center md:text-left md:w-1/2">
          I create responsive, user-focused websites with clean UI and smart
          functionality. Currently exploring AI integration to build intelligent
          web applications. Always learning, always building — turning ideas
          into impactful projects.
        </p>
        <img
          src={sakshi}
          alt=""
          className="w-[20rem] rounded-full md:block hidden hover:shadow-[2px_6px_10px_11px_#403f3f]"
        />
      </div>

      {/* Footer */}
      <footer className="bg-black text-white py-10 mt-10 w-full">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <h2 className="text-lg font-semibold">Connect with Me</h2>
            <div className="flex gap-6">
              <NavLink
                to="https://www.linkedin.com/in/sakshi-soni91/"
                target="_blank"
                className="flex items-center gap-2 hover:text-blue-400"
              >
                <img src={linkedin} alt="LinkedIn" className="w-6 h-6" />
                <span className="text-sm">LinkedIn</span>
              </NavLink>
              <NavLink
                to="https://github.com/Sakshi-soni23"
                target="_blank"
                className="flex items-center gap-2 hover:text-gray-400"
              >
                <PiGithubLogoFill size="1.5em" />
                <span className="text-sm">GitHub</span>
              </NavLink>
              <NavLink
                to="https://www.instagram.com/sakshisony786/?hl=en"
                target="_blank"
                className="flex items-center gap-2 hover:text-pink-400"
              >
                <IoLogoInstagram size="1.5em" />
                <span className="text-sm">Instagram</span>
              </NavLink>
            </div>
          </div>

          {/* Footer Right Section */}
          <div className="text-center md:text-right space-y-2">
            <p className="text-sm">© {new Date().getFullYear()} Sakshi Soni</p>
            <p className="text-sm">Made with ❤️ using React & TailwindCSS</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Navbar;
