# Comic Scene Builder

An AI-powered prototype for creating comic scenes using text descriptions. Generate detailed 3D scenes with recognizable characters and objects that you can edit in a 2D plan view and explore in 3D.

## Features

- **AI-Powered Scene Generation**: Describe your scene in natural language and watch it come to life
- **Detailed Character Models**: Characters with recognizable body parts (head, torso, arms, legs, hands, feet, facial features)
- **Character Posing**: 7 different poses - standing, walking, running, sitting, pointing, fighting, crouching
- **Distinctive Object Geometry**: Each object type has its own unique 3D model (tables, chairs, cars, buildings, etc.)
- **2D Plan View**: Top-down view for precise placement and editing
- **3D Walkthrough**: Immersive 3D view with first-person controls
- **Full Editing Controls**: Position, rotation, scale, color, and pose customization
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
- **Pose** (characters only): Select from 7 different poses
- **Duplicate**: Create copies of selected elements
- **Delete**: Remove elements or clear the entire scene

## How to Use

### 1. Describe Your Scene
Type a natural description in the text box, for example:
- "A hero standing in the center. A villain crouching on the left. A door on the right."
- "A man and a woman sitting at a table. A window behind them."
- "A hero fighting a villain. A child running away. A car in the back."
- "A person walking with a tree on the left and a building on the right."

You can specify poses in your description: standing, walking, running, sitting, pointing, fighting, crouching

### 2. Generate
Click "Generate Scene" or press Ctrl+Enter

### 3. Edit
- Switch between 2D and 3D views using the toggle buttons
- Click elements to select them
- Use the toolbar to fine-tune positions, rotations, scales, colors, and poses
- Change character poses using the pose dropdown (standing, walking, running, sitting, pointing, fighting, crouching)
- Drag elements in 2D view for quick repositioning

### 4. Navigate
- Explore your scene in 3D view using WASD controls
- Perfect for checking perspective and composition

## Supported Elements

### Characters (with detailed body models and posing)
- person, man, woman, child, hero, villain
- **Poses**: standing, walking, running, sitting, pointing, fighting, crouching
- **Features**: Head with eyes and nose, torso, articulated arms and legs, hands and feet

### Furniture (with distinctive 3D models)
- **table**: Four-legged table with detailed tabletop
- **chair**: Chair with backrest and seat
- **desk**: Desk with drawer and handle
- **bed**: Bed with mattress, pillow, and headboard
- **couch**: Couch with armrests and cushions

### Architecture
- **door**: Door with panels and doorknob
- **window**: Window with four glass panes and frame
- **wall**: Solid wall structure

### Props (with unique geometries)
- **box/crate**: Wooden crate with plank details
- **barrel**: Cylindrical barrel with metal bands
- **tree**: Tree with trunk and layered foliage
- **car**: Car with body, cabin, windows, and wheels
- **building**: Multi-story building with windows and roof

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
