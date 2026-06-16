import React from "react";

const FinanceIndustry = () => {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section
        className="relative flex items-center justify-center min-h-[50vh] text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/12.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center px-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold">
            Banking & Finance Solutions
          </h1>

          <p className="mt-4 text-gray-200 text-lg">
            Empowering financial institutions with innovative technology and talent
          </p>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">

          <div className="grid lg:grid-cols-2 gap-12">

            {/* LEFT */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Our Expertise in Financial Services
              </h2>

              <p className="text-gray-600 mb-4 leading-7">
                We bring deep expertise in banking, fintech, insurance, and capital markets.
                Our team understands regulatory compliance, security requirements,
                and the fast-paced nature of financial operations.
              </p>

              <ul className="space-y-2 text-gray-700">
                <li>✓ Digital Banking Solutions</li>
                <li>✓ Payment Systems & Processing</li>
                <li>✓ Risk Management & Compliance</li>
                <li>✓ Blockchain & Cryptocurrency Solutions</li>
                <li>✓ Data Analytics & Business Intelligence</li>
              </ul>
            </div>

            {/* RIGHT */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Why Choose EXISTITI for Finance
              </h2>

              <p className="text-gray-600 mb-4 leading-7">
                Our financial services consultants and engineers have worked with top-tier banks,
                investment firms, and fintech startups. We deliver secure, scalable solutions that
                meet stringent regulatory standards while driving innovation.
              </p>

              <h5 className="font-bold mt-6 mb-2">Our Approach:</h5>

              <p className="text-gray-600 leading-7">
                We combine industry best practices with cutting-edge technology to deliver solutions
                that reduce costs, improve customer experience, and ensure compliance.
              </p>
            </div>

          </div>

          {/* STATS SECTION */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 pt-10 border-t text-center">

            <div>
              <h4 className="text-3xl font-bold text-gray-900">500+</h4>
              <p className="text-gray-500 mt-2">Finance professionals staffed</p>
            </div>

            <div>
              <h4 className="text-3xl font-bold text-gray-900">50+</h4>
              <p className="text-gray-500 mt-2">Financial institutions served</p>
            </div>

            <div>
              <h4 className="text-3xl font-bold text-gray-900">99.9%</h4>
              <p className="text-gray-500 mt-2">System uptime guarantee</p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default FinanceIndustry;