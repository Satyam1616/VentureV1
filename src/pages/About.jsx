import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop"
            alt="About Us"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About Ventures
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            We're more than investors. We're partners, advisors, and champions
            of the next generation of transformative companies.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To turn Product-Market Fit from improbable to inevitable by
                providing early-stage founders with the capital, expertise, and
                network they need to build category-defining companies.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop"
                  alt="Our Mission"
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Why We Exist
                </h3>
                <p className="text-gray-600 mb-6">
                  We believe that the most impactful companies are built by
                  founders who have a deep understanding of their customers'
                  problems and the determination to solve them. Our role is to
                  accelerate that journey.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-600">
                      Partner with exceptional founders from day one
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-600">
                      Provide hands-on support beyond capital
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-600">
                      Build lasting relationships that span multiple ventures
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, from how we evaluate
              opportunities to how we support our portfolio companies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-white"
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
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Speed</h3>
              <p className="text-gray-600">
                We move fast because we know timing is everything in startups.
                Quick decisions, rapid deployment, immediate action.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Integrity
              </h3>
              <p className="text-gray-600">
                Transparent communication, honest feedback, and ethical
                practices in all our partnerships and investments.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Partnership
              </h3>
              <p className="text-gray-600">
                We're not just investors, we're true partners committed to your
                success for the long term.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600">
                Founded by entrepreneurs who've been in your shoes, we
                understand the challenges of building a company from the ground
                up.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-purple-600 rounded-full mr-6"></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    2018 - Foundation
                  </h3>
                  <p className="text-gray-600">
                    Ventures was founded with a simple mission: to help
                    exceptional founders build category-defining companies.
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-4 h-4 bg-purple-600 rounded-full mr-6"></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    2019 - First Fund
                  </h3>
                  <p className="text-gray-600">
                    Closed our first $50M fund and made our initial investments
                    in groundbreaking B2B SaaS companies.
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-4 h-4 bg-purple-600 rounded-full mr-6"></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    2021 - Major Exits
                  </h3>
                  <p className="text-gray-600">
                    Celebrated multiple successful exits including MuleSoft's
                    acquisition by Salesforce for $6.5B.
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-4 h-4 bg-purple-600 rounded-full mr-6"></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    2024 - Continued Growth
                  </h3>
                  <p className="text-gray-600">
                    Today, we continue to partner with exceptional founders,
                    having invested in over 100 companies across various
                    sectors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
