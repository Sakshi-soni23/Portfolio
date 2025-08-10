import React, { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Project from "./Components/Project";
import TechnicalSkill from "./Components/Technicalskill";
import Contact from "./Components/Contact";
import "./App.css";

function App() {
  useEffect(() => {
    AOS.init();
  }, []);
  const [count, setCount] = useState(0);
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Navbar />
          <Home />
        </>
      ),
    },
    {
      path: "/About",
      element: (
        <>
          <About />
        </>
      ),
    },
    {
      path: "/Technicalskill",
      element: (
        <>
          <TechnicalSkill />
        </>
      ),
    },
    {
      path: "/Project",
      element: (
        <>
          <Project />
        </>
      ),
    },
    {
      path: "/Contact",
      element: (
        <>
          <Contact />
        </>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
