import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { FiArrowDown, FiGithub, FiLinkedin, FiInstagram, FiArrowRight } from "react-icons/fi";
import profile from "../assets/profile.png";
import { useTheme } from "../hooks/useTheme";
import ScrambleText from "./ui/ScrambleText";
import MagneticButton from "./ui/MagneticButton";

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Software Engineer",
];

// ─── Variants ───────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── Character-reveal for heading ───────────────────────
function AnimatedHeading({ text, isGradient = false }) {
  return (
    <span className="inline-flex flex-wrap">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          className={`inline-block ${isGradient ? "text-gradient" : ""}`}
          initial={{ opacity: 0, y: 40, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.4 + i * 0.04,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const sectionRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // ─── Scroll-driven animations ──────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.4]);
  const meshScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const particleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // ─── Mouse-tracking parallax ───────────────────────────
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothMouseX = useSpring(mouseX, { damping: 20, stiffness: 150 });
  const smoothMouseY = useSpring(mouseY, { damping: 20, stiffness: 150 });

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  // ─── 3D tilt for profile card ──────────────────────────
  const rotateX = useTransform(smoothMouseY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothMouseX, [0, 1], [-6, 6]);
  const shadowX = useTransform(smoothMouseX, [0, 1], [-20, 20]);
  const shadowY = useTransform(smoothMouseY, [0, 1], [20, -20]);

  // ─── Mesh blob positions driven by mouse ───────────────
  const blob1X = useTransform(smoothMouseX, [0, 1], [-30, 30]);
  const blob1Y = useTransform(smoothMouseY, [0, 1], [-20, 20]);
  const blob2X = useTransform(smoothMouseX, [0, 1], [20, -20]);
  const blob2Y = useTransform(smoothMouseY, [0, 1], [15, -15]);
  const blob3X = useTransform(smoothMouseX, [0, 1], [-15, 15]);
  const blob3Y = useTransform(smoothMouseY, [0, 1], [-10, 10]);

  // ─── Typing effect ─────────────────────────────────────
  const type = useCallback(() => {
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else {
        setTimeout(() => setIsDeleting(true), 2000);
        return;
      }
    } else {
      if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }
    }
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const speed = isDeleting ? 40 : 80;
    const timer = setTimeout(type, speed);
    return () => clearTimeout(timer);
  }, [type, isDeleting]);

  // ─── Advanced particles ────────────────────────────────
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 5 + 1.5,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 8,
    driftX: (Math.random() - 0.5) * 40,
    driftY: (Math.random() - 0.5) * 40,
    hue: Math.random() > 0.5 ? 187 : 198, // cyan / sky blue
  }));

  // Icon badges that orbit the profile
  const orbitBadges = [
    { label: "React", angle: 0, color: "from-neon-cyan to-neon-blue" },
    { label: "Node.js", angle: 120, color: "from-neon-purple to-neon-pink" },
    { label: "MongoDB", angle: 240, color: "from-neon-blue to-neon-purple" },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ─── Animated Gradient Mesh Background (mouse-driven + scroll) ─── */}
      <motion.div className="absolute inset-0 overflow-hidden" style={{ y: bgY, scale: meshScale }}>
        <motion.div
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full"
          style={{
            x: blob1X,
            y: blob1Y,
            background: isLight
              ? "radial-gradient(circle, rgba(6,182,212,0.25) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[30%] right-[-10%] w-[50%] h-[50%] rounded-full"
          style={{
            x: blob2X,
            y: blob2Y,
            background: isLight
              ? "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 0.95, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[30%] w-[40%] h-[40%] rounded-full"
          style={{
            x: blob3X,
            y: blob3Y,
            background: isLight
              ? "radial-gradient(circle, rgba(167,139,250,0.18) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* ─── Advanced Floating Particles (40 particles with drift & hue) ─── */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: particleOpacity }}>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: isLight
                ? `hsla(${p.hue}, 80%, 50%, 0.5)`
                : `hsla(${p.hue}, 80%, 70%, 0.3)`,
              boxShadow: `0 0 ${p.size * 2}px hsla(${p.hue}, 80%, 60%, 0.2)`,
            }}
            animate={{
              y: [0, p.driftY, 0],
              x: [0, p.driftX, 0],
              opacity: [0, 0.9, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* ─── Main Content (scroll-driven parallax) ─── */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* ─── Left Content ─── */}
          <motion.div
            className="flex-1 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
              variants={itemVariants}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-sm text-white/60 font-inter">
                Open to opportunities
              </span>
            </motion.div>

            {/* Heading with character reveal */}
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-outfit leading-[1.05] mb-6"
              variants={itemVariants}
            >
              <span className="text-white">
                <AnimatedHeading text="Hi, I'm " />
              </span>
              <AnimatedHeading text="Jay Avgune" isGradient />
            </motion.h1>

            {/* Animated Role Text with Typing Effect */}
            <motion.div
              className="mb-8 h-14"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg text-white/40 font-inter">I'm a</span>
                <span
                  className="text-2xl md:text-3xl font-bold font-outfit text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(135deg, #06b6d4, #38bdf8)`,
                  }}
                >
                  {displayText}
                </span>
                <motion.span
                  className="w-[3px] h-8 bg-neon-cyan"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed mb-10 font-inter"
              variants={itemVariants}
            >
              I build modern, performant web applications with clean architecture.
              Passionate about crafting exceptional digital experiences that
              make a real impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4"
              variants={itemVariants}
            >
              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-bg font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] active:scale-95 cursor-pointer"
              >
                <span className="relative z-10">Get In Touch</span>
                <FiArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </ScrollLink>

              <a
                href="/Jay_Avgune_Resume.pdf"
                download="Jay_Avgune_Resume.pdf"
                className="group relative inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white rounded-full hover:border-neon-cyan/50 hover:bg-white/5 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <span>Download Resume</span>
                <FiArrowDown className="group-hover:translate-y-1 transition-transform" />
              </a>

              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                className="group inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white rounded-full hover:border-neon-purple/50 hover:bg-white/5 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <span>View Projects</span>
                <FiArrowDown className="group-hover:translate-y-1 transition-transform" />
              </ScrollLink>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4 mt-12"
              variants={itemVariants}
            >
              <span className="text-sm text-white/20 font-inter">Connect</span>
              <div className="w-12 h-[1px] bg-white/10" />
              <div className="flex items-center gap-3">
                {[
                  { icon: <FiGithub size={18} />, href: "https://github.com/jayavgune18" },
                  { icon: <FiLinkedin size={18} />, href: "https://www.linkedin.com/in/jay-avgune-1316b323a/" },
                  { icon: <FiInstagram size={18} />, href: "https://www.instagram.com/jay.avgune" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/40 hover:text-white hover:border-neon-cyan/30 transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ─── Right – Hexagon Portrait + Rotating Rings ─── */}
          <motion.div
            className="flex-shrink-0 flex items-center justify-center"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
          >
            <div className="relative flex items-center justify-center" style={{ width: 380, height: 420 }}>

              {/* ── Outer rotating dashed ring ── */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  width: 370, height: 370,
                  border: "1px dashed rgba(6,182,212,0.25)",
                  top: "50%", left: "50%",
                  translate: "-50% -50%",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* ── Inner rotating solid ring ── */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  width: 310, height: 310,
                  border: "1px solid rgba(99,102,241,0.2)",
                  top: "50%", left: "50%",
                  translate: "-50% -50%",
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />

              {/* ── Spinning conic glow behind hex ── */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  width: 280, height: 280,
                  top: "50%", left: "50%",
                  translate: "-50% -50%",
                  background: "conic-gradient(from 0deg, #06b6d4 0%, transparent 40%, #818cf8 60%, transparent 100%)",
                  filter: "blur(18px)",
                  opacity: 0.35,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />

              {/* ── Hexagon photo frame ── */}
              <div
                className="relative z-10"
                style={{
                  width: 250,
                  height: 250,
                  clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  overflow: "hidden",
                }}
              >
                {/* inner glow border via box shadow workaround */}
                <div
                  style={{
                    position: "absolute", inset: 0,
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    background: "linear-gradient(135deg, rgba(6,182,212,0.3), rgba(99,102,241,0.3))",
                    zIndex: 1,
                  }}
                />
                <img
                  src={profile}
                  alt="Jay Avgune"
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "top",
                    display: "block",
                  }}
                  onError={(e) => { e.target.src = "https://via.placeholder.com/250?text=JA"; }}
                />
                {/* bottom fade */}
                <div
                  style={{
                    position: "absolute", inset: 0, zIndex: 2,
                    background: "linear-gradient(to top, rgba(2,11,18,0.5) 0%, transparent 50%)",
                  }}
                />
              </div>

              {/* ── Dot accent on ring (top) ── */}
              <motion.div
                className="absolute rounded-full z-20"
                style={{
                  width: 10, height: 10,
                  background: "#06b6d4",
                  boxShadow: "0 0 12px 4px rgba(6,182,212,0.6)",
                  top: "50%", left: "50%",
                  transformOrigin: "0 0",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                // position on the spinning ring radius ~155px
              >
                <div style={{ position: "absolute", top: "-155px", left: "-5px", width: 10, height: 10, borderRadius: "50%", background: "#06b6d4", boxShadow: "0 0 10px 3px rgba(6,182,212,0.7)" }} />
              </motion.div>

              {/* ── Dot accent on ring (bottom) ── */}
              <motion.div
                className="absolute rounded-full z-20"
                style={{ top: "50%", left: "50%", transformOrigin: "0 0" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              >
                <div style={{ position: "absolute", top: "-130px", left: "-4px", width: 8, height: 8, borderRadius: "50%", background: "#818cf8", boxShadow: "0 0 10px 3px rgba(129,140,248,0.7)" }} />
              </motion.div>

              {/* ── Floating badge: Tech Stack ── */}
              <motion.div
                className="absolute z-30 px-3 py-2 rounded-xl backdrop-blur-sm"
                style={{
                  top: 30, right: 10,
                  background: "rgba(6,182,212,0.1)",
                  border: "1px solid rgba(6,182,212,0.3)",
                  boxShadow: "0 4px 16px rgba(6,182,212,0.15)",
                }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-[10px] text-white/40 font-inter uppercase tracking-widest">Stack</p>
                <p className="text-sm font-bold text-white font-outfit">MERN</p>
              </motion.div>

              {/* ── Floating badge: Projects ── */}
              <motion.div
                className="absolute z-30 px-3 py-2 rounded-xl backdrop-blur-sm"
                style={{
                  bottom: 50, left: 5,
                  background: "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.3)",
                  boxShadow: "0 4px 16px rgba(99,102,241,0.15)",
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <p className="text-[10px] text-white/40 font-inter uppercase tracking-widest">Projects</p>
                <p className="text-sm font-bold text-white font-outfit">4+</p>
              </motion.div>

              {/* ── Floating badge: Status ── */}
              <motion.div
                className="absolute z-30 bottom-28 right-4 flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-sm"
                style={{
                  background: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(16,185,129,0.3)",
                }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <p className="text-xs font-bold text-green-400 font-inter">Available</p>
              </motion.div>

              {/* ── Floating code snippet ── */}
              <motion.div
                className="absolute z-30 bottom-16 left-0 px-3 py-2 rounded-lg backdrop-blur-sm font-mono"
                style={{
                  background: "rgba(2,11,18,0.7)",
                  border: "1px solid rgba(6,182,212,0.15)",
                  fontSize: 11,
                  whiteSpace: "nowrap",
                }}
                animate={{ y: [0, -4, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span style={{ color: "#818cf8" }}>const</span>
                <span style={{ color: "#fff" }}> dev </span>
                <span style={{ color: "#06b6d4" }}>= </span>
                <span style={{ color: "#34d399" }}>"Jay"</span>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ─── Scroll Indicator ─── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className={`text-xs ${isLight ? 'text-black/30' : 'text-white/20'} font-inter tracking-widest uppercase`}>
          Scroll
        </span>
        <motion.div
          className={`w-6 h-10 rounded-full ${isLight ? 'border-black/10' : 'border-white/10'} flex items-start justify-center p-1.5`}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}