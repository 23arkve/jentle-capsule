import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import HudOverlay from '@/components/HudOverlay';
import CapsuleOne from '@/experiments/CapsuleOne';
import './App.css';

const EXPERIMENTS = [
  { id: '01', title: 'KIRA STAR', topText: 'JENTLE', bottomText: 'CAPSULE', component: CapsuleOne },
  { id: '02', title: 'TOTEM STACK', topText: 'TACTILE', bottomText: 'MATTER', component: CapsuleOne },
  { id: '03', title: 'POCKET BIT', topText: 'RETRO', bottomText: 'SYSTEM', component: CapsuleOne },
];

export default function App() {
  const [activeId, setActiveId] = useState('01');
  const [theme, setTheme] = useState('light');

  const current = EXPERIMENTS.find((item) => item.id === activeId) || EXPERIMENTS[0];
  const ActiveScene = current.component;

  return (
    <main className="app-shell" data-theme={theme}>
      {/* Layer 1: Background Watermark */}
      <div className="watermark-layer">CAPSULE // {current.id}</div>

      {/* Layer 2: Depth-Layered Typography */}
      <div className="split-typography">
        <h1 className="headline-top-left">{current.topText}</h1>
        <h2 className="headline-bottom-right">{current.bottomText}</h2>
      </div>

      {/* Layer 3: Persistent 3D Stage */}
      <div className="canvas-layer">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
          <pointLight position={[-4, -2, 3]} intensity={1.2} color="#ff77c8" />
          <pointLight position={[4, 2, -2]} intensity={1.2} color="#7ef9ff" />
          <Environment preset="city" />

          <ActiveScene />

          <OrbitControls enablePan={false} minDistance={3} maxDistance={8} />
        </Canvas>
      </div>

      {/* Layer 4: Your Custom HUD */}
      <HudOverlay
        experiments={EXPERIMENTS}
        activeId={activeId}
        onSelect={setActiveId}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />
    </main>
  );
}
