import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    year: "2022",
    title: "Started Programming",
    description:
      "Began learning programming fundamentals, logic building, and core computer science concepts during Diploma in Computer Engineering.",
    icon: "🎯",
    color: "from-cyan-400 to-blue-400",
  },
  {
    year: "2023",
    title: "Mastered JavaScript",
    description:
      "Learned JavaScript ES6+, asynchronous programming, DOM manipulation, and core programming concepts.",
    icon: "⚡",
    color: "from-yellow-400 to-orange-400",
  },
  {
    year: "2023",
    title: "Built with React.js",
    description:
      "Started building frontend applications using React.js, component architecture, hooks, and state management.",
    icon: "⚛️",
    color: "from-cyan-400 to-blue-500",
  },
  {
    year: "2024",
    title: "Backend Development",
    description:
      "Learned backend development with Node.js and Express.js — REST API design, middleware, and server-side logic.",
    icon: "🖥️",
    color: "from-green-400 to-emerald-500",
  },
  {
    year: "2024",
    title: "Full Stack Applications",
    description:
      "Built complete full-stack applications combining React.js frontend with Node.js/Express.js backend and MongoDB database.",
    icon: "🔗",
    color: "from-purple-400 to-pink-400",
  },
  {
    year: "2025",
    title: "Payment Integration",
    description:
      "Integrated Razorpay payment gateway with HMAC-SHA256 signature verification and idempotency protection.",
    icon: "💳",
    color: "from-neon-cyan to-blue-400",
  },
  {
    year: "2025",
    title: "AI Reconciliation System",
    description:
      "Developed an AI-powered financial reconciliation engine with automated transaction matching, fraud detection, and audit reporting.",
    icon: "🤖",
    color: "from-neon-cyan to-purple-400",
  },
  {
    year: "2026",
    title: "Internship & Industry Exposure",
    description:
      "Completed a Web Developer internship at SaiKet Systems, working on production-grade frontend components.",
    icon: "💼",
    color: "from-orange-400 to-red-400",
  },
  {
    year: "Now",
    title: "Exploring Advanced Technologies",
    description:
      "Continuing to explore TypeScript, Redis, Docker, PostgreSQL, system design, and cloud technologies. Open to full-time opportunities.",
    icon: "🚀",
    color: "from-neon-cyan to-neon-purple",
  },
];

const easeOut = [0.16, 1, 0.3, 1];

function MilestoneCard({ milestone, index, isLeft }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: isLeft ? -60 : 60,
      y: 20,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.7,
        ease: easeOut,
        delay: index * 0.08,
      },
    },
  };

  return (
    <div
      ref={ref}
      className={`relative flex items-center w-full mb-12 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      } flex-row`}
    >
      {/* Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className={`w-full md:w-[calc(50%-2.5rem)] ${
          isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
        } pl-12 md:pl-0`}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <div className="glass-panel p-5 rounded-2xl border border-white/[0.08] hover:border-neon-cyan/30 transition-all duration-300 group cursor-default shadow-lg hover:shadow-neon-cyan/10">
          {/* Year badge */}
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`px-3 py-0.5 text-xs font-bold rounded-full bg-gradient-to-r ${milestone.color} text-white/90 shadow-sm`}
            >
              {milestone.year}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold font-outfit text-white mb-2 group-hover:text-neon-cyan transition-colors duration-300">
            {milestone.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-white/50 leading-relaxed font-inter">
            {milestone.description}
          </p>
        </div>
      </motion.div>

      {/* Center dot + icon — desktop */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: index * 0.08 + 0.2 }}
        className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10 flex-shrink-0"
      >
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${milestone.color} flex items-center justify-center text-lg shadow-lg ring-4 ring-dark-bg`}
          style={{ boxShadow: "0 0 18px 2px rgba(6,182,212,0.18)" }}
        >
          {milestone.icon}
        </div>
      </motion.div>
    </div>
  );
}

export default function JourneySection() {
  const sectionRef = useRef(null);

  return (
    <section id="journey" className="section-spacing relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
          />
          <p className="text-lg text-white/40 max-w-2xl mx-auto font-inter">
            A developer's path from fundamentals to full-stack engineering.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={sectionRef} className="relative">
          {/* Vertical line — desktop center / mobile left */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan via-purple-400 to-neon-purple opacity-30 pointer-events-none" />

          {milestones.map((milestone, index) => (
            <MilestoneCard
              key={index}
              milestone={milestone}
              index={index}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
