import React, { useState } from 'react';
import { parseSceneDescription, EXAMPLE_DESCRIPTIONS } from '../utils/sceneParser';
import { useScene } from '../store/SceneContext';
import './TextInput.css';

export default function TextInput() {
  const [description, setDescription] = useState('');
  const [showExamples, setShowExamples] = useState(true);
  const { loadScene } = useScene();

  const handleGenerate = () => {
    if (description.trim()) {
      const elements = parseSceneDescription(description);
      loadScene(elements);
      setShowExamples(false);
    }
  };

  const handleExample = (example) => {
    setDescription(example);
    const elements = parseSceneDescription(example);
    loadScene(elements);
    setShowExamples(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleGenerate();
    }
  };

  return (
    <div className="text-input-container">
      <div className="text-input-header">
        <h2>Describe Your Comic Scene</h2>
      </div>

      <div className="text-input-box">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Describe your scene... (e.g., 'A hero stands in the center. A villain on the left. A door on the right.')"
          rows={4}
        />
        <button onClick={handleGenerate} className="generate-btn">
          Generate Scene (Ctrl+Enter)
        </button>
      </div>

      {showExamples && (
        <div className="examples">
          <h3>Try these examples:</h3>
          <div className="example-list">
            {EXAMPLE_DESCRIPTIONS.map((example, index) => (
              <button
                key={index}
                onClick={() => handleExample(example)}
                className="example-btn"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
