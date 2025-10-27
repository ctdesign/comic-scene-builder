import React, { useRef, useState, useEffect } from 'react';
import { useScene } from '../store/SceneContext';
import './SceneBuilder2D.css';

export default function SceneBuilder2D() {
  const canvasRef = useRef(null);
  const { elements, selectedId, setSelectedId, updateElement } = useScene();
  const [isDragging, setIsDragging] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(40); // pixels per unit

  // Convert world coordinates to canvas coordinates
  const worldToCanvas = (x, z) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    return {
      x: canvas.width / 2 + x * zoom + offset.x,
      y: canvas.height / 2 + z * zoom + offset.y,
    };
  };

  // Convert canvas coordinates to world coordinates
  const canvasToWorld = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, z: 0 };
    return {
      x: (x - canvas.width / 2 - offset.x) / zoom,
      z: (y - canvas.height / 2 - offset.y) / zoom,
    };
  };

  // Draw the scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    const gridSize = zoom;
    const startX = ((offset.x % gridSize) + gridSize) % gridSize;
    const startY = ((offset.y % gridSize) + gridSize) % gridSize;

    for (let x = startX; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = startY; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw center axes
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    const centerX = canvas.width / 2 + offset.x;
    const centerY = canvas.height / 2 + offset.y;
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.stroke();

    // Draw elements
    elements.forEach((element) => {
      const pos = worldToCanvas(element.position[0], element.position[2]);
      const width = element.scale[0] * zoom;
      const height = element.scale[2] * zoom;

      // Draw shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(pos.x - width / 2 + 3, pos.y - height / 2 + 3, width, height);

      // Draw element
      ctx.fillStyle = element.color;
      ctx.fillRect(pos.x - width / 2, pos.y - height / 2, width, height);

      // Draw selection highlight
      if (element.id === selectedId) {
        ctx.strokeStyle = '#4A90E2';
        ctx.lineWidth = 3;
        ctx.strokeRect(pos.x - width / 2, pos.y - height / 2, width, height);
      } else {
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 1;
        ctx.strokeRect(pos.x - width / 2, pos.y - height / 2, width, height);
      }

      // Draw label
      ctx.fillStyle = '#fff';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(element.type, pos.x, pos.y - height / 2 - 5);
    });
  }, [elements, selectedId, offset, zoom]);

  const handleMouseDown = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Check if clicking on an element
    let clickedElement = null;
    for (let i = elements.length - 1; i >= 0; i--) {
      const element = elements[i];
      const pos = worldToCanvas(element.position[0], element.position[2]);
      const width = element.scale[0] * zoom;
      const height = element.scale[2] * zoom;

      if (
        mouseX >= pos.x - width / 2 &&
        mouseX <= pos.x + width / 2 &&
        mouseY >= pos.y - height / 2 &&
        mouseY <= pos.y + height / 2
      ) {
        clickedElement = element;
        break;
      }
    }

    if (clickedElement) {
      setSelectedId(clickedElement.id);
      setIsDragging(true);
      setDragStart({ x: mouseX, y: mouseY });
    } else {
      setSelectedId(null);
      setIsPanning(true);
      setDragStart({ x: mouseX, y: mouseY });
    }
  };

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDragging && selectedId) {
      const dx = mouseX - dragStart.x;
      const dy = mouseY - dragStart.y;
      const worldDx = dx / zoom;
      const worldDz = dy / zoom;

      const element = elements.find(el => el.id === selectedId);
      if (element) {
        updateElement(selectedId, {
          position: [
            element.position[0] + worldDx,
            element.position[1],
            element.position[2] + worldDz,
          ],
        });
      }
      setDragStart({ x: mouseX, y: mouseY });
    } else if (isPanning) {
      const dx = mouseX - dragStart.x;
      const dy = mouseY - dragStart.y;
      setOffset({ x: offset.x + dx, y: offset.y + dy });
      setDragStart({ x: mouseX, y: mouseY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsPanning(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(Math.max(10, Math.min(100, zoom * delta)));
  };

  return (
    <div className="scene-builder-2d">
      <div className="view-label">2D Plan View - Drag to move objects, Drag empty space to pan, Scroll to zoom</div>
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />
    </div>
  );
}
