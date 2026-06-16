import React from "react";
import img1 from "/about1-img1.webp";
import img2 from "/about1-img2.webp";

const AboutSection = () => {
  return (
    <section className="py-12 lg:py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-[40%_60%] gap-12 items-center">

          {/* Images Section */}
         {/* Images Section */}
<div className="max-w-[520px] mx-auto lg:mx-0">
  {/* Top Image */}
  
<div className="overflow-hidden rounded-2xl shadow-lg mb-4">
  <img
    src={img1}
    alt=""
    className="w-full h-[180px] lg:h-[220px] object-cover"
  />
</div>

{/* Bottom Images */}
<div className="grid grid-cols-2 gap-4">
  <img
    src={img2}
    alt=""
    className="w-full h-[120px] lg:h-[140px] rounded-2xl object-cover shadow-lg"
  />

  <img
    src={img1}
    alt=""
    className="w-full h-[120px] lg:h-[140px] rounded-2xl object-cover shadow-lg"
  />
</div>
</div>

          {/* Content Section */}
          <div>
            <h6 className="text-[#00A86B] uppercase font-bold tracking-[2px] mb-3">
              About Our Firm
            </h6>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
              IT Consulting And Staffing
              <br />
              Solutions.
            </h2>

            <div className="w-40 h-1.5 bg-[#00A86B] mb-6"></div>

            <p className="text-gray-600 text-base md:text-lg leading-8 mb-4">
              In the current fast-paced business landscape, our company
              stands as a beacon of innovation and excellence in IT
              consulting and staffing solutions.
            </p>

            <p className="text-gray-600 text-base md:text-lg leading-8 mb-6">
              We are not just a service provider; we are your strategic
              partner committed to unlocking new possibilities and
              propelling your business forward.
            </p>

            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">
              Learn More →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;