# 🧊 Zen Rubik's Cube

A soothing, soul-calming 3D Rubik's Cube animation built with Next.js, React Three Fiber, and Three.js.

## ✨ Features

- **Soft Pastel Gradients**: Beautiful blues, purples, and aqua tones
- **Smooth Auto-Rotation**: Gentle, continuous 3D rotation
- **Realistic Self-Solving**: Uses actual Rubik's Cube algorithms (Sexy Move, Sune, T-Perm, etc.)
- **Sequential Moves**: Smooth, player-like cubing animations with proper state tracking
- **Premium Materials**: Soft lighting, beveled edges, silky finish
- **Fully Responsive**: Works on all screen sizes
- **Zero Config**: Runs immediately after installation

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization Guide

### Adjust Rotation Speed

Edit `components/RubiksCube.tsx`, line ~70:

```typescript
cubeGroupRef.current.rotation.y += delta * 0.1 // Change 0.1 to speed up/slow down
cubeGroupRef.current.rotation.x += delta * 0.05 // Change 0.05 for X-axis speed
```

### Change Move Speed

Edit `components/RubiksCube.tsx`, line ~70:

```typescript
moveDuration: 1.2, // Change to 0.8 for faster, 2.0 for slower moves
```

### Adjust Pause Between Moves

Edit `components/RubiksCube.tsx`, line ~290:

```typescript
anim.pauseUntil = anim.time + 0.15 // Change to 0.5 for longer pauses
```

### Modify Colors

Edit `utils/colors.ts`, line ~10:

```typescript
const GRADIENT_COLORS = [
  '#a8d8ea', // Replace with your hex colors
  '#aa96da',
  // ... add more colors
]
```

### Adjust Cube Spacing

Edit `components/RubiksCube.tsx`, line ~35:

```typescript
const offset = 1.05 // Increase for more gap, decrease for tighter fit
```

### Change Bevel/Rounding

Edit `components/MiniCube.tsx`, line ~30:

```typescript
radius={0.08} // Increase for rounder edges, decrease for sharper
```

### Modify Material Finish

Edit `components/MiniCube.tsx`, line ~40:

```typescript
metalness={0.3} // 0 = matte, 1 = mirror
roughness={0.4} // 0 = glossy, 1 = rough
```

## 📁 Project Structure

```
zen-rubiks-cube/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Scene.tsx           # 3D scene setup
│   ├── RubiksCube.tsx      # Main cube logic & animation
│   └── MiniCube.tsx        # Individual cube piece
├── utils/
│   ├── colors.ts           # Gradient color system
│   └── easing.ts           # Animation easing functions
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎯 How It Works

### Self-Solving Animation

The cube performs realistic solving sequences using actual Rubik's Cube algorithms:

1. **State Tracking**: Each of the 27 pieces tracks its position and rotation
2. **Algorithm Selection**: Random solving algorithms are chosen (Sexy Move, Sune, T-Perm, Cross patterns)
3. **Sequential Execution**: Moves execute one at a time with smooth easing
4. **Position Updates**: After each move, piece positions are mathematically updated
5. **Continuous Loop**: New algorithm sequences are queued automatically

### Solving Algorithms Included

- **Sexy Move** (R U R' U'): Most common beginner algorithm
- **Sune** (R U R' U R U2 R'): OLL algorithm
- **T-Perm** (R U R' U' R' F R F'): PLL algorithm
- **Cross Patterns** (F R U R' U' F'): First layer solving

### Animation System

- **Smooth Easing**: Cubic easing for natural acceleration/deceleration
- **State Persistence**: Cube remembers all rotations between moves
- **Visual Feedback**: Real-time rotation during move execution
- **Auto-Rotation**: Gentle whole-cube rotation for better viewing

### Gradient System

Each mini-cube gets a color based on its 3D position, creating a distributed gradient effect across the entire cube.

## 🛠️ Tech Stack

- **Next.js 14**: React framework
- **React Three Fiber**: React renderer for Three.js
- **Three.js**: 3D graphics library
- **@react-three/drei**: Useful helpers (RoundedBox, OrbitControls)
- **TypeScript**: Type safety

## 📝 License

MIT - Feel free to use this in your projects!

## 🙏 Credits

Inspired by the calming aesthetics of modern UI design and the timeless Rubik's Cube.
