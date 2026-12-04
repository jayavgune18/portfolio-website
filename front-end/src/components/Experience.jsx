import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBriefcase,
  FiCalendar,
  FiExternalLink,
  FiCheckCircle,
  FiLayers,
  FiChevronRight,
} from "react-icons/fi";
import SpotlightCard from "./ui/SpotlightCard";
import maincraftsImg from "../assets/Maincrafts-Certificate-of-Internship.png";
import jpmorganImg from "../assets/Software Engineering Job Simulation.png";
import accentureImg from "../assets/Technology Consulting Job Simulation.png";

const easeOut = [0.16, 1, 0.3, 1];

const experiences = [
  {
    id: "maincrafts",
    category: "Internship",
    title: "Full Stack Developer (MERN)",
    organization: "Maincrafts Technology",
    period: "Feb 2026 — Aug 2026",
    location: "India",
    image: maincraftsImg,
    description:
      "Developed and optimized full-stack web applications for client projects, building responsive user interfaces, RESTful APIs, and collaborative development workflows using the MERN stack.",
    highlights: [
      "Engineered responsive interfaces for 3+ client projects using React.js, HTML5, CSS3, and Tailwind CSS, reducing page load time by 20%.",
      "Built 5+ RESTful API endpoints using Node.js and Express.js for seamless frontend-backend data exchange.",
      "Led Git-based version control for a 4-developer team, improving collaboration and reducing merge conflicts.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Git",
      "REST APIs",
    ],
    links: [
      {
        text: "View Certificate",
        url: "/certificates/Maincrafts-Certificate-of-Internship.pdf",
      },
      {
        text: "View Offer Letter",
        url: "/certificates/Maincrafts-Offer-Letter.pdf",
      },
      {
        text: "Letter of Recommendation",
        url: "/certificates/MaincraftsLetter-of-Recommendation.pdf",
      },
    ],
  },
  {
    id: "jpmorgan",
    category: "Industry Simulation",
    title: "Software Engineering Job Simulation",
    organization: "JPMorgan Chase & Co. (via Forage)",
    period: "Mar 2026",
    location: "Virtual Program",
    image: jpmorganImg,
    description:
      "Completed practical backend engineering tasks modeled on enterprise financial software workflows, message streaming, and API integration.",
    highlights: [
      "Integrated Apache Kafka messaging pipelines and configured REST API controllers.",
      "Completed H2 in-memory database setup and verified end-to-end REST API persistence.",
      "Verified Credential ID: GDfkE6ixoEDM4JKX2",
    ],
    tech: ["Java", "REST APIs", "Kafka", "H2 Database"],
    links: [
      {
        text: "View Certificate",
        url: "/certificates/jpmorgan_chase_software_engineering.pdf",
      },
    ],
  },
  {
    id: "accenture",
    category: "Industry Simulation",
    title: "Technology Consulting Job Simulation",
    organization: "Accenture (via Forage)",
    period: "Feb 2026",
    location: "Virtual Program",
    image: accentureImg,
    description:
      "Engaged in simulated enterprise consulting scenarios analyzing business workflows, authoring agile specifications, and designing application architecture.",
    highlights: [
      "Created agile user stories and structured requirements gathering documentation.",
      "Designed technical system architecture for a scalable voting application.",
      "Prepared executive presentation materials for project kickoff alignment. Credential ID: CG25LMAnkzLD5z2zj",
    ],
    tech: [
      "System Architecture",
      "Agile",
      "User Stories",
      "Technical Consulting",
    ],
    links: [
      {
        text: "View Certificate",
        url: "/certificates/accenture_technology_consulting.pdf",
      },
    ],
  },
];

export default function Experience() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeExp = experiences[selectedIndex];

  return (
    <section id="experience" className="section-spacing relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <p className="text-xs font-outfit font-bold uppercase tracking-[0.26em] text-[#0866FF] mb-3">
            Career &amp; Simulations
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 text-white">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-[#0866FF] to-[#00E5FF] mx-auto rounded-full mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
          />
          <p className="text-base md:text-lg text-white/50 max-w-2xl mx-auto font-inter">
            Hands-on internship experience and practical software engineering simulations.
          </p>
        </motion.div>

        {/* Interactive Split Role Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Selector List */}
          <div className="lg:col-span-5 space-y-3.5">
            {experiences.map((exp, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <motion.button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: easeOut }}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full text-left relative rounded-2xl p-5 transition-all duration-300 cursor-pointer overflow-hidden border ${isSelected
                      ? "bg-[#07111C]/95 border-[#0866FF]/55 shadow-[0_0_28px_rgba(8,102,255,0.16)]"
                      : "glass-panel border-white/[0.06] hover:border-[#0866FF]/35"
                    }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeExperienceBar"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-gradient-to-b from-[#00E5FF] to-[#0866FF]"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${isSelected
                              ? "bg-[#0866FF]/15 text-[#00E5FF] border-[#0866FF]/40"
                              : "bg-white/[0.04] text-white/45 border-white/10"
                            }`}
                        >
                          {exp.category === "Internship" ? (
                            <FiBriefcase size={10} />
                          ) : (
                            <FiLayers size={10} />
                          )}
                          {exp.category}
                        </span>
                        <span className="text-[11px] text-white/35 font-inter flex items-center gap-1">
                          <FiCalendar size={11} />
                          {exp.period}
                        </span>
                      </div>

                      <h3
                        className={`text-base sm:text-lg font-bold font-outfit transition-colors ${isSelected ? "text-white" : "text-white/80"
                          }`}
                      >
                        {exp.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#38BDF8]/80 font-inter mt-0.5">
                        {exp.organization}
                      </p>
                    </div>

                    <FiChevronRight
                      size={18}
                      className={`mt-1 flex-shrink-0 transition-all duration-300 ${isSelected
                          ? "text-[#00E5FF] translate-x-0.5"
                          : "text-white/25"
                        }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Detailed Showcase Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: easeOut }}
              >
                <SpotlightCard spotlightColor="rgba(8, 102, 255, 0.14)" size={420}>
                  <div className="glass-panel p-6 sm:p-8 relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0866FF] via-[#00E5FF] to-transparent" />

                    {/* Top Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#00E5FF] mb-2">
                          <FiBriefcase size={12} />
                          {activeExp.category} · {activeExp.location}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-white">
                          {activeExp.title}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-[#38BDF8] mt-1 font-inter">
                          {activeExp.organization}
                        </p>
                      </div>

                      <div className="px-3.5 py-1.5 rounded-full bg-[#0866FF]/12 border border-[#0866FF]/35 text-xs font-medium text-white/80 font-inter flex items-center gap-1.5">
                        <FiCalendar size={12} className="text-[#00E5FF]" />
                        {activeExp.period}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-6 font-inter">
                      {activeExp.description}
                    </p>

                    {/* Key Contributions */}
                    <div className="mb-6">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/35 font-semibold mb-3 font-inter">
                        Key Contributions
                      </p>
                      <ul className="space-y-2.5">
                        {activeExp.highlights.map((item, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -14 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35, delay: 0.06 + idx * 0.07, ease: easeOut }}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-white/70 font-inter leading-relaxed"
                          >
                            <FiCheckCircle
                              size={15}
                              className="text-[#00E5FF] flex-shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech / Competencies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {activeExp.tech.map((t, idx) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.28, delay: 0.14 + idx * 0.035, ease: easeOut }}
                          whileHover={{ y: -2, borderColor: "rgba(0, 229, 255, 0.5)" }}
                          className="px-3 py-1 rounded-lg text-xs font-medium bg-[#0866FF]/10 border border-[#0866FF]/25 text-white/80 font-inter transition-colors cursor-default"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>

                    {/* Document Preview & Links */}
                    <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {activeExp.image && (
                        <div className="flex items-center gap-3 group/doc">
                          <div className="w-20 h-14 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                            <img
                              src={activeExp.image}
                              alt={activeExp.title}
                              className="w-full h-full object-cover group-hover/doc:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-white/80 font-inter">
                              Verified Document
                            </p>
                            <p className="text-[11px] text-white/40 font-inter">
                              Official PDF proof available
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2.5">
                        {activeExp.links.map((link) => (
                          <motion.a
                            key={link.text}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.04, y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-white/[0.04] border border-white/15 text-white hover:border-[#0866FF]/70 hover:bg-[#0866FF]/15 hover:shadow-[0_0_20px_rgba(8,102,255,0.28)] transition-all duration-300"
                          >
                            <FiExternalLink size={12} className="text-[#00E5FF]" />
                            <span>{link.text}</span>
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
