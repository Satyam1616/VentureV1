import React, { useState } from "react";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Startup Insights",
    "Investment Trends",
    "Founder Stories",
    "Industry Analysis",
    "Product Strategy",
  ];

  const blogPosts = [
    {
      title: "The Evolution of B2B SaaS: What's Next in 2024",
      category: "Industry Analysis",
      author: "Sarah Johnson",
      authorImage:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      date: "March 20, 2024",
      readTime: "8 min read",
      excerpt:
        "As we move through 2024, the B2B SaaS landscape continues to evolve rapidly. From AI integration to new pricing models, here's what founders need to know.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop",
      featured: true,
      tags: ["SaaS", "AI", "Trends"],
    },
    {
      title: "From Zero to Product-Market Fit: A Founder's Playbook",
      category: "Startup Insights",
      author: "John Smith",
      authorImage:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      date: "March 18, 2024",
      readTime: "12 min read",
      excerpt:
        "Achieving product-market fit is the holy grail for early-stage startups. Here's a comprehensive guide based on our experience with 100+ portfolio companies.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop",
      featured: true,
      tags: ["Product-Market Fit", "Strategy", "Growth"],
    },
    {
      title: "Why We Invested in VIZCOM: The Future of AI-Powered Design",
      category: "Investment Trends",
      author: "Mike Chen",
      authorImage:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      date: "March 15, 2024",
      readTime: "6 min read",
      excerpt:
        "VIZCOM is revolutionizing the design industry with AI. Here's why we led their Series A and what it means for the future of creative tools.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop",
      featured: false,
      tags: ["AI", "Design", "Investment"],
    },
    {
      title: "Building Remote-First Sales Teams That Scale",
      category: "Startup Insights",
      author: "Emily Rodriguez",
      authorImage:
        "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=100&h=100&fit=crop&crop=face",
      date: "March 12, 2024",
      readTime: "10 min read",
      excerpt:
        "The shift to remote work has fundamentally changed how sales teams operate. Here's how to build and scale a remote-first sales organization.",
      image:
        "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=300&fit=crop",
      featured: false,
      tags: ["Sales", "Remote Work", "Scaling"],
    },
    {
      title: "The Founder's Guide to Customer Discovery",
      category: "Founder Stories",
      author: "David Park",
      authorImage:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
      date: "March 10, 2024",
      readTime: "9 min read",
      excerpt:
        "Customer discovery is the foundation of any successful startup. Learn from real founder experiences and avoid common pitfalls.",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=300&fit=crop",
      featured: false,
      tags: ["Customer Discovery", "Validation", "Research"],
    },
    {
      title: "Fundraising in a Challenging Market: What's Changed",
      category: "Investment Trends",
      author: "Lisa Wang",
      authorImage:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
      date: "March 8, 2024",
      readTime: "11 min read",
      excerpt:
        "The fundraising landscape has shifted dramatically. Here's what founders need to know to successfully raise capital in today's environment.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop",
      featured: false,
      tags: ["Fundraising", "Market Trends", "Capital"],
    },
    {
      title: "Product Strategy for Early-Stage Startups",
      category: "Product Strategy",
      author: "Sarah Johnson",
      authorImage:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      date: "March 5, 2024",
      readTime: "7 min read",
      excerpt:
        "Building the right product at the right time is crucial for startup success. Here's how to develop a winning product strategy from day one.",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=300&fit=crop",
      featured: false,
      tags: ["Product Strategy", "Development", "Planning"],
    },
    {
      title: "The Rise of Vertical SaaS: Opportunities and Challenges",
      category: "Industry Analysis",
      author: "John Smith",
      authorImage:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      date: "March 3, 2024",
      readTime: "13 min read",
      excerpt:
        "Vertical SaaS is becoming increasingly attractive to both founders and investors. Here's why and how to build a successful vertical SaaS company.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=300&fit=crop",
      featured: false,
      tags: ["Vertical SaaS", "Market Analysis", "Strategy"],
    },
  ];

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=600&fit=crop"
            alt="Blog"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ventures Blog
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Insights, analysis, and stories from the world of venture capital
            and startups. Learn from our experience and the journeys of
            exceptional founders.
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Featured Posts
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <article
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 2).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={post.authorImage}
                        alt={post.author}
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {post.author}
                        </p>
                        <div className="flex items-center text-xs text-gray-500">
                          <span>{post.date}</span>
                          <span className="mx-2">•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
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
                </article>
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

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <article
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={post.authorImage}
                      alt={post.author}
                      className="w-8 h-8 rounded-full mr-3"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {post.author}
                      </p>
                      <div className="flex items-center text-xs text-gray-500">
                        <span>{post.date}</span>
                        <span className="mx-2">•</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="text-purple-600 font-medium hover:text-purple-700 transition-colors">
                      Read →
                    </button>
                  </div>
                </div>
              </article>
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
                Never Miss a Post
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Subscribe to our newsletter and get the latest insights
                delivered to your inbox every week.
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
                Join 5,000+ founders and investors. No spam, unsubscribe
                anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Popular Topics
            </h2>
            <p className="text-lg text-gray-600">
              Explore our most discussed topics
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Product-Market Fit",
              "Fundraising",
              "B2B SaaS",
              "AI/ML",
              "Customer Discovery",
              "Go-to-Market",
              "Scaling",
              "Investment Trends",
              "Founder Stories",
              "Market Analysis",
            ].map((tag, index) => (
              <button
                key={index}
                className="bg-white text-gray-700 px-4 py-2 rounded-full hover:bg-purple-100 hover:text-purple-700 transition-colors text-sm"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
