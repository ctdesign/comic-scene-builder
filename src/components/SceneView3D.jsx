import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useScene } from '../store/SceneContext';
import './SceneView3D.css';
import * as THREE from 'three';

// Scene element component
function SceneElement({ element, isSelected, onSelect }) {
  const meshRef = useRef();

  return (
    <mesh
      ref={meshRef}
      position={element.position}
      rotation={element.rotation}
      scale={element.scale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={element.color}
        emissive={isSelected ? '#4A90E2' : '#000000'}
        emissiveIntensity={isSelected ? 0.3 : 0}
      />
      {isSelected && (
        <lineSegments>
          <edgesGeometry attach="geometry" args={[new THREE.BoxGeometry(1, 1, 1)]} />
          <lineBasicMaterial attach="material" color="#4A90E2" linewidth={2} />
        </lineSegments>
      )}
    </mesh>
  );
}

// Ground grid component
function Ground() {
  return (
    <>
      <gridHelper args={[20, 20, '#444', '#222']} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </>
  );
}

// Camera controller with WASD movement and mouse look
function CameraController() {
  const { camera, gl } = useThree();
  const moveSpeed = 0.1;
  const lookSpeed = 0.002;
  const keysPressed = useRef({});
  const mouseDown = useRef({ left: false, right: false });
  const lastMouse = useRef({ x: 0, y: 0 });
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));

  useEffect(() => {
    // Set initial camera position
    camera.position.set(0, 3, 8);
    euler.current.setFromQuaternion(camera.quaternion);

    const handleKeyDown = (e) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    const handleMouseDown = (e) => {
      if (e.button === 0) mouseDown.current.left = true;
      if (e.button === 2) mouseDown.current.right = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = (e) => {
      if (e.button === 0) mouseDown.current.left = false;
      if (e.button === 2) mouseDown.current.right = false;
    };

    const handleMouseMove = (e) => {
      if (!mouseDown.current.left && !mouseDown.current.right) return;

      const deltaX = e.clientX - lastMouse.current.x;
      const deltaY = e.clientY - lastMouse.current.y;

      if (mouseDown.current.left) {
        // Left click: rotate camera
        euler.current.y -= deltaX * lookSpeed;
        euler.current.x -= deltaY * lookSpeed;
        euler.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.current.x));
        camera.quaternion.setFromEuler(euler.current);
      } else if (mouseDown.current.right) {
        // Right click: pan camera
        const right = new THREE.Vector3();
        const up = new THREE.Vector3(0, 1, 0);
        camera.getWorldDirection(right);
        right.cross(up).normalize();

        camera.position.add(right.multiplyScalar(-deltaX * moveSpeed * 0.1));
        camera.position.y += deltaY * moveSpeed * 0.1;
      }

      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleWheel = (e) => {
      e.preventDefault();
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      camera.position.add(forward.multiplyScalar(-e.deltaY * 0.01));
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    gl.domElement.addEventListener('mousedown', handleMouseDown);
    gl.domElement.addEventListener('mouseup', handleMouseUp);
    gl.domElement.addEventListener('mousemove', handleMouseMove);
    gl.domElement.addEventListener('wheel', handleWheel);
    gl.domElement.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      gl.domElement.removeEventListener('mousedown', handleMouseDown);
      gl.domElement.removeEventListener('mouseup', handleMouseUp);
      gl.domElement.removeEventListener('mousemove', handleMouseMove);
      gl.domElement.removeEventListener('wheel', handleWheel);
      gl.domElement.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [camera, gl]);

  useFrame(() => {
    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();

    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    right.crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    if (keysPressed.current['w']) camera.position.add(forward.multiplyScalar(moveSpeed));
    if (keysPressed.current['s']) camera.position.add(forward.multiplyScalar(-moveSpeed));
    if (keysPressed.current['a']) camera.position.add(right.multiplyScalar(-moveSpeed));
    if (keysPressed.current['d']) camera.position.add(right.multiplyScalar(moveSpeed));
    if (keysPressed.current['q']) camera.position.y -= moveSpeed;
    if (keysPressed.current['e']) camera.position.y += moveSpeed;
  });

  return null;
}

export default function SceneView3D() {
  const { elements, selectedId, setSelectedId } = useScene();

  return (
    <div className="scene-view-3d">
      <div className="view-label">
        3D View - WASD to move, QE for up/down, Left-click drag to look, Right-click drag to pan, Scroll to zoom
      </div>
      <Canvas
        shadows
        camera={{ fov: 75, near: 0.1, far: 1000 }}
        onClick={() => setSelectedId(null)}
      >
        <CameraController />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-10, 10, -5]} intensity={0.5} />

        <Ground />

        {elements.map((element) => (
          <SceneElement
            key={element.id}
            element={element}
            isSelected={element.id === selectedId}
            onSelect={setSelectedId}
          />
        ))}
      </Canvas>
    </div>
  );
}
