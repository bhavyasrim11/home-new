"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Form from "./Form";
import CanadaPR from "./CanadaPR";
import Australiapr from "./Australiapr";
import UKpr from "./UKpr";
import Germanybluecard from "./Germanybluecard";
import UsaStudy from "./UsaStudy";
import Denmark from "./Denmark";
import Ireland from "./Ireland";
import Dubai from "./Dubai";
import Austria from "./Austria";
import Singapore from "./Singapore";
import Newzealand from "./Newzealand";
import Malaysia from "./Malaysia";
import Poland from "./Poland";
import Malta from "./Malta";
import Spain from "./Spain";
import Sweden from "./Sweden";

const visaData = [
  { name: "Canada Resume Marketing",    image: "/canadaresume1.webp", path: "/resume-marketing/canada" },
  { name: "Germany Resume Marketing",   image: "/germanyresume.jpeg", path: "/resume-marketing/germany" },
  { name: "USA Resume Marketing",       image: "/usaresume.jpg",      path: "/resume-marketing/usa" },
  { name: "Australia Resume Marketing", image: "/australiaresume.jpg",path: "/resume-marketing/australia" },
  { name: "UK Resume Marketing",        image: "/ukresume.jpg",        path: "/resume-marketing/uk" },
  { name: "Denmark Resume Marketing",   image: "/denmarkresume.jpg",   path: "/resume-marketing/denmark" },
  { name: "Ireland Resume Marketing",   image: "/irelandresume.jpg",   path: "/resume-marketing/ireland" },
  { name: "Dubai Resume Marketing",     image: "/uaeresume.jpg",       path: "/resume-marketing/dubai" },
  { name: "Austria Resume Marketing",   image: "/austriaresume.jpg",   path: "/resume-marketing/austria" },
  { name: "Singapore Resume Marketing", image: "/singaporeresume.jpg", path: "/resume-marketing/singapore" },
  { name: "New Zealand Resume Marketing",image: "/nzresume.jpg",       path: "/resume-marketing/new-zealand" },
  { name: "Malaysia Resume Marketing",  image: "/malaysiaresume.jpg",  path: "/resume-marketing/malaysia" },
  { name: "Poland Resume Marketing",    image: "/polandresume.jpg",    path: "/resume-marketing/poland" },
  { name: "Malta Resume Marketing",     image: "/maltaresume.jpg",     path: "/resume-marketing/malta" },
  { name: "Spain Resume Marketing",     image: "/spainresume.jpg",     path: "/resume-marketing/spain" },
  { name: "Sweden Resume Marketing",    image: "/swedenresume.jpg",    path: "/resume-marketing/sweden" },
];

// Hero data per country — same structure as study abroad
const heroData = {
  "Canada Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Canada Jobs:",
    line2: "Get Hired by Top Canadian Employers",
    image: "/canadaresume1.webp",
  },
  "Germany Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Germany Jobs:",
    line2: "Stand Out in the German Job Market",
    image: "/germanyresume.jpeg",
    imageClass: "max-h-[280px] -ml-10 object-contain",
  },
  "USA Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "USA Jobs:",
    line2: "Land Your Dream Job in America",
    image: "/usaresume.jpg",
  },
  "Australia Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Australia Jobs:",
    line2: "Get Noticed by Australian Employers",
    image: "/australiaresume.jpg",
  },
  "UK Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "UK Jobs:",
    line2: "Unlock Opportunities in the United Kingdom",
    image: "/ukresume.jpg",
  },
  "Denmark Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Denmark Jobs:",
    line2: "Your Career Gateway to Scandinavia",
    image: "/denmarkresume.jpg",
  },
  "Ireland Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Ireland Jobs:",
    line2: "Fast-Track Your Career in Ireland",
    image: "/irelandresume.jpg",
  },
  "Dubai Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Dubai Jobs:",
    line2: "Build Your Career in the Gulf Region",
    image: "/uaeresume.jpg",
  },
  "Austria Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Austria Jobs:",
    line2: "Step Into the Heart of European Careers",
    image: "/austriaresume.jpg",
  },
  "Singapore Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Singapore Jobs:",
    line2: "Asia's Top Job Market Awaits You",
    image: "/singaporeresume.jpg",
  },
  "New Zealand Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "New Zealand Jobs:",
    line2: "Pursue a Fresh Start Down Under",
    image: "/nzresume.jpg",
  },
  "Malaysia Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Malaysia Jobs:",
    line2: "Grow Your Career in Southeast Asia",
    image: "/malaysiaresume.jpg",
  },
  "Poland Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Poland Jobs:",
    line2: "Emerging Opportunities in Central Europe",
    image: "/polandresume.jpg",
  },
  "Malta Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Malta Jobs:",
    line2: "Work in the Heart of the Mediterranean",
    image: "/maltaresume.jpg",
  },
  "Spain Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Spain Jobs:",
    line2: "Launch Your Career in Vibrant Spain",
    image: "/spainresume.jpg",
  },
  "Sweden Resume Marketing": {
    line1: "Resume Marketing for",
    highlight: "Sweden Jobs:",
    line2: "Innovation & Opportunity in Scandinavia",
    image: "/swedenresume.jpg",
  },
};

const defaultVisa = {
  name: "Resume Marketing",
  path: "/resume-marketing",
  image: "/canadaresume1.webp",
};

// Groups of 6 for the slider (same as study abroad)
const countryGroups = [
  [
    "Canada Resume Marketing",
    "Germany Resume Marketing",
    "USA Resume Marketing",
    "Australia Resume Marketing",
    "UK Resume Marketing",
    "Denmark Resume Marketing",
  ],
  [
    "Ireland Resume Marketing",
    "Dubai Resume Marketing",
    "Austria Resume Marketing",
    "Singapore Resume Marketing",
    "New Zealand Resume Marketing",
    "Malaysia Resume Marketing",
  ],
  [
    "Poland Resume Marketing",
    "Malta Resume Marketing",
    "Spain Resume Marketing",
    "Sweden Resume Marketing",
  ],
];

const totalSlides = countryGroups.length;

const ResumeMarketing = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedVisa, setSelectedVisa] = useState(defaultVisa);
  const [active, setActive] = useState(0);

  const nextSlide = () => setActive((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setActive((prev) => (prev - 1 + totalSlides) % totalSlides);

  useEffect(() => {
    const foundVisa = visaData.find((visa) => visa.path === pathname);
    setSelectedVisa(foundVisa || defaultVisa);
  }, [pathname]);

  // Auto-scroll every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCountryClick = (countryName) => {
    const foundVisa = visaData.find((visa) => visa.name === countryName);
    if (foundVisa) {
      setSelectedVisa(foundVisa);
      router.push(foundVisa.path);
    }
  };

  const renderCountryContent = () => {
    switch (selectedVisa.path) {
      case "/resume-marketing/canada":     return <CanadaPR />;
      case "/resume-marketing/australia":  return <Australiapr />;
      case "/resume-marketing/uk":         return <UKpr />;
      case "/resume-marketing/germany":    return <Germanybluecard />;
      case "/resume-marketing/usa":        return <UsaStudy />;
      case "/resume-marketing/denmark":    return <Denmark />;
      case "/resume-marketing/ireland":    return <Ireland />;
      case "/resume-marketing/dubai":      return <Dubai />;
      case "/resume-marketing/austria":    return <Austria />;
      case "/resume-marketing/singapore":  return <Singapore />;
      case "/resume-marketing/new-zealand":return <Newzealand />;
      case "/resume-marketing/malaysia":   return <Malaysia />;
      case "/resume-marketing/poland":     return <Poland />;
      case "/resume-marketing/malta":      return <Malta />;
      case "/resume-marketing/spain":      return <Spain />;
      case "/resume-marketing/sweden":     return <Sweden />;
      default:
        return (
          <div className="text-gray-700 text-lg leading-relaxed">
            Kickstart your career abroad with the perfect resume marketing strategy.
            Select your destination, and let us help you stand out to top employers!
          </div>
        );
    }
  };

  const hero = heroData[selectedVisa.name];

  return (
    <div className="w-full min-h-screen flex flex-col">

      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full overflow-hidden -mt-20 min-h-[70vh] lg:min-h-[85vh]">

        {/* BACKGROUND GRADIENT — same as study abroad */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
          }}
        />

        {/* DECORATIVE BLOB */}
        <div
          className="absolute top-0 left-0 w-[500px] h-[500px] opacity-10 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent 70%)" }}
        />

        {/* BOTTOM CURVE */}
        <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-none z-10">
          <svg viewBox="0 0 1440 150" className="w-full h-[120px]" preserveAspectRatio="none">
            <path d="M0,100 Q720,-20 1440,100 L1440,150 L0,150 Z" fill="#f8fafc" />
          </svg>
        </div>

        {/* HERO CONTENT */}
        <div
          className="relative z-20 w-full flex items-center px-6 lg:px-20"
          style={{ minHeight: "85vh" }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">

            {/* LEFT — TEXT */}
            <div className="text-white space-y-6 pt-16 lg:pt-0">
              {hero ? (
                <div className="space-y-2">
                  <h1
                    className="font-extrabold leading-tight"
                    style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
                  >
                    {hero.line1}
                  </h1>

                  {hero.highlight && (
                    <h1
                      className="font-extrabold leading-tight relative inline-block"
                      style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
                    >
                      {hero.highlight}
                      <span
                        className="absolute left-0 -bottom-1 w-full"
                        style={{ height: "3px", background: "#ef4444", borderRadius: "2px" }}
                      />
                    </h1>
                  )}

                  <h2
                    className="font-semibold leading-tight text-slate-300"
                    style={{
                      fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                      marginTop: hero.highlight ? "1rem" : "0",
                    }}
                  >
                    {hero.line2}
                  </h2>
                </div>
              ) : (
                <>
                  <h1
                    className="font-extrabold leading-tight"
                    style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
                  >
                    Resume Marketing
                  </h1>
                  <h2
                    className="font-semibold leading-tight text-slate-300"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
                  >
                    Get Hired Faster Abroad
                  </h2>
                </>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  className="px-5 py-2 lg:px-7 lg:py-3 font-semibold rounded-lg text-white shadow-lg transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                  style={{ background: "#1d4ed8", fontSize: "1rem" }}
                >
                  Free Expert Consultation
                </button>
                <button
                  className="px-5 py-2 lg:px-7 lg:py-3 font-semibold rounded-lg text-white shadow-lg transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                  style={{ background: "#1d4ed8", fontSize: "1rem" }}
                >
                  Check Eligibility
                </button>
              </div>
            </div>

            {/* RIGHT — COUNTRY IMAGE */}
            <div className="flex items-end justify-center lg:justify-end pt-6 lg:pt-0">
              {hero?.image ? (
                <img
                  key={hero.image}
                  src={hero.image}
                  alt={selectedVisa.name}
                  className="max-h-[400px] object-contain"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              ) : null}
            </div>

          </div>
        </div>
      </div>

      {/* ===== MAIN SECTION ===== */}
      <div className="relative w-full bg-slate-50 px-4 sm:px-6 lg:px-12 pt-3 pb-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">

          {/* LEFT — COUNTRY CONTENT (scrollable) */}
          <div className="w-full lg:w-2/3">
            {renderCountryContent()}
          </div>

          {/* RIGHT — STICKY SIDEBAR */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-24 space-y-6">

              {/* EXPLORE COUNTRIES SLIDER */}
              <div className="p-0 overflow-hidden">
                <div className="mb-5 flex items-center justify-between px-2">

                  {/* LEFT BUTTON */}
                  <button
                    onClick={prevSlide}
                    className="px-3 py-1 bg-orange-500 text-white rounded-md"
                  >
                    {"<"}
                  </button>

                  {/* TITLE */}
                  <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                    Explore Countries
                  </h2>

                  {/* RIGHT BUTTON */}
                  <button
                    onClick={nextSlide}
                    className="px-3 py-1 bg-orange-500 text-white rounded-md"
                  >
                    {">"}
                  </button>
                </div>

                <div className="overflow-hidden">
                  <motion.div
                    className="flex"
                    animate={{ x: `-${active * 100}%` }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                  >
                    {countryGroups.map((group, i) => (
                      <div key={i} className="flex flex-col gap-3 min-w-full">
                        <div className="grid grid-cols-3 gap-3">
                          {group.slice(0, 3).map((country, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleCountryClick(country)}
                              className="p-3 rounded-md border-2 border-orange-500 bg-white text-gray-700 text-sm font-medium transition-all duration-200 hover:bg-orange-50 hover:text-orange-600"
                            >
                              {country.replace(" Resume Marketing", "")}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {group.slice(3, 6).map((country, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleCountryClick(country)}
                              className="p-3 rounded-md border-2 border-orange-500 bg-white text-gray-700 text-sm font-medium transition-all duration-200 hover:bg-orange-50 hover:text-orange-600"
                            >
                              {country.replace(" Resume Marketing", "")}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>

                {/* Dot indicators */}
                <div className="flex justify-center gap-2 mt-4">
                  {countryGroups.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: active === i ? "24px" : "8px",
                        height: "8px",
                        background: active === i ? "#f97316" : "#d1d5db",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* FORM */}
              <div>
                <Form />
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ResumeMarketing;
