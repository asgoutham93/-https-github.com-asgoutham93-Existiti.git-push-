import React from "react";

const HealthcareIndustry = () => {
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
            Healthcare Technology Solutions
          </h1>

          <p className="mt-4 text-gray-200 text-lg">
            Transforming patient care with innovative digital health solutions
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
                Our Healthcare Capabilities
              </h2>

              <p className="text-gray-600 mb-4 leading-7">
                We partner with hospitals, clinics, pharmaceutical companies, and healthcare startups
                to deliver secure, HIPAA-compliant solutions that improve patient outcomes and
                operational efficiency.
              </p>

              <ul className="space-y-2 text-gray-700">
                <li>✓ Electronic Health Records (EHR) Systems</li>
                <li>✓ Telemedicine Platforms</li>
                <li>✓ Medical Imaging & AI Diagnostics</li>
                <li>✓ Healthcare Data Analytics</li>
                <li>✓ HIPAA Compliance & Security</li>
              </ul>
            </div>

            {/* RIGHT */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Why Choose EXISTITI for Healthcare
              </h2>

              <p className="text-gray-600 mb-4 leading-7">
                Our healthcare specialists bring experience from leading medical institutions and
                health tech companies. We understand clinical workflows, regulatory requirements,
                and the critical importance of data privacy in healthcare.
              </p>

              <h5 className="font-bold mt-6 mb-2">Our Commitment:</h5>

              <p className="text-gray-600 leading-7">
                We deliver healthcare solutions that are secure, scalable, and user-friendly for
                both medical professionals and patients.
              </p>
            </div>

          </div>

          {/* STATS SECTION */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 pt-10 border-t text-center">

            <div>
              <h4 className="text-3xl font-bold text-gray-900">300+</h4>
              <p className="text-gray-500 mt-2">Healthcare professionals placed</p>
            </div>

            <div>
              <h4 className="text-3xl font-bold text-gray-900">100+</h4>
              <p className="text-gray-500 mt-2">Healthcare organizations supported</p>
            </div>

            <div>
              <h4 className="text-3xl font-bold text-gray-900">100%</h4>
              <p className="text-gray-500 mt-2">HIPAA compliant solutions</p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default HealthcareIndustry;