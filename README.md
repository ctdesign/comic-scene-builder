# Comic Scene Builder

An AI-powered prototype for creating comic scenes using text descriptions. Generate low-polygon 3D scenes that you can edit in a 2D plan view and explore in 3D.

## Features

- **AI-Powered Scene Generation**: Describe your scene in natural language and watch it come to life
- **2D Plan View**: Top-down view for precise placement and editing
- **3D Walkthrough**: Immersive 3D view with first-person controls
- **Full Editing Controls**: Position, rotation, scale, and color customization
- **Interactive Controls**: Borrowed from professional 3D modeling tools

## Controls

### 2D Plan View
- **Drag element**: Click and drag to reposition
- **Pan view**: Click empty space and drag
- **Zoom**: Mouse wheel

### 3D View
- **Movement**: W/A/S/D keys to move forward/left/back/right
- **Up/Down**: Q/E keys
- **Look around**: Left-click and drag
- **Pan camera**: Right-click and drag
- **Zoom**: Mouse wheel

### Editing
- **Select**: Click any element in either view
- **Transform**: Use the toolbar to adjust Position, Rotation, Scale
- **Color**: Choose any color with the color picker
- **Duplicate**: Create copies of selected elements
- **Delete**: Remove elements or clear the entire scene

## How to Use

### 1. Describe Your Scene
Type a natural description in the text box, for example:
- "A hero stands in the center. A villain on the left. A door on the right."
- "A man and a woman sit at a table. A window behind them."
- "Three characters in an alley with trash cans and a car."

### 2. Generate
Click "Generate Scene" or press Ctrl+Enter

### 3. Edit
- Switch between 2D and 3D views using the toggle buttons
- Click elements to select them
- Use the toolbar to fine-tune positions, rotations, scales, and colors
- Drag elements in 2D view for quick repositioning

### 4. Navigate
- Explore your scene in 3D view using WASD controls
- Perfect for checking perspective and composition

## Supported Elements

### Characters
- person, man, woman, child, hero, villain

### Furniture
- table, chair, desk, bed, couch

### Architecture
- door, window, wall

### Props
- box, crate, barrel, tree, car, building

## Installation & Running

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# The app will open at http://localhost:3000
```

## Tech Stack

- **React** - UI framework
- **Three.js** - 3D rendering
- **React Three Fiber** - React renderer for Three.js
- **Vite** - Build tool and dev server

## Project Structure

```
src/
├── components/
│   ├── TextInput.jsx          # Scene description input
│   ├── SceneBuilder2D.jsx     # 2D top-down editor
│   ├── SceneView3D.jsx        # 3D walkthrough view
│   └── Toolbar.jsx            # Element editing controls
├── store/
│   └── SceneContext.jsx       # State management
├── utils/
│   └── sceneParser.js         # AI scene parser
├── App.jsx                     # Main application
└── main.jsx                    # Entry point
```

## Future Enhancements

- Export scenes as images or 3D models
- More element types (props, effects, lighting)
- Advanced AI with actual LLM integration
- Scene templates and presets
- Collaborative editing
- Animation timeline

## License

MIT
