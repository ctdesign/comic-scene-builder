import React, { createContext, useContext, useState } from 'react';

const SceneContext = createContext();

export function SceneProvider({ children }) {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [viewMode, setViewMode] = useState('2d'); // '2d' or '3d'

  const addElement = (element) => {
    setElements([...elements, { ...element, id: Date.now() }]);
  };

  const updateElement = (id, updates) => {
    setElements(elements.map(el =>
      el.id === id ? { ...el, ...updates } : el
    ));
  };

  const deleteElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const duplicateElement = (id) => {
    const element = elements.find(el => el.id === id);
    if (element) {
      const newElement = {
        ...element,
        id: Date.now(),
        position: [
          element.position[0] + 1,
          element.position[1],
          element.position[2] + 1
        ]
      };
      setElements([...elements, newElement]);
    }
  };

  const clearScene = () => {
    setElements([]);
    setSelectedId(null);
  };

  const loadScene = (newElements) => {
    setElements(newElements);
    setSelectedId(null);
  };

  const selectedElement = elements.find(el => el.id === selectedId);

  return (
    <SceneContext.Provider value={{
      elements,
      selectedId,
      selectedElement,
      viewMode,
      setViewMode,
      setSelectedId,
      addElement,
      updateElement,
      deleteElement,
      duplicateElement,
      clearScene,
      loadScene,
    }}>
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const context = useContext(SceneContext);
  if (!context) {
    throw new Error('useScene must be used within a SceneProvider');
  }
  return context;
}
