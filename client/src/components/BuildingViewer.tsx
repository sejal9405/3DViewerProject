import { useRef, useMemo, useEffect, Suspense } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, useGLTF, Bounds, useBounds, Html } from '@react-three/drei';
import { useViewerStore } from '../stores/viewerStore';
import { Building, Room, SelectedPart } from '../types';

export default function BuildingViewer({ data }: { data: Building | null }) {
    const { customModelUrl } = useViewerStore();

    return (
        <group>
            {/* Ground / Site */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
                <planeGeometry args={[200, 200]} />
                <meshStandardMaterial color="#d6d3d1" roughness={1} opacity={0.1} transparent />
            </mesh>

            <SuspenseWrapper>
                {customModelUrl ? (
                    <CustomModel url={customModelUrl} />
                ) : data ? (
                    <BuildingBody data={data} />
                ) : null}
            </SuspenseWrapper>
        </group>
    );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={
            <Html center>
                <div className="bg-stone-900/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span className="text-white text-xs font-black uppercase tracking-widest whitespace-nowrap">Analyzing Geometry...</span>
                </div>
            </Html>
        }>
            <Bounds fit clip observe margin={1.2}>
                {children}
            </Bounds>
        </Suspense>
    );
}

function CustomModel({ url }: { url: string }) {
    const { scene } = useGLTF(url);
    const { currentFloor, showAllFloors, selectPart } = useViewerStore();
    const bounds = useBounds();

    // Grouping logic for generic models
    // Since we don't know the floor structure, we use Y-axis clipping or grouping
    const processedModel = useMemo(() => {
        const clonedScene = scene.clone();

        // Compute bounding box to estimate floors
        const box = new THREE.Box3().setFromObject(clonedScene);
        const height = box.max.y - box.min.y;
        const floorHeight = 3.5; // Typical floor height
        const numFloors = Math.max(1, Math.ceil(height / floorHeight));

        clonedScene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                mesh.castShadow = true;
                mesh.receiveShadow = true;

                // Simple floor detection based on Y position
                const worldPos = new THREE.Vector3();
                mesh.getWorldPosition(worldPos);
                const relativeY = worldPos.y - box.min.y;
                const meshFloor = Math.floor(relativeY / floorHeight);

                // Store floor info for visibility logic
                mesh.userData.floor = meshFloor;

                // Add interaction
                mesh.userData.onClick = (e: any) => {
                    e.stopPropagation();
                    selectPart({
                        meshId: mesh.uuid,
                        name: mesh.name || 'Component',
                        type: 'room',
                        floorLevel: meshFloor,
                        floorName: `Level ${meshFloor}`,
                        details: {
                            materials: [((mesh.material as any).name) || 'Standard'],
                        }
                    });
                };
            }
        });

        return { scene: clonedScene, numFloors };
    }, [scene, url]);

    useEffect(() => {
        // Fit camera to model when loaded
        bounds.refresh().clip().fit();
    }, [url, bounds]);

    // Handle visibility
    useMemo(() => {
        processedModel.scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                if (showAllFloors) {
                    mesh.visible = true;
                } else {
                    mesh.visible = mesh.userData.floor === currentFloor;
                }
            }
        });
    }, [currentFloor, showAllFloors, processedModel]);

    return (
        <primitive
            object={processedModel.scene}
            onClick={(e: any) => {
                if (e.object.userData.onClick) {
                    e.object.userData.onClick(e);
                }
            }}
        />
    );
}

function BuildingBody({ data }: { data: Building }) {
    const { currentFloor, showAllFloors, isDayMode, isPlanMode } = useViewerStore();

    return (
        <group>
            {data.floors.map((floor) => {
                const isVisible = showAllFloors || floor.level === currentFloor;
                const yPos = isPlanMode ? 0 : floor.level * 3.5;

                return (
                    <group key={floor.id} position={[0, yPos, 0]} visible={isVisible}>
                        {/* Main Floor Slab */}
                        <mesh receiveShadow position={[0, -0.05, 0]}>
                            <boxGeometry args={[12.5, 0.1, 11.5]} />
                            <meshStandardMaterial
                                color={isPlanMode ? '#ffffff' : (isDayMode ? '#292524' : '#1c1917')}
                                roughness={isPlanMode ? 1 : 0.9}
                                metalness={isPlanMode ? 0 : 0.1}
                            />
                        </mesh>

                        {/* Glass Envelope - Only show in 'All Floors' mode and NOT in Plan Mode */}
                        {showAllFloors && !isPlanMode && (
                            <mesh position={[0, 1.75, 0]}>
                                <boxGeometry args={[12, 3.5, 11]} />
                                <meshStandardMaterial
                                    color={isDayMode ? '#e0f2fe' : '#0c4a6e'}
                                    transparent
                                    opacity={0.15}
                                    metalness={0.9}
                                    roughness={0}
                                    side={THREE.DoubleSide}
                                />
                            </mesh>
                        )}

                        {/* Rooms */}
                        {floor.rooms.map((room) => (
                            <RoomBox key={room.id} room={room} floorName={floor.name} floorLevel={floor.level} />
                        ))}

                        {/* Structural Service Core (Stairs & Lifts) */}
                        {!isPlanMode && <ServiceCore isDayMode={isDayMode} />}

                        {/* Structural Pillars & Beams - Hidden in Plan Mode */}
                        {!isPlanMode && <OuterStructure width={12} depth={11} isDayMode={isDayMode} />}
                    </group>
                );
            })}
        </group>
    );
}

function ServiceCore({ isDayMode }: { isDayMode: boolean }) {
    const col = isDayMode ? '#78716c' : '#292524';
    return (
        <group position={[4.5, 1.75, 4]}>
            {/* Elevator Shaft */}
            <mesh castShadow receiveShadow>
                <boxGeometry args={[2, 3.5, 2]} />
                <meshStandardMaterial color={col} metalness={0.5} roughness={0.2} />
            </mesh>
            {/* Lift Door Detail */}
            <mesh position={[0, -0.5, 1.01]}>
                <boxGeometry args={[1, 2, 0.05]} />
                <meshStandardMaterial color={isDayMode ? '#44403c' : '#1c1917'} metalness={0.8} />
            </mesh>

            {/* Staircase representation */}
            <group position={[-2, -1.75, 0]}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <mesh key={i} position={[0, i * 0.45, i * 0.25 - 1]} castShadow>
                        <boxGeometry args={[1.5, 0.1, 0.4]} />
                        <meshStandardMaterial color={isDayMode ? '#a8a29e' : '#44403c'} />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

function RoomFurniture({ type, size, isDayMode }: { type: string; size: [number, number, number]; isDayMode: boolean }) {
    const furnitureColor = isDayMode ? '#d6d3d1' : '#44403c';
    const accentColor = '#92400e';

    return (
        <group position={[0, -size[1] / 2 + 0.1, 0]}>
            {type === 'Living' && (
                <group>
                    {/* Sofa */}
                    <mesh position={[-size[0] / 4, 0.2, size[2] / 4]} castShadow>
                        <boxGeometry args={[size[0] / 2, 0.4, 0.8]} />
                        <meshStandardMaterial color={furnitureColor} />
                    </mesh>
                    {/* Table */}
                    <mesh position={[0, 0.1, 0]} castShadow>
                        <boxGeometry args={[1, 0.2, 0.6]} />
                        <meshStandardMaterial color={accentColor} metalness={0.5} />
                    </mesh>
                </group>
            )}

            {(type === 'Bedroom' || type === 'Residential') && (
                <group>
                    {/* Bed */}
                    <mesh position={[0, 0.2, -size[2] / 4]} castShadow>
                        <boxGeometry args={[1.8, 0.4, 2.2]} />
                        <meshStandardMaterial color={furnitureColor} />
                    </mesh>
                    {/* Pillow detail */}
                    <mesh position={[0, 0.45, -size[2] / 4 - 0.8]}>
                        <boxGeometry args={[1.4, 0.1, 0.5]} />
                        <meshStandardMaterial color="#ffffff" />
                    </mesh>
                </group>
            )}

            {type === 'Kitchen' && (
                <group>
                    {/* Island / Counter */}
                    <mesh position={[0, 0.45, 0]} castShadow>
                        <boxGeometry args={[size[0] / 2, 0.9, 0.8]} />
                        <meshStandardMaterial color={furnitureColor} />
                    </mesh>
                    {/* Countertop */}
                    <mesh position={[0, 0.9, 0]}>
                        <boxGeometry args={[size[0] / 2 + 0.1, 0.05, 0.9]} />
                        <meshStandardMaterial color="#1c1917" roughness={0.1} />
                    </mesh>
                </group>
            )}

            {(type === 'Office' || type === 'Study') && (
                <group>
                    {/* Desk */}
                    <mesh position={[0, 0.4, -size[2] / 3]} castShadow>
                        <boxGeometry args={[2, 0.1, 0.8]} />
                        <meshStandardMaterial color={accentColor} />
                    </mesh>
                    {/* Desk Legs */}
                    <mesh position={[-0.9, 0.2, -size[2] / 3]}>
                        <boxGeometry args={[0.05, 0.4, 0.7]} />
                        <meshStandardMaterial color="#1c1917" />
                    </mesh>
                    <mesh position={[0.9, 0.2, -size[2] / 3]}>
                        <boxGeometry args={[0.05, 0.4, 0.7]} />
                        <meshStandardMaterial color="#1c1917" />
                    </mesh>
                </group>
            )}
        </group>
    );
}

function RoomBox({ room, floorName, floorLevel }: { room: Room; floorName: string; floorLevel: number }) {
    const { selectedPart, selectPart, isDayMode, isPlanMode } = useViewerStore();
    const isSelected = selectedPart?.meshId === room.id;

    // Plan Mode makes everything flat
    const ROOM_HEIGHT = isPlanMode ? 0.05 : 3.2;

    const position: [number, number, number] = [
        room.position.x,
        ROOM_HEIGHT / 2, // Center the box vertically
        room.position.z,
    ];

    const size: [number, number, number] = [
        room.size.x - (isPlanMode ? 0.05 : 0.2),
        ROOM_HEIGHT,
        room.size.z - (isPlanMode ? 0.05 : 0.2),
    ];

    const mahogany = '#92400e';
    const stone = isDayMode ? '#78716c' : '#57534e';
    const accent = isDayMode ? '#f59e0b' : '#b45309';
    const planFill = isSelected ? '#fed7aa' : '#f9fafb';

    const baseColor = isPlanMode ? planFill : (room.id.includes('living') || room.id.includes('office') ? mahogany : (room.id.includes('bedroom') ? accent : stone));
    const color = isSelected && !isPlanMode ? '#ea580c' : baseColor;

    return (
        <group position={position}>
            {/* Interior Space */}
            <mesh
                onClick={(e) => {
                    e.stopPropagation();
                    const partData: SelectedPart = {
                        meshId: room.id,
                        name: room.name,
                        type: 'room',
                        floorLevel: floorLevel,
                        floorName: floorName,
                        details: {
                            area: room.area,
                            materials: room.materials,
                            capacity: room.capacity,
                            features: room.features,
                            roomType: room.type
                        }
                    };
                    selectPart(partData);
                }}
                castShadow={!isPlanMode}
                receiveShadow={!isPlanMode}
            >
                <boxGeometry args={size} />
                <meshStandardMaterial
                    color={color}
                    roughness={isPlanMode ? 1 : 0.4}
                    metalness={isPlanMode ? 0 : 0.2}
                    emissive={isSelected && !isPlanMode ? '#92400e' : '#000000'}
                    emissiveIntensity={isSelected ? 0.3 : 0}
                    transparent={!isPlanMode}
                    opacity={isPlanMode ? 1 : 0.8}
                />
            </mesh>

            {/* Room Furnitures (Hidden in Plan Mode for clarity) */}
            {!isPlanMode && <RoomFurniture type={room.type} size={size} isDayMode={isDayMode} />}

            {/* Room Outlines for Plan Mode / Architectural look */}
            <mesh>
                <boxGeometry args={size} />
                <meshBasicMaterial color={isPlanMode ? '#1c1917' : (isDayMode ? '#292524' : '#ffffff')} wireframe opacity={isPlanMode ? 0.8 : 0.1} transparent />
            </mesh>

            {(isSelected || room.name.includes('Living') || room.name.includes('Master') || isPlanMode) && (
                <Text
                    position={[0, ROOM_HEIGHT / 2 + (isPlanMode ? 0.1 : 0.4), 0]}
                    rotation={isPlanMode ? [-Math.PI / 2, 0, 0] : [0, 0, 0]}
                    fontSize={isPlanMode ? 0.2 : 0.25}
                    fontWeight="black"
                    color="#1c1917"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={isPlanMode ? 0 : 0.02}
                    outlineColor="#ffffff"
                >
                    {room.name.toUpperCase()}
                </Text>
            )}
        </group>
    );
}

function OuterStructure({ width, depth, isDayMode }: { width: number; depth: number; isDayMode: boolean }) {
    const frameColor = isDayMode ? '#292524' : '#1c1917';
    
    return (
        <group>
            {/* Vertical Pillars */}
            {[
                [-width / 2, -depth / 2],
                [width / 2, -depth / 2],
                [-width / 2, depth / 2],
                [width / 2, depth / 2],
            ].map(([x, z], i) => (
                <mesh key={`pillar-${i}`} position={[x, 1.75, z]} castShadow>
                    <boxGeometry args={[0.3, 3.5, 0.3]} />
                    <meshStandardMaterial color={frameColor} roughness={0.1} metalness={0.8} />
                </mesh>
            ))}

            {/* Horizontal Beams */}
            <mesh position={[0, 3.4, 0]}>
                <boxGeometry args={[width + 0.3, 0.2, 0.3]} />
                <meshStandardMaterial color={frameColor} roughness={0.1} metalness={0.8} />
            </mesh>
            <mesh position={[0, 3.4, depth / 2]}>
                <boxGeometry args={[width + 0.3, 0.2, 0.3]} />
                <meshStandardMaterial color={frameColor} roughness={0.1} metalness={0.8} />
            </mesh>
            <mesh position={[0, 3.4, -depth / 2]}>
                <boxGeometry args={[width + 0.3, 0.2, 0.3]} />
                <meshStandardMaterial color={frameColor} roughness={0.1} metalness={0.8} />
            </mesh>
        </group>
    );
}
