import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import { Menu, X, User, LogOut, Home, Calendar, Info, DollarSign } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // pages inside dashboard where navbar should NOT appear
  const excludedDashboardPaths = [
    "/dashboard/create-event",
    "/dashboard/savings-goals",
    "/dashboard/vendor-directory",
    "/dashboard/budget-planner",
    
  ];

  // Check if current path matches any excluded path
  const shouldHideNavbar = excludedDashboardPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  // Listen for scroll events to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Don't render navbar on excluded dashboard pages
  if (shouldHideNavbar) {
    return null;
  }

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/");
  };

  const navigationLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/events", label: "Events", icon: Calendar },
    { to: "/about", label: "About", icon: Info },
    { to: "/pricing", label: "Pricing", icon: DollarSign },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <nav
        className={`w-full flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 z-50 fixed top-0 left-0 right-0 transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg flex items-center justify-center group-hover:from-purple-700 group-hover:to-purple-800 transition-all duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span
              className={`text-xl font-bold transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              } group-hover:text-purple-600`}
            >
              Evently
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center ml-8 gap-1">
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive(link.to)
                    ? scrolled
                      ? "text-purple-600 bg-purple-50"
                      : "text-white bg-white/10"
                    : scrolled
                    ? "text-gray-700 hover:text-purple-600 hover:bg-gray-50"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <AuthButtons user={user} logout={handleLogout} scrolled={scrolled} navigate={navigate} />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-md transition-colors ${
            scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />

          {/* Mobile Menu */}
          <div className="fixed top-0 right-0 w-64 h-full bg-white shadow-xl transform transition-transform duration-300">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-lg font-semibold text-gray-900">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-md text-gray-500 hover:bg-gray-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 py-4">
                <div className="space-y-1 px-4">
                  {navigationLinks.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive(link.to)
                            ? "text-purple-600 bg-purple-50"
                            : "text-gray-700 hover:text-purple-600 hover:bg-gray-50"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <IconComponent className="w-4 h-4" />
                        {link.label}
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile Auth Section */}
                <div className="mt-8 px-4 pt-4 border-t">
                  {user ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 px-3 py-2">
                        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-medium">
                            {user.displayName
                              ? user.displayName.charAt(0).toUpperCase()
                              : user.email.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {user.displayName || user.email}
                          </p>
                          <p className="text-xs text-gray-500">Signed in</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          navigate("/dashboard");
                          setMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 hover:bg-gray-50 rounded-md transition-colors"
                      >
                        <User className="w-4 h-4" />
                        Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Link
                        to="/login"
                        className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Log In
                      </Link>
                      <Link
                        to="/signup"
                        className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const AuthButtons = ({ user, logout, scrolled, navigate }) => {
  return (
    <div className="flex items-center gap-3">
      {user ? (
        <>
          <button
            onClick={() => navigate("/dashboard")}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              scrolled ? "text-gray-700 hover:text-purple-600 hover:bg-gray-50" : "text-white/80 hover:text-white hover:bg-white/10"
            }`}
            title="Go to Dashboard"
          >
            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">
                {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="hidden lg:inline">Dashboard</span>
          </button>
          <button
            onClick={logout}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              scrolled ? "text-red-600 hover:bg-red-50" : "text-white/80 hover:text-white hover:bg-white/10"
            }`}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            to="/login"
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              scrolled ? "text-gray-700 hover:text-purple-600 hover:bg-gray-50" : "text-white/80 hover:text-white hover:bg-white/10"
            }`}
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-md hover:bg-purple-700 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Sign Up
          </Link>
        </>
      )}
    </div>
  );
};

export default Navbar;
