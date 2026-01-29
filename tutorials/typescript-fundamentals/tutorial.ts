import { Tutorial } from '@/types/tutorial';

export const tutorial: Tutorial = {
  id: 'typescript-fundamentals',
  title: 'TypeScript Fundamentals',
  description: 'Learn TypeScript basics including types, interfaces, and generics. Understand how TypeScript adds type safety to JavaScript.',
  difficulty: 'beginner',
  estimatedTime: '40 minutes',
  tags: ['typescript', 'types', 'javascript', 'programming'],

  lessons: [
    {
      id: 'basic-types',
      title: 'Basic Types',
      order: 1,
      content: {
        type: 'mdx',
        text: `# TypeScript Basic Types

TypeScript adds static typing to JavaScript. Let's explore the basic types.

## Primitive Types
- \`string\` - text values
- \`number\` - numeric values (integers and floats)
- \`boolean\` - true/false
- \`any\` - any type (avoid when possible)

## Type Annotations
\`\`\`typescript
let name: string = "Alice";
let age: number = 30;
let isStudent: boolean = false;
\`\`\`

## Your Task
Create variables with type annotations and log them to the console. Observe how TypeScript ensures type safety.

Note: For now, we'll use JavaScript with manual type checking. Full TypeScript compilation coming in Phase 7.`
      },
      initialCode: {
        html: '<div id="output"></div>',
        css: `
#output {
  font-family: 'Courier New', monospace;
  padding: 20px;
  background: #1e1e1e;
  color: #d4d4d4;
  white-space: pre-wrap;
}
`,
        javascript: `// TypeScript simulation (Full TypeScript in Phase 7)

// Define variables with proper types
const name = "Alice";  // string
const age = 30;        // number
const isStudent = false; // boolean

// Log the values
console.log('Name:', name, '(type: string)');
console.log('Age:', age, '(type: number)');
console.log('Is Student:', isStudent, '(type: boolean)');

// Type checking example
console.log('\\nType checks:');
console.log('typeof name:', typeof name);
console.log('typeof age:', typeof age);
console.log('typeof isStudent:', typeof isStudent);

// Demonstrate type safety
const fullInfo = \`\${name} is \${age} years old\`;
console.log('\\n' + fullInfo);`
      },
      solutionCode: {
        javascript: `// Complete solution with types
const name = "Alice";
const age = 30;
const isStudent = false;

console.log('Name:', name, '(type: string)');
console.log('Age:', age, '(type: number)');
console.log('Is Student:', isStudent, '(type: boolean)');

console.log('\\nType checks:');
console.log('typeof name:', typeof name);
console.log('typeof age:', typeof age);
console.log('typeof isStudent:', typeof isStudent);

const fullInfo = \`\${name} is \${age} years old\`;
console.log('\\n' + fullInfo);`
      },
      hints: [
        'In TypeScript, you declare types like: let name: string = "value"',
        'Use typeof to check the runtime type in JavaScript',
        'Template literals work with all types'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'arrays-and-objects',
      title: 'Arrays and Objects',
      order: 2,
      content: {
        type: 'mdx',
        text: `# Arrays and Object Types

TypeScript can type arrays and objects for better safety.

## Array Types
\`\`\`typescript
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["Alice", "Bob"];
\`\`\`

## Object Types
\`\`\`typescript
let person: { name: string; age: number } = {
  name: "Alice",
  age: 30
};
\`\`\`

## Your Task
Create an array of numbers and an object representing a person. Use console.log to display them and demonstrate type safety.`
      },
      initialCode: {
        html: '<div id="output"></div>',
        css: `
#output {
  font-family: 'Courier New', monospace;
  padding: 20px;
  background: #1e1e1e;
  color: #d4d4d4;
  white-space: pre-wrap;
}
`,
        javascript: `// Arrays with types
const scores = [95, 87, 92, 88];
console.log('Scores:', scores);
console.log('Average:', scores.reduce((a, b) => a + b) / scores.length);

// Object with typed properties
const person = {
  name: "Alice",
  age: 30,
  email: "alice@example.com"
};

console.log('\\nPerson:');
console.log('Name:', person.name);
console.log('Age:', person.age);
console.log('Email:', person.email);

// Array methods
console.log('\\nArray operations:');
console.log('First score:', scores[0]);
console.log('Last score:', scores[scores.length - 1]);
console.log('Number of scores:', scores.length);`
      },
      hints: [
        'Arrays are typed as type[] or Array<type>',
        'Objects can have typed properties',
        'Use array methods like reduce, map, filter'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'interfaces',
      title: 'Interfaces',
      order: 3,
      content: {
        type: 'mdx',
        text: `# Interfaces

Interfaces define the shape of objects. They're a powerful way to define contracts in your code.

## Syntax
\`\`\`typescript
interface User {
  name: string;
  age: number;
  email?: string;  // Optional property
}

const user: User = {
  name: "Alice",
  age: 30
};
\`\`\`

## Your Task
Create an interface for a Book and create several book objects. Demonstrate optional properties and required properties.`
      },
      initialCode: {
        html: '<div id="output"></div>',
        css: `
#output {
  font-family: 'Courier New', monospace;
  padding: 20px;
  background: #1e1e1e;
  color: #d4d4d4;
  white-space: pre-wrap;
}
`,
        javascript: `// Simulate interface with object structure
// In real TypeScript: interface Book { ... }

const book1 = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925,
  isbn: "978-0-7432-7356-5"
};

const book2 = {
  title: "1984",
  author: "George Orwell",
  year: 1949
  // isbn is optional
};

console.log('Book 1:');
console.log(JSON.stringify(book1, null, 2));

console.log('\\nBook 2:');
console.log(JSON.stringify(book2, null, 2));

// Function that works with book objects
function displayBook(book) {
  console.log(\`\\n"\${book.title}" by \${book.author} (\${book.year})\`);
  if (book.isbn) {
    console.log(\`ISBN: \${book.isbn}\`);
  }
}

displayBook(book1);
displayBook(book2);`
      },
      hints: [
        'Interfaces define the structure of objects',
        'Optional properties are marked with ?',
        'All required properties must be present'
      ],
      codeExecutionMode: 'html-preview'
    },

    {
      id: 'functions-and-parameters',
      title: 'Function Types',
      order: 4,
      content: {
        type: 'mdx',
        text: `# Typing Functions

TypeScript can type function parameters and return values.

## Function Syntax
\`\`\`typescript
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

const add = (a: number, b: number): number => {
  return a + b;
};
\`\`\`

## Your Task
Create typed functions for:
1. A greeting function that takes a name and returns a greeting
2. A calculator function that takes two numbers and an operator
3. A function that filters an array of numbers`
      },
      initialCode: {
        html: '<div id="output"></div>',
        css: `
#output {
  font-family: 'Courier New', monospace;
  padding: 20px;
  background: #1e1e1e;
  color: #d4d4d4;
  white-space: pre-wrap;
}
`,
        javascript: `// Function with typed parameters and return value
function greet(name) {
  return \`Hello, \${name}! Welcome to TypeScript.\`;
}

// Calculator function
function calculate(a, b, operator) {
  switch (operator) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    default: return 0;
  }
}

// Filter even numbers
function getEvenNumbers(numbers) {
  return numbers.filter(n => n % 2 === 0);
}

// Test the functions
console.log(greet("Alice"));
console.log(greet("Bob"));

console.log('\\nCalculations:');
console.log('10 + 5 =', calculate(10, 5, '+'));
console.log('10 - 5 =', calculate(10, 5, '-'));
console.log('10 * 5 =', calculate(10, 5, '*'));
console.log('10 / 5 =', calculate(10, 5, '/'));

console.log('\\nFiltering:');
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('Original:', numbers);
console.log('Even numbers:', getEvenNumbers(numbers));`
      },
      hints: [
        'Specify parameter types after the parameter name: (name: string)',
        'Specify return type after the parameters: (): string',
        'Arrow functions can also be typed'
      ],
      codeExecutionMode: 'html-preview'
    }
  ]
};

export default tutorial;
