import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import BuildingViewer from './BuildingViewer';
import { useViewerStore } from '../stores/viewerStore';

export default function ThreeCanvas() {
    const { selectedBuilding, isDayMode, autoRotate } = useViewerStore();

    return (
        <Canvas shadows gl={{ antialias: true, alpha: false }}>
            <PerspectiveCamera makeDefault position={[20, 20, 20]} fov={35} />
            <OrbitControls
                makeDefault
                enableDamping
                dampingFactor={0.05}
                minDistance={5}
                maxDistance={100}
                maxPolarAngle={Math.PI / 2.1}
                autoRotate={autoRotate}
                autoRotateSpeed={0.5}
            />

            {/* Dynamic Background */}
            <color attach="background" args={[isDayMode ? '#f5f5f4' : '#0c0a09']} />

            <Suspense fallback={null}>
                {/* Environment for reflections and global lighting */}
                <Environment preset={isDayMode ? 'city' : 'night'} />

                {/* Stronger lights to ensure visibility */}
                <ambientLight intensity={isDayMode ? 1.0 : 0.3} />

                <directionalLight
                    position={[20, 30, 20]}
                    intensity={isDayMode ? 1.5 : 0.6}
                    castShadow
                    shadow-mapSize={[1024, 1024]}
                />

                <BuildingViewer data={selectedBuilding} />

                <ContactShadows
                    position={[0, -0.01, 0]}
                    opacity={isDayMode ? 0.4 : 0.8}
                    scale={50}
                    blur={2.5}
                    far={10}
                    color={isDayMode ? '#44403c' : '#000000'}
                />

                <gridHelper args={[100, 50, isDayMode ? '#e7e5e4' : '#1c1917', isDayMode ? '#f5f5f4' : '#1c1917']} position={[0, -0.01, 0]} />
            </Suspense>
        </Canvas>
    );
}
