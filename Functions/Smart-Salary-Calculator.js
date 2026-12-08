/* Write a function that accepts an employee's basic salary and calculates the following:
- HRA = 20% of basic salary.
- DA = 10% of basic salary.
- PF = 12% of basic salary.
- Calculate gross salary.
- Calculate net salary after deducting PF.
Return both gross salary and net salary.*/

/*

## 1. Loading the Readline Module

```javascript
const readline = require('readline');
```

- `require()` is a CommonJS function used to load modules in Node.js.
- `readline` is a built-in Node.js module used to receive input from the terminal.
- `require('readline')` returns the module's exported functionality.
- That returned value is assigned to the `readline` variable.

**Memory concept:**

The `readline` variable holds a reference to the module's exported functionality.

Telugu explanation:

Node.js lo already available ga unna readline module ni `require()` use chesi mana program loki load chestunnam. Return ayina module reference ni `readline` variable lo store chestunnam.

## 2. Creating the Readline Interface

```javascript
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
```

`createInterface()` creates an interface between our application and the terminal.

### Important properties

| Property | Meaning | Purpose |
|---|---|---|
| `process.stdin` | Standard Input | Receives keyboard input |
| `process.stdout` | Standard Output | Displays output in terminal |
| `process.argv` | Argument Vector | Contains command-line arguments |

**Important correction:** `argv` is not used in this program.

Telugu explanation:

- `stdin` ante keyboard nunchi input receive cheyyadam.
- `stdout` ante terminal lo output display cheyyadam.
- `argv` anedi program start chesinappudu command line lo pass chese arguments kosam.

`r1` holds a reference to the created readline interface object.

## 3. Understanding question() and Callback Functions

```javascript
r1.question("Enter the basic salary of the employee: ", function(salary) {

    const basicSalary = parseFloat(salary);

    console.log(EmployeeSalary(basicSalary));

    r1.close();
});
```
### What is a callback function?

A callback is a function passed to another function so that the receiving function can invoke it later.

In this program:

```javascript
function(salary) {
    const basicSalary = parseFloat(salary);
    console.log(EmployeeSalary(basicSalary));
    r1.close();
}
```
This is an anonymous callback function.

- It has no function name.
- It is passed as an argument to `r1.question()`.
- Readline retains a reference to it.
- It executes after the user enters the input.

**Important difference:**

- Callback registration = giving the function to readline.
- Callback execution = readline actually invoking that function.

Telugu explanation:

Manam callback function ni `question()` ki pass chestunnam. Readline aa function reference ni retain chesukuntundi. User input ichina tarvata aa function ni execute chestundi.

## 4. Synchronous and Asynchronous Execution

After executing:

```javascript
r1.question(...);
```

JavaScript does not stop executing the remaining synchronous code.

It continues to the next statement:

```javascript
const EmployeeSalary = function(salary) {
    // Salary calculations
};
```

Why?

Because `question()` registers the callback and returns control to the current JavaScript execution.

The callback executes later when the input event is processed.

### Execution order

1. Readline module loads.
2. Readline interface is created.
3. `question()` displays the prompt and registers the callback.
4. `question()` returns.
5. JavaScript continues executing the remaining code.
6. `EmployeeSalary` function expression is evaluated and initialized.
7. The current synchronous execution finishes.
8. User input arrives.
9. Readline invokes the callback.

**Important:** The user cannot interrupt the currently running synchronous JavaScript code. Even if the prompt appears, the input callback runs only when JavaScript can process the input event.

There are three important concepts:

1. Function creation: JavaScript creates a function object.
2. Variable initialization: The function reference is assigned to `EmployeeSalary`.
3. Function invocation: The function body starts executing when called.

**Important:** When JavaScript reaches the function expression, the function is created and assigned. Its body does not execute immediately.

Telugu explanation:

`EmployeeSalary` ane variable lo function reference store avutundi. Kaani function lopala unna calculations ippude execute avvavu. Function call chesinappude execute avutayi.

## 5. Why Is There No ReferenceError?

The callback is registered before `EmployeeSalary` is initialized.

However, the callback executes later.

By the time the callback tries to call:

```javascript
EmployeeSalary(basicSalary);
```

The `EmployeeSalary` variable has already been initialized.

Therefore, there is no ReferenceError.

### What is TDZ?

TDZ means Temporal Dead Zone.

A `let` or `const` binding exists from the beginning of its scope, but cannot be accessed until its declaration is initialized.

Example:

```javascript
console.log(EmployeeSalary(50000));

const EmployeeSalary = function(salary) {
    return salary * 2;
};
```

This produces a ReferenceError because the variable is accessed before initialization.

**Remember:** A callback does not automatically prevent ReferenceErrors. It works in this program because the callback executes after the function expression has initialized the variable.

## 6. Receiving User Input

Suppose the user enters:

```text
50000
```

Readline passes the entered value to the callback parameter:

```javascript
function(salary) {
    // ...
}
```

Now:

```javascript
salary = "50000";
```

The value is initially a string.

When the callback is invoked, a new execution context is created for it.

## 7. Converting String into Number

```javascript
const basicSalary = parseFloat(salary);
```

Input:

```javascript
salary = "50000";
```

Conversion:

```javascript
parseFloat("50000");
```

Result:

```javascript
50000
```

Now:

```javascript
const basicSalary = 50000;
```

**Important JavaScript concept:**

Execution:

1. `EmployeeSalary(50000)` invokes the function.
2. Salary calculations are performed.
3. `return` sends the final string back.
4. `console.log()` displays the returned string.

### Difference

| return | console.log() |
|---|---|
| Sends a value back to the caller | Displays a value in the terminal |
| Can be stored in a variable | Does not return the displayed value |
| Ends the current function execution | Does not end the function automatically |

## 8. Understanding Call Stack

The Call Stack keeps track of function execution contexts.

Think of it like a stack of plates:

- A function call pushes a new execution context.
- When a function returns, its execution context is popped.

### Execution contexts in this program

**Stage 1: Module execution**

The program starts executing inside its CommonJS module wrapper.

**Stage 2: Callback execution**

When the user enters the salary, the callback is invoked.

Its execution context contains:

```javascript
salary = "50000";
basicSalary = 50000;
```

**Stage 3: EmployeeSalary execution**

When the callback calls:

```javascript
EmployeeSalary(basicSalary);
```

A new execution context is pushed onto the Call Stack.

It contains:

```javascript
salary = 50000;
HRA = 10000;
DA = 5000;
PF = 6000;
grossSalary = 65000;
netSalary = 59000;
```

**Stage 4: Function returns**

When `EmployeeSalary()` reaches `return`:

- Its result is returned to the callback.
- Its execution context is popped from the Call Stack.
- Execution continues in the callback.

**Stage 5: Callback finishes**

After `console.log()` and `r1.close()`, the callback completes and its execution context is popped.

## 9. Understanding Heap Memory

Heap is memory used for dynamically allocated objects and function objects.

For learning purposes, we can visualize the following objects as being managed in heap memory:

- Readline module's exported object.
- Readline interface object.
- Callback function object.
- EmployeeSalary function object.

Variables such as `readline`, `r1`, and `EmployeeSalary` hold references to their respective objects.

**Important:** This is a conceptual memory diagram, not a guarantee of the JavaScript engine's exact physical memory layout. JavaScript engines manage memory internally.

## 10. Conceptual Memory Diagram

### After function initialization

**Module execution context:**

| Variable | Holds |
|---|---|
| `readline` | Reference to module exports |
| `r1` | Reference to readline interface |
| `EmployeeSalary` | Reference to function object |

**Heap – conceptual representation:**

- Readline exports
- Readline interface object
- Callback function object
- EmployeeSalary function object

### During callback execution

**Call Stack:**

Top – currently executing:

```text
EmployeeSalary execution context
    salary = 50000
    HRA = 10000
    DA = 5000
    PF = 6000
    grossSalary = 65000
    netSalary = 59000
```

Below it:

```text
Callback execution context
    salary = "50000"
    basicSalary = 50000
```

Below it:

```text
Module execution context
```

When EmployeeSalary returns, its execution context is removed. The callback continues executing.

## 11. Closing the Readline Interface

```javascript
r1.close();
```

This closes the readline interface after the calculation and output.

It tells readline that the program no longer needs to receive input through that interface.

Remember to invoke the method using parentheses:

```javascript
r1.close();  // Correct
r1.close;    // Only accesses the method; does not call it
```

---

# 12. Complete Execution Flow – Final Revision

Remember this exact order:

1. `require('readline')` loads the module.
2. The module reference is assigned to `readline`.
3. `createInterface()` creates the terminal interface.
4. The interface reference is assigned to `r1`.
5. `r1.question()` displays the prompt.
6. The callback function is registered with readline.
7. `question()` returns control to the current JavaScript execution.
8. JavaScript continues to the remaining synchronous code.
9. `EmployeeSalary` function expression is evaluated.
10. Function object is created and its reference is assigned to `EmployeeSalary`.
11. The synchronous execution finishes.
12. The user enters the salary.
13. Readline invokes the registered callback.
14. Callback execution context is created.
15. `salary` receives the string input.
16. `parseFloat()` converts the string into a Number.
17. The converted value is stored in `basicSalary`.
18. `EmployeeSalary(basicSalary)` is invoked.
19. A new execution context is pushed onto the Call Stack.
20. HRA, DA, PF, gross salary and net salary are calculated.
21. The function returns the result.
22. EmployeeSalary execution context is popped.
23. `console.log()` displays the returned result.
24. `r1.close()` closes the readline interface.
25. Callback execution context is popped.


**My key takeaway:** Callback registration, function initialization, and function invocation are three separate activities. Understanding this distinction explains why your salary calculator works without a ReferenceError.

*/

const readline = require('readline');
const r1 = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

r1.question("Enter the basic salary of the employee: ", function(salary){
    const basicSalary = parseFloat(salary);
    console.log(EmployeeSalary(basicSalary));
    r1.close();
})

const EmployeeSalary = function (salary){
        let HRA = salary * 0.2;
        let DA = salary * 0.1;
        let PF = salary * 0.12;
       let grossSalary = salary + HRA + DA;
       let netSalary = grossSalary - PF;
      return 'Gross Salary: '+grossSalary+'\n'+
      'Net Salary: '+netSalary;
    }

