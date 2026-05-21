import React from "react";
import { FaArrowRight, FaChevronRight } from "react-icons/fa";

import authorImage from "../assets/authorr.webp"; // Barry Bauerschlag book cover

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 relative overflow-hidden bg-[#F5E6D3]" // cream background
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F8C8DC_1px,transparent_1px)] [background-size:18px_18px]"></div>

      <div className="container-custom mx-auto relative z-6 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center md:text-left relative">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="text-[#2D1B4E]">Barry</span>{" "} {/* Aggie Maroon */}
              <span className="text-[#500000]">Bauerschlag</span>
              <span className="block text-[#B8860B] text-2xl md:text-3xl mt-2">
                Author & Advocate of Aggie Spirit
              </span>
            </h1>

            <p className="text-lg text-[#5C3D00]/80 mb-8 leading-relaxed">
              Barry Bauerschlag is an author, retired pastor, and Texas A&M alumnus (Class of 1970),
              best known for <strong>Aggie Spirit 101: Greater Love</strong>. This book explores
              the spiritual lessons embedded in Texas A&M’s traditions, linking
              Aggie Spirit with Christian values such as leadership, loyalty, integrity, and greater love.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#featured-works"
                className="px-6 py-3 rounded-xl bg-[#B8860B] text-[#fff] font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Explore the Book
                <FaArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="px-6 py-3 rounded-xl border border-[#B8860B] text-[#500000] font-semibold flex items-center justify-center gap-2 hover:bg-[#B8860B]/10 transition-all duration-300"
              >
                Learn More
                <FaChevronRight size={18} />
              </a>
            </div>
          </div>

          {/* Author image */}
          <div className="relative flex justify-center">
            <img
              src={authorImage}
              alt="Barry Bauerschlag"
              className="w-full max-w-lg md:max-w-xl h-auto object-cover rounded-3xl shadow-2xl border-4 border-[#B8860B]" // gold border
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;