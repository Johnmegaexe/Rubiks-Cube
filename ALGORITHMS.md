# 🧩 Rubik's Cube Algorithms Reference

This document explains the solving algorithms used in the animation.

## Algorithm Notation

Standard Rubik's Cube notation:

- **R** = Right face clockwise
- **R'** = Right face counter-clockwise (prime)
- **L** = Left face clockwise
- **L'** = Left face counter-clockwise
- **U** = Up face clockwise
- **U'** = Up face counter-clockwise
- **D** = Down face clockwise
- **D'** = Down face counter-clockwise
- **F** = Front face clockwise
- **F'** = Front face counter-clockwise
- **B** = Back face clockwise
- **B'** = Back face counter-clockwise

## Implemented Algorithms

### 1. Sexy Move (R U R' U')

**Purpose**: Most common beginner algorithm, used in many solving methods

**Moves**: 4

**Use Cases**:
- Corner positioning
- Edge orientation
- Part of many advanced algorithms

**Code**:
```typescript
{ face: 'R', prime: false },
{ face: 'U', prime: false },
{ face: 'R', prime: true },
{ face: 'U', prime: true },
```

### 2. Sune (R U R' U R U2 R')

**Purpose**: OLL (Orientation of Last Layer) algorithm

**Moves**: 7

**Use Cases**:
- Orient last layer corners
- One of the most common OLL cases

**Code**:
```typescript
{ face: 'R', prime: false },
{ face: 'U', prime: false },
{ face: 'R', prime: true },
{ face: 'U', prime: false },
{ face: 'R', prime: false },
{ face: 'U', prime: false },
{ face: 'U', prime: false },
{ face: 'R', prime: true },
```

### 3. T-Perm (R U R' U' R' F R F')

**Purpose**: PLL (Permutation of Last Layer) algorithm

**Moves**: 8

**Use Cases**:
- Swap two adjacent edges
- Common last layer case

**Code**:
```typescript
{ face: 'R', prime: false },
{ face: 'U', prime: false },
{ face: 'R', prime: true },
{ face: 'U', prime: true },
{ face: 'R', prime: true },
{ face: 'F', prime: false },
{ face: 'R', prime: false },
{ face: 'F', prime: true },
```

### 4. Cross Pattern (F R U R' U' F')

**Purpose**: First layer cross solving

**Moves**: 6

**Use Cases**:
- Create cross on first layer
- Edge positioning

**Code**:
```typescript
{ face: 'F', prime: false },
{ face: 'R', prime: false },
{ face: 'U', prime: false },
{ face: 'R', prime: true },
{ face: 'U', prime: true },
{ face: 'F', prime: true },
```

## Adding Custom Algorithms

To add your own algorithms, edit `components/RubiksCube.tsx`:

```typescript
const generateSolvingMoves = (): Move[] => {
  const algorithms = [
    // Add your algorithm here
    [
      { face: 'R' as const, prime: false },
      { face: 'U' as const, prime: false },
      // ... more moves
    ],
    // ... existing algorithms
  ]
  
  return algorithms[Math.floor(Math.random() * algorithms.length)]
}
```

## Algorithm Resources

Want to learn more about Rubik's Cube algorithms?

- **Speedsolving Wiki**: https://www.speedsolving.com/wiki/
- **CubeSkills**: https://www.cubeskills.com/
- **AlgDB**: http://algdb.net/

## Performance Notes

- Each algorithm executes sequentially
- Move duration: 1.2 seconds per move (adjustable)
- Pause between moves: 0.15 seconds (adjustable)
- Algorithms loop continuously with random selection

## Technical Implementation

The cube tracks:
1. **Position**: 3D coordinates of each piece
2. **Rotation**: Euler angles for each piece
3. **State**: Current algorithm and progress
4. **Queue**: Upcoming moves

Each move:
1. Identifies affected pieces (9 pieces per face)
2. Calculates new positions using rotation matrices
3. Animates with cubic easing
4. Updates state when complete
