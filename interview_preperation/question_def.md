# JavaScript Interview Questions & Answers

## 1. What is Hoisting in JavaScript?

Hoisting is JavaScript's behavior where variable and function declarations are processed before code execution.

- `var` variables are hoisted and initialized with `undefined`. Accessing them before assignment does not throw an error.
- `let` and `const` are also hoisted but remain in the Temporal Dead Zone (TDZ) until initialization. Accessing them before initialization throws a `ReferenceError`.
- Function declarations can generally be called before they appear in the code.

## 2. What is Synchronous JavaScript?

Synchronous JavaScript executes code sequentially, where each task must complete before the next one begins.

Each operation waits for the previous operation to finish before executing.

## 3. What is a Higher-Order Function in JavaScript?

A Higher-Order Function is a function that can accept another function as an argument, return another function, or do both.

It helps make code more reusable, flexible, and maintainable.

**Examples:**

- `map()`
- `filter()`
- `reduce()`

## 4. What is the Event Loop in JavaScript?

The Event Loop is a mechanism that manages asynchronous operations in JavaScript.

It coordinates the Call Stack, Microtask Queue, and Macrotask Queue to execute asynchronous callbacks without blocking the main thread.

**Types of Tasks:**

- **Microtasks:** Promise callbacks (`.then()`, `.catch()`, `.finally()`), `queueMicrotask()`.
- **Macrotasks:** `setTimeout()`, `setInterval()`, DOM events.

**Execution Priority:**

1. Synchronous Code
2. Microtasks
3. Macrotasks

The Event Loop checks whether the Call Stack is empty and then processes pending microtasks before the next macrotask.
