import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface SceneProps {
  reduced: boolean;
  scroll: { current: number };
}

const CYAN = new THREE.Color('#34e1ff');
const ICE = new THREE.Color('#d6ecff');
const VIOLET = new THREE.Color('#8b7cff');

/** The centerpiece: a faceted obsidian core inside a gyroscope of rings, wrapped in a lattice of edges. */
function SentinelCore({ reduced, scroll }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const satellites = useRef<THREE.Group>(null);
  const { size, pointer } = useThree();

  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.45, 1)), []);
  const shellEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 0)), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    const mobile = size.width < 820;
    const s = scroll.current; // 0 at top, ~1 after one viewport, keeps growing
    const dock = Math.min(s, 1.4);
    // Hero position sits right of the text on desktop; the object recedes into the background as the page scrolls.
    const tx = (mobile ? 0 : 1.9) * (1 - Math.min(dock, 1)) + (mobile ? 0 : 3.4) * Math.min(dock, 1) * 0.35;
    const ty = (mobile ? 1.1 : 0) - dock * 1.2;
    const tz = -dock * 3.2;
    const k = reduced ? 1 : 1 - Math.pow(0.0008, delta);
    g.position.x += (tx - g.position.x) * k;
    g.position.y += (ty - g.position.y) * k;
    g.position.z += (tz - g.position.z) * k;
    const scale = (mobile ? 0.62 : 0.92) * (1 - Math.min(dock, 1.2) * 0.18);
    g.scale.setScalar(scale);
    // Pointer parallax.
    const ry = reduced ? 0 : pointer.x * 0.45 + t * 0.12 + dock * 1.4;
    const rx = reduced ? 0 : -pointer.y * 0.3 + Math.sin(t * 0.3) * 0.08;
    g.rotation.y += (ry - g.rotation.y) * k;
    g.rotation.x += (rx - g.rotation.x) * k;
    if (core.current) {
      core.current.rotation.y = t * 0.25;
      core.current.rotation.z = t * 0.1;
    }
    if (ringA.current) ringA.current.rotation.set(Math.PI / 2 + Math.sin(t * 0.3) * 0.15, t * 0.35, 0);
    if (ringB.current) ringB.current.rotation.set(Math.PI / 3, -t * 0.28, t * 0.1);
    if (ringC.current) ringC.current.rotation.set(-Math.PI / 4, t * 0.2, Math.PI / 5);
    if (satellites.current) satellites.current.rotation.y = t * 0.6;
  });

  return (
    <group ref={group}>
      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshStandardMaterial color="#0e2347" emissive="#071a3d" emissiveIntensity={0.9} metalness={0.35} roughness={0.38} flatShading transparent opacity={0.8} depthWrite={false} />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={CYAN} transparent opacity={0.9} />
        </lineSegments>
        <mesh scale={0.52}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#9ff3ff" emissive={CYAN} emissiveIntensity={2.4} roughness={0.2} flatShading />
        </mesh>
      </group>
      <lineSegments geometry={shellEdges} rotation={[0.4, 0.2, 0]}>
        <lineBasicMaterial color={ICE} transparent opacity={0.16} />
      </lineSegments>
      <mesh ref={ringA}>
        <torusGeometry args={[2.35, 0.012, 8, 160]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.85} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[2.75, 0.008, 8, 160]} />
        <meshBasicMaterial color={ICE} transparent opacity={0.45} />
      </mesh>
      <mesh ref={ringC}>
        <torusGeometry args={[3.15, 0.008, 8, 160]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.55} />
      </mesh>
      <group ref={satellites}>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.35, Math.sin(a * 2) * 0.5, Math.sin(a) * 2.35]}>
              <octahedronGeometry args={[0.08, 0]} />
              <meshBasicMaterial color={i === 1 ? VIOLET : CYAN} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** A shell of dust that drifts at several depths so pointer and scroll movement read as real parallax. */
function Dust({ reduced, scroll }: SceneProps) {
  const points = useRef<THREE.Points>(null);
  const { size } = useThree();
  const { positions, colors } = useMemo(() => {
    const count = size.width < 820 ? 380 : 720;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 7.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi) - 2;
      const c = Math.random() < 0.08 ? VIOLET : Math.random() < 0.5 ? CYAN : ICE;
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, colors };
  }, [size.width]);

  useFrame((state) => {
    const p = points.current;
    if (!p) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    p.rotation.y = t * 0.02 + scroll.current * 0.5;
    p.rotation.x = Math.sin(t * 0.05) * 0.05 - scroll.current * 0.12;
    p.position.x = reduced ? 0 : state.pointer.x * -0.35;
    p.position.y = (reduced ? 0 : state.pointer.y * -0.25) + scroll.current * 0.8;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.75} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/** Small drifting shards at mixed depths. */
function Shards({ reduced, scroll }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const shards = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        pos: [(Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6, -1 - Math.random() * 6] as [number, number, number],
        size: 0.1 + Math.random() * 0.22,
        speed: 0.2 + Math.random() * 0.4,
        tint: i % 4 === 0 ? '#8b7cff' : '#34e1ff',
      })),
    [],
  );
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    g.children.forEach((child, i) => {
      const s = shards[i];
      child.rotation.x = t * s.speed;
      child.rotation.y = t * s.speed * 0.7;
      child.position.y = s.pos[1] + Math.sin(t * s.speed + i) * 0.25 + scroll.current * (0.6 + (i % 3) * 0.5);
    });
  });
  return (
    <group ref={group}>
      {shards.map((s, i) => (
        <mesh key={i} position={s.pos} scale={s.size}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#0b1530" emissive={s.tint} emissiveIntensity={0.35} metalness={0.8} roughness={0.35} flatShading />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene({ reduced, scroll }: SceneProps) {
  const [active, setActive] = useState(true);

  // Stop rendering once the hero is far behind and when the tab is hidden, so the page stays light.
  useEffect(() => {
    const update = () => setActive(!document.hidden && window.scrollY < window.innerHeight * 2.2);
    update();
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('visibilitychange', update);
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 8.5], fov: 42, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      eventSource={document.documentElement}
      eventPrefix="client"
      aria-hidden="true"
    >
      <fog attach="fog" args={['#05070d', 9, 22]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={42} color="#34e1ff" />
      <pointLight position={[-5, -2, 3]} intensity={18} color="#8b7cff" />
      <directionalLight position={[0, 5, 2]} intensity={0.6} color="#d6ecff" />
      <SentinelCore reduced={reduced} scroll={scroll} />
      <Dust reduced={reduced} scroll={scroll} />
      <Shards reduced={reduced} scroll={scroll} />
    </Canvas>
  );
}
