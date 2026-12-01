import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiVolume2, FiVolumeX, FiMic, FiX } from "react-icons/fi";

const INTRO_TEXT =
  "Hi, I'm Jay, a Full Stack Developer. I build modern, scalable web applications using React, Node.js, Express, and MongoDB. Welcome to my portfolio!";

export default function VoiceIntro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const speechSynthesisRef = useRef(null);
  const isPlayingRef = useRef(false);

  // Speech synthesis availability check
  const isSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  // Get speech synthesis instance
  useEffect(() => {
    if (isSupported) {
      speechSynthesisRef.current = window.speechSynthesis;
    }
    return () => {
      if (speechSynthesisRef.current) {
        speechSynthesisRef.current.cancel();
      }
    };
  }, [isSupported]);

  const speakIntro = useCallback(() => {
    const synth = speechSynthesisRef.current;
    if (!synth) return;

    // Cancel any existing speech
    synth.cancel();

    // Create new utterance
    const utterance = new SpeechSynthesisUtterance(INTRO_TEXT);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to pick an English voice if available
    const voices = synth.getVoices();
    const englishVoice =
      voices.find((v) => v.lang.startsWith("en-US")) ||
      voices.find((v) => v.lang.startsWith("en-GB")) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setShowToast(true);
      isPlayingRef.current = true;
      setDismissed(true);
      setShowPrompt(false);
      try {
        sessionStorage.setItem("voice_intro_played", "true");
      } catch {
        // ignore storage errors
      }
    };
    utterance.onend = () => {
      setIsPlaying(false);
      setShowToast(false);
      isPlayingRef.current = false;
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setShowToast(false);
      isPlayingRef.current = false;
    };

    synth.speak(utterance);
  }, []);

  const stopIntro = useCallback(() => {
    const synth = speechSynthesisRef.current;
    if (synth) synth.cancel();
    setIsPlaying(false);
    setShowToast(false);
    isPlayingRef.current = false;
  }, []);

  const handlePlay = useCallback(() => {
    speakIntro();
    setShowPrompt(false);
    setDismissed(true);
    sessionStorage.setItem("voice_intro_played", "true");
  }, [speakIntro]);

  const handleDismiss = useCallback(() => {
    stopIntro();
    setShowPrompt(false);
    setDismissed(true);
    sessionStorage.setItem("voice_intro_played", "true");
  }, [stopIntro]);

  // Voice loading workaround (Chrome loads voices async)
  useEffect(() => {
    if (!isSupported) return;
    const synth = speechSynthesisRef.current;
    if (!synth) return;
    const loadVoices = () => synth.getVoices();
    loadVoices();
    synth.onvoiceschanged = loadVoices;
    return () => {
      synth.onvoiceschanged = null;
    };
  }, [isSupported]);

  // On first visit, attempt to auto-play the intro, then show prompt if blocked
  useEffect(() => {
    if (!isSupported) return;

    let hasPlayed = false;
    try {
      hasPlayed = sessionStorage.getItem("voice_intro_played") === "true";
    } catch {
      // sessionStorage might be unavailable in some privacy modes
    }

    if (hasPlayed) {
      setDismissed(true);
      return;
    }

    // Try to auto-play after a short delay (speechSynthesis doesn't strictly
    // require a user gesture, though some browsers may block until interaction)
    const playTimer = setTimeout(() => {
      speakIntro();
    }, 800);

    // Show a fallback prompt bubble if speech doesn't start
    const promptTimer = setTimeout(() => {
      // Only show prompt if not playing yet
      if (!isPlayingRef.current) {
        setShowPrompt(true);
      }
    }, 2500);

    return () => {
      clearTimeout(playTimer);
      clearTimeout(promptTimer);
    };
  }, [isSupported, speakIntro]);

  if (!isSupported || (dismissed && !isPlaying && !showToast)) return null;

  return (
    <>
      {/* Prompt bubble — bottom-right above BackToTop */}
      <AnimatePresence>
        {showPrompt && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 max-w-xs"
          >
            <div className="glass-panel p-4 rounded-2xl border border-white/10 shadow-[0_8px_40px_rgba(6,182,212,0.15)] backdrop-blur-xl">
              <div className="flex items-start gap-3">
                <motion.div
                  animate={isPlaying ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 1.5, repeat: isPlaying ? Infinity : 0 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center text-dark-bg shrink-0"
                >
                  {isPlaying ? <FiVolume2 size={18} /> : <FiMic size={18} />}
                </motion.div>
                <div className="flex-1">
                  <p className="text-white text-xs font-medium font-inter mb-1.5">
                    🔊 Want to hear my intro?
                  </p>
                  <p className="text-white/40 text-xs font-light font-inter leading-relaxed mb-3">
                    A quick voice introduction about me and my work.
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={handlePlay}
                      disabled={isPlaying}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-neon-cyan to-dark-blue text-dark-bg text-xs font-bold font-inter hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <FiVolume2 size={14} className="animate-pulse" />
                          Playing...
                        </>
                      ) : (
                        <>
                          <FiMic size={14} />
                          Play Intro
                        </>
                      )}
                    </button>
                    {isPlaying && (
                      <button
                        onClick={stopIntro}
                        className="px-3 py-1.5 rounded-full border border-white/10 text-white/60 text-xs font-medium hover:text-white hover:border-white/30 transition-all cursor-pointer"
                      >
                        Stop
                      </button>
                    )}
                    <button
                      onClick={handleDismiss}
                      className="px-3 py-1.5 rounded-full border border-white/10 text-white/40 text-xs font-medium hover:text-white hover:border-white/30 transition-all cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio waveform is playing toast — bottom-left above audio controls */}
      <AnimatePresence>
        {showToast && isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 left-6 z-50"
          >
            <div className="glass-panel flex items-center gap-3 px-4 py-3 rounded-full border border-neon-cyan/30 shadow-[0_8px_30px_rgba(6,182,212,0.2)] backdrop-blur-xl">
              {/* Equalizer animation */}
              <div className="flex items-end gap-[3px] h-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.span
                    key={i}
                    className="w-[3px] rounded-full bg-neon-cyan"
                    animate={{ height: ["30%", "100%", "40%", "80%", "30%"] }}
                    transition={{
                      duration: 0.7 + i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
              <div>
                <p className="text-white text-xs font-medium font-inter">
                  Playing intro...
                </p>
                <p className="text-white/40 text-[10px] font-light font-inter">
                  {INTRO_TEXT.slice(0, 50)}...
                </p>
              </div>
              <button
                onClick={stopIntro}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                aria-label="Stop voice intro"
              >
                <FiX size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating voice intro button — bottom-right above BackToTop */}
      <AnimatePresence>
        {!showPrompt && !dismissed && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={isPlaying ? stopIntro : speakIntro}
            aria-label={isPlaying ? "Stop voice intro" : "Play voice intro"}
            className={`fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full glass-panel flex items-center justify-center cursor-pointer transition-all ${
              isPlaying
                ? "text-neon-cyan border-neon-cyan/40 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                : "text-white/60 hover:text-white hover:border-dark-blue/40"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isPlaying ? <FiVolumeX size={20} /> : <FiVolume2 size={20} />}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}