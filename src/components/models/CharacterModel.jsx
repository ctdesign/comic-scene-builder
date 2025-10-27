import React, { useRef } from 'react';
import * as THREE from 'three';

// Character model with recognizable body parts and posing
export default function CharacterModel({ element, isSelected, onSelect }) {
  const groupRef = useRef();
  const pose = element.pose || 'standing';

  // Get pose angles
  const getPoseAngles = () => {
    switch (pose) {
      case 'standing':
        return {
          leftArm: [0, 0, 0.3],
          rightArm: [0, 0, -0.3],
          leftLeg: [0, 0, 0],
          rightLeg: [0, 0, 0],
          torso: [0, 0, 0],
        };
      case 'walking':
        return {
          leftArm: [0.5, 0, 0.2],
          rightArm: [-0.5, 0, -0.2],
          leftLeg: [0.4, 0, 0],
          rightLeg: [-0.4, 0, 0],
          torso: [0.1, 0, 0],
        };
      case 'running':
        return {
          leftArm: [0.8, 0, 0.3],
          rightArm: [-0.8, 0, -0.3],
          leftLeg: [0.6, 0, 0],
          rightLeg: [-0.6, 0, 0],
          torso: [0.2, 0, 0],
        };
      case 'sitting':
        return {
          leftArm: [0, 0, 0.3],
          rightArm: [0, 0, -0.3],
          leftLeg: [1.5, 0, 0.1],
          rightLeg: [1.5, 0, -0.1],
          torso: [0, 0, 0],
        };
      case 'pointing':
        return {
          leftArm: [0, 0, 0.3],
          rightArm: [-1.5, 0, 0.5],
          leftLeg: [0, 0, 0],
          rightLeg: [0, 0, 0],
          torso: [0, 0.3, 0],
        };
      case 'fighting':
        return {
          leftArm: [-1.2, 0.5, 0.8],
          rightArm: [-0.8, -0.3, 0],
          leftLeg: [0.3, 0, 0.2],
          rightLeg: [-0.2, 0, -0.2],
          torso: [0, 0.4, 0.2],
        };
      case 'crouching':
        return {
          leftArm: [-0.5, 0, 0.5],
          rightArm: [-0.5, 0, -0.5],
          leftLeg: [1.2, 0, 0.1],
          rightLeg: [1.2, 0, -0.1],
          torso: [0.3, 0, 0],
        };
      default:
        return {
          leftArm: [0, 0, 0.3],
          rightArm: [0, 0, -0.3],
          leftLeg: [0, 0, 0],
          rightLeg: [0, 0, 0],
          torso: [0, 0, 0],
        };
    }
  };

  const angles = getPoseAngles();
  const scale = element.scale || [1, 1, 1];
  const color = element.color || '#FFD700';

  // Adjust Y position based on pose
  let yOffset = 0;
  if (pose === 'sitting') yOffset = -0.3;
  if (pose === 'crouching') yOffset = -0.4;

  return (
    <group
      ref={groupRef}
      position={[element.position[0], element.position[1] + yOffset, element.position[2]]}
      rotation={element.rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      {/* Head */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={isSelected ? '#4A90E2' : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>

      {/* Face features */}
      {/* Eyes */}
      <mesh position={[-0.05, 0.78, 0.14]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.05, 0.78, 0.14]} castShadow>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 0.75, 0.15]} castShadow>
        <coneGeometry args={[0.02, 0.05, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 0.58, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.1, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={isSelected ? '#4A90E2' : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>

      {/* Torso */}
      <group position={[0, 0, 0]} rotation={angles.torso}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[0.35, 0.5, 0.2]} />
          <meshStandardMaterial
            color={color}
            emissive={isSelected ? '#4A90E2' : '#000000'}
            emissiveIntensity={isSelected ? 0.3 : 0}
          />
        </mesh>

        {/* Left Arm */}
        <group position={[-0.2, 0.4, 0]}>
          <group rotation={angles.leftArm}>
            {/* Upper arm */}
            <mesh position={[0, -0.15, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={isSelected ? '#4A90E2' : '#000000'}
                emissiveIntensity={isSelected ? 0.3 : 0}
              />
            </mesh>
            {/* Lower arm */}
            <mesh position={[0, -0.4, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.25, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={isSelected ? '#4A90E2' : '#000000'}
                emissiveIntensity={isSelected ? 0.3 : 0}
              />
            </mesh>
            {/* Hand */}
            <mesh position={[0, -0.55, 0]} castShadow>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={isSelected ? '#4A90E2' : '#000000'}
                emissiveIntensity={isSelected ? 0.3 : 0}
              />
            </mesh>
          </group>
        </group>

        {/* Right Arm */}
        <group position={[0.2, 0.4, 0]}>
          <group rotation={angles.rightArm}>
            {/* Upper arm */}
            <mesh position={[0, -0.15, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={isSelected ? '#4A90E2' : '#000000'}
                emissiveIntensity={isSelected ? 0.3 : 0}
              />
            </mesh>
            {/* Lower arm */}
            <mesh position={[0, -0.4, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.25, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={isSelected ? '#4A90E2' : '#000000'}
                emissiveIntensity={isSelected ? 0.3 : 0}
              />
            </mesh>
            {/* Hand */}
            <mesh position={[0, -0.55, 0]} castShadow>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial
                color={color}
                emissive={isSelected ? '#4A90E2' : '#000000'}
                emissiveIntensity={isSelected ? 0.3 : 0}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Hips */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.15, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={isSelected ? '#4A90E2' : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>

      {/* Left Leg */}
      <group position={[-0.08, -0.1, 0]}>
        <group rotation={angles.leftLeg}>
          {/* Upper leg */}
          <mesh position={[0, -0.2, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.06, 0.4, 8]} />
            <meshStandardMaterial
              color={color}
              emissive={isSelected ? '#4A90E2' : '#000000'}
              emissiveIntensity={isSelected ? 0.3 : 0}
            />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.5, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.35, 8]} />
            <meshStandardMaterial
              color={color}
              emissive={isSelected ? '#4A90E2' : '#000000'}
              emissiveIntensity={isSelected ? 0.3 : 0}
            />
          </mesh>
          {/* Foot */}
          <mesh position={[0, -0.7, 0.05]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.15]} />
            <meshStandardMaterial
              color={color}
              emissive={isSelected ? '#4A90E2' : '#000000'}
              emissiveIntensity={isSelected ? 0.3 : 0}
            />
          </mesh>
        </group>
      </group>

      {/* Right Leg */}
      <group position={[0.08, -0.1, 0]}>
        <group rotation={angles.rightLeg}>
          {/* Upper leg */}
          <mesh position={[0, -0.2, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.06, 0.4, 8]} />
            <meshStandardMaterial
              color={color}
              emissive={isSelected ? '#4A90E2' : '#000000'}
              emissiveIntensity={isSelected ? 0.3 : 0}
            />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.5, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.35, 8]} />
            <meshStandardMaterial
              color={color}
              emissive={isSelected ? '#4A90E2' : '#000000'}
              emissiveIntensity={isSelected ? 0.3 : 0}
            />
          </mesh>
          {/* Foot */}
          <mesh position={[0, -0.7, 0.05]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.15]} />
            <meshStandardMaterial
              color={color}
              emissive={isSelected ? '#4A90E2' : '#000000'}
              emissiveIntensity={isSelected ? 0.3 : 0}
            />
          </mesh>
        </group>
      </group>

      {/* Selection outline */}
      {isSelected && (
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[0.5, 1.5, 0.5]} />
          <meshBasicMaterial color="#4A90E2" wireframe transparent opacity={0.3} />
        </mesh>
      )}
    </group>
  );
}
