export const operatorsData = {
  title: "Operators",
  time: "60 minutes",
  badge: "Medium",
  content: [
    {
      type: "header",
      level: 1,
      content: "JavaScript Operators"
    },
    {
      type: "paragraph",
      content: "Operators are special symbols or keywords used to perform operations on values and variables. They are one of the most fundamental building blocks of JavaScript and are used in calculations, comparisons, assignments, decision-making, and logical operations."
    },
    {
      type: "paragraph",
      content: "Understanding operators is essential because almost every JavaScript program relies on them. A strong understanding of operators helps developers write efficient, readable, and bug-free code."
    },
    {
      type: "image",
      src: "/content/javascript/operators.png",
      alt: "JavaScript Operators",
      width: 700
    },
    {
      type: "header",
      level: 2,
      content: "What is an Operator?"
    },
    {
      type: "paragraph",
      content: "An operator performs a specific action on one or more operands. Operands are the values or variables on which an operator works."
    },
    {
      type: "code",
      language: "javascript",
      content: "let result = 10 + 5; // Output: 15"
    },
    {
      type: "paragraph",
      content: "In the above example, '+' is the operator, while 10 and 5 are operands."
    },
    {
      type: "header",
      level: 2,
      content: "Categories of JavaScript Operators"
    },
    {
      type: "table",
      headers: ["Category", "Purpose"],
      rows: [
        ["Arithmetic Operators", "Perform mathematical calculations"],
        ["Assignment Operators", "Assign values to variables"],
        ["Comparison Operators", "Compare values"],
        ["Logical Operators", "Combine or invert conditions"],
        ["Increment & Decrement Operators", "Increase or decrease values"],
        ["String Operators", "Work with string values"],
        ["Type Operators", "Check or manipulate types"],
        ["Bitwise Operators", "Perform binary operations"],
        ["Conditional Operator", "Short-hand if-else expression"],
        ["Nullish & Optional Chaining", "Handle null and undefined safely"]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "1. Arithmetic Operators"
    },
    {
      type: "paragraph",
      content: "Arithmetic operators are used to perform mathematical calculations."
    },
    {
      type: "table",
      headers: ["Operator", "Description", "Example"],
      rows: [
        ["+", "Addition", "10 + 5 = 15"],
        ["-", "Subtraction", "10 - 5 = 5"],
        ["*", "Multiplication", "10 * 5 = 50"],
        ["/", "Division", "10 / 5 = 2"],
        ["%", "Modulus (Remainder)", "10 % 3 = 1"],
        ["**", "Exponentiation", "2 ** 3 = 8"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "let a = 10;\nlet b = 3;\n\nconsole.log(a + b); // Output: 13\nconsole.log(a - b); // Output: 7\nconsole.log(a * b); // Output: 30\nconsole.log(a / b); // Output: 3.3333333333333335\nconsole.log(a % b); // Output: 1\nconsole.log(a ** b); // Output: 1000"
    },
    {
      type: "header",
      level: 3,
      content: "Important Exception: String Concatenation"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('10' + 5); // Output: '105'\nconsole.log(10 + '5'); // Output: '105'"
    },
    {
      type: "paragraph",
      content: "When one operand is a string, the '+' operator performs string concatenation instead of numerical addition."
    },
    {
      type: "header",
      level: 2,
      content: "2. Assignment Operators"
    },
    {
      type: "paragraph",
      content: "Assignment operators assign values to variables."
    },
    {
      type: "table",
      headers: ["Operator", "Equivalent To"],
      rows: [
        ["=", "x = 10"],
        ["+=", "x = x + value"],
        ["-=", "x = x - value"],
        ["*=", "x = x * value"],
        ["/=", "x = x / value"],
        ["%=", "x = x % value"],
        ["**=", "x = x ** value"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "let x = 10;\n\nx += 5; // Output: 15\nx -= 2; // Output: 13\nx *= 3; // Output: 45\nx /= 2; // Output: 22.5"
    },
    {
      type: "header",
      level: 2,
      content: "3. Comparison Operators"
    },
    {
      type: "paragraph",
      content: "Comparison operators compare two values and return a Boolean result."
    },
    {
      type: "table",
      headers: ["Operator", "Description"],
      rows: [
        ["==", "Loose equality"],
        ["===", "Strict equality"],
        ["!=", "Loose inequality"],
        ["!==", "Strict inequality"],
        [">", "Greater than"],
        ["<", "Less than"],
        [">=", "Greater than or equal"],
        ["<=", "Less than or equal"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(10 > 5); // Output: true\nconsole.log(10 === 10); // Output: true\nconsole.log(10 !== 20); // Output: true"
    },
    {
      type: "header",
      level: 3,
      content: "Important Exception: == vs ==="
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(5 == '5');  // Output: true\nconsole.log(5 === '5'); // Output: false"
    },
    {
      type: "paragraph",
      content: "The '==' operator performs type coercion before comparison, whereas '===' compares both value and data type. In professional codebases, '===' is generally preferred."
    },
    {
      type: "header",
      level: 3,
      content: "Common Interview Traps"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(null == undefined);  // Output: true\nconsole.log(null === undefined); // Output: false\n\nconsole.log(false == 0); // Output: true\nconsole.log(false === 0); // Output: false\n\nconsole.log('' == 0); // Output: true"
    },
    {
      type: "header",
      level: 2,
      content: "4. Logical Operators"
    },
    {
      type: "paragraph",
      content: "Logical operators are used to combine multiple conditions."
    },
    {
      type: "table",
      headers: ["Operator", "Description"],
      rows: [
        ["&&", "Logical AND"],
        ["||", "Logical OR"],
        ["!", "Logical NOT"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "let age = 20;\n\nconsole.log(age > 18 && age < 60); // Output: true\nconsole.log(age < 18 || age > 60); // Output: false\nconsole.log(!(age > 18)); // Output: false"
    },
    {
      type: "header",
      level: 3,
      content: "Short-Circuit Evaluation"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(true || 'Hello'); // Output: true\nconsole.log(false && 'Hello'); // Output: false\nconsole.log('John' && 'David'); // Output: David"
    },
    {
      type: "paragraph",
      content: "Logical operators return actual values, not necessarily true or false. This behavior is frequently used in React, Node.js, and modern JavaScript applications."
    },
    {
      type: "header",
      level: 2,
      content: "Truthy and Falsy Values"
    },
    {
      type: "paragraph",
      content: "JavaScript automatically converts values into Boolean form when evaluating conditions."
    },
    {
      type: "table",
      headers: ["Falsy Values"],
      rows: [
        ["false"],
        ["0"],
        ["-0"],
        ["0n"],
        ["'' (empty string)"],
        ["null"],
        ["undefined"],
        ["NaN"]
      ]
    },
    {
      type: "paragraph",
      content: "Every other value is considered truthy."
    },
    {
      type: "header",
      level: 2,
      content: "5. Increment and Decrement Operators"
    },
    {
      type: "table",
      headers: ["Operator", "Description"],
      rows: [
        ["++", "Increment by 1"],
        ["--", "Decrement by 1"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "let count = 5;\ncount++; // Output: 6\ncount--; // Output: 5"
    },
    {
      type: "header",
      level: 3,
      content: "Pre vs Post Increment"
    },
    {
      type: "code",
      language: "javascript",
      content: "let a = 5;\nconsole.log(a++); // 5\nconsole.log(a);   // 6\n\nlet b = 5;\nconsole.log(++b); // 6\nconsole.log(b);   // 6"
    },
    {
      type: "paragraph",
      content: "Post-increment returns the current value before incrementing, whereas pre-increment increments first and then returns the new value."
    },
    {
      type: "header",
      level: 2,
      content: "6. String Operators"
    },
    {
      type: "paragraph",
      content: "Strings can be combined using the '+' operator."
    },
    {
      type: "code",
      language: "javascript",
      content: "let firstName = 'John';\nlet lastName = 'Doe';\n\nconsole.log(firstName + ' ' + lastName); // Output: John Doe"
    },
    {
      type: "paragraph",
      content: "Modern JavaScript usually prefers template literals over string concatenation."
    },
    {
      type: "code",
      language: "javascript",
      content: "let name = 'John';\n\nconsole.log(`Hello ${name}`); // Output: Hello John"
    },
    {
      type: "header",
      level: 2,
      content: "7. Type Operators"
    },
    {
      type: "table",
      headers: ["Operator", "Purpose"],
      rows: [
        ["typeof", "Returns the type of a value"],
        ["instanceof", "Checks prototype chain relationship"]
      ]
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(typeof 'Hello'); // Output: string\nconsole.log(typeof 100); // Output: number\nconsole.log(typeof true); // Output: boolean"
    },
    {
      type: "code",
      language: "javascript",
      content: "const arr = [];\n\nconsole.log(arr instanceof Array); // Output: true"
    },
    {
      type: "header",
      level: 3,
      content: "Important Exception: typeof null"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(typeof null); // object"
    },
    {
      type: "paragraph",
      content: "This is a historical bug in JavaScript that cannot be fixed for backward compatibility reasons."
    },
    {
      type: "header",
      level: 2,
      content: "8. Conditional (Ternary) Operator"
    },
    {
      type: "paragraph",
      content: "The ternary operator is a shorthand version of if-else."
    },
    {
      type: "code",
      language: "javascript",
      content: "let age = 20;\n\nlet result = age >= 18 ? 'Adult' : 'Minor'; // Output: Adult"
    },
    {
      type: "paragraph",
      content: "Syntax: condition ? valueIfTrue : valueIfFalse"
    },
    {
      type: "header",
      level: 2,
      content: "9. Nullish Coalescing Operator (??)"
    },
    {
      type: "paragraph",
      content: "The nullish coalescing operator returns the right-hand value only when the left-hand value is null or undefined."
    },
    {
      type: "code",
      language: "javascript",
      content: "let username = null;\n\nconsole.log(username ?? 'Guest'); // Output: Guest"
    },
    {
      type: "header",
      level: 3,
      content: "Difference Between || and ??"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(0 || 'Default'); // Default\nconsole.log(0 ?? 'Default'); // 0"
    },
    {
      type: "paragraph",
      content: "This is one of the most commonly asked modern JavaScript interview questions."
    },
    {
      type: "header",
      level: 2,
      content: "10. Optional Chaining Operator (?. )"
    },
    {
      type: "paragraph",
      content: "Optional chaining safely accesses nested object properties without throwing errors."
    },
    {
      type: "code",
      language: "javascript",
      content: "const user = {};\n\nconsole.log(user.address?.city); // Output: undefined"
    },
    {
      type: "paragraph",
      content: "Without optional chaining, accessing a missing nested property could throw an error."
    },
    {
      type: "header",
      level: 2,
      content: "11. Bitwise Operators"
    },
    {
      type: "paragraph",
      content: "Bitwise operators perform operations at the binary level. They are less common in day-to-day web development but may appear in interviews."
    },
    {
      type: "table",
      headers: ["Operator", "Description"],
      rows: [
        ["&", "Bitwise AND"],
        ["|", "Bitwise OR"],
        ["^", "Bitwise XOR"],
        ["~", "Bitwise NOT"],
        ["<<", "Left Shift"],
        [">>", "Right Shift"]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Operator Precedence"
    },
    {
      type: "paragraph",
      content: "Operator precedence determines the order in which operations are evaluated."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(10 + 5 * 2); // 20"
    },
    {
      type: "paragraph",
      content: "Multiplication has higher precedence than addition, so 5 * 2 is evaluated first."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log((10 + 5) * 2); // 30"
    },
    {
      type: "paragraph",
      content: "Parentheses should be used when you want to make the execution order explicit."
    },
    {
      type: "header",
      level: 2,
      content: "Common Interview Questions"
    },
    {
      type: "list",
      style: "ordered",
      items: [
        "What is the difference between == and ===?",
        "What is type coercion?",
        "What are truthy and falsy values?",
        "What is short-circuit evaluation?",
        "What is the difference between || and ?? ?",
        "Why does typeof null return 'object'?",
        "What is the difference between pre-increment and post-increment?",
        "What is optional chaining and why is it useful?",
        "How does operator precedence work?",
        "What are assignment operators?"
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Key Takeaways"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Operators are used to perform actions on values and variables.",
        "Always prefer === over == to avoid unexpected type coercion.",
        "Understand truthy and falsy values thoroughly.",
        "Learn short-circuit evaluation because it is heavily used in modern JavaScript.",
        "Understand ?? and ?. since they are common in production code.",
        "Know operator precedence to avoid logical bugs.",
        "Be aware of JavaScript quirks such as typeof null and loose equality conversions."
      ]
    }
  ]
};
