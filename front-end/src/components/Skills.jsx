import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiGit,
  SiGithub,
  SiTypescript,
  SiBootstrap,
  SiPostgresql,
  SiRedis,
  SiSocketdotio,
  SiPostman,
  SiDocker,
  SiNetlify,
  SiAmazonaws,
  SiVisualstudiocode,
  SiPython,
} from "react-icons/si";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaLaptopCode,
  FaTools,
  FaJava,
  FaShieldAlt,
  FaCloud,
  FaProjectDiagram,
  FaRocket,
} from "react-icons/fa";
import SpotlightCard from "./ui/SpotlightCard";

const easeOut = [0.16, 1, 0.3, 1];

const filterTabs = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Languages",
  "Tools & DevOps",
  "Cloud & System",
];

const skillCategories = [
  {
    id: "Frontend",
    title: "Frontend Development",
    subtitle: "Responsive UI & Interactive Interfaces",
    icon: <FaLaptopCode size={18} />,
    skills: [
      { name: "React.js", icon: <SiReact size={20} />, color: "#61DAFB", tier: "Core" },
      { name: "JavaScript (ES6+)", icon: <SiJavascript size={20} />, color: "#F7DF1E", tier: "Core" },
      { name: "TypeScript", icon: <SiTypescript size={20} />, color: "#3178C6", tier: "Proficient" },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={20} />, color: "#00E5FF", tier: "Core" },
      { name: "HTML5", icon: <SiHtml5 size={20} />, color: "#E34F26", tier: "Core" },
      { name: "CSS3", icon: <SiCss3 size={20} />, color: "#38BDF8", tier: "Core" },
    ],
  },
  {
    id: "Backend",
    title: "Backend & APIs",
    subtitle: "Scalable Servers, Auth & Queues",
    icon: <FaServer size={18} />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs size={20} />, color: "#4ADE80", tier: "Core" },
      { name: "Express.js", icon: <SiExpress size={20} />, color: "#E2E8F0", tier: "Core" },
      { name: "REST APIs", icon: <FaServer size={18} />, color: "#0866FF", tier: "Core" },
      { name: "JWT & bcrypt", icon: <FaShieldAlt size={18} />, color: "#00E5FF", tier: "Proficient" },
      { name: "Socket.IO", icon: <SiSocketdotio size={20} />, color: "#E2E8F0", tier: "Proficient" },
    ],
  },
  {
    id: "Database",
    title: "Database & Caching",
    subtitle: "Data Modeling & Fast Persistence",
    icon: <FaDatabase size={18} />,
    skills: [
      { name: "MongoDB", icon: <SiMongodb size={20} />, color: "#47A248", tier: "Core" },
      { name: "Mongoose", icon: <FaDatabase size={18} />, color: "#38BDF8", tier: "Core" },
      { name: "MySQL", icon: <SiMysql size={20} />, color: "#4479A1", tier: "Proficient" },
      { name: "Redis", icon: <SiRedis size={20} />, color: "#F87171", tier: "Proficient" },
    ],
  },
  {
    id: "Languages",
    title: "Programming Languages",
    subtitle: "Core DSA & Full Stack Engineering",
    icon: <FaCode size={18} />,
    skills: [
      { name: "JavaScript", icon: <SiJavascript size={20} />, color: "#F7DF1E", tier: "Core" },
      { name: "TypeScript", icon: <SiTypescript size={20} />, color: "#3178C6", tier: "Proficient" },
      { name: "Java", icon: <FaJava size={20} />, color: "#FB923C", tier: "Core" },
      { name: "Python", icon: <SiPython size={20} />, color: "#3776AB", tier: "Proficient" },
      { name: "SQL", icon: <FaDatabase size={18} />, color: "#00E5FF", tier: "Proficient" },
    ],
  },
  {
    id: "Tools & DevOps",
    title: "Developer Tools",
    subtitle: "Version Control, Containers & Deploy",
    icon: <FaTools size={18} />,
    skills: [
      { name: "Git", icon: <SiGit size={20} />, color: "#F05032", tier: "Core" },
      { name: "GitHub", icon: <SiGithub size={20} />, color: "#E2E8F0", tier: "Core" },
      { name: "Docker", icon: <SiDocker size={20} />, color: "#2496ED", tier: "Proficient" },
      { name: "Postman", icon: <SiPostman size={20} />, color: "#FF6C37", tier: "Core" },
      { name: "VS Code", icon: <SiVisualstudiocode size={20} />, color: "#38BDF8", tier: "Core" },
      { name: "Netlify", icon: <SiNetlify size={20} />, color: "#00E5FF", tier: "Proficient" },
    ],
  },
  {
    id: "Cloud & System",
    title: "Cloud & Architecture",
    subtitle: "Continuous Learning & Scalability",
    icon: <FaCloud size={18} />,
    skills: [
      { name: "AWS", icon: <SiAmazonaws size={20} />, color: "#FBBF24", tier: "Exploring" },
      { name: "CI/CD", icon: <FaRocket size={18} />, color: "#0866FF", tier: "Exploring" },
      { name: "System Design", icon: <FaProjectDiagram size={18} />, color: "#00E5FF", tier: "Exploring" },
    ],
  },
];

const tierStyles = {
  Core: "text-[#00E5FF] bg-[#00E5FF]/10 border-[#00E5FF]/25",
  Proficient: "text-[#60A5FA] bg-[#0866FF]/10 border-[#0866FF]/25",
  Exploring: "text-white/60 bg-white/[0.04] border-white/10",
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("All");

  const visibleCategories =
    activeTab === "All"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="section-spacing relative z-10">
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
            Technical Arsenal
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 text-white">
            Skills &amp; <span className="text-gradient">Technologies</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-[#0866FF] to-[#00E5FF] mx-auto rounded-full mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
          />
          <p className="text-base md:text-lg text-white/50 max-w-2xl mx-auto font-inter">
            Full-stack technologies, databases, and developer workflows I use to build scalable production applications.
          </p>
        </motion.div>

        {/* Interactive Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium font-inter transition-colors duration-300 cursor-pointer ${isActive
                  ? "text-white"
                  : "glass-panel text-white/55 hover:text-white hover:border-[#0866FF]/30"
                  }`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsActiveTab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#0866FF]/18 border border-[#0866FF]/55 shadow-[0_0_22px_rgba(8,102,255,0.32)] -z-10"
                  />
                )}
                {tab}
              </motion.button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <motion.div
          layout
          className={`grid gap-6 ${visibleCategories.length === 1
            ? "grid-cols-1 max-w-3xl mx-auto"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: easeOut }}
                whileHover={{ y: -6 }}
                className="relative"
              >
                <SpotlightCard spotlightColor="rgba(8, 102, 255, 0.14)" size={360}>
                  <div className="glass-panel p-6 group relative overflow-hidden h-full">
                    {/* Top Hairline Accent */}
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#0866FF]/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                    {/* Category Header */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#0866FF]/15 border border-[#0866FF]/30 flex items-center justify-center text-[#00E5FF] group-hover:scale-110 transition-transform duration-300">
                          {category.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold font-outfit text-white leading-tight">
                            {category.title}
                          </h3>
                          <p className="text-[11px] text-white/40 font-inter mt-0.5">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-[#00E5FF]/80 px-2.5 py-1 rounded-full bg-[#0866FF]/10 border border-[#0866FF]/20">
                        {category.skills.length}
                      </span>
                    </div>

                    {/* Skill Tiles */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {category.skills.map((skill, idx) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: idx * 0.04, ease: easeOut }}
                          whileHover={{ y: -2, scale: 1.02 }}
                          className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-[#0866FF]/50 hover:bg-[#0866FF]/[0.08] hover:shadow-[0_4px_16px_rgba(8,102,255,0.12)] transition-all duration-200 cursor-default"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
                              style={{ color: skill.color }}
                            >
                              {skill.icon}
                            </span>
                            <span className="text-xs sm:text-[13px] font-medium text-white/85 font-inter truncate">
                              {skill.name}
                            </span>
                          </div>
                          <span
                            className={`flex-shrink-0 text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded border ${tierStyles[skill.tier]}`}
                          >
                            {skill.tier}
                          </span>
                        </motion.div>
                      ))}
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
