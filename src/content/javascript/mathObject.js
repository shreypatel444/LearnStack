export const mathObjectData = {
  title: "Math Object",
  time: "30 minutes",
  badge: "Medium",
  content: [
    {
      type: "header",
      level: 1,
      content: "JavaScript Math Object"
    },
    {
      type: "paragraph",
      content: "The Math object provides mathematical constants and functions. It allows developers to perform calculations, rounding, exponentiation, random number generation, trigonometric operations, and much more."
    },
    {
      type: "image",
      src: "/content/javascript/math-object.png",
      alt: "JavaScript Math Object",
      width: 700
    },
    {
      type: "header",
      level: 2,
      content: "What is the Math Object?"
    },
    {
      type: "paragraph",
      content: "Math is a built-in JavaScript object that contains useful mathematical properties and methods."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(typeof Math); // Output: object"
    },
    {
      type: "header",
      level: 2,
      content: "Important Math Properties"
    },
    {
      type: "table",
      headers: ["Property", "Description"],
      rows: [
        ["Math.PI", "Value of π"],
        ["Math.E", "Euler's number"],
        ["Math.SQRT2", "Square root of 2"],
        ["Math.LN2", "Natural logarithm of 2"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.PI); // Output: 3.141592653589793\nconsole.log(Math.E); // Output: 2.718281828459045"
    },
    {
      type: "header",
      level: 2,
      content: "Math.round()"
    },
    {
      type: "paragraph",
      content: "Rounds a number to the nearest integer."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.round(4.4)); // Output: 4\nconsole.log(Math.round(4.5)); // Output: 5"
    },
    {
      type: "header",
      level: 2,
      content: "Math.floor()"
    },
    {
      type: "paragraph",
      content: "Rounds down to the nearest integer."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.floor(4.9)); // Output: 4"
    },
    {
      type: "header",
      level: 2,
      content: "Math.ceil()"
    },
    {
      type: "paragraph",
      content: "Rounds up to the nearest integer."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.ceil(4.1)); // Output: 5"
    },
    {
      type: "header",
      level: 2,
      content: "Math.trunc()"
    },
    {
      type: "paragraph",
      content: "Removes the decimal portion."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.trunc(4.9)); // Output: 4"
    },
    {
      type: "header",
      level: 2,
      content: "Math.abs()"
    },
    {
      type: "paragraph",
      content: "Returns the absolute value."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.abs(-50)); // Output: 50"
    },
    {
      type: "header",
      level: 2,
      content: "Math.pow()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.pow(2, 3)); // Output: 8"
    },
    {
      type: "paragraph",
      content: "Modern JavaScript prefers the exponentiation operator (**)."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(2 ** 3); // Output: 8"
    },
    {
      type: "header",
      level: 2,
      content: "Math.sqrt()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.sqrt(25)); // Output: 5"
    },
    {
      type: "header",
      level: 2,
      content: "Math.cbrt()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.cbrt(27)); // Output: 3"
    },
    {
      type: "header",
      level: 2,
      content: "Math.max() and Math.min()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.max(10, 20, 5)); // Output: 20\nconsole.log(Math.min(10, 20, 5)); // Output: 5"
    },
    {
      type: "header",
      level: 2,
      content: "Math.random()"
    },
    {
      type: "paragraph",
      content: "Generates a random number between 0 and 1."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.random()); // Output: Random value between 0 and 1"
    },
    {
      type: "header",
      level: 3,
      content: "Generate Random Number Between 1 and 10"
    },
    {
      type: "code",
      language: "javascript",
      content: "const randomNum = Math.floor(Math.random() * 10) + 1;\nconsole.log(randomNum); // Output: Random value between 1 and 10"
    },
    {
      type: "header",
      level: 2,
      content: "Math.sign()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(Math.sign(10)); // Output: 1\nconsole.log(Math.sign(-10)); // Output: -1\nconsole.log(Math.sign(0)); // Output: 0"
    },
    {
      type: "header",
      level: 2,
      content: "Most Important Interview Questions"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Difference between floor, ceil, round and trunc",
        "How to generate random numbers",
        "Difference between Math.pow() and **",
        "How to find maximum and minimum values",
        "How Math.random() works"
      ]
    }
  ]
};
