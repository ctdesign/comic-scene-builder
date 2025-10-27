import React from 'react';
import * as THREE from 'three';

// Detailed object models with recognizable shapes
export default function ObjectModel({ element, isSelected, onSelect }) {
  const renderObject = () => {
    const color = element.color || '#8B4513';
    const scale = element.scale || [1, 1, 1];
    const emissiveColor = isSelected ? '#4A90E2' : '#000000';
    const emissiveIntensity = isSelected ? 0.3 : 0;

    switch (element.type) {
      // Furniture
      case 'table':
        return (
          <group>
            {/* Table top */}
            <mesh position={[0, 0.35, 0]} castShadow>
              <boxGeometry args={[1, 0.05, 0.6]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Legs */}
            {[[-0.45, 0.175, -0.25], [0.45, 0.175, -0.25], [-0.45, 0.175, 0.25], [0.45, 0.175, 0.25]].map((pos, i) => (
              <mesh key={i} position={pos} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.35, 8]} />
                <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        );

      case 'chair':
        return (
          <group>
            {/* Seat */}
            <mesh position={[0, 0.25, 0]} castShadow>
              <boxGeometry args={[0.4, 0.05, 0.4]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Legs */}
            {[[-0.15, 0.125, -0.15], [0.15, 0.125, -0.15], [-0.15, 0.125, 0.15], [0.15, 0.125, 0.15]].map((pos, i) => (
              <mesh key={i} position={pos} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
                <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
            {/* Backrest */}
            <mesh position={[0, 0.5, -0.18]} castShadow>
              <boxGeometry args={[0.4, 0.5, 0.05]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Back support posts */}
            {[[-0.15, 0.4, -0.18], [0.15, 0.4, -0.18]].map((pos, i) => (
              <mesh key={`back-${i}`} position={pos} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
                <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        );

      case 'desk':
        return (
          <group>
            {/* Desktop */}
            <mesh position={[0, 0.4, 0]} castShadow>
              <boxGeometry args={[1, 0.05, 0.6]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Legs */}
            {[[-0.45, 0.2, -0.25], [0.45, 0.2, -0.25], [-0.45, 0.2, 0.25], [0.45, 0.2, 0.25]].map((pos, i) => (
              <mesh key={i} position={pos} castShadow>
                <boxGeometry args={[0.05, 0.4, 0.05]} />
                <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
            {/* Drawer */}
            <mesh position={[0.25, 0.25, 0]} castShadow>
              <boxGeometry args={[0.4, 0.12, 0.55]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Drawer handle */}
            <mesh position={[0.25, 0.25, 0.28]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} rotation={[0, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#444444" />
            </mesh>
          </group>
        );

      case 'bed':
        return (
          <group>
            {/* Mattress */}
            <mesh position={[0, 0.15, 0]} castShadow>
              <boxGeometry args={[0.9, 0.2, 1.5]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Pillow */}
            <mesh position={[0, 0.3, -0.6]} castShadow>
              <boxGeometry args={[0.6, 0.1, 0.3]} />
              <meshStandardMaterial color="#FFFFFF" emissive={emissiveColor} emissiveIntensity={emissiveIntensity * 0.5} />
            </mesh>
            {/* Headboard */}
            <mesh position={[0, 0.35, -0.8]} castShadow>
              <boxGeometry args={[1, 0.6, 0.1]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Legs */}
            {[[-0.4, 0.05, -0.7], [0.4, 0.05, -0.7], [-0.4, 0.05, 0.7], [0.4, 0.05, 0.7]].map((pos, i) => (
              <mesh key={i} position={pos} castShadow>
                <cylinderGeometry args={[0.03, 0.03, 0.1, 8]} />
                <meshStandardMaterial color="#444444" />
              </mesh>
            ))}
          </group>
        );

      case 'couch':
        return (
          <group>
            {/* Seat */}
            <mesh position={[0, 0.2, 0]} castShadow>
              <boxGeometry args={[1.5, 0.15, 0.7]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Back */}
            <mesh position={[0, 0.45, -0.3]} castShadow>
              <boxGeometry args={[1.5, 0.5, 0.15]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Left armrest */}
            <mesh position={[-0.7, 0.35, 0]} castShadow>
              <boxGeometry args={[0.1, 0.3, 0.7]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Right armrest */}
            <mesh position={[0.7, 0.35, 0]} castShadow>
              <boxGeometry args={[0.1, 0.3, 0.7]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Cushions */}
            {[-0.5, 0, 0.5].map((x, i) => (
              <mesh key={i} position={[x, 0.32, 0]} castShadow>
                <boxGeometry args={[0.45, 0.1, 0.65]} />
                <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
              </mesh>
            ))}
          </group>
        );

      // Architecture
      case 'door':
        return (
          <group>
            {/* Door frame */}
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[0.9, 2, 0.05]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Door panels */}
            <mesh position={[0, 0.6, 0.03]} castShadow>
              <boxGeometry args={[0.8, 0.7, 0.02]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, -0.6, 0.03]} castShadow>
              <boxGeometry args={[0.8, 0.7, 0.02]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Door knob */}
            <mesh position={[0.35, 0, 0.08]} castShadow>
              <sphereGeometry args={[0.04, 16, 16]} />
              <meshStandardMaterial color="#C0C0C0" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );

      case 'window':
        return (
          <group>
            {/* Window frame */}
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[0.8, 1, 0.05]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Glass panes */}
            <mesh position={[-0.2, 0.25, 0.03]} castShadow>
              <boxGeometry args={[0.35, 0.45, 0.01]} />
              <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} emissive={emissiveColor} emissiveIntensity={emissiveIntensity * 0.3} />
            </mesh>
            <mesh position={[0.2, 0.25, 0.03]} castShadow>
              <boxGeometry args={[0.35, 0.45, 0.01]} />
              <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} emissive={emissiveColor} emissiveIntensity={emissiveIntensity * 0.3} />
            </mesh>
            <mesh position={[-0.2, -0.25, 0.03]} castShadow>
              <boxGeometry args={[0.35, 0.45, 0.01]} />
              <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} emissive={emissiveColor} emissiveIntensity={emissiveIntensity * 0.3} />
            </mesh>
            <mesh position={[0.2, -0.25, 0.03]} castShadow>
              <boxGeometry args={[0.35, 0.45, 0.01]} />
              <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} emissive={emissiveColor} emissiveIntensity={emissiveIntensity * 0.3} />
            </mesh>
          </group>
        );

      case 'wall':
        return (
          <mesh castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );

      // Props
      case 'box':
      case 'crate':
        return (
          <group>
            <mesh castShadow>
              <boxGeometry args={[0.8, 0.8, 0.8]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Wood planks detail */}
            {[-0.2, 0, 0.2].map((y, i) => (
              <mesh key={i} position={[0, y, 0.41]} castShadow>
                <boxGeometry args={[0.82, 0.05, 0.02]} />
                <meshStandardMaterial color="#654321" />
              </mesh>
            ))}
          </group>
        );

      case 'barrel':
        return (
          <group>
            <mesh castShadow rotation={[0, 0, 0]}>
              <cylinderGeometry args={[0.4, 0.35, 1, 16]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Metal bands */}
            {[-0.3, 0, 0.3].map((y, i) => (
              <mesh key={i} position={[0, y, 0]} castShadow>
                <torusGeometry args={[0.38, 0.03, 8, 16]} rotation={[Math.PI / 2, 0, 0]} />
                <meshStandardMaterial color="#444444" metalness={0.8} />
              </mesh>
            ))}
          </group>
        );

      case 'tree':
        return (
          <group>
            {/* Trunk */}
            <mesh position={[0, 0.5, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.2, 1, 8]} />
              <meshStandardMaterial color="#654321" emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Foliage layers */}
            <mesh position={[0, 1.2, 0]} castShadow>
              <coneGeometry args={[0.6, 0.8, 8]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, 1.6, 0]} castShadow>
              <coneGeometry args={[0.5, 0.7, 8]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            <mesh position={[0, 1.95, 0]} castShadow>
              <coneGeometry args={[0.4, 0.6, 8]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        );

      case 'car':
        return (
          <group>
            {/* Body */}
            <mesh position={[0, 0.3, 0]} castShadow>
              <boxGeometry args={[1.8, 0.5, 1]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} metalness={0.6} roughness={0.4} />
            </mesh>
            {/* Cabin */}
            <mesh position={[0, 0.7, 0]} castShadow>
              <boxGeometry args={[1.2, 0.5, 0.9]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} metalness={0.6} roughness={0.4} />
            </mesh>
            {/* Windows */}
            <mesh position={[0.3, 0.7, 0]} castShadow>
              <boxGeometry args={[0.5, 0.4, 0.92]} />
              <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} />
            </mesh>
            <mesh position={[-0.3, 0.7, 0]} castShadow>
              <boxGeometry args={[0.5, 0.4, 0.92]} />
              <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} />
            </mesh>
            {/* Wheels */}
            {[[-0.6, 0.15, -0.45], [-0.6, 0.15, 0.45], [0.6, 0.15, -0.45], [0.6, 0.15, 0.45]].map((pos, i) => (
              <mesh key={i} position={pos} castShadow rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
                <meshStandardMaterial color="#222222" metalness={0.3} roughness={0.7} />
              </mesh>
            ))}
          </group>
        );

      case 'building':
        return (
          <group>
            {/* Main structure */}
            <mesh position={[0, 1.5, 0]} castShadow>
              <boxGeometry args={[2, 3, 2]} />
              <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
            {/* Windows */}
            {[
              [0.6, 2.2, 1.01], [0, 2.2, 1.01], [-0.6, 2.2, 1.01],
              [0.6, 1.5, 1.01], [0, 1.5, 1.01], [-0.6, 1.5, 1.01],
              [0.6, 0.8, 1.01], [0, 0.8, 1.01], [-0.6, 0.8, 1.01],
            ].map((pos, i) => (
              <mesh key={i} position={pos} castShadow>
                <boxGeometry args={[0.3, 0.4, 0.05]} />
                <meshStandardMaterial color="#87CEEB" emissive="#FFFFCC" emissiveIntensity={0.3} />
              </mesh>
            ))}
            {/* Door */}
            <mesh position={[0, 0.3, 1.01]} castShadow>
              <boxGeometry args={[0.4, 0.6, 0.05]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
            {/* Roof */}
            <mesh position={[0, 3.2, 0]} castShadow>
              <coneGeometry args={[1.5, 0.6, 4]} rotation={[0, Math.PI / 4, 0]} />
              <meshStandardMaterial color="#8B4513" emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
            </mesh>
          </group>
        );

      default:
        // Default box for unknown types
        return (
          <mesh castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={color} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} />
          </mesh>
        );
    }
  };

  return (
    <group
      position={element.position}
      rotation={element.rotation}
      scale={element.scale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      {renderObject()}
      {isSelected && (
        <mesh>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshBasicMaterial color="#4A90E2" wireframe transparent opacity={0.3} />
        </mesh>
      )}
    </group>
  );
}
