// Edit this file in a text editor. Keep the commas and quotation marks.
// Duplicate a project, a skill group or an achievement to add another one.
const portfolio = {
  name: "Kaustubh Kushagra",
  photo: "", // Example: "me.jpg" after you put the photo beside index.html.
  city: "Bhubaneswar, Odisha",
  degree: "B.Tech CSE",
  years: "2025–29",
  college: "ITER",
  fullCollege: "Institute of Technical Education and Research, Siksha ‘O’ Anusandhan University",
  intro: "I build AI-powered websites and tools for small businesses. I’m learning full-stack development and love working with teams on real problems.",
  services: [
    { title: "AI-powered websites", icon: "Globe", description: "I build responsive sites that help visitors find a service, ask questions and send you an enquiry. I can add an AI assistant that answers from your own business information." },
    { title: "Custom AI solutions", icon: "Workflow", description: "I build tools for repetitive tasks like sorting customer requests, summarising documents or drafting replies for you to review. We’ll start with one task that takes up too much of your day." },
  ],

  email: "engineerminds369@gmail.com",
  phone: "+91 7004418211",
  socials: {
    github: "https://github.com/kaustubh369-web",
    linkedin: "https://www.linkedin.com/in/kaustubh-kush",
    instagram: "https://www.instagram.com/kaustastic/",
    x: "https://x.com/Kaustubh_kuro",
  },
  // Hosted site checks this PDF when you open the résumé section.
  // Set to "" to use only the bundled resume.pdf.
  resumeURL: "https://raw.githubusercontent.com/kaustubh369-web/Kaustubh-portfolio/main/resume.pdf",

  skills: [
    {
      "title": "Languages",
      "icon": "CodeXml",
      "items": [
        "Java",
        "Python",
        "JavaScript",
        "SQL"
      ]
    },
    {
      "title": "Frontend",
      "icon": "PanelsTopLeft",
      "items": [
        "React.js"
      ]
    },
    {
      "title": "Backend & APIs",
      "icon": "Server",
      "items": [
        "Node.js",
        "Express.js",
        "FastAPI",
        "JWT",
        "REST APIs"
      ]
    },
    {
      "title": "Databases & tools",
      "icon": "Database",
      "items": [
        "MongoDB",
        "PostgreSQL",
        "Supabase",
        "Firebase",
        "Docker",
        "GitHub Actions"
      ]
    },
    {
      "title": "Core computer science",
      "icon": "BrainCircuit",
      "items": [
        "Data structures & algorithms in Java",
        "Object-oriented programming",
        "DBMS"
      ]
    },
    {
      "title": "Teamwork & thinking",
      "icon": "Users",
      "items": [
        "Problem solving",
        "Analytical thinking",
        "Teamwork",
        "Leadership",
        "Time management"
      ]
    }
  ],

  projects: [
    {
      "title": "Personal portfolio",
      "status": "Live",
      "artwork": "space",
      "summary": "A space-themed redesign of my portfolio with a synced résumé, a meteor cursor and a new engineering fact on every roll.",
      "detail": "My first portfolio put my work and contact details in one place. For the redesign, I wanted to add projects without editing the page layout. A single data file now drives the sections, and both résumé buttons share one PDF source.",
      "tools": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "repo": "https://github.com/kaustubh369-web/Kaustubh-portfolio",
      "repoLabel": "View on GitHub",
      "demo": "https://kaustubh369-web.github.io/Kaustubh-portfolio/"
    },
    {
      "title": "DevStride",
      "status": "Live",
      "artwork": "portfolio-art-52af1d58ec988164e5e71508.png",
      "summary": "A smart productive model that provide users space to plan the task and track it.",
      "detail": "DevStride is a full-stack productivity platform that helps users create personalized study schedules, manage projects, track daily goals, and visualize weekly progress. It features customizable timetables, interactive analytics, smart reminders, checklists, quick notes, and a built-in focus timer.",
      "tools": [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Vite",
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "Neon",
        "Alembic",
        "Docker",
        "GitHub Actions",
        "Hostless",
        "Pytest",
        "Vitest",
        "Playwright"
      ],
      "repo": "https://github.com/kaustubh369-web/DevStride",
      "demo": "https://devstride.hostless.app/"
    },
    {
      "title": "AttendIT",
      "status": "Live",
      "artwork": "portfolio-art-42fdd015cc9b5162627c3de4.png",
      "summary": "A smart attendance tracker that helps students manage their class schedules, monitor attendance percentages, and stay on track with their academic goals.",
      "detail": "AttendIT is a student-focused web application designed to simplify attendance management. It allows users to create personalized timetables, manage subjects, and mark classes as Present, Absent, or Suspended with interactive sound feedback.\n\nThe application automatically calculates attendance percentages, helping students understand their attendance status and make informed decisions about upcoming classes. With a clean, responsive interface and intuitive interactions, AttendIT makes everyday attendance tracking effortless and engaging.",
      "tools": [
        "React",
        "JavaScript",
        "CSS",
        "Tessaract.js",
        "Cloudfare",
        "Supabase",
        "PostgreSQL",
        "Vite",
        "GitHub Action"
      ],
      "repo": "https://github.com/kaustubh369-web/AttendIT",
      "demo": "https://attendit.pages.dev/"
    },
    {
      "title": "DevMadeFun",
      "status": "Live",
      "artwork": "portfolio-art-e46d31dab68ea6bf5ddb02ca.png",
      "summary": "DevMadeFun is an interactive 3D home for my web apps and freelance work. As you scroll, the logo's face comes apart, and each piece opens a category of apps.",
      "detail": "Goal: Give my apps one memorable home, and show clients what I can build.\n\nKey features\n\n3D scenes that respond to scrolling and zoom into each category\nInstant search across all apps\nJoining with only a username and email\nA Hire me page with services, live examples and contact links\nA private dashboard to edit text, icons, projects and videos with a live preview, and go back to earlier versions\nCookie-free visitor counting\n\nChallenges solved\n\nMade scrolling lighter by simplifying the 3D shapes and lowering their sharpness on slower devices\nCompressed ad videos from over 20 MB to about 2 MB",
      "tools": [
        "React",
        "TypeScript",
        "CSS",
        "Three.js",
        "Vite",
        "Cloudfare Page function",
        "Cloudfare D1 SQL",
        "Workers KV",
        "GitHub Actions",
        "Vitest",
        "Cloudfare pages"
      ],
      "repo": "https://github.com/kaustubh369-web/DevMadeFun",
      "demo": "https://devmadefun.pages.dev/"
    }
  ],

  achievements: [
    {title: "Claude Code in Action", type: "Certificate", description: "Anthropic", icon: "Award", link: "https://verify.skilljar.com/c/gznsxk5b4z9u", label: "Verify certificate"},
    {title: "SOA Ideathon · Season 3", type: "Team project", description: "Built the LifeLine campus operations prototype with Team Cognora.", icon: "Trophy", link: "https://github.com/kaustubh369-web/LifeLine-AIops", label: "View project"},
  ],

  // Each pair is a question and its answer.
  facts: [
    ["Who created Python?", "Guido van Rossum created Python and shared its first public release in February 1991."],
    ["What is React?", "React is a JavaScript library for building interfaces from reusable pieces called components."],
    ["What is Node.js?", "Node.js runs JavaScript outside a web browser. You can use it to build a web server or a command-line tool."],
    ["What is HTML?", "HyperText Markup Language gives a web page its structure, from headings and paragraphs to links and forms."],
    ["What does CSS do?", "Cascading Style Sheets tell a browser how to lay out and style a page, including how it adapts to smaller screens."],
    ["Why use a database index?", "An index helps a database find matching rows without reading the whole table, much like the index at the back of a book."],
    ["What is an API?", "An application programming interface defines how programs can request data or actions from each other."],
    ["How does a stack work?", "The last item you put on a stack is the first one you take off. An editor’s undo history is a familiar example."],
    ["What is TypeScript?", "TypeScript adds type checking to JavaScript so you can catch mistakes such as passing text where a number is expected."],
    ["What is Git?", "Git records changes to files. Developers can work on separate branches and merge their changes later."],
    ["What makes a queue different?", "A basic queue processes items in the order they arrive. The first item in is the first item out."],
    ["What is a primary key?", "A primary key is a column or group of columns that uniquely identifies each row in a database table."],
  ],
};
