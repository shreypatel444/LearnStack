export const overviewData = {
  title: "Overview",
  time: "30 minutes",
  badge: "Easy",
  content: [
    {
      type: "header",
      level: 1,
      content: "JavaScript Overview"
    },
    {
      type: "paragraph",
      content: "JavaScript is one of the most popular and widely used programming languages in the world. It was originally created to make web pages interactive, but today it is used for building websites, web applications, mobile applications, desktop software, games, APIs, and even server-side applications."
    },
    {
      type: "paragraph",
      content: "JavaScript is a high-level, interpreted, dynamically typed, and multi-paradigm programming language. It supports procedural programming, object-oriented programming (OOP), and functional programming, making it extremely flexible for developers."
    },
    {
      type: "image",
      src: "/content/javascript/overview.png",
      alt: "JavaScript Overview",
      width: 700
    },
    {
      type: "header",
      level: 2,
      content: "Why Learn JavaScript?"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Most popular language for web development.",
        "Runs directly inside web browsers.",
        "Required for Frontend Development.",
        "Can also be used for Backend Development using Node.js.",
        "Huge ecosystem and community support.",
        "Easy to start but powerful enough for large applications.",
        "Used by companies ranging from startups to large enterprises.",
        "Essential skill for Full Stack Developers."
      ]
    },
    {
      type: "header",
      level: 2,
      content: "History of JavaScript"
    },
    {
      type: "paragraph",
      content: "JavaScript was created by Brendan Eich in 1995 while working at Netscape. The first version was developed in just 10 days. Over time, JavaScript evolved into one of the most important programming languages in software development."
    },
    {
      type: "table",
      headers: ["Year", "Event"],
      rows: [
        ["1995", "JavaScript was created by Brendan Eich."],
        ["1997", "JavaScript became an ECMAScript standard."],
        ["2009", "Node.js was introduced."],
        ["2015", "ES6 (ECMAScript 2015) released with major improvements."],
        ["Present", "JavaScript powers modern web and backend applications."]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "What is ECMAScript?"
    },
    {
      type: "paragraph",
      content: "ECMAScript (ES) is the official standard specification of JavaScript. JavaScript implementations in browsers follow ECMAScript standards to ensure consistency across different platforms."
    },
    {
      type: "header",
      level: 3,
      content: "Popular ECMAScript Versions"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "**ES5 (2009)** - Strict mode, JSON support.",
        "**ES6 (2015)** - let, const, classes, modules, arrow functions.",
        "**ES7+** - Async/await, optional chaining, nullish coalescing and more."
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Where JavaScript is Used"
    },
    {
      type: "table",
      headers: ["Domain", "Examples"],
      rows: [
        ["Frontend Development", "React, Angular, Vue"],
        ["Backend Development", "Node.js, Express.js"],
        ["Mobile Development", "React Native"],
        ["Desktop Applications", "Electron"],
        ["Game Development", "Phaser.js, Babylon.js"],
        ["Serverless Computing", "AWS Lambda, Cloud Functions"]
      ]
    },
    {
      type: "header",
      level: 2,
      content: "How JavaScript Works"
    },
    {
      type: "paragraph",
      content: "JavaScript code is executed by a JavaScript Engine. Different browsers use different engines:"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Google Chrome → V8 Engine",
        "Microsoft Edge → V8 Engine",
        "Mozilla Firefox → SpiderMonkey",
        "Safari → JavaScriptCore"
      ]
    },
    {
      type: "paragraph",
      content: "The engine reads JavaScript code, converts it into machine-understandable instructions, and executes it efficiently."
    },
    {
      type: "header",
      level: 2,
      content: "Features of JavaScript"
    },
    {
      type: "list",
      style: "ordered",
      items: [
        "Lightweight and fast.",
        "Interpreted language.",
        "Cross-platform support.",
        "Dynamic typing.",
        "Object-oriented capabilities.",
        "Functional programming support.",
        "Asynchronous programming.",
        "Event-driven architecture.",
        "Large ecosystem and libraries."
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Simple JavaScript Example"
    },
    {
      type: "code",
      language: "javascript",
      content: "// Display output in browser console\n\nconsole.log(\"Hello World!\");"
    },
    {
      type: "header",
      level: 2,
      content: "JavaScript in a Web Page"
    },
    {
      type: "code",
      language: "html",
      content: "<!DOCTYPE html>\n<html>\n<head>\n    <title>JavaScript Example</title>\n</head>\n<body>\n\n    <h1>Welcome to JavaScript</h1>\n\n    <script>\n        alert(\"Hello JavaScript!\");\n    </script>\n\n</body>\n</html>"
    },
    {
      type: "header",
      level: 2,
      content: "Advantages of JavaScript"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Easy to learn for beginners.",
        "Works in all modern browsers.",
        "Supports both frontend and backend development.",
        "Massive ecosystem of frameworks and libraries.",
        "Large job market demand.",
        "Fast execution through modern JavaScript engines."
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Limitations of JavaScript"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Different browsers may behave differently in rare cases.",
        "Client-side code is visible to users.",
        "Single-threaded execution model.",
        "Can become difficult to manage without proper architecture in large projects."
      ]
    },
    {
      type: "header",
      level: 2,
      content: "Career Opportunities"
    },
    {
      type: "paragraph",
      content: "Learning JavaScript opens multiple career paths:"
    },
    {
      type: "list",
      style: "unordered",
      items: [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "Mobile App Developer",
        "Software Engineer",
        "Cloud Developer",
        "Technical Architect"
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
        "JavaScript is the language of the web.",
        "It can be used for both frontend and backend development.",
        "ECMAScript defines the JavaScript standard.",
        "Modern frameworks and tools are built around JavaScript.",
        "JavaScript is an essential skill for modern software developers."
      ]
    }
  ]
};
