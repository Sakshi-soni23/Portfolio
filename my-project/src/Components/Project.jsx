import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import React from "react";
import future from "./images/futureguide.png";
import { NavLink, useNavigate } from "react-router-dom";
import amazon from "./images/amazonclone.png";
import music from "./images/musicbeat.png";
import { BiArrowBack } from "react-icons/bi";

export default function Projects() {
  const navigate = useNavigate();
  const changehandle = () => {
    navigate(-1);
  };
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <div className="back flex items-center justify-between px-4 py-4 bg-gray-800">
        <BiArrowBack
          size={"24px"}
          className="text-white cursor-pointer"
          onClick={changehandle}
        />
        <h1 className="text-3xl md:text-4xl text-white font-serif text-center flex-grow">
          Projects
        </h1>
        <div className="w-6"></div> {/* Empty div to balance flex space */}
      </div>

      <div className="main flex flex-wrap justify-center gap-8 mt-10 px-4">
        {/* Project Card Start */}
        <div className="projects bg-gray-900 border-2 w-[19rem] sm:w-[20rem] md:w-[21rem] h-auto rounded-tl-2xl rounded-br-2xl p-4">
          <h1 className="text-center text-white font-serif text-xl mb-4">
            Future-Guide
          </h1>
          <img
            src={future}
            alt="Future Guide"
            className="w-full h-[10rem] object-cover rounded-tl-xl rounded-br-xl hover:shadow-lg"
          />
          <div className="info mt-4">
            <p className="text-sm text-white font-serif text-justify">
              Personalized Guidance from Class 10th & 12th to Professional
              Success. Explore, Learn, and Choose the Right Path with Expert
              Mentorship & Resources.
            </p>
          </div>
          <div className="links mt-4 text-center">
            <NavLink to={"https://github.com/Sakshi-soni23/Future.git"}>
              <span className="text-sm font-bold border-2 px-3 py-1 rounded-tl-lg rounded-br-lg text-white hover:bg-red-400 cursor-pointer">
                Github Link
              </span>
            </NavLink>
          </div>
        </div>
        {/* Project Card End */}

        {/* Amazon Clone */}
        <div className="projects bg-gray-900 border-2 w-[19rem] sm:w-[20rem] md:w-[21rem] h-auto rounded-tl-2xl rounded-br-2xl p-4">
          <h1 className="text-center text-white font-serif text-xl mb-4">
            Amazon Clone
          </h1>
          <img
            src={amazon}
            alt="Amazon Clone"
            className="w-full h-[10rem] object-cover rounded-tl-xl rounded-br-xl hover:shadow-lg"
          />
          <div className="info mt-4">
            <p className="text-sm text-white font-serif text-justify">
              Recreated Amazon’s front-end design including navbar, product
              grid, and basic hover effects for a real e-commerce look using
              HTML, CSS, and JavaScript.
            </p>
          </div>
          <div className="links mt-4 text-center">
            <NavLink to={"https://github.com/Sakshi-soni23/amazon-clone.git"}>
              <span className="text-sm font-bold border-2 px-3 py-1 rounded-tl-lg rounded-br-lg text-white hover:bg-red-400 cursor-pointer">
                Github Link
              </span>
            </NavLink>
          </div>
        </div>

        {/* MusicBeat */}
        <div className="projects bg-gray-900 border-2 w-[19rem] sm:w-[20rem] md:w-[21rem] h-auto rounded-tl-2xl rounded-br-2xl p-4">
          <h1 className="text-center text-white font-serif text-xl mb-4">
            MusicBeat
          </h1>
          <img
            src={music}
            alt="MusicBeat"
            className="w-full h-[10rem] object-cover rounded-tl-xl rounded-br-xl hover:shadow-lg"
          />
          <div className="info mt-4">
            <p className="text-sm text-white font-serif text-justify">
              Implemented song search functionality using the iTunes API, with a
              clean blue-white UI and interactive media playback features for an
              enhanced user experience.
            </p>
          </div>
          <div className="links mt-4 text-center">
            <NavLink to={"https://github.com/Sakshi-soni23/spotify.git"}>
              <span className="text-sm font-bold border-2 px-3 py-1 rounded-tl-lg rounded-br-lg text-white hover:bg-red-400 cursor-pointer">
                Github Link
              </span>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}
