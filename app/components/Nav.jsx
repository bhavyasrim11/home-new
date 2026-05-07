"use client";

import Link from "next/link";
import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [showStudy, setShowStudy] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [mobileStudyOpen, setMobileStudyOpen] = useState(false);
  const [mobileResumeOpen, setMobileResumeOpen] = useState(false);

  const studyDropdownRef = useRef(null);
  const resumeDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (studyDropdownRef.current && !studyDropdownRef.current.contains(e.target)) {
        setShowStudy(false);
      }
      if (resumeDropdownRef.current && !resumeDropdownRef.current.contains(e.target)) {
        setShowResume(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menu = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Study Abroad", path: "/study-abroad" },
    { name: "Work Abroad", path: "/work-abroad" },
    { name: "PR Visas", path: "/pr-visas" },
    { name: "Resume Marketing", path: "/resume-marketing" },
    { name: "Our Services", path: "/services" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const studyabroadSubPages = [
    { name: "USA", path: "/study-abroad/usa" },
    { name: "United Kingdom", path: "/study-abroad/uk" },
    { name: "Canada", path: "/study-abroad/canada" },
    { name: "Australia", path: "/study-abroad/australia" },
    { name: "Germany", path: "/study-abroad/germany" },
    { name: "Italy", path: "/study-abroad/italy" },
    { name: "France", path: "/study-abroad/france" },
    { name: "Singapore", path: "/study-abroad/singapore" },
    { name: "Malaysia", path: "/study-abroad/malaysia" },
    { name: "South Africa", path: "/study-abroad/southafrica" },
    { name: "New Zealand", path: "/study-abroad/newzealand" },
    { name: "Philippines", path: "/study-abroad/philippines" },
    { name: "Poland", path: "/study-abroad/poland" },
    { name: "Ireland", path: "/study-abroad/ireland" },
    { name: "Spain", path: "/study-abroad/spain" },
    { name: "Netherlands", path: "/study-abroad/netherlands" },
    { name: "Switzerland", path: "/study-abroad/switzerland" },
    { name: "Denmark", path: "/study-abroad/denmark" },
    { name: "Dubai", path: "/study-abroad/dubai" },
    { name: "Luxembourg", path: "/study-abroad/luxembourg" },
    { name: "Hongkong", path: "/study-abroad/hongkong" },
    { name: "UAE", path: "/study-abroad/uae" },
    { name: "Norway", path: "/study-abroad/norway" },
    { name: "Sweden", path: "/study-abroad/sweden" },
  ];

  const resumemarketingSubPages = [
    { name: "Canada", path: "/resume-marketing/canada" },
    { name: "Germany", path: "/resume-marketing/germany" },
    { name: "USA", path: "/resume-marketing/usa" },
    { name: "Australia", path: "/resume-marketing/australia" },
    { name: "UK", path: "/resume-marketing/uk" },
    { name: "Denmark", path: "/resume-marketing/denmark" },
    { name: "Ireland", path: "/resume-marketing/ireland" },
    { name: "Dubai", path: "/resume-marketing/dubai" },
    { name: "Austria", path: "/resume-marketing/austria" },
    { name: "Singapore", path: "/resume-marketing/singapore" },
    { name: "New Zealand", path: "/resume-marketing/new-zealand" },
    { name: "Malaysia", path: "/resume-marketing/malaysia" },
    { name: "Poland", path: "/resume-marketing/poland" },
    { name: "Malta", path: "/resume-marketing/malta" },
    { name: "Spain", path: "/resume-marketing/spain" },
    { name: "Sweden", path: "/resume-marketing/sweden" },
  ];

  return (
    <>
      <style>{`
        #nav-toggle { display: none; }

        .burger-icon {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
          cursor: pointer;
          margin-left: 6px;
          flex-shrink: 0;
        }

        .burger-icon span {
          display: block;
          height: 2px;
          width: 100%;
          background-color: #4B5563;
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        @media (max-width: 767px) {
          .burger-icon { display: flex; }
        }

        #nav-toggle:checked ~ header .burger-icon span:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }
        #nav-toggle:checked ~ header .burger-icon span:nth-child(2) {
          opacity: 0;
          width: 0;
        }
        #nav-toggle:checked ~ header .burger-icon span:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }

        .mobile-menu {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, opacity 0.35s ease;
        }

        #nav-toggle:checked ~ header .mobile-menu {
          max-height: 500px;
          opacity: 1;
        }
      `}</style>

      <input type="checkbox" id="nav-toggle" className="hidden" />

      <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">

        <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <Image src="/16years-new.webp" alt="16 years" width={140} height={140} className="object-contain" />
        </div>

        <div className="w-full flex items-center justify-between px-3 sm:px-5 md:px-6 py-2 relative z-10">

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image src="/logo-1.webp" alt="logo" width={42} height={42} className="object-contain w-[26px] sm:w-[34px] md:w-[42px]" />
            <Image src="/logo-2.webp" alt="logo" width={110} height={42} className="object-contain w-[70px] sm:w-[90px] md:w-[115px]" />
          </Link>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8 text-gray-700">
            {menu.map((item) => {
              const isActive = pathname === item.path;

              // --- STUDY ABROAD ---
              if (item.name === "Study Abroad") {
                return (
                  <div
                    key={item.name}
                    ref={studyDropdownRef}
                    className="relative flex items-center gap-1"
                  >
                    <Link
                      href="/study-abroad"
                      className={`relative text-[13px] lg:text-[15px] transition-colors cursor-pointer ${
                        isActive ? "text-orange-500 font-semibold" : "hover:text-orange-500"
                      }`}
                    >
                      {item.name}
                      <span className={`absolute left-0 -bottom-1 h-[2px] bg-orange-500 transition-all duration-300 ${isActive ? "w-full" : "w-0"}`} />
                    </Link>
                    <ChevronDown
                      size={18}
                      className={`cursor-pointer transition-transform duration-300 ${showStudy ? "rotate-180" : ""}`}
                      onClick={() => { setShowStudy(!showStudy); setShowResume(false); }}
                    />
                    {showStudy && (
                      <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-lg p-4 grid grid-cols-3 gap-2 w-[500px] z-50">
                        {studyabroadSubPages.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            className="text-sm hover:text-orange-500"
                            onClick={() => setShowStudy(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // --- RESUME MARKETING ---
              if (item.name === "Resume Marketing") {
                return (
                  <div
                    key={item.name}
                    ref={resumeDropdownRef}
                    className="relative flex items-center gap-1"
                  >
                    <Link
                      href="/resume-marketing"
                      className={`relative text-[13px] lg:text-[15px] transition-colors cursor-pointer ${
                        isActive ? "text-orange-500 font-semibold" : "hover:text-orange-500"
                      }`}
                    >
                      {item.name}
                      <span className={`absolute left-0 -bottom-1 h-[2px] bg-orange-500 transition-all duration-300 ${isActive ? "w-full" : "w-0"}`} />
                    </Link>
                    <ChevronDown
                      size={18}
                      className={`cursor-pointer transition-transform duration-300 ${showResume ? "rotate-180" : ""}`}
                      onClick={() => { setShowResume(!showResume); setShowStudy(false); }}
                    />
                    {showResume && (
                      <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-lg p-4 grid grid-cols-3 gap-2 w-[380px] z-50">
                        {resumemarketingSubPages.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            className="text-sm hover:text-orange-500"
                            onClick={() => setShowResume(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // --- DEFAULT ---
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`relative text-[13px] lg:text-[15px] transition-colors ${isActive ? "text-orange-500 font-semibold" : "hover:text-orange-500"}`}
                >
                  {item.name}
                  <span className={`absolute left-0 -bottom-1 h-[2px] bg-orange-500 transition-all duration-300 ${isActive ? "w-full" : "w-0"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0 md:pr-32 lg:pr-36">

            <div className="md:hidden absolute left-[55%] -translate-x-1/2 top-1/2 -translate-y-1/2 pointer-events-none z-20">
              <Image src="/16years-new.webp" alt="16 years excellence" width={85} height={85} className="object-contain" />
            </div>

            <a href="tel:+919160449000" className="hidden md:flex items-center justify-center gap-1.5 h-9 px-5 py-2 rounded-full text-white text-sm bg-gradient-to-r from-orange-500 via-orange-400 to-blue-500 shadow-sm transition-opacity hover:opacity-90 shrink-0">
              <FaPhoneAlt className="text-[13px] shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap">+91 91604 49000</span>
            </a>

            <label htmlFor="nav-toggle" className="burger-icon" aria-label="Toggle menu">
              <span />
              <span />
              <span />
            </label>

          </div>
        </div>

        {/* MOBILE MENU */}
        <div className="mobile-menu md:hidden border-t border-gray-100 bg-white overflow-y-auto max-h-[80vh]">
          <nav className="flex flex-col items-center gap-4 py-5 px-4">
            {menu.map((item) => {
              const isActive = pathname === item.path;

              // --- MOBILE: STUDY ABROAD ---
              if (item.name === "Study Abroad") {
                return (
                  <div key={item.name} className="w-full text-center">
                    <div
                      className="flex items-center justify-center gap-2"
                      onClick={() => setMobileStudyOpen(!mobileStudyOpen)}
                    >
                      <Link
                        href={item.path}
                        className={`text-[15px] font-medium transition-colors ${isActive ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}`}
                      >
                        {item.name}
                      </Link>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${mobileStudyOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                    {mobileStudyOpen && (
                      <div className="mt-2 flex flex-col gap-1">
                        {studyabroadSubPages.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            className="text-sm text-gray-600 hover:text-orange-500"
                            onClick={() => setMobileStudyOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // --- MOBILE: RESUME MARKETING ---
              if (item.name === "Resume Marketing") {
                return (
                  <div key={item.name} className="w-full text-center">
                    <div
                      className="flex items-center justify-center gap-2"
                      onClick={() => setMobileResumeOpen(!mobileResumeOpen)}
                    >
                      <Link
                        href={item.path}
                        className={`text-[15px] font-medium transition-colors ${isActive ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}`}
                      >
                        {item.name}
                      </Link>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${mobileResumeOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                    {mobileResumeOpen && (
                      <div className="mt-2 flex flex-col gap-1">
                        {resumemarketingSubPages.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            className="text-sm text-gray-600 hover:text-orange-500"
                            onClick={() => setMobileResumeOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // --- MOBILE: DEFAULT ---
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`text-[15px] font-medium transition-colors ${isActive ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}`}
                >
                  {item.name}
                </Link>
              );
            })}

            <a href="tel:+919160449000" className="mt-1 flex items-center gap-2 text-[14px] font-medium text-orange-500">
              <FaPhoneAlt className="text-xs" />
              +91 91604 49000
            </a>
          </nav>
        </div>

      </header>
    </>
  );
}
