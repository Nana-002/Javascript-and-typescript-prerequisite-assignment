// 1. ARROW FUNCTIONS
// Converted to arrow functions with implicit returns
const square = n => n * n;
const greet = name => `Hello, ${name}!`;
const multiply = (a, b) => a * b;

// New arrow function
const getFullName = (firstName, lastName) => `${firstName} ${lastName}`;

// 2. DESTRUCTURING
const student = { name: "Amaka", age: 22, course: "Frontend Development", city: "Abuja" };
const scores = [88, 72, 95, 60, 45];

// Destructuring objects
const { name, course } = student;
const { age: studentAge } = student;

// Destructuring arrays
const [firstScore, secondScore] = scores;

// 3. SPREAD OPERATOR
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];
const userProfile = { username: "coder_ade", email: "ade@example.com" };

// Combine arrays
const fullStack = [...frontend, ...backend];

// Update object without mutating the original
const updatedProfile = { ...userProfile, email: "newemail@example.com" };

// Proof of non-mutation
console.log("Original:", userProfile); 
console.log("Updated:", updatedProfile);

// 4. TEMPLATE LITERALS
const name = "Fatima";
const age = 24;

// Rewritten with template literals
const intro = `My name is ${name} and I am ${age} years old.`;

// Rectangle area calculation
const width = 8;
const height = 5;
const areaMessage = `The area of the rectangle is ${width * height}`;
console.log(areaMessage);

// 5. ARRAY METHODS
const products = [
  { name: "Laptop",  price: 450000, inStock: true  },
  { name: "Mouse",   price: 8000,   inStock: true  },
  { name: "Monitor", price: 120000, inStock: false },
  { name: "Keyboard",price: 15000,  inStock: true  },
];

// 1. Map: Array of product names
const productNames = products.map(product => product.name);

// 2. Filter: Only products in stock
const inStockProducts = products.filter(product => product.inStock);

// 3. Combined: Uppercase names of only in-stock products
const inStockUppercaseNames = products
  .filter(product => product.inStock)
  .map(product => product.name.toUpperCase());

//   6. TERNARY & LOGICAL &&
const role = "editor";
const cartItems = 0;

// Chained ternary for roles
const accessLevel = role === "admin" ? "Full Access" 
                  : role === "editor" ? "Edit Access" 
                  : role === "viewer" ? "Read Only" 
                  : "No Access";

// Logical && evaluation
console.log(cartItems && "View Cart"); 
/* What you see: 0
Why: In JavaScript, logical && short-circuits. If the first operand evaluates to a falsy 
value (like 0), it returns that value immediately and stops. It does not return a boolean false.
*/

// Fix: Ensure a true boolean expression before the && operator
const fixedCartDisplay = cartItems > 0 && "View Cart";

