// AI-powered scene parser that converts text descriptions into 3D scene elements
// Uses rule-based NLP for fast, free scene generation

const ELEMENT_TYPES = {
  // Characters
  person: { type: 'character', color: '#FFD700', scale: [1, 2, 0.5] },
  man: { type: 'character', color: '#4A90E2', scale: [1, 2, 0.5] },
  woman: { type: 'character', color: '#E94B8A', scale: [1, 2, 0.5] },
  child: { type: 'character', color: '#FFB347', scale: [0.7, 1.3, 0.4] },
  hero: { type: 'character', color: '#DC143C', scale: [1, 2, 0.5] },
  villain: { type: 'character', color: '#2E0854', scale: [1, 2, 0.5] },

  // Furniture
  table: { type: 'furniture', color: '#8B4513', scale: [2, 0.8, 1] },
  chair: { type: 'furniture', color: '#654321', scale: [0.8, 1.2, 0.8] },
  desk: { type: 'furniture', color: '#8B4513', scale: [2, 1, 1] },
  bed: { type: 'furniture', color: '#DEB887', scale: [2, 0.5, 3] },
  couch: { type: 'furniture', color: '#704214', scale: [3, 1, 1.5] },

  // Architecture
  door: { type: 'architecture', color: '#654321', scale: [1.5, 2.5, 0.2] },
  window: { type: 'architecture', color: '#87CEEB', scale: [1.5, 1.5, 0.2] },
  wall: { type: 'architecture', color: '#D3D3D3', scale: [4, 3, 0.3] },

  // Props
  box: { type: 'prop', color: '#CD853F', scale: [1, 1, 1] },
  crate: { type: 'prop', color: '#8B7355', scale: [1.2, 1.2, 1.2] },
  barrel: { type: 'prop', color: '#654321', scale: [0.8, 1, 0.8] },
  tree: { type: 'prop', color: '#228B22', scale: [1, 3, 1] },
  car: { type: 'prop', color: '#FF4500', scale: [2, 1.5, 4] },
  building: { type: 'prop', color: '#808080', scale: [4, 6, 4] },
};

const POSITIONS = {
  left: -4,
  center: 0,
  middle: 0,
  right: 4,
  'far left': -6,
  'far right': 6,
  front: -2,
  back: 2,
  'far back': 4,
};

const COLORS = {
  red: '#FF0000',
  blue: '#0000FF',
  green: '#00FF00',
  yellow: '#FFFF00',
  orange: '#FFA500',
  purple: '#800080',
  pink: '#FFC0CB',
  brown: '#8B4513',
  black: '#000000',
  white: '#FFFFFF',
  gray: '#808080',
  grey: '#808080',
};

const POSES = {
  standing: 'standing',
  stands: 'standing',
  stand: 'standing',
  walking: 'walking',
  walks: 'walking',
  walk: 'walking',
  running: 'running',
  runs: 'running',
  run: 'running',
  sitting: 'sitting',
  sits: 'sitting',
  sit: 'sitting',
  seated: 'sitting',
  pointing: 'pointing',
  points: 'pointing',
  point: 'pointing',
  fighting: 'fighting',
  fights: 'fighting',
  fight: 'fighting',
  attacking: 'fighting',
  crouching: 'crouching',
  crouches: 'crouching',
  crouch: 'crouching',
  hiding: 'crouching',
};

export function parseSceneDescription(description) {
  const elements = [];
  let elementId = 1;

  // Convert to lowercase for easier parsing
  const text = description.toLowerCase();

  // Split into sentences
  const sentences = text.split(/[.!;]/).filter(s => s.trim());

  let currentZ = 0; // Track depth for sequential placement

  sentences.forEach((sentence, sentenceIndex) => {
    const words = sentence.trim().split(/\s+/);

    // Look for element types
    Object.keys(ELEMENT_TYPES).forEach(elementType => {
      const regex = new RegExp(`\\b(${elementType}s?|a ${elementType}|an ${elementType}|the ${elementType})\\b`, 'gi');
      const matches = sentence.match(regex);

      if (matches) {
        matches.forEach((match, matchIndex) => {
          const template = ELEMENT_TYPES[elementType];

          // Determine position
          let x = 0;
          let z = currentZ;
          let y = 0;

          // Check for position keywords
          Object.keys(POSITIONS).forEach(posKey => {
            if (sentence.includes(posKey)) {
              if (posKey.includes('left') || posKey.includes('right')) {
                x = POSITIONS[posKey];
              } else if (posKey.includes('front') || posKey.includes('back')) {
                z = POSITIONS[posKey];
              }
            }
          });

          // Check for "on" relationships (e.g., "book on table")
          const onMatch = sentence.match(/on (?:the |a )?(\w+)/);
          if (onMatch && elements.length > 0) {
            // Place on top of last element
            const lastElement = elements[elements.length - 1];
            x = lastElement.position[0];
            z = lastElement.position[2];
            y = lastElement.position[1] + lastElement.scale[1] / 2 + template.scale[1] / 2;
          }

          // Check for color modifiers
          let color = template.color;
          Object.keys(COLORS).forEach(colorKey => {
            if (sentence.includes(colorKey)) {
              color = COLORS[colorKey];
            }
          });

          // Check for pose keywords (only for characters)
          let pose = 'standing';
          if (template.type === 'character') {
            Object.keys(POSES).forEach(poseKey => {
              if (sentence.includes(poseKey)) {
                pose = POSES[poseKey];
              }
            });
          }

          // Add some variation if multiple of same type
          const offset = matchIndex * 1.5;

          elements.push({
            id: elementId++,
            type: elementType,
            category: template.type,
            position: [x + (matchIndex > 0 ? offset : 0), y, z],
            rotation: [0, 0, 0],
            scale: [...template.scale],
            color: color,
            pose: pose,
          });
        });

        currentZ += 1.5; // Move next elements back a bit
      }
    });
  });

  // If no elements found, provide a helpful default
  if (elements.length === 0) {
    elements.push({
      id: 1,
      type: 'person',
      category: 'character',
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 2, 0.5],
      color: '#FFD700',
    });
  }

  return elements;
}

// Example usage and suggestions
export const EXAMPLE_DESCRIPTIONS = [
  "A hero standing in the center. A villain crouching on the left. A door on the right.",
  "A man and a woman sitting at a table. A window behind them.",
  "A desk with a chair. A person pointing by the door.",
  "A hero fighting a villain. A child running away. A car in the back.",
  "A person walking with a tree on the left and a building on the right.",
  "Two characters: one sitting on a couch, another standing by a window.",
];
