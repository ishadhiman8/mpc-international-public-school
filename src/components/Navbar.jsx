import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Phone, Mail, GraduationCap, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, schoolInfo } from '../data/navigation';
import Button from './Button';
import logo from "../assets/logo.png";
import { getAcademicSession } from '../utils/academicSession';

const { sessionString } = getAcademicSession();

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileExpanded({});
  }, [location.pathname]);

  const toggleMobileSubmenu = (name) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  return (
    <>
      {/* Top Header Contact Bar */}
      <div className="bg-bsa-primary text-white text-xs py-1 px-4 border-b border-white/10 hidden lg:block">
        <div className=" mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-bsa-accent" />
              <a href={`tel:${schoolInfo.phones[0]}`} className="hover:text-bsa-accent transition-colors font-medium">
                {schoolInfo.phones[0]}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-bsa-accent" />
              <a href={`mailto:${schoolInfo.emails[0]}`} className="hover:text-bsa-accent transition-colors font-medium">
                {schoolInfo.emails[0]}
              </a>
            </span>
            <span className="text-gray-200">
              {schoolInfo.address}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 bg-bsa-accent/15 border border-bsa-accent/40 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-bsa-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-bsa-accent animate-ping"></span>
              Admissions Open {sessionString}
            </span>

          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-bsa-card py-1 border-b border-bsa-primary/10'
            : 'bg-white/90 backdrop-blur-sm py-1 border-b border-bsa-primary/5'
          }`}
      >
        <div className=" mx-auto px-4 sm:px-6 lg:px-4 flex items-center justify-between">

          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-12 h-12 md:w-16 md:h-16 overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105">
              <img
                src={logo}
                alt="MPC International Public School Official Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col ">
              <span className="text-xs sm:text-sm md:text-base font-extrabold text-bsa-primary tracking-tight leading-tight group-hover:text-bsa-secondary transition-colors">
                MPC International <br /> Public School
              </span>
             
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const hasDropdown = link.dropdown && link.dropdown.length > 0;
              const isDropdownOpen = activeDropdown === link.name;

              if (hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `px-1 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center gap-1.5 ${isActive || isDropdownOpen
                          ? 'text-bsa-primary bg-bsa-accent/20'
                          : 'text-bsa-darktext hover:text-bsa-primary hover:bg-bsa-bg-neutral'
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-bsa-primary' : 'text-gray-500'}`} />
                    </NavLink>

                    {/* Dropdown Menu Box */}
                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full pt-2 w-56 z-50"
                        >
                          <div className="bg-white rounded-2xl p-2 shadow-2xl border border-bsa-primary/10 flex flex-col gap-1">
                            {link.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.path}
                                className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold text-bsa-darktext hover:bg-bsa-primary hover:text-white transition-colors flex items-center justify-between"
                              >
                                <span>{subItem.name}</span>
                                <span className="text-xs text-bsa-accent font-bold">→</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-1 py-2 rounded-lg text-sm font-bold transition-all relative ${isActive
                      ? 'text-bsa-primary bg-bsa-accent/20'
                      : 'text-bsa-darktext hover:text-bsa-primary hover:bg-bsa-bg-neutral'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeTabIndicator"
                          className="absolute bottom-0 left-2 right-2 h-0.5 bg-bsa-accent rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a href="https://erptechpro.in/authentication/index" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="sm" icon={Sparkles}>
                Student Login
              </Button>
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a href="https://erptechpro.in/authentication/index" target="_blank" rel="noopener noreferrer" className="sm:hidden">
              <button className="bg-bsa-green text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                Login
              </button>
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-bsa-bg-neutral text-bsa-primary hover:bg-bsa-accent/30 transition-colors border border-bsa-primary/10"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden fixed top-[65px] left-0 right-0 z-40 bg-bsa-primary/98 backdrop-blur-xl text-white border-b border-bsa-accent/30 shadow-2xl overflow-y-auto max-h-[85vh]"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1 pb-4 border-b border-white/10">
                <span className="text-xs text-bsa-accent uppercase font-bold tracking-wider">Navigation Menu</span>
                <span className="text-lg font-bold text-white">MPC International Public School</span>
              </div>

              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const hasDropdown = link.dropdown && link.dropdown.length > 0;
                  const isExpanded = mobileExpanded[link.name];

                  if (hasDropdown) {
                    return (
                      <div key={link.name} className="flex flex-col rounded-xl overflow-hidden bg-white/5 border border-white/10">
                        <button
                          onClick={() => toggleMobileSubmenu(link.name)}
                          className="px-4 py-3 text-base font-bold text-white flex items-center justify-between"
                        >
                          <span>{link.name}</span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180 text-bsa-accent' : ''}`} />
                        </button>

                        {isExpanded && (
                          <div className="bg-black/30 p-2 flex flex-col gap-1 border-t border-white/10">
                            {link.dropdown.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.path}
                                className="px-4 py-2.5 rounded-lg text-sm font-semibold text-gray-200 hover:bg-bsa-accent hover:text-bsa-primary transition-colors flex items-center justify-between"
                              >
                                <span>{sub.name}</span>
                                <span className="text-xs">→</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      className={({ isActive }) =>
                        `px-4 py-3 rounded-xl text-base font-bold transition-all flex items-center justify-between ${isActive
                          ? 'bg-bsa-accent text-bsa-primary'
                          : 'text-gray-100 hover:bg-white/10'
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <span className="text-xs opacity-60">→</span>
                    </NavLink>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <a href="https://erptechpro.in/authentication/index" target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button variant="secondary" size="md" icon={Sparkles} className="w-full bg-bsa-accent text-bsa-primary font-bold hover:bg-bsa-accent/90 shadow-md">
                    Student Login
                  </Button>
                </a>

                <div className="bg-white/5 p-4 rounded-xl flex flex-col gap-2 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-bsa-accent" />
                    <span>{schoolInfo.phones[0]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-bsa-accent" />
                    <span>{schoolInfo.emails[0]}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
