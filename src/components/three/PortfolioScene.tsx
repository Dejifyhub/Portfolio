"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

function Box({ position, scale, color, radius = 0.08 }: { position: [number, number, number]; scale: [number, number, number]; color: string; radius?: number }) {
  return (
    <RoundedBox position={position} args={scale} radius={radius} smoothness={4}>
      <meshStandardMaterial color={color} roughness={0.28} metalness={0.55} />
    </RoundedBox>
  );
}

function Workstation({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<Group>(null);
  const fan = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return;
    const x = (state.pointer.x * 0.12) + (hovered ? 0.03 : 0);
    const y = state.pointer.y * 0.08;
    group.current.rotation.y += (x - group.current.rotation.y) * 0.025;
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.025;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.035;
    if (fan.current) fan.current.rotation.z -= delta * 2.4;
  });

  return (
    <group ref={group} position={[0, -0.15, 0]} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* desk */}
      <Box position={[0, -1.25, 0]} scale={[5.8, 0.14, 2.15]} color="#151526" radius={0.06} />
      <Box position={[-2.48, -2.18, 0]} scale={[0.14, 1.8, 1.35]} color="#11111d" />
      <Box position={[2.48, -2.18, 0]} scale={[0.14, 1.8, 1.35]} color="#11111d" />
      {/* monitor */}
      <Box position={[0, 0.15, -0.18]} scale={[3.5, 2.12, 0.16]} color="#11111d" radius={0.12} />
      <Box position={[0, 0.15, -0.095]} scale={[3.28, 1.9, 0.025]} color="#090a16" radius={0.08} />
      <Box position={[0, -1.02, -0.08]} scale={[0.16, 0.72, 0.16]} color="#171725" />
      <Box position={[0, -1.31, -0.1]} scale={[1.05, 0.08, 0.55]} color="#1a1a29" />
      {/* code editor */}
      {[
        [-1.32, 0.82, 0.7], [-1.32, 0.55, 1.5], [-1.32, 0.28, 1.1],
        [-1.32, 0.01, 1.8], [-1.32, -0.26, 1.25], [-1.32, -0.53, 1.55],
      ].map((line, i) => (
        <mesh key={i} position={[line[0] + line[2] / 2 - 0.15, line[1], -0.07]}>
          <planeGeometry args={[line[2] * 0.8, 0.045]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#9655ff" : i % 3 === 1 ? "#5d74d8" : "#85839c"} />
        </mesh>
      ))}
      {/* tower */}
      <Box position={[2.15, -0.42, -0.12]} scale={[1.05, 1.55, 1.25]} color="#11121d" radius={0.1} />
      <Box position={[2.15, -0.42, 0.52]} scale={[0.88, 1.38, 0.03]} color="#17182a" />
      <mesh ref={fan} position={[2.15, -0.08, 0.55]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.28, 0.035, 8, 32]} />
        <meshBasicMaterial color="#9655ff" />
      </mesh>
      <mesh position={[2.15, -0.78, 0.55]}>
        <circleGeometry args={[0.22, 24]} />
        <meshBasicMaterial color="#4936e9" />
      </mesh>
      {/* speakers */}
      <Box position={[-1.95, -0.58, -0.08]} scale={[0.46, 0.95, 0.42]} color="#151521" />
      <Box position={[1.95, -0.58, -0.08]} scale={[0.46, 0.95, 0.42]} color="#151521" />
      {/* keyboard and mouse */}
      <Box position={[0, -1.13, 0.58]} scale={[2.15, 0.09, 0.62]} color="#25263a" radius={0.07} />
      {Array.from({ length: 24 }).map((_, i) => (
        <mesh key={i} position={[-0.92 + (i % 8) * 0.26, -1.075, 0.43 + Math.floor(i / 8) * 0.22]}>
          <boxGeometry args={[0.16, 0.025, 0.13]} />
          <meshStandardMaterial color={i % 7 === 0 ? "#9655ff" : "#aaa9bb"} roughness={0.4} />
        </mesh>
      ))}
      <Box position={[1.45, -1.1, 0.58]} scale={[0.42, 0.12, 0.68]} color="#292a3d" radius={0.18} />
      <Box position={[0, -1.19, 0.58]} scale={[3.5, 0.018, 1.18]} color="#4936e9" radius={0.03} />
    </group>
  );
}

function supportsWorkstationCanvas() {
  try {
    const lowPower = window.innerWidth < 720 ||
      (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2);
    if (lowPower) return false;
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function PortfolioScene() {
  const reduceMotion = useReducedMotionPreference();
  const [supported, setSupported] = useState(supportsWorkstationCanvas);

  useEffect(() => {
    function updateSupport() {
      setSupported(supportsWorkstationCanvas());
    }

    window.addEventListener("resize", updateSupport, { passive: true });
    return () => window.removeEventListener("resize", updateSupport);
  }, []);

  if (supported === false) {
    return (
      <div className="scene-fallback" role="img" aria-label="Illustrative developer workstation preview">
        <div className="fallback-workstation" aria-hidden="true">
          <div className="fallback-monitor">
            <div className="fallback-screen"><i /><i /><i /><i /></div>
          </div>
          <div className="fallback-stand" />
          <div className="fallback-desk" />
          <div className="fallback-keyboard" />
        </div>
        <span className="fallback-caption">A focused space for building thoughtful software</span>
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0.4, 7.2], fov: 38 }}
      dpr={[1, 1.25]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#cfc6ff" />
      <pointLight position={[-4, 1, 3]} intensity={8} distance={8} color="#9655ff" />
      <pointLight position={[4, -1, 3]} intensity={5} distance={7} color="#4936e9" />
      <Workstation reduceMotion={reduceMotion} />
    </Canvas>
  );
}
