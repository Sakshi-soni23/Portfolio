import React from 'react'
import html from "./images/html.jpg";
import css from "./images/cssicon.png";
import Javascript  from "./images/javascript.png";
import reactjs from "./images/reactjs.png";
import brootstrap from "./images/bootsratp.jpg";
import tailwindcss from "./images/tailwindcss.jpg";
import nodejs from"./images/nodejs.png";
import expres from "./images/expreejs.png";
import { Navigate, useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";


const Technicalskill = () => {
  const navigate = useNavigate();
  const changehandle = () => {
    navigate(-1);
  };
  return (
    <>
      {" "}
      <div className="back flex justify-evenly items-center px-8 py-2">
        <BiArrowBack
          size={"20px"}
          className="cursor-pointer"
          onClick={changehandle}
        />
        <h2 className="text-[42px] text-white md:text-[30px] font-serif text-shadow-[13px_15px_4px_black]">
          Skills
        </h2>
      </div>
     <div className="tech bg-[#575757] flex flex-col lg:flex-row justify-around items-start gap-8 px-4 py-6">
  
  {/* Technical Skills */}
  <div className="technical w-full lg:w-1/3 text-center lg:text-left">
    <h1 className="font-serif text-[21px] text-white">Technical skills</h1>

    <div className="img grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
      {[
        { src: html, label: "HTML" },
        { src: css, label: "CSS" },
        { src: Javascript, label: "JAVASCRIPT" },
        { src: reactjs, label: "REACTJS" },
        { src: brootstrap, label: "BOOTSTRAP" },
        { src: tailwindcss, label: "TAILWINDCSS" },
        { src: expres, label: "EXPRESSJS" },
        { src: nodejs, label: "NODEJS" }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <img src={item.src} alt={item.label} className="w-[30px] h-[30px]" />
          <span className="text-[13px] font-serif text-white mt-2">{item.label}</span>
        </div>
      ))}
    </div>
  </div>

  {/* Soft Skills */}
  <div className="soft w-full lg:w-1/3">
    <h1 className="text-center font-serif text-[21px] text-white">Soft Skills</h1>
    <ul className="mt-4 space-y-4">
      <li>
        <p className="text-white font-serif text-[20px]">Teamwork:</p>
        <span className="text-[#DCC5B2] font-serif text-[15px]">
          Collaborating effectively with others, contributing to group goals, and fostering a positive environment.
        </span>
      </li>
      <li>
        <p className="text-white font-serif text-[20px]">Problem-solving:</p>
        <span className="text-[#DCC5B2] font-serif text-[15px]">
          Identifying issues, analyzing situations, and developing creative solutions.
        </span>
      </li>
      <li>
        <p className="text-white font-serif text-[20px]">Work Ethic:</p>
        <span className="text-[#DCC5B2] font-serif text-[15px]">
          Responsibility, dependability, and commitment to completing tasks effectively.
        </span>
      </li>
      <li>
        <p className="text-white font-serif text-[20px]">Creativity:</p>
        <span className="text-[#DCC5B2] font-serif text-[15px]">
          Generating new ideas and approaching tasks with a fresh perspective.
        </span>
      </li>
    </ul>
  </div>

  {/* Tools */}
  <div className="tools w-full lg:w-1/4">
    <h1 className="text-center font-serif text-[21px] text-white">Tools and Languages</h1>
    <ul className="mt-6 space-y-4">
      <li className="text-white font-serif text-[17px]">Programming Language: JAVA</li>
      <li className="text-white font-serif text-[17px]">Platform: VS Code, Postman, IntelliJ IDEA</li>
      <li className="text-white font-serif text-[17px]">Version Control: Git and Github</li>
      <li className="text-white font-serif text-[17px]">Languages: Hindi and English</li>
    </ul>
  </div>
</div>
    </>
  );
}

export default Technicalskill;