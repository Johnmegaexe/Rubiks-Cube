# 🚀 Quick Setup Guide

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- Three.js
- React Three Fiber
- Drei (Three.js helpers)
- TypeScript

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open in Browser

Navigate to: **http://localhost:3000**

You should see the self-solving Rubik's Cube animation immediately!

## What You'll See

- A 3x3x3 Rubik's Cube with soft pastel gradients
- Gentle auto-rotation of the entire cube
- Sequential solving moves using real algorithms:
  - **Sexy Move** (R U R' U')
  - **Sune** (R U R' U R U2 R')
  - **T-Perm** (R U R' U' R' F R F')
  - **Cross patterns** (F R U R' U' F')

## Troubleshooting

### Port Already in Use

If port 3000 is busy:

```bash
npm run dev -- -p 3001
```

### Module Not Found Errors

Clear cache and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

Ensure you're using Node.js 18 or higher:

```bash
node --version
```

## Performance Tips

- The animation runs at 60fps by default
- If you experience lag, reduce the number of cubes or simplify materials
- For best performance, use Chrome or Edge browsers

## Next Steps

1. **Customize Colors**: Edit `utils/colors.ts`
2. **Adjust Speed**: Edit `moveDuration` in `components/RubiksCube.tsx`
3. **Add More Algorithms**: Extend the `generateSolvingMoves()` function
4. **Change Camera**: Modify camera position in `components/Scene.tsx`

Enjoy your Zen Rubik's Cube! 🧊✨
