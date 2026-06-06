export const stringsData = {
  title: "Strings",
  time: "40 minutes",
  badge: "Easy",
  content: [
    {
      type: "header",
      level: 1,
      content: "Strings"
    },
    {
      type: "paragraph",
      content: "Strings are used to store and manipulate textual data. They are one of the most frequently used data types in JavaScript applications."
    },
    {
      type: "image",
      src: "/content/javascript/strings.png",
      alt: "JavaScript Strings",
      width: 700
    },
    {
      type: "header",
      level: 2,
      content: "Creating Strings"
    },
    {
      type: "code",
      language: "javascript",
      content: "let name = 'John';\nlet city = \"Ahmedabad\";\nlet message = `Hello`;"
    },
    {
      type: "header",
      level: 2,
      content: "String Length"
    },
    {
      type: "code",
      language: "javascript",
      content: "let str = 'JavaScript';\nconsole.log(str.length); // Output: 10"
    },
    {
      type: "header",
      level: 2,
      content: "toUpperCase()"
    },
    {
      type: "paragraph",
      content: "The toUpperCase() method converts all alphabetic characters in a string to uppercase and returns a new string. It does not modify the original string."
    },
    {
      type: "code",
      language: "javascript",
      content: "const text = 'hello world';\n\nconsole.log(text.toUpperCase()); // Output: HELLO WORLD"
    },
    {
      type: "header",
      level: 2,
      content: "toLowerCase()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('HELLO'.toLowerCase()); // Output: hello"
    },
    {
      type: "header",
      level: 2,
      content: "trim()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('   hello   '.trim()); // Output: hello"
    },
    {
      type: "header",
      level: 2,
      content: "charAt()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('JavaScript'.charAt(0)); // Output: J"
    },
    {
      type: "header",
      level: 2,
      content: "at()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('JavaScript'.at(-1)); // Output: t"
    },
    {
      type: "header",
      level: 2,
      content: "includes()"
    },
    {
      type: "paragraph",
      content: "The includes() method checks whether a string contains a specified substring. It returns true if found; otherwise, false."
    },
    {
      type: "paragraph",
      content: "Syntax: string.includes(searchValue)"
    },
    {
      type: "code",
      language: "javascript",
      content: "const text = 'JavaScript';\n\nconsole.log(text.includes('Script')); // Output: true"
    },
    {
      type: "header",
      level: 2,
      content: "startsWith()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('JavaScript'.startsWith('Java')); // Output: true"
    },
    {
      type: "header",
      level: 2,
      content: "endsWith()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('JavaScript'.endsWith('Script')); // Output: true"
    },
    {
      type: "header",
      level: 2,
      content: "indexOf()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('JavaScript'.indexOf('S')); // Output: 4"
    },
    {
      type: "header",
      level: 2,
      content: "lastIndexOf()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('banana'.lastIndexOf('a')); // Output: 5"
    },
    {
      type: "header",
      level: 2,
      content: "slice()"
    },
    {
      type: "paragraph",
      content: "The slice() method extracts a portion of a string and returns it as a new string. The original string remains unchanged."
    },
    {
      type: "paragraph",
      content: "Syntax: string.slice(startIndex, endIndex)"
    },
    {
      type: "code",
      language: "javascript",
      content: "const text = 'JavaScript';\n\nconsole.log(text.slice(0, 4)); // Output: Java"
    },
    {
      type: "header",
      level: 2,
      content: "substring()"
    },
    {
      type: "paragraph",
      content: "The substring() method returns characters between two specified indexes. Unlike slice(), it does not support negative indexes."
    },
    {
      type: "paragraph",
      content: "Syntax: string.substring(startIndex, endIndex)"
    },
    {
      type: "code",
      language: "javascript",
      content: "const text = 'JavaScript';\n\nconsole.log(text.substring(4, 10)); // Output: Script"
    },
    {
      type: "header",
      level: 2,
      content: "replace()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('Hello World'.replace('World', 'JavaScript')); // Output: Hello JavaScript"
    },
    {
      type: "header",
      level: 2,
      content: "replaceAll()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('a-b-c'.replaceAll('-', '_')); // Output: a_b_c"
    },
    {
      type: "header",
      level: 2,
      content: "split()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('apple,banana,mango'.split(',')); // Output: ['apple', 'banana', 'mango']"
    },
    {
      type: "header",
      level: 2,
      content: "repeat()"
    },
    {
      type: "code",
      language: "javascript",
      content: "console.log('Hi '.repeat(3)); // Output: Hi Hi Hi"
    },
    {
      type: "header",
      level: 2,
      content: "Template Literals"
    },
    {
      type: "code",
      language: "javascript",
      content: "const name = 'John';\nconsole.log(`Hello ${name}`); // Output: Hello John"
    },
    {
      type: "header",
      level: 2,
      content: "Common Interview Questions"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Difference between slice() and substring()",
        "Difference between replace() and replaceAll()",
        "Difference between charAt() and at()",
        "How split() works",
        "String immutability in JavaScript",
        "Template literals vs string concatenation"
      ]
    }
  ]
};
