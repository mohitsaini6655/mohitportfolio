"use client";

import { Float, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Points } from "three";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, PointsMaterial } from "three";

function ParticleField() {
  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const positions = new Float32Array(850 * 3);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 12;
      positions[i + 1] = (Math.random() - 0.5) * 8;
      positions[i + 2] = (Math.random() - 0.5) * 10;
    }
    geo.setAttribute("position", new BufferAttribute(positions, 3));
    return geo;
  }, []);

  const material = useMemo(
    () =>
      new PointsMaterial({
        size: 0.018,
        color: new Color("#23d5ff"),
        transparent: true,
        opacity: 0.72,
        blending: AdditiveBlending
      }),
    []
  );

  const points = useRef<Points>(null);

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.035;
      points.current.rotation.x += delta * 0.012;
    }
  });

  return <points ref={points} geometry={geometry} material={material} />;
}

function Robot() {
  const group = useRef<Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = pointer.x * 0.36 + Math.sin(clock.elapsedTime * 0.45) * 0.08;
    group.current.rotation.x = pointer.y * 0.12;
    group.current.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.08;
  });

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color="#dff7ff" metalness={0.92} roughness={0.18} emissive="#23d5ff" emissiveIntensity={0.12} />
      </mesh>
      <mesh position={[0, 1.18, 0.38]}>
        <boxGeometry args={[0.42, 0.08, 0.04]} />
        <meshStandardMaterial color="#07111f" emissive="#23d5ff" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <capsuleGeometry args={[0.42, 0.82, 12, 28]} />
        <meshStandardMaterial color="#9d4edd" metalness={0.72} roughness={0.2} emissive="#40116d" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0.48, 0.43]}>
        <torusGeometry args={[0.23, 0.018, 12, 60]} />
        <meshStandardMaterial color="#23d5ff" emissive="#23d5ff" emissiveIntensity={1.5} />
      </mesh>
      {[-0.58, 0.58].map((x) => (
        <group key={x} position={[x, 0.52, 0]} rotation={[0, 0, x > 0 ? -0.18 : 0.18]}>
          <mesh position={[0, -0.28, 0]}>
            <capsuleGeometry args={[0.095, 0.62, 8, 18]} />
            <meshStandardMaterial color="#aab7c6" metalness={0.95} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.72, 0.04]}>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshStandardMaterial color="#23d5ff" emissive="#23d5ff" emissiveIntensity={0.75} />
          </mesh>
        </group>
      ))}
      {[-0.28, 0.28].map((x) => (
        <group key={x} position={[x, -0.22, 0]}>
          <mesh position={[0, -0.38, 0]}>
            <capsuleGeometry args={[0.12, 0.72, 8, 20]} />
            <meshStandardMaterial color="#dfe8f5" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.86, 0.06]}>
            <boxGeometry args={[0.3, 0.12, 0.54]} />
            <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.24} emissive="#23d5ff" emissiveIntensity={0.16} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function HologramRings() {
  const ring = useRef<Group>(null);

  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.y += delta * 0.36;
  });

  return (
    <group ref={ring} position={[0, -1.25, 0]}>
      {[0.82, 1.16, 1.52].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, index * 0.5]}>
          <torusGeometry args={[radius, 0.008, 8, 120]} />
          <meshBasicMaterial color={index === 1 ? "#ff3df2" : "#23d5ff"} transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.55, 4.3], fov: 42 }} dpr={[1, 1.7]}>
      <color attach="background" args={["#05060d"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[2.8, 2.4, 2.6]} intensity={9} color="#23d5ff" />
      <pointLight position={[-2.6, 1.4, 1.6]} intensity={6} color="#ff3df2" />
      <Stars radius={18} depth={16} count={1300} factor={3} fade speed={0.6} />
      <ParticleField />
      <Float speed={1.7} rotationIntensity={0.35} floatIntensity={0.35}>
        <Robot />
      </Float>
      <HologramRings />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} />
    </Canvas>
  );
}
