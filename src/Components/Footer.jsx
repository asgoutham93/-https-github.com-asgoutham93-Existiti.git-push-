import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-12 border-t">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h2 className="text-3xl font-bold mb-4">EXSTITI</h2>

            <p className="text-gray-500 leading-7">
              We help enterprises build stronger teams, smarter products,
              and seamless business experiences through IT consulting,
              staffing, and technology.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-green-500 hover:text-white hover:border-green-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-green-500 hover:text-white hover:border-green-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-green-500 hover:text-white hover:border-green-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-green-500 hover:text-white hover:border-green-500 transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Industries */}
          <div>
            <h6 className="uppercase font-bold mb-5 text-lg">
              Industries
            </h6>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/industry/finance"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Banking & Finance
                </Link>
              </li>

              <li>
                <Link
                  to="/industry/healthcare"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Healthcare
                </Link>
              </li>

              <li>
                <Link
                  to="/industry/technology"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h6 className="uppercase font-bold mb-5 text-lg">
              Services
            </h6>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/services/consulting"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Consulting
                </Link>
              </li>

              <li>
                <Link
                  to="/services/staffing"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Staffing
                </Link>
              </li>

              <li>
                <Link
                  to="/services/support"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h6 className="uppercase font-bold mb-5 text-lg">
              Quick Links
            </h6>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/careers"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Careers
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <button
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                  className="text-gray-500 hover:text-green-600 hover:pl-1 transition-all"
                >
                  Back To Top
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} EXSTITI. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;