"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

interface NutMeshProps {
  rotation: [number, number, number];
  scale: number;
}

// Global Noise Texture for Materials
function useNoiseTexture() {
  const [texture] = useState(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const imgData = ctx.createImageData(256, 256);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const v = Math.random() * 255;
        imgData.data[i] = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  });
  return texture;
}

// 3D Box Geometry
function WoodenBox({ scrollProgress, prefersReducedMotion }: { scrollProgress?: MotionValue<number>, prefersReducedMotion: boolean }) {
  const lidRef = useRef<THREE.Group>(null);
  const noiseTex = useNoiseTexture();

  const [woodMaterial] = useState(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#5C3A21"),
      roughness: 0.8,
      bumpMap: noiseTex,
      bumpScale: 0.03,
    });
  });

  useFrame(() => {
    if (prefersReducedMotion) {
      if (lidRef.current) lidRef.current.rotation.x = -Math.PI * 0.6;
      return;
    }
    if (scrollProgress && lidRef.current) {
      const p = scrollProgress.get();
      // Lid starts closing when fruits are mostly inside (p > 0.5)
      const clampedP = Math.max(0, Math.min((p - 0.5) * 2, 1));
      const targetRotX = THREE.MathUtils.lerp(-Math.PI * 0.65, 0, clampedP);
      lidRef.current.rotation.x = targetRotX;
    }
  });

  return (
    <group position={[0, -1.8, 0]}>
      {/* Box Base (Hollow) */}
      <mesh position={[0, -1, 0]} receiveShadow material={woodMaterial}>
        <boxGeometry args={[3.2, 0.2, 3.2]} />
      </mesh>
      <mesh position={[-1.5, 0, 0]} receiveShadow material={woodMaterial}>
        <boxGeometry args={[0.2, 2, 3.2]} />
      </mesh>
      <mesh position={[1.5, 0, 0]} receiveShadow material={woodMaterial}>
        <boxGeometry args={[0.2, 2, 3.2]} />
      </mesh>
      <mesh position={[0, 0, 1.5]} receiveShadow material={woodMaterial}>
        <boxGeometry args={[2.8, 2, 0.2]} />
      </mesh>
      <mesh position={[0, 0, -1.5]} receiveShadow material={woodMaterial}>
        <boxGeometry args={[2.8, 2, 0.2]} />
      </mesh>

      {/* Box Lid with Hinge */}
      <group ref={lidRef} position={[0, 1, -1.5]}>
        <mesh position={[0, 0.1, 1.5]} castShadow receiveShadow material={woodMaterial}>
          <boxGeometry args={[3.4, 0.2, 3.4]} />
        </mesh>
        
        {/* Gold Engraving / Motif on Lid */}
        <mesh position={[0, 0.22, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 2.6]} />
          <meshPhysicalMaterial 
            color="#D4AF37" 
            metalness={1} 
            roughness={0.2} 
            transparent 
            opacity={0.85} 
            alphaMap={noiseTex} 
          />
        </mesh>
      </group>
      
      {/* Interior Warm Light */}
      <pointLight position={[0, 0.5, 0]} intensity={2} color="#D4AF37" distance={4} />
    </group>
  );
}

// Cinematic Camera
function CinematicCamera({ scrollProgress, prefersReducedMotion }: { scrollProgress?: MotionValue<number>, prefersReducedMotion: boolean }) {
  const { camera } = useThree();
  
  useFrame(() => {
    if (prefersReducedMotion || !scrollProgress) {
      camera.position.lerp(new THREE.Vector3(0, 1.2, 10), 0.08);
      camera.lookAt(0, -0.9, 0);
      return;
    }
    
    const p = scrollProgress.get();
    
    const targetX = 0;
    const targetY = THREE.MathUtils.lerp(1.2, 3.2, p);
    const targetZ = THREE.MathUtils.lerp(10, 12, p);
    
    camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.1);
    
    const lookAtY = THREE.MathUtils.lerp(-0.9, -1.8, p);
    camera.lookAt(0, lookAtY, 0);
  });
  return null;
}

// Fruit Animation Wrapper
function AnimatedFruit({ 
  scrollProgress, 
  prefersReducedMotion, 
  initialPos, 
  targetPos, 
  children 
}: { 
  scrollProgress?: MotionValue<number>, 
  prefersReducedMotion: boolean,
  initialPos: [number, number, number],
  targetPos: [number, number, number],
  children: React.ReactNode 
}) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Use state to prevent frozen object errors in React 19
  const [initialVec] = useState(() => new THREE.Vector3(...initialPos));
  const [targetVec] = useState(() => new THREE.Vector3(...targetPos));

  useFrame(() => {
    if (prefersReducedMotion || !scrollProgress) {
      if (groupRef.current) groupRef.current.position.lerp(initialVec, 0.05);
      return;
    }
    const p = scrollProgress.get();
    const clampedP = Math.min(p / 0.6, 1);
    
    if (groupRef.current) {
      groupRef.current.position.lerpVectors(initialVec, targetVec, clampedP);
      const s = THREE.MathUtils.lerp(1, 0.6, clampedP);
      groupRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group ref={groupRef} position={initialPos}>
      {children}
    </group>
  );
}

// Existing Geometries
function Almond({ rotation, scale }: NutMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const noiseTex = useNoiseTexture();
  const [geometry] = useState(() => {
    const geo = new THREE.SphereGeometry(1, 32, 32);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (v.y > 0) {
        v.x *= 1 - v.y * 0.4; v.z *= 1 - v.y * 0.4;
      } else {
        v.x *= 1 + v.y * 0.15; v.z *= 1 + v.y * 0.15;
      }
      v.z *= 0.4; v.x *= 0.65;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  });
  useFrame((state, delta) => {
    if (meshRef.current) { meshRef.current.rotation.y += delta * 0.15; meshRef.current.rotation.x += delta * 0.05; }
  });
  return (
    <mesh ref={meshRef} rotation={rotation} scale={scale} geometry={geometry} castShadow>
      <meshPhysicalMaterial color="#8B5A2B" roughness={0.5} metalness={0.05} bumpMap={noiseTex} bumpScale={0.02} clearcoat={0.1} />
    </mesh>
  );
}

function Cashew({ rotation, scale }: NutMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const noiseTex = useNoiseTexture();
  const [geometry] = useState(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.5, 0.8, 0), new THREE.Vector3(0.5, 0.5, 0),
      new THREE.Vector3(0.7, -0.2, 0), new THREE.Vector3(0.3, -0.7, 0),
      new THREE.Vector3(-0.4, -0.6, 0)
    ], false);
    const geo = new THREE.TubeGeometry(curve, 32, 0.35, 16, false);
    const pos = geo.attributes.position; const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i); let taper = 1.0;
      if (u < 0.2) taper = 0.5 + (u / 0.2) * 0.5;
      if (u > 0.8) taper = 0.5 + ((1 - u) / 0.2) * 0.5;
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const t = curve.getPointAt(u);
      v.sub(t).multiplyScalar(taper).add(t);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  });
  useFrame((state, delta) => {
    if (meshRef.current) { meshRef.current.rotation.z += delta * 0.1; meshRef.current.rotation.x += delta * 0.1; }
  });
  return (
    <mesh ref={meshRef} rotation={rotation} scale={scale} geometry={geometry} castShadow>
      <meshPhysicalMaterial color="#F5ECCF" roughness={0.6} metalness={0.02} bumpMap={noiseTex} bumpScale={0.015} clearcoat={0.05} />
    </mesh>
  );
}

function Pistachio({ rotation, scale }: NutMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const noiseTex = useNoiseTexture();
  const [shellGeo] = useState(() => {
    const points = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20; const y = (t - 0.5) * 2; 
      const r = Math.sqrt(1 - y * y) * (1 + 0.15 * y);
      points.push(new THREE.Vector2(r, y));
    }
    const geo = new THREE.LatheGeometry(points, 32, 0, Math.PI);
    const pos = geo.attributes.position;
    for(let i=0; i<pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      v.z *= 0.6; pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  });
  useFrame((state, delta) => {
    if (groupRef.current) { groupRef.current.rotation.y += delta * 0.12; groupRef.current.rotation.z += delta * 0.06; }
  });
  return (
    <group ref={groupRef} rotation={rotation} scale={scale}>
      <mesh position={[-0.15, 0, 0]} rotation={[0, 0, 0.3]} geometry={shellGeo} castShadow>
        <meshPhysicalMaterial color="#E8DFD3" roughness={0.7} metalness={0.02} side={THREE.DoubleSide} bumpMap={noiseTex} bumpScale={0.02} />
      </mesh>
      <mesh position={[0.15, 0, 0]} rotation={[0, Math.PI, -0.3]} geometry={shellGeo} castShadow>
        <meshPhysicalMaterial color="#E8DFD3" roughness={0.7} metalness={0.02} side={THREE.DoubleSide} bumpMap={noiseTex} bumpScale={0.02} />
      </mesh>
      <mesh position={[0, 0.1, 0]} scale={[0.4, 0.7, 0.5]} castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial color="#7D9A6F" roughness={0.4} metalness={0.05} bumpMap={noiseTex} bumpScale={0.01} clearcoat={0.2} />
      </mesh>
    </group>
  );
}

function Cardamom({ rotation, scale }: NutMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const noiseTex = useNoiseTexture();
  const [geometry] = useState(() => {
    const geo = new THREE.CapsuleGeometry(0.5, 1, 32, 32);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const angle = Math.atan2(v.z, v.x);
      const ridge = 1 + 0.08 * Math.sin(angle * 12); 
      v.x *= ridge; v.z *= ridge;
      if (v.y > 0) { v.x *= 1 - v.y * 0.3; v.z *= 1 - v.y * 0.3; } 
      else { v.x *= 1 + v.y * 0.2; v.z *= 1 + v.y * 0.2; }
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  });
  useFrame((state, delta) => {
    if (meshRef.current) { meshRef.current.rotation.y -= delta * 0.2; meshRef.current.rotation.x -= delta * 0.1; }
  });
  return (
    <mesh ref={meshRef} rotation={rotation} scale={scale} geometry={geometry} castShadow>
      <meshPhysicalMaterial color="#8B9A6F" roughness={0.6} metalness={0.05} bumpMap={noiseTex} bumpScale={0.03} clearcoat={0.1} />
    </mesh>
  );
}

interface HeroCanvasProps {
  scrollProgress?: MotionValue<number>;
  prefersReducedMotion?: boolean;
}

export default function HeroCanvas({ scrollProgress, prefersReducedMotion = false }: HeroCanvasProps) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 1.2, 10], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        shadows={false}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 8, 4]} intensity={1.1} color="#FFF8E7" />
        <directionalLight position={[-5, 2, 2]} intensity={0.35} color="#D7CCC8" />
        
        <group position={[0, -0.95, -0.6]} scale={0.56}>
          <WoodenBox scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} />

          {/* Fruits that float down into the box */}
          <AnimatedFruit scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} initialPos={[0, 1.8, 1]} targetPos={[0, -1.8, 0]}>
            <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.35}>
              <Cardamom rotation={[0.4, 0.2, 0.5]} scale={0.7} />
            </Float>
          </AnimatedFruit>
          
          <AnimatedFruit scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} initialPos={[-2.2, 2.5, -0.5]} targetPos={[-0.8, -1.8, -0.8]}>
            <Float speed={1.3} rotationIntensity={0.45} floatIntensity={0.3}>
              <Almond rotation={[0.3, 0.5, 0.8]} scale={0.9} />
            </Float>
          </AnimatedFruit>

          <AnimatedFruit scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} initialPos={[2.2, 2.0, 0.5]} targetPos={[0.8, -1.8, 0.8]}>
            <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.35}>
              <Cashew rotation={[0.1, -0.4, 0.3]} scale={1.0} />
            </Float>
          </AnimatedFruit>

          <AnimatedFruit scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} initialPos={[-1.8, 0.5, 2.5]} targetPos={[-0.8, -1.8, 0.8]}>
            <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.3}>
              <Pistachio rotation={[0.5, 0.1, -0.4]} scale={0.95} />
            </Float>
          </AnimatedFruit>

          <AnimatedFruit scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} initialPos={[1.8, 1.0, -1.5]} targetPos={[0.8, -1.8, -0.8]}>
            <Float speed={1.35} rotationIntensity={0.3} floatIntensity={0.25}>
              <Cardamom rotation={[0.2, 0.6, 0.1]} scale={0.5} />
            </Float>
          </AnimatedFruit>

          <ContactShadows
            position={[0, -2.8, 0]}
            opacity={0.28}
            scale={8}
            blur={2.5}
            far={4}
            color="#3E2723"
          />
        </group>

        <Sparkles count={24} scale={5} size={1.2} speed={0.25} color="#D4AF37" opacity={0.45} />
        <CinematicCamera scrollProgress={scrollProgress} prefersReducedMotion={prefersReducedMotion} />
      </Canvas>
    </div>
  );
}
