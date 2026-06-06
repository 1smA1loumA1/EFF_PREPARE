import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import { Mesh } from 'three';
import styles from './ThreeHero.module.css';

const AnimatedSphere = () => {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Add some interactive rotation based on mouse position would require additional setup
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#4f8ef7"
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
};

const ThreeHero = () => {
  return (
    <div className={styles.container}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#4f8ef7" />
        <AnimatedSphere />
        {/* Enhanced OrbitControls with better interaction */}
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
          enableDamping 
          dampingFactor={0.05}
          enablePan={false}
        />
        {/* Add some decorative elements */}
        {/* Point lights for extra sparkle */}
        <pointLight position={[10, 10, 10]} intensity={0.3} color="#f5c451" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#06b6d4" />
        {/* Add a subtle ambient light for better illumination */}
        <ambientLight intensity={0.3} />
      </Canvas>
    </div>
  );
};

export default ThreeHero;
