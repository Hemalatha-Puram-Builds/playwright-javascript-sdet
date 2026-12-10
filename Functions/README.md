# JavaScript Functions – Learning Notes

**Level:** Beginner  
**Purpose:** JavaScript Fundamentals for QA Automation and Playwright

---

## 1. What is a Function?

A function is a reusable block of code designed to perform a specific task.

Instead of writing the same code repeatedly, we write it once inside a function and execute it whenever required.

### Example

```javascript
function greet() {
    console.log("Hello!");
}

greet();
greet();
```

**Output:**

```text
Hello!
Hello!
```

### Why do we need functions?

1. Code reusability.
2. Avoid code duplication.
3. Easy maintenance.
4. Better code organization.
5. Improved readability.
6. Easier debugging and testing.

---

## 2. Function Anatomy

```javascript
function add(a, b) {
    let result = a + b;
    return result;
}

let answer = add(10, 20);

console.log(answer);
```

**Output:** `30`

| Component | Explanation |
|---|---|
| `function` | Keyword used to declare a function |
| `add` | Function name |
| `a, b` | Parameters |
| `10, 20` | Arguments |
| `{ }` | Function body |
| `return` | Sends a value back |
| `add(10, 20)` | Function call |
| `answer` | Variable storing returned value |

### Parameters vs Arguments

**Parameters:** Variables defined in the function declaration.

**Arguments:** Actual values passed during the function call.

```javascript
function add(a, b) {  // Parameters
    return a + b;
}

add(10, 20);          // Arguments
```

### Return vs console.log()

- `console.log()` displays a value in the console.
- `return` sends a value back to the function caller.

```javascript
function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result);
```

---

## 3. Function Declaration

A function declared using the `function` keyword followed by a function name.

### Syntax

```javascript
function functionName() {
    // Code
}
```

### Example

```javascript
function greet() {
    console.log("Hello!");
}

greet();
```

### Function Declaration with Parameters

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

### When to use?

- When creating reusable operations.
- When a function represents a major task.
- When you want to call a function before its declaration.
- When you want clear, named functions.

### Advantages

- Supports function declaration hoisting.
- Easy to understand.
- Good for reusable business logic.
- Clear function names improve readability.

---

## 4. Function Expression

A function expression is a function created as an expression and assigned to a variable.

### Syntax

```javascript
const functionName = function() {
    // Code
};
```

### Example

```javascript
const greet = function() {
    console.log("Hello!");
};

greet();
```

### Function Expression with Parameters

```javascript
const add = function(a, b) {
    return a + b;
};

console.log(add(10, 20));
```

**Output:** `30`

### Why use Function Expressions?

JavaScript treats functions as values.

Therefore, we can:

- Store functions in variables.
- Pass functions as arguments.
- Return functions from other functions.
- Store functions in objects and arrays.

### Advantages

- Functions can be passed around as values.
- Useful for callbacks.
- Can be assigned conditionally.
- Supports anonymous and named function expressions.

### Disadvantages

- Cannot be called before initialization when assigned to `const` or `let`.
- Slightly more verbose than arrow functions.

### Anonymous Function Expression

A function expression without a function name.

```javascript
const greet = function() {
    console.log("Hello!");
};

greet();
```

### Named Function Expression

A function expression with an internal name.

```javascript
const countdown = function count(num) {

    if (num === 0) {
        return;
    }

    console.log(num);
    count(num - 1);
};

countdown(3);
```

The internal name `count` is available inside the function but not as an outer variable.

---

## 5. Function Hoisting

Hoisting is JavaScript's behavior of processing declarations before executing the code.

### Function Declaration Hoisting

Function declarations can be called before their declaration.

```javascript
greet();

function greet() {
    console.log("Hello!");
}
```

**Output:** `Hello!`

### Function Expression Hoisting

Function expressions assigned to `const` or `let` cannot be called before initialization.

```javascript
greet();

const greet = function() {
    console.log("Hello!");
};
```

**Result:** ReferenceError.

### Why?

- Function declarations are initialized with their function definitions during declaration instantiation.
- `let` and `const` bindings remain uninitialized in the Temporal Dead Zone (TDZ) until their declaration is evaluated.
- `var` is initialized to `undefined`, so calling a function expression stored in a `var` variable before assignment results in a TypeError.

---

## 6. Arrow Function

Arrow functions provide a shorter syntax for writing function expressions.

Introduced in ES6 (ECMAScript 2015).

### Syntax

```javascript
const functionName = () => {
    // Code
};
```

### Example

```javascript
const greet = () => {
    console.log("Hello!");
};

greet();
```

### With Parameters

```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));
```

### Implicit Return

If the function contains only a single expression, curly braces and `return` can be omitted.

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20));
```

### Single Parameter

Parentheses can be omitted when there is exactly one simple parameter.

```javascript
const square = num => num * num;

console.log(square(5));
```

### Advantages

- Shorter syntax.
- Easy to read for simple operations.
- Does not create its own `this`.
- Useful for callbacks.

### Disadvantages

- Cannot be used as constructors with `new`.
- Does not have its own `arguments`.
- Not ideal for every object method.

### Regular Function vs Arrow Function

| Feature | Regular Function | Arrow Function |
|---|---|---|
| Syntax | `function()` | `() =>` |
| Own `this` | Yes | No |
| Own `arguments` | Yes | No |
| Constructor using `new` | Yes | No |
| Hoisting | Declaration is hoisted | Depends on variable declaration |

**Important:** Arrow functions are function expressions, but not every function expression is an arrow function.

---

## 7. Anonymous Function

An anonymous function is a function without a name.

```javascript
const test = function() {
    console.log("Testing application");
};

test();
```

Anonymous functions are commonly used in callbacks.

### When to use?

- When the function is needed only in one place.
- When passing a function as an argument.
- For simple event handlers and callbacks.

### Advantages

- Convenient for inline operations.
- Useful with callbacks.
- Avoids unnecessary function names.

### Disadvantages

- Can be harder to identify in debugging.
- Cannot be called directly using its own external function name.
- Reusing the logic requires storing or otherwise referencing it.

---

## 8. Callback Function

A callback is a function passed as an argument to another function, which can execute it.

### Example

```javascript
function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Lilly", sayBye);
```

**Output:**

```text
Hello Lilly
Goodbye!
```

### Execution Flow

1. `sayBye` is passed as an argument.
2. `callback` receives the function.
3. `callback()` executes that function.

### Important Difference

```javascript
greet("Lilly", sayBye);    // Passes the function
greet("Lilly", sayBye());  // Executes the function immediately
```

When passing a callback, usually pass the function reference without parentheses.

### Anonymous Callback Example

```javascript
function calculate(a, b, callback) {

    let result = a + b;

    callback(result);
}

calculate(10, 20, function(result) {
    console.log(result);
});
```

**Output:** `30`

### Arrow Callback Example

```javascript
function calculate(a, b, callback) {

    let result = a + b;

    callback(result);
}

calculate(10, 20, (result) => {
    console.log(result);
});
```

**Output:** `30`

### Why use callbacks?

- Execute code after another operation.
- Event handling.
- Asynchronous operations.
- Custom reusable behavior.

### Advantages

- Flexible code.
- Supports reusable behavior.
- Helps separate what to execute from when to execute it.
- Useful for asynchronous operations.

### Disadvantages

- Nested callbacks can become difficult to understand.
- Callback hell can occur.
- Error handling can become complicated.

### Callback Hell

```javascript
first(function() {
    second(function() {
        third(function() {
            fourth(function() {
                console.log("Completed");
            });
        });
    });
});
```

This deeply nested structure is called callback hell.

Promises and async/await help manage complex asynchronous operations more cleanly. These are topics to study later.

---
---

## 9. Function Scope

Function Scope means a variable declared using `var` inside a function can be accessed anywhere within that function, but cannot be accessed outside the function.

### Example

```javascript
function login() {
    var username = "Lilly";

    console.log(username);
}

login();
console.log(username);
```

**Output:**

```text
Lilly
ReferenceError: username is not defined
```

### Why?

- First `console.log()` executes inside the function, so it can access `username`.
- Second `console.log()` executes outside the function, so it cannot access `username`.

### Function Scope vs Block Scope

| Keyword | Scope |
|---|---|
| `var` | Function scope |
| `let` | Block scope |
| `const` | Block scope |

**Important:**
- Function `{ }` creates a function scope for `var`.
- `if { }`, `for { }` and other blocks create block scopes for `let` and `const`.
- `var` ignores ordinary block boundaries.
- `let` and `const` respect block boundaries.

### Example: var inside an if block

```javascript
function test() {
    if (true) {
        var a = 10;
    }

    console.log(a);
}

test();
```

**Output:** `10`

**Why?**

Even though `a` is declared inside the `if` block, `var` is function-scoped. Therefore, it is accessible throughout the function.

### Example: let inside an if block

```javascript
function test() {
    if (true) {
        let b = 20;
    }

    console.log(b);
}

test();
```

**Output:** `ReferenceError`

**Why?**

`let` is block-scoped. Therefore, `b` cannot be accessed outside the `if` block.

### Can we redeclare the same variable using var?

Yes. JavaScript allows redeclaration of `var` variables within the same scope.

```javascript
var name = "Lilly";
var name = "Hemlata";

console.log(name);
```

**Output:** `Hemlata`

### Can we redeclare let and const?

No. Redeclaring `let` or `const` in the same scope produces a `SyntaxError`.

```javascript
let age = 25;
let age = 30; // SyntaxError
```

However, the same variable name can be used in different nested scopes.

### Redeclaration vs Reassignment

| Term | Meaning | Example |
|---|---|---|
| Declaration | Creating a variable | `var a;` |
| Initialization | Giving its first value | `var a = 10;` |
| Redeclaration | Declaring the same variable again | `var a = 20;` |
| Reassignment | Updating an existing variable | `a = 30;` |

**Example:**

```javascript
function test() {
    var a = 10;

    if (true) {
        var a = 20;
    }

    console.log(a);
}

test();
```

**Output:** `20`

**Why?**

Both `var a` declarations refer to the same function-scoped variable. The second assignment updates its value to `20`.

### Variable Shadowing

Variable Shadowing occurs when an inner scope declares a variable with the same name as a variable in an outer scope.

```javascript
function demo() {
    var x = 10;

    if (true) {
        let x = 50;
        console.log(x);
    }

    console.log(x);
}

demo();
```

**Output:**

```text
50
10
```

**Why?**

- Outer `x` belongs to the function scope.
- Inner `x` belongs to the `if` block.
- The inner variable takes precedence inside its block.
- The outer variable remains unchanged.

### Advantages of Function Scope

1. Variables declared inside a function are not directly accessible outside it.
2. Different functions can use the same variable names independently.
3. Helps organize code and avoid unnecessary global variables.

### Disadvantages of var

1. Allows accidental redeclaration.
2. Ignores ordinary block boundaries.
3. Hoisting can cause unexpected
## 10. Lexical Scope, Variable Shadowing & Scope Chain Lookup

### 10.1 What is Lexical Scope?

Lexical Scope means JavaScript determines which variables a function can access based on **where the function is defined (written) in the code**, not where it is called.

In simple words:
- An inner function can access its own variables.
- An inner function can access variables from its outer function.
- An inner function can access global variables.
- An outer function cannot directly access variables declared inside its inner function.

**Example:**

```javascript
function outerFunction() {
    let username = "Lilly";

    function innerFunction() {
        console.log(username);
    }

    innerFunction();
}

outerFunction();
```

**Output:**
```text
Lilly
```

**Explanation:**

- `username` is declared inside `outerFunction()`.
- `innerFunction()` is defined inside `outerFunction()`.
- Therefore, `innerFunction()` can access the `username` variable from its enclosing scope.

### 10.2 Lexical Scope: Definition Location vs Calling Location

Variable accessibility depends on where a function is defined, not where it is called.

**Example:**

```javascript
function functionA() {
    console.log(username);
}

function functionB() {
    let username = "Lilly";
    functionA();
}

functionB();
```

**Output:**
```text
ReferenceError
```

**Explanation:**

- `functionA()` is defined in the global scope.
- `username` is declared locally inside `functionB()`.
- Even though `functionA()` is called from `functionB()`, it cannot access `functionB()`'s local variable.
- JavaScript follows lexical scope, not the calling location.

### 10.3 What is Variable Shadowing?

Variable Shadowing happens when a variable declared in an inner scope has the same name as a variable in an outer scope.

The inner variable hides or shadows the outer variable when accessed from the inner scope.

**Example:**

```javascript
let username = "Global";

function outer() {
    let username = "Outer";

    function inner() {
        let username = "Inner";
        console.log(username);
    }

    inner();
}

outer();
```

**Output:**
```text
Inner
```

**Explanation:**

- Global scope has `username = "Global"`.
- Outer scope has `username = "Outer"`.
- Inner scope has `username = "Inner"`.
- JavaScript finds the nearest matching variable.
- Therefore, `"Inner"` is printed.

**Important Rules:**

| Declaration | Same scope redeclaration | Reassignment |
|---|---|---|
| `var` | Allowed | Allowed |
| `let` | Not allowed | Allowed |
| `const` | Not allowed | Not allowed |

The same variable name can be used in different nested scopes, subject to JavaScript's scope and declaration rules.

**Example – `var` redeclaration:**

```javascript
var age = 25;
var age = 30;

console.log(age); // 30
```

**Example – `let` redeclaration:**

```javascript
let age = 25;
let age = 30; // SyntaxError
```

**Example – Shadowing with different nested scopes:**

```javascript
let company = "Google";

function outer() {
    let company = "Microsoft";

    function inner() {
        const company = "Amazon";
        console.log(company);
    }

    inner();
}

outer();
```

**Output:**
```text
Amazon
```

**Important:** `var` is function-scoped, while `let` and `const` are block-scoped. Mixing `var` with `let` or `const` using the same identifier in an overlapping scope can cause a SyntaxError.

### 10.4 What is Scope Chain Lookup?

Scope Chain Lookup is the mechanism JavaScript uses to search for a variable when it is accessed.

JavaScript searches in the following order:

1. Current scope (inner scope).
2. Enclosing scope (outer scope).
3. Global scope.
4. If the variable is not found, JavaScript throws a `ReferenceError`.

**Example:**

```javascript
let company = "Google";

function outer() {
    let role = "QA";

    function inner() {
        let experience = 3;

        console.log(experience);
        console.log(role);
        console.log(company);
    }

    inner();
}

outer();
```

**Output:**
```text
3
QA
Google
```

**Explanation:**

- `experience`: Found in the inner scope.
- `role`: Not found in inner scope, so JavaScript searches the outer scope.
- `company`: Not found in inner or outer scope, so JavaScript searches the global scope.

JavaScript stops searching as soon as it finds the variable.

**Scope Chain Flow:**

```text
          Inner Scope
               |
               v
          Outer Scope
               |
               v
          Global Scope
               |
               v
       Variable Not Found
               |
               v
         ReferenceError
```

### 10.5 Variable Lookup with Shadowing

```javascript
let name = "Global";

function outer() {
    let name = "Outer";

    function inner() {
        console.log(name);
    }

    inner();
}

outer();
```

**Output:**
```text
Outer
```

**Explanation:**

1. JavaScript checks the inner scope.
2. `name` is not declared inside `inner()`.
3. JavaScript moves to the outer scope.
4. It finds `name = "Outer"`.
5. It stops searching.
