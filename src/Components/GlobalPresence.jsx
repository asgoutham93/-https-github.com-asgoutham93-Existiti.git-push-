import React from "react";

const GlobalPresence = () => {
  return (
    <section className="py-12 lg:py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-[2fr_1fr] overflow-hidden">

          {/* Map Section */}
          <div className="bg-white min-h-[300px] lg:min-h-[450px]">
            <img
              src="/worldmap.webp"
              alt="World Map"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Section */}
          <div className="bg-amber-900 text-white p-6 md:p-8 lg:p-10 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Our Global
              <br />
              Presence
            </h2>

            <p className="text-base leading-8 mb-5 text-gray-100">
              Exstiti proudly marks its dynamic presence across two
              continents, with key operational hubs in New York and
              Texas in the USA, and a significant base in Hyderabad,
              India.
            </p>

            <p className="text-base leading-8 text-gray-100">
              This strategic positioning enables us to leverage
              diverse markets, cultures, and opportunities,
              fostering innovation and growth in our global
              endeavors.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default GlobalPresence;