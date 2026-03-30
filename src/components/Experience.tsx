import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { 
  MeshTransmissionMaterial, 
  Environment, 
  TorusKnot, 
  Float
} from '@react-three/drei';
import * as THREE from 'three';

const GlassObject = () => {
  const mesh = useRef<THREE.Mesh>(null!);
  const { viewport, mouse } = useThree();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Smooth follow mouse
    const targetX = (mouse.x * viewport.width) / 2;
    const targetY = (mouse.y * viewport.height) / 2;
    
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, targetX, 0.1);
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, targetY, 0.1);
    
    mesh.current.rotation.x = t * 0.2;
    mesh.current.rotation.y = t * 0.3;
    mesh.current.rotation.z = Math.sin(t * 0.5) * 0.2;
  });

  // Scale down for mobile
  const scale = viewport.width < 5 ? 0.8 : 1.5;

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <TorusKnot ref={mesh} args={[scale, scale * 0.33, 256, 32]}>
        <MeshTransmissionMaterial
          backside
          backsideThickness={5}
          thickness={2}
          chromaticAberration={0.1}
          anisotropicBlur={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1}
          distortion={0.5}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#ffffff"
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
        />
      </TorusKnot>
    </Float>
  );
};

const Particles = ({ count = 2000 }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 20;
      p[i * 3 + 1] = (Math.random() - 0.5) * 20;
      p[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.x = t * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#000000" transparent opacity={0.1} sizeAttenuation />
    </points>
  );
};

export const Experience = () => {
  return (
    <>
      <color attach="background" args={['#ffffff']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
      
      <GlassObject />
      <Particles />
      
      <Environment preset="city" />
      
      <fog attach="fog" args={['#ffffff', 5, 20]} />
    </>
  );
};
