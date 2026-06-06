export const dataTypesData = {
  title: "Data Types",
  time: "45 minutes",
  badge: "Easy",
  content: [
    {
      type: "header",
      level: 1,
      content: "JavaScript Data Types"
    },
    {
      type: "paragraph",
      content: "Data types are one of the fundamental concepts in JavaScript. Every value stored in a variable has a specific type that determines what operations can be performed on it and how it is stored in memory."
    },
    {
      type: "paragraph",
      content: "JavaScript is a dynamically typed language, which means you do not need to explicitly specify the data type of a variable. The JavaScript engine automatically determines the type based on the assigned value."
    },
    {
      type: "image",
      src: "/content/javascript/data_types.png",
      alt: "JavaScript Data Types",
      width: 700
    },
    {
      type: "header",
      level: 2,
      content: "What is a Data Type?"
    },
    {
      type: "paragraph",
      content: "A data type defines the kind of value a variable can hold. Different data types occupy memory differently and support different operations. Understanding data types is essential for writing efficient and bug-free JavaScript code."
    },
    {
      type: "code",
      language: "javascript",
      content: "let name = 'John';\nlet age = 25;\nlet isStudent = true;"
    },
    {
      type: "paragraph",
      content: "In the above example, 'John' is a String, 25 is a Number, and true is a Boolean."
    },
    {
      type: "header",
      level: 2,
      content: "Categories of JavaScript Data Types"
    },
    {
      type: "paragraph",
      content: "JavaScript data types are broadly divided into two categories:"
    },
    {
      type: "table",
      headers: ["Category", "Types Included"],
      rows: [
        ["Primitive Data Types", "String, Number, BigInt, Boolean, Undefined, Null, Symbol"],
        ["Reference (Non-Primitive) Data Types", "Object, Array, Function, Date, Map, Set and others"]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Primitive Data Types"
    },
    {
      type: "paragraph",
      content: "Primitive data types are immutable values stored directly in memory. They represent a single value and are copied by value."
    },
    {
      type: "header",
      level: 3,
      content: "1. Number"
    },
    {
      type: "paragraph",
      content: "The Number data type represents both integer and floating-point values. JavaScript does not have separate types for int, float, double, etc."
    },
    {
      type: "code",
      language: "javascript",
      content: "let age = 25;\nlet price = 99.99;\nlet temperature = -10;"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Represents both integers and decimals.",
        "Stored as 64-bit floating point numbers.",
        "Supports special values like Infinity and NaN.",
        "Most commonly used numeric data type."
      ]
    },
    {
      type: "header",
      level: 3,
      content: "2. String"
    },
    {
      type: "paragraph",
      content: "A String represents textual data and can be enclosed in single quotes, double quotes, or backticks."
    },
    {
      type: "code",
      language: "javascript",
      content: "let firstName = 'John';\nlet lastName = \"Doe\";\nlet message = `Welcome to JavaScript`;"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Used for storing text.",
        "Supports string interpolation with template literals.",
        "Provides many built-in methods.",
        "Immutable in nature."
      ]
    },
    {
      type: "header",
      level: 3,
      content: "3. Boolean"
    },
    {
      type: "paragraph",
      content: "A Boolean represents logical values and can only have two possible values: true or false."
    },
    {
      type: "code",
      language: "javascript",
      content: "let isLoggedIn = true;\nlet isAdmin = false;"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Used in conditions and decision making.",
        "Essential for loops and control statements.",
        "Can be produced by comparison operators."
      ]
    },
    {
      type: "header",
      level: 3,
      content: "4. Undefined"
    },
    {
      type: "paragraph",
      content: "Undefined means a variable has been declared but has not yet been assigned a value."
    },
    {
      type: "code",
      language: "javascript",
      content: "let city;\nconsole.log(city); // undefined"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Default value of uninitialized variables.",
        "Represents absence of assignment.",
        "Automatically assigned by JavaScript."
      ]
    },
    {
      type: "header",
      level: 3,
      content: "5. Null"
    },
    {
      type: "paragraph",
      content: "Null represents the intentional absence of a value. It is assigned manually by developers."
    },
    {
      type: "code",
      language: "javascript",
      content: "let selectedUser = null;"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Represents an empty or unknown value.",
        "Assigned explicitly by developers.",
        "Different from undefined."
      ]
    },
    {
      type: "header",
      level: 3,
      content: "6. BigInt"
    },
    {
      type: "paragraph",
      content: "BigInt is used to represent very large integers that exceed the safe limit of the Number data type."
    },
    {
      type: "code",
      language: "javascript",
      content: "const population = 123456789123456789123456789n;"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Can store extremely large integers.",
        "Introduced in ES2020.",
        "Ends with the 'n' suffix."
      ]
    },
    {
      type: "header",
      level: 3,
      content: "7. Symbol"
    },
    {
      type: "paragraph",
      content: "A Symbol is a unique and immutable value often used as object property keys."
    },
    {
      type: "code",
      language: "javascript",
      content: "const id = Symbol('id');"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Always unique.",
        "Useful for creating private-like object properties.",
        "Prevents property name conflicts."
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Reference (Non-Primitive) Data Types"
    },
    {
      type: "paragraph",
      content: "Reference data types store references to memory locations rather than actual values. These types can contain multiple values and complex structures."
    },
    {
      type: "header",
      level: 3,
      content: "1. Object"
    },
    {
      type: "paragraph",
      content: "Objects store data in key-value pairs and are the foundation of JavaScript."
    },
    {
      type: "code",
      language: "javascript",
      content: "const user = {\n  name: 'John',\n  age: 25,\n  city: 'New York'\n};"
    },
    {
      type: "header",
      level: 3,
      content: "2. Array"
    },
    {
      type: "paragraph",
      content: "Arrays are ordered collections of multiple values."
    },
    {
      type: "code",
      language: "javascript",
      content: "const fruits = ['Apple', 'Banana', 'Mango'];"
    },
    {
      type: "header",
      level: 3,
      content: "3. Function"
    },
    {
      type: "paragraph",
      content: "Functions are reusable blocks of code and are treated as first-class objects in JavaScript."
    },
    {
      type: "code",
      language: "javascript",
      content: "function greet(name) {\n  return `Hello ${name}`;\n}"
    },
    {
      type: "header",
      level: 2,
      content: "Using typeof Operator"
    },
    {
      type: "paragraph",
      content: "The typeof operator is used to determine the data type of a value."
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log(typeof 10); // number\nconsole.log(typeof 'Hello'); // string\nconsole.log(typeof true); // boolean\nconsole.log(typeof undefined); // undefined"
    },
    {
      type: "table",
      headers: ["Value", "typeof Result"],
      rows: [
        ["100", "number"],
        ["'Hello'", "string"],
        ["true", "boolean"],
        ["undefined", "undefined"],
        ["Symbol()", "symbol"],
        ["10n", "bigint"],
        ["{}", "object"],
        ["[]", "object"],
        ["function(){}", "function"],
        ["null", "object (historical bug)"]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Primitive vs Reference Data Types"
    },
    {
      type: "table",
      headers: ["Feature", "Primitive", "Reference"],
      rows: [
        ["Stores", "Actual Value", "Memory Address"],
        ["Mutability", "Immutable", "Mutable"],
        ["Copy Behavior", "Copied by Value", "Copied by Reference"],
        ["Memory Usage", "Less", "More"],
        ["Examples", "String, Number, Boolean", "Object, Array, Function"]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Memory Example"
    },
    {
      type: "code",
      language: "javascript",
      content: "let a = 10;\nlet b = a;\nb = 20;\n\nconsole.log(a); // 10\nconsole.log(b); // 20"
    },
    {
      type: "paragraph",
      content: "Primitive values are copied independently. Changing one variable does not affect the other."
    },
    {
      type: "code",
      language: "javascript",
      content: "const user1 = { name: 'John' };\nconst user2 = user1;\n\nuser2.name = 'David';\n\nconsole.log(user1.name); // David"
    },
    {
      type: "paragraph",
      content: "Reference values share the same memory location. Modifying one reference affects the original object."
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
        "What are primitive and non-primitive data types?",
        "What is the difference between null and undefined?",
        "Why is typeof null equal to 'object'?",
        "What is BigInt and when should it be used?",
        "How are primitive values stored in memory?",
        "How are objects copied in JavaScript?",
        "What does typeof return for arrays?",
        "What is the difference between value and reference copying?"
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
        "JavaScript has 7 primitive data types and multiple reference data types.",
        "Primitive values are stored and copied by value.",
        "Objects, arrays, and functions are reference types.",
        "typeof helps identify the type of a value.",
        "Understanding memory behavior is crucial for mastering JavaScript."
      ]
    }
  ]
};
