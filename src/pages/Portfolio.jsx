import React, { useState } from "react";

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "B2B SaaS",
    "AI/ML",
    "Fintech",
    "Healthcare",
    "Developer Tools",
  ];

  const portfolioCompanies = [
    {
      name: "MuleSoft",
      category: "B2B SaaS",
      description:
        "Integration platform that connects applications, data, and devices across on-premises and cloud computing environments.",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
      status: "Exited",
      exitValue: "$6.5B",
      exitDetails: "Acquired by Salesforce",
      founded: "2006",
      stage: "Series A",
      website: "#",
    },
    {
      name: "VIZCOM",
      category: "AI/ML",
      description:
        "AI-powered design tool that transforms sketches into professional product renderings in seconds.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "Series A",
      exitDetails: "Growing 300% YoY",
      founded: "2021",
      stage: "Seed",
      website: "#",
    },
    {
      name: "Vivun",
      category: "B2B SaaS",
      description:
        "PreSales platform that helps technical sales teams win more deals and accelerate revenue growth.",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "$35M",
      exitDetails: "Series B",
      founded: "2018",
      stage: "Pre-Seed",
      website: "#",
    },
    {
      name: "Orum",
      category: "B2B SaaS",
      description:
        "AI-powered sales communication platform that helps sales teams have more conversations and close more deals.",
      image:
        "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "$25M",
      exitDetails: "Series A",
      founded: "2019",
      stage: "Seed",
      website: "#",
    },
    {
      name: "HealthTech Pro",
      category: "Healthcare",
      description:
        "Digital health platform connecting patients with healthcare providers through telemedicine and AI diagnostics.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "$15M",
      exitDetails: "Series A",
      founded: "2020",
      stage: "Seed",
      website: "#",
    },
    {
      name: "DevTools Inc",
      category: "Developer Tools",
      description:
        "Cloud-native development platform that streamlines the software development lifecycle for modern teams.",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "$20M",
      exitDetails: "Series A",
      founded: "2019",
      stage: "Pre-Seed",
      website: "#",
    },
    {
      name: "FinanceFlow",
      category: "Fintech",
      description:
        "B2B payment infrastructure that enables businesses to accept, process, and manage payments globally.",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "$40M",
      exitDetails: "Series B",
      founded: "2018",
      stage: "Seed",
      website: "#",
    },
    {
      name: "DataMind",
      category: "AI/ML",
      description:
        "Machine learning platform that helps enterprises build, deploy, and manage AI models at scale.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      status: "Active",
      exitValue: "$30M",
      exitDetails: "Series A",
      founded: "2020",
      stage: "Seed",
      website: "#",
    },
    {
      name: "CloudSecure",
      category: "B2B SaaS",
      description:
        "Cybersecurity platform providing comprehensive protection for cloud-native applications and infrastructure.",
      image:
        "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=600&h=400&fit=crop",
      status: "Exited",
      exitValue: "$2.1B",
      exitDetails: "Acquired by Microsoft",
      founded: "2017",
      stage: "Series A",
      website: "#",
    },
  ];

  const filteredCompanies =
    selectedCategory === "All"
      ? portfolioCompanies
      : portfolioCompanies.filter(
          (company) => company.category === selectedCategory
        );

  const stats = [
    { label: "Portfolio Companies", value: "100+" },
    { label: "Total Exits", value: "25" },
    { label: "Combined Valuation", value: "$12B+" },
    { label: "Success Rate", value: "76%" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&h=600&fit=crop"
            alt="Portfolio"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Discover the exceptional companies we've partnered with and the
            transformative impact they're making across industries.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-purple-600 text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCompanies.map((company, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        company.status === "Exited"
                          ? "bg-green-500 text-white"
                          : "bg-blue-500 text-white"
                      }`}
                    >
                      {company.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                        <span className="text-white text-sm font-medium">
                          {company.category}
                        </span>
                      </div>
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <span className="font-bold text-purple-600">
                          {company.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                      {company.name}
                    </h3>
                    <span className="text-xs text-gray-500">
                      Founded {company.founded}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {company.description}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm">
                      <span className="text-gray-500">Stage: </span>
                      <span className="font-semibold text-gray-900">
                        {company.stage}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold text-purple-600">
                        {company.exitValue}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      {company.exitDetails}
                    </div>
                    <a
                      href={company.website}
                      className="text-purple-600 hover:text-purple-700 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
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
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Success Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Read about the journey of our portfolio companies and how we've
              helped them achieve remarkable growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-blue-600">M</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">MuleSoft Success Story</h3>
                  <p className="text-blue-100">
                    $6.5B Acquisition by Salesforce
                  </p>
                </div>
              </div>
              <p className="text-blue-100 mb-6">
                "Ventures was instrumental in our early growth. Their network of
                enterprise customers and deep understanding of B2B SaaS helped
                us achieve product-market fit faster than we ever imagined."
              </p>
              <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full hover:bg-white/30 transition-colors">
                Read Full Story
              </button>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-green-600">V</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Vivun Growth Journey</h3>
                  <p className="text-green-100">$35M Series B Round</p>
                </div>
              </div>
              <p className="text-green-100 mb-6">
                "The Ventures team didn't just provide capital - they became
                true partners. Their hands-on approach to customer discovery and
                go-to-market strategy was game-changing for us."
              </p>
              <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full hover:bg-white/30 transition-colors">
                Read Full Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Join Our Portfolio?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            If you're building something exceptional and looking for more than
            just capital, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Submit Your Pitch
            </button>
            <button className="border-2 border-purple-600 text-purple-600 font-semibold py-4 px-8 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300">
              Schedule a Meeting
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
