import React from "react";
import {
  FaBookOpen,
  FaHandsHelping,
  FaPeace,
  FaFeatherAlt,
  FaBook,
  FaGlobe,
  FaClock,
  FaDove,
} from "react-icons/fa";

import authorImage from "../assets/bip.webp"; // Barry's book cover

const About = () => {
  return (
    <section className="py-24 bg-[#F5E6D3] relative overflow-hidden" id="about">
      {/* Background texture */}

      <div className="container mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8860B] rounded-full text-sm text-[#F5E6D3] mb-4 border border-[#8c6508] shadow-md">
            <FaBookOpen />
            About the Author
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#500000]">
            Barry <span className="text-[#B8860B]">Bauerschlag</span>
          </h2>

          <p className="text-[#5C3D00] mt-3 max-w-2xl mx-auto leading-relaxed">
            Barry Bauerschlag is the author of <strong>Aggie Spirit 101: Greater Love</strong>,
            a book exploring Texas A&M traditions, the Aggie Spirit, and the Christian values they reflect.
          </p>
        </div>

        {/* MAIN CONTENT CARD */}
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#500000] via-[#022658] to-[#500000] rounded-3xl border border-[#B8860B] shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-3">
            {/* LEFT SIDE */}
            <div className="lg:col-span-1 bg-[#022658]/10 p-8 border-b lg:border-b-0 lg:border-r border-[#B8860B]/50">
              <div className="w-16 h-16 rounded-full bg-[#022658] flex items-center justify-center text-[#F5E6D3] shadow-lg mb-6">
                <FaFeatherAlt size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                His Background
              </h3>

              <p className="text-[#F5E6D3]/80 leading-relaxed text-sm">
                Barry Bauerschlag focuses on the traditions, leadership, and spiritual insights of the Aggie Spirit,
                highlighting values like integrity, loyalty, courage, cooperation, and greater love.
              </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="lg:col-span-2 p-8 space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-[#B8860B] mb-3">
                  Author & Visionary
                </h4>

                <p className="text-[#F5E6D3]/85 leading-relaxed">
                  Barry explores how the Aggie Spirit and Christian faith intersect,
                  encouraging readers to develop spiritual maturity, meaningful service,
                  and the deeper joys of shared encouragement and leadership.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-[#B8860B] mb-3">
                  Published Work
                </h4>

                <p className="text-[#F5E6D3]/85 leading-relaxed">
                  <strong>Aggie Spirit 101: Greater Love</strong> presents treasured Texas A&M traditions,
                  values, and rituals, revealing lessons in integrity, hospitality, hard work,
                  compassion, courage, loyalty, and love. It guides readers to be good Aggies
                  and better Christians simultaneously.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white/5 rounded-xl p-4 border border-[#B8860B]/40">
                  <FaBook className="text-[#B8860B] mb-2" />
                  <p className="text-white font-medium">Aggie Spirit</p>
                  <p className="text-sm text-[#F5E6D3]/70">
                    Explore the traditions, rituals, and leadership values defining the Aggie community.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-[#B8860B]/40">
                  <FaHandsHelping className="text-[#B8860B] mb-2" />
                  <p className="text-white font-medium">Service & Leadership</p>
                  <p className="text-sm text-[#F5E6D3]/70">
                    Lessons on integrity, accountability, compassion, and collaboration.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-[#B8860B]/40">
                  <FaDove className="text-[#B8860B] mb-2" />
                  <p className="text-white font-medium">Spiritual Growth</p>
                  <p className="text-sm text-[#F5E6D3]/70">
                    Applying Christian values to personal development and community life.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-[#B8860B]/40">
                  <FaPeace className="text-[#B8860B] mb-2" />
                  <p className="text-white font-medium">Community & Encouragement</p>
                  <p className="text-sm text-[#F5E6D3]/70">
                    Discover the joy of shared encouragement, loyalty, and greater love.
                  </p>
                </div>
              </div>

              <div className="bg-[#F5E6D3]/10 border-l-4 border-[#B8860B] p-5 rounded-xl">
                <p className="text-[#F5E6D3]/85 italic leading-relaxed">
                  Barry Bauerschlag’s work guides readers toward being good Aggies, strong leaders,
                  and faithful Christians through understanding traditions and embracing service and love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;