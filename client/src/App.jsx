import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { Suspense, useRef, useState } from 'react';
import Model from './components/Model';
import AnimationControls from './components/AnimationControls';
import './App.css';

function App() {
  // Model path
  const modelPath = '/models/Character.glb';

  // Animation name mapping - only show these animations
  const animationNameMap = {
    'Action': 'Walk',
    'Action.002': 'Idle',
    'Action.004': 'Run',
    'Action.006': 'Dance'
  };

  const modelRef = useRef();
  const [currentAnimation, setCurrentAnimation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animations, setAnimations] = useState(null);

  // Handle when model animations are loaded
  const handleModelLoad = (actions, names) => {
    setAnimations(actions);

    // Set first animation as default
    if (names && names.length > 0) {
      setCurrentAnimation(names[0]);
    }
  };

  const handleAnimationChange = (animationName) => {
    console.log('=== Changing Animation ===');
    console.log('Animation name received:', animationName);
    console.log('Display name:', animationNameMap[animationName]);
    setCurrentAnimation(animationName);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="app-container">
      <div className="canvas-container">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 1, 5]} fov={50} />

          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <spotLight
            position={[-5, 5, 2]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            castShadow
          />

          {/* Environment for reflections */}
          <Environment preset="city" />

          {/* 3D Model */}
          <Suspense fallback={null}>
            <Model
              ref={modelRef}
              url={modelPath}
              currentAnimation={currentAnimation}
              isPlaying={isPlaying}
              onLoad={handleModelLoad}
            />
          </Suspense>

          {/* Ground plane */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
            <planeGeometry args={[10, 10]} />
            <meshStandardMaterial color="#666666" />
          </mesh>

          {/* Camera Controls */}
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            minDistance={2}
            maxDistance={10}
            target={[0, 0, 0]}
          />
        </Canvas>
      </div>

      <div className="ui-overlay">
        <h1>GLTF Animation Viewer</h1>
        <p>Use mouse to rotate • Scroll to zoom</p>
      </div>

      <AnimationControls
        animations={animations}
        currentAnimation={currentAnimation}
        onAnimationChange={handleAnimationChange}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        animationNameMap={animationNameMap}
      />
    </div>
  );
}

export default App;
