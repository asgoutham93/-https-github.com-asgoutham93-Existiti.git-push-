import React from "react";
import {
  FaCheck,
  FaProjectDiagram,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

const services = [
  {
    icon: <FaProjectDiagram />,
    title: "Project Control & Execution",
    points: [
      "Seamless takeover of project management responsibilities",
      "Ensuring timely delivery to your customers on your behalf",
      "Focus on maintaining high project standards and client satisfaction",
    ],
  },
  {
    icon: <FaLightbulb />,
    title: "Strategic IT Consulting",
    points: [
      "Providing expert advice to enhance project efficiency",
      "Implementing best practices for quality assurance",
      "Tailored strategies to meet unique project demands",
    ],
  },
  {
    icon: <FaUsers />,
    title: "Strategic IT Staffing",
    points: [
      "Sourcing and channeling the right talent for project-specific needs",
      "Flexible staffing solutions to align with project timelines",
      "Emphasis on skill compatibility and team dynamics for optimal performance",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section className="py-12 lg:py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12">
          <h1 className="max-w-4xl text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#232831]">
            Empowering Your IT Projects With Expertise & Efficiency
          </h1>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 h-full"
            >
              <div className="p-6">

                {/* Icon */}
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-600 text-white text-3xl mb-6">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-6 text-gray-900">
                  {service.title}
                </h3>

                {/* Points */}
                <div className="space-y-4">
                  {service.points.map((point, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3"
                    >
                      <FaCheck className="text-black text-sm mt-1 flex-shrink-0" />

                      <span className="text-gray-600 leading-7">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;