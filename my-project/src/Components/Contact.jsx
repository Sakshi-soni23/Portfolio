import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import React from "react";
import { useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";

export default function Contact() {
  const navigate = useNavigate();
  const changehandle = () => {
    navigate(-1);
  };

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    // Your Web3Forms Access Key
    formData.append("access_key", "3ca0e36f-f3cb-4fc8-b591-2bd4fe3a887a");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("✅ Form Submitted Successfully");
        event.target.reset();
      } else {
        setResult(`❌ Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setResult("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <section className="relative flex justify-center items-center min-h-screen bg-gradient-radial from-yellow-400 via-orange-500 to-black p-6">
      {/* Back Arrow */}
      <button
        onClick={changehandle}
        className="absolute top-6 left-6 p-2 bg-white rounded-full shadow-md hover:bg-orange-100 transition duration-200"
      >
        <BiArrowBack size={24} className="text-orange-600" />
      </button>

      {/* Contact Card */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 md:p-10">
        <h2
          className="text-3xl font-bold text-center text-black mb-6"
          data-aos="fade-up"
        >
          📩 Contact Me
        </h2>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Name */}
          <div data-aos="fade-up">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="w-full p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Email */}
          <div data-aos="fade-up">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Message */}
          <div data-aos="fade-up">
            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows="5"
              className="w-full p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center" data-aos="fade-up">
            <button
              type="submit"
              className="px-8 py-3 bg-orange-500 text-white rounded-xl font-semibold shadow-lg hover:bg-orange-600 transition duration-200"
            >
              Send Message
            </button>
          </div>

          {/* Status Message */}
          {result && (
            <p
              className={`text-center mt-4 font-semibold ${
                result.startsWith("✅") ? "text-green-600" : "text-red-600"
              }`}
            >
              {result}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
