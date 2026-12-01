import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import audioManager from "../lib/audioManager";

// ─── 3D Laptop Model (Procedural) ──────────────────────
function Laptop({ isHovered, setIsHovered }) {
  const laptopRef = useRef();
  const screenRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (laptopRef.current) {
      // Idle float & slow rotation
      laptopRef.current.position.y = Math.sin(t * 1.5) * 0.1;
      laptopRef.current.rotation.y = Math.sin(t * 0.5) * 0.15;
    }
  });

  return (
    <group
      ref={laptopRef}
      onPointerOver={() => {
        setIsHovered(true);
        audioManager.playHover();
      }}
      onPointerOut={() => setIsHovered(false)}
      onClick={() => audioManager.playClick()}
      position={[0, -0.5, 0]}
    >
      {/* Laptop Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.15, 2.2]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Laptop Keyboard area indent */}
      <mesh position={[0, 0.08, 0.1]} castShadow>
        <boxGeometry args={[2.8, 0.02, 1.2]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.4} />
      </mesh>

      {/* Laptop Trackpad */}
      <mesh position={[0, 0.08, 0.85]}>
        <boxGeometry args={[0.8, 0.01, 0.45]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Screen Hinge + Lid */}
      <group position={[0, 0.08, -1.05]} rotation={[Math.PI / 1.9, 0, 0]}>
        {/* Screen Bezel */}
        <mesh castShadow>
          <boxGeometry args={[3.2, 2.1, 0.1]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Glow Screen Screen */}
        <mesh position={[0, 0, 0.051]}>
          <planeGeometry args={[3.0, 1.9]} />
          <meshBasicMaterial color="#082f49" />
        </mesh>

        {/* Screen Code Lines (Procedural textures) */}
        <mesh position={[0, 0, 0.052]} ref={screenRef}>
          <planeGeometry args={[2.9, 1.8]} />
          <CodeTextureMaterial isHovered={isHovered} />
        </mesh>
      </group>
    </group>
  );
}

// Custom material that creates a matrix / neon code terminal texture programmatically
function CodeTextureMaterial({ isHovered }) {
  const canvas = React.useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    return c;
  }, []);
  
  const textureRef = useRef();
  
  useEffect(() => {
    const ctx = canvas.getContext("2d");
    let offset = 0;
    let animationFrameId;

    const render = () => {
      ctx.fillStyle = "#050a15";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = "bold 16px Courier New, monospace";
      
      const lines = [
        "const developer = {",
        "  name: 'Jay Avgune',",
        "  role: 'Full Stack Engineer',",
        "  skills: ['React', 'Node', 'MongoDB'],",
        "  motto: 'Code is Poetry',",
        "  passion: 'Artificial Intelligence',",
        "};",
        "function reconcile(finance) {",
        "  return fuzzyMatch(finance.txs);",
        "}",
        "// Processing matches...",
        "status: ACTIVE_MATCHING",
        "Levenshtein similarity: 0.98",
        "JaroWinkler score: 0.995",
        "System optimized. Output: OK"
      ];

      ctx.fillStyle = isHovered ? "#22d3ee" : "#06b6d4";
      for (let i = 0; i < lines.length; i++) {
        const y = 35 + i * 32 - offset;
        if (y > 0 && y < canvas.height + 20) {
          ctx.fillText(lines[i], 20, y);
        }
      }

      offset = (offset + (isHovered ? 1.5 : 0.6)) % 480;

      if (textureRef.current) {
        textureRef.current.needsUpdate = true;
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [canvas, isHovered]);

  return (
    <meshBasicMaterial transparent>
      <canvasTexture ref={textureRef} attach="map" args={[canvas]} />
    </meshBasicMaterial>
  );
}

// ─── Floating React Icon (Procedural) ───────────────────
function ReactLogo({ position }) {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.8) * 0.15;
      groupRef.current.rotation.y = t * 0.6;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={[0.4, 0.4, 0.4]}>
      {/* Center Nucleus */}
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
      
      {/* Ring 1 */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.9, 0.05, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
      </mesh>

      {/* Ring 2 */}
      <mesh rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[0.9, 0.05, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
      </mesh>

      {/* Ring 3 */}
      <mesh rotation={[0, -Math.PI / 3, 0]}>
        <torusGeometry args={[0.9, 0.05, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

// ─── Floating Node.js Icon (Procedural) ─────────────────
function NodeLogo({ position }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.cos(t * 1.5) * 0.15;
      meshRef.current.rotation.x = t * 0.4;
      meshRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={[0.3, 0.3, 0.3]}>
      <cylinderGeometry args={[0.8, 0.8, 1, 6]} />
      <meshStandardMaterial color="#22c55e" metalness={0.5} roughness={0.3} wireframe={false} />
    </mesh>
  );
}

// ─── Floating MongoDB Icon (Procedural) ─────────────────
function MongoLogo({ position }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.18;
      meshRef.current.rotation.y = t * 0.8;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={[0.35, 0.35, 0.35]}>
      {/* MongoDB leaf represented as a double cone/pyramid */}
      <mesh position={[0, 0.4, 0]}>
        <coneGeometry args={[0.6, 0.9, 4]} />
        <meshStandardMaterial color="#10b981" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.4, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.6, 0.9, 4]} />
        <meshStandardMaterial color="#059669" metalness={0.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

// ─── Floating AWS Cloud Icon (Procedural) ───────────────
function AwsLogo({ position }) {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.cos(t * 1.3) * 0.12;
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={[0.25, 0.25, 0.25]}>
      {/* Cloud-like spheres cluster */}
      <mesh position={[-0.6, 0, 0]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color="#f97316" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.6, 0, 0]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color="#f97316" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="#ea580c" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.1, 0.2]}>
        <boxGeometry args={[1.6, 0.6, 0.8]} />
        <meshStandardMaterial color="#f97316" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

// ─── Cyber-Particle Field ──────────────────────────────
function ParticleField3D({ count = 120 }) {
  const pointsRef = useRef();
  
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12; // X
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8; // Y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8; // Z
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.05;
      pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#06b6d4"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── Main Scene Controller ─────────────────────────────
function Scene({ mouseX, mouseY, isHovered, setIsHovered }) {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      // Parallax effect responsive to mouse position
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX.current * 0.5, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouseY.current * -0.3, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[-4, 2, -2]} intensity={0.8} color="#7c3aed" />
      <pointLight position={[4, -1, 3]} intensity={1.2} color="#06b6d4" />
      <spotLight
        position={[0, 5, 2]}
        intensity={2.0}
        angle={Math.PI / 4}
        penumbra={0.6}
        color="#06b6d4"
        castShadow
      />
      
      {/* Laptop & floating workspace */}
      <Laptop isHovered={isHovered} setIsHovered={setIsHovered} />

      {/* Floating Orbital Tech Badges */}
      <ReactLogo position={[-2.4, 1.2, 0.5]} />
      <NodeLogo position={[2.2, 1.1, -0.6]} />
      <MongoLogo position={[-1.8, -1.1, 0.8]} />
      <AwsLogo position={[2.0, -1.0, 0.6]} />
      
      {/* Interactive Space Particles */}
      <ParticleField3D />
    </group>
  );
}

export default function DeveloperScene() {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates around center (-0.5 to 0.5)
      mouseX.current = (e.clientX / window.innerWidth) - 0.5;
      mouseY.current = (e.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-full h-full min-h-[350px] lg:min-h-[480px] relative">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0.3, 4.2]} fov={50} />
        <Scene mouseX={mouseX} mouseY={mouseY} isHovered={isHovered} setIsHovered={setIsHovered} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>

      {/* Neon glowing backdrop behind canvas */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[100px] pointer-events-none transition-all duration-700 -z-10 ${
        isHovered ? "bg-neon-cyan/20 scale-125" : "bg-neon-cyan/8"
      }`} />
    </div>
  );
}
