import React from 'react';
import { useScene } from '../store/SceneContext';
import './Toolbar.css';

export default function Toolbar() {
  const {
    selectedElement,
    updateElement,
    duplicateElement,
    deleteElement,
    clearScene,
  } = useScene();

  if (!selectedElement) {
    return (
      <div className="toolbar">
        <div className="toolbar-section">
          <h3>No Element Selected</h3>
          <p>Click an element to edit it</p>
        </div>
        <div className="toolbar-section">
          <button onClick={clearScene} className="danger-btn">
            Clear Scene
          </button>
        </div>
      </div>
    );
  }

  const handlePositionChange = (axis, value) => {
    const newPosition = [...selectedElement.position];
    const axisIndex = axis === 'x' ? 0 : axis === 'y' ? 1 : 2;
    newPosition[axisIndex] = parseFloat(value) || 0;
    updateElement(selectedElement.id, { position: newPosition });
  };

  const handleRotationChange = (axis, value) => {
    const newRotation = [...selectedElement.rotation];
    const axisIndex = axis === 'x' ? 0 : axis === 'y' ? 1 : 2;
    newRotation[axisIndex] = (parseFloat(value) || 0) * (Math.PI / 180);
    updateElement(selectedElement.id, { rotation: newRotation });
  };

  const handleScaleChange = (axis, value) => {
    const newScale = [...selectedElement.scale];
    const axisIndex = axis === 'x' ? 0 : axis === 'y' ? 1 : 2;
    newScale[axisIndex] = Math.max(0.1, parseFloat(value) || 1);
    updateElement(selectedElement.id, { scale: newScale });
  };

  const handleColorChange = (value) => {
    updateElement(selectedElement.id, { color: value });
  };

  const handlePoseChange = (value) => {
    updateElement(selectedElement.id, { pose: value });
  };

  return (
    <div className="toolbar">
      <div className="toolbar-header">
        <h3>Edit: {selectedElement.type}</h3>
        <span className="element-category">{selectedElement.category}</span>
      </div>

      <div className="toolbar-section">
        <h4>Position</h4>
        <div className="control-group">
          <label>
            X:
            <input
              type="number"
              step="0.1"
              value={selectedElement.position[0].toFixed(2)}
              onChange={(e) => handlePositionChange('x', e.target.value)}
            />
          </label>
          <label>
            Y:
            <input
              type="number"
              step="0.1"
              value={selectedElement.position[1].toFixed(2)}
              onChange={(e) => handlePositionChange('y', e.target.value)}
            />
          </label>
          <label>
            Z:
            <input
              type="number"
              step="0.1"
              value={selectedElement.position[2].toFixed(2)}
              onChange={(e) => handlePositionChange('z', e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Rotation (degrees)</h4>
        <div className="control-group">
          <label>
            X:
            <input
              type="number"
              step="5"
              value={(selectedElement.rotation[0] * (180 / Math.PI)).toFixed(0)}
              onChange={(e) => handleRotationChange('x', e.target.value)}
            />
          </label>
          <label>
            Y:
            <input
              type="number"
              step="5"
              value={(selectedElement.rotation[1] * (180 / Math.PI)).toFixed(0)}
              onChange={(e) => handleRotationChange('y', e.target.value)}
            />
          </label>
          <label>
            Z:
            <input
              type="number"
              step="5"
              value={(selectedElement.rotation[2] * (180 / Math.PI)).toFixed(0)}
              onChange={(e) => handleRotationChange('z', e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Scale</h4>
        <div className="control-group">
          <label>
            X:
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={selectedElement.scale[0].toFixed(2)}
              onChange={(e) => handleScaleChange('x', e.target.value)}
            />
          </label>
          <label>
            Y:
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={selectedElement.scale[1].toFixed(2)}
              onChange={(e) => handleScaleChange('y', e.target.value)}
            />
          </label>
          <label>
            Z:
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={selectedElement.scale[2].toFixed(2)}
              onChange={(e) => handleScaleChange('z', e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>Color</h4>
        <div className="color-picker">
          <input
            type="color"
            value={selectedElement.color}
            onChange={(e) => handleColorChange(e.target.value)}
          />
          <span className="color-value">{selectedElement.color}</span>
        </div>
      </div>

      {selectedElement.category === 'character' && (
        <div className="toolbar-section">
          <h4>Pose</h4>
          <select
            value={selectedElement.pose || 'standing'}
            onChange={(e) => handlePoseChange(e.target.value)}
            className="pose-select"
          >
            <option value="standing">Standing</option>
            <option value="walking">Walking</option>
            <option value="running">Running</option>
            <option value="sitting">Sitting</option>
            <option value="pointing">Pointing</option>
            <option value="fighting">Fighting</option>
            <option value="crouching">Crouching</option>
          </select>
        </div>
      )}

      <div className="toolbar-section">
        <h4>Actions</h4>
        <div className="action-buttons">
          <button onClick={() => duplicateElement(selectedElement.id)} className="action-btn">
            Duplicate
          </button>
          <button onClick={() => deleteElement(selectedElement.id)} className="danger-btn">
            Delete
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <button onClick={clearScene} className="danger-btn">
          Clear Scene
        </button>
      </div>
    </div>
  );
}
