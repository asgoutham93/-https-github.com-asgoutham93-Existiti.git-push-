import React from "react";

const industries = [
  {
    id: 1,
    title: "BFSI",
    description:
      "In the realm of Banking, Financial Services, and Insurance (BFSI), we leverage our expertise to provide innovative industry-specific solutions.",
  },
  {
    id: 2,
    title: "Healthcare",
    description:
      "Our strength in Healthcare lies in delivering tailored solutions backed by seasoned IT consulting and innovation.",
  },
  {
    id: 3,
    title: "Automotive",
    description:
      "We offer specialized solutions and expert IT consulting that drive technological advancements in the automotive sector.",
  },
];

const ArrowIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 12h14M13 5l7 7-7 7"
    />
  </svg>
);

export default function Industries() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-teal-500 uppercase tracking-[4px] font-semibold mb-3">
            Industries
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
            Industry Proficiency
          </h2>

          <p className="max-w-4xl mx-auto text-gray-600 leading-8">
            We understand that each industry faces unique challenges and
            opportunities. We specialize in curating IT solutions and staffing
            for specific sectors, ensuring that our approach is as
            sophisticated as the industries we serve.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => (
            <div
              key={item.id}
              className="
                group
                relative
                overflow-hidden
                bg-white
                rounded-3xl
                p-8
                border
                border-gray-200
                shadow-md
                transition-all
                duration-500
                hover:-translate-y-3
                hover:shadow-2xl
                hover:border-teal-500
                active:-translate-y-2
              "
            >
              {/* Top Line */}
              <div
                className="
                  absolute
                  top-0
                  left-1/2
                  h-1
                  w-0
                  bg-teal-500
                  transition-all
                  duration-500
                  group-hover:w-full
                  group-hover:left-0
                "
              ></div>

              {/* Icon */}
              <div
                className="
                  w-20 h-20
                  rounded-full
                  bg-teal-50
                  flex
                  items-center
                  justify-center
                  mb-6
                  transition-all
                  duration-500
                  group-hover:bg-teal-500
                  group-hover:scale-110
                  group-hover:rotate-6
                "
              >
                <svg
                  className="w-10 h-10 text-teal-500 group-hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3L3 8l9 5 9-5-9-5zm0 7l9 5-9 5-9-5 9-5z"
                  />
                </svg>
              </div>

              {/* Title */}
              <h3
                className="
                  text-2xl
                  font-bold
                  text-gray-900
                  mb-4
                  transition-colors
                  duration-300
                  group-hover:text-teal-600
                "
              >
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-7 mb-8">
                {item.description}
              </p>

              {/* Button */}
              <button
                className="
                  flex
                  items-center
                  gap-2
                  font-semibold
                  text-teal-600
                  transition-all
                  duration-300
                  group-hover:text-teal-700
                "
              >
                See Details

                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  <ArrowIcon />
                </span>
              </button>

              {/* Bottom Line */}
              <div
                className="
                  mt-5
                  h-1
                  w-0
                  bg-teal-500
                  rounded-full
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}