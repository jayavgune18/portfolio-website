import { useState, useEffect, useRef } from "react";
import { FiVolume2, FiVolumeX, FiMusic, FiVolume } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import audioManager from "../lib/audioManager";

export default function AudioControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(audioManager.isMuted);
  const [volume, setVolume] = useState(audioManager.volume);
  const [showSlider, setShowSlider] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    // Start ambient audio on first user interaction
    const handleFirstInteraction = () => {
      if (hasInteracted) return;
      setHasInteracted(true);
      
      // Start the audio engine
      audioManager.init();
      if (!audioManager.isMuted) {
        audioManager.startAmbient();
        setIsPlaying(true);
      }
      
      // Remove listeners
      removeListeners();
    };

    const addListeners = () => {
      window.addEventListener("click", handleFirstInteraction, { passive: true });
      window.addEventListener("keydown", handleFirstInteraction, { passive: true });
      window.addEventListener("scroll", handleFirstInteraction, { passive: true });
      window.addEventListener("touchstart", handleFirstInteraction, { passive: true });
    };

    const removeListeners = () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    addListeners();
    return () => removeListeners();
  }, [hasInteracted]);

  const togglePlay = () => {
    audioManager.playClick();
    if (isPlaying) {
      audioManager.stopAmbient();
      setIsPlaying(false);
    } else {
      audioManager.startAmbient();
      setIsPlaying(true);
      if (isMuted) {
        audioManager.setMute(false);
        setIsMuted(false);
      }
    }
  };

  const toggleMute = () => {
    audioManager.playClick();
    const newMute = !isMuted;
    audioManager.setMute(newMute);
    setIsMuted(newMute);
    if (!newMute && !isPlaying) {
      audioManager.startAmbient();
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    audioManager.setVolume(newVol);
    setVolume(newVol);
    if (isMuted && newVol > 0) {
      audioManager.setMute(false);
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2">
      <motion.div
        className="glass-panel flex items-center gap-3 px-3 py-2 rounded-full border border-white/10 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1 }}
        onMouseEnter={() => setShowSlider(true)}
        onMouseLeave={() => setShowSlider(false)}
      >
        {/* Ambient music play/pause status icon */}
        <button
          onClick={togglePlay}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            isPlaying && !isMuted
              ? "bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 text-neon-cyan border border-neon-cyan/30"
              : "text-white/40 hover:text-white"
          }`}
          aria-label="Toggle Music"
        >
          <motion.div
            animate={isPlaying && !isMuted ? { rotate: 360 } : {}}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <FiMusic size={16} />
          </motion.div>
        </button>

        {/* Dynamic visualizer representation */}
        <div className="flex items-end gap-[3px] h-3 w-5">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-[3px] bg-neon-cyan rounded-full"
              initial={{ height: "20%" }}
              animate={
                isPlaying && !isMuted
                  ? { height: ["20%", "100%", "40%", "80%", "20%"] }
                  : { height: "20%" }
              }
              transition={{
                duration: 0.8 + i * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Mute/Unmute */}
        <button
          onClick={toggleMute}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-all"
          aria-label="Toggle Mute"
        >
          {isMuted ? <FiVolumeX size={16} /> : volume > 0.5 ? <FiVolume2 size={16} /> : <FiVolume size={16} />}
        </button>

        {/* Volume Slider popup */}
        <AnimatePresence>
          {showSlider && (
            <motion.div
              className="flex items-center"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 80, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
