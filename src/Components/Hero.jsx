import React from "react";
import heroImage from "/hero-girl.png";

const Hero = () => {
  return (
   <section
  id="hero"
  className="pt-24 lg:pt-28 min-h-screen bg-gradient-to-r from-[#f6f7ec] via-[#d9f3f8] to-[#eef9fa]"
>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* Content */}
          <div className="order-2 lg:order-1 flex flex-col justify-center text-center lg:text-right">
            <div className="max-w-xl mx-auto lg:mr-0">
              <h1 className="font-bold text-gray-900 leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Unleashing
                <br />
                Potential Driving
                <br />
                Growth
              </h1>

              <div className="w-40 sm:w-52 h-2 bg-green-500 mt-6 mb-6 mx-auto lg:ml-auto lg:mr-0"></div>

              <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed">
                In the current fast-paced business landscape, our company
                stands as a beacon of innovation and excellence in IT
                consulting and staffing solutions.
              </p>

              <div className="mt-8 flex justify-center lg:justify-end">
                <button className="bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-medium hover:bg-gray-800 transition duration-300">
                  Schedule A Consultation →
                </button>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center items-center">
            <img
              src={heroImage}
              alt="Business Woman"
              className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl h-auto object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;