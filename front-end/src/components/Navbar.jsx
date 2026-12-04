
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { name: "HOME", to: "home" },
  { name: "ABOUT", to: "about" },
  { name: "SKILLS", to: "skills" },
  { name: "PROJECTS", to: "projects" },
  { name: "EXPERIENCE", to: "experience" },
  { name: "CERTIFICATES", to: "certifications" },
  { name: "CONTACT", to: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);

      if (scrollY < 180) {
        setActiveSection("home");
        return;
      }

      const probe = scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].to);
        if (el && el.offsetTop <= probe) {
          setActiveSection(navItems[i].to);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#02060B]/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20 navbar-scrolled"
            : "bg-transparent"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between">
          {/* Logo - clean subtle presence on scroll, hidden on desktop top to match minimal hero */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            className={`relative group cursor-pointer transition-opacity duration-300 ${
              scrolled ? "opacity-100" : "opacity-100 md:opacity-0 md:pointer-events-none"
            }`}
          >
            <span className="text-2xl font-outfit font-bold tracking-tight">
              <span className="text-[#0866FF]">J</span>
              <span className="text-white/30 navbar-logo-dot">.</span>
              <span className="text-white/85 navbar-logo-text">A</span>
            </span>
          </Link>

          {/* Desktop Nav - minimal right-aligned uppercase items with glowing blue active pill */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.to;
                return (
                  <Link
                    key={item.name}
                    to={item.to}
                    smooth={true}
                    duration={500}
                    offset={item.to === "home" ? 0 : -72}
                    onClick={() => setActiveSection(item.to)}
                    className={`relative px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase rounded-full cursor-pointer transition-colors duration-300 font-inter ${
                      isActive
                        ? "text-white navbar-link-active"
                        : "text-white/55 hover:text-white navbar-link"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbarActivePill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0866FF]/18 border border-[#0866FF]/55 shadow-[0_0_20px_rgba(8,102,255,0.38)] -z-10"
                      />
                    )}
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <button
              className="md:hidden text-white/80 hover:text-white navbar-hamburger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm navbar-mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-[300px] z-[61] bg-dark-bg/95 backdrop-blur-xl border-l border-white/5 p-6 navbar-mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/80 hover:text-white navbar-close-btn"
                >
                  <FiX size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={item.to}
                      smooth={true}
                      duration={500}
                      offset={-80}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-3 text-xl text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all font-inter navbar-mobile-link"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}