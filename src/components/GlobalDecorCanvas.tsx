"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { Float } from "@react-three/drei";

type DecorMeshProps = {
  position: [number, number, number];
  rotation: [number, number, number];
};

function SimpleAlmond({ position, rotation }: DecorMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(1, 16, 16);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      v.x *= 0.65;
      v.z *= 0.4;
      if (v.y > 0) {
        v.x *= 1 - v.y * 0.4;
        v.z *= 1 - v.y * 0.4;
      }
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
      meshRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={0.4} geometry={geometry}>
        <meshStandardMaterial color="#8B5A2B" roughness={0.8} opacity={0.15} transparent />
      </mesh>
    </Float>
  );
}

function SimpleCashew({ position, rotation }: DecorMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.5, 0.8, 0),
      new THREE.Vector3(0.5, 0.5, 0),
      new THREE.Vector3(0.7, -0.2, 0),
      new THREE.Vector3(0.3, -0.7, 0)
    ], false);
    return new THREE.TubeGeometry(curve, 16, 0.35, 8, false);
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * 0.04;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={0.5} geometry={geometry}>
        <meshStandardMaterial color="#F5ECCF" roughness={0.8} opacity={0.15} transparent />
      </mesh>
    </Float>
  );
}

export default function GlobalDecorCanvas() {
  const prefersReducedMotion = useReducedMotion();
  
  // If reduced motion is preferred, don't render the decorative 3D overlay.
  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 5, 2]} intensity={1} color="#FFF8E7" />
        
        {/* Top left cashew */}
        <SimpleCashew position={[-3.5, 2, -2]} rotation={[0.5, 0.2, 0]} />
        
        {/* Bottom right almond */}
        <SimpleAlmond position={[3.5, -2, -2]} rotation={[0.2, -0.5, 0.3]} />
      </Canvas>
    </div>
  );
}
