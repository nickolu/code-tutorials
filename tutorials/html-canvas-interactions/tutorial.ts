import { Tutorial } from '@/types/tutorial';

export const tutorial: Tutorial = {
  id: 'html-canvas-interactions',
  title: 'Canvas Mouse Interactions',
  description: 'Learn how to create interactive canvas applications with mouse events. Track mouse position, create clickable objects, and implement drag-and-drop functionality.',
  difficulty: 'intermediate',
  estimatedTime: '45 minutes',
  tags: ['html', 'canvas', 'mouse', 'events', 'javascript', 'interaction'],

  lessons: [
    {
      id: 'mouse-position',
      title: 'Tracking Mouse Position',
      order: 1,
      content: {
        type: 'mdx',
        text: `# Tracking Mouse Position

To create interactive canvas applications, you first need to track where the mouse is on the canvas.

## Mouse Events
- \`mousemove\` - fires when the mouse moves over the canvas
- \`click\` - fires when the mouse is clicked
- \`mousedown\` / \`mouseup\` - fires when button is pressed/released

## Getting Canvas Coordinates
\`\`\`javascript
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
});
\`\`\`

## Your Task
Create a circle that follows your mouse cursor. The circle should be drawn at the current mouse position with a radius of 20 pixels.

Hint: Store mouseX and mouseY variables, update them in the mousemove event, and redraw in an animation loop.`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f5f5f5; cursor: crosshair; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let mouseX = 200;
let mouseY = 150;

// Add mousemove event listener


function draw() {
  // Clear canvas

  // Draw circle at mouse position

  requestAnimationFrame(draw);
}

draw();`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let mouseX = 200;
let mouseY = 150;

// Add mousemove event listener
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  mouseX = e.clientX - rect.left;
  mouseY = e.clientY - rect.top;
});

function draw() {
  // Clear canvas
  ctx.clearRect(0, 0, 400, 300);

  // Draw circle at mouse position
  ctx.fillStyle = '#007bff';
  ctx.beginPath();
  ctx.arc(mouseX, mouseY, 20, 0, 2 * Math.PI);
  ctx.fill();

  requestAnimationFrame(draw);
}

draw();`
      },
      hints: [
        'Use getBoundingClientRect() to get the canvas position on the page',
        'Subtract rect.left and rect.top from clientX and clientY to get canvas coordinates',
        'Update mouseX and mouseY in the mousemove event handler'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'simple-paint',
      title: 'Simple Drawing App',
      order: 2,
      content: {
        type: 'mdx',
        text: `# Creating a Simple Paint App

Let's build on mouse tracking by creating a simple drawing application.

## Drawing on Drag
We need to track whether the mouse button is pressed:
1. Set a flag to \`true\` on \`mousedown\`
2. Draw while the flag is \`true\` during \`mousemove\`
3. Set the flag to \`false\` on \`mouseup\`

## Your Task
Create a drawing app where:
- Dragging the mouse draws blue circles (radius 10) at the mouse position
- Only draw when the mouse button is held down
- The circles should create a continuous line as you drag

Hint: Use a \`isDrawing\` boolean variable to track if the button is pressed.`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: white; cursor: crosshair; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let isDrawing = false;

// Add mousedown event


// Add mouseup event


// Add mousemove event


function drawCircle(x, y) {
  ctx.fillStyle = '#007bff';
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, 2 * Math.PI);
  ctx.fill();
}`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let isDrawing = false;

// Add mousedown event
canvas.addEventListener('mousedown', () => {
  isDrawing = true;
});

// Add mouseup event
canvas.addEventListener('mouseup', () => {
  isDrawing = false;
});

// Add mousemove event
canvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  drawCircle(x, y);
});

function drawCircle(x, y) {
  ctx.fillStyle = '#007bff';
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, 2 * Math.PI);
  ctx.fill();
}`
      },
      hints: [
        'Set isDrawing = true on mousedown and false on mouseup',
        'In mousemove, check if isDrawing is true before drawing',
        'Use return early if !isDrawing to skip the drawing code'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'clickable-objects',
      title: 'Creating Clickable Objects',
      order: 3,
      content: {
        type: 'mdx',
        text: `# Creating Clickable Objects

Now let's track objects on the canvas and detect when they're clicked.

## Detecting Clicks on Circles
To check if a point is inside a circle:
\`\`\`javascript
function isPointInCircle(px, py, cx, cy, radius) {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= radius * radius;
}
\`\`\`

## Your Task
Create three colored circles on the canvas:
1. Red circle at (100, 150), radius 40
2. Green circle at (200, 150), radius 40
3. Blue circle at (300, 150), radius 40

When a circle is clicked, it should grow larger (radius increases by 10, max 70).

Hint: Store the circles in an array with their properties (x, y, radius, color).`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #f0f0f0; cursor: pointer; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Create array of circles
const circles = [
  { x: 100, y: 150, radius: 40, color: '#e74c3c' },
  { x: 200, y: 150, radius: 40, color: '#2ecc71' },
  { x: 300, y: 150, radius: 40, color: '#3498db' }
];

function isPointInCircle(px, py, circle) {
  const dx = px - circle.x;
  const dy = py - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

// Add click event


function draw() {
  ctx.clearRect(0, 0, 400, 300);

  // Draw all circles
  circles.forEach(circle => {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fill();
  });
}

draw();`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Create array of circles
const circles = [
  { x: 100, y: 150, radius: 40, color: '#e74c3c' },
  { x: 200, y: 150, radius: 40, color: '#2ecc71' },
  { x: 300, y: 150, radius: 40, color: '#3498db' }
];

function isPointInCircle(px, py, circle) {
  const dx = px - circle.x;
  const dy = py - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

// Add click event
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Check each circle
  circles.forEach(circle => {
    if (isPointInCircle(x, y, circle)) {
      if (circle.radius < 70) {
        circle.radius += 10;
      }
    }
  });

  draw();
});

function draw() {
  ctx.clearRect(0, 0, 400, 300);

  // Draw all circles
  circles.forEach(circle => {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fill();
  });
}

draw();`
      },
      hints: [
        'Loop through all circles in the click event handler',
        'Use isPointInCircle to check if the click is inside each circle',
        'Increase radius by 10 if clicked and radius is less than 70'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'hover-effects',
      title: 'Hover Effects',
      order: 4,
      content: {
        type: 'mdx',
        text: `# Adding Hover Effects

Make your canvas more interactive by highlighting objects when the mouse hovers over them.

## Your Task
Modify the previous example to add hover effects:
- Draw a white outline (stroke) around a circle when hovering over it
- The outline should be 4 pixels wide
- Clicking still grows the circle
- Update the canvas continuously to show the hover effect in real-time

Hint: Track the hovered circle in a variable and redraw in an animation loop.`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #2c3e50; cursor: pointer; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const circles = [
  { x: 100, y: 150, radius: 40, color: '#e74c3c' },
  { x: 200, y: 150, radius: 40, color: '#2ecc71' },
  { x: 300, y: 150, radius: 40, color: '#3498db' }
];

let hoveredCircle = null;

function isPointInCircle(px, py, circle) {
  const dx = px - circle.x;
  const dy = py - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

// Add mousemove event to track hover


// Add click event


function draw() {
  ctx.clearRect(0, 0, 400, 300);

  // Draw all circles
  circles.forEach(circle => {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fill();

    // Draw outline if hovered

  });

  requestAnimationFrame(draw);
}

draw();`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const circles = [
  { x: 100, y: 150, radius: 40, color: '#e74c3c' },
  { x: 200, y: 150, radius: 40, color: '#2ecc71' },
  { x: 300, y: 150, radius: 40, color: '#3498db' }
];

let hoveredCircle = null;

function isPointInCircle(px, py, circle) {
  const dx = px - circle.x;
  const dy = py - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

// Add mousemove event to track hover
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  hoveredCircle = null;
  circles.forEach(circle => {
    if (isPointInCircle(x, y, circle)) {
      hoveredCircle = circle;
    }
  });
});

// Add click event
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  circles.forEach(circle => {
    if (isPointInCircle(x, y, circle)) {
      if (circle.radius < 70) {
        circle.radius += 10;
      }
    }
  });
});

function draw() {
  ctx.clearRect(0, 0, 400, 300);

  // Draw all circles
  circles.forEach(circle => {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fill();

    // Draw outline if hovered
    if (circle === hoveredCircle) {
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius + 5, 0, 2 * Math.PI);
      ctx.stroke();
    }
  });

  requestAnimationFrame(draw);
}

draw();`
      },
      hints: [
        'Store hoveredCircle = null by default, then set it to the circle under the mouse',
        'In the draw function, check if circle === hoveredCircle before drawing the outline',
        'Use ctx.stroke() instead of ctx.fill() to draw just an outline'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'drag-drop',
      title: 'Drag and Drop',
      order: 5,
      content: {
        type: 'mdx',
        text: `# Implementing Drag and Drop

The final interaction pattern: dragging objects around the canvas.

## Drag Pattern
1. On \`mousedown\`: Check if mouse is over an object, store it as \`dragging\`
2. On \`mousemove\`: If \`dragging\`, update the object's position
3. On \`mouseup\`: Set \`dragging\` to \`null\`

## Your Task
Make the three circles draggable:
- Click and hold on a circle to pick it up
- Move the mouse to drag it around
- Release to drop it
- Keep the hover effect from the previous lesson
- Circles should not grow when clicked anymore (that behavior is replaced by dragging)`
      },
      initialCode: {
        html: '<canvas id="myCanvas" width="400" height="300"></canvas>',
        css: 'canvas { border: 2px solid #333; display: block; margin: 20px auto; background: #2c3e50; cursor: move; }',
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const circles = [
  { x: 100, y: 150, radius: 40, color: '#e74c3c' },
  { x: 200, y: 150, radius: 40, color: '#2ecc71' },
  { x: 300, y: 150, radius: 40, color: '#3498db' }
];

let hoveredCircle = null;
let draggingCircle = null;
let offsetX = 0;
let offsetY = 0;

function isPointInCircle(px, py, circle) {
  const dx = px - circle.x;
  const dy = py - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

// Add mousedown event


// Add mousemove event


// Add mouseup event


function draw() {
  ctx.clearRect(0, 0, 400, 300);

  circles.forEach(circle => {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fill();

    // Draw outline if hovered
    if (circle === hoveredCircle || circle === draggingCircle) {
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius + 5, 0, 2 * Math.PI);
      ctx.stroke();
    }
  });

  requestAnimationFrame(draw);
}

draw();`
      },
      solutionCode: {
        javascript: `const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const circles = [
  { x: 100, y: 150, radius: 40, color: '#e74c3c' },
  { x: 200, y: 150, radius: 40, color: '#2ecc71' },
  { x: 300, y: 150, radius: 40, color: '#3498db' }
];

let hoveredCircle = null;
let draggingCircle = null;
let offsetX = 0;
let offsetY = 0;

function isPointInCircle(px, py, circle) {
  const dx = px - circle.x;
  const dy = py - circle.y;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
}

// Add mousedown event
canvas.addEventListener('mousedown', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  circles.forEach(circle => {
    if (isPointInCircle(x, y, circle)) {
      draggingCircle = circle;
      offsetX = x - circle.x;
      offsetY = y - circle.y;
    }
  });
});

// Add mousemove event
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (draggingCircle) {
    draggingCircle.x = x - offsetX;
    draggingCircle.y = y - offsetY;
  } else {
    hoveredCircle = null;
    circles.forEach(circle => {
      if (isPointInCircle(x, y, circle)) {
        hoveredCircle = circle;
      }
    });
  }
});

// Add mouseup event
canvas.addEventListener('mouseup', () => {
  draggingCircle = null;
});

function draw() {
  ctx.clearRect(0, 0, 400, 300);

  circles.forEach(circle => {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fill();

    // Draw outline if hovered
    if (circle === hoveredCircle || circle === draggingCircle) {
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius + 5, 0, 2 * Math.PI);
      ctx.stroke();
    }
  });

  requestAnimationFrame(draw);
}

draw();`
      },
      hints: [
        'Store offsetX and offsetY when mousedown to remember where in the circle you clicked',
        'In mousemove, if dragging, update circle position to mouseX - offsetX',
        'Set draggingCircle = null in mouseup to release the object'
      ],
      codeExecutionMode: 'html-preview'
    }
  ]
};

export default tutorial;
