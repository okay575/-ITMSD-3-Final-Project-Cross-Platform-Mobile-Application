// utils/questions.ts

import { Question } from './fsm'

export const questionBank: Question[] = [
  {
    id: 'q1',
    text: 'What does HTML stand for?',
    options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Logic', 'Home Tool Markup Language'],
    correctIndex: 0,
  },
  {
    id: 'q2',
    text: 'Which data structure uses LIFO order?',
    options: ['Queue', 'Stack', 'Tree', 'Graph'],
    correctIndex: 1,
  },
  {
    id: 'q3',
    text: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
    correctIndex: 2,
  },
  {
    id: 'q4',
    text: 'Which keyword declares a constant in JavaScript?',
    options: ['var', 'let', 'static', 'const'],
    correctIndex: 3,
  },
  {
    id: 'q5',
    text: 'What does CSS stand for?',
    options: ['Cascading Style Sheets', 'Computer Style System', 'Creative Styling Syntax', 'Coded Style Structure'],
    correctIndex: 0,
  },
  {
    id: 'q6',
    text: 'Which of these is NOT a JavaScript data type?',
    options: ['String', 'Boolean', 'Float', 'Symbol'],
    correctIndex: 2,
  },
  {
    id: 'q7',
    text: 'What hook manages local state in React?',
    options: ['useEffect', 'useContext', 'useRef', 'useState'],
    correctIndex: 3,
  },
  {
    id: 'q8',
    text: 'What does API stand for?',
    options: ['Application Programming Interface', 'Automated Program Interaction', 'App Processing Index', 'Applied Protocol Integration'],
    correctIndex: 0,
  },
  {
    id: 'q9',
    text: 'Which sorting algorithm has average O(n log n) complexity?',
    options: ['Bubble Sort', 'Merge Sort', 'Insertion Sort', 'Selection Sort'],
    correctIndex: 1,
  },
  {
    id: 'q10',
    text: 'In React Native, which component is equivalent to a <div>?',
    options: ['<Box>', '<Container>', '<View>', '<Block>'],
    correctIndex: 2,
  },
  {
    id: 'q11',
    text: 'What does SQL stand for?',
    options: ['Structured Query Language', 'Simple Queue Logic', 'System Query Layer', 'Sequential Question List'],
    correctIndex: 0,
  },
  {
    id: 'q12',
    text: 'Which HTTP method is used to UPDATE a resource?',
    options: ['GET', 'POST', 'DELETE', 'PUT'],
    correctIndex: 3,
  },
  {
    id: 'q13',
    text: 'What is a closure in JavaScript?',
    options: ['A way to close the browser', 'A function with access to its outer scope variables', 'A method to end a loop', 'A type of CSS animation'],
    correctIndex: 1,
  },
  {
    id: 'q14',
    text: 'Which company created React Native?',
    options: ['Google', 'Microsoft', 'Meta', 'Apple'],
    correctIndex: 2,
  },
  {
    id: 'q15',
    text: 'What does async/await help you handle in JavaScript?',
    options: ['CSS animations', 'Memory management', 'Synchronous loops', 'Asynchronous operations'],
    correctIndex: 3,
  },
  {
    id: 'q16',
    text: 'What is the purpose of useEffect in React?',
    options: ['To manage global state', 'To handle side effects', 'To create animations', 'To define routes'],
    correctIndex: 1,
  },
  {
    id: 'q17',
    text: 'Which symbol is used for single-line comments in JavaScript?',
    options: ['##', '<!--', '//', '**'],
    correctIndex: 2,
  },
  {
    id: 'q18',
    text: 'What is the default port for HTTP?',
    options: ['443', '8080', '3000', '80'],
    correctIndex: 3,
  },
  {
    id: 'q19',
    text: 'Which React Native component is used for scrollable content?',
    options: ['ScrollView', 'ListView', 'ScrollBox', 'PageView'],
    correctIndex: 0,
  },
  {
    id: 'q20',
    text: 'What does OOP stand for?',
    options: ['Open Object Programming', 'Object Oriented Programming', 'Output Oriented Process', 'Ordered Object Protocol'],
    correctIndex: 1,
  },
  {
    id: 'q21',
    text: 'Which Git command saves changes to local repository?',
    options: ['git push', 'git pull', 'git commit', 'git save'],
    correctIndex: 2,
  },
  {
    id: 'q22',
    text: 'What is JSX in React?',
    options: ['A database query language', 'A styling framework', 'A syntax extension for JavaScript', 'A testing library'],
    correctIndex: 2,
  },
  {
    id: 'q23',
    text: 'Which array method creates a new array with filtered elements?',
    options: ['map()', 'filter()', 'reduce()', 'find()'],
    correctIndex: 1,
  },
  {
    id: 'q24',
    text: 'What is the correct way to declare a function in JavaScript?',
    options: ['function = myFunc()', 'def myFunc()', 'function myFunc()', 'func myFunc()'],
    correctIndex: 2,
  },
  {
    id: 'q25',
    text: 'Which of these is a NoSQL database?',
    options: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
    correctIndex: 3,
  },
  {
    id: 'q26',
    text: 'What does the spread operator (...) do in JavaScript?',
    options: ['Deletes array elements', 'Expands an iterable into individual elements', 'Creates a new class', 'Declares a variable'],
    correctIndex: 1,
  },
  {
    id: 'q27',
    text: 'Which lifecycle method runs after every render in React hooks?',
    options: ['useState', 'useCallback', 'useEffect', 'useMemo'],
    correctIndex: 2,
  },
  {
    id: 'q28',
    text: 'What is TypeScript?',
    options: ['A database language', 'A superset of JavaScript with static typing', 'A CSS preprocessor', 'A backend framework'],
    correctIndex: 1,
  },
  {
    id: 'q29',
    text: 'Which HTTP status code means "Not Found"?',
    options: ['200', '301', '403', '404'],
    correctIndex: 3,
  },
  {
    id: 'q30',
    text: 'What does JSON stand for?',
    options: ['JavaScript Object Notation', 'Java Standard Output Node', 'JavaScript Online Network', 'Java Serialized Object Name'],
    correctIndex: 0,
  },
]

// Fisher-Yates shuffle — returns random questions
export function getRandomQuestions(count: number): Question[] {
  const shuffled = [...questionBank]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, count)
}