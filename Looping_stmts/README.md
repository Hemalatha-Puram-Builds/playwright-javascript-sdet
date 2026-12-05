> Quick revision notes for JavaScript fundamentals, QA Automation and
> SDET interviews.

## 1. Why use loops?

-   Repeat a block of code while a condition is satisfied.
-   Useful for test data, arrays, web elements and repeated test
    scenarios.

## 2. Loop types

  ------------------------------------------------------------------------
  Loop                  Key point                       Minimum executions
  --------------------- --------------------- ----------------------------
  `for`                 Initialization,                                  0
                        condition and update  
                        in one header         

  `while`               Checks condition                                 0
                        before the body       

  `do...while`          Checks condition                                 1
                        after the body        

  `for...of`            Iterates over values           Depends on iterable
                        of iterables          

  `for...in`            Iterates over                    Depends on object
                        enumerable property   
                        keys                  
  ------------------------------------------------------------------------

### `for`

``` js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

Order: initialization once → condition → body → update → condition
again.

### `while`

``` js
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
```

Condition is checked before each iteration. Make sure the controlling
variable changes when needed.

### `do...while`

``` js
let i = 1;
do {
  console.log(i);
  i++;
} while (i <= 5);
```

Body runs at least once. Remember the semicolon after
`while(condition);`.

### `for` vs `while`

-   Both can perform the same tasks; the difference is mainly structure
    and readability.
-   Use `for` when initialization, condition and update fit neatly in
    the header.
-   Use `while` when repetition is driven by a changing condition or
    state.

## 3. Direction and updates

-   Forward loop: smaller → larger, commonly `i++`.
-   Reverse loop: larger → smaller, commonly `i--`.
-   Increment `++`: increases by 1.
-   Decrement `--`: decreases by 1.
-   Forward/reverse describe direction, not separate loop types.

``` js
for (let i = 5; i >= 1; i--) {
  console.log(i); // 5, 4, 3, 2, 1
}
```

## 4. `for...of` vs `for...in`

### `for...of` --- values

``` js
const fruits = ["Apple", "Mango"];
for (const fruit of fruits) {
  console.log(fruit);
}
```

-   Use with arrays, strings, Maps, Sets and other iterables.
-   A normal plain object is not directly iterable with `for...of`.
-   Prefer `const` for the loop variable unless reassignment is needed.

### `for...in` --- keys

``` js
const employee = { name: "Lilly", role: "QA Engineer" };

for (const key in employee) {
  console.log(key, employee[key]);
}
```

-   Mainly used to inspect enumerable object property keys.
-   `key` is a separate loop variable; it is not a property inside
    `employee`.
-   `key` receives values such as `"name"` and `"role"`.
-   `employee[key]` retrieves the value for the current key.
-   `for...in` can include inherited enumerable properties. Use
    `Object.keys()` or `Object.hasOwn()` when you need to restrict
    processing to own properties.
-   Avoid `for...in` for normal array iteration; prefer `for...of` or a
    standard `for`.

## 5. Dot notation vs bracket notation

Both access object properties.

``` js
employee.name       // fixed property name
employee["name"]    // fixed property name
```

Use dot notation when the property name is known and is a valid
identifier.

Use bracket notation when: - The property name is stored in a variable:
`employee[key]` - The property name contains spaces or hyphens:
`user["first name"]` - You need a dynamic property lookup.

Important difference:

``` js
const key = "name";

employee.name   // looks for property "name"
employee[key]   // reads key ("name"), then looks for property "name"
employee.key    // looks for literal property "key"
```

If `employee` has no `key` property, `employee.key` returns `undefined`.

## 6. Loop control: `break` and `continue`

-   `break`: exits the nearest enclosing loop immediately.
-   `continue`: skips the rest of the current iteration and moves to the
    next iteration.
-   In a `for` loop, `continue` proceeds to the update expression, then
    checks the condition.
-   In a `while` loop, `continue` goes to the next condition check.
    Update the loop variable before `continue` when necessary to avoid
    an infinite loop.

``` js
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue; // skip 2
  if (i === 4) break;    // stop at 4
  console.log(i);        // 1, 3
}
```

## 7. Infinite loops

A loop that never reaches its stopping condition.

Common causes: - Missing update. - Incorrect condition. - Updating in
the wrong direction. - Skipping the update with `continue` in a `while`
loop.

``` js
let i = 1;
while (i <= 5) {
  console.log(i);
  // Missing i++: condition stays true
}
```

Always check initialization, condition, update and exit logic.

## 8. Off-by-one errors

A boundary mistake that causes one extra or one fewer iteration.

``` js
const numbers = [10, 20, 30, 40, 50];

// Correct: valid indexes are 0 to length - 1
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
```

-   Array length is `5`; valid indexes are `0, 1, 2, 3, 4`.
-   `i <= numbers.length` runs one extra time and accesses `numbers[5]`
    (`undefined`).
-   For an array of length `n`, use indexes `0` through `n - 1`.

## 9. Nested loops and dry runs

-   A nested loop is a loop inside another loop.
-   For every outer iteration, the inner loop completes all its
    iterations.
-   If the inner loop is initialized inside the outer loop, it is
    initialized again for each outer iteration.
-   For independent loops with `m` outer iterations and `n` inner
    iterations, the inner body runs `m × n` times.

``` js
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 2; j++) {
    console.log(i, j);
  }
}
```

Output order: `(1,1)`, `(1,2)`, `(2,1)`, `(2,2)`, `(3,1)`, `(3,2)` --- 6
executions.

### Nested `while`

``` js
let i = 1;
while (i <= 2) {
  let j = 1; // reset for each outer iteration
  while (j <= 3) {
    console.log(i, j);
    j++;
  }
  i++;
}
```

-   Track both variables in a dry-run table.
-   The inner loop must terminate before the outer loop can update.
-   Missing `j++` can trap execution in the inner loop forever.

Mixed nested loops (for inside while, while inside for) follow the same
execution principle.

## 10. Quick interview reminders

-   `do...while` executes at least once.
-   `break` exits; `continue` skips one iteration.
-   `for...of` gives values; `for...in` gives enumerable keys.
-   Plain objects are not directly iterable with `for...of`.
-   Use `i < array.length` for standard array index loops.
-   Dot notation uses a fixed property name; bracket notation can use a
    dynamic key.
-   In nested loops, the inner loop completes for each outer iteration.
-   Always dry-run initialization, condition, body and update in order.

## 11. QA Automation / Playwright connection

-   Use loops to process multiple test-data records.
-   Use `for...of` to iterate over arrays of usernames, URLs or test
    inputs.
-   Use `for...in` to inspect object keys when appropriate.
-   Use loops to inspect collections of elements when a manual iteration
    is needed.
-   Prefer Playwright locator APIs and built-in assertions when they
    express the task more clearly than a manual loop.
