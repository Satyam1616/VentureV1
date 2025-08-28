import React, { useState, useEffect } from "react";

// Component for the Hero Section
const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-indigo-50 min-h-screen flex items-center pt-8">
    {/* Background Elements */}
    <div className="absolute inset-0 z-1">
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
    </div>

    <div className="relative z-10 container mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 xl:gap-12 items-center">
        {/* Left Column - Content */}
        <div className="text-center lg:text-left space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-indigo-200 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">
              Actively Investing
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="hero-title font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 leading-[0.9] tracking-tight">
              <span className="block">Ventures</span>
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                by Design
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
              Turning Product-Market Fit from{" "}
              <span className="font-semibold text-gray-900">Improbable</span> to{" "}
              <span className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Inevitable
              </span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <span className="flex items-center justify-center">
                Get Started
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </button>
            <button className="group border-2 border-gray-300 text-gray-700 font-semibold py-4 px-8 rounded-full hover:border-purple-600 hover:text-purple-600 transition-all duration-300">
              <span className="flex items-center justify-center">
                View Portfolio
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-gray-200">
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-gray-900">100+</div>
              <div className="text-sm text-gray-600">Portfolio Companies</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-gray-900">$12B+</div>
              <div className="text-sm text-gray-600">Combined Valuation</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl font-bold text-gray-900">25</div>
              <div className="text-sm text-gray-600">Successful Exits</div>
            </div>
          </div>
        </div>

        {/* Right Column - Mountain Visualization */}
        <div className="relative max-w-4xl lg:max-w-5xl xl:max-w-6xl lg:-mr-12 xl:-mr-20">
          <div className="relative">
            {/* Mountain SVG */}
            <svg
              viewBox="0 0 900 500"
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.1))" }}
            >
              {/* Background Mountains */}
              <polygon
                points="0,400 150,200 300,250 450,150 600,200 750,100 900,180 900,500 0,500"
                fill="url(#bgGradient)"
                opacity="0.3"
              />
              <polygon
                points="0,450 200,300 400,350 600,250 800,300 900,250 900,500 0,500"
                fill="url(#bgGradient2)"
                opacity="0.2"
              />

              {/* Main Mountains */}
              <polygon
                points="0,500 100,300 200,350 300,200 400,250 500,150 600,200 700,100 800,150 900,120 900,500"
                fill="url(#mountainGradient)"
              />

              {/* Gradient Definitions */}
              <defs>
                <linearGradient
                  id="mountainGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#C084FC" />
                </linearGradient>
                <linearGradient
                  id="bgGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
                <linearGradient
                  id="bgGradient2"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#EC4899" />
                  <stop offset="100%" stopColor="#F472B6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Floating Company Logos */}
            <div className="absolute inset-0">
              {/* MuleSoft */}
              <div
                className="absolute animate-float"
                style={{ left: "15%", top: "45%", animationDelay: "0s" }}
              >
                <div className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform">
                    M
                  </div>
                </div>
                <div className="text-xs text-gray-700 font-semibold mt-2 text-center whitespace-nowrap">
                  MuleSoft
                </div>
              </div>

              {/* VIZCOM */}
              <div
                className="absolute animate-float"
                style={{ left: "35%", top: "25%", animationDelay: "1s" }}
              >
                <div className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform">
                    V
                  </div>
                </div>
                <div className="text-xs text-gray-700 font-semibold mt-2 text-center whitespace-nowrap">
                  VIZCOM
                </div>
              </div>

              {/* Vivun */}
              <div
                className="absolute animate-float"
                style={{ left: "60%", top: "35%", animationDelay: "1.5s" }}
              >
                <div className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform">
                    V
                  </div>
                </div>
                <div className="text-xs text-gray-700 font-semibold mt-2 text-center whitespace-nowrap">
                  Vivun
                </div>
              </div>

              {/* Orum */}
              <div
                className="absolute animate-float"
                style={{ left: "45%", top: "55%", animationDelay: "2s" }}
              >
                <div className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform">
                    O
                  </div>
                </div>
                <div className="text-xs text-gray-700 font-semibold mt-2 text-center whitespace-nowrap">
                  Orum
                </div>
              </div>

              {/* Chalk */}
              <div
                className="absolute animate-float"
                style={{ left: "78%", top: "75%", animationDelay: "2.5s" }}
              >
                <div className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform">
                    C
                  </div>
                </div>
                <div className="text-xs text-gray-700 font-semibold mt-2 text-center whitespace-nowrap">
                  Chalk
                </div>
              </div>

              {/* Additional company in extended area */}
              <div
                className="absolute animate-float"
                style={{ left: "88%", top: "55%", animationDelay: "3s" }}
              >
                <div className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform">
                    T
                  </div>
                </div>
                <div className="text-xs text-gray-700 font-semibold mt-2 text-center whitespace-nowrap">
                  TechFlow
                </div>
              </div>

              {/* Service Tags with enhanced styling */}
              <div
                className="absolute animate-bounce-slow"
                style={{ left: "25%", top: "78%", animationDelay: "3s" }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-indigo-200 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="text-xs text-gray-700 font-semibold">
                    Talent
                  </div>
                </div>
              </div>

              <div
                className="absolute animate-bounce-slow"
                style={{ left: "42%", top: "72%", animationDelay: "3.5s" }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-purple-200 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="text-xs text-gray-700 font-semibold">
                    Customer Discovery
                  </div>
                </div>
              </div>

              <div
                className="absolute animate-bounce-slow"
                style={{ left: "68%", top: "68%", animationDelay: "4s" }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-pink-200 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="text-xs text-gray-700 font-semibold">
                    Insight
                  </div>
                </div>
              </div>

              <div
                className="absolute animate-bounce-slow"
                style={{ left: "85%", top: "78%", animationDelay: "4.5s" }}
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 border border-cyan-200 shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="text-xs text-gray-700 font-semibold">
                    Growth
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Scroll Indicator */}
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
        <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
      </div>
    </div>
  </section>
);

// Component for the Scrolling Logo Banner
const LogoBanner = () => {
  const logos = [
    { type: "text", text: "MuleSoft", style: "font-bold text-gray-700" },
    { type: "text", text: "VIZCOM", style: "font-bold text-gray-700" },
    { type: "text", text: "Vivun", style: "font-bold text-gray-700" },
    { type: "text", text: "Orum", style: "font-bold text-gray-700" },
    { type: "text", text: "Chalk", style: "font-bold text-gray-700" },
    { type: "text", text: "TechFlow", style: "font-bold text-gray-700" },
    { type: "text", text: "DataMind", style: "font-bold text-gray-700" },
    { type: "text", text: "CloudSecure", style: "font-bold text-gray-700" },
  ];

  return (
    <section className="bg-white py-12 overflow-hidden">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm text-gray-500 mb-8 uppercase tracking-widest">
          Trusted by exceptional founders
        </p>
        <div className="relative">
          <div className="logo-marquee-container">
            {/* First set of logos */}
            <div className="flex items-center space-x-16 mr-16">
              {logos.map((logo, index) => (
                <div key={index} className="flex-shrink-0">
                  <span className={`text-2xl ${logo.style}`}>{logo.text}</span>
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex items-center space-x-16 mr-16">
              {logos.map((logo, index) => (
                <div key={`duplicate-${index}`} className="flex-shrink-0">
                  <span className={`text-2xl ${logo.style}`}>{logo.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Component for "We Invest In" Section
const InvestIn = () => (
  <section className="bg-gray-50 py-16 md:py-20">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
        We invest in Pre-Seed and Seed stage Founders.
      </h2>
    </div>
  </section>
);

// Component for Statistics Section
const Stats = () => (
  <section className="relative py-16 md:py-20 overflow-hidden">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop"
        alt="Statistics background"
        className="w-full h-full object-cover opacity-5"
      />
      <div className="absolute inset-0 bg-gray-50/95"></div>
    </div>
    <div className="relative z-10 container mx-auto px-6">
      <div className="text-center mb-12">
        <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
          VENTURES SUCCESS METRICS
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {/* Stat 1 */}
        <div className="bg-gray-900 text-white p-4 md:p-6 rounded-lg text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1">
            1,379
          </p>
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            CUSTOMERS INTRO'D
          </p>
        </div>

        {/* Stat 2 */}
        <div className="bg-gray-900 text-white p-4 md:p-6 rounded-lg text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1">589</p>
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            EARLY HIRES MADE
          </p>
        </div>

        {/* Stat 3 */}
        <div className="bg-gray-100 text-gray-900 p-4 md:p-6 rounded-lg text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1">76%</p>
          <p className="text-xs text-gray-600 uppercase tracking-wide">
            RAISE THE NEXT FINANCING
          </p>
        </div>

        {/* Stat 4 */}
        <div className="bg-gray-100 text-gray-900 p-4 md:p-6 rounded-lg text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1">25</p>
          <p className="text-xs text-gray-600 uppercase tracking-wide">
            SUCCESSFUL EXITS
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Component for the Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "Ventures didn't just invest in our company, they became true partners. Their network opened doors we never could have accessed on our own.",
      author: "Sarah Chen",
      role: "CEO, TechFlow",
      company: "Series A: $15M",
      gradient: "gradient-card-1",
    },
    {
      quote:
        "The customer introductions alone were worth more than the check. Ventures understands how to accelerate product-market fit.",
      author: "Marcus Rodriguez",
      role: "Founder, DataMind",
      company: "Seed: $3M",
      gradient: "gradient-card-2",
    },
    {
      quote:
        "Having Ventures on our cap table gave us instant credibility with enterprise customers. Their reputation opens doors.",
      author: "Jennifer Kim",
      role: "Co-founder, CloudSecure",
      company: "Series B: $25M",
      gradient: "gradient-card-3",
    },
    {
      quote:
        "They helped us avoid the common pitfalls that kill early-stage companies. Their operational expertise is unmatched.",
      author: "David Park",
      role: "CEO, InnovateLab",
      company: "Seed: $2.5M",
      gradient: "gradient-card-4",
    },
    {
      quote:
        "Ventures connected us with our first enterprise customer, which became our biggest reference for future sales.",
      author: "Lisa Wang",
      role: "Founder, ScaleUp",
      company: "Series A: $12M",
      gradient: "gradient-card-5",
    },
    {
      quote:
        "The talent network they provided was incredible. We hired three key executives through their connections.",
      author: "Michael Brown",
      role: "CEO, GrowthCo",
      company: "Series A: $18M",
      gradient: "gradient-card-6",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            FOUNDER TESTIMONIALS
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
            What Our Founders Say
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what the founders we've
            partnered with have to say about working with Ventures.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`${testimonial.gradient} p-6 md:p-8 rounded-2xl soft-shadow float-animation`}
            >
              <div className="mb-4 md:mb-6">
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-gray-400 mb-3 md:mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 md:mb-6">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="border-t border-gray-200 pt-4 md:pt-6">
                <div className="text-sm md:text-base font-semibold text-gray-900">
                  {testimonial.author}
                </div>
                <div className="text-xs md:text-sm text-gray-600">
                  {testimonial.role}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {testimonial.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Component for Investment Focus Section
const InvestmentFocus = () => {
  const focusAreas = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      title: "B2B SaaS",
      description:
        "Enterprise software solutions that solve critical business problems and drive operational efficiency.",
      examples: [
        "CRM & Sales Tools",
        "HR & Productivity",
        "DevOps & Infrastructure",
      ],
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
          />
        </svg>
      ),
      title: "Fintech",
      description:
        "Financial technology companies revolutionizing payments, lending, and financial services.",
      examples: [
        "Digital Banking",
        "Payment Processing",
        "Investment Platforms",
      ],
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 7.172V5L8 4z"
          />
        </svg>
      ),
      title: "Developer Tools",
      description:
        "Infrastructure and tools that empower developers to build, deploy, and scale applications.",
      examples: [
        "API Management",
        "Cloud Infrastructure",
        "Development Platforms",
      ],
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: "AI & Machine Learning",
      description:
        "Artificial intelligence solutions that automate processes and unlock new business capabilities.",
      examples: [
        "Computer Vision",
        "Natural Language Processing",
        "Predictive Analytics",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            INVESTMENT FOCUS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Where We Invest
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We focus on early-stage companies in high-growth sectors where
            technology creates sustainable competitive advantages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {focusAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                {area.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {area.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {area.description}
              </p>
              <div className="space-y-2">
                {area.examples.map((example, exampleIndex) => (
                  <div
                    key={exampleIndex}
                    className="flex items-center text-sm text-gray-500"
                  >
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3"></div>
                    {example}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Component for Portfolio Highlights Section
const PortfolioHighlights = () => {
  const portfolioCompanies = [
    {
      name: "MuleSoft",
      logo: "M",
      description: "API-led connectivity platform",
      outcome: "Acquired by Salesforce for $6.5B",
      category: "Enterprise Software",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      name: "VIZCOM",
      logo: "V",
      description: "AI-powered design visualization",
      outcome: "Series A: $24M",
      category: "AI/ML",
      gradient: "from-purple-500 to-pink-600",
    },
    {
      name: "Vivun",
      logo: "V",
      description: "Sales engineering platform",
      outcome: "Series B: $35M",
      category: "B2B SaaS",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      name: "Orum",
      logo: "O",
      description: "AI-powered sales dialer",
      outcome: "Series A: $21M",
      category: "Sales Tech",
      gradient: "from-orange-500 to-red-600",
    },
    {
      name: "Chalk",
      logo: "C",
      description: "Machine learning infrastructure",
      outcome: "Seed: $10M",
      category: "Developer Tools",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      name: "TechFlow",
      logo: "T",
      description: "Workflow automation platform",
      outcome: "Series A: $18M",
      category: "Productivity",
      gradient: "from-teal-500 to-cyan-600",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            PORTFOLIO HIGHLIGHTS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Companies We've Backed
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From early-stage startups to successful exits, we're proud to
            partner with exceptional founders building the future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {portfolioCompanies.map((company, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center mb-6">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${company.gradient} rounded-xl flex items-center justify-center text-white font-bold mr-4 group-hover:scale-110 transition-transform`}
                >
                  {company.logo}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {company.name}
                  </h3>
                  <span className="text-sm text-purple-600 font-medium">
                    {company.category}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{company.description}</p>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <p className="text-sm font-semibold text-gray-900">
                  {company.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

// Component for Team Preview Section
const TeamPreview = () => {
  const teamMembers = [
    {
      name: "John Smith",
      role: "Managing Partner",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      background: "Former VP at Sequoia Capital",
    },
    {
      name: "Sarah Johnson",
      role: "Investment Partner",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      background: "Ex-founder, 2 successful exits",
    },
    {
      name: "Mike Chen",
      role: "Principal",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      background: "Former Product Lead at Stripe",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            OUR TEAM
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Meet the Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our team combines deep operational experience with investment
            expertise to help founders navigate every stage of growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 group-hover:opacity-0 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {member.name}
              </h3>
              <p className="text-purple-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.background}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="border-2 border-purple-600 text-purple-600 font-semibold py-4 px-8 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300">
            Meet the Full Team
          </button>
        </div>
      </div>
    </section>
  );
};

// Component for Investment Process Section
const InvestmentProcess = () => {
  const processSteps = [
    {
      step: "01",
      title: "Initial Review",
      description:
        "Submit your pitch deck and we'll review it within 48 hours.",
      timeline: "2 days",
    },
    {
      step: "02",
      title: "Partner Meeting",
      description: "Present to our investment team and discuss your vision.",
      timeline: "1 week",
    },
    {
      step: "03",
      title: "Due Diligence",
      description: "Deep dive into your business, market, and team.",
      timeline: "2-3 weeks",
    },
    {
      step: "04",
      title: "Investment Decision",
      description: "Final decision and term sheet if we move forward.",
      timeline: "1 week",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            INVESTMENT PROCESS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            How We Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our streamlined process is designed to give you a quick decision
            while ensuring thorough evaluation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 transform -translate-x-1/2"></div>
                )}
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-6 relative z-10">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4">{step.description}</p>
                <div className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  {step.timeline}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gray-50 p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              We're always looking for exceptional founders building the next
              generation of transformative companies.
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Submit Your Pitch Deck
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Component for News & Insights Section
const NewsInsights = () => {
  const articles = [
    {
      category: "Market Insights",
      title: "The Future of B2B SaaS: 5 Trends Shaping 2024",
      excerpt:
        "Exploring the key trends that will define the B2B SaaS landscape in the coming year.",
      date: "Dec 15, 2024",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=250&fit=crop",
    },
    {
      category: "Founder Stories",
      title: "From Idea to Exit: The MuleSoft Journey",
      excerpt:
        "How Ross Mason built MuleSoft from a simple API idea to a $6.5B acquisition.",
      date: "Dec 10, 2024",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=250&fit=crop",
    },
    {
      category: "Investment Thesis",
      title: "Why We're Bullish on Developer Tools",
      excerpt:
        "The infrastructure layer is evolving rapidly, creating massive opportunities.",
      date: "Dec 5, 2024",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            NEWS & INSIGHTS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Latest from Ventures
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with our latest insights, portfolio news, and market
            perspectives.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-purple-600">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="border-2 border-purple-600 text-purple-600 font-semibold py-4 px-8 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

// Component for the CTA Section
const CTA = () => (
  <section className="relative py-16 md:py-24 cta-gradient cta-arc overflow-hidden">
    <div className="relative z-10 container mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
        Ready to Turn the Improbable into Inevitable?
      </h2>
      <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
        Join the founders who've partnered with us to build category-defining
        companies.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-white text-purple-600 font-semibold py-4 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
          Submit Your Deck
        </button>
        <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300">
          Schedule a Meeting
        </button>
      </div>
    </div>
  </section>
);

// Component for Contact Form Section
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    inquiryType: "investment",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // You can add your form submission logic here
    alert("Thank you for your message! We'll get back to you soon.");
    // Reset form
    setFormData({
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
      inquiryType: "investment",
    });
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
            GET IN TOUCH
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a groundbreaking idea? Looking for investment? We'd love to
            hear from you. Send us a message and let's start the conversation.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Form */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                Send us a message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="investment">Investment Opportunity</option>
                    <option value="partnership">Partnership</option>
                    <option value="general">General Inquiry</option>
                    <option value="press">Press & Media</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="Brief subject line"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="Tell us about your company, your vision, and how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
                  Get in Touch
                </h3>
                <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
                  We're always looking for exceptional founders building the
                  next generation of transformative companies. Whether you're
                  seeking investment or have questions about our process, we'd
                  love to connect.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4 md:space-y-6">
                <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mr-3 md:mr-4 flex-shrink-0">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base md:text-lg font-semibold text-gray-900">
                        Email Us
                      </h4>
                      <p className="text-sm md:text-base text-gray-600 break-all">
                        hello@ventures.com
                      </p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-500">
                    We'll respond within 24 hours
                  </p>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mr-3 md:mr-4 flex-shrink-0">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base md:text-lg font-semibold text-gray-900">
                        Visit Us
                      </h4>
                      <p className="text-sm md:text-base text-gray-600">
                        San Francisco, CA
                      </p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-500">
                    Schedule a meeting at our office
                  </p>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mr-3 md:mr-4 flex-shrink-0">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base md:text-lg font-semibold text-gray-900">
                        Response Time
                      </h4>
                      <p className="text-sm md:text-base text-gray-600">
                        48 hours or less
                      </p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-500">
                    Quick turnaround on all inquiries
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 md:p-6 rounded-2xl">
                <h4 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                  Quick Actions
                </h4>
                <div className="space-y-2 md:space-y-3">
                  <button className="w-full bg-purple-600 text-white py-2.5 md:py-3 px-4 md:px-6 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center text-sm md:text-base">
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Submit Pitch Deck
                  </button>
                  <button className="w-full bg-white text-purple-600 border-2 border-purple-600 py-2.5 md:py-3 px-4 md:px-6 rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center justify-center text-sm md:text-base">
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                    Schedule Meeting
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div>
      <Hero />
      <LogoBanner />
      <InvestIn />
      <Stats />
      <InvestmentFocus />
      <PortfolioHighlights />
      <Testimonials />
      <TeamPreview />
      <InvestmentProcess />
      <NewsInsights />
      <ContactForm />
      <CTA />
    </div>
  );
};

export default Home;
