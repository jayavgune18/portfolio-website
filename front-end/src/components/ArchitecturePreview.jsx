import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFileText, FiDatabase, FiCpu, FiCheckSquare, FiAlertCircle } from "react-icons/fi";

const nodes = [
  {
    id: "inputs",
    title: "Data Inputs",
    subtitle: "Bank Statements, PDFs, Excel sheets",
    x: 80, y: 150,
    icon: <FiFileText size={20} />,
    color: "#06b6d4"
  },
  {
    id: "parser",
    title: "Preprocessing Parser",
    subtitle: "Lexical normalizations & cleaning",
    x: 260, y: 150,
    icon: <FiCpu size={20} />,
    color: "#3b82f6"
  },
  {
    id: "engine",
    title: "Fuzzy Match Engine",
    subtitle: "Levenshtein, Jaro-Winkler, N-Grams",
    x: 460, y: 150,
    icon: <FiCpu size={20} />,
    color: "#a855f7"
  },
  {
    id: "validator",
    title: "Reconciliation Validator",
    subtitle: "Fraud detection & RBAC verification",
    x: 660, y: 150,
    icon: <FiCheckSquare size={20} />,
    color: "#10b981"
  },
  {
    id: "output",
    title: "DB & Reports",
    subtitle: "MongoDB update + PDF summary",
    x: 840, y: 150,
    icon: <FiDatabase size={20} />,
    color: "#ec4899"
  }
];

export default function ArchitecturePreview() {
  const [selectedNode, setSelectedNode] = useState(nodes[2]); // Default matching engine

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden">
      {/* Glow Backdrop */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[100px] pointer-events-none transition-all duration-500 -z-10"
        style={{ background: `radial-gradient(circle, ${selectedNode.color}20, transparent 70%)` }}
      />

      <h4 className="text-lg font-bold font-outfit text-white mb-6 flex items-center gap-2">
        <FiCpu className="text-neon-cyan" />
        AI System Architecture Walkthrough
      </h4>

      {/* SVG Container */}
      <div className="overflow-x-auto pb-4 scrollbar-thin">
        <div className="min-w-[920px] relative h-[280px]">
          <svg className="w-full h-full" viewBox="0 0 920 280">
            <defs>
              {/* Drop Shadow filter for glow effects */}
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Connection Lines (Gray static line + animated glow pulse) */}
            {nodes.map((node, i) => {
              if (i === nodes.length - 1) return null;
              const nextNode = nodes[i + 1];
              const pathId = `path-${node.id}`;
              const d = `M ${node.x} ${node.y} L ${nextNode.x} ${nextNode.y}`;
              
              return (
                <g key={pathId}>
                  {/* Static connector line */}
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="4"
                  />
                  {/* Pulsing overlay line */}
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={node.color}
                    strokeWidth="3"
                    strokeDasharray="15 45"
                    animate={{ strokeDashoffset: [-60, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{ filter: "url(#glow)" }}
                  />
                </g>
              );
            })}

            {/* Interactive Nodes */}
            {nodes.map((node) => {
              const isSelected = selectedNode.id === node.id;
              
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className="cursor-pointer group"
                >
                  {/* Pulsing ring around selected node */}
                  {isSelected && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="32"
                      fill="none"
                      stroke={node.color}
                      strokeWidth="2"
                      animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}

                  {/* Outer circle badge */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="24"
                    fill="#0d1530"
                    stroke={isSelected ? node.color : "rgba(255,255,255,0.1)"}
                    strokeWidth="2"
                    className="transition-all duration-300 group-hover:stroke-white"
                    style={isSelected ? { filter: "url(#glow)" } : {}}
                  />

                  {/* Icon centering */}
                  <foreignObject
                    x={node.x - 10}
                    y={node.y - 10}
                    width="20"
                    height="20"
                    className="pointer-events-none"
                    style={{ color: isSelected ? node.color : "#94a3b8" }}
                  >
                    <div className="flex items-center justify-center">
                      {node.icon}
                    </div>
                  </foreignObject>

                  {/* Node label */}
                  <text
                    x={node.x}
                    y={node.y + 42}
                    textAnchor="middle"
                    fill={isSelected ? "#ffffff" : "#94a3b8"}
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="Outfit, sans-serif"
                    className="transition-all duration-300"
                  >
                    {node.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Node Detail Display Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          className="mt-6 p-4 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div>
            <h5 className="text-white font-bold font-outfit text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedNode.color }} />
              {selectedNode.title}
            </h5>
            <p className="text-xs text-white/50 font-inter mt-1">
              {selectedNode.subtitle}
            </p>
          </div>

          <div className="text-xs text-white/40 font-inter bg-white/[0.04] p-2.5 rounded-lg border border-white/5 max-w-md">
            {selectedNode.id === "inputs" && "Supports uploading dual transactional datasets simultaneously. Parses CSV, XLSX, and raw transaction streams."}
            {selectedNode.id === "parser" && "Normalizes key field values (amounts, dates, descriptions) using regex patterns and standardizes column schemas."}
            {selectedNode.id === "engine" && "Triggers similarity scans: Levenshtein distance compares text descriptions, Jaro-Winkler checks transpositions, and N-Grams match key attributes."}
            {selectedNode.id === "validator" && "Identifies double entries or outlier transactions. Strict Role-Based Access Control ensures matching audits require authorization."}
            {selectedNode.id === "output" && "Commit records to MongoDB cluster. Auto-generates audit PDF sheets highlighting unmatched transactions and fraud vectors."}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
