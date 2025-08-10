import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import aboutme from "./images/coder.jpg";

export default function About() {
  const navigate = useNavigate();
  const changehandle = () =>{
    navigate(-1);
  }
  useEffect(() => {
    AOS.init({ duration: 3000 });
  }, []);

  return (
    <>
      <div className="flex justify-between items-center px-8 py-2 bg-[#bcb4a6]">
        <div className="back">
          <BiArrowBack
            size={"20px"}
            className="cursor-pointer"
            onClick={changehandle}
          />
        </div>
        <div className="title">
          <h1 className="text-[20px] text-black md:text-[30px]">About Me!!</h1>
        </div>
      </div>

      <div className="section flex justify-around max-[1000px]:flex-col max-[1000px]:text-center">
        <div className="img px-[97px] py-[50px]">
          <img
            src={aboutme}
            alt=""
            className="w-[254px] h-[291px]  border-white rounded-2xl shadow-[4px_16px_27px_6px_black]"
          />
        </div>
        <div className="detail mt-[10rem]">
          <h1 className="text-[20px] text-white font-serif">Education</h1>
          <li className="list-none text-[19px] text-black mt-[18px]">
            12th & 10th From Holy Cross High Secondary School (2021-2022)
          </li>
          <li className="list-none text-[19px] text-black">
            Bachlor's degree in Computer Science From SD Bansal college
            (2022-2026)
          </li>

          <h2 className="text-[20px] text-white font-serif mt-[20px]">
            Domain
          </h2>
          <li className="list-none text-[19px] text-black ">MERN Stack</li>

          <div className="font-serif text-[18px] mt-[2em]">
            contact from misssakshisoni2003@gmail.com
          </div>
        </div>
      </div>
    </>
  );
}
