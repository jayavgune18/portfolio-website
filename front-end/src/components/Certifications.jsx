import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiAward, FiExternalLink, FiCalendar, FiShield } from "react-icons/fi";
import SpotlightCard from "./ui/SpotlightCard";
import jpmorganImg from "../assets/Software Engineering Job Simulation.png";
import accentureImg from "../assets/Technology Consulting Job Simulation.png";
import yuvaAiImg from "../assets/YUVA AI For All.png";
import deltaImg from "../assets/Delta - Full Stack Web Development.png";
import alphaImg from "../assets/Alpha - Data Structures & Algorithms.png";
import saiketImg from "../assets/SaiKet Systems Certificate.png";
import maincraftsCertImg from "../assets/Maincrafts-Certificate-of-Internship.png";
import maincraftsLorImg from "../assets/MaincraftsLetter-of-Recommendation.png";

const easeOut = [0.16, 1, 0.3, 1];

const categories = ["All", "Internship", "Industry Simulations", "Full Stack & DSA", "AI & Emerging Tech"];

const certifications = [

  {
    id: 1,
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co. (via Forage)",
    date: "Mar 2026",
    category: "Industry Simulations",
    credentialId: "GDfkE6ixoEDM4JKX2",
    image: jpmorganImg,
    link: "/certificates/jpmorgan_chase_software_engineering.pdf",
  },
  {
    id: 2,
    title: "Technology Consulting Job Simulation",
    issuer: "Accenture (via Forage)",
    date: "Feb 2026",
    category: "Industry Simulations",
    credentialId: "CG25LMAnkzLD5z2zj",
    image: accentureImg,
    link: "/certificates/accenture_technology_consulting.pdf",
  },
  {
    id: 3,
    title: "YUVA AI For All",
    issuer: "TCS iON & IndiaAI",
    date: "Feb 2026",
    category: "AI & Emerging Tech",
    credentialId: null,
    image: yuvaAiImg,
    link: "/certificates/YUVA AI For All.pdf",
  },
  {
    id: 4,
    title: "Delta - Full Stack Web Development",
    issuer: "MERN Stack Specialization",
    date: "2025",
    category: "Full Stack & DSA",
    credentialId: null,
    image: deltaImg,
    link: "/certificates/Certificate-WebdDevelopment-JAY.pdf",
  },
  {
    id: 5,
    title: "Alpha - Data Structures & Algorithms",
    issuer: "Java & Problem Solving",
    date: "2024",
    category: "Full Stack & DSA",
    credentialId: null,
    image: alphaImg,
    link: "/certificates/Certificate-DSA-JAY.pdf",
  },
];

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCerts =
    activeCategory === "All"
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="section-spacing relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <p className="text-xs font-outfit font-bold uppercase tracking-[0.26em] text-[#0866FF] mb-3">
            Verified Credentials
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 text-white">
            Certificates &amp; <span className="text-gradient">Credentials</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-[#0866FF] to-[#00E5FF] mx-auto rounded-full mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
          />
          <p className="text-base md:text-lg text-white/50 max-w-2xl mx-auto font-inter">
            Verified technical certifications, job simulations, and internship credentials.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium font-inter transition-colors duration-300 cursor-pointer ${isActive
                    ? "text-white"
                    : "glass-panel text-white/55 hover:text-white hover:border-[#0866FF]/30"
                  }`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="certsActiveTab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#0866FF]/18 border border-[#0866FF]/55 shadow-[0_0_22px_rgba(8,102,255,0.32)] -z-10"
                  />
                )}
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, idx) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: easeOut }}
                whileHover={{ y: -8 }}
                className="relative"
              >
                <SpotlightCard spotlightColor="rgba(8, 102, 255, 0.16)" size={340}>
                  <div className="glass-panel group overflow-hidden flex flex-col justify-between h-full">
                    {/* Certificate Preview Image */}
                    <div className="relative h-44 overflow-hidden bg-[#07111C]">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      {/* Hover light sheen */}
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 pointer-events-none" />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(7,17,28,0.95) 0%, rgba(7,17,28,0.25) 55%, transparent 100%)",
                        }}
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#02060B]/80 backdrop-blur-md border border-[#0866FF]/40 text-[#00E5FF]">
                        <FiAward size={11} />
                        {cert.category}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold font-outfit text-white leading-snug group-hover:text-[#38BDF8] transition-colors">
                          {cert.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/55 font-inter mt-1.5">
                          {cert.issuer}
                        </p>
                        {cert.credentialId && (
                          <p className="text-[11px] font-mono text-[#00E5FF]/75 mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#0866FF]/10 border border-[#0866FF]/20">
                            <FiShield size={11} />
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                        <span className="text-xs text-white/40 font-inter flex items-center gap-1.5">
                          <FiCalendar size={12} className="text-[#0866FF]" />
                          {cert.date}
                        </span>

                        <motion.a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, x: 2 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/[0.04] border border-white/15 text-white hover:border-[#0866FF]/70 hover:bg-[#0866FF]/15 hover:shadow-[0_0_16px_rgba(8,102,255,0.25)] transition-all duration-300"
                        >
                          <span>View PDF</span>
                          <FiExternalLink size={12} className="text-[#00E5FF]" />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
