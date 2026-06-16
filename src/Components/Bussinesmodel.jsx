import { useState } from "react";

const features = [
  {
    id: 1,
    title: "Client-Centric Approach",
    description:
      "We meld deep industry understanding with tailored solutions and dedicated teams for BFSI, Healthcare, and Automotive sectors, ensuring specialized focus and insight.",
  },
  {
    id: 2,
    title: "Innovation And Expertise",
    description:
      "Our model thrives on continual technological innovation and expert consulting, blending cutting-edge approaches with deep insights to push the boundaries in our service areas.",
  },
  {
    id: 3,
    title: "Collaborative Development",
    description:
      "We champion a partnership-driven development model, utilizing agile methodologies for adaptable, timely, and client-engaged solution creation.",
  },
  {
    id: 4,
    title: "Scalable and Sustainable Solutions",
    description:
      "Our strategy is to design TI solutions that not only scale with client growth but also emphasize long-term sustainability and efficiency.",
  },
  {
    id: 5,
    title: "Global Reach, Local Expertise",
    description:
      "Our global network offers localized solutions, blending international expertise with regional understanding in each market we serve.",
  },
];

const PinIcon = ({ active }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="10"
      cy="8"
      r="5"
      stroke={active ? "#2bb5a0" : "#9ca3af"}
      strokeWidth="1.8"
    />
    <circle cx="10" cy="8" r="2" fill={active ? "#2bb5a0" : "#9ca3af"} />
    <line
      x1="10"
      y1="13"
      x2="10"
      y2="19"
      stroke={active ? "#2bb5a0" : "#9ca3af"}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export default function Bussinessmodel() {
  const [active, setActive] = useState(1);

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-stretch">
        
        {/* Left Side */}
        <div className="border border-gray-200 rounded-2xl p-2 shadow-sm">
          {features.map((feature) => (
            <div
              key={feature.id}
              onClick={() => setActive(feature.id)}
              className={`flex gap-4 p-5 rounded-xl mb-2 cursor-pointer transition-all duration-300 ${
                active === feature.id
                  ? "bg-teal-50 border border-teal-500"
                  : "border border-gray-200 hover:border-teal-300"
              }`}
            >
              <div className="mt-1">
                <PinIcon active={active === feature.id} />
              </div>

              <div>
                <h4
                  className={`font-bold text-[15px] mb-2 ${
                    active === feature.id
                      ? "text-gray-900"
                      : "text-gray-500"
                  }`}
                >
                  {feature.title}
                </h4>

                <p className="text-gray-500 text-sm leading-7">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center">
          <p className="uppercase tracking-[3px] text-teal-500 font-semibold text-sm mb-4">
            Business Model
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-5">
            Uniting Vision & Expertise To Empower Industries With Tailored IT
            Solutions &
            <span className="text-teal-500"> Consulting</span>
          </h2>

          <p className="text-gray-600 leading-8 mb-8">
            We are not just a service provider; we are your strategic partner
            committed to unlocking new possibilities and propelling your
            business forward.
          </p>

          <div className="overflow-hidden rounded-2xl shadow-lg group">
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200"
              alt="Business Team"
              className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}