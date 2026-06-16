import React from "react";
import {
  FaCode,
  FaDatabase,
  FaLayerGroup,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaCode size={30} />,
    title: "Frontend & Backend Development",
    description:
      "Our expertise in modern frontend frameworks like Angular and React, combined with robust backend programming in Java and .NET.",
  },
  {
    id: 2,
    icon: <FaDatabase size={30} />,
    title: "Database Management",
    description:
      "With extensive knowledge of Oracle, DB2, and Postgres databases, we ensure your data is managed efficiently.",
  },
  {
    id: 3,
    icon: <FaLayerGroup size={30} />,
    title: "Full Stack Development",
    description:
      "Our full-stack development capabilities deliver complete client-side and server-side solutions.",
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-50/50 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-green-500 uppercase tracking-[4px] font-semibold mb-4">
            Services
          </p>

          <h2 className="max-w-3xl mx-auto text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Get Our Best Services For Your Technology
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              tabIndex="0"
              className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-8
              shadow-md

              transition-all
              duration-500

              hover:-translate-y-3
              hover:shadow-2xl
              hover:border-green-400

              active:scale-95
              active:border-green-500
              active:shadow-xl

              focus:-translate-y-3
              focus:border-green-400
              focus:shadow-2xl
              "
            >
              {/* Animated top border */}
              <div
                className="
                absolute
                top-0
                left-1/2
                h-1
                w-0
                -translate-x-1/2
                bg-green-500

                transition-all
                duration-500

                group-hover:w-full
                group-active:w-full
                group-focus:w-full
                "
              />

              {/* Glow */}
              <div
                className="
                absolute
                inset-0
                opacity-0
                bg-gradient-to-br
                from-green-50
                to-transparent

                transition-opacity
                duration-500

                group-hover:opacity-100
                group-active:opacity-100
                group-focus:opacity-100
                "
              />

              {/* Icon */}
              <div
                className="
                relative
                z-10
                mx-auto
                mb-6
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-gray-100
                text-gray-700

                transition-all
                duration-500

                group-hover:rotate-12
                group-hover:scale-110
                group-hover:bg-green-500
                group-hover:text-white

                group-active:scale-110
                group-active:bg-green-500
                group-active:text-white
                "
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className="
                relative
                z-10
                mb-4
                text-xl
                font-bold
                text-gray-900

                transition-colors
                duration-300

                group-hover:text-green-600
                group-active:text-green-600
                "
              >
                {service.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-600 leading-7 mb-8">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="relative z-10 flex justify-center">
                <button
                  className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-gray-300
                  text-gray-500

                  transition-all
                  duration-300

                  group-hover:bg-green-500
                  group-hover:text-white
                  group-hover:border-green-500
                  group-hover:translate-x-2

                  group-active:bg-green-500
                  group-active:text-white
                  group-active:border-green-500
                  "
                >
                  <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}