import React from "react";
import { motion } from "framer-motion";
import { FiAward, FiExternalLink, FiCalendar, FiBriefcase } from "react-icons/fi";
import SpotlightCard from "./ui/SpotlightCard";
import audioManager from "../lib/audioManager";

const certifications = [
  {
    id: 1,
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co. (via Forage)",
    date: "Mar 2026",
    tag: "Engineering",
    color: "rgba(0, 229, 255, 0.1)",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
    link: "/certificates/jpmorgan_chase_software_engineering.pdf",
  },
  {
    id: 2,
    title: "Technology Consulting Job Simulation",
    issuer: "Accenture (via Forage)",
    date: "Feb 2026",
    tag: "Consulting",
    color: "rgba(139, 92, 246, 0.1)",
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
    link: "/certificates/accenture_technology_consulting.pdf",
  },
  {
    id: 3,
    title: "YUVA AI For All",
    issuer: "TCS iON & IndiaAI",
    date: "Feb 2026",
    tag: "AI/ML",
    color: "rgba(52, 211, 153, 0.1)",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    link: "/certificates/YUVA AI For All.pdf",
  },
  {
    id: 4,
    title: "Delta - Full Stack Web Development",
    issuer: "Certification Course",
    date: "2025",
    tag: "Full Stack",
    color: "rgba(0, 229, 255, 0.1)",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    link: "/certificates/Certificate-WebdDevelopment-JAY.pdf",
  },
  {
    id: 5,
    title: "Alpha - Data Structures & Algorithms",
    issuer: "Certification Course",
    date: "2024",
    tag: "Algorithms",
    color: "rgba(251, 191, 36, 0.1)",
    iconBg: "bg-yellow-500/10",
    iconColor: "text-yellow-400",
    link: "/certificates/Certificate-DSA-JAY.pdf",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Certifications() {
  return (
    <section id="certifications" className="section-spacing relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4">
            Certifications &amp; <span className="text-gradient">Credentials</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mx-auto rounded-full mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
          <p className="text-lg text-white/40 max-w-2xl mx-auto font-inter">
            Verified qualifications and specializations completed to build my industry readiness.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <SpotlightCard spotlightColor={cert.color} size={300}>
                <div className="glass-panel p-6 group relative overflow-hidden flex flex-col justify-between h-full min-h-[220px]">
                  {/* Subtle dynamic background glow */}
                  <div
                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${cert.color}, transparent)` }}
                  />

                  <div>
                    {/* Top Row: Icon + Tag */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 ${cert.iconBg} border border-white/[0.06] rounded-xl flex items-center justify-center`}>
                        <FiAward size={26} className={cert.iconColor} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                        {cert.tag}
                      </span>
                    </div>

                    {/* Cert Title & Issuer */}
                    <h3 className="text-lg font-bold font-outfit text-white leading-snug group-hover:text-neon-cyan transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-white/50 font-inter mt-1.5 flex items-center gap-1.5">
                      <FiBriefcase size={13} className="text-white/30" />
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Date & Action */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                    <span className="text-xs text-white/30 font-inter flex items-center gap-1.5">
                      <FiCalendar size={13} />
                      {cert.date}
                    </span>

                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => audioManager.playClick()}
                      onMouseEnter={() => audioManager.playHover()}
                      className="flex items-center gap-1 text-xs text-neon-cyan hover:text-white transition-colors cursor-pointer font-semibold"
                      whileHover={{ x: 3 }}
                    >
                      View
                      <FiExternalLink size={12} />
                    </motion.a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
