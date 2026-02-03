# React Three Fiber GLTF Animation Viewer

A modern web application for viewing and animating GLTF 3D models using React Three Fiber and Three.js.

## Features

- ✨ Interactive 3D scene with React Three Fiber
- 🎮 Orbital camera controls (drag to rotate, scroll to zoom)
- 🎬 Automatic GLTF animation playback
- 💡 Professional lighting setup with shadows
- 🎨 Modern UI with glassmorphic design
- 🚀 Hot module reloading for development

## Project Structure

```
Amiigo_animations/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── Model.jsx    # GLTF model component
│   │   ├── App.jsx          # Main app component
│   │   └── App.css          # Styling
│   └── package.json
├── server/               # Express backend
│   └── index.js         # Server configuration
├── public/              # Static assets
│   └── models/          # Place your .glb/.gltf files here
└── package.json         # Root package.json
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   cd client && npm install && cd ..
   ```

## Usage

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

This will start:
- Express server on `http://localhost:3000`
- Vite dev server on `http://localhost:5173`

### Individual Commands

- **Server only:** `npm run server`
- **Client only:** `npm run client`
- **Build client:** `npm run build`
- **Production:** `npm start`

## Adding Your GLTF Models

1. Place your `.glb` or `.gltf` files in the `public/models/` directory
2. Update the `modelPath` in `client/src/App.jsx`:
   ```javascript
   const modelPath = '/models/your-model.glb';
   ```

## Technologies Used

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Helper utilities for R3F

### Backend
- **Express** - Web server
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## Customization

### Lighting
Edit the lighting in `App.jsx` to change the scene atmosphere:
```javascript
<ambientLight intensity={0.5} />
<directionalLight position={[5, 5, 5]} intensity={1} />
```

### Camera
Adjust camera position and field of view:
```javascript
<PerspectiveCamera makeDefault position={[0, 1, 5]} fov={50} />
```

### Controls
Modify OrbitControls settings:
```javascript
<OrbitControls 
  minDistance={2}
  maxDistance={10}
  enableDamping
/>
```

### Animations
The `Model.jsx` component automatically plays the first animation in your GLTF file. You can customize animation behavior in the component.

## Tips

- **Performance:** For better performance, optimize your GLTF models using tools like [gltf-pipeline](https://github.com/CesiumGS/gltf-pipeline)
- **File Size:** Compress textures and reduce polygon count for web delivery
- **Formats:** `.glb` is preferred (binary) over `.gltf` (JSON) for smaller file sizes

## Troubleshooting

**Model not appearing?**
- Check the console for errors
- Verify the model path is correct
- Ensure the model is in the `public/models/` directory

**Animations not playing?**
- Verify your GLTF file contains animations
- Check the browser console for animation-related errors

**Performance issues?**
- Reduce model complexity
- Lower shadow map resolution
- Disable shadows if not needed

## License

ISC
