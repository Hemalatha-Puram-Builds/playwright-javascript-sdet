# JavaScript Objects – Learning Notes

**Purpose:** Personal JavaScript reference and future revision  
**Learning stage:** Core JavaScript  
**Topic status:** In Progress

---

## 1. What is an Object in JavaScript?

An object is a collection of related data stored in **key-value pairs**.

Instead of creating separate variables for every piece of information, we can group related information into one object.

### Real-world example

Consider an employee. An employee has a name, age, role and company.

```javascript
let employee = {
    name: "Lilly",
    age: 25,
    role: "QA Engineer",
    company: "Synechron",
    isWorking: true
};
```

Here:

- `employee` – Object variable.
- `name`, `age`, `role`, `company`, `isWorking` – Keys (property names).
- `"Lilly"`, `25`, `"QA Engineer"`, `"Synechron"`, `true` – Values.

Each key-value pair is called a **property**.

### Important points

- Objects group related information.
- Objects can store different data types.
- Object properties are accessed using their keys.
- Objects can contain properties and methods.

---

## 2. Understanding Keys and Values

Consider:

```javascript
let student = {
    name: "Rahul",
    age: 22,
    course: "JavaScript",
    isEnrolled: true
};
```

| Key | Value | Data type |
|---|---|---|
| name | Rahul | String |
| age | 22 | Number |
| course | JavaScript | String |
| isEnrolled | true | Boolean |

**Remember:**

Key = What information we are storing.

Value = The actual information being stored.

---

## 3. Accessing Object Properties

There are two ways to access object properties:

1. Dot Notation
2. Bracket Notation

### A. Dot Notation (.)

Syntax:

```javascript
objectName.propertyName
```

Example:

```javascript
let employee = {
    name: "Lilly",
    age: 25,
    role: "QA Engineer"
};

console.log(employee.name);
console.log(employee.age);
console.log(employee.role);
```

Output:

```text
Lilly
25
QA Engineer
```

**How does it work?**

When we write:

```javascript
employee.name
```

JavaScript looks for a property literally named `name` inside the employee object.

If the property exists, it returns its value.

If the property does not exist, it returns `undefined`.

### B. Bracket Notation ([])

Syntax:

```javascript
objectName["propertyName"]
```

Example:

```javascript
console.log(employee["name"]);
console.log(employee["age"]);
console.log(employee["role"]);
```

Output:

```text
Lilly
25
QA Engineer
```

Both dot notation and bracket notation can access the same property.

---

## 4. Dot Notation vs Bracket Notation

This was one of the important concepts we discussed in detail.

Consider:

```javascript
let employee = {
    name: "Lilly",
    age: 25
};

let property = "name";
```

Now let's understand the difference.

### Example 1: Dot Notation

```javascript
console.log(employee.property);
```

Output:

```text
undefined
```

**Why?**

Because JavaScript searches for a property literally named `property` inside the employee object.

It does not use the external variable called `property`.

The employee object contains:

- name
- age

It does not contain a property named `property`.

Therefore, the result is `undefined`.

### Example 2: Bracket Notation

```javascript
console.log(employee[property]);
```

Output:

```text
Lilly
```

**Why?**

JavaScript evaluates the expression inside the square brackets first.

Step 1:

```javascript
let property = "name";
```

The variable `property` contains the value `"name"`.

Step 2:

```javascript
employee[property]
```

JavaScript evaluates this as:

```javascript
employee["name"]
```

Step 3:

JavaScript looks for the `name` property inside the employee object.

It finds:

```javascript
name: "Lilly"
```

Output:

```text
Lilly
```

### Important distinction

| Dot Notation | Bracket Notation |
|---|---|
| employee.name | employee["name"] |
| Uses a literal property name | Evaluates an expression inside brackets |
| Does not evaluate an external variable as the property name | Can use a variable to determine the property name |
| Simple and readable | More flexible |

---

## 5. What is Dynamic Property Access?

Dynamic property access means accessing an object property using a property key determined at runtime.

Example:

```javascript
let employee = {
    name: "Lilly",
    age: 25,
    role: "QA Engineer"
};

let property = "name";

console.log(employee[property]);

property = "role";

console.log(employee[property]);

property = "age";

console.log(employee[property]);
```

Output:

```text
Lilly
QA Engineer
25
```

### What happened?

We did not modify the employee object.

We only changed the value stored in the external variable `property`.

Depending on that variable's value, JavaScript accessed a different property.

This is called dynamic property access.

### Important clarification

Dynamic property access does NOT mean updating an object property.

These are two different operations.

**Dynamic access:**

```javascript
let property = "name";

console.log(employee[property]);
```

We are only accessing an existing property.

**Updating a property:**

```javascript
employee.name = "Rahul";
```

We are changing the actual value stored inside the object.

---

## 6. Important Doubts Discussed and Clarified

### Doubt 1: Why does employee.property return undefined?

Because JavaScript searches for a property literally named `property` inside the employee object.

It does not automatically use an external variable with the same name.

### Doubt 2: Does bracket notation search all variables in the program?

No.

Bracket notation does not search the entire program for variables.

Instead:

1. JavaScript evaluates the expression inside the brackets.
2. It resolves the variable according to normal JavaScript scope rules.
3. It gets the resulting value.
4. It uses that value as the property key.
5. It accesses that property on the specified object.

### Doubt 3: Are we updating the object when using employee[property]?

No.

We are only accessing an object property.

The object remains unchanged.

### Doubt 4: Why is it called dynamic property access?

Because the property being accessed can change depending on the value of a variable at runtime.

Example:

```javascript
let key = "name";

console.log(employee[key]);

key = "age";

console.log(employee[key]);
```

The property being accessed changes, but the object itself is not modified.

### Doubt 5: What happens if the external variable does not exist?

Example:

```javascript
console.log(employee[propertyName]);
```

If `propertyName` has not been declared or is not accessible in the current scope, JavaScript throws a `ReferenceError`.

However, if the variable exists but its value refers to a property that does not exist, the result is `undefined`.

Example:

```javascript
let propertyName = "salary";

console.log(employee[propertyName]);
```

Output:

```text
undefined
```

---

## 7. Common Mistakes to Remember

### Mistake 1: Confusing dot notation with bracket notation

```javascript
let property = "name";

console.log(employee.property);
console.log(employee[property]);
```

These are not equivalent.

### Mistake 2: Assuming undefined means the variable does not exist

An object can exist, and the property being accessed can be missing.

In that case, accessing the property returns `undefined`.

### Mistake 3: Confusing accessing with updating

```javascript
employee.name;             // Accessing
employee.name = "Rahul";   // Updating
```

These perform different operations.

### Mistake 4: Forgetting that bracket notation evaluates expressions

```javascript
let key = "age";

console.log(employee[key]);
```

JavaScript evaluates `key` before accessing the object property.

---

## 8. Real-Time QA Automation Example

Objects are useful in QA Automation because we frequently work with test data and configurations.

Example: Browser configuration.

```javascript
let browser = {
    name: "Chrome",
    version: 120,
    isActive: true,
    environment: "QA"
};

console.log(browser.name);
console.log(browser["environment"]);

let property = "version";

console.log(browser[property]);
```

Output:

```text
Chrome
QA
120
```

This is similar to working with configuration objects and test data in automation frameworks.

---

## 9. Important Interview Revision Questions

**Q1. What is an object in JavaScript?**

An object is a collection of related data stored in key-value pairs.

**Q2. What are object properties?**

Properties are key-value pairs that represent the data stored inside an object.

**Q3. What are the two ways to access object properties?**

Dot notation and bracket notation.

**Q4. What is the difference between dot notation and bracket notation?**

Dot notation uses a literal property name, whereas bracket notation evaluates an expression to determine the property key.

**Q5. What is dynamic property access?**

Accessing an object property using a key determined at runtime.

**Q6. Does dynamic property access modify the object?**

No. Accessing a property does not modify the object.

**Q7. What happens when we access a property that does not exist?**

JavaScript returns `undefined`.

**Q8. What happens if a variable used inside bracket notation is undeclared?**

JavaScript throws a `ReferenceError`.

---

## 10. Learning Progress

### Completed

- [x] Understanding Objects
- [x] Object creation
- [x] Keys and Values
- [x] Understanding Properties
- [x] Dot Notation
- [x] Bracket Notation
- [x] Static Property Access
- [x] Dynamic Property Access
- [x] Difference between accessing and updating properties
- [x] Understanding undefined in object property access

### Pending

- [ ] Adding object properties
- [ ] Updating object properties
- [ ] Deleting object properties
- [ ] Object methods
- [ ] Properties vs Methods
- [ ] Nested Objects
- [ ] Accessing nested properties
- [ ] Object.keys()
- [ ] Object.values()
- [ ] Object.entries()
- [ ] Checking whether a property exists
- [ ] The `in` operator
- [ ] Object destructuring
- [ ] Object spread and rest
- [ ] Understanding `this` keyword
- [ ] Objects with functions
- [ ] Practical coding exercises

---

## Final Revision Note

The most important distinction from this lesson:

```javascript
employee.property
```

Accesses a property literally named `property`.

```javascript
employee[property]
```

Evaluates the variable `property` and uses its value as the property key.

```javascript
employee.name = "Rahul";
```

Updates the actual property value inside the object.

**Remember:** Accessing a property, dynamically accessing a property and updating a property are three different concepts.

---

**Next Lesson:** Adding, Updating and Deleting Object Properties.

**Learning Goal:** Understand how to manipulate object data before moving to object methods and the `this` keyword.
