// 1. BASIC TYPES
let studentName: string = "Tunde";
let studentAge: number = 21;
let isEnrolled: boolean = true;

// Fixed broken declaration:
let courseName: string = "Frontend Development";
// Error reason: The original code used the 'number' type annotation but assigned a 'string' literal value.

// 2. TYPED FUNCTIONS
function addNumbers(a: number, b: number): number { 
  return a + b; 
}

function isAdult(age: number): boolean { 
  return age >= 18; 
}

// New typed function
function getArea(width: number, height: number): number {
  return width * height;
}

// 3. OBJECT & INTERFACES
// Student Interface and Objects
interface Student {
  id: number;
  name: string;
  age: number;
  course: string;
  isActive: boolean;
}

const student1: Student = {
  id: 1,
  name: "Amaka",
  age: 22,
  course: "Frontend Development",
  isActive: true
};

const student2: Student = {
  id: 2,
  name: "Chidi",
  age: 24,
  course: "Backend Development",
  isActive: false
};

// Instructor Interface and Function
interface Instructor {
  name: string;
  cohort: number;
  subjects: string[];
}

const leadInstructor: Instructor = {
  name: "Stanley",
  cohort: 8,
  subjects: ["HTML", "CSS", "JavaScript"]
};

function introduceInstructor(instructor: Instructor): string {
  return `${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")}`;
}

// 4. ARRAYS & UNION TYPES
let names: string[] = ["Ada", "Bola", "Chidi"];
let scores: number[] = [78, 90, 55, 88];

// Union type implementation
function formatId(id: string | number): string {
  return id.toString();
}