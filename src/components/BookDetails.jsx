import React from "react";
import {
  FaBook,
  FaStar,
  FaQuoteLeft,
  FaHeart,
  FaComments,
} from "react-icons/fa";
import coverImage from "../assets/aggie.webp";

const BookDetails = () => {
  return (
    <section
      id="books"
      className="py-24 relative overflow-hidden bg-[#F5E6D3]" // cream background
    >
      {/* subtle paper texture */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#B8860B_1px,transparent_1px)] [background-size:18px_18px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#500000]"> {/* Aggie Maroon */}
            Aggie Spirit 101: <span className="text-[#B8860B]">Greater Love</span>
          </h2>

          <p className="text-[#5C3D00] mt-2"> {/* deep brown */}
            Discover the timeless values of Texas A&M traditions and their connection to Christian faith
          </p>

          <div className="w-28 h-1 bg-[#B8860B] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* LEFT: BOOK CARD */}
{/* LEFT: BOOK CARD */}
<div className="flex flex-col justify-center items-center">
  <div className="bg-[#fffaf2] rounded-2xl shadow-xl border border-[#D4B26A] p-6 w-full max-w-md mb-6">
    <img
      src={coverImage}
      alt="Book Cover"
      className="w-full h-auto max-h-[420px] object-contain rounded-xl border-4 border-[#B8860B]" // gold border
    />

    <div className="text-center mt-6 space-y-2">
      <p className="font-semibold text-[#500000]">Aggie Spirit 101</p>
      <p className="text-[#5C3D00] text-sm">by Barry Bauerschlag</p>

      <div className="flex justify-center gap-1 mt-2">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className="text-[#B8860B]" size={14} />
        ))}
      </div>

      <p className="text-xs text-[#5C3D00] font-medium mt-2">
        Explore Aggie traditions, values, and the fruits of Christian faith
      </p>
    </div>
  </div>

  {/* Embedded YouTube Video with gold border */}
  <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-lg border-4 border-[#B8860B]">
    <iframe
      className="w-full h-64 md:h-80"
      src="https://www.youtube.com/embed/A7tQ7eAjx_Y"
      title="Aggie Spirit Video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
</div>

          {/* RIGHT: CONTENT */}
          <div className="space-y-6">
            {/* DESCRIPTION */}
            <div className="bg-[#fffaf2] border border-[#D4B26A] rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-[#500000] mb-3 flex items-center gap-2">
                <FaComments className="text-[#B8860B]" />
                Book Overview
              </h3>

              <p className="text-[#5C3D00] leading-relaxed">
                If you have ever visited Aggieland, you may have fallen in love with the Aggie Spirit,
                the unique traditions which promote it, and the Aggie family which embodies it.
                <br /><br />
                <strong>Aggie Spirit 101: Greater Love</strong> explores these treasured traditions,
                their values, and the timeless wisdom they share with Christian faith.
                It helps readers understand the shared fruits of the Holy Spirit and the Aggie Spirit,
                and shows how to be a good Aggie and a better Christian at the same time.
                <br /><br />
                Through reading, reflection, and discussion, discover a path toward spiritual
                maturity, significant service, and the deeper joys of shared encouragement,
                leadership, integrity, compassion, courage, cooperation, loyalty, and greater love.
              </p>
            </div>

            {/* QUOTE */}
            <div className="bg-[#500000] border border-[#D4B26A] rounded-2xl p-6">
              <FaQuoteLeft className="text-[#B8860B] mb-3" />

              <p className="text-[#fffaf2] italic leading-relaxed">
                “Embrace the journey of faith and tradition, finding joy and leadership
                in service, courage, and greater love.”
              </p>

              <div className="flex items-center gap-2 mt-4 text-sm text-[#5C3D00]">
                <FaHeart className="text-[#B8860B]" />
                <span>Barry Bauerschlag</span>
                <FaHeart className="text-[#B8860B]" />
              </div>
            </div>

            {/* THEMES */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#fffaf2] border border-[#D4B26A] rounded-xl p-4">
                <p className="font-semibold text-[#500000]">Aggie Traditions</p>
                <p className="text-sm text-[#5C3D00]">
                  Learn about rituals, leadership, and loyalty within the Aggie family
                </p>
              </div>

              <div className="bg-[#fffaf2] border border-[#D4B26A] rounded-xl p-4">
                <p className="font-semibold text-[#500000]">Service & Leadership</p>
                <p className="text-sm text-[#5C3D00]">
                  Principles of integrity, accountability, and compassionate leadership
                </p>
              </div>

              <div className="bg-[#fffaf2] border border-[#D4B26A] rounded-xl p-4">
                <p className="font-semibold text-[#500000]">Spiritual Growth</p>
                <p className="text-sm text-[#5C3D00]">
                  Integrate faith and tradition into daily life for personal growth
                </p>
              </div>

              <div className="bg-[#fffaf2] border border-[#D4B26A] rounded-xl p-4">
                <p className="font-semibold text-[#500000]">Community & Encouragement</p>
                <p className="text-sm text-[#5C3D00]">
                  Experience the joy of shared encouragement and cooperation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookDetails;