# Introduction to JavaScript

**Instructor:**
Miracle Okafor (Chuks) — Lead Engineer, Carojon
Andela, Ex-Clearlabs & Ex-Releaf.africa Software Engineer

---

## Today We Cover

- **Variables** (`let`, `const`)
- **Data Types** (Number, String, Boolean, Array, Object)
- **String Literals** (combining text and values with `` `${value}` ``)
- **Conditionals** (`if`, `else`, `else if`)
- **Loops** (`for`, `while`, `for...of`)
- **Functions**

---

## 1. Variables (`let`, `const`)

A variable is a named box that holds a value. `let` = a box you can change later. `const` = a box that's sealed once you fill it.

**Example 1 — `let` (can change):**

```js
let score = 0;
score = score + 1;
```

**Example 2 — `const` (cannot change):**

```js
const playerName = "David";
```

**Example 3 — changing a `let` many times:**

```js
let lives = 3;
lives = lives - 1; // lost a life
lives = lives - 1; // lost another
```

---

## 2. Data Types

The different "shapes" of value a box can hold.

**Example 1 — Number & String:**

```js
let age = 10; // Number
let name = "David"; // String
```

**Example 2 — Boolean (true/false):**

```js
let isPlaying = true;
let hasWon = false;
```

**Example 3 — Array (an ordered list):**

```js
let favoriteGames = ["Chess", "Football", "Minecraft"];
let favoriteGames2 = ["Roblox", "Fortnite"];
```

**Example 4 — Object (labeled data, like a character sheet):**

```js
let student = {
  name: "David",
  age: 10,
  favoriteGame: "Chess",
};

let superhero = {
  name: "Spiderman",
  power: "Web-slinging",
  city: "New York",
};
```

---

## 3. String Literals — Mixing Text and Values (`` `text ${value}` ``)

**First, the old way — joining text and values with `+`:**

```js
let name = "David";
console.log("Hello, " + name + "! Welcome to class.");
```

This works, but it gets messy fast — lots of quote marks, plus signs, and spaces to get right.

**Now the better way — using a string literal (template literal):**

Instead of joining text and values with `+`, we can drop the value straight into the sentence using backticks `` ` ` `` and `${ }`. This is called a **template literal** — it's the easy, modern way to build sentences. No more `+`, no more messy quotes — just write the sentence naturally.

**Example 1 — greeting with a name:**

```js
let name = "David";
console.log(`Hello, ${name}! Welcome to class.`);
```

**Example 2 — combining more than one value:**

```js
let age = 10;
let favoriteGame = "Chess";
console.log(`${name} is ${age} years old and loves ${favoriteGame}.`);
```

**Example 3 — using it with an object's values:**

```js
console.log(`${student.name} is ${student.age} years old.`);
```

---

## 4. Conditionals (`if`, `else`, `else if`)

Lets the program make a decision — do one thing if something is true, another thing if it's not.

**Example 1 — simple `if` / `else`:**

```js
if (age > 10) {
  console.log("Teen");
} else {
  console.log("Kid");
}
```

**Example 2 — `else if` for more than 2 choices:**

```js
if (score >= 90) {
  console.log("Excellent!");
} else if (score >= 50) {
  console.log("Good job!");
} else {
  console.log("Keep practicing!");
}
```

**Example 3 — checking a value inside an object:**

```js
if (student.favoriteGame === "Chess") {
  console.log("Nice, a chess player!");
} else {
  console.log("Cool, tell me more about that game");
}
```

**Example 4 — combining two checks:**

```js
if (isPlaying && lives > 0) {
  console.log("Game is still on!");
} else {
  console.log("Game over");
}
```

---

## 5. Loops (`for`, `while`, `for...of`)

Lets the program repeat an action instead of writing it over and over.

**Example 1 — `for` loop counting up:**

```js
for (let count = 1; count <= 5; count++) {
  console.log(count);
}
```

**Example 2 — `for` loop counting down (like a rocket launch):**

```js
for (let count = 5; count >= 1; count--) {
  console.log(count);
}
console.log("Blast off! 🚀");
```

**Example 3 — `while` loop (repeat until something changes):**

```js
let lives = 3;
while (lives > 0) {
  console.log("You have " + lives + " lives left");
  lives = lives - 1;
}
```

**Example 4 — `for...of` loop (going through a list):**

```js
for (let game of favoriteGames) {
  console.log(game);
}
```

---

## 6. Functions

A named, reusable set of steps — teach the computer a trick once, use it as many times as you want.

**Example 1 — simple function:**

```js
function greet(name) {
  console.log(`Hello, ${name}`);
}

greet("David");
greet("Sarah");
```

**Example 2 — function that gives back an answer:**

```js
function addNumbers(a, b) {
  return a + b;
}

let result = addNumbers(4, 7);
console.log(result);
```

**Example 3 — function using a conditional inside it:**

```js
function checkAge(age) {
  if (age > 10) {
    return "Teen";
  } else {
    return "Kid";
  }
}

console.log(checkAge(12));
```

**Example 4 — a shorter way to write a function (arrow function):**

```js
const double = (num) => {
  return num * 2;
};

console.log(double(5));
```

---

_Carojon Academy — instructed by Miracle Okafor (Chuks), Lead Engineer, Carojon._
