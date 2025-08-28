import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

// Global Styles Component
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap');
    
    body {
        font-family: 'Inter', sans-serif;
        color: #202020;
        background-color: #FFFFFF;
        overflow-x: hidden;
    }
        
    .logo-marquee-container {
        display: flex;
        animation: scroll 40s linear infinite;
    }
    
    @keyframes scroll {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(-50%);
        }
    }

    /* Extra surfaces and subtle shadows to better match the reference UI */
    .soft-shadow { box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 10px 20px rgba(0,0,0,0.06); }
    .card-surface { border: 1px solid rgba(0,0,0,0.06); backdrop-filter: saturate(180%) blur(6px); background: rgba(255,255,255,0.9); }

    /* Pastel gradient backgrounds used in testimonial tiles */
    .gradient-card-1 { background: linear-gradient(180deg, #F3F0FF 0%, #F9F1FF 100%); }
    .gradient-card-2 { background: linear-gradient(180deg, #EEF7FF 0%, #F2F5FF 100%); }
    .gradient-card-3 { background: linear-gradient(180deg, #FFF4F1 0%, #FFEFF7 100%); }
    .gradient-card-4 { background: linear-gradient(180deg, #EFFFF7 0%, #F3FBFF 100%); }
    .gradient-card-5 { background: linear-gradient(180deg, #FFF9E9 0%, #FFEFF2 100%); }
    .gradient-card-6 { background: linear-gradient(180deg, #EDEBFF 0%, #F2F7FF 100%); }

    /* CTA big gradient with an arc overlay */
    .cta-gradient {
      background:
        radial-gradient(1200px 400px at 50% 0%, rgba(255,255,255,0.35), rgba(255,255,255,0) 60%),
        linear-gradient(135deg, #8B5CF6 0%, #EC4899 40%, #60A5FA 100%);
      position: relative;
      overflow: hidden;
    }
    .cta-gradient.cta-arc::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -10%;
      width: 120%;
      height: 100%;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      transform: rotate(-5deg);
    }

    /* Floating animations */
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    .animate-float { animation: float 6s ease-in-out infinite; }

    @keyframes bounce-slow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
    }
    .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }

    .float-animation { animation: float 6s ease-in-out infinite; }
    .float-animation:nth-child(2) { animation-delay: 2s; }
    .float-animation:nth-child(3) { animation-delay: 4s; }

    /* Pulse ring effect */
    .pulse-ring {
      position: relative;
    }
    .pulse-ring::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 100%;
      height: 100%;
      border: 2px solid rgba(139, 92, 246, 0.3);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      animation: pulse-ring 2s infinite;
    }

    @keyframes pulse-ring {
      0% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
      100% {
        transform: translate(-50%, -50%) scale(1.5);
        opacity: 0;
      }
    }

    /* Gradient text */
    .gradient-text {
      background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 40%, #60A5FA 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Hero title specific styling */
    .hero-title {
      line-height: 0.9;
      letter-spacing: -0.02em;
    }

    /* Animation delays */
    .animation-delay-2000 { animation-delay: 2s; }
    .animation-delay-4000 { animation-delay: 4s; }

    /* Mobile optimizations */
    @media (max-width: 768px) {
      .container {
        padding-left: 1rem;
        padding-right: 1rem;
      }
      
      .hero-title {
        line-height: 1.1;
      }
      
      /* Reduce animation intensity on mobile */
      .float-animation {
        animation: float 8s ease-in-out infinite;
      }
      
      /* Better mobile spacing */
      .mobile-spacing {
        padding-top: 3rem;
        padding-bottom: 3rem;
      }
    }
  `}</style>
);

// Header Component
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header
      className={`bg-gray-50 sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
        <Link to="/" className="font-black text-lg md:text-xl tracking-widest">
          VENTURES
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/about"
            className={`transition-colors ${
              isActive("/about")
                ? "text-purple-600"
                : "text-gray-800 hover:text-purple-600"
            }`}
          >
            Why Ventures
          </Link>
          <Link
            to="/portfolio"
            className={`transition-colors ${
              isActive("/portfolio")
                ? "text-purple-600"
                : "text-gray-800 hover:text-purple-600"
            }`}
          >
            Portfolio
          </Link>
          <Link
            to="/team"
            className={`transition-colors ${
              isActive("/team")
                ? "text-purple-600"
                : "text-gray-800 hover:text-purple-600"
            }`}
          >
            Team
          </Link>
          <Link
            to="/content-hub"
            className={`transition-colors ${
              isActive("/content-hub")
                ? "text-purple-600"
                : "text-gray-800 hover:text-purple-600"
            }`}
          >
            Content Hub
          </Link>
        </nav>
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 transition-transform duration-200 ${
              mobileMenuOpen ? "rotate-90" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-gray-50 border-t border-gray-200 transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <nav className="container mx-auto px-4 py-4 space-y-4">
          <Link
            to="/about"
            className={`block py-2 px-3 rounded-md transition-colors ${
              isActive("/about")
                ? "text-purple-600 bg-purple-50"
                : "text-gray-800 hover:text-purple-600 hover:bg-gray-100"
            }`}
          >
            Why Ventures
          </Link>
          <Link
            to="/portfolio"
            className={`block py-2 px-3 rounded-md transition-colors ${
              isActive("/portfolio")
                ? "text-purple-600 bg-purple-50"
                : "text-gray-800 hover:text-purple-600 hover:bg-gray-100"
            }`}
          >
            Portfolio
          </Link>
          <Link
            to="/team"
            className={`block py-2 px-3 rounded-md transition-colors ${
              isActive("/team")
                ? "text-purple-600 bg-purple-50"
                : "text-gray-800 hover:text-purple-600 hover:bg-gray-100"
            }`}
          >
            Team
          </Link>
          <Link
            to="/content-hub"
            className={`block py-2 px-3 rounded-md transition-colors ${
              isActive("/content-hub")
                ? "text-purple-600 bg-purple-50"
                : "text-gray-800 hover:text-purple-600 hover:bg-gray-100"
            }`}
          >
            Content Hub
          </Link>
        </nav>
      </div>
    </header>
  );
};

// Footer Component
const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-200 py-8 md:py-14">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="font-black text-lg md:text-xl tracking-widest mb-3 md:mb-4">
            VENTURES
          </div>
          <p className="text-gray-600 text-xs md:text-sm">
            Turning Product-Market Fit from Improbable to Inevitable
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link to="/about" className="hover:text-gray-900">
                About
              </Link>
            </li>
            <li>
              <Link to="/team" className="hover:text-gray-900">
                Team
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-gray-900">
                Careers
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link to="/portfolio" className="hover:text-gray-900">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/content-hub" className="hover:text-gray-900">
                Content Hub
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-gray-900">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Connect</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <a href="https://twitter.com" className="hover:text-gray-900">
                Twitter
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" className="hover:text-gray-900">
                LinkedIn
              </a>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-900">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-8 pt-8 text-center">
        <p className="text-gray-500 text-sm">
          © 2024 Ventures by Design. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

// Layout Component
const Layout = ({ children }) => {
  return (
    <div className="App">
      <GlobalStyles />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
