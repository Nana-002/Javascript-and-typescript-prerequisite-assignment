import formatCurrency, { add, capitalize, APP_VERSION } from './utils.js';

console.log(`Version: ${APP_VERSION}`);
console.log(`Sum: ${add(10, 5)}`);
console.log(`Capitalized: ${capitalize("react")}`);
console.log(`Formatted Price: ${formatCurrency(45000)}`);