import React from "react";

const Consulting = () => {
  return (
    <section className="py-24 mt-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14 animate-fadeIn">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Consulting Services
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto leading-7">
            We help organizations improve business performance through strategic
            consulting, digital transformation, and technology advisory services.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Business Consulting",
              desc: "Improve operations and business efficiency.",
            },
            {
              title: "IT Consulting",
              desc: "Technology planning and digital transformation.",
            },
            {
              title: "Strategy Consulting",
              desc: "Growth planning and business strategy.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-md border border-gray-100
                         transform transition duration-500
                         hover:-translate-y-3 hover:shadow-2xl
                         opacity-0 animate-fadeUp"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Icon glow effect */}
              <div className="w-12 h-12 mb-4 rounded-full bg-emerald-100 group-hover:bg-emerald-500 transition duration-500"></div>

              <h5 className="text-xl font-semibold mb-2 group-hover:text-emerald-600 transition">
                {item.title}
              </h5>

              <p className="text-gray-600 leading-6">
                {item.desc}
              </p>

              {/* Bottom line animation */}
              <div className="mt-6 h-[2px] w-0 bg-emerald-500 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}

        </div>
      </div>

      {/* Custom animations */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.98);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          .animate-fadeUp {
            animation: fadeUp 0.7s ease forwards;
          }

          .animate-fadeIn {
            animation: fadeIn 0.8s ease forwards;
          }
        `}
      </style>
    </section>
  );
};

export default Consulting;