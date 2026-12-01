import React from "react";
import { motion } from "framer-motion";
import { FiX, FiGithub, FiExternalLink, FiCpu, FiShield, FiFileText, FiAward } from "react-icons/fi";
import ArchitecturePreview from "./ArchitecturePreview";
import audioManager from "../lib/audioManager";

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-dark-bg/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => {
          audioManager.playClick();
          onClose();
        }}
      />

      {/* Modal Container */}
      <motion.div
        className="relative w-full max-w-4xl max-h-[90vh] glass-panel border border-white/10 rounded-2xl overflow-y-auto z-10 shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col scrollbar-thin"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 250 }}
      >
        {/* Header bar */}
        <div className="sticky top-0 bg-dark-bg/40 backdrop-blur-md p-6 border-b border-white/5 flex items-center justify-between z-20">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-neon-cyan px-2.5 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20">
              {project.category}
            </span>
            <h3 className="text-2xl font-bold font-outfit text-white mt-3">
              {project.title}
            </h3>
          </div>
          <button
            onClick={() => {
              audioManager.playClick();
              onClose();
            }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-all"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Modal content body */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Hero Banner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative h-60 rounded-xl overflow-hidden border border-white/5 shadow-inner">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
            </div>

            {/* Metrics Checklist */}
            <div className="glass-panel p-5 rounded-xl border border-white/5 space-y-4 flex flex-col justify-center">
              <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest font-inter">System Performance</h4>
              
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan">
                  <FiCpu size={16} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-outfit">Fuzzy Similarity</div>
                  <div className="text-xs text-white/40 font-inter">&gt; 98% matching accuracy</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neon-purple/10 flex items-center justify-center text-neon-purple">
                  <FiShield size={16} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-outfit">Audit Compliance</div>
                  <div className="text-xs text-white/40 font-inter">JWT & RBAC session logs</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neon-pink/10 flex items-center justify-center text-neon-pink">
                  <FiFileText size={16} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-outfit">Output Report</div>
                  <div className="text-xs text-white/40 font-inter">Automated XLS / PDF sheets</div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Detailed Description */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold font-outfit text-white">System Overview</h4>
            <p className="text-white/60 text-sm leading-relaxed font-inter">
              This system solves manual financial accounting overheads by automating the match processes of transaction sheets.
              Leveraging string comparison algorithms (Levenshtein Distance, Jaro-Winkler, and N-Gram Similarity matrices), the matching engine
              detects and flags discrepancies between company sales ledgers and banking statements instantly.
            </p>
            <p className="text-white/60 text-sm leading-relaxed font-inter">
              Designed with security in mind, the platform provides clear verification pathways for financial administrators, log security audits,
              and allows generation of verified report summaries in PDF formats.
            </p>
          </div>

          {/* Interactive Flow Diagram */}
          <ArchitecturePreview />

          {/* Tech stack badge list */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/40 font-inter">Technology Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold rounded-lg bg-white/[0.04] border border-white/5 text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Technical highlights */}
          <div className="space-y-3">
            <h4 className="text-lg font-bold font-outfit text-white">Key Features</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-white/60 font-inter">
              {project.features.map((feat, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-neon-cyan/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-neon-cyan">
                    <FiAward size={12} />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Button Footer bar */}
        <div className="sticky bottom-0 bg-dark-bg/60 backdrop-blur-md p-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 z-20">
          <div className="text-xs text-white/30 font-inter">
            Click outside or use ESC to exit
          </div>
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => audioManager.playClick()}
              onMouseEnter={() => audioManager.playHover()}
              className="flex items-center gap-2 px-5 py-3 text-sm text-white/60 hover:text-white rounded-xl hover:bg-white/5 transition-all border border-white/10 hover:border-white/20"
            >
              <FiGithub size={16} />
              GitHub Repository
            </a>
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                onClick={() => audioManager.playClick()}
                onMouseEnter={() => audioManager.playHover()}
                className="flex items-center gap-2 px-5 py-3 text-sm text-white font-bold rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all active:scale-95"
              >
                <FiExternalLink size={16} />
                Launch Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
