import { Tutorial } from '@/types/tutorial';

export const tutorial: Tutorial = {
  id: 'html-canvas-basics',
  title: 'HTML Canvas Basics',
  description: 'Learn the fundamentals of the HTML Canvas API through interactive exercises. Draw shapes, colors, and create simple animations.',
  difficulty: 'beginner',
  estimatedTime: '30 minutes',
  tags: ['html', 'canvas', 'graphics', 'javascript'],

  lessons: [
    {
      id: 'canvas-setup',
      title: 'Setting Up Canvas',
      order: 1,
      content: {
        type: 'mdx',
        text: `# Setting Up Your First Canvas

The HTML Canvas element provides a drawing surface for creating graphics with JavaScript.

## Key Concepts
- The \`<canvas>\` element creates a drawing area
- You need to get the 2D rendering context with \`getContext('2d')\`
- Canvas has a coordinate system: (0, 0) is the top-left corner

## Your Task
The canvas is already set up. Now draw a blue rectangle at position (50, 50) with width 100 and height 100.

Use these methods:
- \`ctx.fillStyle\` - sets the fill color
- \`ctx.fillRect(x, y, width, height)\` - draws a filled rectangle`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw a blue rectangle here
`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw a blue rectangle
ctx.fillStyle = 'blue';
ctx.fillRect(50, 50, 100, 100);`
      },
      hints: [
        'Set the fill color first using ctx.fillStyle = "blue"',
        'Use ctx.fillRect(x, y, width, height) to draw the rectangle',
        'The complete code is: ctx.fillStyle = "blue"; ctx.fillRect(50, 50, 100, 100);'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'multiple-shapes',
      title: 'Drawing Multiple Shapes',
      order: 2,
      content: {
        type: 'mdx',
        text: `# Drawing Multiple Shapes

You can draw multiple shapes by calling the drawing methods multiple times with different colors and positions.

## Color Options
You can use:
- Color names: \`'red'\`, \`'blue'\`, \`'green'\`
- Hex codes: \`'#FF5733'\`
- RGB: \`'rgb(255, 87, 51)'\`
- RGBA: \`'rgba(255, 87, 51, 0.5)'\` (with transparency)

## Your Task
Draw three rectangles with different colors:
1. A red rectangle at (20, 20), size 80x80
2. A green rectangle at (120, 20), size 80x80
3. A purple rectangle at (70, 120), size 80x80`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f0f0f0; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw three colored rectangles
`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Red rectangle
ctx.fillStyle = 'red';
ctx.fillRect(20, 20, 80, 80);

// Green rectangle
ctx.fillStyle = 'green';
ctx.fillRect(120, 20, 80, 80);

// Purple rectangle
ctx.fillStyle = 'purple';
ctx.fillRect(70, 120, 80, 80);`
      },
      hints: [
        'Remember to set fillStyle before each fillRect call',
        'Draw each rectangle one at a time: set color, then draw',
        'The rectangles will overlap in the middle - that\'s expected!'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'strokes-and-outlines',
      title: 'Strokes and Outlines',
      order: 3,
      content: {
        type: 'mdx',
        text: `# Drawing Strokes and Outlines

Besides filled shapes, you can draw outlines using stroke methods.

## New Methods
- \`ctx.strokeStyle\` - sets the outline color
- \`ctx.lineWidth\` - sets the line thickness
- \`ctx.strokeRect(x, y, width, height)\` - draws a rectangular outline

## Your Task
Draw a large outlined square in the center:
- Position: (100, 50)
- Size: 200x200
- Stroke color: dark blue (#003366)
- Line width: 5 pixels

Then, inside it, draw a filled red circle (we'll use a trick with rectangles for now - just draw a small filled square at the center).`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw outlined square

// Draw filled center square
`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw outlined square
ctx.strokeStyle = '#003366';
ctx.lineWidth = 5;
ctx.strokeRect(100, 50, 200, 200);

// Draw filled center square
ctx.fillStyle = 'red';
ctx.fillRect(180, 130, 40, 40);`
      },
      hints: [
        'Set strokeStyle and lineWidth before calling strokeRect',
        'For the center square, calculate: 200 (center of canvas) - 20 (half width) = 180',
        'Use strokeRect for the outline and fillRect for the filled square'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'clearing-canvas',
      title: 'Clearing and Layering',
      order: 4,
      content: {
        type: 'mdx',
        text: `# Clearing the Canvas

Sometimes you need to clear part or all of the canvas.

## New Method
- \`ctx.clearRect(x, y, width, height)\` - clears a rectangular area

## Your Task
Create a checker pattern effect:
1. Fill the entire canvas with a light gray background
2. Draw a 3x3 grid of squares (each 80x80 pixels)
3. Fill alternating squares with dark gray (like a checkerboard)

Hint: Start at position (60, 30) and space squares 100 pixels apart.`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Fill background
ctx.fillStyle = '#e0e0e0';
ctx.fillRect(0, 0, 400, 300);

// Draw checkerboard pattern
// You can use a loop or draw each square individually
`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Fill background
ctx.fillStyle = '#e0e0e0';
ctx.fillRect(0, 0, 400, 300);

// Draw checkerboard pattern
ctx.fillStyle = '#333';

// Row 1
ctx.fillRect(60, 30, 80, 80);
ctx.fillRect(240, 30, 80, 80);

// Row 2
ctx.fillRect(150, 110, 80, 80);

// Row 3
ctx.fillRect(60, 190, 80, 80);
ctx.fillRect(240, 190, 80, 80);`
      },
      hints: [
        'For a 3x3 checkerboard, fill squares at positions: (0,0), (2,0), (1,1), (0,2), (2,2)',
        'Each square is 80x80, with 20px spacing between them',
        'Calculate positions: column * 100 + 60, row * 80 + 30'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'canvas-animation',
      title: 'Simple Animation',
      order: 5,
      content: {
        type: 'mdx',
        text: `# Creating Simple Animations

Animations work by repeatedly clearing and redrawing the canvas.

## Animation Pattern
\`\`\`javascript
function animate() {
  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Update positions
  x += speedX;

  // Draw
  ctx.fillRect(x, y, width, height);

  // Continue animation
  requestAnimationFrame(animate);
}
\`\`\`

## Your Task
Create a rectangle that moves from left to right across the canvas. When it reaches the right edge, reset it to the left.

The console will show the current x position as it animates.`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f5f5f5; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let x = 0;
const y = 130;
const width = 50;
const height = 50;
const speed = 2;

function animate() {
  // Clear the canvas
  ctx.clearRect(0, 0, 400, 300);

  // Update position
  x += speed;

  // Reset when reaching the edge
  if (x > 400) {
    x = -width;
  }

  // Draw the rectangle
  ctx.fillStyle = '#007bff';
  ctx.fillRect(x, y, width, height);

  // Log position (optional)
  if (Math.floor(x) % 50 === 0) {
    console.log('Position:', Math.floor(x));
  }

  // Continue animation
  requestAnimationFrame(animate);
}

// Start the animation
animate();`
      },
      hints: [
        'Use requestAnimationFrame to create smooth animations',
        'Clear the canvas at the start of each frame with clearRect',
        'Reset the position when x > canvas.width'
      ],
      codeExecutionMode: 'html-preview'
    }
  ]
};

export default tutorial;
