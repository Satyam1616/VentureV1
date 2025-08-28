import React from "react";

const Careers = () => {
  const openPositions = [
    {
      title: "Investment Associate",
      department: "Investment Team",
      location: "San Francisco, CA",
      type: "Full-time",
      description:
        "Join our investment team to source, evaluate, and support early-stage companies across various sectors.",
      requirements: [
        "2-4 years of experience in venture capital, investment banking, or consulting",
        "Strong analytical and financial modeling skills",
        "Excellent communication and presentation abilities",
        "Passion for working with entrepreneurs and startups",
      ],
    },
    {
      title: "Principal",
      department: "Investment Team",
      location: "San Francisco, CA",
      type: "Full-time",
      description:
        "Lead investment opportunities and work closely with portfolio companies to drive growth and success.",
      requirements: [
        "5-8 years of experience in venture capital or related field",
        "Track record of successful investments and exits",
        "Strong network in the startup ecosystem",
        "Experience in board governance and strategic planning",
      ],
    },
    {
      title: "Operating Partner - Sales & Marketing",
      department: "Portfolio Support",
      location: "Remote",
      type: "Full-time",
      description:
        "Support our portfolio companies with sales and marketing strategy, execution, and team building.",
      requirements: [
        "10+ years of sales/marketing leadership experience",
        "Experience scaling B2B SaaS companies",
        "Track record of building high-performing teams",
        "Strong network of sales and marketing professionals",
      ],
    },
    {
      title: "Venture Partner - Healthcare",
      department: "Investment Team",
      location: "Boston, MA",
      type: "Part-time",
      description:
        "Lead healthcare technology investments and provide industry expertise to our portfolio companies.",
      requirements: [
        "15+ years of healthcare industry experience",
        "Previous startup or venture capital experience",
        "Deep network in healthcare technology",
        "MD or relevant advanced degree preferred",
      ],
    },
  ];

  const benefits = [
    {
      icon: "💰",
      title: "Competitive Compensation",
      description:
        "Market-leading salary plus equity participation in fund performance",
    },
    {
      icon: "🚀",
      title: "Career Growth",
      description:
        "Rapid advancement opportunities and mentorship from industry leaders",
    },
    {
      icon: "🌍",
      title: "Global Network",
      description:
        "Access to our extensive network of entrepreneurs, investors, and advisors",
    },
    {
      icon: "📚",
      title: "Learning & Development",
      description:
        "Continuous learning opportunities and conference attendance",
    },
    {
      icon: "🏥",
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs",
    },
    {
      icon: "🏖️",
      title: "Work-Life Balance",
      description: "Flexible work arrangements and generous vacation policy",
    },
  ];

  const values = [
    {
      title: "Entrepreneurial Spirit",
      description:
        "We think and act like entrepreneurs, taking calculated risks and moving fast.",
    },
    {
      title: "Collaborative Excellence",
      description:
        "We work together to achieve exceptional results for our portfolio companies.",
    },
    {
      title: "Continuous Learning",
      description:
        "We're always learning from our experiences and sharing knowledge with others.",
    },
    {
      title: "Integrity First",
      description:
        "We operate with the highest ethical standards in all our interactions.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop"
            alt="Careers"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Join Our Team
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Help us shape the future of venture capital by partnering with
            exceptional founders to build category-defining companies.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Work With Us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join a team of passionate investors and operators who are
              committed to helping entrepreneurs succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide how we work together and with our portfolio
              companies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Open Positions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore current opportunities to join our growing team.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {openPositions.map((position, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                          />
                        </svg>
                        {position.department}
                      </span>
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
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
                        {position.location}
                      </span>
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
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
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <button className="mt-4 md:mt-0 bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-colors">
                    Apply Now
                  </button>
                </div>

                <p className="text-gray-600 mb-6">{position.description}</p>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Requirements:
                  </h4>
                  <ul className="space-y-2">
                    {position.requirements.map((req, reqIndex) => (
                      <li
                        key={reqIndex}
                        className="flex items-start text-gray-600"
                      >
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Application Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our hiring process is designed to be thorough yet efficient,
              ensuring a great fit for both sides.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  title: "Application",
                  description:
                    "Submit your resume and cover letter through our online portal.",
                },
                {
                  step: "2",
                  title: "Phone Screen",
                  description:
                    "Initial conversation with our talent team to discuss your background and interests.",
                },
                {
                  step: "3",
                  title: "Panel Interview",
                  description:
                    "Meet with team members to discuss your experience and approach to venture capital.",
                },
                {
                  step: "4",
                  title: "Final Round",
                  description:
                    "Present a case study and meet with senior partners for final evaluation.",
                },
              ].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Don't See the Right Role?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always interested in meeting exceptional talent. Send us your
            resume and tell us how you'd like to contribute to our mission.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Send Us Your Resume
          </button>
        </div>
      </section>
    </div>
  );
};

export default Careers;
