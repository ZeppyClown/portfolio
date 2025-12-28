import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial, Sphere, Box, Torus, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import styles from './ThreeAnimation.module.css';

function Robot({ position = [0, 0, 0] }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Idle floating animation
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.2;
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.1;
    }

    // Head look around
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.8) * 0.3;
      headRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }

    // Arms swing
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(t * 1.2) * 0.5;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = Math.sin(t * 1.2 + Math.PI) * 0.5;
    }

    // Legs walk animation
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(t * 1.5) * 0.3;
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = Math.sin(t * 1.5 + Math.PI) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Body */}
      <RoundedBox args={[1.2, 1.5, 0.8]} radius={0.1} position={[0, 0, 0]}>
        <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
      </RoundedBox>

      {/* Chest detail */}
      <Box args={[0.8, 0.4, 0.1]} position={[0, 0.2, 0.45]}>
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} />
      </Box>

      {/* Head */}
      <group ref={headRef} position={[0, 1.2, 0]}>
        <RoundedBox args={[0.8, 0.7, 0.7]} radius={0.1}>
          <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        {/* Eyes */}
        <Sphere args={[0.12]} position={[-0.2, 0.05, 0.35]}>
          <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={2} />
        </Sphere>
        <Sphere args={[0.12]} position={[0.2, 0.05, 0.35]}>
          <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={2} />
        </Sphere>
        {/* Antenna */}
        <Box args={[0.05, 0.3, 0.05]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#a855f7" metalness={0.9} roughness={0.1} />
        </Box>
        <Sphere args={[0.08]} position={[0, 0.7, 0]}>
          <meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={1} />
        </Sphere>
      </group>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.85, 0.3, 0]}>
        <RoundedBox args={[0.3, 1, 0.3]} radius={0.05} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="#7c3aed" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        <Sphere args={[0.15]} position={[0, -1.1, 0]}>
          <meshStandardMaterial color="#6366f1" metalness={0.9} roughness={0.1} />
        </Sphere>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.85, 0.3, 0]}>
        <RoundedBox args={[0.3, 1, 0.3]} radius={0.05} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="#7c3aed" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        <Sphere args={[0.15]} position={[0, -1.1, 0]}>
          <meshStandardMaterial color="#6366f1" metalness={0.9} roughness={0.1} />
        </Sphere>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.35, -0.75, 0]}>
        <RoundedBox args={[0.35, 1, 0.35]} radius={0.05} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="#5b21b6" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.4, 0.2, 0.5]} radius={0.05} position={[0, -1.1, 0.1]}>
          <meshStandardMaterial color="#4c1d95" metalness={0.8} roughness={0.2} />
        </RoundedBox>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.35, -0.75, 0]}>
        <RoundedBox args={[0.35, 1, 0.35]} radius={0.05} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="#5b21b6" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.4, 0.2, 0.5]} radius={0.05} position={[0, -1.1, 0.1]}>
          <meshStandardMaterial color="#4c1d95" metalness={0.8} roughness={0.2} />
        </RoundedBox>
      </group>
    </group>
  );
}

function FloatingRings() {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.5;
      ring1Ref.current.rotation.y = t * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * -0.4;
      ring2Ref.current.rotation.z = t * 0.5;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = t * 0.6;
      ring3Ref.current.rotation.z = t * -0.3;
    }
  });

  return (
    <>
      <Torus ref={ring1Ref} args={[3, 0.05, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.5} transparent opacity={0.7} />
      </Torus>
      <Torus ref={ring2Ref} args={[3.5, 0.05, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.5} transparent opacity={0.7} />
      </Torus>
      <Torus ref={ring3Ref} args={[4, 0.05, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} transparent opacity={0.7} />
      </Torus>
    </>
  );
}

function ParticleField() {
  const particlesRef = useRef();
  const count = 200;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#a855f7" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function FloatingOrbs() {
  return (
    <>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[0.3]} position={[-4, 2, -2]}>
          <MeshDistortMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={0.5} distort={0.4} speed={2} />
        </Sphere>
      </Float>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={3}>
        <Sphere args={[0.4]} position={[4, -1, -3]}>
          <MeshDistortMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} distort={0.3} speed={3} />
        </Sphere>
      </Float>
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <Sphere args={[0.25]} position={[3, 3, 1]}>
          <MeshDistortMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.5} distort={0.5} speed={1.5} />
        </Sphere>
      </Float>
    </>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#a855f7" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} color="#22d3ee" />

      <Robot />
      <FloatingRings />
      <ParticleField />
      <FloatingOrbs />

      <Environment preset="night" />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export default function ThreeAnimation() {
  const handleBack = () => {
    window.location.href = '/';
  };

  return (
    <div className={styles.container}>
      <div className={styles.overlay}>
        <button onClick={handleBack} className={styles.backButton}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Portfolio
        </button>
        <div className={styles.info}>
          <h1 className={styles.title}>AI Robot</h1>
          <p className={styles.subtitle}>Interactive 3D Animation with Three.js</p>
          <p className={styles.hint}>Drag to rotate • Scroll to zoom</p>
        </div>
      </div>
      <Canvas camera={{ position: [0, 2, 8], fov: 50 }} className={styles.canvas}>
        <Scene />
      </Canvas>
    </div>
  );
}
