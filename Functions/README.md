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

## 9. Important Differences – Quick Revision

| Concept | Meaning |
|---|---|
| Function Declaration | Function declared using the `function` keyword |
| Function Expression | Function assigned to a variable |
| Anonymous Function | Function without a name |
| Named Function | Function with a name |
| Arrow Function | Shorter function expression syntax |
| Callback Function | Function passed as an argument to another function |
| Parameter | Variable defined in a function |
| Argument | Value passed during a function call |
| Return | Sends a value back to the caller |
| Hoisting | Declaration processing before code execution |

**Remember:** These are different ways of defining or using functions. Some categories can overlap. For example, an anonymous function expression can also be used as a callback.

---

## 10. QA Automation Examples

### Example 1: Reusable Validation Function

```javascript
function validateStatus(status) {

    if (status === 200) {
        return "Pass";
    } else {
        return "Fail";
    }
}

console.log(validateStatus(200));
```

### Example 2: Arrow Function

```javascript
const isValidStatus = status => status === 200;

console.log(isValidStatus(200));
console.log(isValidStatus(404));
```

**Output:**

```text
true
false
```

### Example 3: Callback for Test Execution

```javascript
function executeTest(testFunction) {

    console.log("Starting test");

    testFunction();

    console.log("Test completed");
}

function loginTest() {
    console.log("Executing login test");
}

executeTest(loginTest);
```

---

## 11. Practice Checklist

- [ ] Understand what a function is.
- [ ] Understand function anatomy.
- [ ] Understand parameters and arguments.
- [ ] Understand `return` vs `console.log()`.
- [ ] Write function declarations independently.
- [ ] Write function expressions independently.
- [ ] Understand anonymous and named function expressions.
- [ ] Understand function hoisting.
- [ ] Understand the Temporal Dead Zone.
- [ ] Write arrow functions.
- [ ] Understand regular vs arrow functions.
- [ ] Understand callback functions.
- [ ] Pass named functions as callbacks.
- [ ] Pass anonymous functions as callbacks.
- [ ] Pass arrow functions as callbacks.
- [ ] Practise callback execution flow.

---