"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import {
  BufferGeometry,
  Float32BufferAttribute,
  type Group,
} from "three";

type NeuralSceneProps = {
  className?: string;
  compact?: boolean;
};

const nodes = [
  [-0.88, 0.38, 0.2],
  [0.86, -0.44, 0.16],
  [0.1, 0.9, -0.48],
  [-0.28, -0.82, 0.5],
  [0.64, 0.62, 0.34],
] as const;

function OrbitingCore({ compact }: { compact: boolean }) {
  const core = useRef<Group>(null);
  const { pointer } = useThree();

  useFrame(({ clock }, delta) => {
    if (!core.current) return;

    core.current.rotation.y += delta * 0.11;
    core.current.rotation.x +=
      (pointer.y * 0.12 + Math.sin(clock.elapsedTime * 0.24) * 0.04) *
      delta;
    core.current.rotation.z += pointer.x * delta * 0.035;
  });

  return (
    <group ref={core} scale={compact ? 0.78 : 1}>
      <mesh>
        <icosahedronGeometry args={[0.78, 2]} />
        <meshPhysicalMaterial
          color="#07162f"
          emissive="#075aff"
          emissiveIntensity={0.28}
          metalness={0.86}
          roughness={0.24}
          clearcoat={0.8}
          clearcoatRoughness={0.18}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.84, 1]} />
        <meshBasicMaterial
          color="#217aff"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      <mesh rotation={[0.82, 0.3, -0.24]}>
        <torusGeometry args={[1.14, 0.009, 6, 144]} />
        <meshBasicMaterial color="#258bff" transparent opacity={0.72} />
      </mesh>

      <mesh rotation={[-0.52, -0.7, 0.8]}>
        <torusGeometry args={[1.28, 0.006, 6, 144]} />
        <meshBasicMaterial color="#00c8ff" transparent opacity={0.45} />
      </mesh>

      <mesh rotation={[1.3, 0.2, 0.44]}>
        <torusGeometry args={[0.96, 0.004, 6, 144]} />
        <meshBasicMaterial color="#c6ff00" transparent opacity={0.62} />
      </mesh>

      {nodes.map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]}>
          <sphereGeometry args={[index === 4 ? 0.042 : 0.03, 12, 12]} />
          <meshBasicMaterial
            color={index === 4 ? "#c6ff00" : "#7bcaff"}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingParticles({ compact }: { compact: boolean }) {
  const geometry = useMemo(() => {
    const count = compact ? 48 : 92;
    const positions = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const angle = index * 2.399963;
      const radius = 1.65 + (index % 9) * 0.19;
      const vertical = 1 - (index / (count - 1)) * 2;
      const ring = Math.sqrt(1 - vertical * vertical);

      positions[index * 3] = Math.cos(angle) * ring * radius;
      positions[index * 3 + 1] = vertical * radius;
      positions[index * 3 + 2] = Math.sin(angle) * ring * radius;
    }

    const particles = new BufferGeometry();
    particles.setAttribute(
      "position",
      new Float32BufferAttribute(positions, 3),
    );
    return particles;
  }, [compact]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#76aaff"
        size={compact ? 0.022 : 0.018}
        sizeAttenuation
        transparent
        opacity={0.65}
        depthWrite={false}
      />
    </points>
  );
}

function Fallback() {
  return (
    <div className="neural-fallback">
      <span className="neural-fallback-orbit neural-fallback-orbit-a" />
      <span className="neural-fallback-orbit neural-fallback-orbit-b" />
      <span className="neural-fallback-core" />
    </div>
  );
}

export default function NeuralScene({
  className = "",
  compact = false,
}: NeuralSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const isNearViewport = useInView(sceneRef, {
    margin: "180px",
  });
  const prefersReducedMotion = useReducedMotion();
  const fallback = <Fallback />;

  return (
    <div ref={sceneRef} className={className} aria-hidden="true">
      {isNearViewport && !prefersReducedMotion ? (
        <Canvas
          camera={{ position: [0, 0, 4.8], fov: 40 }}
          dpr={[1, 1.35]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          fallback={fallback}
        >
          <ambientLight intensity={0.48} />
          <pointLight
            color="#1e66ff"
            intensity={28}
            position={[2.8, 2.4, 3.2]}
          />
          <pointLight
            color="#00b8ff"
            intensity={14}
            position={[-2.8, -1.6, 1.8]}
          />
          <pointLight
            color="#c6ff00"
            intensity={5}
            position={[0.5, 2.4, -2]}
          />
          <OrbitingCore compact={compact} />
          <FloatingParticles compact={compact} />
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
