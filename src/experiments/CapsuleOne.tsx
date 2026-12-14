import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

export default function CapsuleOne() {
    const meshRef = useRef();

    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
            <mesh ref={meshRef}>
                <torusKnotGeometry args={[1, 0.32, 128, 32]} />
                <meshPhysicalMaterial
                    color="#ffffff"
                    metalness={0.95}
                    roughness={0.08}
                    clearcoat={1}
                />
            </mesh>
        </Float>
    );
}
