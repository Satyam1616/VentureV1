import React, { useState } from "react";

const ContentHub = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Guides",
    "Case Studies",
    "Market Insights",
    "Founder Stories",
    "Industry Reports",
  ];

  const contentItems = [
    {
      title: "The Complete Guide to Product-Market Fit",
      category: "Guides",
      description:
        "A comprehensive framework for achieving product-market fit, based on our experience with 100+ portfolio companies.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop",
      readTime: "15 min read",
      date: "March 15, 2024",
      featured: true,
      type: "Guide",
    },
    {
      title: "How MuleSoft Achieved $6.5B Exit",
      category: "Case Studies",
      description:
        "Deep dive into MuleSoft's journey from startup to Salesforce acquisition, including key strategic decisions.",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=300&fit=crop",
      readTime: "12 min read",
      date: "March 10, 2024",
      featured: true,
      type: "Case Study",
    },
    {
      title: "2024 B2B SaaS Market Report",
      category: "Market Insights",
      description:
        "Comprehensive analysis of B2B SaaS trends, valuations, and growth opportunities for 2024.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop",
      readTime: "20 min read",
      date: "March 5, 2024",
      featured: false,
      type: "Report",
    },
    {
      title: "From Idea to Series A: A Founder's Journey",
      category: "Founder Stories",
      description:
        "Sarah Johnson, CEO of TechFlow, shares her experience building a company from zero to $10M ARR.",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=600&h=300&fit=crop",
      readTime: "8 min read",
      date: "February 28, 2024",
      featured: false,
      type: "Interview",
    },
    {
      title: "Customer Discovery Playbook",
      category: "Guides",
      description:
        "Step-by-step guide to conducting effective customer discovery interviews and validating your assumptions.",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=300&fit=crop",
      readTime: "10 min read",
      date: "February 20, 2024",
      featured: false,
      type: "Playbook",
    },
    {
      title: "AI/ML Investment Landscape 2024",
      category: "Industry Reports",
      description:
        "Analysis of AI/ML investment trends, key players, and emerging opportunities in the artificial intelligence space.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop",
      readTime: "18 min read",
      date: "February 15, 2024",
      featured: false,
      type: "Report",
    },
    {
      title: "Building High-Performance Sales Teams",
      category: "Guides",
      description:
        "Best practices for hiring, training, and scaling sales teams in early-stage B2B companies.",
      image:
        "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=300&fit=crop",
      readTime: "14 min read",
      date: "February 10, 2024",
      featured: false,
      type: "Guide",
    },
    {
      title: "Vivun's Path to Market Leadership",
      category: "Case Studies",
      description:
        "How Vivun became the leading PreSales platform through strategic positioning and customer-centric development.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=300&fit=crop",
      readTime: "11 min read",
      date: "February 5, 2024",
      featured: false,
      type: "Case Study",
    },
    {
      title: "Fundraising in 2024: What's Changed",
      category: "Market Insights",
      description:
        "Updated strategies and expectations for raising capital in the current market environment.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop",
      readTime: "16 min read",
      date: "January 30, 2024",
      featured: false,
      type: "Analysis",
    },
  ];

  const filteredContent =
    selectedCategory === "All"
      ? contentItems
      : contentItems.filter((item) => item.category === selectedCategory);

  const featuredContent = contentItems.filter((item) => item.featured);
  const regularContent = filteredContent.filter((item) => !item.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=600&fit=crop"
            alt="Content Hub"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Content Hub
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Insights, guides, and resources to help founders build exceptional
            companies. Learn from our experience and the journeys of our
            portfolio companies.
          </p>
        </div>
      </section>

      {/* Featured Content */}
      {featuredContent.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Featured Content
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredContent.map((item, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                        {item.type}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2 text-sm text-gray-500">
                      <span>{item.date}</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {item.description}
                    </p>
                    <button className="text-purple-600 font-medium hover:text-purple-700 transition-colors flex items-center">
                      Read More
                      <svg
                        className="w-4 h-4 ml-2"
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
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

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

      {/* Content Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularContent.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {item.type}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2 text-sm text-gray-500">
                    <span>{item.date}</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {item.description}
                  </p>
                  <button className="text-purple-600 font-medium hover:text-purple-700 transition-colors flex items-center">
                    Read More
                    <svg
                      className="w-4 h-4 ml-2"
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
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Stay Updated
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Get the latest insights, guides, and resources delivered to your
                inbox every week.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="bg-white text-purple-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
                  Subscribe
                </button>
              </div>
              <p className="text-sm text-white/70 mt-4">
                No spam, unsubscribe at any time. We respect your privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Popular Topics
            </h2>
            <p className="text-lg text-gray-600">
              Explore our most popular content categories
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Product-Market Fit", count: "25 articles", icon: "🎯" },
              { name: "Fundraising", count: "18 articles", icon: "💰" },
              { name: "Customer Discovery", count: "22 articles", icon: "🔍" },
              { name: "Go-to-Market", count: "20 articles", icon: "🚀" },
            ].map((topic, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{topic.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {topic.name}
                </h3>
                <p className="text-sm text-gray-600">{topic.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContentHub;
