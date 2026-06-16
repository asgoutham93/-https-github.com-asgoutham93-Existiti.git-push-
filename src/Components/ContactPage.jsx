import React from "react";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactPage = () => {
  return (
    <section className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div>
            <p className="text-green-600 font-bold uppercase tracking-wider mb-2">
              Contact Us
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Let Us Help You Reach Your Financial Goals
            </h1>

            <p className="text-gray-600 leading-8">
              Empowering your technological journey through innovative staffing
              solutions & IT consulting services.
            </p>

            {/* Contact Info */}
            <div className="mt-10 space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-700">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="uppercase text-xs font-semibold tracking-wider text-gray-500">
                    Send An Email
                  </p>

                  <p className="font-semibold text-gray-900">
                    contact@exstiti.com
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-700">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="uppercase text-xs font-semibold tracking-wider text-gray-500">
                    Office Address
                  </p>

                  <p className="text-gray-700 leading-7">
                    551 S I-35 Frontage Rd Suite 383
                    <br />
                    Round Rock, TX 78664
                    <br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div>
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Contact Us
              </h2>

              <form className="space-y-5">
                {/* First & Last Name */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      First
                    </label>

                    <input
                      type="text"
                      placeholder="First"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      Last
                    </label>

                    <input
                      type="text"
                      placeholder="Last"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>
                </div>

                {/* Phone Email Service */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      Phone
                    </label>

                    <input
                      type="tel"
                      placeholder="Phone"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      Email *
                    </label>

                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      Select Service *
                    </label>

                    <select className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none">
                      <option>Choose Service</option>
                      <option>Consulting</option>
                      <option>Staffing</option>
                      <option>Support</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Message *
                  </label>

                  <textarea
                    rows="7"
                    placeholder="Type your message here..."
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none resize-none"
                  ></textarea>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactPage;