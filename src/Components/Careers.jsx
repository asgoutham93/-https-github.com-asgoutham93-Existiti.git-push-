import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

export default function Careers() {
  const [keywords, setKeywords] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({ keywords, location });
  };

  return (
    <main className="bg-gray-50">

      {/* HERO SECTION */}
      <section
        className="relative flex items-center justify-center min-h-[60vh] text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)), url('/12.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center px-4 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold">
            Our success starts with you
          </h1>

          <p className="mt-4 text-gray-200 text-lg">
            Join a team where your ideas matter and your growth is supported.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-6 px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition"
          >
            See Openings
          </Link>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="bg-emerald-500 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">

          <div>
            <h3 className="text-xl font-bold mb-2">Our Culture</h3>
            <p className="text-emerald-50">
              We foster a collaborative and inclusive environment where teamwork and innovation thrive.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">Work Life Balance</h3>
            <p className="text-emerald-50">
              Flexible schedules, remote work, and benefits that support your well-being.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">Career Development</h3>
            <p className="text-emerald-50">
              Training, mentorship, and growth paths to build a long-term career.
            </p>
          </div>

        </div>
      </section>

      {/* JOB SEARCH SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16">

        <h2 className="text-3xl font-bold mb-3">Current Opportunities</h2>

        <p className="text-gray-600 max-w-2xl mb-10">
          Search through open positions and find your next career move.
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSearch}
          className="grid md:grid-cols-12 gap-4 mb-10"
        >
          <input
            className="md:col-span-5 p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            placeholder="Keywords (Engineer, Consultant...)"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />

          <input
            className="md:col-span-5 p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            placeholder="Location (Remote, New York...)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button
            className="md:col-span-2 flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
          >
            <FaSearch />
            Search
          </button>
        </form>

        {/* POPULAR ROLES */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Popular Roles</h3>

          <ul className="space-y-2 text-gray-700">
            <li>• Senior Software Engineer</li>
            <li>• IT Consultant</li>
            <li>• Recruitment Specialist</li>
          </ul>
        </div>

      </section>
    </main>
  );
}