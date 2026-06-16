  import React, { useState, useEffect } from "react";
  import { Link } from "react-router-dom";
  import { useLocation } from "react-router-dom";
  import {
    FaBars,
    FaTimes,
    FaUser,
    FaLock,
  } from "react-icons/fa";

  const Navbar = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);
    
    const [openDropdown, setOpenDropdown] = useState(null);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const isCareersPage = location.pathname === "/careers";
const isBankingFinancePage = location.pathname === "/industry/finance";
const isHealthcarePage = location.pathname === "/industry/healthcare";
const isTechnologyPage = location.pathname === "/industry/technology";


 useEffect(() => {
  const handleScroll = () => {
    if (
      isCareersPage ||
      isBankingFinancePage ||
      isHealthcarePage ||
      isTechnologyPage
    ) {
      setIsScrolled(false);
      return;
    }

    setIsScrolled(window.scrollY > 50);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [
  isCareersPage,
  isBankingFinancePage,
  isHealthcarePage,
  isTechnologyPage,
]);
    useEffect(() => {
      document.body.style.overflow = isLoginModalOpen
        ? "hidden"
        : "auto";
    }, [isLoginModalOpen]);

    const handleLinkClick = () => {
      setIsNavOpen(false);
      setOpenDropdown(null);
    };

    const toggleDropdown = (menu) => {
      setOpenDropdown(
        openDropdown === menu ? null : menu
      );
    };

    return (
      <>
        {/* Navbar */}
       <nav
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    isCareersPage ||
    isBankingFinancePage ||
    isHealthcarePage ||
    isTechnologyPage
      ? "bg-white shadow-lg"
      : isScrolled
      ? "bg-white shadow-lg"
      : "bg-transparent"
  }`}
>
      
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-[72px] flex items-center justify-between">
              {/* Logo */}
            <Link
    to="/"
    className={`font-bold text-2xl ${
      isScrolled ? "text-black" : "text-black"
    }`}
  >
    EXISTITI
  </Link>

              {/* Mobile Toggle */}
              <button
                className="lg:hidden text-2xl"
                onClick={() =>
                  setIsNavOpen(!isNavOpen)
                }
              >
                {isNavOpen ? (
                  <FaTimes />
                ) : (
                  <FaBars />
                )}
              </button>

              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center justify-center flex-1">
                <ul className="flex items-center gap-8">
                  <li>
                    <Link
                      to="/"
                      className="hover:text-green-500"
                    >
                      Home
                    </Link>
                  </li>

                  {/* Industries */}
                  <li className="relative group">
                    <button className="hover:text-green-500">
                      Industries ▼
                    </button>

                    <ul className="absolute top-full left-0 bg-white shadow-lg rounded-lg w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      <li>
                        <Link
                          to="/industry/finance"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          Banking & Finance
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/industry/healthcare"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          Healthcare
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/industry/technology"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          Technology
                        </Link>
                      </li>
                    </ul>
                  </li>

                  {/* Services */}
                  <li className="relative group">
                    <button className="hover:text-green-500">
                      Services ▼
                    </button>

                    <ul className="absolute top-full left-0 bg-white shadow-lg rounded-lg w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      <li>
                        <Link
                          to="/services"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          All Services
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/services/consulting"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          Consulting
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/services/staffing"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          Staffing
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/services/support"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          Support
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li>
                    <Link
                      to="/about"
                      className="hover:text-green-500"
                    >
                      About Us
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/careers"
                      className="hover:text-green-500"
                    >
                      Careers
                    </Link>
                  </li>

                  <li>
                    <button
                      onClick={() =>
                        setIsLoginModalOpen(true)
                      }
                      className="hover:text-green-500"
                    >
                      Login
                    </button>
                  </li>
                </ul>
              </div>

              {/* Contact Button */}
              <div className="hidden lg:block">
                <Link
                  to="/contact"
                  className="px-6 py-2.5 rounded-full text-white font-medium transition-all hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg,#ff6b6b,#ff8c00,#7b61ff)",
                  }}
                >
                  Contact Us →
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              isNavOpen
                ? "max-h-screen opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="bg-white shadow-lg px-5 py-5">
              <ul className="space-y-4">
                <li>
                  <Link
                    to="/"
                    onClick={handleLinkClick}
                    className="block font-medium"
                  >
                    Home
                  </Link>
                </li>

                {/* Industries */}
                <li>
                  <button
                    onClick={() =>
                      toggleDropdown(
                        "industries"
                      )
                    }
                    className="w-full flex justify-between"
                  >
                    Industries
                    <span>
                      {openDropdown ===
                      "industries"
                        ? "▲"
                        : "▼"}
                    </span>
                  </button>

                  {openDropdown ===
                    "industries" && (
                    <ul className="pl-4 mt-3 space-y-2 border-l-2 border-green-500">
                      <li>
                        <Link
                          to="/industry/finance"
                          onClick={
                            handleLinkClick
                          }
                        >
                          Banking &
                          Finance
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/industry/healthcare"
                          onClick={
                            handleLinkClick
                          }
                        >
                          Healthcare
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/industry/technology"
                          onClick={
                            handleLinkClick
                          }
                        >
                          Technology
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                {/* Services */}
                <li>
                  <button
                    onClick={() =>
                      toggleDropdown(
                        "services"
                      )
                    }
                    className="w-full flex justify-between"
                  >
                    Services
                    <span>
                      {openDropdown ===
                      "services"
                        ? "▲"
                        : "▼"}
                    </span>
                  </button>

                  {openDropdown ===
                    "services" && (
                    <ul className="pl-4 mt-3 space-y-2 border-l-2 border-green-500">
                      <li>
                        <Link
                          to="/services"
                          onClick={
                            handleLinkClick
                          }
                        >
                          All Services
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/services/consulting"
                          onClick={
                            handleLinkClick
                          }
                        >
                          Consulting
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/services/staffing"
                          onClick={
                            handleLinkClick
                          }
                        >
                          Staffing
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/services/support"
                          onClick={
                            handleLinkClick
                          }
                        >
                          Support
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                <li>
                  <Link
                    to="/about"
                    onClick={handleLinkClick}
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <Link
                    to="/careers"
                    onClick={handleLinkClick}
                  >
                    Careers
                  </Link>
                </li>

                <li>
                  <button
                    onClick={() =>
                      setIsLoginModalOpen(true)
                    }
                  >
                    Login
                  </button>
                </li>

                <li>
                  <Link
                    to="/contact"
                    onClick={handleLinkClick}
                    className="block text-center py-3 rounded-full text-white"
                    style={{
                      background:
                        "linear-gradient(135deg,#ff6b6b,#ff8c00,#7b61ff)",
                    }}
                  >
                    Contact Us →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Login Modal */}
        {isLoginModalOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() =>
              setIsLoginModalOpen(false)
            }
          >
            <div
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl"
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-2xl font-bold">
                  Login
                </h2>

                <button
                  onClick={() =>
                    setIsLoginModalOpen(false)
                  }
                  className="text-2xl"
                >
                  ×
                </button>
              </div>

              <form className="p-6 space-y-5">
                <div>
                  <label className="block mb-2 font-medium">
                    Username
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-4 text-gray-500" />

                    <input
                      type="text"
                      placeholder="Enter username"
                      className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Password
                  </label>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-4 text-gray-500" />

                    <input
                      type="password"
                      placeholder="Enter password"
                      className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold"
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Content Spacer */}
        
      </>
    );
  };

  export default Navbar;