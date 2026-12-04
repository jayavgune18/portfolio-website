import { motion } from "framer-motion";
import {
  FiUser,
  FiLayers,
  FiServer,
  FiCpu,
  FiCompass,
  FiBookOpen,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";
import { Link as ScrollLink } from "react-scroll";
import SpotlightCard from "./ui/SpotlightCard";

const easeOut = [0.16, 1, 0.3, 1];

const educationData = [
  {
    year: "2024 — 2027",
    title: "B.E. in Computer Science Engineering",
    institution: "Dr. D Y Patil Technical Campus, Varale-Talegaon",
    metric: "9.00 SGPA",
    description:
      "Focusing on software engineering, data structures, algorithms, and full-stack web architecture.",
  },
  {
    year: "2022 — 2024",
    title: "Diploma in Computer Engineering",
    institution: "K V N Naik Institute of Engineering Education & Research",
    metric: "80.57%",
    description:
      "Built a strong foundation in programming fundamentals, databases, and computer science.",
  },
];

const stats = [
  { value: "4+", label: "Featured Projects" },
  { value: "9.00", label: "Current SGPA" },
  { value: "50+", label: "LeetCode Solved" },
];

const corePillars = [
  {
    icon: <FiLayers size={20} />,
    title: "Full Stack Development",
    desc: "Building end-to-end applications using React.js, Node.js, Express.js, and MongoDB with responsive interfaces.",
  },
  {
    icon: <FiServer size={20} />,
    title: "Backend & APIs",
    desc: "Designing secure REST APIs with JWT authentication, role-based access control, webhooks, and Redis queues.",
  },
  {
    icon: <FiCpu size={20} />,
    title: "Problem Solving & DSA",
    desc: "Applying Java data structures, algorithmic complexity analysis, and systematic debugging to real problems.",
  },
  {
    icon: <FiCompass size={20} />,
    title: "System Architecture",
    desc: "Continuously deepening expertise in TypeScript, PostgreSQL, Docker deployments, and scalable system design.",
  },
];

const coreFocusPoints = [
  "MERN Stack Architecture",
  "REST APIs & JWT Security",
  "Clean Maintainable Code",
  "Available Immediately for Full-Time Roles",
];

export default function About() {
  return (
    <section id="about" className="section-spacing relative z-10">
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
            Developer Profile
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 text-white">
            About <span className="text-gradient">Me</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-[#0866FF] to-[#00E5FF] mx-auto rounded-full mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
          />
          <p className="text-base md:text-lg text-white/50 max-w-2xl mx-auto font-inter">
            Computer Engineering student and Full Stack Developer focused on scalable systems, clean APIs, and polished digital products.
          </p>
        </motion.div>

        {/* Row 1: Executive Summary (7 cols) + Verified Metrics & Education (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
          {/* Left: Professional Narrative Card */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: easeOut }}
          >
            <SpotlightCard spotlightColor="rgba(8, 102, 255, 0.14)" size={420}>
              <div className="glass-panel p-7 sm:p-9 relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0866FF] via-[#00E5FF] to-transparent" />
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#0866FF]/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="relative z-10">
                  {/* Top Bar: Identity + Availability Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#0866FF]/15 border border-[#0866FF]/35 flex items-center justify-center text-[#00E5FF]">
                        <FiUser size={20} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold font-outfit text-white">
                          Engineering Profile
                        </h3>
                        <p className="text-xs text-white/40 font-inter">
                          Full Stack · MERN Developer
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0866FF]/10 border border-[#0866FF]/30 text-[11px] font-semibold text-[#00E5FF] font-inter">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      Open to Full-Time Roles
                    </span>
                  </div>

                  {/* Bio Narrative */}
                  <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed font-inter mb-7">
                    <p>
                      I&apos;m a Computer Science Engineering student and{" "}
                      <span className="text-[#00E5FF] font-semibold">Full Stack Developer</span>{" "}
                      with hands-on experience building production-ready web applications
                      using the{" "}
                      <span className="text-white font-medium">MERN stack</span>{" "}
                      (React.js, Node.js, Express.js, and MongoDB).
                    </p>
                    <p className="text-white/55">
                      From architecting financial reconciliation pipelines with Redis &amp;
                      BullMQ background queues to building AI-assisted platforms, OCR expense
                      scanners, and full-stack client applications during my internships at{" "}
                      <span className="text-white/85 font-medium">Maincrafts Technology</span>{" "}
                      and <span className="text-white/85 font-medium">SaiKet Systems</span>, I
                      focus on writing clean, modular code that solves real-world problems.
                    </p>
                  </div>

                  {/* Core Highlights Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                    {coreFocusPoints.map((point, idx) => (
                      <motion.div
                        key={point}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.15 + idx * 0.07, ease: easeOut }}
                        whileHover={{ x: 4 }}
                        className="flex items-center gap-2 text-xs sm:text-[13px] text-white/75 font-inter cursor-default"
                      >
                        <FiCheckCircle size={14} className="text-[#00E5FF] flex-shrink-0" />
                        <span>{point}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {["React.js", "Node.js", "Express.js", "MongoDB", "Java"].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white/[0.03] border border-white/10 text-white/65 font-inter"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ScrollLink
                    to="contact"
                    smooth={true}
                    duration={500}
                    offset={-72}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00E5FF] hover:text-white transition-colors cursor-pointer group"
                  >
                    <span>Let&apos;s Connect</span>
                    <FiArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </ScrollLink>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Metrics Snapshot + Education Card */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: easeOut }}
          >
            <SpotlightCard spotlightColor="rgba(8, 102, 255, 0.14)" size={380}>
              <div className="glass-panel p-7 sm:p-8 relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF]/70 to-[#0866FF]/70" />

                {/* Verified Metrics Row */}
                <div className="grid grid-cols-3 gap-3 pb-6 mb-6 border-b border-white/10">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.85, y: 12 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 + idx * 0.08 }}
                      whileHover={{ y: -4, scale: 1.03 }}
                      className="text-center p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-[#0866FF]/40 transition-colors cursor-default"
                    >
                      <p className="text-2xl sm:text-3xl font-bold font-outfit text-gradient leading-none">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-white/45 font-inter mt-1.5 leading-tight">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Education Block */}
                <div>
                  <div className="flex items-center gap-2.5 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-[#0866FF]/15 border border-[#0866FF]/30 flex items-center justify-center text-[#00E5FF]">
                      <FiBookOpen size={16} />
                    </div>
                    <h3 className="text-lg font-bold font-outfit text-white">
                      Education
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {educationData.map((edu, idx) => (
                      <motion.div
                        key={edu.title}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.18 + idx * 0.12, ease: easeOut }}
                        whileHover={{ x: 4 }}
                        className="relative pl-5 border-l border-[#0866FF]/35 transition-colors hover:border-[#00E5FF]/70"
                      >
                        <motion.span
                          animate={{ scale: [1, 1.35, 1] }}
                          transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.8 }}
                          className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.7)]"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-wider text-[#00E5FF] font-inter">
                            {edu.year}
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-white/80 px-2 py-0.5 rounded bg-[#0866FF]/15 border border-[#0866FF]/30">
                            {edu.metric}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white font-outfit mt-1 leading-snug">
                          {edu.title}
                        </h4>
                        <p className="text-xs text-white/55 font-inter mt-0.5">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-white/35 font-inter mt-1 leading-relaxed">
                          {edu.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Row 2: Four Balanced Core Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {corePillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: easeOut }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard spotlightColor="rgba(8, 102, 255, 0.14)" size={300}>
                <div className="glass-panel p-6 h-full group relative overflow-hidden">
                  <div className="w-11 h-11 rounded-xl bg-[#0866FF]/15 border border-[#0866FF]/30 flex items-center justify-center text-[#00E5FF] mb-4 group-hover:scale-110 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-outfit text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-white/50 font-inter leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
