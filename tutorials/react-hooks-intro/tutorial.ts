import { Tutorial } from '@/types/tutorial';

export const tutorial: Tutorial = {
  id: 'react-hooks-intro',
  title: 'React Hooks Introduction',
  description: 'Master the fundamentals of React Hooks including useState and useEffect. Build interactive components with state and side effects.',
  difficulty: 'intermediate',
  estimatedTime: '45 minutes',
  tags: ['react', 'hooks', 'javascript', 'frontend'],

  lessons: [
    {
      id: 'react-basics-review',
      title: 'React Basics Review',
      order: 1,
      content: {
        type: 'mdx',
        text: `# React Component Basics

Before diving into hooks, let's review the basics of React components.

## Key Concepts
- Components are JavaScript functions that return JSX
- JSX looks like HTML but is actually JavaScript
- Components can accept props (properties)

## Your Task
Create a simple component that displays a welcome message. The component should:
- Display an h1 with "Welcome to React Hooks!"
- Display a paragraph explaining what you'll learn
- Use Tailwind CSS classes for styling

Note: For this tutorial, we'll simulate React rendering. In Phase 7, full React support will be added.`
      },
      initialCode: {
        html: '<div id="root"></div>',
        css: '',
        javascript: `// Simple component simulation (Full React in Phase 7)
const root = document.getElementById('root');

// Create your welcome message
const title = document.createElement('h1');
title.textContent = 'Welcome to React Hooks!';
title.className = 'text-3xl font-bold text-blue-600 mb-4';

const description = document.createElement('p');
description.textContent = 'In this tutorial, you will learn about useState and useEffect.';
description.className = 'text-gray-700';

root.appendChild(title);
root.appendChild(description);

console.log('Component rendered!');`
      },
      hints: [
        'Use createElement to make DOM elements',
        'Set textContent to add text to elements',
        'Use appendChild to add elements to the page'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'usestate-counter',
      title: 'useState - Counter Example',
      order: 2,
      content: {
        type: 'mdx',
        text: `# Understanding useState

The \`useState\` hook lets you add state to function components.

## Syntax
\`\`\`javascript
const [value, setValue] = useState(initialValue);
\`\`\`

- \`value\` - the current state value
- \`setValue\` - function to update the state
- \`initialValue\` - the starting value

## Your Task
Create an interactive counter:
- Display the current count
- Add a button to increment the count
- Add a button to decrement the count
- Add a button to reset to 0

For now, we'll simulate state with a variable (full React in Phase 7).`
      },
      initialCode: {
        html: '<div id="root"></div>',
        css: `
#root {
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
}
.btn {
  padding: 8px 16px;
  margin: 4px;
  border: none;
  border-radius: 4px;
  background: #3b82f6;
  color: white;
  cursor: pointer;
  font-size: 14px;
}
.btn:hover {
  background: #2563eb;
}
`,
        javascript: `const root = document.getElementById('root');

// Simulated useState
let count = 0;

function render() {
  root.innerHTML = '';

  // Create count display
  const counter = document.createElement('div');
  counter.textContent = 'Count: ' + count;
  counter.style.fontSize = '24px';
  counter.style.marginBottom = '16px';
  counter.style.fontWeight = 'bold';

  // Create buttons
  const incrementBtn = document.createElement('button');
  incrementBtn.textContent = '+1';
  incrementBtn.className = 'btn';
  incrementBtn.onclick = () => {
    count++;
    console.log('Count:', count);
    render();
  };

  const decrementBtn = document.createElement('button');
  decrementBtn.textContent = '-1';
  decrementBtn.className = 'btn';
  decrementBtn.onclick = () => {
    count--;
    console.log('Count:', count);
    render();
  };

  const resetBtn = document.createElement('button');
  resetBtn.textContent = 'Reset';
  resetBtn.className = 'btn';
  resetBtn.onclick = () => {
    count = 0;
    console.log('Count reset');
    render();
  };

  root.appendChild(counter);
  root.appendChild(incrementBtn);
  root.appendChild(decrementBtn);
  root.appendChild(resetBtn);
}

// Initial render
render();`
      },
      hints: [
        'Update the count variable and call render() to refresh the display',
        'Each button should update count and trigger a re-render',
        'The render function recreates the entire UI'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'usestate-input',
      title: 'useState - Form Input',
      order: 3,
      content: {
        type: 'mdx',
        text: `# useState with Form Inputs

State is commonly used to track form input values.

## Controlled Components
In React, form inputs are "controlled" when their value is stored in state.

## Your Task
Create a name input form:
- An input field for the user's name
- Display a greeting below using the entered name
- Update the greeting in real-time as the user types
- Add a "Clear" button to reset the input`
      },
      initialCode: {
        html: '<div id="root"></div>',
        css: `
#root {
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
}
input {
  padding: 8px 12px;
  border: 2px solid #cbd5e1;
  border-radius: 4px;
  font-size: 16px;
  margin-bottom: 16px;
  width: 300px;
}
input:focus {
  outline: none;
  border-color: #3b82f6;
}
.btn {
  padding: 8px 16px;
  margin-left: 8px;
  border: none;
  border-radius: 4px;
  background: #ef4444;
  color: white;
  cursor: pointer;
}
`,
        javascript: `const root = document.getElementById('root');

// Simulated useState
let name = '';

function render() {
  root.innerHTML = '';

  // Create input
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Enter your name...';
  input.value = name;
  input.oninput = (e) => {
    name = e.target.value;
    render();
  };

  // Create clear button
  const clearBtn = document.createElement('button');
  clearBtn.textContent = 'Clear';
  clearBtn.className = 'btn';
  clearBtn.onclick = () => {
    name = '';
    render();
  };

  // Create greeting
  const greeting = document.createElement('div');
  greeting.style.marginTop = '16px';
  greeting.style.fontSize = '20px';
  greeting.textContent = name ? \`Hello, \${name}! 👋\` : 'Enter your name above';

  root.appendChild(input);
  root.appendChild(clearBtn);
  root.appendChild(greeting);
}

// Initial render
render();`
      },
      hints: [
        'Use the oninput event to capture changes as the user types',
        'Store the input value in the name variable',
        'Re-render after each change to update the greeting'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'multiple-state',
      title: 'Multiple State Variables',
      order: 4,
      content: {
        type: 'mdx',
        text: `# Managing Multiple State Variables

Real components often need multiple pieces of state.

## Your Task
Create a simple profile editor with:
- Input for name
- Input for age
- Checkbox for "Subscribe to newsletter"
- Display a summary of all values below

This demonstrates how to manage multiple related pieces of state.`
      },
      initialCode: {
        html: '<div id="root"></div>',
        css: `
#root {
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
  max-width: 500px;
}
.field {
  margin-bottom: 16px;
}
label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #374151;
}
input[type="text"], input[type="number"] {
  padding: 8px 12px;
  border: 2px solid #cbd5e1;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
}
input[type="checkbox"] {
  margin-right: 8px;
}
.summary {
  margin-top: 24px;
  padding: 16px;
  background: #f3f4f6;
  border-radius: 8px;
}
`,
        javascript: `const root = document.getElementById('root');

// Multiple state variables
let name = '';
let age = '';
let subscribed = false;

function render() {
  root.innerHTML = '';

  // Name field
  const nameField = document.createElement('div');
  nameField.className = 'field';
  const nameLabel = document.createElement('label');
  nameLabel.textContent = 'Name:';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.value = name;
  nameInput.oninput = (e) => {
    name = e.target.value;
    render();
  };
  nameField.appendChild(nameLabel);
  nameField.appendChild(nameInput);

  // Age field
  const ageField = document.createElement('div');
  ageField.className = 'field';
  const ageLabel = document.createElement('label');
  ageLabel.textContent = 'Age:';
  const ageInput = document.createElement('input');
  ageInput.type = 'number';
  ageInput.value = age;
  ageInput.oninput = (e) => {
    age = e.target.value;
    render();
  };
  ageField.appendChild(ageLabel);
  ageField.appendChild(ageInput);

  // Subscribe checkbox
  const subField = document.createElement('div');
  subField.className = 'field';
  const subLabel = document.createElement('label');
  const subInput = document.createElement('input');
  subInput.type = 'checkbox';
  subInput.checked = subscribed;
  subInput.onchange = (e) => {
    subscribed = e.target.checked;
    render();
  };
  subLabel.appendChild(subInput);
  subLabel.appendChild(document.createTextNode('Subscribe to newsletter'));
  subField.appendChild(subLabel);

  // Summary
  const summary = document.createElement('div');
  summary.className = 'summary';
  summary.innerHTML = \`
    <strong>Profile Summary:</strong><br>
    Name: \${name || '(not set)'}<br>
    Age: \${age || '(not set)'}<br>
    Newsletter: \${subscribed ? 'Yes ✓' : 'No'}
  \`;

  root.appendChild(nameField);
  root.appendChild(ageField);
  root.appendChild(subField);
  root.appendChild(summary);
}

render();`
      },
      hints: [
        'Each piece of state (name, age, subscribed) is independent',
        'Update only the relevant state variable in each handler',
        'All state updates trigger a re-render'
      ],
      codeExecutionMode: 'html-preview'
    }
  ]
};

export default tutorial;
