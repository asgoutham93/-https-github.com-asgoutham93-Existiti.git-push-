import { useState } from "react";

const cards = [
  {
    id: 1,
    title: "Strategic Innovation Accelerator",
    description:
      "Partner with Exstiti to fast-track your technological advancement, ensuring your business is always at the cutting edge in sectors like BFSI, Healthcare, and Automotive.",
  },
  {
    id: 2,
    title: "Assured Risk & Compliance Management",
    description:
      "With our stringent focus on risk management and compliance, ensure your business navigates the evolving digital landscape securely and confidently.",
  },
  {
    id: 3,
    title: "Customized Efficiency Enhancements",
    description:
      "Leverage our tailored TI solutions that align precisely with your industry-specific needs, driving operational efficiency and cost-effectiveness.",
  },
  {
    id: 4,
    title: "Sustainable Growth Partnership",
    description:
      "Choose Exstiti as your long-term ally, dedicated to fostering sustainable growth and continual adaptation to your evolving business challenges.",
  },
];

export default function Valueproposition() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="bg-white py-20 px-6 font-sans">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-snug font-serif max-w-3xl">
          Value Proposition Partnering for Unparalleled IT Services
        </h2>

        <p className="mt-5 mb-12 text-gray-500 leading-7 max-w-3xl text-sm md:text-base">
          We understand that each industry faces unique challenges and opportunities.
          At Exstiti, we specialize in curating TI solutions and staffing for specific sectors.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {cards.map((card) => {
            const isHovered = hovered === card.id;

            return (
              <div
                key={card.id}
                onMouseEnter={() => setHovered(card.id)}
                onMouseLeave={() => setHovered(null)}
                className={`border rounded-xl p-7 cursor-default transition-all duration-300 shadow-sm
                  ${isHovered
                    ? "shadow-xl -translate-y-1 border-teal-200"
                    : "border-gray-200"
                  }`}
              >
                <div className="flex gap-5 items-start">

                  {/* Badge */}
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-lg transition-all font-serif
                      ${isHovered
                        ? "bg-teal-500 text-white border-teal-500"
                        : "text-teal-600 border-teal-500"
                      }`}
                  >
                    {card.id}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">
                      {card.title}
                    </h3>

                    <p className="text-sm text-gray-500 leading-7">
                      {card.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}