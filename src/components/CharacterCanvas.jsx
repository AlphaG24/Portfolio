import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    if (tex.a < 0.03) discard;

    gl_FragColor = vec4(tex.rgb, tex.a);
    #include <colorspace_fragment>
  }
`;

function RigidCursorHead() {
  const meshRef = useRef(null);
  const texture = useTexture('/character-bust.png');
  texture.colorSpace = THREE.SRGBColorSpace;

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
    }),
    [texture]
  );

  useFrame((state) => {
    if (!meshRef.current) return;

    const targetRotY = state.pointer.x * 0.22;
    const targetRotX = -state.pointer.y * 0.12;

    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotY,
      0.08
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetRotX,
      0.08
    );
  });

  return (
    <mesh ref={meshRef} position={[0, 0.04, 0]}>
      <planeGeometry args={[3.55, 3.55]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        toneMapped={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function CharacterCanvas() {
  return (
    <div className="relative w-full h-[390px] sm:h-[460px] md:h-[520px] pointer-events-auto">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3.95], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <RigidCursorHead />
        </Suspense>
      </Canvas>
    </div>
  );
}
