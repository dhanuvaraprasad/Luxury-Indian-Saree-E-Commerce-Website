import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertex = `
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;
varying float vFold;
varying vec3 vNormal;

void main() {
  vUv = uv;
  vec3 pos = position;
  float drift = sin(pos.y * 1.15 + uTime * 0.72 + uMouse.x * 0.42);
  float pleat = sin(pos.x * 3.25 + drift * 0.34 + uTime * 0.22);
  float finePleat = sin(pos.x * 7.4 - pos.y * 0.56 + uTime * 0.15);
  float edgeFall = pow(abs(pos.x / 2.15), 1.8);
  pos.z += pleat * 0.22 + finePleat * 0.025 + drift * 0.1 - edgeFall * 0.13;
  pos.x += sin(pos.y * 1.1 + uTime * 0.5) * 0.055;
  pos.y += cos(pos.x * 1.55 + uTime * 0.28) * 0.035;
  vFold = pleat * 0.7 + finePleat * 0.12;
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const fragment = `
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
varying float vFold;
varying vec3 vNormal;

void main() {
  vec3 wine = uColor;
  vec3 shadow = wine * 0.48;
  vec3 lightSilk = mix(wine, vec3(0.84, 0.67, 0.42), 0.42);
  float pleatLight = pow(max(0.0, sin(vUv.x * 20.0 + vFold * 4.0)), 2.8);
  float broadSheen = pow(max(0.0, dot(normalize(vNormal), normalize(vec3(-0.45, 0.64, 0.7)))), 2.2);
  float glint = pow(max(0.0, sin(vUv.x * 14.0 + vFold * 5.0 + uTime * 0.25)), 13.0);
  float border = smoothstep(0.09, 0.025, vUv.x) + smoothstep(0.91, 0.975, vUv.x);
  float zariLine = smoothstep(0.012, 0.0, abs(vUv.y - 0.08)) + smoothstep(0.012, 0.0, abs(vUv.y - 0.92));
  float motif = smoothstep(0.82, 0.98, sin(vUv.x * 37.0) * sin(vUv.y * 24.0));
  vec3 silk = mix(shadow, wine, 0.52 + pleatLight * 0.29 + broadSheen * 0.25);
  silk += lightSilk * (glint * 0.25 + broadSheen * 0.08);
  silk = mix(silk, vec3(0.77, 0.61, 0.37), clamp(border * 0.72 + zariLine * 0.26 + motif * 0.12, 0.0, 0.82));
  gl_FragColor = vec4(silk, 0.94);
}
`;

function SilkCloth({ color }: { color: string }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef(new THREE.Vector2(0, 0));
  const prefersReducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(color) },
    }),
    [color],
  );

  useFrame(({ clock, pointer: nextPointer }) => {
    if (!material.current) return;
    if (!prefersReducedMotion) {
      pointer.current.lerp(nextPointer, 0.055);
      material.current.uniforms.uTime.value = clock.elapsedTime;
      material.current.uniforms.uMouse.value.copy(pointer.current);
    }
  });

  return (
    <mesh rotation={[-0.23, -0.48, -0.12]} position={[2.5, -0.05, 0]}>
      <planeGeometry args={[4.3, 7.2, 128, 128]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function Dust() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(450);
    for (let i = 0; i < 150; i += 1) {
      const seeded = (seed: number) => {
        const value = Math.sin(seed * 91.713) * 43758.5453;
        return value - Math.floor(value);
      };
      values[i * 3] = (seeded(i + 1) - 0.5) * 11;
      values[i * 3 + 1] = (seeded(i + 151) - 0.5) * 7;
      values[i * 3 + 2] = (seeded(i + 301) - 0.5) * 3;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (points.current) points.current.rotation.y = clock.elapsedTime * 0.012;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#C5A46D" size={0.014} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function CameraRig() {
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  useFrame(({ camera, pointer }) => {
    if (reduced) return;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.28, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.12, 0.035);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function SilkHero({ color = "#781C2B" }: { color?: string }) {
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 38 }}
      dpr={[1, 1.35]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
    >
      <fog attach="fog" args={["#1b0b0e", 9, 18]} />
      <ambientLight intensity={0.65} />
      <spotLight position={[3.5, 3, 6]} intensity={36} angle={0.48} color="#f3d7a4" />
      <spotLight position={[-1, -2, 4]} intensity={14} color="#781C2B" />
      <Float speed={0.8} rotationIntensity={0.035} floatIntensity={0.08}>
        <SilkCloth color={color} />
      </Float>
      <Dust />
      <Environment preset="warehouse" environmentIntensity={0.25} />
      <CameraRig />
    </Canvas>
  );
}
