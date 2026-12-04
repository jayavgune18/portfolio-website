import { useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { FiDownload, FiBriefcase } from "react-icons/fi";
import profile from "../assets/profile.png";

const leftContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);

  // Subtle scroll parallax for oversized background typography & portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  // Subtle mouse parallax
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 120 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 120 });

  const bgTextX = useTransform(smoothX, [0, 1], [16, -16]);
  const bgTextY = useTransform(smoothY, [0, 1], [10, -10]);
  const portraitX = useTransform(smoothX, [0, 1], [-8, 8]);

  const handleMouseMove = useCallback(
    (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    },
    [mouseX, mouseY]
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#02060B]"
    >
      {/* ─── Subtle Blue Cinematic Radial Spotlight Behind Portrait ─── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 46% 58% at 50% 48%, rgba(8, 102, 255, 0.16), rgba(0, 229, 255, 0.04) 45%, transparent 72%)",
        }}
      />

      {/* ─── Oversized Background Typography: PORTFOLIO ─── */}
      <motion.div
        className="absolute inset-x-0 top-[39%] sm:top-[42%] -translate-y-1/2 flex items-center justify-center pointer-events-none select-none z-[1] overflow-hidden"
        style={{ x: bgTextX, y: watermarkY }}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="font-outfit font-black uppercase whitespace-nowrap leading-none tracking-[0.03em]"
          style={{
            y: bgTextY,
            fontSize: "clamp(4.2rem, 15.2vw, 14.5rem)",
            color: "rgba(255, 255, 255, 0.055)",
          }}
        >
          PORTFOLIO
        </motion.span>
      </motion.div>

      {/* ─── Center Portrait Cutout (desktop: anchored bottom-center behind foreground text) ─── */}
      <motion.div
        className="hidden lg:flex absolute bottom-0 left-1/2 -translate-x-1/2 z-[2] pointer-events-none items-end justify-center w-full max-w-[680px]"
        style={{ x: portraitX, y: portraitY, opacity: heroOpacity }}
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="relative flex justify-center items-end"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Soft breathing blue rim/backlight aura */}
          <motion.div
            className="absolute bottom-[18%] w-[360px] h-[360px] rounded-full blur-[90px] pointer-events-none"
            animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background:
                "radial-gradient(circle, rgba(8,102,255,0.3), rgba(0,229,255,0.1) 55%, transparent 75%)",
            }}
          />

          <img
            src={profile}
            alt="Jay Avgune - Full Stack Developer"
            className="relative h-[82vh] max-h-[780px] min-h-[540px] w-auto object-contain object-bottom select-none"
            style={{
              filter:
                "drop-shadow(0 0 36px rgba(8,102,255,0.22)) brightness(0.95) contrast(1.06)",
            }}
          />

          {/* Seamless bottom fade into background */}
          <div
            className="absolute inset-x-0 bottom-0 h-[38%] pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, #02060B 0%, rgba(2,6,11,0.9) 28%, rgba(2,6,11,0.4) 62%, transparent 100%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* ─── Foreground Grid (Left Intro | Center Space | Right Role) ─── */}
      <motion.div
        className="relative z-[3] max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full pt-24 pb-24 lg:py-0"
        style={{ opacity: heroOpacity }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4 lg:min-h-screen">
          {/* ─── Left Column: Introduction ─── */}
          <motion.div
            className="lg:col-span-5 text-left"
            variants={leftContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              className="text-2xl sm:text-3xl md:text-[34px] font-outfit tracking-tight mb-1"
            >
              <span className="font-bold text-white">Hi </span>
              <span className="font-light text-white/90">I&apos;m</span>
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-outfit tracking-tight leading-[0.98] mb-5"
            >
              <span
                className="block text-5xl sm:text-6xl md:text-[74px] font-extrabold text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(135deg, #2B8CFF 0%, #0866FF 100%)",
                  filter: "drop-shadow(0 0 22px rgba(8, 102, 255, 0.25))",
                }}
              >
                JAY
              </span>
              <span className="block text-4xl sm:text-5xl md:text-[62px] font-bold text-white mt-0.5">
                AVGUNE
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-xs sm:text-[13px] md:text-sm max-w-[360px] leading-relaxed mb-7 font-inter text-[#A0AAB8]"
            >
              I&apos;m a Full Stack Developer passionate about building modern,
              scalable, and user-friendly web applications. I specialize in
              developing complete web solutions using the MERN stack.
            </motion.p>

            {/* Two Rounded Dark CTA Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="/Jay_Avgune_Resume.pdf"
                download="Jay_Avgune_Resume.pdf"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-[13px] font-medium font-inter transition-all duration-300 backdrop-blur-md active:scale-95 bg-white/[0.03] border border-white/15 text-white hover:border-[#0866FF]/70 hover:bg-[#0866FF]/10 hover:shadow-[0_0_24px_rgba(8,102,255,0.3)]"
              >
                <FiDownload className="w-3.5 h-3.5 text-white/80 group-hover:text-[#00E5FF] group-hover:translate-y-0.5 transition-all" />
                <span>Download Resume</span>
              </a>

              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                offset={-72}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-[13px] font-medium font-inter transition-all duration-300 backdrop-blur-md cursor-pointer active:scale-95 bg-white/[0.03] border border-white/15 text-white hover:border-[#0866FF]/70 hover:bg-[#0866FF]/10 hover:shadow-[0_0_24px_rgba(8,102,255,0.3)]"
              >
                <FiBriefcase className="w-3.5 h-3.5 text-white/80 group-hover:text-[#00E5FF] transition-colors" />
                <span>View Projects</span>
              </ScrollLink>
            </motion.div>
          </motion.div>

          {/* ─── Mobile / Tablet Portrait (shown inline below intro on < lg) ─── */}
          <motion.div
            className="flex lg:hidden relative justify-center items-end my-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="relative flex justify-center">
              <img
                src={profile}
                alt="Jay Avgune - Full Stack Developer"
                className="h-[360px] sm:h-[430px] w-auto object-contain object-bottom select-none"
                style={{
                  filter:
                    "drop-shadow(0 0 28px rgba(8,102,255,0.24)) brightness(0.95) contrast(1.06)",
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[35%] pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, #02060B 0%, rgba(2,6,11,0.88) 35%, transparent 100%)",
                }}
              />
            </div>
          </motion.div>

          {/* ─── Center Spacer on Desktop ─── */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* ─── Right Column: Professional Role ─── */}
          <motion.div
            className="lg:col-span-4 text-left lg:text-right lg:mt-36"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm md:text-base font-outfit font-bold uppercase tracking-[0.22em] mb-1.5"
              style={{ color: "#2563EB" }}
            >
              MERN STACK
            </motion.p>
            <h2 className="font-outfit font-extrabold uppercase tracking-tight leading-[0.95] text-white text-3xl sm:text-4xl md:text-[44px] xl:text-[50px]">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              >
                FULL STACK
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              >
                DEVELOPER
              </motion.span>
            </h2>
          </motion.div>
        </div>
      </motion.div>

      {/* ─── Bottom Center: Scroll Down Indicator ─── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[4]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
      >
        <ScrollLink
          to="about"
          smooth={true}
          duration={500}
          offset={-72}
          className="flex flex-col items-center gap-2 cursor-pointer group"
        >
          <div className="w-[22px] h-[34px] rounded-full border flex justify-center pt-1.5 transition-colors border-white/40 group-hover:border-[#00E5FF]">
            <motion.span
              className="w-[3px] h-[6px] rounded-full bg-white"
              animate={{ y: [0, 8, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <span className="text-[10px] font-inter font-medium tracking-[0.28em] uppercase transition-colors text-white/55 group-hover:text-white">
            SCROLL DOWN
          </span>
        </ScrollLink>
      </motion.div>

      {/* Smooth edge transition at bottom of hero into page body */}
      <div
        className="absolute inset-x-0 bottom-0 h-12 pointer-events-none z-[3]"
        style={{
          background: "linear-gradient(to bottom, transparent, #02060B)",
        }}
      />
    </section>
  );
}
