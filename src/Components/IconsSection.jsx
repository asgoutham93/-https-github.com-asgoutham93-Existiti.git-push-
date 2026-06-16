import React, { useState, useEffect } from "react";

const logos = [
  { id: 1, name: "Power BI", image: "/download.png" },
  { id: 2, name: "Salesforce", image: "/download (1).jpg" },
  { id: 3, name: "SAP", image: "/download (1).png" },
  { id: 4, name: "Spring", image: "/download (2).png" },
  { id: 5, name: "Tableau", image: "/download (3).png" },
  { id: 6, name: "Kafka", image: "/download (1).png" },
];

export default function IndustrySection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % logos.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes marquee {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          .logo-slider {
            display: flex;
            width: max-content;
            animation: marquee 20s linear infinite;
          }

          .logo-slider:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">

          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
              Technologies We Work With
            </h2>

            <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
              We leverage industry-leading technologies and platforms to
              deliver innovative, scalable, and future-ready solutions.
            </p>
          </div>

          {/* Logo Marquee */}
          <div className="relative overflow-hidden before:absolute before:left-0 before:top-0 before:w-24 before:h-full before:bg-gradient-to-r before:from-white before:to-transparent before:z-10 after:absolute after:right-0 after:top-0 after:w-24 after:h-full after:bg-gradient-to-l after:from-white after:to-transparent after:z-10">

            <div className="logo-slider">
              {[...logos, ...logos, ...logos].map((logo, index) => (
                <div
                  key={index}
                  className="mx-10 flex-shrink-0 flex items-center justify-center"
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="h-16 md:h-20 object-contain grayscale opacity-70 hover:opacity-100 hover:grayscale-0 hover:scale-110 transition-all duration-300"
                  />
                </div>
              ))}
            </div>

          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {logos.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-8 h-3 bg-emerald-500"
                    : "w-3 h-3 bg-gray-300"
                }`}
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}