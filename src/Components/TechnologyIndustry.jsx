import React from "react";

const TechnologyIndustry = () => {
  return (
    <main className="pt-20">

      {/* HERO SECTION */}
      <section
        className="flex items-center justify-center min-h-[50vh] text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)), url('/12.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center px-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold">
            Technology Services
          </h1>
          <p className="mt-4 text-gray-200 text-lg">
            Accelerating digital transformation for tech companies and enterprises
          </p>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">

          <div className="grid md:grid-cols-2 gap-10">

            {/* LEFT */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Our Technology Expertise
              </h2>

              <p className="text-gray-600 mb-4 leading-7">
                We help software companies, SaaS startups, and enterprises build scalable,
                innovative solutions. Our engineers stay current with the latest technologies
                and development practices.
              </p>

              <ul className="space-y-2 text-gray-700">
                <li>✓ Cloud Infrastructure & DevOps</li>
                <li>✓ Full-Stack Web Development</li>
                <li>✓ Mobile App Development</li>
                <li>✓ AI & Machine Learning Solutions</li>
                <li>✓ Cybersecurity & Infrastructure</li>
              </ul>
            </div>

            {/* RIGHT */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Why Choose EXISTITI for Technology
              </h2>

              <p className="text-gray-600 mb-4 leading-7">
                Our tech team includes software engineers, cloud architects, and DevOps
                specialists with experience at leading tech companies and startups.
              </p>

              <div>
                <h5 className="font-semibold text-lg mb-2">Our Value:</h5>
                <p className="text-gray-600 leading-7">
                  We accelerate your development cycles, improve code quality, and help you
                  build products that scale.
                </p>
              </div>
            </div>

          </div>

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-6 mt-16 pt-10 border-t text-center">

            <div>
              <h4 className="text-3xl font-bold">1000+</h4>
              <p className="text-gray-600 mt-1">Tech professionals staffed</p>
            </div>

            <div>
              <h4 className="text-3xl font-bold">200+</h4>
              <p className="text-gray-600 mt-1">Tech companies & startups served</p>
            </div>

            <div>
              <h4 className="text-3xl font-bold">500K+</h4>
              <p className="text-gray-600 mt-1">Lines of code delivered</p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default TechnologyIndustry;