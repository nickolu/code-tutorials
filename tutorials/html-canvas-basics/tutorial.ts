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
      id: 'drawing-circles',
      title: 'Drawing Circles and Paths',
      order: 5,
      content: {
        type: 'mdx',
        text: `# Drawing Circles and Paths

So far we've only drawn rectangles. To draw circles and custom shapes, we need to use paths.

## Path Methods
- \`ctx.beginPath()\` - starts a new path
- \`ctx.arc(x, y, radius, startAngle, endAngle)\` - creates a circular arc
- \`ctx.fill()\` - fills the path
- \`ctx.stroke()\` - outlines the path

## Drawing a Circle
To draw a complete circle, use angles from 0 to 2π (2 * Math.PI):
\`\`\`javascript
ctx.beginPath();
ctx.arc(100, 100, 50, 0, 2 * Math.PI);
ctx.fill();
\`\`\`

## Your Task
Draw three circles to make a simple face:
1. A yellow circle (head) at (200, 150) with radius 80
2. Two small black circles (eyes) at (175, 130) and (225, 130), each with radius 8
3. Draw a smile by creating an arc from angle 0.2 to 3.0 at (200, 170) with radius 40 (use stroke instead of fill)`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f0f0f0; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw yellow head

// Draw left eye

// Draw right eye

// Draw smile
`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw yellow head
ctx.fillStyle = '#FFD700';
ctx.beginPath();
ctx.arc(200, 150, 80, 0, 2 * Math.PI);
ctx.fill();

// Draw left eye
ctx.fillStyle = 'black';
ctx.beginPath();
ctx.arc(175, 130, 8, 0, 2 * Math.PI);
ctx.fill();

// Draw right eye
ctx.beginPath();
ctx.arc(225, 130, 8, 0, 2 * Math.PI);
ctx.fill();

// Draw smile
ctx.strokeStyle = 'black';
ctx.lineWidth = 3;
ctx.beginPath();
ctx.arc(200, 170, 40, 0.2, 3.0);
ctx.stroke();`
      },
      hints: [
        'Always call beginPath() before starting a new shape',
        'For a full circle, use 0 to 2 * Math.PI as the angles',
        'Remember to call fill() or stroke() after creating the arc to actually draw it'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'updating-canvas',
      title: 'Clearing and Redrawing',
      order: 6,
      content: {
        type: 'mdx',
        text: `# Clearing and Redrawing the Canvas

Before we create smooth animations, let's understand the basic concept: clear the canvas and redraw at a new position.

## The Core Animation Concept
\`\`\`javascript
// Step 1: Clear the canvas
ctx.clearRect(0, 0, canvas.width, canvas.height);

// Step 2: Update the position
x = x + 50;

// Step 3: Draw at the new position
ctx.fillRect(x, y, 50, 50);
\`\`\`

## Using setTimeout
We can use \`setTimeout\` to delay actions:
\`\`\`javascript
setTimeout(() => {
  // This code runs after 1 second
}, 1000);
\`\`\`

## Your Task
Create a circle that moves in steps across the canvas:
1. Start with a blue circle at x = 50
2. After 1 second, clear the canvas and redraw it at x = 150
3. After another second, redraw it at x = 250
4. After another second, redraw it at x = 350

Hint: Use nested \`setTimeout\` calls or call a function that sets up the next timeout.`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f5f5f5; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const y = 150;
const radius = 30;

function drawCircle(x) {
  // Clear the canvas
  ctx.clearRect(0, 0, 400, 300);

  // Draw circle at x position
  ctx.fillStyle = '#007bff';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

// Draw at position 1
drawCircle(50);

// After 1 second, draw at position 2


// After 2 seconds total, draw at position 3


// After 3 seconds total, draw at position 4
`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const y = 150;
const radius = 30;

function drawCircle(x) {
  // Clear the canvas
  ctx.clearRect(0, 0, 400, 300);

  // Draw circle at x position
  ctx.fillStyle = '#007bff';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

// Draw at position 1
drawCircle(50);

// After 1 second, draw at position 2
setTimeout(() => {
  drawCircle(150);
}, 1000);

// After 2 seconds total, draw at position 3
setTimeout(() => {
  drawCircle(250);
}, 2000);

// After 3 seconds total, draw at position 4
setTimeout(() => {
  drawCircle(350);
}, 3000);`
      },
      hints: [
        'Use setTimeout with 1000ms (1 second), 2000ms (2 seconds), and 3000ms (3 seconds)',
        'Call drawCircle() inside each setTimeout with different x values',
        'The clearRect happens inside drawCircle, so you just need to call drawCircle with the new x position'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'canvas-animation',
      title: 'Simple Animation',
      order: 7,
      content: {
        type: 'mdx',
        text: `# Creating Simple Animations

Now that you can draw shapes, let's make them move! Animations work by repeatedly clearing and redrawing the canvas.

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

## requestAnimationFrame
This browser method calls your function before the next repaint (usually 60 times per second). It's the standard way to create smooth animations.

## Your Task
Create a circle that bounces back and forth horizontally across the canvas.

The circle should:
- Start at x = 50
- Move right until it hits x = 350
- Then reverse and move left
- Bounce back and forth continuously`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f5f5f5; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let x = 50;
const y = 150;
const radius = 25;
let speedX = 3;

function animate() {
  // Clear the canvas

  // Update position and check boundaries

  // Draw the circle

  // Continue animation
  requestAnimationFrame(animate);
}

// Start the animation
animate();`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let x = 50;
const y = 150;
const radius = 25;
let speedX = 3;

function animate() {
  // Clear the canvas
  ctx.clearRect(0, 0, 400, 300);

  // Update position
  x += speedX;

  // Check boundaries and reverse direction
  if (x + radius > 400 || x - radius < 0) {
    speedX = -speedX;
  }

  // Draw the circle
  ctx.fillStyle = '#007bff';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();

  // Continue animation
  requestAnimationFrame(animate);
}

// Start the animation
animate();`
      },
      hints: [
        'Clear the canvas with clearRect(0, 0, 400, 300) at the start of each frame',
        'Check if x + radius > 400 or x - radius < 0 to detect edges',
        'Reverse direction by multiplying speedX by -1 (or speedX = -speedX)'
      ],
      codeExecutionMode: 'html-preview'
    }
  ]
};

export default tutorial;
