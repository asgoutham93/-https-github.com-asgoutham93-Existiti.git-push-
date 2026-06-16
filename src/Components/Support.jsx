import React from "react";

const Support = () => {
  return (
    <section className="py-24 mt-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14 animate-fadeIn">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Support Services
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto leading-7">
            Our support team ensures smooth business operations with reliable
            technical and customer support solutions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Technical Support",
              desc: "24/7 issue resolution and maintenance.",
              color: "emerald",
            },
            {
              title: "Customer Support",
              desc: "Dedicated customer assistance services.",
              color: "purple",
            },
            {
              title: "Managed Services",
              desc: "Complete operational and IT support.",
              color: "indigo",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm
                         transition-all duration-500
                         hover:-translate-y-3 hover:shadow-2xl
                         opacity-0 animate-fadeUp"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Icon glow */}
              <div
                className={`w-12 h-12 mb-4 rounded-full 
                bg-${item.color}-100 group-hover:bg-${item.color}-500
                transition duration-500`}
              ></div>

              <h5
                className={`text-xl font-semibold mb-2 
                group-hover:text-${item.color}-600 transition`}
              >
                {item.title}
              </h5>

              <p className="text-gray-600 leading-6">
                {item.desc}
              </p>

              {/* underline animation */}
              <div
                className={`mt-6 h-[2px] w-0 
                bg-${item.color}-500 group-hover:w-full
                transition-all duration-500`}
              ></div>
            </div>
          ))}

        </div>
      </div>

      {/* Animations */}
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

export default Support;