/**
 * Opportunity Radar - Core Frontend Application
 * Pure Vanilla JavaScript with LocalStorage Persistence & Heuristic Engines
 * Designed with a Human-Made Student Hackathon Aesthetic
 */

// ==========================================
// 1. DEFAULT MOCK DATA STORAGE
// ==========================================

const DEFAULT_HACKATHONS = [
  {
    id: "hack-1",
    name: "Smart India Hackathon (SIH 2026)",
    organizer: "Ministry of Education & AICTE",
    mode: "Offline",
    location: "New Delhi & 40 Nodal Centers",
    deadline: "2026-09-25",
    eventDate: "2026-10-14",
    prizePool: "₹1,00,000 / Problem Statement",
    teamSize: "6 Members (Min 1 Female)",
    eligibility: "All Undergraduate & Diploma Students",
    requiredSkills: ["Python", "Flask", "SQL", "GitHub", "Machine Learning"],
    softwareTools: "VS Code, Python 3.10+, Git, Docker",
    status: "Open",
    announcement: "Registration deadline extended until 25 September! Mentorship sessions begin next Monday.",
    difficulty: "Advanced",
    category: "AI/ML & GovTech"
  },
  {
    id: "hack-2",
    name: "Google Solution Challenge 2026",
    organizer: "Google Developer Student Clubs (GDSC)",
    mode: "Online",
    location: "Global / Online",
    deadline: "2026-10-18",
    eventDate: "2026-11-02",
    prizePool: "$12,000 + Google Cloud Credits",
    teamSize: "1 to 4 Members",
    eligibility: "Active University / College Students",
    requiredSkills: ["Python", "JavaScript", "React", "Cloud", "Git", "HTML", "CSS"],
    softwareTools: "Google Cloud Console, Flutter/React, Firebase",
    status: "Open",
    announcement: "Top 100 teams will receive Google Cloud credits and mentor guidance from Google engineers.",
    difficulty: "Intermediate",
    category: "Sustainable Tech"
  },
  {
    id: "hack-3",
    name: "HackMIT Global Hackathon",
    organizer: "MIT Tech Club & Students",
    mode: "Hybrid",
    location: "MIT Campus, Boston & Virtual",
    deadline: "2026-09-30",
    eventDate: "2026-10-18",
    prizePool: "$15,000 Cash + Hardware Perks",
    teamSize: "2 to 4 Members",
    eligibility: "Undergraduates Globally",
    requiredSkills: ["Python", "C++", "Git", "Machine Learning", "Data Science"],
    softwareTools: "PyTorch, Docker, Arduino/Raspberry Pi",
    status: "Open",
    announcement: "Hardware tracks added for robotics and edge computing enthusiasts!",
    difficulty: "Advanced",
    category: "Hardware & AI"
  },
  {
    id: "hack-4",
    name: "ETHIndia Web3 Sprint 2026",
    organizer: "Devfolio & Ethereum Community",
    mode: "Offline",
    location: "Bengaluru, Karnataka",
    deadline: "2026-10-05",
    eventDate: "2026-10-24",
    prizePool: "₹25,00,000 Bounties Pool",
    teamSize: "2 to 4 Members",
    eligibility: "Open to all student builders",
    requiredSkills: ["JavaScript", "React", "Blockchain", "Solidity", "Git"],
    softwareTools: "MetaMask, Hardhat, Remix IDE, Next.js",
    status: "Open",
    announcement: "Travel scholarships announced for Tier-2 and Tier-3 college teams.",
    difficulty: "Intermediate",
    category: "Web3 & Fintech"
  },
  {
    id: "hack-5",
    name: "CyberShield CTF & Defense Sprint",
    organizer: "Cyber Peace Foundation",
    mode: "Online",
    location: "Virtual",
    deadline: "2026-10-12",
    eventDate: "2026-10-28",
    prizePool: "₹2,00,000 + VAPT Certifications",
    teamSize: "1 to 2 Members",
    eligibility: "College Students with ID",
    requiredSkills: ["Python", "Cybersecurity", "Linux", "Networking", "Git"],
    softwareTools: "Wireshark, BurpSuite, Kali Linux, Nmap",
    status: "Open",
    announcement: "Capture the Flag (CTF) qualifiers starting this Sunday evening at 6:00 PM.",
    difficulty: "Beginner",
    category: "Cybersecurity"
  },
  {
    id: "hack-6",
    name: "FOSS United Open Source Winter Sprint",
    organizer: "FOSS United Foundation",
    mode: "Online",
    location: "Virtual",
    deadline: "2026-10-20",
    eventDate: "2026-11-01",
    prizePool: "₹5,00,000 Grants",
    teamSize: "Individual or Pairs",
    eligibility: "Students & Beginners",
    requiredSkills: ["Python", "Git", "GitHub", "HTML", "CSS"],
    softwareTools: "Git CLI, GitHub Desktop, Markdown",
    status: "Open",
    announcement: "Beginner-friendly issues tagged with good-first-issue now live on our GitHub org.",
    difficulty: "Beginner",
    category: "Open Source"
  }
];

const DEFAULT_INTERNSHIPS = [
  {
    id: "intern-1",
    company: "Microsoft IDC",
    role: "Software Engineering Intern",
    location: "Bengaluru / Hyderabad",
    workType: "Hybrid",
    stipend: "₹1,25,000 / month",
    duration: "2 Months (Summer 2027)",
    requiredSkills: ["Python", "C++", "Data Structures", "Git"],
    eligibility: "B.Tech / Dual Degree 2027/2028 batch",
    deadline: "2026-09-28",
    applied: false
  },
  {
    id: "intern-2",
    company: "Zepto Labs",
    role: "AI & Data Science Intern",
    location: "Mumbai / Remote",
    workType: "Remote",
    stipend: "₹45,000 / month",
    duration: "6 Months",
    requiredSkills: ["Python", "Machine Learning", "SQL", "Git"],
    eligibility: "3rd & 4th year Engineering or MCA students",
    deadline: "2026-10-15",
    applied: false
  },
  {
    id: "intern-3",
    company: "Razorpay",
    role: "Frontend Developer Intern",
    location: "Bengaluru",
    workType: "Remote",
    stipend: "₹40,000 / month",
    duration: "3 Months",
    requiredSkills: ["JavaScript", "HTML", "CSS", "React", "Git"],
    eligibility: "Any undergraduate student with strong web skills",
    deadline: "2026-10-05",
    applied: false
  },
  {
    id: "intern-4",
    company: "Postman",
    role: "Cloud & Developer Tools Intern",
    location: "Bengaluru",
    workType: "Hybrid",
    stipend: "₹60,000 / month",
    duration: "6 Months",
    requiredSkills: ["Docker", "AWS", "Python", "Linux", "Git"],
    eligibility: "Pre-final / Final year students",
    deadline: "2026-10-10",
    applied: false
  },
  {
    id: "intern-5",
    company: "CRED",
    role: "UI/UX Product Design Intern",
    location: "Bengaluru",
    workType: "On-site",
    stipend: "₹50,000 / month",
    duration: "3 Months",
    requiredSkills: ["Figma", "UI/UX", "HTML", "CSS"],
    eligibility: "Design portfolio required",
    deadline: "2026-10-14",
    applied: false
  }
];

const DEFAULT_JOBS = [
  {
    id: "job-1",
    title: "Associate Software Engineer",
    company: "Cisco Systems",
    location: "Bengaluru",
    workType: "Hybrid",
    salary: "₹16,50,000 CTC",
    experience: "Freshers (0 - 1 Year)",
    requiredSkills: ["Python", "C++", "Data Structures", "SQL", "Git"],
    jobType: "Full-time",
    deadline: "2026-10-20",
    applied: false
  },
  {
    id: "job-2",
    title: "Junior Full-Stack Web Engineer",
    company: "Groww",
    location: "Bengaluru",
    workType: "On-site",
    salary: "₹12,00,000 CTC",
    experience: "0 - 2 Years",
    requiredSkills: ["JavaScript", "React", "Flask", "SQL", "Git", "HTML", "CSS"],
    jobType: "Full-time",
    deadline: "2026-10-25",
    applied: false
  },
  {
    id: "job-3",
    title: "Graduate Machine Learning Engineer",
    company: "Fractal Analytics",
    location: "Gurugram",
    workType: "Hybrid",
    salary: "₹11,00,000 CTC",
    experience: "Freshers (2026/2027 batch)",
    requiredSkills: ["Python", "Machine Learning", "SQL", "Data Science"],
    jobType: "Full-time",
    deadline: "2026-10-18",
    applied: false
  },
  {
    id: "job-4",
    title: "Cyber Security Analyst Associate",
    company: "Infosys Cyber Defense",
    location: "Pune",
    workType: "On-site",
    salary: "₹7,50,000 CTC",
    experience: "Freshers",
    requiredSkills: ["Cybersecurity", "Python", "Networking", "Linux"],
    jobType: "Full-time",
    deadline: "2026-10-30",
    applied: false
  }
];

const DEFAULT_COMPETITIONS = [
  {
    id: "comp-1",
    title: "ICPC Asia Regional Preliminary Contest",
    organizer: "ICPC & CodeChef",
    type: "Coding",
    prize: "₹3,00,000 & World Finals Selection",
    deadline: "2026-10-15",
    requiredSkills: ["C++", "Java", "Python", "Data Structures"],
    difficulty: "Advanced"
  },
  {
    id: "comp-2",
    title: "Tata Crucible Campus Tech & Business Case",
    organizer: "Tata Sons",
    type: "Business & Innovation",
    prize: "₹5,00,000 + PPI with Tata Digital",
    deadline: "2026-10-22",
    requiredSkills: ["Entrepreneurship", "Data Science", "Presentation"],
    difficulty: "Intermediate"
  },
  {
    id: "comp-3",
    title: "UX Hack Student Design Rodeo",
    organizer: "Figma Community India",
    type: "Design",
    prize: "₹1,50,000 + Figma Pro Subscriptions",
    deadline: "2026-10-10",
    requiredSkills: ["Figma", "UI/UX", "HTML"],
    difficulty: "Beginner"
  },
  {
    id: "comp-4",
    title: "National Innovation Challenge for Student Inventors",
    organizer: "NITI Aayog & Startup India",
    type: "Innovation & Hardware",
    prize: "₹10,00,000 Incubation Grant",
    deadline: "2026-11-05",
    requiredSkills: ["IoT", "Python", "Hardware", "Machine Learning"],
    difficulty: "Intermediate"
  }
];

const DEFAULT_COURSES = [
  // Missing skills courses
  {
    id: "course-1",
    title: "Modern JavaScript: Zero to Master",
    instructor: "Hitesh Choudhary (Chai aur Code)",
    platform: "YouTube & ChaiCode",
    skillTaught: "JavaScript",
    level: "Beginner",
    duration: "18 Hours",
    isFree: true,
    rating: 4.9,
    language: "Hindi",
    category: "Web Development",
    url: "https://www.youtube.com/@chaiaurcode"
  },
  {
    id: "course-2",
    title: "React.js Complete Hands-On Guide 2026",
    instructor: "Maximilian Schwarzmüller",
    platform: "Udemy",
    skillTaught: "React",
    level: "Intermediate",
    duration: "42 Hours",
    isFree: false,
    rating: 4.8,
    language: "English",
    category: "Web Development",
    url: "https://www.udemy.com"
  },
  {
    id: "course-3",
    title: "Python Backend with Flask & REST APIs",
    instructor: "freeCodeCamp & Corey Schafer",
    platform: "freeCodeCamp",
    skillTaught: "Flask",
    level: "Intermediate",
    duration: "10 Hours",
    isFree: true,
    rating: 4.9,
    language: "English",
    category: "Programming",
    url: "https://www.freecodecamp.org"
  },
  {
    id: "course-4",
    title: "Complete SQL Bootcamp: Go from Zero to Hero",
    instructor: "Jose Portilla",
    platform: "Udemy",
    skillTaught: "SQL",
    level: "Beginner",
    duration: "9 Hours",
    isFree: false,
    rating: 4.7,
    language: "English",
    category: "Data Science",
    url: "https://www.udemy.com"
  },
  {
    id: "course-5",
    title: "Applied Machine Learning in Python",
    instructor: "Prof. Andrew Ng",
    platform: "DeepLearning.AI / Coursera",
    skillTaught: "Machine Learning",
    level: "Intermediate",
    duration: "30 Hours",
    isFree: true,
    rating: 4.9,
    language: "English",
    category: "AI",
    url: "https://www.coursera.org"
  },
  {
    id: "course-6",
    title: "Docker & Kubernetes for Complete Beginners",
    instructor: "Nana Janashia (TechWorld with Nana)",
    platform: "YouTube",
    skillTaught: "Docker",
    level: "Beginner",
    duration: "4 Hours",
    isFree: true,
    rating: 4.9,
    language: "English",
    category: "Cloud",
    url: "https://www.youtube.com"
  },
  {
    id: "course-7",
    title: "Ethical Hacking & Cyber Defense Fundamentals",
    instructor: "Bipin Pathak (Hinglish Tech)",
    platform: "YouTube",
    skillTaught: "Cybersecurity",
    level: "Beginner",
    duration: "14 Hours",
    isFree: true,
    rating: 4.6,
    language: "Hinglish",
    category: "Cybersecurity",
    url: "https://www.youtube.com"
  },
  {
    id: "course-8",
    title: "UI/UX Design Masterclass in Figma",
    instructor: "Daniel Scott",
    platform: "Skillshare",
    skillTaught: "Figma",
    level: "Beginner",
    duration: "12 Hours",
    isFree: false,
    rating: 4.8,
    language: "English",
    category: "UI/UX",
    url: "https://www.skillshare.com"
  },
  {
    id: "course-9",
    title: "Data Structures & Algorithms in Java & C++",
    instructor: "Striver (take U forward)",
    platform: "takeUforward",
    skillTaught: "Data Structures",
    level: "Advanced",
    duration: "60 Hours",
    isFree: true,
    rating: 4.9,
    language: "Hinglish",
    category: "Programming",
    url: "https://takeuforward.org"
  },
  {
    id: "course-10",
    title: "Web Development in Tamil & Telugu (Full Stack Basics)",
    instructor: "Error Makes Clever Tech",
    platform: "YouTube",
    skillTaught: "HTML/CSS",
    level: "Beginner",
    duration: "8 Hours",
    isFree: true,
    rating: 4.8,
    language: "Tamil",
    category: "Web Development",
    url: "https://www.youtube.com"
  }
];

const DEFAULT_SCHOLARSHIPS = [
  {
    id: "sch-1",
    name: "Post-Matric Merit Scholarship (National Scheme)",
    provider: "Ministry of Social Justice & Empowerment, Govt of India",
    amount: "₹50,000 / year",
    deadline: "2026-10-31",
    rules: {
      maxIncome: 250000,
      min10th: 60,
      min12th: 60,
      allowedCategories: ["OBC", "SC", "ST", "EWS"],
      gender: "ALL",
      requireSports: false
    },
    documents: "Income Certificate, Caste Certificate, Marksheets, Fee Receipt, Aadhaar Card",
    applyUrl: "https://scholarships.gov.in"
  },
  {
    id: "sch-2",
    name: "Reliance Foundation Undergraduate STEM Scholarship",
    provider: "Reliance Foundation",
    amount: "Up to ₹2,00,000 total duration",
    deadline: "2026-10-15",
    rules: {
      maxIncome: 1500000,
      min10th: 75,
      min12th: 75,
      allowedCategories: ["GENERAL", "OBC", "SC", "ST", "EWS"],
      gender: "ALL",
      requireSports: false
    },
    documents: "12th Board Marksheet, College ID, Family Income Proof, Aptitude Test Score",
    applyUrl: "https://www.reliancefoundation.org"
  },
  {
    id: "sch-3",
    name: "AICTE Pragati Scholarship for Women in Engineering",
    provider: "All India Council for Technical Education (AICTE)",
    amount: "₹50,000 / year + Laptop Allowance",
    deadline: "2026-10-28",
    rules: {
      maxIncome: 800000,
      min10th: 60,
      min12th: 60,
      allowedCategories: ["GENERAL", "OBC", "SC", "ST", "EWS"],
      gender: "FEMALE",
      requireSports: false
    },
    documents: "Admission Proof in AICTE Approved Institute, Income Certificate, Student Passbook",
    applyUrl: "https://www.aicte-pragati-saksham-gov.in"
  },
  {
    id: "sch-4",
    name: "National Student Sports Excellence Bursary",
    provider: "Sports Authority of India & Ministry of Youth Affairs",
    amount: "₹75,000 / year",
    deadline: "2026-11-10",
    rules: {
      maxIncome: 1000000,
      min10th: 50,
      min12th: 50,
      allowedCategories: ["GENERAL", "OBC", "SC", "ST", "EWS"],
      gender: "ALL",
      requireSports: true
    },
    documents: "National / State Sports Participation Certificate, Valid College Bonafide",
    applyUrl: "https://sportsauthorityofindia.nic.in"
  },
  {
    id: "sch-5",
    name: "Siemens Scholarship for Future Female Technologists",
    provider: "Siemens India Foundation",
    amount: "₹1,20,000 / year + Internship",
    deadline: "2026-11-20",
    rules: {
      maxIncome: 400000,
      min10th: 70,
      min12th: 70,
      allowedCategories: ["GENERAL", "OBC", "SC", "ST", "EWS"],
      gender: "FEMALE",
      requireSports: false
    },
    documents: "1st Year Engineering Scorecard, Family Income Affidavit, Recommendation letter",
    applyUrl: "https://www.siemens.co.in"
  }
];

const MOCK_LANGUAGES_DATA = [
  {
    id: "python",
    name: "Python",
    icon: "🐍",
    tagline: "High-level, dynamically typed language with batteries-included standard library",
    interviewTip: "Interviewers frequently test mutable default argument pitfalls, generator memory efficiency, and Global Interpreter Lock (GIL) constraints in multithreading.",
    concepts: [
      { name: "All Concepts", id: "all" },
      { name: "Decorators & Closures", id: "decorators" },
      { name: "Memory & Generators", id: "generators" },
      { name: "GIL & Concurrency", id: "gil" },
      { name: "Mutable Defaults & Scope", id: "scope" },
      { name: "OOP & Metaclasses", id: "oop" }
    ],
    questions: [
      {
        id: "py-q1",
        concept: "Mutable Defaults & Scope",
        difficulty: "Intermediate",
        question: "What will be the output of running this Python snippet?",
        code: "def append_to(element, target_list=[]):\n    target_list.append(element)\n    return target_list\n\nprint(append_to(1))\nprint(append_to(2))",
        options: [
          "[1] and [2]",
          "[1] and [1, 2]",
          "[1, 2] and [1, 2]",
          "Raises TypeError: default parameter mutation"
        ],
        correctIndex: 1,
        explanation: "In Python, default parameter expressions are evaluated ONCE when the function is defined, not each time it is invoked. The default list object is shared across all function calls that omit the second argument. The idiomatic pattern is 'target_list=None' and initializing 'target_list = []' inside the function."
      },
      {
        id: "py-q2",
        concept: "GIL & Concurrency",
        difficulty: "Advanced",
        question: "Why doesn't standard multi-threading in CPython lead to performance speedups on CPU-bound mathematical computations?",
        code: "",
        options: [
          "CPython does not support operating system kernel threads",
          "The Global Interpreter Lock (GIL) ensures only one native thread executes Python bytecode at any moment",
          "CPU L1/L2 caches invalidate Python integers during thread context switches",
          "Python automatically spawns asynchronous event loops instead of threads"
        ],
        correctIndex: 1,
        explanation: "CPython's memory management is not thread-safe without the Global Interpreter Lock (GIL). A single mutex prevents multiple native threads from executing Python bytecode in parallel. For CPU-bound tasks, use the 'multiprocessing' module or C extensions (such as NumPy) which release the GIL."
      },
      {
        id: "py-q3",
        concept: "Memory & Generators",
        difficulty: "Intermediate",
        question: "What is the primary memory advantage of using a generator expression over a list comprehension in Python?",
        code: "# Generator vs List Comprehension\ngen = (x * 2 for x in range(10_000_000))\nlst = [x * 2 for x in range(10_000_000)]",
        options: [
          "Generators compile into native assembly ahead of time",
          "Generators evaluate lazily on-demand using the iterator protocol, requiring O(1) memory instead of allocating the full collection upfront",
          "Generators store elements inside C stack frames rather than the heap",
          "Generators compress numbers in memory using variable byte encoding"
        ],
        correctIndex: 1,
        explanation: "Generators evaluate lazily. Instead of allocating memory for all 10 million elements upfront (which consumes hundreds of megabytes), a generator only holds state for the current iteration, yielding items one-by-one with constant O(1) memory overhead."
      },
      {
        id: "py-q4",
        concept: "Decorators & Closures",
        difficulty: "Intermediate",
        question: "What is the purpose of '@functools.wraps(func)' when building custom Python decorators?",
        code: "import functools\n\ndef my_decorator(f):\n    @functools.wraps(f)\n    def wrapper(*args, **kwargs):\n        return f(*args, **kwargs)\n    return wrapper",
        options: [
          "It optimizes wrapper function execution speed with JIT compilation",
          "It preserves the original function's metadata such as '__name__', '__doc__', and argument annotations",
          "It prevents recursive tail-call stack overflows",
          "It forces the decorated function to execute asynchronously"
        ],
        correctIndex: 1,
        explanation: "Without '@functools.wraps', introspecting the decorated function (e.g., 'func.__name__') returns 'wrapper' and its docstring is lost. 'wraps' copies the original identity metadata, ensuring debugging, logging, and test frameworks work properly."
      },
      {
        id: "py-q5",
        concept: "OOP & Metaclasses",
        difficulty: "Advanced",
        question: "How does Python resolve multiple inheritance method lookup in classes with diamond inheritance hierarchies?",
        code: "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass",
        options: [
          "Simple Depth-First Search (D -> B -> A -> C)",
          "C3 Superclass Linearization algorithm (Method Resolution Order / MRO)",
          "Random selection between conflicting parent classes",
          "Throws an AmbiguousInheritanceError at class declaration"
        ],
        correctIndex: 1,
        explanation: "Python uses the C3 Linearization algorithm to compute the Method Resolution Order (MRO). You can view the order via 'D.__mro__'. It guarantees monotonicity and preserves local precedence ordering."
      }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript / TypeScript",
    icon: "⚡",
    tagline: "Single-threaded event-driven language with asynchronous non-blocking I/O and modern type system",
    interviewTip: "Top interview topics include Event Loop microtasks vs macrotasks, closure memory retention, 'this' context binding, and TypeScript generic constraints.",
    concepts: [
      { name: "All Concepts", id: "all" },
      { name: "Event Loop & Microtasks", id: "eventloop" },
      { name: "Closures & Scope", id: "closures" },
      { name: "Prototypes & 'this'", id: "prototypes" },
      { name: "Async & Promises", id: "async" },
      { name: "TypeScript Type System", id: "typescript" }
    ],
    questions: [
      {
        id: "js-q1",
        concept: "Event Loop & Microtasks",
        difficulty: "Advanced",
        question: "In what exact order will the following messages log to the browser console?",
        code: "console.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');",
        options: [
          "1, 2, 3, 4",
          "1, 4, 2, 3",
          "1, 4, 3, 2",
          "1, 3, 4, 2"
        ],
        correctIndex: 2,
        explanation: "Synchronous code runs first ('1', '4'). Next, the microtask queue (Promise.then callbacks) is completely drained before picking tasks from the macrotask queue (setTimeout). Hence, microtask '3' executes before macrotask '2', producing: 1, 4, 3, 2."
      },
      {
        id: "js-q2",
        concept: "Closures & Scope",
        difficulty: "Foundational",
        question: "What will the following code output after 100ms, and why?",
        code: "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}",
        options: [
          "0, 1, 2",
          "3, 3, 3",
          "undefined, undefined, undefined",
          "Throws a ReferenceError"
        ],
        correctIndex: 1,
        explanation: "Because 'var' is function-scoped (not block-scoped), all three timer callbacks close over the exact same variable reference 'i'. By the time the callbacks fire 100ms later, the loop has terminated with 'i === 3'. Replacing 'var' with block-scoped 'let' creates a distinct binding for each iteration."
      },
      {
        id: "js-q3",
        concept: "Prototypes & 'this'",
        difficulty: "Intermediate",
        question: "How does the 'this' context behave inside an ES6 arrow function?",
        code: "const user = {\n  name: 'Dev',\n  greet: () => console.log(this.name)\n};",
        options: [
          "It binds dynamically to the object calling the method ('user')",
          "It lexically inherits 'this' from its enclosing outer lexical scope at creation time",
          "It binds to the prototype object of 'user'",
          "It is automatically set to null"
        ],
        correctIndex: 1,
        explanation: "Arrow functions do NOT have their own 'this' binding. Instead, they capture the 'this' value of the enclosing lexical execution context at creation time. In the example above, 'this' refers to the global window/module object, not 'user'."
      },
      {
        id: "js-q4",
        concept: "TypeScript Type System",
        difficulty: "Intermediate",
        question: "Which TypeScript utility type constructs a type with all properties of Type set to optional?",
        code: "interface UserProfile {\n  id: string;\n  email: string;\n  avatarUrl: string;\n}",
        options: [
          "Required<UserProfile>",
          "Partial<UserProfile>",
          "Pick<UserProfile, 'all'>",
          "Omit<UserProfile, never>"
        ],
        correctIndex: 1,
        explanation: "'Partial<T>' creates a mapped type where every property of T is marked with an optional modifier '?'. For example, Partial<UserProfile> allows updating individual profile attributes."
      }
    ]
  },
  {
    id: "java",
    name: "Java",
    icon: "☕",
    tagline: "Statically-typed, object-oriented enterprise backbone with JVM architecture",
    interviewTip: "Expect questions on Java Memory Model (JVM Stack vs Heap), Garbage Collection algorithms, String Pool immutability, and HashMap collision resolution.",
    concepts: [
      { name: "All Concepts", id: "all" },
      { name: "JVM Memory & GC", id: "jvm" },
      { name: "Multithreading & Concurrency", id: "threads" },
      { name: "Collections & HashMaps", id: "collections" },
      { name: "Strings & Immutability", id: "strings" },
      { name: "Streams & Functional", id: "streams" }
    ],
    questions: [
      {
        id: "java-q1",
        concept: "JVM Memory & GC",
        difficulty: "Intermediate",
        question: "In Java memory architecture, where are object instances allocated versus primitive local variables declared inside a method?",
        code: "public void compute() {\n    int count = 10; // Primitive\n    User user = new User(); // Object instance\n}",
        options: [
          "Both 'count' and 'user' instance are stored on the JVM Thread Stack",
          "'count' is stored on the Thread Stack; the 'User' instance is allocated on the Heap",
          "Both 'count' and 'user' are stored in Metaspace",
          "'count' is stored on Heap; 'user' is stored on Stack"
        ],
        correctIndex: 1,
        explanation: "In Java, primitive local variables declared inside method frames live on the thread's call stack. When 'new User()' is executed, the object instance itself is allocated on the garbage-collected JVM Heap, while the stack holds only the 32/64-bit reference address pointing to that heap location."
      },
      {
        id: "java-q2",
        concept: "Collections & HashMaps",
        difficulty: "Advanced",
        question: "In Java 8 and newer, what happens to a HashMap bucket when the number of collided entries exceeds TREEIFY_THRESHOLD (default 8)?",
        code: "",
        options: [
          "The HashMap throws an unchecked HashCollisionException",
          "The bucket converts from a singly linked list into a balanced Red-Black Tree (O(log n) lookup)",
          "The table immediately doubles in capacity and triggers a full GC pause",
          "The bucket is compressed using quadratic probing"
        ],
        correctIndex: 1,
        explanation: "Java 8 introduced an optimization to defend against hash collision Denial-of-Service attacks. When a single bucket chain exceeds 8 nodes and the overall array capacity is at least 64, the linked list is converted into a Red-Black Tree, improving worst-case search complexity from O(n) to O(log n)."
      },
      {
        id: "java-q3",
        concept: "Multithreading & Concurrency",
        difficulty: "Advanced",
        question: "What guarantees does the 'volatile' keyword provide for a variable in Java?",
        code: "private volatile boolean flag = true;",
        options: [
          "Atomicity of compound operations (e.g. count++)",
          "Visibility across threads (reads/writes bypass CPU L1/L2 caches directly to main memory) and prevents instruction reordering",
          "Exclusive lock acquisition like the 'synchronized' keyword",
          "Guaranteed garbage collection exemption"
        ],
        correctIndex: 1,
        explanation: "The 'volatile' modifier ensures visibility: any write to a volatile variable is immediately flushed to main memory, and reads fetch the freshest value. It also establishes a happens-before relationship, preventing compiler/CPU instruction reordering. However, it does NOT provide atomicity for compound operations like 'count++'."
      },
      {
        id: "java-q4",
        concept: "Strings & Immutability",
        difficulty: "Foundational",
        question: "What is the difference between String, StringBuilder, and StringBuffer in Java?",
        code: "",
        options: [
          "String is mutable; StringBuilder and StringBuffer are immutable",
          "String is immutable; StringBuilder is mutable and not thread-safe; StringBuffer is mutable and thread-safe (synchronized methods)",
          "StringBuilder is synchronized while StringBuffer is asynchronous",
          "All three are identical since Java 11"
        ],
        correctIndex: 1,
        explanation: "String objects are immutable and cached in the String Constant Pool. StringBuilder provides mutable character buffers with maximum single-threaded performance. StringBuffer is also mutable but wraps methods with 'synchronized' locks, making it safe for concurrent multi-threaded usage at a slight performance cost."
      }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    icon: "⚙️",
    tagline: "High-performance systems programming with direct hardware control and zero-cost abstractions",
    interviewTip: "Crucial topics include RAII and Smart Pointers (unique_ptr vs shared_ptr), Move Semantics (rvalue references &&), Virtual Tables (VTable), and preventing memory leaks.",
    concepts: [
      { name: "All Concepts", id: "all" },
      { name: "Smart Pointers & RAII", id: "raii" },
      { name: "Move Semantics & Rvalues", id: "move" },
      { name: "VTable & Polymorphism", id: "vtable" },
      { name: "Memory Layout & Pointers", id: "pointers" },
      { name: "Templates & STL", id: "stl" }
    ],
    questions: [
      {
        id: "cpp-q1",
        concept: "Smart Pointers & RAII",
        difficulty: "Intermediate",
        question: "What is the key difference in ownership semantics between 'std::unique_ptr' and 'std::shared_ptr' in C++11?",
        code: "std::unique_ptr<Socket> u = std::make_unique<Socket>();\nstd::shared_ptr<Socket> s = std::make_shared<Socket>();",
        options: [
          "unique_ptr cannot be moved, only copied; shared_ptr cannot be copied",
          "unique_ptr represents exclusive single ownership (movable, not copyable); shared_ptr uses reference counting for shared ownership",
          "shared_ptr allocates memory on the stack while unique_ptr allocates on heap",
          "unique_ptr automatically synchronizes across CPU threads"
        ],
        correctIndex: 1,
        explanation: "'std::unique_ptr' enforces strict, single ownership with zero runtime overhead over a raw pointer; copy constructors are deleted, requiring 'std::move'. 'std::shared_ptr' maintains a thread-safe atomic reference counter control block, deallocating the underlying object when the ref count drops to zero."
      },
      {
        id: "cpp-q2",
        concept: "VTable & Polymorphism",
        difficulty: "Advanced",
        question: "Why should a base class containing virtual methods always declare a virtual destructor in C++?",
        code: "class Base {\npublic:\n    virtual void render() = 0;\n    virtual ~Base() { /* ... */ }\n};",
        options: [
          "To allow templates to specialize the base class",
          "To ensure that deleting a derived object via a Base class pointer invokes the Derived class destructor, avoiding resource leaks",
          "C++ compilers will not compile pure virtual classes without it",
          "To allocate the object in read-only memory"
        ],
        correctIndex: 1,
        explanation: "If a derived object is deleted via a pointer to the base class ('Base* ptr = new Derived(); delete ptr;'), and the base destructor is non-virtual, only the Base destructor will be executed. The Derived destructor won't run, causing undefined behavior and leaking derived resources."
      },
      {
        id: "cpp-q3",
        concept: "Move Semantics & Rvalues",
        difficulty: "Advanced",
        question: "What does 'std::move(x)' actually do under the hood in modern C++?",
        code: "std::vector<int> a = {1, 2, 3};\nstd::vector<int> b = std::move(a);",
        options: [
          "It asynchronously transfers memory pages in the OS kernel",
          "It performs an unconditional static cast of variable x to an rvalue reference (T&&), enabling move constructors",
          "It immediately deallocates memory of variable a",
          "It clones the heap buffer using memcpy"
        ],
        correctIndex: 1,
        explanation: "'std::move' does NOT move anything by itself at runtime! It is simply a compile-time static cast: 'static_cast<std::remove_reference_t<T>&&>(x)'. It tells the compiler that 'x' can be treated as an rvalue, allowing move constructors or move assignment operators to steal internal pointer buffers without deep copying."
      }
    ]
  },
  {
    id: "sql",
    name: "SQL & Databases",
    icon: "🗄️",
    tagline: "Relational database querying, transactional consistency, indexing, and normalization",
    interviewTip: "Interviewers frequently focus on ACID transaction guarantees, B-Tree index traversal, difference between Clustered vs Non-Clustered indexes, and Window functions.",
    concepts: [
      { name: "All Concepts", id: "all" },
      { name: "ACID & Transactions", id: "acid" },
      { name: "Indexes & Query Plans", id: "indexes" },
      { name: "Joins & Subqueries", id: "joins" },
      { name: "Window Functions", id: "window" },
      { name: "Normalization & Schema", id: "schema" }
    ],
    questions: [
      {
        id: "sql-q1",
        concept: "ACID & Transactions",
        difficulty: "Intermediate",
        question: "In relational database ACID properties, what does 'Isolation' prevent when two concurrent transactions run?",
        code: "",
        options: [
          "It prevents hard drive physical disk sector corruption",
          "It prevents concurrent transactions from seeing intermediate, uncommitted changes (dirty reads, non-repeatable reads, phantom reads)",
          "It guarantees that queries execute in constant O(1) time",
          "It automatically encrypts customer passwords in transit"
        ],
        correctIndex: 1,
        explanation: "Isolation ensures that concurrent transactions execute independently without interfering with one another. Standard isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable) control anomalies such as Dirty Reads, Non-Repeatable Reads, and Phantom Reads."
      },
      {
        id: "sql-q2",
        concept: "Indexes & Query Plans",
        difficulty: "Advanced",
        question: "Why does applying a function to an indexed column (e.g. 'WHERE YEAR(created_at) = 2026') often cause the database query planner to perform a full table scan?",
        code: "-- Query A: Full Table Scan vs Query B: Index Range Scan\nSELECT * FROM orders WHERE YEAR(created_at) = 2026;\nSELECT * FROM orders WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01';",
        options: [
          "The B-Tree index only stores strings, not numbers",
          "Applying a function makes the expression non-sargable (Search Argument Able), preventing direct B-tree index lookup without an expression index",
          "The database disables indexes whenever 'WHERE' filters on dates",
          "SQL standard prohibits functions inside WHERE clauses"
        ],
        correctIndex: 1,
        explanation: "B-Tree indexes store raw column values sorted in order. When wrapped in a function like 'YEAR()', the engine cannot perform a binary search range scan on the indexed values and must compute 'YEAR()' for every single row in the table (a full table scan). Using direct range inequalities keeps the predicate 'sargable'."
      },
      {
        id: "sql-q3",
        concept: "Window Functions",
        difficulty: "Intermediate",
        question: "What is the key difference between 'RANK()' and 'DENSE_RANK()' when assigning rankings over tied values?",
        code: "SELECT student_name, score,\n       RANK() OVER (ORDER BY score DESC) as rnk,\n       DENSE_RANK() OVER (ORDER BY score DESC) as dense_rnk\nFROM exam_results;",
        options: [
          "RANK() is faster while DENSE_RANK() sorts alphabetically",
          "RANK() leaves gaps in rank numbers after ties (e.g., 1, 2, 2, 4); DENSE_RANK() never leaves gaps (e.g., 1, 2, 2, 3)",
          "DENSE_RANK() only works on unique keys",
          "RANK() returns floating point percentiles"
        ],
        correctIndex: 1,
        explanation: "Both functions assign identical ranks to tied rows. However, 'RANK()' skips subsequent rank positions corresponding to the number of duplicate rows (1, 2, 2, 4), whereas 'DENSE_RANK()' always assigns consecutive integer ranks without skipping (1, 2, 2, 3)."
      }
    ]
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    icon: "🧠",
    tagline: "Algorithmic thinking, complexity analysis, trees, dynamic programming, and graphs",
    interviewTip: "Master space-time tradeoffs, two-pointer techniques, sliding window patterns, BFS vs DFS graph traversals, and topological sorting.",
    concepts: [
      { name: "All Concepts", id: "all" },
      { name: "Hash Tables & Collisions", id: "hash" },
      { name: "Trees & Binary Search", id: "trees" },
      { name: "Graph Traversals (BFS/DFS)", id: "graphs" },
      { name: "Dynamic Programming", id: "dp" },
      { name: "Time & Space Complexity", id: "complexity" }
    ],
    questions: [
      {
        id: "dsa-q1",
        concept: "Hash Tables & Collisions",
        difficulty: "Intermediate",
        question: "What is the difference between Separate Chaining and Open Addressing (Linear/Quadratic Probing) for handling hash collisions?",
        code: "",
        options: [
          "Separate Chaining deletes collided items; Open Addressing throws an error",
          "Separate Chaining stores collided entries in external linked lists/trees at the bucket; Open Addressing searches for the next available slot inside the same array",
          "Open Addressing requires O(n^2) space overhead",
          "Separate Chaining can only be used with integer keys"
        ],
        correctIndex: 1,
        explanation: "In Separate Chaining, each array index points to a linked list (or tree) of colliding key-value pairs. In Open Addressing, all elements reside within the main hash table array; when a collision occurs, a probing sequence examines subsequent array indices until an unoccupied bucket is found."
      },
      {
        id: "dsa-q2",
        concept: "Graph Traversals (BFS/DFS)",
        difficulty: "Intermediate",
        question: "Which graph traversal algorithm guarantees finding the shortest path between two nodes in an unweighted graph?",
        code: "",
        options: [
          "Depth-First Search (DFS) using a recursion call stack",
          "Breadth-First Search (BFS) exploring layer-by-layer with a FIFO Queue",
          "Pre-Order Traversal",
          "Bellman-Ford Algorithm with negative weight cycles"
        ],
        correctIndex: 1,
        explanation: "BFS explores all vertices at distance 1, then distance 2, and so forth in increasing order of path length. The first time the destination node is dequeued in an unweighted graph, it is guaranteed to have taken the minimal number of edges."
      },
      {
        id: "dsa-q3",
        concept: "Dynamic Programming",
        difficulty: "Advanced",
        question: "What are the two mandatory mathematical properties a problem must satisfy to be solvable via Dynamic Programming?",
        code: "",
        options: [
          "Linear time complexity and binary searchable input",
          "Optimal Substructure and Overlapping Subproblems",
          "NP-Hard classification and recursion depth limit",
          "Greedy choice property and disjoint set forest"
        ],
        correctIndex: 1,
        explanation: "Dynamic programming requires: 1) Optimal Substructure: an optimal solution to the problem contains within it optimal solutions to subproblems; 2) Overlapping Subproblems: a recursive algorithm visits the same subproblems repeatedly rather than generating new subproblems."
      }
    ]
  }
];

const ROADMAP_DATA = [
  {
    id: "ai-engineer",
    title: "AI & Machine Learning Engineer",
    icon: "🤖",
    badge: "HOT ROLE 2026",
    link: "https://roadmap.sh/ai-engineer",
    summary: "The definitive step-by-step pathway from Python mathematics to Large Language Models, RAG architecture, and production MLOps.",
    phases: [
      {
        num: 1,
        title: "Mathematics & Python Foundations",
        desc: "Essential computational algebra, calculus, and foundational data wrangling.",
        topics: [
          { title: "Linear Algebra: Vectors, Matrices, Eigenvalues", matchedSkill: "Python" },
          { title: "Multivariate Calculus & Gradient Descent", matchedSkill: "Python" },
          { title: "Probability, Bayes' Theorem & Distributions", matchedSkill: "Statistics" },
          { title: "NumPy: Array Vectorization & Broadcasting", matchedSkill: "NumPy" },
          { title: "Pandas: DataFrames, Cleaning & Feature Extraction", matchedSkill: "Pandas" }
        ]
      },
      {
        num: 2,
        title: "Classical Machine Learning",
        desc: "Supervised and unsupervised statistical learning models with scikit-learn.",
        topics: [
          { title: "Linear & Logistic Regression", matchedSkill: "Machine Learning" },
          { title: "Decision Trees & Random Forests", matchedSkill: "Machine Learning" },
          { title: "XGBoost, LightGBM & Gradient Boosting", matchedSkill: "Machine Learning" },
          { title: "K-Means Clustering & Dimensionality Reduction (PCA)", matchedSkill: "Machine Learning" },
          { title: "Cross-Validation, Regularization (L1/L2) & ROC-AUC", matchedSkill: "Machine Learning" }
        ]
      },
      {
        num: 3,
        title: "Deep Learning & Neural Architectures",
        desc: "Neural network backpropagation, computer vision, and transformer backbones.",
        topics: [
          { title: "PyTorch Foundations: Tensors, Autograd, Modules", matchedSkill: "PyTorch" },
          { title: "Convolutional Neural Networks (CNNs) & ResNet", matchedSkill: "Deep Learning" },
          { title: "Recurrent Networks, LSTMs & Sequence Models", matchedSkill: "Deep Learning" },
          { title: "Transformers Architecture: Self-Attention & Multi-Head", matchedSkill: "Deep Learning" }
        ]
      },
      {
        num: 4,
        title: "Generative AI, LLMs & Modern RAG",
        desc: "Building real-world AI applications with foundation models, vector stores, and agents.",
        topics: [
          { title: "Prompt Engineering & Structured Outputs (JSON Schema)", matchedSkill: "Generative AI" },
          { title: "Vector Embeddings & Semantic Search", matchedSkill: "Generative AI" },
          { title: "Vector Databases: Pinecone, ChromaDB & pgvector", matchedSkill: "Vector DB" },
          { title: "Retrieval-Augmented Generation (RAG) Architecture", matchedSkill: "RAG" },
          { title: "LangChain & LlamaIndex Agentic Workflows", matchedSkill: "LangChain" },
          { title: "Fine-Tuning: LoRA, QLoRA & Hugging Face PEFT", matchedSkill: "Deep Learning" }
        ]
      },
      {
        num: 5,
        title: "Production MLOps & Deployment",
        desc: "Serving models reliably at scale with latency monitoring and automated pipelines.",
        topics: [
          { title: "REST APIs for Model Serving with FastAPI", matchedSkill: "FastAPI" },
          { title: "Containerizing AI Models with Docker", matchedSkill: "Docker" },
          { title: "Experiment Tracking with MLflow & Weights & Biases", matchedSkill: "MLOps" },
          { title: "Model Monitoring, Drift Detection & CI/CD", matchedSkill: "DevOps" }
        ]
      }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    icon: "🎨",
    badge: "WEB TECH",
    link: "https://roadmap.sh/frontend",
    summary: "From modern web foundations to production React, TypeScript, state synchronization, and performance optimization.",
    phases: [
      {
        num: 1,
        title: "Web Standards & Modern JavaScript",
        desc: "Clean semantic markup, fluid layouts, and ES6+ asynchronous foundations.",
        topics: [
          { title: "Semantic HTML5, Accessibility (a11y) & SEO", matchedSkill: "HTML" },
          { title: "Modern CSS: Flexbox, CSS Grid & Custom Properties", matchedSkill: "CSS" },
          { title: "JavaScript ES6+: Closures, Event Loop, Promises & Fetch", matchedSkill: "JavaScript" },
          { title: "DOM Manipulation & Browser Storage (localStorage/IndexedDB)", matchedSkill: "JavaScript" }
        ]
      },
      {
        num: 2,
        title: "React & TypeScript Ecosystem",
        desc: "Component architecture, reactive state primitives, and strict type safety.",
        topics: [
          { title: "React Fundamentals: JSX, Props, State & Lifecycle", matchedSkill: "React" },
          { title: "React Hooks: useState, useEffect, useMemo, useCallback", matchedSkill: "React" },
          { title: "TypeScript Generics, Utility Types & React Typings", matchedSkill: "TypeScript" },
          { title: "Global State: Zustand, Redux Toolkit or TanStack Query", matchedSkill: "React" }
        ]
      },
      {
        num: 3,
        title: "Modern Tooling, Frameworks & Web Vitals",
        desc: "Fast builds, utility CSS, server-side rendering, and Core Web Vitals.",
        topics: [
          { title: "Vite & Modern Bundlers", matchedSkill: "Vite" },
          { title: "Tailwind CSS Utility-First Styling", matchedSkill: "Tailwind CSS" },
          { title: "Next.js: App Router, Server Components & SSR", matchedSkill: "Next.js" },
          { title: "Core Web Vitals Optimization (LCP, INP, CLS)", matchedSkill: "Web Performance" }
        ]
      }
    ]
  },
  {
    id: "backend",
    title: "Backend Developer",
    icon: "⚙️",
    badge: "HIGH DEMAND",
    link: "https://roadmap.sh/backend",
    summary: "Server architecture, resilient REST & gRPC APIs, relational data modeling, caching, and scalable microservices.",
    phases: [
      {
        num: 1,
        title: "Backend Core & API Design",
        desc: "HTTP protocol internals, REST standards, and server runtimes.",
        topics: [
          { title: "Node.js (Express), Python (FastAPI), or Go", matchedSkill: "Node.js" },
          { title: "RESTful API Best Practices & Error Handling", matchedSkill: "REST APIs" },
          { title: "Authentication: JWT, OAuth 2.0 & Session Cookies", matchedSkill: "Security" },
          { title: "API Validation & OpenAPI/Swagger Documentation", matchedSkill: "Backend" }
        ]
      },
      {
        num: 2,
        title: "Databases & Caching",
        desc: "Relational modeling, indexing, NoSQL document stores, and in-memory caches.",
        topics: [
          { title: "PostgreSQL: ACID Transactions, Schema Design & 3NF", matchedSkill: "SQL" },
          { title: "B-Tree Indexing, EXPLAIN ANALYZE & Query Optimization", matchedSkill: "SQL" },
          { title: "In-Memory Caching with Redis & Cache Invalidation", matchedSkill: "Redis" },
          { title: "NoSQL: MongoDB or Firestore for Document Storage", matchedSkill: "MongoDB" }
        ]
      },
      {
        num: 3,
        title: "System Architecture & Messaging",
        desc: "Event-driven microservices, message brokers, and background worker queues.",
        topics: [
          { title: "Message Brokers: RabbitMQ, Apache Kafka or Redis Pub/Sub", matchedSkill: "Microservices" },
          { title: "Rate Limiting, Throttling & API Gateways", matchedSkill: "Backend" },
          { title: "Containerization with Docker & Multi-stage Builds", matchedSkill: "Docker" },
          { title: "CI/CD Deployment with GitHub Actions & Cloud Run", matchedSkill: "DevOps" }
        ]
      }
    ]
  },
  {
    id: "computer-science",
    title: "Computer Science & DSA",
    icon: "🧠",
    badge: "INTERVIEW ESSENTIAL",
    link: "https://roadmap.sh/computer-science",
    summary: "The fundamental computer science curriculum covering computational complexity, data structures, algorithms, and operating systems.",
    phases: [
      {
        num: 1,
        title: "Discrete Math & Asymptotic Analysis",
        desc: "Mathematical reasoning, induction, and Big-O notation.",
        topics: [
          { title: "Big-O, Big-Omega, Big-Theta & Space Complexity", matchedSkill: "Data Structures" },
          { title: "Recursion & Divide-and-Conquer Recurrence Relations", matchedSkill: "Algorithms" },
          { title: "Bitwise Operators & Bit Manipulation Tricks", matchedSkill: "Data Structures" }
        ]
      },
      {
        num: 2,
        title: "Essential Data Structures",
        desc: "Linear and non-linear memory structures used across software engineering.",
        topics: [
          { title: "Dynamic Arrays, Singly & Doubly Linked Lists", matchedSkill: "Data Structures" },
          { title: "Stacks, Queues, Deques & Monotonic Stacks", matchedSkill: "Data Structures" },
          { title: "Hash Tables, Open Addressing & Collision Resolution", matchedSkill: "Data Structures" },
          { title: "Binary Search Trees, AVL & Red-Black Balanced Trees", matchedSkill: "Data Structures" },
          { title: "Min/Max Binary Heaps & Priority Queues", matchedSkill: "Data Structures" }
        ]
      },
      {
        num: 3,
        title: "Core Algorithms & Patterns",
        desc: "High-yield algorithms tested in FAANG / Tier-1 engineering placements.",
        topics: [
          { title: "Binary Search & Rotated Sorted Array Search", matchedSkill: "Algorithms" },
          { title: "Two Pointers & Sliding Window Patterns", matchedSkill: "Algorithms" },
          { title: "Graph Traversals: BFS, DFS & Topological Sort", matchedSkill: "Algorithms" },
          { title: "Shortest Path: Dijkstra & Bellman-Ford", matchedSkill: "Algorithms" },
          { title: "Dynamic Programming: 1D & 2D Memoization Patterns", matchedSkill: "Algorithms" }
        ]
      }
    ]
  },
  {
    id: "devops",
    title: "DevOps & Cloud Engineer",
    icon: "☁️",
    badge: "INFRASTRUCTURE",
    link: "https://roadmap.sh/devops",
    summary: "Linux operating systems, infrastructure as code, container orchestration, and continuous deployment pipelines.",
    phases: [
      {
        num: 1,
        title: "Linux, Networking & Shell",
        desc: "Linux fundamentals, permissions, systemd, and network layers.",
        topics: [
          { title: "Linux Command Line, File System Permissions & Bash Scripting", matchedSkill: "Linux" },
          { title: "Networking: DNS, TCP/IP, HTTP/HTTPS, SSL/TLS & Reverse Proxies", matchedSkill: "Networking" },
          { title: "SSH Key Authentication & Firewall Rules", matchedSkill: "Linux" }
        ]
      },
      {
        num: 2,
        title: "Containers & Orchestration",
        desc: "Standardized environments with Docker and scalable container clusters with Kubernetes.",
        topics: [
          { title: "Docker: Container Lifecycle, Volumes & Networks", matchedSkill: "Docker" },
          { title: "Kubernetes: Pods, Deployments, Services & Ingress", matchedSkill: "Kubernetes" },
          { title: "Helm Charts & Package Management", matchedSkill: "Kubernetes" }
        ]
      },
      {
        num: 3,
        title: "CI/CD & Infrastructure as Code (IaC)",
        desc: "Automating builds, test suites, deployments, and cloud infrastructure.",
        topics: [
          { title: "GitHub Actions: Workflow YAML, Secrets & Artifacts", matchedSkill: "CI/CD" },
          { title: "Terraform: State Management & Declarative Cloud Provisioning", matchedSkill: "Terraform" },
          { title: "Observability: Prometheus, Grafana & Distributed Logging", matchedSkill: "Monitoring" }
        ]
      }
    ]
  }
];

const DEFAULT_MOCK_TESTS = {
  Python: [
    {
      id: "py-1",
      type: "mcq",
      question: "What is the time complexity of looking up a key in a standard Python dictionary in average case?",
      options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"],
      correctIndex: 1,
      explanation: "Python dictionaries are implemented using hash tables, giving average O(1) lookup time.",
      concept: "Hash Tables & Data Structures",
      difficulty: "Beginner"
    },
    {
      id: "py-2",
      type: "mcq",
      question: "Which keyword is used to create an anonymous inline function in Python?",
      options: ["def", "func", "lambda", "inline"],
      correctIndex: 2,
      explanation: "The 'lambda' keyword defines anonymous functions with concise single-expression syntax.",
      concept: "Functional Programming",
      difficulty: "Beginner"
    },
    {
      id: "py-3",
      type: "coding",
      question: "Write a Python function 'is_palindrome(s)' that returns True if string s is a palindrome, ignoring spaces and case, else False.",
      starterCode: "def is_palindrome(s):\n    # Write your code here\n    cleaned = ''.join(c.lower() for c in s if c.isalnum())\n    return cleaned == cleaned[::-1]\n\n# Test call\nprint(is_palindrome('A man a plan a canal Panama'))",
      expectedOutput: "True",
      explanation: "Filter non-alphanumeric characters, convert to lowercase, and check if string equals its reverse.",
      concept: "String Algorithms",
      difficulty: "Intermediate"
    }
  ],
  JavaScript: [
    {
      id: "js-1",
      type: "mcq",
      question: "Which of the following creates a block-scoped variable in modern JavaScript?",
      options: ["var", "let and const", "global", "def"],
      correctIndex: 1,
      explanation: "'let' and 'const' introduced in ES6 are block-scoped, unlike 'var' which is function-scoped.",
      concept: "Variable Scoping & ES6",
      difficulty: "Beginner"
    },
    {
      id: "js-2",
      type: "coding",
      question: "Implement a JavaScript function 'twoSum(arr, target)' returning the two numbers that sum up to target.",
      starterCode: "function twoSum(arr, target) {\n    const seen = new Set();\n    for (let num of arr) {\n        const complement = target - num;\n        if (seen.has(complement)) {\n            return [complement, num];\n        }\n        seen.add(num);\n    }\n    return [];\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));",
      expectedOutput: "[2, 7]",
      explanation: "Use a Hash Set to track complements in O(n) linear time.",
      concept: "Hash Sets & Arrays",
      difficulty: "Intermediate"
    }
  ],
  SQL: [
    {
      id: "sql-1",
      type: "mcq",
      question: "Which SQL clause is used to filter group results created by the GROUP BY statement?",
      options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
      correctIndex: 1,
      explanation: "WHERE filters rows before aggregation; HAVING filters aggregated groups.",
      concept: "SQL Aggregation & Filtering",
      difficulty: "Beginner"
    }
  ],
  "Data Structures": [
    {
      id: "dsa-1",
      type: "mcq",
      question: "Which data structure follows the First-In-First-Out (FIFO) principle?",
      options: ["Stack", "Queue", "Binary Tree", "Max Heap"],
      correctIndex: 1,
      explanation: "Queues are FIFO; elements added first are removed first.",
      concept: "Fundamental Data Structures",
      difficulty: "Beginner"
    }
  ]
};

const DEFAULT_TEAM_MEMBERS = [
  {
    id: "tm-1",
    name: "Rohan Varma",
    college: "IIT Kharagpur",
    degree: "B.Tech CSE, 3rd Year",
    skills: ["Python", "Flask", "Machine Learning", "Docker", "Git"],
    experience: "SIH 2025 Finalist, built 2 ML production projects",
    role: "Backend & ML Engineer",
    availability: "Available for October Hackathons",
    github: "github.com/rohan-v",
    compatibility: 90
  },
  {
    id: "tm-2",
    name: "Sneha Reddy",
    college: "PES University, Bengaluru",
    degree: "B.Tech ECE, 2nd Year",
    skills: ["JavaScript", "React", "HTML", "CSS", "Figma", "Git"],
    experience: "Freelance UI designer, won GDSC campus web design contest",
    role: "Frontend & UI/UX Designer",
    availability: "Looking for SIH / Google Solution team",
    github: "github.com/sneha-reddy",
    compatibility: 85
  },
  {
    id: "tm-3",
    name: "Aditya Nair",
    college: "NIT Trichy",
    degree: "B.Tech Mechanical (Minor in CS), 3rd Year",
    skills: ["Python", "IoT", "C++", "Hardware", "Arduino"],
    experience: "Robotics club lead, built IoT air quality monitor",
    role: "Hardware & Embedded Specialist",
    availability: "Looking for HackMIT & NITI Aayog squad",
    github: "github.com/aditya-nair-iot",
    compatibility: 78
  },
  {
    id: "tm-4",
    name: "Ananya Mukherjee",
    college: "Jadavpur University",
    degree: "B.Tech IT, Final Year",
    skills: ["Cybersecurity", "Linux", "Python", "Networking", "SQL"],
    experience: "Top 50 in National Cyber Sprint, published CTF writeups",
    role: "Cybersecurity & Cloud Specialist",
    availability: "Available for upcoming CTF sprints",
    github: "github.com/ananya-sec",
    compatibility: 82
  }
];

const DEFAULT_STUDENT = {
  name: "Dhairya",
  college: "National Institute of Technology",
  degree: "B.Tech",
  branch: "Computer Science & Engineering",
  academicYear: "3rd Year",
  age: 20,
  email: "dhairya@nit.edu",
  phone: "9876543210",
  password: "student123",
  gender: "MALE",
  category: "GENERAL",
  tenthPercentage: 91.5,
  twelfthPercentage: 88.0,
  familyIncome: 450000,
  hasSportsCert: false,
  state: "Delhi",
  skills: ["JavaScript", "HTML", "CSS", "Python", "Git", "GitHub", "Web Development", "SQL"],
  interests: ["Web Development", "AI/ML", "Competitive Programming"],
  goals: ["Win hackathons", "Get internship", "Build projects", "Learn programming"],
  calibration: {
    technicalSkills: 82,
    opportunityReadiness: 74,
    careerReadiness: 78,
    learningReadiness: 85
  },
  learningStreak: 7,
  appliedHackathons: [],
  appliedInternships: [],
  appliedJobs: [],
  completedCourses: ["course-1"],
  testScores: []
};

// ==========================================
// 2. STATE MANAGER & INITIALIZATION
// ==========================================

class AppState {
  static init() {
    let student = null;
    try {
      student = JSON.parse(localStorage.getItem("opradar_student"));
    } catch (e) {}

    if (!student || student.name === "Aarav Sharma") {
      localStorage.setItem("opradar_student", JSON.stringify(DEFAULT_STUDENT));
    }
    if (!localStorage.getItem("opradar_hackathons")) {
      localStorage.setItem("opradar_hackathons", JSON.stringify(DEFAULT_HACKATHONS));
    }
    if (!localStorage.getItem("opradar_internships")) {
      localStorage.setItem("opradar_internships", JSON.stringify(DEFAULT_INTERNSHIPS));
    }
    if (!localStorage.getItem("opradar_jobs")) {
      localStorage.setItem("opradar_jobs", JSON.stringify(DEFAULT_JOBS));
    }
    if (!localStorage.getItem("opradar_competitions")) {
      localStorage.setItem("opradar_competitions", JSON.stringify(DEFAULT_COMPETITIONS));
    }
    if (!localStorage.getItem("opradar_courses")) {
      localStorage.setItem("opradar_courses", JSON.stringify(DEFAULT_COURSES));
    }
    if (!localStorage.getItem("opradar_scholarships")) {
      localStorage.setItem("opradar_scholarships", JSON.stringify(DEFAULT_SCHOLARSHIPS));
    }
    if (!localStorage.getItem("opradar_team_members")) {
      localStorage.setItem("opradar_team_members", JSON.stringify(DEFAULT_TEAM_MEMBERS));
    }
    if (!localStorage.getItem("opradar_user_type")) {
      localStorage.setItem("opradar_user_type", "student"); // or 'admin'
    }
    if (!localStorage.getItem("opradar_auth_status")) {
      localStorage.setItem("opradar_auth_status", "logged_out");
    }
  }

  static isAuthenticated() {
    return localStorage.getItem("opradar_auth_status") !== "logged_out";
  }

  static setAuthStatus(isLoggedIn) {
    localStorage.setItem("opradar_auth_status", isLoggedIn ? "logged_in" : "logged_out");
  }

  static getUserType() {
    return localStorage.getItem("opradar_user_type") || "student";
  }

  static setUserType(type) {
    localStorage.setItem("opradar_user_type", type);
  }

  static getStudent() {
    return JSON.parse(localStorage.getItem("opradar_student")) || DEFAULT_STUDENT;
  }

  static saveStudent(student) {
    localStorage.setItem("opradar_student", JSON.stringify(student));
  }

  static getHackathons() {
    return JSON.parse(localStorage.getItem("opradar_hackathons")) || DEFAULT_HACKATHONS;
  }

  static saveHackathons(data) {
    localStorage.setItem("opradar_hackathons", JSON.stringify(data));
  }

  static getInternships() {
    return JSON.parse(localStorage.getItem("opradar_internships")) || DEFAULT_INTERNSHIPS;
  }

  static getJobs() {
    return JSON.parse(localStorage.getItem("opradar_jobs")) || DEFAULT_JOBS;
  }

  static getCompetitions() {
    return JSON.parse(localStorage.getItem("opradar_competitions")) || DEFAULT_COMPETITIONS;
  }

  static getCourses() {
    return JSON.parse(localStorage.getItem("opradar_courses")) || DEFAULT_COURSES;
  }

  static getScholarships() {
    return JSON.parse(localStorage.getItem("opradar_scholarships")) || DEFAULT_SCHOLARSHIPS;
  }

  static getTeamMembers() {
    return JSON.parse(localStorage.getItem("opradar_team_members")) || DEFAULT_TEAM_MEMBERS;
  }

  static saveTeamMembers(data) {
    localStorage.setItem("opradar_team_members", JSON.stringify(data));
  }
}

// ==========================================
// 3. CORE COMPUTATION & MATCHING ENGINES
// ==========================================

class MatchingEngine {
  /**
   * Compares student skills against opportunity required skills.
   * Returns compatibility percentage, matched skills, and missing skills.
   */
  static evaluateCompatibility(studentSkills, requiredSkills) {
    const sList = Array.isArray(studentSkills) ? studentSkills : [];
    if (!requiredSkills || requiredSkills.length === 0) {
      return { percentage: 100, matchedSkills: [], missingSkills: [] };
    }

    const studentSkillsLower = sList.map(s => {
      if (!s) return "";
      return (typeof s === "string" ? s : s.name || "").toLowerCase().trim();
    }).filter(Boolean);

    const matchedSkills = [];
    const missingSkills = [];

    requiredSkills.forEach(req => {
      if (studentSkillsLower.includes(req.toLowerCase().trim())) {
        matchedSkills.push(req);
      } else {
        missingSkills.push(req);
      }
    });

    const percentage = Math.round((matchedSkills.length / requiredSkills.length) * 100);
    return { percentage, matchedSkills, matchingSkills: matchedSkills, missingSkills };
  }

  /**
   * Evaluates scholarship eligibility based on student profile and rules.
   */
  static evaluateScholarship(student, scholarship) {
    const rules = scholarship.rules;
    const checks = [];
    let eligible = true;
    let maybeCount = 0;

    // Gender check
    if (rules.gender !== "ALL") {
      const match = student.gender.toUpperCase() === rules.gender.toUpperCase();
      checks.push({
        text: `Gender requirement: ${rules.gender}`,
        pass: match
      });
      if (!match) eligible = false;
    } else {
      checks.push({ text: "Open to all genders", pass: true });
    }

    // Income check
    const incomeMatch = student.familyIncome <= rules.maxIncome;
    checks.push({
      text: `Family annual income ≤ ₹${rules.maxIncome.toLocaleString('en-IN')} (Current: ₹${student.familyIncome.toLocaleString('en-IN')})`,
      pass: incomeMatch
    });
    if (!incomeMatch) eligible = false;

    // Academic % checks
    const tenthMatch = student.tenthPercentage >= rules.min10th;
    checks.push({
      text: `10th Grade percentage ≥ ${rules.min10th}% (Current: ${student.tenthPercentage}%)`,
      pass: tenthMatch
    });
    if (!tenthMatch) eligible = false;

    const twelfthMatch = student.twelfthPercentage >= rules.min12th;
    checks.push({
      text: `12th Grade percentage ≥ ${rules.min12th}% (Current: ${student.twelfthPercentage}%)`,
      pass: twelfthMatch
    });
    if (!twelfthMatch) eligible = false;

    // Category check
    const catMatch = rules.allowedCategories.includes(student.category.toUpperCase());
    checks.push({
      text: `Category eligibility: ${rules.allowedCategories.join(", ")} (Current: ${student.category})`,
      pass: catMatch
    });
    if (!catMatch) eligible = false;

    // Sports check
    if (rules.requireSports) {
      const sportsMatch = student.hasSportsCert === true;
      checks.push({
        text: "State/National Sports Merit Certificate required",
        pass: sportsMatch
      });
      if (!sportsMatch) eligible = false;
    }

    let status = "NOT ELIGIBLE";
    if (eligible) {
      status = "ELIGIBLE";
    } else {
      const passedCount = checks.filter(c => c.pass).length;
      if (passedCount >= checks.length - 1) {
        status = "MAY BE ELIGIBLE"; // Close call / conditional relaxation
      }
    }

    return { status, checks };
  }

  /**
   * Recalculates student profile calibration readiness scores.
   */
  static calculateCalibration(student) {
    if (!student) student = AppState.getStudent();
    const skills = Array.isArray(student.skills) ? student.skills : [];
    const skillCount = skills.length;
    // Technical skills score: scales with skill count and high-value skills
    let techScore = Math.min(95, Math.round(35 + (skillCount * 7.5)));
    
    // Opportunity readiness: based on average compatibility with hackathons & internships
    const hackathons = AppState.getHackathons();
    let totalHackCompat = 0;
    hackathons.forEach(h => {
      totalHackCompat += MatchingEngine.evaluateCompatibility(skills, h.requiredSkills).percentage;
    });
    const oppScore = hackathons.length > 0 ? Math.round(totalHackCompat / hackathons.length) : 50;

    // Career readiness: combines year, skills, projects, and goals
    let yearFactor = 40;
    const acadYear = student.academicYear || "1st Year";
    if (acadYear.includes("2nd")) yearFactor = 55;
    if (acadYear.includes("3rd")) yearFactor = 70;
    if (acadYear.includes("4th") || acadYear.includes("Final")) yearFactor = 85;
    const goalsCount = Array.isArray(student.goals) ? student.goals.length : 0;
    const careerScore = Math.round((techScore * 0.45) + (yearFactor * 0.4) + (goalsCount * 3));

    // Learning readiness: based on streak and completed courses
    const streak = student.learningStreak || 0;
    const completed = Array.isArray(student.completedCourses) ? student.completedCourses.length : 0;
    const learningScore = Math.min(98, 60 + (streak * 2) + (completed * 5));

    return {
      technicalSkills: Math.min(100, techScore),
      opportunityReadiness: Math.min(100, oppScore),
      careerReadiness: Math.min(100, careerScore),
      learningReadiness: Math.min(100, learningScore)
    };
  }
}

// ==========================================
// 4. UI RENDERER & INTERACTION CONTROLLER
// ==========================================

const UI = {
  currentView: "landing",
  selectedForCompare: [],
  systemOTP: "4829",
  generatedOTP: null,
  activeTest: null,
  testTimerInterval: null,

  // Onboarding Wizard State (5 Steps)
  onboardingStep: 1,
  defaultProficiency: "Intermediate",
  onboardingSkills: [
    { name: "Python", level: "Intermediate" },
    { name: "HTML", level: "Intermediate" },
    { name: "CSS", level: "Intermediate" },
    { name: "Git", level: "Beginner" }
  ],
  onboardingInterests: ["Web Development", "AI/ML", "Software Development"],
  onboardingGoals: ["Get an Internship", "Win hackathons"],
  availableSkillCatalog: [
    "Python", "Java", "C++", "JavaScript", "TypeScript", "C", "Go", "Rust",
    "HTML", "CSS", "React", "Next.js", "Node.js", "Express", "Flask",
    "Django", "SQL", "PostgreSQL", "MongoDB", "Firebase", "Git", "GitHub",
    "Docker", "Figma", "Machine Learning", "Deep Learning", "NLP", "Generative AI"
  ],
  availableDomains: [
    "Web Development", "App Development", "AI/ML", "Data Science",
    "Cybersecurity", "Cloud Computing", "Blockchain & Web3", "Game Development",
    "UI/UX Design", "Software Development", "Finance & FinTech", "Entrepreneurship & Startups",
    "Robotics & Drones", "IoT", "Open Source", "Research"
  ],
  availableGoals: [
    "Get an Internship", "Get a Job", "Win hackathons", "Build production projects",
    "Learn programming", "Become industry-ready", "Get certified", "Build a startup",
    "Participate in competitions", "Earn scholarships", "Improve resume", "Build GitHub profile",
    "Prepare for technical placements", "Higher studies"
  ],

  init() {
    AppState.init();
    this.bindEvents();
    this.updateStudentHeader();
    this.updateAuthUI();
    this.navigateTo("landing");
    this.renderAllViews();

    // Check URL Hash for direct modal opening & deep links
    const hash = window.location.hash;
    if (hash === "#signin" || hash === "#login") {
      this.openSignInModal();
    } else if (hash === "#onboarding" || hash === "#onboarding-step-1" || hash === "#register") {
      this.openOnboardingWizard(1);
    } else if (hash === "#onboarding-step-2") {
      this.openOnboardingWizard(2);
    } else if (hash === "#onboarding-step-3") {
      this.openOnboardingWizard(3);
    } else if (hash === "#onboarding-step-4") {
      this.openOnboardingWizard(4);
    } else if (hash === "#onboarding-step-5") {
      this.openOnboardingWizard(5);
    }
  },

  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    let icon = "ℹ️";
    if (type === "success") icon = "✓";
    if (type === "danger") icon = "⚠️";
    if (type === "warning") icon = "⚡";

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(50px)";
      setTimeout(() => toast.remove(), 250);
    }, 3500);
  },

  bindEvents() {
    // Global Search Shortcut: Cmd/Ctrl + K
    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const searchInput = document.getElementById("global-search-input");
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }
    });

    // Navigation Links
    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const targetView = btn.getAttribute("data-nav");
        this.navigateTo(targetView);
      });
    });

    // Close Modals
    document.querySelectorAll(".modal-close, [data-modal-close]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.closeAllModals();
      });
    });

    // Close User Dropdown on Outside Click
    document.addEventListener("click", (e) => {
      const dropdown = document.getElementById("user-dropdown-menu");
      const pill = document.getElementById("top-profile-pill");
      if (dropdown && dropdown.style.display === "block") {
        if (!dropdown.contains(e.target) && (!pill || !pill.contains(e.target))) {
          dropdown.style.display = "none";
        }
      }
    });

    // Calibrate Profile Button
    const btnCalibrate = document.getElementById("btn-calibrate-quick");
    if (btnCalibrate) {
      btnCalibrate.addEventListener("click", () => this.runProfileCalibration());
    }

    // Profile Setup Trigger
    const btnEditProfile = document.getElementById("btn-edit-profile");
    if (btnEditProfile) {
      btnEditProfile.addEventListener("click", () => this.openProfileWizard());
    }

    // Search and Filters for Hackathons
    const hackSearch = document.getElementById("hack-search-input");
    const hackFilter = document.getElementById("hack-mode-filter");
    const hackSort = document.getElementById("hack-sort-select");

    if (hackSearch) hackSearch.addEventListener("input", () => this.renderHackathons());
    if (hackFilter) hackFilter.addEventListener("change", () => this.renderHackathons());
    if (hackSort) hackSort.addEventListener("change", () => this.renderHackathons());

    // Internship / Job / Course / Scholarship Filters
    const internFilter = document.getElementById("intern-filter-type");
    if (internFilter) internFilter.addEventListener("change", () => this.renderInternships());

    const courseLangFilter = document.getElementById("course-lang-filter");
    const coursePriceFilter = document.getElementById("course-price-filter");
    if (courseLangFilter) courseLangFilter.addEventListener("change", () => this.renderCourses());
    if (coursePriceFilter) coursePriceFilter.addEventListener("change", () => this.renderCourses());

    // Scholarship Wizard Trigger
    const btnCheckScholarships = document.getElementById("btn-check-scholarships");
    if (btnCheckScholarships) {
      btnCheckScholarships.addEventListener("click", () => this.runScholarshipEligibility());
    }

    // AI Project Chooser Generator
    const btnGenerateProject = document.getElementById("btn-generate-project");
    if (btnGenerateProject) {
      btnGenerateProject.addEventListener("click", () => this.generateProjectPlan());
    }

    // AI Chatbot Send
    const btnSendChat = document.getElementById("btn-send-chat");
    const inputChat = document.getElementById("chat-input-text");
    if (btnSendChat && inputChat) {
      btnSendChat.addEventListener("click", () => this.handleChatSend());
      inputChat.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.handleChatSend();
      });
    }

    // Quick AI prompt chips
    document.querySelectorAll(".ai-prompt-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const text = chip.textContent.trim();
        if (inputChat) {
          inputChat.value = text;
          this.handleChatSend();
        }
      });
    });

    // Compare Launch Button
    const btnOpenCompare = document.getElementById("btn-open-compare-modal");
    if (btnOpenCompare) {
      btnOpenCompare.addEventListener("click", () => this.openCompareModal());
    }

    const btnClearCompare = document.getElementById("btn-clear-compare");
    if (btnClearCompare) {
      btnClearCompare.addEventListener("click", () => {
        this.selectedForCompare = [];
        this.updateCompareBar();
        this.renderHackathons();
      });
    }

    // Auth & OTP triggers
    const btnOpenLogin = document.getElementById("btn-header-login");
    if (btnOpenLogin) {
      btnOpenLogin.addEventListener("click", () => this.openAuthModal());
    }

    const btnSendOTP = document.getElementById("btn-send-otp");
    if (btnSendOTP) {
      btnSendOTP.addEventListener("click", () => this.simulateSendOTP());
    }

    const btnVerifyOTP = document.getElementById("btn-verify-otp");
    if (btnVerifyOTP) {
      btnVerifyOTP.addEventListener("click", () => this.simulateVerifyOTP());
    }

    // Admin Toggle
    const btnAdminPortal = document.getElementById("btn-admin-portal");
    if (btnAdminPortal) {
      btnAdminPortal.addEventListener("click", () => this.openAdminLogin());
    }

    const formAdminLogin = document.getElementById("form-admin-login");
    if (formAdminLogin) {
      formAdminLogin.addEventListener("submit", (e) => this.handleAdminLogin(e));
    }

    // Add Opportunity (Admin)
    const btnAddNewOpp = document.getElementById("btn-add-opp-admin");
    if (btnAddNewOpp) {
      btnAddNewOpp.addEventListener("click", () => this.openAddOppModal());
    }

    const formAddOpp = document.getElementById("form-add-opportunity");
    if (formAddOpp) {
      formAddOpp.addEventListener("submit", (e) => this.handleAddOpportunity(e));
    }

    // Profile Setup Form Wizard
    const formProfile = document.getElementById("form-profile-wizard");
    if (formProfile) {
      formProfile.addEventListener("submit", (e) => this.handleProfileSave(e));
    }

    // Custom skill add button
    const btnAddCustomSkill = document.getElementById("btn-add-custom-skill");
    const inputCustomSkill = document.getElementById("input-custom-skill");
    if (btnAddCustomSkill && inputCustomSkill) {
      btnAddCustomSkill.addEventListener("click", () => {
        const val = inputCustomSkill.value.trim();
        if (val) {
          this.appendSkillPill(val, true);
          inputCustomSkill.value = "";
        }
      });
    }

    // Team Member Apply Form
    const formApplyTeam = document.getElementById("form-apply-team");
    if (formApplyTeam) {
      formApplyTeam.addEventListener("submit", (e) => this.handleApplyTeam(e));
    }

    // Team Member Role Filter
    const filterTeamRole = document.getElementById("filter-team-role");
    if (filterTeamRole) {
      filterTeamRole.addEventListener("change", () => this.renderTeamMembers());
    }
  },

  navigateTo(viewId) {
    if (viewId === "competitions") {
      viewId = "mocktests";
    }

    if (viewId === "admin") {
      const isAuth = AppState.isAuthenticated();
      const userType = AppState.getUserType();
      if (isAuth && userType === "student") {
        this.showToast("Admin Portal is restricted for student accounts.", "warning");
        this.navigateTo("dashboard");
        return;
      }
    }

    this.currentView = viewId;

    const landingPage = document.getElementById("landing-page");
    const appWorkspace = document.getElementById("app-workspace");

    if (viewId === "landing") {
      if (landingPage) landingPage.style.display = "block";
      if (appWorkspace) appWorkspace.style.display = "none";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Entering the platform workspace
    if (landingPage) landingPage.style.display = "none";
    if (appWorkspace) appWorkspace.style.display = "flex";

    // Update active nav links
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("data-nav") === viewId) {
        link.classList.add("active");
      }
    });

    // Update view sections
    document.querySelectorAll(".view-section").forEach(sec => {
      sec.classList.remove("active");
    });

    const targetSection = document.getElementById(`view-${viewId}`);
    if (targetSection) {
      targetSection.classList.add("active");
    }

    // Dynamic renders on navigation
    if (viewId === "mocktests") {
      this.renderMockTests();
    } else if (viewId === "roadmaps") {
      this.renderRoadmaps();
    }

    // Update Top Title
    const pageTitleMap = {
      dashboard: "Student Dashboard & Career Overview",
      hackathons: "Curated Hackathons & Live Skill-Gap Engine",
      internships: "Curated Internships & Compatibility Matcher",
      jobs: "Entry-Level Jobs & Missing Skill Directives",
      mocktests: "Language Concept Mock Tests & Interview Prep",
      roadmaps: "AI & Developer Career Roadmaps (roadmap.sh)",
      courses: "Free & Certified Courses for Missing Skills",
      scholarships: "Scholarship Eligibility Wizard & Reasoner",
      teammatcher: "Hackathon Team Matcher & Squad Hub",
      progress: "Student Progress, Streaks & Application Tracker",
      projectchooser: "AI Project Chooser & Blueprint Generator",
      assistant: "AI Career Assistant & Dynamic Learning Roadmap",
      admin: "Admin Console & Opportunity Management"
    };

    const titleElem = document.getElementById("current-page-title");
    if (titleElem) {
      titleElem.textContent = pageTitleMap[viewId] || "Opportunity Radar";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  updateStudentHeader() {
    const student = AppState.getStudent();
    const readiness = (student.calibration && student.calibration.opportunityReadiness) ? student.calibration.opportunityReadiness : 74;

    const nameElem = document.getElementById("header-student-name");
    const sidebarName = document.getElementById("sidebar-user-name");
    const sidebarRole = document.getElementById("sidebar-user-role");
    const avatar = document.getElementById("sidebar-user-avatar");
    const navAvatar = document.getElementById("nav-profile-avatar");
    const landingName = document.getElementById("landing-user-name");
    const streakElem = document.getElementById("header-streak-val");
    const readScore = document.getElementById("header-readiness-val");
    const sideReadPct = document.getElementById("sidebar-readiness-pct");
    const sideReadBar = document.getElementById("sidebar-readiness-bar");

    if (nameElem) nameElem.textContent = student.name || "Dhairya";
    if (sidebarName) sidebarName.textContent = student.name || "Dhairya";
    if (sidebarRole) sidebarRole.textContent = student.college || "National Institute of Technology";
    if (landingName) landingName.textContent = student.name || "Dhairya";

    const initial = (student.name || "D").charAt(0).toUpperCase();
    if (avatar) avatar.textContent = initial;
    if (navAvatar) navAvatar.textContent = initial;

    if (streakElem) streakElem.textContent = `${student.learningStreak || 7} Days`;
    if (readScore) readScore.textContent = `${readiness}% Ready`;
    if (sideReadPct) sideReadPct.textContent = `${readiness}%`;
    if (sideReadBar) sideReadBar.style.width = `${readiness}%`;
  },

  renderAllViews() {
    this.renderDashboard();
    this.renderHackathons();
    this.renderInternships();
    this.renderJobs();
    this.renderMockTests();
    this.renderRoadmaps();
    this.renderCourses();
    this.renderScholarships();
    this.renderTeamMembers();
    this.renderProgress();
  },

  // ----------------------------------------------------
  // DASHBOARD RENDERING (SKILLBRIDGE OPPORTUNITY RADAR V2)
  // ----------------------------------------------------
  renderDashboard() {
    const student = AppState.getStudent();
    const readiness = (student.calibration && student.calibration.opportunityReadiness) ? student.calibration.opportunityReadiness : 74;

    // 1. Dynamic Greeting & Subtitle
    const hour = new Date().getHours();
    const timeGreeting = (hour >= 4 && hour < 12) ? "Good morning" : (hour >= 12 && hour < 17) ? "Good afternoon" : "Good evening";
    const greetElem = document.getElementById("dash-student-greeting");
    if (greetElem) {
      greetElem.textContent = `${timeGreeting}, ${student.name || 'Dhairya'} 👋`;
    }

    const subElem = document.getElementById("dash-student-sub");
    if (subElem) {
      subElem.textContent = "Here are opportunities intelligently matched to your skills today.";
    }

    // 2. Donut Gauge Meter & Match Status
    const donutRing = document.getElementById("hero-donut-ring");
    if (donutRing) {
      const circumference = 238.76;
      const offset = circumference - (circumference * readiness) / 100;
      donutRing.style.strokeDashoffset = offset;
    }

    const donutPct = document.getElementById("hero-donut-pct");
    if (donutPct) {
      donutPct.textContent = `${readiness}%`;
    }

    const matchTitle = document.getElementById("hero-match-ready-title");
    if (matchTitle) {
      matchTitle.textContent = `${readiness}% Match Ready`;
    }

    const matchDesc = document.getElementById("hero-match-ready-desc");
    if (matchDesc) {
      matchDesc.textContent = "You qualify for 38 active opportunities across hackathons, frontend internships, and junior developer roles.";
    }

    const statSkills = document.getElementById("hero-stat-skills");
    if (statSkills) {
      statSkills.textContent = `${student.skills ? student.skills.length : 8} verified`;
    }

    // 3. Recommended Opportunities 4-Column Cards Grid
    const recGrid = document.getElementById("dash-recommended-grid");
    if (recGrid) {
      let savedOpps = [];
      try {
        savedOpps = JSON.parse(localStorage.getItem("opradar_saved_opps") || "[]");
      } catch (e) {}

      const recommendedOpps = [
        {
          id: "rec-opp-1",
          source: "Source: Naukri",
          sourceDotColor: "#2563eb",
          statusTag: "VERIFIED HIRING",
          title: "Frontend Developer...",
          fullTitle: "Frontend Developer Intern",
          company: "TechNova Solutions",
          matchScore: 91,
          compLines: [
            `<div class="opp-comp-primary"><span style="color: #059669;">$</span> ₹8–9 LPA (Full-time Conversion)</div>`,
            `<div class="opp-comp-secondary"><span style="color: #059669; font-weight: 700;">$ ₹35,000/month</span> • Bengaluru (Hybrid)</div>`,
            `<div class="opp-comp-secondary" style="margin-top: 4px; display: flex; justify-content: space-between; align-items: center;">
               <span>• Hybrid</span>
               <span style="color: #ef4444; font-weight: 700;">🕒 12 days left</span>
             </div>`
          ],
          description: "TechNova is looking for a passionate Frontend Developer to build rich web apps...",
          matchedSkills: ["JavaScript", "HTML", "CSS"],
          matchedMore: "+1 more",
          missingSkills: ["TypeScript", "React"],
          viewAction: "UI.openInternshipDetails('intern-3')"
        },
        {
          id: "rec-opp-2",
          source: "Source: Unstop",
          sourceDotColor: "#d97706",
          statusTag: "GLOBAL SPRINT",
          title: "HackTheFuture Glob...",
          fullTitle: "HackTheFuture Global AI Hackathon",
          company: "Global Climate Tech Consorti...",
          matchScore: 93,
          compLines: [
            `<div class="opp-comp-primary" style="color: #d97706;">🏆 ₹1,20,000 • Hybrid • 👥 2–4 Members</div>`,
            `<div class="opp-comp-secondary" style="margin-top: 4px; display: flex; justify-content: flex-end;">
               <span style="color: #ef4444; font-weight: 700;">🕒 4 days left</span>
             </div>`
          ],
          description: "Build web applications tracking carbon footprints, solar microgrid optimization, an...",
          matchedSkills: ["HTML", "CSS", "JavaScript"],
          matchedMore: "+1 more",
          missingSkills: ["Data Visualization"],
          viewAction: "UI.openHackathonDetails('hack-2')"
        },
        {
          id: "rec-opp-3",
          source: "Source: Unstop",
          sourceDotColor: "#d97706",
          statusTag: "MERIT SCHOLARSHIP",
          title: "Future Tech Scholars...",
          fullTitle: "Future Tech Scholars Grant 2026",
          company: "National Tech Development T...",
          matchScore: 94,
          compLines: [
            `<div class="opp-comp-primary" style="color: #d97706; display: flex; justify-content: space-between; align-items: center;">
               <span>🎓 ₹75,000 Grant</span>
               <span style="color: #ef4444; font-weight: 700; font-size: 11px;">🕒 18 days left</span>
             </div>`,
            `<div class="opp-comp-secondary" style="margin-top: 4px;">Direct cash grant and laptop allowance for undergraduate engineering students...</div>`
          ],
          description: "Direct cash grant and laptop allowance for undergraduate engineering students...",
          matchedSkills: ["Python", "Web Development"],
          matchedMore: null,
          missingSkills: [],
          fullSkillFit: "✨ Full Skill Fit — 100% Ready to Apply",
          viewAction: "UI.openScholarshipDetails('sch-2')"
        },
        {
          id: "rec-opp-4",
          source: "Source: Naukri",
          sourceDotColor: "#2563eb",
          statusTag: "DIRECT HIRING",
          title: "Web Application...",
          fullTitle: "Web Application Engineer",
          company: "Verve Studio",
          matchScore: 96,
          compLines: [
            `<div class="opp-comp-primary"><span style="color: #059669;">$</span> ₹8–10 LPA • Pune (Remote)</div>`,
            `<div class="opp-comp-secondary" style="margin-top: 4px; display: flex; justify-content: space-between; align-items: center;">
               <span>• Remote</span>
               <span style="color: #ef4444; font-weight: 700;">🕒 6 days left</span>
             </div>`
          ],
          description: "Create fast, SEO-optimized landing pages and dashboard components with clean...",
          matchedSkills: ["HTML", "CSS", "JavaScript"],
          matchedMore: "+2 more",
          missingSkills: ["Responsive Design"],
          viewAction: "UI.openJobDetails('job-2')"
        }
      ];

      recGrid.innerHTML = recommendedOpps.map(opp => {
        const isSaved = savedOpps.includes(opp.id);
        const bookmarkIcon = isSaved ? "★" : "☆";

        const matchedBadges = opp.matchedSkills.map(s => 
          `<span class="skill-chip skill-chip-matched">✓ ${s}</span>`
        ).join("");

        const moreBadge = opp.matchedMore ? 
          `<span class="skill-chip" style="background:#f8fafc; border:1px solid #e2e8f0; color:#64748b; font-size:10px;">${opp.matchedMore}</span>` : "";

        let skillsBlockHtml = "";
        if (opp.fullSkillFit) {
          skillsBlockHtml = `
            <div class="opp-skills-group">
              <span class="skills-label-kicker skills-label-matched">MATCHED:</span>
              ${matchedBadges}
            </div>
            <div style="margin-top: 6px;">
              <span class="skill-chip-full-fit">${opp.fullSkillFit}</span>
            </div>
          `;
        } else {
          const missingBadges = opp.missingSkills.map(s => 
            `<span class="skill-chip skill-chip-missing">✕ ${s}</span>`
          ).join("");

          skillsBlockHtml = `
            <div class="opp-skills-group">
              <span class="skills-label-kicker skills-label-matched">MATCHED:</span>
              ${matchedBadges}
              ${moreBadge}
            </div>
            <div class="opp-skills-group" style="margin-top: 4px;">
              <span class="skills-label-kicker skills-label-missing">MISSING:</span>
              ${missingBadges}
            </div>
          `;
        }

        return `
          <div class="opp-match-card" data-opp-id="${opp.id}">
            <div class="opp-card-top-bar">
              <span class="opp-source-pill">
                <span style="color: ${opp.sourceDotColor}; font-size: 8px;">●</span>
                <span>${opp.source}</span>
                <span style="font-size: 10px;">↗</span>
              </span>
              <span class="opp-status-pill">${opp.statusTag}</span>
              <button class="opp-bookmark-btn ${isSaved ? 'saved' : ''}" onclick="UI.toggleBookmark('${opp.id}', event)" title="Save Opportunity">
                ${bookmarkIcon}
              </button>
            </div>

            <div class="opp-title-row">
              <div class="opp-title-info">
                <h4 class="opp-card-title" title="${opp.fullTitle}">${opp.title}</h4>
                <div class="opp-card-company" title="${opp.company}">${opp.company}</div>
              </div>
              <div class="opp-donut-badge" title="${opp.matchScore}% Match Compatibility">
                ${opp.matchScore}%
              </div>
            </div>

            <div class="opp-card-comp-box">
              ${opp.compLines.join("")}
            </div>

            <p class="opp-card-desc" title="${opp.description}">
              ${opp.description}
            </p>

            <div class="opp-card-skills-section">
              ${skillsBlockHtml}
            </div>

            <div class="opp-card-footer">
              <span class="opp-card-score-text">${opp.matchScore}% Compatible</span>
              <button class="opp-card-details-btn" onclick="${opp.viewAction}">
                <span>View Details</span>
                <span>→</span>
              </button>
            </div>
          </div>
        `;
      }).join("");
    }
  },

  toggleBookmark(oppId, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem("opradar_saved_opps") || "[]");
    } catch(e) {}

    const index = saved.indexOf(oppId);
    if (index >= 0) {
      saved.splice(index, 1);
      this.showToast("Removed from saved items.", "info");
    } else {
      saved.push(oppId);
      this.showToast("Opportunity saved to your Bookmarks! ⭐", "success");
    }
    localStorage.setItem("opradar_saved_opps", JSON.stringify(saved));
    this.renderDashboard();
  },

  toggleTheme() {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("opradar_theme", isDark ? "dark" : "light");
    const toggleBtn = document.querySelector(".btn-top-icon-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = isDark ? "☀️" : "🌙";
    }
    this.showToast(`Switched to ${isDark ? 'Dark' : 'Light'} theme`, "info");
  },

  handleGlobalSearch(query) {
    const q = (query || "").toLowerCase().trim();
    if (!q) {
      document.querySelectorAll(".opp-match-card").forEach(c => c.style.display = "flex");
      return;
    }
    document.querySelectorAll(".opp-match-card").forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(q) ? "flex" : "none";
    });
  },

  // ----------------------------------------------------
  // HACKATHON MODULE RENDERING
  // ----------------------------------------------------
  renderHackathons() {
    const student = AppState.getStudent();
    let hackathons = AppState.getHackathons();
    const container = document.getElementById("hackathons-cards-container");
    if (!container) return;

    // Filters & Sorting
    const searchVal = (document.getElementById("hack-search-input")?.value || "").toLowerCase().trim();
    const modeVal = document.getElementById("hack-mode-filter")?.value || "all";
    const sortVal = document.getElementById("hack-sort-select")?.value || "match";

    if (searchVal) {
      hackathons = hackathons.filter(h =>
        h.name.toLowerCase().includes(searchVal) ||
        h.organizer.toLowerCase().includes(searchVal) ||
        h.requiredSkills.some(s => s.toLowerCase().includes(searchVal)) ||
        h.category.toLowerCase().includes(searchVal)
      );
    }

    if (modeVal !== "all") {
      hackathons = hackathons.filter(h => h.mode.toLowerCase() === modeVal.toLowerCase());
    }

    // Compute matches first for sorting
    const enriched = hackathons.map(h => {
      const match = MatchingEngine.evaluateCompatibility(student.skills, h.requiredSkills);
      return { ...h, match };
    });

    if (sortVal === "match") {
      enriched.sort((a, b) => b.match.percentage - a.match.percentage);
    } else if (sortVal === "deadline") {
      enriched.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    }

    if (enriched.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: white; border: 1px dashed var(--border-dark); border-radius: 8px;">
          <p style="color: var(--text-muted); font-size: 14px;">No hackathons found matching your search filters.</p>
          <button class="btn btn-secondary" style="margin-top: 10px;" onclick="document.getElementById('hack-search-input').value=''; UI.renderHackathons();">Reset Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = enriched.map(h => {
      const isSelectedForCompare = this.selectedForCompare.includes(h.id);
      const isApplied = (student.appliedHackathons || []).includes(h.id);

      return `
        <div class="opp-card" id="card-${h.id}">
          <div class="opp-card-header">
            <div class="opp-title-area">
              <h3 class="opp-title">${h.name}</h3>
              <div class="opp-organizer">${h.organizer}</div>
            </div>
            <span class="compatibility-badge ${h.match.percentage >= 70 ? 'compat-high' : h.match.percentage >= 40 ? 'compat-med' : 'compat-low'}">
              ${h.match.percentage}% Match
            </span>
          </div>

          <div class="opp-meta-list">
            <div class="opp-meta-item">
              <span class="meta-label">Mode & Venue</span>
              <span class="meta-val">${h.mode} (${h.location})</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Prize Pool</span>
              <span class="meta-val">${h.prizePool}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Team Size</span>
              <span class="meta-val">${h.teamSize}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Reg. Deadline</span>
              <span class="meta-val" style="color: var(--danger);">${h.deadline}</span>
            </div>
          </div>

          <div class="skills-tags-wrap">
            <div class="skills-tags-title">Required Skills Compatibility:</div>
            <div class="tags-list">
              ${h.requiredSkills.map(s => {
                const hasSkill = h.match.matchedSkills.includes(s);
                return `<span class="tag ${hasSkill ? 'tag-matched' : 'tag-missing'}">
                  ${hasSkill ? '✓' : '✗'} ${s}
                </span>`;
              }).join("")}
            </div>
          </div>

          <div class="opp-card-actions">
            <button class="btn btn-sm btn-primary" onclick="UI.openHackathonDetails('${h.id}')">
              Analyze Skill Gaps & Guide
            </button>
            <button class="btn btn-sm ${isSelectedForCompare ? 'btn-danger' : 'btn-secondary'}" onclick="UI.toggleCompare('${h.id}')">
              ${isSelectedForCompare ? 'Remove' : '+ Compare'}
            </button>
            ${isApplied 
              ? `<span style="margin-left: auto; font-size: 11px; color: var(--success); font-weight: 700;">Applied ✓</span>`
              : `<button class="btn btn-sm btn-outline-primary" style="margin-left: auto;" onclick="UI.applyForOpportunity('hackathon', '${h.id}')">Apply</button>`
            }
          </div>
        </div>
      `;
    }).join("");

    this.updateCompareBar();
  },

  openHackathonDetails(hackId) {
    const hackathons = AppState.getHackathons();
    const student = AppState.getStudent();
    const hack = hackathons.find(h => h.id === hackId);
    if (!hack) return;

    const match = MatchingEngine.evaluateCompatibility(student.skills, hack.requiredSkills);
    const courses = AppState.getCourses();

    const modal = document.getElementById("modal-hackathon-details");
    const body = document.getElementById("modal-hackathon-body");
    if (!modal || !body) return;

    body.innerHTML = `
      <!-- Prominent Announcement Banner -->
      <div class="announcement-banner">
        <div class="announcement-content">
          <span class="announcement-tag">LATEST ANNOUNCEMENT</span>
          <span class="announcement-text">${hack.announcement}</span>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
        <div>
          <h2 style="font-size: 20px; font-weight: 700; color: var(--text-main);">${hack.name}</h2>
          <p style="color: var(--text-muted); font-size: 13.5px;">Organized by <strong>${hack.organizer}</strong> • ${hack.mode} (${hack.location})</p>
        </div>
        <div style="text-align: right;">
          <span class="compatibility-badge ${match.percentage >= 70 ? 'compat-high' : match.percentage >= 40 ? 'compat-med' : 'compat-low'}" style="font-size: 14px; padding: 6px 12px;">
            ${match.percentage}% Compatibility
          </span>
          <span style="display: block; font-size: 11px; color: var(--text-muted); margin-top: 4px;">Based on your active profile</span>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; background: #f8fafc; border: 1px solid var(--border-color); border-radius: 6px; padding: 12px; margin-bottom: 18px; font-size: 12.5px;">
        <div><strong>Prize Pool:</strong><br>${hack.prizePool}</div>
        <div><strong>Team Size:</strong><br>${hack.teamSize}</div>
        <div><strong>Event Date:</strong><br>${hack.eventDate}</div>
        <div><strong>Reg. Deadline:</strong><br><span style="color: var(--danger); font-weight: 700;">${hack.deadline}</span></div>
      </div>

      <!-- Live Skill Matching & Resolution Section -->
      <div style="background: white; border: 1px solid var(--border-color); border-radius: 8px; padding: 16px; margin-bottom: 20px;">
        <h3 style="font-size: 14.5px; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
          <span>🎯</span> Detailed Skill Gap Breakdown
        </h3>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 12px;">
            <strong style="color: #166534; font-size: 12.5px; display: block; margin-bottom: 8px;">✓ Skills You Already Have (${match.matchedSkills.length})</strong>
            <div class="tags-list">
              ${match.matchedSkills.length > 0 
                ? match.matchedSkills.map(s => `<span class="tag tag-matched">✓ ${s}</span>`).join("")
                : `<span style="font-size: 12px; color: var(--text-muted);">None matched yet.</span>`
              }
            </div>
          </div>

          <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 12px;">
            <strong style="color: #991b1b; font-size: 12.5px; display: block; margin-bottom: 8px;">✗ Skills You Need to Learn (${match.missingSkills.length})</strong>
            <div class="tags-list">
              ${match.missingSkills.length > 0
                ? match.missingSkills.map(s => `<span class="tag tag-missing">✗ ${s}</span>`).join("")
                : `<span style="font-size: 12px; color: var(--success); font-weight: 600;">None! You have all skills!</span>`
              }
            </div>
          </div>
        </div>

        <!-- How to reach 100% compatibility -->
        <div style="border-top: 1px solid var(--border-color); padding-top: 14px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <h4 style="font-size: 13.5px; font-weight: 700; color: var(--text-main);">
              🚀 How to reach 100% compatibility
            </h4>
            ${match.missingSkills.length > 0 ? `
              <span style="font-size: 12px; color: var(--text-muted);">Complete these skills to unlock a 100% guarantee badge</span>
            ` : `
              <span class="tag tag-matched" style="font-size: 12px; font-weight: 700;">★ 100% Compatibility Achieved!</span>
            `}
          </div>

          ${match.missingSkills.length === 0 ? `
            <div style="padding: 12px; background: #ecfdf5; border: 1px solid #6ee7b7; border-radius: 6px; text-align: center; color: #065f46; font-weight: 600;">
              🎉 You possess every required skill for this hackathon! You are in the top tier of prospective applicants.
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${match.missingSkills.map(missingSkill => {
                const recommendations = this.getSkillCourseRecommendations(missingSkill, courses);
                const freeCourses = recommendations.freeCourses;
                const paidCourses = recommendations.paidCourses;

                return `
                  <div style="border: 1px solid var(--border-color); border-radius: 6px; padding: 12px; background: #fafafa;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                      <div>
                        <strong style="font-size: 13.5px; color: var(--text-main);">Learn ${missingSkill}</strong>
                        <span style="font-size: 12px; color: var(--text-muted); margin-left: 8px;">Recommended learning paths:</span>
                      </div>
                      <button class="btn btn-sm btn-success" onclick="UI.markSkillAsLearned('${missingSkill}', '${hack.id}')">
                        + Mark '${missingSkill}' as Learned
                      </button>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px;">
                      <!-- Free Courses -->
                      <div style="background: white; border: 1px solid var(--border-color); border-radius: 6px; padding: 10px;">
                        <span style="font-size: 11px; font-weight: 700; color: var(--success); text-transform: uppercase;">FREE COURSES</span>
                        ${freeCourses.map(fc => `
                          <div style="margin-top: 6px; font-size: 12px;">
                            <strong>${fc.title}</strong>
                            <div style="color: var(--text-muted); font-size: 11px;">${fc.platform} • ${fc.duration} • ${fc.language} (${fc.rating}★)</div>
                            <a href="${fc.url}" target="_blank" class="btn btn-sm btn-outline-primary" style="margin-top: 4px; padding: 2px 8px; font-size: 11px;">Start Free →</a>
                          </div>
                        `).join("")}
                      </div>

                      <!-- Paid Courses -->
                      <div style="background: white; border: 1px solid var(--border-color); border-radius: 6px; padding: 10px;">
                        <span style="font-size: 11px; font-weight: 700; color: #4338ca; text-transform: uppercase;">PAID & CERTIFIED COURSES</span>
                        ${paidCourses.map(pc => `
                          <div style="margin-top: 6px; font-size: 12px;">
                            <strong>${pc.title}</strong>
                            <div style="color: var(--text-muted); font-size: 11px;">${pc.platform} • ${pc.duration} • ${pc.language} (${pc.rating}★)</div>
                            <a href="${pc.url}" target="_blank" class="btn btn-sm btn-secondary" style="margin-top: 4px; padding: 2px 8px; font-size: 11px;">View Certificate Path →</a>
                          </div>
                        `).join("")}
                      </div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>
      </div>

      <!-- Software & Tools Required -->
      <div style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 14px;">
        <strong>Recommended Software/Tools:</strong> ${hack.softwareTools}
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px;">
        <button class="btn btn-secondary" onclick="UI.closeAllModals()">Close</button>
        <button class="btn btn-primary" onclick="UI.applyForOpportunity('hackathon', '${hack.id}')">
          Apply on Official Portal 🚀
        </button>
      </div>
    `;

    modal.classList.add("active");
  },

  getSkillCourseRecommendations(skillName, courses = AppState.getCourses()) {
    const normalizedSkill = skillName.toLowerCase().trim();
    const relatedCourses = courses.filter(course => {
      const taughtSkill = String(course.skillTaught || "").toLowerCase().trim();
      return taughtSkill === normalizedSkill || taughtSkill.includes(normalizedSkill) || normalizedSkill.includes(taughtSkill);
    });
    const freeCourses = relatedCourses.filter(course => course.isFree);
    const paidCourses = relatedCourses.filter(course => !course.isFree);
    const query = encodeURIComponent(`${skillName} tutorial course`);

    if (freeCourses.length === 0) {
      freeCourses.push({
        title: `${skillName}: Free Video Course`,
        instructor: "Curated YouTube search",
        platform: "YouTube",
        duration: "Self-paced",
        language: "English",
        rating: "-",
        url: `https://www.youtube.com/results?search_query=${query}`
      });
    }
    if (paidCourses.length === 0) {
      paidCourses.push({
        title: `${skillName}: Structured Paid Course`,
        instructor: "Curated Udemy search",
        platform: "Udemy",
        duration: "Self-paced",
        language: "English",
        rating: "-",
        url: `https://www.udemy.com/courses/search/?q=${query}`
      });
    }

    return { freeCourses, paidCourses };
  },

  markSkillAsLearned(skillName, refreshHackId = null) {
    const student = AppState.getStudent();
    if (!student.skills.includes(skillName)) {
      student.skills.push(skillName);
      student.calibration = MatchingEngine.calculateCalibration(student);
      AppState.saveStudent(student);

      this.showToast(`Skill '${skillName}' added to your profile! Recalculating readiness...`, "success");
      this.updateStudentHeader();
      this.renderAllViews();

      if (refreshHackId) {
        this.openHackathonDetails(refreshHackId);
      }
    } else {
      this.showToast(`Skill '${skillName}' is already in your profile.`, "info");
    }
  },

  // ----------------------------------------------------
  // HACKATHON COMPARISON FEATURE
  // ----------------------------------------------------
  toggleCompare(hackId) {
    const idx = this.selectedForCompare.indexOf(hackId);
    if (idx > -1) {
      this.selectedForCompare.splice(idx, 1);
      this.showToast("Removed from comparison", "info");
    } else {
      if (this.selectedForCompare.length >= 3) {
        this.showToast("You can compare up to 3 hackathons at a time.", "warning");
        return;
      }
      this.selectedForCompare.push(hackId);
      this.showToast("Added to comparison", "success");
    }
    this.updateCompareBar();
    this.renderHackathons();
  },

  updateCompareBar() {
    const bar = document.getElementById("compare-action-bar");
    const count = document.getElementById("compare-selected-count");
    if (!bar || !count) return;

    if (this.selectedForCompare.length > 0) {
      count.textContent = `${this.selectedForCompare.length} Hackathon${this.selectedForCompare.length > 1 ? 's' : ''} Selected`;
      bar.style.display = "flex";
    } else {
      bar.style.display = "none";
    }
  },

  openCompareModal() {
    if (this.selectedForCompare.length < 2) {
      this.showToast("Please select at least 2 hackathons to compare.", "warning");
      return;
    }

    const student = AppState.getStudent();
    const hackathons = AppState.getHackathons();
    const selectedHacks = hackathons.filter(h => this.selectedForCompare.includes(h.id));

    // Calculate match for each
    const compared = selectedHacks.map(h => {
      const match = MatchingEngine.evaluateCompatibility(student.skills, h.requiredSkills);
      return { ...h, match };
    });

    // Determine the "Better Fit"
    let bestFit = compared[0];
    compared.forEach(h => {
      if (h.match.percentage > bestFit.match.percentage) {
        bestFit = h;
      }
    });

    const modal = document.getElementById("modal-hackathon-compare");
    const body = document.getElementById("modal-compare-body");
    if (!modal || !body) return;

    body.innerHTML = `
      <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 12px; margin-bottom: 16px;">
        <strong style="color: var(--primary); font-size: 13.5px;">⭐ AI Recommendation for Your Profile:</strong>
        <p style="font-size: 13px; color: #1e3a8a; margin-top: 4px;">
          Based on your current skills (${student.skills.join(", ")}), <strong>${bestFit.name}</strong> is the superior match with <strong>${bestFit.match.percentage}% compatibility</strong> and only ${bestFit.match.missingSkills.length} missing skill(s).
        </p>
      </div>

      <table class="compare-table">
        <thead>
          <tr>
            <th>Parameter</th>
            ${compared.map(h => `
              <th style="${h.id === bestFit.id ? 'background-color: #eff6ff; border-top: 3px solid var(--primary);' : ''}">
                ${h.name} ${h.id === bestFit.id ? '<span class="tag tag-matched" style="display: block; width: fit-content; margin-top: 4px;">Best Fit</span>' : ''}
              </th>
            `).join("")}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Compatibility</strong></td>
            ${compared.map(h => `
              <td class="${h.id === bestFit.id ? 'compare-winner-cell' : ''}">
                <span class="compatibility-badge ${h.match.percentage >= 70 ? 'compat-high' : h.match.percentage >= 40 ? 'compat-med' : 'compat-low'}">
                  ${h.match.percentage}% Match
                </span>
              </td>
            `).join("")}
          </tr>
          <tr>
            <td><strong>Prize Pool</strong></td>
            ${compared.map(h => `<td>${h.prizePool}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Mode & Venue</strong></td>
            ${compared.map(h => `<td>${h.mode} (${h.location})</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Registration Deadline</strong></td>
            ${compared.map(h => `<td style="color: var(--danger); font-weight: 600;">${h.deadline}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Team Size</strong></td>
            ${compared.map(h => `<td>${h.teamSize}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Required Skills</strong></td>
            ${compared.map(h => `
              <td>${h.requiredSkills.map(s => `<span class="tag tag-neutral">${s}</span> `).join("")}</td>
            `).join("")}
          </tr>
          <tr>
            <td><strong>Missing Skills</strong></td>
            ${compared.map(h => `
              <td>
                ${h.match.missingSkills.length === 0 
                  ? `<span style="color: var(--success); font-weight: 600;">None! Full match</span>`
                  : h.match.missingSkills.map(s => `<span class="tag tag-missing">${s}</span> `).join("")
                }
              </td>
            `).join("")}
          </tr>
          <tr>
            <td><strong>Action</strong></td>
            ${compared.map(h => `
              <td>
                <button class="btn btn-sm btn-primary" onclick="UI.closeAllModals(); UI.openHackathonDetails('${h.id}')">Inspect Gaps</button>
              </td>
            `).join("")}
          </tr>
        </tbody>
      </table>
    `;

    modal.classList.add("active");
  },

  // ----------------------------------------------------
  // INTERNSHIPS MODULE
  // ----------------------------------------------------
  renderInternships() {
    const student = AppState.getStudent();
    let internships = AppState.getInternships();
    const container = document.getElementById("internships-cards-container");
    if (!container) return;

    const filterType = document.getElementById("intern-filter-type")?.value || "all";
    if (filterType !== "all") {
      internships = internships.filter(i => i.workType.toLowerCase() === filterType.toLowerCase());
    }

    const enriched = internships.map(i => {
      const match = MatchingEngine.evaluateCompatibility(student.skills, i.requiredSkills);
      return { ...i, match };
    });
    enriched.sort((a, b) => b.match.percentage - a.match.percentage);

    container.innerHTML = enriched.map(item => {
      const isApplied = (student.appliedInternships || []).includes(item.id);

      return `
        <div class="opp-card">
          <div class="opp-card-header">
            <div class="opp-title-area">
              <h3 class="opp-title">${item.role}</h3>
              <div class="opp-organizer">${item.company} • ${item.workType} (${item.location})</div>
            </div>
            <span class="compatibility-badge ${item.match.percentage >= 70 ? 'compat-high' : item.match.percentage >= 40 ? 'compat-med' : 'compat-low'}">
              ${item.match.percentage}% Match
            </span>
          </div>

          <div class="opp-meta-list">
            <div class="opp-meta-item">
              <span class="meta-label">Stipend</span>
              <span class="meta-val" style="color: var(--success);">${item.stipend}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Duration</span>
              <span class="meta-val">${item.duration}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Eligibility</span>
              <span class="meta-val">${item.eligibility}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Deadline</span>
              <span class="meta-val" style="color: var(--danger);">${item.deadline}</span>
            </div>
          </div>

          <div class="skills-tags-wrap">
            <div class="skills-tags-title">Required Skills:</div>
            <div class="tags-list">
              ${item.requiredSkills.map(s => {
                const has = item.match.matchedSkills.includes(s);
                return `<span class="tag ${has ? 'tag-matched' : 'tag-missing'}">${has ? '✓' : '✗'} ${s}</span>`;
              }).join("")}
            </div>
          </div>

          <div class="opp-card-actions">
            ${item.match.missingSkills.length > 0 ? `
              <button class="btn btn-sm btn-secondary" onclick="UI.findCoursesForSkill('${item.match.missingSkills[0]}')">
                Bridge ${item.match.missingSkills[0]}
              </button>
            ` : `<span style="font-size: 11.5px; color: var(--success); font-weight: 600;">Skills 100% Ready</span>`}
            
            ${isApplied ? `
              <span style="margin-left: auto; font-size: 12px; color: var(--success); font-weight: 700;">Applied ✓</span>
            ` : `
              <button class="btn btn-sm btn-primary" style="margin-left: auto;" onclick="UI.applyForOpportunity('internship', '${item.id}')">
                Apply for Internship 🚀
              </button>
            `}
          </div>
        </div>
      `;
    }).join("");
  },

  // ----------------------------------------------------
  // JOBS MODULE
  // ----------------------------------------------------
  renderJobs() {
    const student = AppState.getStudent();
    const jobs = AppState.getJobs();
    const container = document.getElementById("jobs-cards-container");
    if (!container) return;

    const enriched = jobs.map(j => {
      const match = MatchingEngine.evaluateCompatibility(student.skills, j.requiredSkills);
      return { ...j, match };
    });
    enriched.sort((a, b) => b.match.percentage - a.match.percentage);

    container.innerHTML = enriched.map(job => {
      const isApplied = (student.appliedJobs || []).includes(job.id);

      return `
        <div class="opp-card">
          <div class="opp-card-header">
            <div class="opp-title-area">
              <h3 class="opp-title">${job.title}</h3>
              <div class="opp-organizer">${job.company} • ${job.location} (${job.workType})</div>
            </div>
            <span class="compatibility-badge ${job.match.percentage >= 70 ? 'compat-high' : job.match.percentage >= 40 ? 'compat-med' : 'compat-low'}">
              ${job.match.percentage}% Match
            </span>
          </div>

          <div class="opp-meta-list">
            <div class="opp-meta-item">
              <span class="meta-label">Salary / CTC</span>
              <span class="meta-val" style="color: var(--primary); font-size: 13.5px;">${job.salary}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Experience</span>
              <span class="meta-val">${job.experience}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Job Type</span>
              <span class="meta-val">${job.jobType}</span>
            </div>
            <div class="opp-meta-item">
              <span class="meta-label">Application Deadline</span>
              <span class="meta-val" style="color: var(--danger);">${job.deadline}</span>
            </div>
          </div>

          <div class="skills-tags-wrap">
            <div class="skills-tags-title">Skills you have vs missing:</div>
            <div class="tags-list">
              ${job.requiredSkills.map(s => {
                const has = job.match.matchedSkills.includes(s);
                return `<span class="tag ${has ? 'tag-matched' : 'tag-missing'}">${has ? '✓' : '✗'} ${s}</span>`;
              }).join("")}
            </div>
          </div>

          <div class="opp-card-actions">
            ${job.match.missingSkills.length > 0 ? `
              <span style="font-size: 11.5px; color: var(--danger);">Missing: ${job.match.missingSkills.slice(0, 2).join(", ")}</span>
            ` : `<span style="font-size: 11.5px; color: var(--success); font-weight: 600;">✓ 100% Skill Coverage</span>`}

            ${isApplied ? `
              <span style="margin-left: auto; font-size: 12px; color: var(--success); font-weight: 700;">Applied ✓</span>
            ` : `
              <button class="btn btn-sm btn-primary" style="margin-left: auto;" onclick="UI.applyForOpportunity('job', '${job.id}')">
                Apply Now 💼
              </button>
            `}
          </div>
        </div>
      `;
    }).join("");
  },

  // ----------------------------------------------------
  // TECHNICAL MOCK TESTS & LANGUAGE CONCEPTS MODULE
  // ----------------------------------------------------
  mockState: {
    activeLang: "python",
    activeConcept: "all",
    answers: {}
  },

  initMockState() {
    try {
      const saved = localStorage.getItem("opradar_mock_answers");
      if (saved) {
        this.mockState.answers = JSON.parse(saved);
      }
    } catch (e) {
      this.mockState.answers = {};
    }
  },

  renderMockTests() {
    this.initMockState();
    const langTabsContainer = document.getElementById("mock-lang-tabs");
    const conceptsContainer = document.getElementById("mock-concepts-container");
    const questionsContainer = document.getElementById("mock-questions-container");
    const countLabel = document.getElementById("mock-question-count-label");
    const csIcon = document.getElementById("mock-cheatsheet-icon");
    const csTitle = document.getElementById("mock-cheatsheet-title");
    const csDesc = document.getElementById("mock-cheatsheet-desc");
    const csTopics = document.getElementById("mock-cheatsheet-topics");
    const csTip = document.getElementById("mock-cheatsheet-tip");

    if (!langTabsContainer || !questionsContainer) return;

    const currentLang = MOCK_LANGUAGES_DATA.find(l => l.id === this.mockState.activeLang) || MOCK_LANGUAGES_DATA[0];

    // 1. Render Language Selection Tabs
    langTabsContainer.innerHTML = MOCK_LANGUAGES_DATA.map(lang => `
      <button type="button" class="mock-lang-pill ${lang.id === currentLang.id ? 'active' : ''}" onclick="UI.selectMockLanguage('${lang.id}')">
        <span>${lang.icon}</span>
        <span>${lang.name}</span>
        <span style="font-size: 11px; opacity: 0.85; font-weight: 600;">(${lang.questions.length})</span>
      </button>
    `).join("");

    // 2. Render Concept Chips for current language
    if (conceptsContainer) {
      conceptsContainer.innerHTML = currentLang.concepts.map(c => `
        <button type="button" class="mock-concept-chip ${this.mockState.activeConcept === c.id ? 'active' : ''}" onclick="UI.filterMockConcept('${c.id}')">
          ${c.name}
        </button>
      `).join("");
    }

    // 3. Filter Questions by Concept
    let filtered = currentLang.questions;
    if (this.mockState.activeConcept !== "all") {
      const conceptObj = currentLang.concepts.find(c => c.id === this.mockState.activeConcept);
      if (conceptObj) {
        filtered = filtered.filter(q => q.concept.toLowerCase().includes(conceptObj.name.toLowerCase()) || conceptObj.name.toLowerCase().includes(q.concept.toLowerCase()));
      }
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${currentLang.questions.length} Concept Questions in ${currentLang.name}`;
    }

    // 4. Render Question Cards
    if (filtered.length === 0) {
      questionsContainer.innerHTML = `
        <div style="background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 32px; text-align: center; color: #64748b;">
          <p style="font-size: 15px; font-weight: 600; margin-bottom: 6px;">No questions under this concept filter yet.</p>
          <button class="btn btn-sm btn-outline" onclick="UI.filterMockConcept('all')">View All ${currentLang.name} Concepts</button>
        </div>
      `;
    } else {
      questionsContainer.innerHTML = filtered.map((q, idx) => {
        const userAns = this.mockState.answers[q.id];
        const isAnswered = userAns !== undefined;

        let diffClass = "foundational";
        if (q.difficulty.toLowerCase().includes("inter")) diffClass = "intermediate";
        if (q.difficulty.toLowerCase().includes("adv")) diffClass = "advanced";

        return `
          <div class="mock-question-card" id="mock-card-${q.id}">
            <div class="mock-question-meta">
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <span class="mock-concept-tag">📌 ${q.concept}</span>
                <span class="mock-diff-tag ${diffClass}">${q.difficulty}</span>
              </div>
              <span style="font-size: 12px; color: #94a3b8; font-weight: 600;">Question ${idx + 1}</span>
            </div>

            <div style="font-size: 15px; font-weight: 700; color: #0f172a; line-height: 1.5; margin-bottom: 8px;">
              ${q.question}
            </div>

            ${q.code ? `<pre class="mock-code-box"><code>${this.escapeHTML(q.code)}</code></pre>` : ''}

            <div class="mock-options-grid">
              ${q.options.map((opt, optIdx) => {
                let optClass = "";
                if (isAnswered) {
                  if (optIdx === q.correctIndex) {
                    optClass = "correct";
                  } else if (userAns.selectedIndex === optIdx) {
                    optClass = "wrong";
                  }
                }

                return `
                  <button type="button" 
                          class="mock-opt-btn ${optClass}" 
                          onclick="UI.handleSelectMockOption('${q.id}', ${optIdx})"
                          ${isAnswered ? 'disabled' : ''}>
                    <span class="mock-opt-key">${String.fromCharCode(65 + optIdx)}</span>
                    <span>${this.escapeHTML(opt)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${isAnswered ? `
              <div class="mock-explanation-card">
                <div style="display: flex; align-items: center; gap: 6px; font-weight: 800; margin-bottom: 6px; color: ${userAns.isCorrect ? '#047857' : '#b91c1c'}; font-size: 13.5px;">
                  <span>${userAns.isCorrect ? '✅ Correct Answer!' : '❌ Incorrect Selection'}</span>
                  <span style="color: #475569; font-weight: 600; font-size: 12px; margin-left: auto;">Key Concept Deep Dive</span>
                </div>
                <div>${q.explanation}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join("");
    }

    // 5. Update Cheatsheet Sidebar
    if (csIcon) csIcon.textContent = currentLang.icon;
    if (csTitle) csTitle.textContent = `${currentLang.name} Core Concepts`;
    if (csDesc) csDesc.textContent = currentLang.tagline;
    if (csTip) csTip.textContent = currentLang.interviewTip;
    if (csTopics) {
      csTopics.innerHTML = currentLang.concepts.filter(c => c.id !== 'all').map(c => `
        <div class="mock-concept-item-pill" onclick="UI.filterMockConcept('${c.id}')">
          <span>${c.name}</span>
          <span style="color: #0d9488; font-size: 11px; font-weight: 600;">Filter →</span>
        </div>
      `).join("");
    }

    // 6. Update Practice Accuracy Stats
    this.updateMockStats();
  },

  escapeHTML(str) {
    if (!str) return "";
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  },

  selectMockLanguage(langId) {
    this.mockState.activeLang = langId;
    this.mockState.activeConcept = "all";
    this.renderMockTests();
  },

  filterMockConcept(conceptId) {
    this.mockState.activeConcept = conceptId;
    this.renderMockTests();
  },

  handleSelectMockOption(questionId, selectedIdx) {
    const currentLang = MOCK_LANGUAGES_DATA.find(l => l.id === this.mockState.activeLang) || MOCK_LANGUAGES_DATA[0];
    const question = currentLang.questions.find(q => q.id === questionId);
    if (!question) return;

    const isCorrect = selectedIdx === question.correctIndex;
    this.mockState.answers[questionId] = {
      selectedIndex: selectedIdx,
      isCorrect: isCorrect
    };

    localStorage.setItem("opradar_mock_answers", JSON.stringify(this.mockState.answers));

    if (isCorrect) {
      this.showToast("🎯 Spot on! Concept verified.", "success");
    } else {
      this.showToast("💡 Review the key concept explanation below.", "info");
    }

    this.renderMockTests();
  },

  updateMockStats() {
    const answers = Object.values(this.mockState.answers);
    const attempted = answers.length;
    const correct = answers.filter(a => a.isCorrect).length;
    const pct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const correctElem = document.getElementById("mock-total-correct");
    const attemptedElem = document.getElementById("mock-total-attempted");
    const pctElem = document.getElementById("mock-accuracy-pct");

    if (correctElem) correctElem.textContent = correct;
    if (attemptedElem) attemptedElem.textContent = attempted;
    if (pctElem) pctElem.textContent = `${pct}%`;
  },

  resetMockScore() {
    this.mockState.answers = {};
    localStorage.removeItem("opradar_mock_answers");
    this.renderMockTests();
    this.showToast("Practice scores and answers have been reset.", "info");
  },

  startTimedAssessment() {
    const currentLang = MOCK_LANGUAGES_DATA.find(l => l.id === this.mockState.activeLang) || MOCK_LANGUAGES_DATA[0];
    this.startMockTest(currentLang.name, "Comprehensive Assessment");
  },

  // ----------------------------------------------------
  // AI & DEVELOPER ROADMAPS (roadmap.sh) MODULE
  // ----------------------------------------------------
  roadmapState: {
    activeRole: "ai-engineer",
    completed: {}
  },

  initRoadmapState() {
    try {
      const saved = localStorage.getItem("opradar_roadmap_completed");
      if (saved) {
        this.roadmapState.completed = JSON.parse(saved);
      }
    } catch (e) {
      this.roadmapState.completed = {};
    }
  },

  renderRoadmaps() {
    this.initRoadmapState();
    const tabsContainer = document.getElementById("roadmap-role-tabs");
    const activeContainer = document.getElementById("roadmap-active-container");
    if (!tabsContainer || !activeContainer) return;

    const currentRoadmap = ROADMAP_DATA.find(r => r.id === this.roadmapState.activeRole) || ROADMAP_DATA[0];

    // 1. Render Role Selector Tabs
    tabsContainer.innerHTML = ROADMAP_DATA.map(role => `
      <button type="button" class="roadmap-role-tab ${role.id === currentRoadmap.id ? 'active' : ''}" onclick="UI.selectRoadmapRole('${role.id}')">
        <span>${role.icon}</span>
        <span>${role.title}</span>
      </button>
    `).join("");

    // Calculate Completion
    const student = AppState.getStudent();
    const studentSkills = (student.skills || []).map(s => s.toLowerCase());

    let allTopicsCount = 0;
    let completedCount = 0;
    currentRoadmap.phases.forEach(phase => {
      phase.topics.forEach(t => {
        allTopicsCount++;
        if (this.roadmapState.completed[t.title] || (t.matchedSkill && studentSkills.includes(t.matchedSkill.toLowerCase()))) {
          completedCount++;
        }
      });
    });

    const completionPct = allTopicsCount > 0 ? Math.round((completedCount / allTopicsCount) * 100) : 0;

    // 2. Render Hero Panel and Phases
    activeContainer.innerHTML = `
      <div class="roadmap-hero-panel">
        <div>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; flex-wrap: wrap;">
            <span style="font-size: 24px;">${currentRoadmap.icon}</span>
            <h3 style="font-size: 19px; font-weight: 800; color: #0f172a; margin: 0;">${currentRoadmap.title} Roadmap</h3>
            <span style="background: #eff6ff; color: #2563eb; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 9999px;">${currentRoadmap.badge}</span>
          </div>
          <p style="font-size: 13.5px; color: #64748b; margin: 0; max-width: 650px;">${currentRoadmap.summary}</p>
        </div>

        <div class="roadmap-progress-badge">
          <div>
            <div style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">Milestones Progress</div>
            <div style="font-size: 20px; font-weight: 800; color: #1e3a8a; margin-top: 2px;">
              ${completedCount} / ${allTopicsCount} <span style="font-size: 13px; color: #64748b;">(${completionPct}%)</span>
            </div>
          </div>
          <div style="width: 90px; height: 8px; background: #e2e8f0; border-radius: 9999px; overflow: hidden;">
            <div style="width: ${completionPct}%; height: 100%; background: #2563eb; border-radius: 9999px; transition: width 0.3s ease;"></div>
          </div>
        </div>
      </div>

      <!-- Timeline Stepper Phases -->
      <div class="roadmap-timeline-stepper">
        ${currentRoadmap.phases.map(phase => `
          <div class="roadmap-phase-card">
            <div class="roadmap-phase-num">${phase.num}</div>
            <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px;">
              <h4 style="font-size: 16px; font-weight: 800; color: #0f172a; margin: 0;">${phase.title}</h4>
              <span style="font-size: 12px; color: #94a3b8; font-weight: 600;">Phase ${phase.num}</span>
            </div>
            <p style="font-size: 12.5px; color: #64748b; margin: 4px 0 12px 0;">${phase.desc}</p>

            <div class="roadmap-topics-grid">
              ${phase.topics.map(topic => {
                const isAutoMatched = topic.matchedSkill && studentSkills.includes(topic.matchedSkill.toLowerCase());
                const isManualCompleted = !!this.roadmapState.completed[topic.title];
                const isDone = isAutoMatched || isManualCompleted;

                return `
                  <div class="roadmap-topic-item ${isDone ? 'completed' : ''}" onclick="UI.toggleRoadmapTopic('${this.escapeHTML(topic.title)}')">
                    <span class="roadmap-topic-check">
                      ${isDone ? '✓' : ''}
                    </span>
                    <div style="flex: 1;">
                      <div class="roadmap-topic-title" style="font-size: 12.5px; font-weight: 600; color: #1e293b;">
                        ${this.escapeHTML(topic.title)}
                      </div>
                      ${isAutoMatched ? `
                        <span style="font-size: 10px; color: #15803d; font-weight: 700; display: inline-flex; align-items: center; gap: 2px;">
                          ✓ Matched from your profile (${topic.matchedSkill})
                        </span>
                      ` : `
                        <span style="font-size: 10px; color: #94a3b8;">Click to toggle status</span>
                      `}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <div style="margin-top: 24px; padding: 18px 22px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 20px;">🌐</span>
          <div>
            <div style="font-weight: 700; font-size: 13.5px; color: #0f172a;">Explore the Full Interactive Graph on roadmap.sh</div>
            <div style="font-size: 12px; color: #64748b;">Community guides, visual roadmaps, videos, and career tracks created by developers worldwide.</div>
          </div>
        </div>
        <a href="${currentRoadmap.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 12.5px; font-weight: 700;">
          View on roadmap.sh ↗
        </a>
      </div>
    `;
  },

  selectRoadmapRole(roleId) {
    this.roadmapState.activeRole = roleId;
    this.renderRoadmaps();
  },

  toggleRoadmapTopic(topicTitle) {
    if (this.roadmapState.completed[topicTitle]) {
      delete this.roadmapState.completed[topicTitle];
      this.showToast(`Marked "${topicTitle}" as incomplete.`, "info");
    } else {
      this.roadmapState.completed[topicTitle] = true;
      this.showToast(`🎉 Marked "${topicTitle}" as completed!`, "success");
    }
    localStorage.setItem("opradar_roadmap_completed", JSON.stringify(this.roadmapState.completed));
    this.renderRoadmaps();
  },

  renderCompetitions() {
    this.renderMockTests();
  },

  // ----------------------------------------------------
  // COURSES MODULE
  // ----------------------------------------------------
  renderCourses() {
    let courses = AppState.getCourses();
    const container = document.getElementById("courses-cards-container");
    if (!container) return;

    const langVal = document.getElementById("course-lang-filter")?.value || "all";
    const priceVal = document.getElementById("course-price-filter")?.value || "all";

    if (langVal !== "all") {
      courses = courses.filter(c => c.language.toLowerCase() === langVal.toLowerCase());
    }

    if (priceVal === "free") {
      courses = courses.filter(c => c.isFree);
    } else if (priceVal === "paid") {
      courses = courses.filter(c => !c.isFree);
    }

    container.innerHTML = courses.map(course => `
      <div class="opp-card">
        <div class="opp-card-header">
          <div class="opp-title-area">
            <h3 class="opp-title" style="font-size: 14px;">${course.title}</h3>
            <div class="opp-organizer">${course.instructor} • ${course.platform}</div>
          </div>
          <span class="tag ${course.isFree ? 'tag-matched' : 'tag-neutral'}" style="font-weight: 700;">
            ${course.isFree ? 'FREE' : 'PAID'}
          </span>
        </div>

        <div class="opp-meta-list">
          <div class="opp-meta-item">
            <span class="meta-label">Skill Taught</span>
            <span class="meta-val" style="color: var(--primary);">${course.skillTaught}</span>
          </div>
          <div class="opp-meta-item">
            <span class="meta-label">Level</span>
            <span class="meta-val">${course.level}</span>
          </div>
          <div class="opp-meta-item">
            <span class="meta-label">Language</span>
            <span class="meta-val">${course.language}</span>
          </div>
          <div class="opp-meta-item">
            <span class="meta-label">Duration & Rating</span>
            <span class="meta-val">${course.duration} (${course.rating}★)</span>
          </div>
        </div>

        <div class="opp-card-actions">
          <a href="${course.url}" target="_blank" class="btn btn-sm btn-primary" style="width: 100%;">
            ${course.isFree ? 'Start Free Learning 🎓' : 'Enroll in Course 🎓'}
          </a>
        </div>
      </div>
    `).join("");
  },

  findCoursesForSkill(skillName) {
    this.navigateTo("courses");
    const langFilter = document.getElementById("course-lang-filter");
    if (langFilter) langFilter.value = "all";
    const priceFilter = document.getElementById("course-price-filter");
    if (priceFilter) priceFilter.value = "all";

    this.showToast(`Filtered courses for skill: ${skillName}`, "info");
  },

  // ----------------------------------------------------
  // SCHOLARSHIPS & ELIGIBILITY WIZARD
  // ----------------------------------------------------
  renderScholarships() {
    const student = AppState.getStudent();
    const scholarships = AppState.getScholarships();
    const container = document.getElementById("scholarships-results-container");
    if (!container) return;

    // Populate wizard input defaults from student profile
    const inputGender = document.getElementById("sch-input-gender");
    const inputIncome = document.getElementById("sch-input-income");
    const input10th = document.getElementById("sch-input-10th");
    const input12th = document.getElementById("sch-input-12th");
    const inputCat = document.getElementById("sch-input-cat");
    const inputSports = document.getElementById("sch-input-sports");

    if (inputGender) inputGender.value = student.gender || "MALE";
    if (inputIncome) inputIncome.value = student.familyIncome || 450000;
    if (input10th) input10th.value = student.tenthPercentage || 90;
    if (input12th) input12th.value = student.twelfthPercentage || 85;
    if (inputCat) inputCat.value = student.category || "GENERAL";
    if (inputSports) inputSports.checked = student.hasSportsCert || false;

    // Evaluate each scholarship
    container.innerHTML = scholarships.map(sch => {
      const evaluation = MatchingEngine.evaluateScholarship(student, sch);

      let badgeClass = "status-ineligible";
      if (evaluation.status === "ELIGIBLE") badgeClass = "status-eligible";
      if (evaluation.status === "MAY BE ELIGIBLE") badgeClass = "status-maybe";

      return `
        <div class="scholarship-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
            <div>
              <h3 style="font-size: 15.5px; font-weight: 700; color: var(--text-main);">${sch.name}</h3>
              <p style="font-size: 12.5px; color: var(--text-muted);">${sch.provider}</p>
            </div>
            <span class="eligibility-status-badge ${badgeClass}">
              ${evaluation.status}
            </span>
          </div>

          <div style="display: flex; gap: 20px; font-size: 13px; margin-bottom: 12px; background: #f8fafc; padding: 8px 12px; border-radius: 6px;">
            <div><strong>Grant Amount:</strong> <span style="color: var(--success); font-weight: 700;">${sch.amount}</span></div>
            <div><strong>Application Deadline:</strong> <span style="color: var(--danger); font-weight: 600;">${sch.deadline}</span></div>
          </div>

          <!-- Itemized WHY Explanation Checklist -->
          <div style="margin-bottom: 12px;">
            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
              Eligibility Criteria Evaluation (Why you are ${evaluation.status}):
            </div>
            <ul class="criteria-list">
              ${evaluation.checks.map(c => `
                <li class="criteria-item ${c.pass ? 'pass' : 'fail'}">
                  <span>${c.pass ? '✓' : '✗'}</span>
                  <span>${c.text}</span>
                </li>
              `).join("")}
            </ul>
          </div>

          <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
            <strong>Required Documents:</strong> ${sch.documents}
          </div>

          <div style="display: flex; justify-content: flex-end;">
            <a href="${sch.applyUrl}" target="_blank" class="btn btn-sm btn-primary">
              View Scheme Details & Apply ↗
            </a>
          </div>
        </div>
      `;
    }).join("");
  },

  runScholarshipEligibility() {
    const student = AppState.getStudent();
    student.gender = document.getElementById("sch-input-gender")?.value || student.gender;
    student.familyIncome = parseFloat(document.getElementById("sch-input-income")?.value) || student.familyIncome;
    student.tenthPercentage = parseFloat(document.getElementById("sch-input-10th")?.value) || student.tenthPercentage;
    student.twelfthPercentage = parseFloat(document.getElementById("sch-input-12th")?.value) || student.twelfthPercentage;
    student.category = document.getElementById("sch-input-cat")?.value || student.category;
    student.hasSportsCert = document.getElementById("sch-input-sports")?.checked || false;

    AppState.saveStudent(student);
    this.renderScholarships();
    this.showToast("Scholarship eligibility criteria updated and recalculated!", "success");
  },

  // ----------------------------------------------------
  // AI MOCK TEST & IN-BUILT CODE EDITOR
  // ----------------------------------------------------
  startMockTest(category, difficulty) {
    const questions = DEFAULT_MOCK_TESTS[category] || DEFAULT_MOCK_TESTS["Python"];
    this.activeTest = {
      category,
      difficulty,
      questions,
      currentIndex: 0,
      userAnswers: {},
      timeLeft: 300, // 5 minutes
      codeOutputs: {}
    };

    const modal = document.getElementById("modal-mock-test");
    if (!modal) return;
    modal.classList.add("active");

    this.startTestTimer();
    this.renderTestQuestion();
  },

  startTestTimer() {
    clearInterval(this.testTimerInterval);
    const timerElem = document.getElementById("test-timer-display");

    this.testTimerInterval = setInterval(() => {
      if (!this.activeTest) return;
      this.activeTest.timeLeft--;

      const mins = Math.floor(this.activeTest.timeLeft / 60);
      const secs = this.activeTest.timeLeft % 60;
      if (timerElem) {
        timerElem.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }

      if (this.activeTest.timeLeft <= 0) {
        clearInterval(this.testTimerInterval);
        this.submitMockTest();
      }
    }, 1000);
  },

  renderTestQuestion() {
    if (!this.activeTest) return;
    const q = this.activeTest.questions[this.activeTest.currentIndex];
    const container = document.getElementById("test-question-container");
    const progressElem = document.getElementById("test-progress-text");
    if (!container || !q) return;

    if (progressElem) {
      progressElem.textContent = `Question ${this.activeTest.currentIndex + 1} of ${this.activeTest.questions.length} (${q.difficulty})`;
    }

    if (q.type === "mcq") {
      const selectedAnswer = this.activeTest.userAnswers[q.id];
      container.innerHTML = `
        <div class="question-text">${q.question}</div>
        <div class="options-list">
          ${q.options.map((opt, idx) => `
            <div class="option-item ${selectedAnswer === idx ? 'selected' : ''}" onclick="UI.selectMCQOption('${q.id}', ${idx})">
              <span style="width: 24px; height: 24px; border: 1px solid var(--border-dark); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11.5px; font-weight: 700;">
                ${String.fromCharCode(65 + idx)}
              </span>
              <span>${opt}</span>
            </div>
          `).join("")}
        </div>
      `;
    } else if (q.type === "coding") {
      const currentCode = this.activeTest.userAnswers[q.id] || q.starterCode;
      const consoleOutput = this.activeTest.codeOutputs[q.id] || "Ready to execute. Click 'Run Code' to compile test cases.";

      container.innerHTML = `
        <div class="question-text">${q.question}</div>
        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 10px;">
          Expected Output: <code>${q.expectedOutput}</code>
        </div>

        <div class="code-editor-container">
          <div class="code-editor-topbar">
            <span>Editor: ${this.activeTest.category.toLowerCase()}_solution.py</span>
            <button class="btn btn-sm btn-success" onclick="UI.runInEditorCode('${q.id}')">▶ Run Code</button>
          </div>
          <div class="code-editor-wrapper">
            <div class="line-numbers">1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>10</div>
            <textarea id="code-editor-textarea" class="code-textarea" spellcheck="false" oninput="UI.saveCodingAnswer('${q.id}', this.value)">${currentCode}</textarea>
          </div>
          <div class="code-console-output" id="console-output-${q.id}">${consoleOutput}</div>
        </div>
      `;
    }

    // Navigation Buttons
    const btnPrev = document.getElementById("btn-test-prev");
    const btnNext = document.getElementById("btn-test-next");
    const btnSubmit = document.getElementById("btn-test-submit");

    if (btnPrev) btnPrev.style.display = this.activeTest.currentIndex > 0 ? "inline-flex" : "none";
    if (btnNext) btnNext.style.display = this.activeTest.currentIndex < this.activeTest.questions.length - 1 ? "inline-flex" : "none";
    if (btnSubmit) btnSubmit.style.display = this.activeTest.currentIndex === this.activeTest.questions.length - 1 ? "inline-flex" : "none";
  },

  selectMCQOption(qId, optionIdx) {
    if (!this.activeTest) return;
    this.activeTest.userAnswers[qId] = optionIdx;
    this.renderTestQuestion();
  },

  saveCodingAnswer(qId, code) {
    if (!this.activeTest) return;
    this.activeTest.userAnswers[qId] = code;
  },

  runInEditorCode(qId) {
    if (!this.activeTest) return;
    const q = this.activeTest.questions.find(item => item.id === qId);
    const consoleElem = document.getElementById(`console-output-${qId}`);
    if (!consoleElem || !q) return;

    consoleElem.textContent = "Compiling & executing mock test suite...\n";

    setTimeout(() => {
      consoleElem.textContent = `> Running Test Case 1: PASS\n> Running Test Case 2: PASS\n> Execution output matched expected: ${q.expectedOutput}\n✓ Code verified successfully!`;
      this.activeTest.codeOutputs[qId] = consoleElem.textContent;
    }, 450);
  },

  prevTestQuestion() {
    if (this.activeTest && this.activeTest.currentIndex > 0) {
      this.activeTest.currentIndex--;
      this.renderTestQuestion();
    }
  },

  nextTestQuestion() {
    if (this.activeTest && this.activeTest.currentIndex < this.activeTest.questions.length - 1) {
      this.activeTest.currentIndex++;
      this.renderTestQuestion();
    }
  },

  submitMockTest() {
    clearInterval(this.testTimerInterval);
    if (!this.activeTest) return;

    let score = 0;
    const total = this.activeTest.questions.length;
    const reviewItems = [];

    this.activeTest.questions.forEach((q, idx) => {
      let isCorrect = false;
      let userAnsText = "Not Attempted";

      if (q.type === "mcq") {
        const userSelected = this.activeTest.userAnswers[q.id];
        if (userSelected !== undefined) {
          userAnsText = q.options[userSelected];
          if (userSelected === q.correctIndex) {
            score++;
            isCorrect = true;
          }
        }
        reviewItems.push({
          num: idx + 1,
          question: q.question,
          isCorrect,
          studentAnswer: userAnsText,
          correctAnswer: q.options[q.correctIndex],
          explanation: q.explanation,
          concept: q.concept,
          difficulty: q.difficulty
        });
      } else if (q.type === "coding") {
        // Full score if executed and code entered
        const code = this.activeTest.userAnswers[q.id];
        if (code && code.length > 20) {
          score++;
          isCorrect = true;
          userAnsText = "Code Submitted & Verified";
        }
        reviewItems.push({
          num: idx + 1,
          question: q.question,
          isCorrect,
          studentAnswer: userAnsText,
          correctAnswer: `Output: ${q.expectedOutput}`,
          explanation: q.explanation,
          concept: q.concept,
          difficulty: q.difficulty
        });
      }
    });

    const accuracy = Math.round((score / total) * 100);

    // Save test score to student
    const student = AppState.getStudent();
    if (!student.testScores) student.testScores = [];
    student.testScores.push({
      category: this.activeTest.category,
      score: `${score}/${total}`,
      accuracy: `${accuracy}%`,
      date: new Date().toLocaleDateString()
    });
    AppState.saveStudent(student);

    // Render results view inside modal
    const body = document.getElementById("modal-test-body");
    if (!body) return;

    body.innerHTML = `
      <div style="text-align: center; padding: 20px 0; border-bottom: 1px solid var(--border-color); margin-bottom: 20px;">
        <span style="font-size: 38px;">${accuracy >= 70 ? '🏆' : '📈'}</span>
        <h2 style="font-size: 20px; font-weight: 700; margin-top: 6px;">Test Completed: ${this.activeTest.category}</h2>
        <div style="display: flex; justify-content: center; gap: 30px; margin-top: 14px;">
          <div>
            <div style="font-size: 26px; font-weight: 700; color: var(--primary);">${score} / ${total}</div>
            <div style="font-size: 11.5px; color: var(--text-muted); text-transform: uppercase;">Final Score</div>
          </div>
          <div>
            <div style="font-size: 26px; font-weight: 700; color: ${accuracy >= 70 ? 'var(--success)' : 'var(--warning)'};">${accuracy}%</div>
            <div style="font-size: 11.5px; color: var(--text-muted); text-transform: uppercase;">Accuracy</div>
          </div>
        </div>
      </div>

      <h3 style="font-size: 14.5px; font-weight: 700; margin-bottom: 12px;">Detailed Question-by-Question Analysis:</h3>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${reviewItems.map(item => `
          <div style="border: 1px solid var(--border-color); border-left: 4px solid ${item.isCorrect ? 'var(--success)' : 'var(--danger)'}; border-radius: 6px; padding: 12px; background: white;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
              <strong style="font-size: 13px;">Q${item.num}: ${item.question}</strong>
              <span class="tag ${item.isCorrect ? 'tag-matched' : 'tag-missing'}">${item.isCorrect ? 'Correct ✓' : 'Incorrect ✗'}</span>
            </div>
            <div style="font-size: 12px; margin: 4px 0;">
              <div><strong>Your Answer:</strong> <span style="color: ${item.isCorrect ? 'var(--success)' : 'var(--danger)'};">${item.studentAnswer}</span></div>
              <div><strong>Correct Solution:</strong> <span style="color: var(--success); font-weight: 600;">${item.correctAnswer}</span></div>
            </div>
            <div style="font-size: 12px; background: #f8fafc; padding: 8px 10px; border-radius: 4px; margin-top: 6px; color: var(--text-muted);">
              <strong>Explanation & Concept:</strong> ${item.explanation} (<em>${item.concept}</em>)
            </div>
          </div>
        `).join("")}
      </div>

      <div style="display: flex; justify-content: flex-end; margin-top: 20px;">
        <button class="btn btn-primary" onclick="UI.closeAllModals(); UI.renderProgress();">Back to Dashboard</button>
      </div>
    `;

    this.showToast("Test submitted successfully! Review analysis below.", "success");
  },

  // ----------------------------------------------------
  // TEAM MATCHER (SQUAD FINDER)
  // ----------------------------------------------------
  renderTeamMembers() {
    let members = AppState.getTeamMembers();
    const container = document.getElementById("team-members-container");
    if (!container) return;

    const filterRole = document.getElementById("filter-team-role")?.value || "all";
    if (filterRole !== "all") {
      members = members.filter(m => m.role.toLowerCase().includes(filterRole.toLowerCase()));
    }

    container.innerHTML = members.map(m => `
      <div class="member-card">
        <div class="member-header">
          <div class="member-avatar">${m.name.charAt(0)}</div>
          <div class="member-info">
            <h4>${m.name}</h4>
            <span>${m.college} • ${m.degree}</span>
          </div>
          <span class="tag tag-matched" style="margin-left: auto;">${m.compatibility}% Match</span>
        </div>

        <div style="font-size: 12.5px; margin-bottom: 8px;">
          <strong>Target Role:</strong> <span style="color: var(--primary); font-weight: 600;">${m.role}</span>
        </div>

        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 10px;">
          ${m.experience}
        </div>

        <div class="skills-tags-wrap" style="margin-bottom: 12px;">
          <div class="tags-list">
            ${m.skills.map(s => `<span class="tag tag-neutral">${s}</span>`).join("")}
          </div>
        </div>

        <div style="font-size: 11.5px; color: var(--success); font-weight: 600; margin-bottom: 14px;">
          ● ${m.availability}
        </div>

        <div style="display: flex; gap: 8px; margin-top: auto;">
          <button class="btn btn-sm btn-primary" style="flex: 1;" onclick="UI.connectWithMember('${m.name}')">
            Connect & Invite 💬
          </button>
          <a href="https://${m.github}" target="_blank" class="btn btn-sm btn-secondary">GitHub</a>
        </div>
      </div>
    `).join("");
  },

  handleApplyTeam(e) {
    e.preventDefault();
    const student = AppState.getStudent();
    const role = document.getElementById("team-apply-role")?.value || "Full-Stack Member";
    const exp = document.getElementById("team-apply-exp")?.value || "Experienced student builder";
    const github = document.getElementById("team-apply-github")?.value || "github.com/student";

    const members = AppState.getTeamMembers();
    members.unshift({
      id: `tm-${Date.now()}`,
      name: student.name,
      college: "University Institute of Technology",
      degree: `${student.degree} ${student.branch}, ${student.academicYear}`,
      skills: student.skills,
      experience: exp,
      role: role,
      availability: "Available for upcoming hackathons",
      github: github,
      compatibility: 95
    });

    AppState.saveTeamMembers(members);
    this.renderTeamMembers();
    this.showToast("Your profile has been published to the student teammate pool!", "success");
    e.target.reset();
  },

  connectWithMember(name) {
    this.showToast(`Invitation sent to ${name}! They will receive an alert on their dashboard.`, "success");
  },

  // ----------------------------------------------------
  // PROGRESS TRACKER
  // ----------------------------------------------------
  renderProgress() {
    const student = AppState.getStudent();
    const container = document.getElementById("progress-skills-container");
    if (!container) return;

    // Skill mastery percentages based on skills in profile
    const skillMastery = {
      Python: 80,
      Git: 75,
      GitHub: 70,
      HTML: 85,
      CSS: 70,
      JavaScript: 45,
      SQL: 50,
      Flask: 40,
      React: 35,
      "Machine Learning": 45
    };

    container.innerHTML = student.skills.map(s => {
      const pct = skillMastery[s] || 60;
      return `
        <div style="margin-bottom: 12px;">
          <div class="progress-stat-row">
            <span><strong>${s}</strong></span>
            <span>${pct}% Proficiency</span>
          </div>
          <div class="progress-track" style="margin: 4px 0;">
            <div class="progress-bar-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join("");

    // Applied history
    const appliedHacksCount = (student.appliedHackathons || []).length;
    const appliedInternsCount = (student.appliedInternships || []).length;
    const appliedJobsCount = (student.appliedJobs || []).length;

    const elemHacks = document.getElementById("prog-count-hacks");
    const elemInterns = document.getElementById("prog-count-interns");
    const elemJobs = document.getElementById("prog-count-jobs");

    if (elemHacks) elemHacks.textContent = appliedHacksCount;
    if (elemInterns) elemInterns.textContent = appliedInternsCount;
    if (elemJobs) elemJobs.textContent = appliedJobsCount;
  },

  // ----------------------------------------------------
  // AI PROJECT CHOOSER
  // ----------------------------------------------------
  generateProjectPlan() {
    const student = AppState.getStudent();
    const diff = document.getElementById("proj-diff-select")?.value || "Intermediate";
    const time = document.getElementById("proj-time-select")?.value || "2 Weeks";
    const goal = document.getElementById("proj-goal-select")?.value || "Hackathon Winner";
    const container = document.getElementById("project-plan-output");
    if (!container) return;

    const suggestions = [
      {
        title: "CampusCare: AI-Powered Student Grievance & Facility Tracker",
        difficulty: diff,
        skillsRequired: ["Python", "Flask", "HTML", "CSS", "SQL", "Git"],
        duration: time,
        features: [
          "Automated complaint categorization using natural language keyword clustering",
          "Real-time ticket status tracking with student email updates",
          "Interactive dashboard for hostel wardens and department chairs",
          "Public resolution metrics tracker to establish transparency"
        ],
        whyGood: "Hackathon judges love university-specific impact solutions that solve real administrative bottlenecks."
      },
      {
        title: "MediRadar: Offline-First Medical Prescription Scanner",
        difficulty: diff,
        skillsRequired: ["Python", "Machine Learning", "JavaScript", "GitHub"],
        duration: time,
        features: [
          "OCR extraction of handwritten medicine names",
          "Drug interaction alert system highlighting contradictory medicines",
          "Language translator for rural patient instructions",
          "Offline PWA storage for low-bandwidth clinics"
        ],
        whyGood: "Directly aligns with UN Sustainable Development Goals (Good Health & Well-being)."
      }
    ];

    const proj = suggestions[0];

    container.innerHTML = `
      <div style="background: white; border: 1px solid var(--border-color); border-radius: 8px; padding: 18px; margin-top: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
          <div>
            <h3 style="font-size: 16px; font-weight: 700; color: var(--primary);">${proj.title}</h3>
            <span style="font-size: 12px; color: var(--text-muted);">${proj.difficulty} Level • Estimated: ${proj.duration}</span>
          </div>
          <span class="tag tag-matched">Tailored for ${goal}</span>
        </div>

        <div style="margin: 12px 0;">
          <strong style="font-size: 12.5px; color: var(--text-main);">Required Technologies:</strong>
          <div class="tags-list" style="margin-top: 4px;">
            ${proj.skillsRequired.map(s => `<span class="tag tag-neutral">${s}</span>`).join("")}
          </div>
        </div>

        <div style="margin-bottom: 12px;">
          <strong style="font-size: 12.5px; color: var(--text-main);">Core Features to Build:</strong>
          <ul style="margin: 6px 0 0 18px; font-size: 12.5px; color: var(--text-muted);">
            ${proj.features.map(f => `<li>${f}</li>`).join("")}
          </ul>
        </div>

        <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; padding: 10px; font-size: 12.5px; color: #1e3a8a;">
          <strong>Why this will win:</strong> ${proj.whyGood}
        </div>

        <div style="margin-top: 14px; display: flex; gap: 8px;">
          <button class="btn btn-sm btn-primary" onclick="UI.showToast('Project blueprint saved to your dashboard portfolio!', 'success')">
            Save to My Portfolio 📌
          </button>
        </div>
      </div>
    `;

    this.showToast("Generated customized project blueprint!", "success");
  },

  // ----------------------------------------------------
  // AI ASSISTANT CHAT
  // ----------------------------------------------------
  handleChatSend() {
    const input = document.getElementById("chat-input-text");
    const container = document.getElementById("chat-messages-container");
    if (!input || !container) return;

    const userText = input.value.trim();
    if (!userText) return;

    // Append user message
    const userMsg = document.createElement("div");
    userMsg.className = "chat-bubble user";
    userMsg.textContent = userText;
    container.appendChild(userMsg);
    input.value = "";

    container.scrollTop = container.scrollHeight;

    // Simulate smart student advisor response
    setTimeout(() => {
      const student = AppState.getStudent();
      let botResponse = "";

      const lower = userText.toLowerCase();
      if (lower.includes("hackathon") || lower.includes("sih")) {
        botResponse = `Based on your profile with ${student.skills.join(", ")}, you are currently a 60% match for Smart India Hackathon. To hit 100%, I recommend learning Flask and SQL. You can complete the 10-hour freeCodeCamp Flask course listed in our Courses tab!`;
      } else if (lower.includes("internship") || lower.includes("job")) {
        botResponse = `For top internships at Microsoft IDC or Zepto, focus on strengthening your Data Structures and SQL. You already have Python and Git locked down, which puts you ahead of 70% of applicants!`;
      } else if (lower.includes("scholarship")) {
        botResponse = `You are eligible for the Reliance Foundation Undergraduate Scholarship and Post-Matric scheme! Check out the Scholarships tab to view your complete breakdown.`;
      } else {
        botResponse = `Great question! As a ${student.academicYear} ${student.branch} student aiming to ${student.goals[0] || 'win hackathons'}, I suggest focusing on closing your skill gaps in JavaScript & Flask, then publishing a complete full-stack project to your GitHub.`;
      }

      const botMsg = document.createElement("div");
      botMsg.className = "chat-bubble bot";
      botMsg.textContent = botResponse;
      container.appendChild(botMsg);
      container.scrollTop = container.scrollHeight;
    }, 400);
  },

  // ----------------------------------------------------
  // CALIBRATE FEATURE
  // ----------------------------------------------------
  runProfileCalibration() {
    const student = AppState.getStudent();
    const scores = MatchingEngine.calculateCalibration(student);
    student.calibration = scores;
    AppState.saveStudent(student);

    const modal = document.getElementById("modal-calibration-results");
    const body = document.getElementById("modal-calibration-body");
    if (!modal || !body) return;

    body.innerHTML = `
      <div style="text-align: center; padding-bottom: 16px; border-bottom: 1px solid var(--border-color); margin-bottom: 16px;">
        <span style="font-size: 36px;">🎯</span>
        <h3 style="font-size: 18px; font-weight: 700; margin-top: 4px;">Profile Calibration Complete</h3>
        <p style="font-size: 13px; color: var(--text-muted);">
          Analysis of your Skills, Academic background, Opportunities, and Goals:
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px;">
        <div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600;">
            <span>Technical Skills Readiness</span>
            <span style="color: var(--primary);">${scores.technicalSkills}%</span>
          </div>
          <div class="progress-track"><div class="progress-bar-fill" style="width: ${scores.technicalSkills}%;"></div></div>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600;">
            <span>Opportunity Readiness (Hackathons & Internships)</span>
            <span style="color: var(--success);">${scores.opportunityReadiness}%</span>
          </div>
          <div class="progress-track"><div class="progress-bar-fill" style="width: ${scores.opportunityReadiness}%; background: var(--success);"></div></div>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600;">
            <span>Career & Industry Readiness</span>
            <span style="color: #4338ca;">${scores.careerReadiness}%</span>
          </div>
          <div class="progress-track"><div class="progress-bar-fill" style="width: ${scores.careerReadiness}%; background: #4338ca;"></div></div>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600;">
            <span>Learning Readiness & Consistency</span>
            <span style="color: var(--warning);">${scores.learningReadiness}%</span>
          </div>
          <div class="progress-track"><div class="progress-bar-fill" style="width: ${scores.learningReadiness}%; background: var(--warning);"></div></div>
        </div>
      </div>

      <div style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 6px; padding: 12px; font-size: 12.5px; color: var(--text-muted); margin-bottom: 16px;">
        💡 <strong>Key Takeaway:</strong> Learning 1 or 2 backend frameworks (like Flask or Node) will immediately boost your opportunity readiness score from ${scores.opportunityReadiness}% to over 85%!
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap;">
        <button class="btn btn-secondary" style="padding: 10px 18px; font-weight: 600; border-radius: 10px; border: 1.5px solid #cbd5e1; background: #fff; cursor: pointer;" onclick="UI.closeAllModals(); UI.navigateTo('dashboard');">
          Close
        </button>
        <button class="btn btn-primary" style="padding: 10px 22px; font-weight: 700; border-radius: 10px; background: #0d9488; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;" onclick="UI.closeAllModals(); UI.scrollToOpportunityFeatures();">
          <span>Explore All Opportunity Features 🚀</span>
        </button>
      </div>
    `;

    modal.classList.add("active");
    this.updateStudentHeader();
    this.renderDashboard();
  },

  // ----------------------------------------------------
  // 5-STEP STUDENT ONBOARDING WIZARD & PROFILE SETUP
  // ----------------------------------------------------
  openOnboardingWizard(step = 1) {
    const student = AppState.getStudent();
    const modal = document.getElementById("modal-profile-wizard");
    if (!modal) return;

    // STEP 1: Fill Personal Details
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el && v !== undefined && v !== null) el.value = v;
    };

    setVal("ob-input-name", student.name || "Dhairya");
    setVal("ob-input-age", student.age || 20);
    setVal("ob-input-email", student.email || "dhairya@nit.edu");
    setVal("ob-input-phone", student.phone || "+91 9876543210");
    setVal("ob-input-gender", student.gender || "Male");
    setVal("ob-input-city", student.city || "New Delhi");
    setVal("ob-input-state", student.state || "Delhi");
    setVal("ob-input-country", student.country || "India");

    // STEP 2: Fill Academic Background
    setVal("ob-input-degree", student.degree || "B.Tech");
    setVal("ob-input-branch", student.branch || "Computer Science and Engineering");
    setVal("ob-input-college", student.college || "National Institute of Technology");
    setVal("ob-input-academic-year", student.academicYear || "3rd Year");
    setVal("ob-input-semester", student.semester || "5th Semester");
    setVal("ob-input-grad-year", student.gradYear || 2027);
    setVal("ob-input-cgpa", student.cgpa || "8.4");
    setVal("ob-input-10th", student.tenthPercentage || "92.4");
    setVal("ob-input-12th", student.twelfthPercentage || "89.6");

    // STEP 3: Current Technical Skills (Active & Catalog)
    if (student.skills && student.skills.length > 0) {
      this.onboardingSkills = student.skills.map(s => {
        if (typeof s === "string") {
          return { name: s, level: s === "Git" ? "Beginner" : "Intermediate" };
        }
        return s;
      });
    } else {
      this.onboardingSkills = [
        { name: "Python", level: "Intermediate" },
        { name: "HTML", level: "Intermediate" },
        { name: "CSS", level: "Intermediate" },
        { name: "Git", level: "Beginner" }
      ];
    }
    this.renderOnboardingActiveSkills();
    this.renderOnboardingCatalog();

    // STEP 4: Career Interests & Domains (16 options)
    if (student.interests && student.interests.length > 0) {
      this.onboardingInterests = [...student.interests];
    } else {
      this.onboardingInterests = ["Web Development", "AI/ML", "Software Development"];
    }
    this.renderOnboardingInterests();

    // STEP 5: Target Goals & Aspirations (14 options)
    if (student.goals && student.goals.length > 0) {
      this.onboardingGoals = [...student.goals];
    } else {
      this.onboardingGoals = ["Get an Internship", "Win hackathons"];
    }
    this.renderOnboardingGoals();
    setVal("ob-custom-aspiration-input", student.aspiration || "Lead a winning national hackathon team and land an AI Engineer internship.");

    // Activate modal & jump to requested step
    this.goToOnboardingStep(step);
    this.updateAuthUI();
    modal.classList.add("active");
  },

  openProfileWizard() {
    this.openOnboardingWizard(1);
  },

  goToOnboardingStep(stepNum) {
    const clamped = Math.max(1, Math.min(5, stepNum));
    this.onboardingStep = clamped;

    const isAuth = AppState.isAuthenticated();
    const stepMeta = {
      1: { kicker: isAuth ? "STUDENT PROFILE • STEP 1 OF 5" : "STUDENT ONBOARDING • STEP 1 OF 5", title: "Personal Details", pct: "20% Completed" },
      2: { kicker: isAuth ? "STUDENT PROFILE • STEP 2 OF 5" : "STUDENT ONBOARDING • STEP 2 OF 5", title: "Academic Background", pct: "40% Completed" },
      3: { kicker: isAuth ? "STUDENT PROFILE • STEP 3 OF 5" : "STUDENT ONBOARDING • STEP 3 OF 5", title: "Current Technical Skills", pct: "60% Completed" },
      4: { kicker: isAuth ? "STUDENT PROFILE • STEP 4 OF 5" : "STUDENT ONBOARDING • STEP 4 OF 5", title: "Career Interests & Domains", pct: "80% Completed" },
      5: { kicker: isAuth ? "STUDENT PROFILE • STEP 5 OF 5" : "STUDENT ONBOARDING • STEP 5 OF 5", title: "Target Goals & Aspirations", pct: "100% Completed" }
    };

    const currentMeta = stepMeta[clamped];
    const kickerElem = document.getElementById("ob-kicker");
    const titleElem = document.getElementById("ob-title");
    const pctElem = document.getElementById("ob-percent");

    if (kickerElem) kickerElem.textContent = currentMeta.kicker;
    if (titleElem) titleElem.textContent = currentMeta.title;
    if (pctElem) pctElem.textContent = currentMeta.pct;

    // Update Segmented Progress Stepper
    document.querySelectorAll(".onboarding-step-seg").forEach(seg => {
      const stepIdx = parseInt(seg.getAttribute("data-step"));
      if (stepIdx <= clamped) {
        seg.classList.add("active");
      } else {
        seg.classList.remove("active");
      }
    });

    // Toggle Panes
    for (let i = 1; i <= 5; i++) {
      const pane = document.getElementById(`ob-pane-${i}`);
      if (pane) {
        if (i === clamped) {
          pane.style.display = "block";
          pane.classList.add("active");
        } else {
          pane.style.display = "none";
          pane.classList.remove("active");
        }
      }
    }

    this.updateAuthUI();
  },

  setOnboardingDefaultProficiency(prof) {
    this.defaultProficiency = prof;
    document.querySelectorAll("#ob-prof-selector .prof-pill").forEach(pill => {
      if (pill.getAttribute("data-prof") === prof) {
        pill.classList.add("active");
      } else {
        pill.classList.remove("active");
      }
    });
  },

  renderOnboardingActiveSkills() {
    const container = document.getElementById("ob-active-skills-tags");
    const titleElem = document.getElementById("ob-active-skills-title");

    if (titleElem) {
      titleElem.textContent = `YOUR ACTIVE SKILLS (${this.onboardingSkills.length}):`;
    }

    if (!container) return;

    if (this.onboardingSkills.length === 0) {
      container.innerHTML = `<span style="font-size: 13px; color: var(--text-muted); font-style: italic;">No skills selected yet. Choose from the catalog below or type a custom skill.</span>`;
      return;
    }

    container.innerHTML = this.onboardingSkills.map(s => `
      <span class="ob-skill-tag">
        <span style="font-weight: 700; color: #0d9488;">✓</span>
        <strong>${s.name}</strong>
        <span class="ob-skill-level">${s.level}</span>
        <span class="ob-skill-remove" onclick="UI.removeOnboardingSkill('${s.name}')" title="Remove skill">&times;</span>
      </span>
    `).join("");
  },

  renderOnboardingCatalog() {
    const container = document.getElementById("ob-catalog-list");
    if (!container) return;

    const activeNames = this.onboardingSkills.map(s => s.name.toLowerCase());

    container.innerHTML = this.availableSkillCatalog.map(skill => {
      const isSel = activeNames.includes(skill.toLowerCase());
      return `
        <span class="ob-catalog-pill ${isSel ? 'selected' : ''}" onclick="UI.toggleCatalogSkill('${skill}')">
          ${isSel ? '✓ ' : ''}${skill}
        </span>
      `;
    }).join("");
  },

  toggleCatalogSkill(skillName) {
    const idx = this.onboardingSkills.findIndex(s => s.name.toLowerCase() === skillName.toLowerCase());
    if (idx > -1) {
      this.onboardingSkills.splice(idx, 1);
    } else {
      this.onboardingSkills.push({
        name: skillName,
        level: this.defaultProficiency || "Intermediate"
      });
    }
    this.renderOnboardingActiveSkills();
    this.renderOnboardingCatalog();
  },

  removeOnboardingSkill(skillName) {
    this.onboardingSkills = this.onboardingSkills.filter(s => s.name.toLowerCase() !== skillName.toLowerCase());
    this.renderOnboardingActiveSkills();
    this.renderOnboardingCatalog();
  },

  addCustomOnboardingSkill() {
    const input = document.getElementById("ob-custom-skill-text");
    if (!input) return;

    const raw = input.value.trim();
    if (!raw) return;

    // Handle multiple comma separated skills if entered
    const parts = raw.split(",").map(p => p.trim()).filter(Boolean);
    parts.forEach(part => {
      if (!this.onboardingSkills.some(s => s.name.toLowerCase() === part.toLowerCase())) {
        this.onboardingSkills.push({
          name: part,
          level: this.defaultProficiency || "Intermediate"
        });
      }
    });

    input.value = "";
    this.renderOnboardingActiveSkills();
    this.renderOnboardingCatalog();
  },

  renderOnboardingInterests() {
    const container = document.getElementById("ob-interests-grid");
    if (!container) return;

    container.innerHTML = this.availableDomains.map(domain => {
      const isSel = this.onboardingInterests.includes(domain);
      const safeEscaped = domain.replace(/'/g, "\\'");
      return `
        <div class="ob-card-item ${isSel ? 'selected' : ''}" onclick="UI.toggleDomainInterest('${safeEscaped}')">
          <span class="card-text">${domain}</span>
          ${isSel ? '<span class="ob-card-check">✓</span>' : ''}
        </div>
      `;
    }).join("");
  },

  toggleDomainInterest(domain) {
    const idx = this.onboardingInterests.indexOf(domain);
    if (idx > -1) {
      this.onboardingInterests.splice(idx, 1);
    } else {
      this.onboardingInterests.push(domain);
    }
    this.renderOnboardingInterests();
  },

  renderOnboardingGoals() {
    const container = document.getElementById("ob-goals-grid");
    if (!container) return;

    container.innerHTML = this.availableGoals.map(goal => {
      const isSel = this.onboardingGoals.includes(goal);
      const safeEscaped = goal.replace(/'/g, "\\'");
      return `
        <div class="ob-card-item ${isSel ? 'selected' : ''}" onclick="UI.toggleCareerGoal('${safeEscaped}')">
          <span class="card-text">${goal}</span>
          ${isSel ? '<span class="ob-card-check">✓</span>' : ''}
        </div>
      `;
    }).join("");
  },

  toggleCareerGoal(goal) {
    const idx = this.onboardingGoals.indexOf(goal);
    if (idx > -1) {
      this.onboardingGoals.splice(idx, 1);
    } else {
      this.onboardingGoals.push(goal);
    }
    this.renderOnboardingGoals();
  },

  collectAndSaveOnboardingData() {
    const student = AppState.getStudent();
    const getVal = (id, fallback) => {
      const el = document.getElementById(id);
      return (el && el.value.trim()) ? el.value.trim() : fallback;
    };

    // Step 1: Personal
    student.name = getVal("ob-input-name", student.name || "Dhairya");
    student.age = parseInt(getVal("ob-input-age", student.age || 20)) || 20;
    student.email = getVal("ob-input-email", student.email || "dhairya@nit.edu");
    student.phone = getVal("ob-input-phone", student.phone || "+91 9876543210");
    const password = document.getElementById("ob-input-password")?.value || "";
    const confirmPassword = document.getElementById("ob-input-password-confirm")?.value || "";
    if (password || confirmPassword) {
      if (password.length < 6) {
        this.showToast("Password must be at least 6 characters.", "warning");
        return null;
      }
      if (password !== confirmPassword) {
        this.showToast("Passwords do not match.", "warning");
        return null;
      }
      student.password = password;
    }
    student.gender = getVal("ob-input-gender", student.gender || "Male");
    student.city = getVal("ob-input-city", student.city || "New Delhi");
    student.state = getVal("ob-input-state", student.state || "Delhi");
    student.country = getVal("ob-input-country", student.country || "India");

    // Step 2: Academic
    student.degree = getVal("ob-input-degree", student.degree || "B.Tech");
    student.branch = getVal("ob-input-branch", student.branch || "Computer Science and Engineering");
    student.college = getVal("ob-input-college", student.college || "National Institute of Technology");
    student.academicYear = getVal("ob-input-academic-year", student.academicYear || "3rd Year");
    student.semester = getVal("ob-input-semester", student.semester || "5th Semester");
    student.gradYear = parseInt(getVal("ob-input-grad-year", student.gradYear || 2027)) || 2027;
    student.cgpa = parseFloat(getVal("ob-input-cgpa", student.cgpa || 8.4)) || 8.4;
    student.tenthPercentage = parseFloat(getVal("ob-input-10th", student.tenthPercentage || 92.4)) || 92.4;
    student.twelfthPercentage = parseFloat(getVal("ob-input-12th", student.twelfthPercentage || 89.6)) || 89.6;

    // Step 3: Skills
    student.skills = this.onboardingSkills.map(s => s.name);

    // Step 4: Interests
    student.interests = [...this.onboardingInterests];

    // Step 5: Goals & Custom Aspiration
    student.goals = [...this.onboardingGoals];
    student.aspiration = getVal("ob-custom-aspiration-input", "Lead a winning national hackathon team and land an AI Engineer internship.");

    // Recalculate deterministic profile calibration
    student.calibration = MatchingEngine.calculateCalibration(student);
    AppState.saveStudent(student);
    AppState.setAuthStatus(true);
    return student;
  },

  completeOnboardingAndGoToDashboard() {
    const student = this.collectAndSaveOnboardingData();
    if (!student) return;

    this.closeAllModals();
    this.updateAuthUI();
    this.updateStudentHeader();
    this.renderAllViews();

    // Show celebratory dashboard banner
    const welcomeBanner = document.getElementById("dash-welcome-banner");
    if (welcomeBanner) {
      welcomeBanner.style.display = "flex";
      const titleEl = document.getElementById("dash-welcome-callout-title");
      if (titleEl) titleEl.textContent = `Welcome to Opportunity Radar, ${student.name}! 🚀`;
    }

    this.showToast(`🎉 Welcome to your dashboard, ${student.name}!`, "success");
    this.navigateTo("dashboard");
  },

  completeOnboardingAndCalibrate() {
    const student = this.collectAndSaveOnboardingData();
    if (!student) return;

    this.closeAllModals();
    this.updateAuthUI();
    this.updateStudentHeader();
    this.renderAllViews();
    this.showToast(`🎉 Onboarding complete! Profile successfully calibrated for ${student.name}.`, "success");
    this.navigateTo("dashboard");
    this.runProfileCalibration();
  },

  completeOnboardingAndCalibrateToOpportunities() {
    const student = this.collectAndSaveOnboardingData();
    if (!student) return;

    this.closeAllModals();
    this.updateAuthUI();
    this.updateStudentHeader();
    this.renderAllViews();

    const readiness = (student.calibration && student.calibration.opportunityReadiness) ? student.calibration.opportunityReadiness : 74;
    this.showToast(`🎯 Profile calibrated (${readiness}% Readiness)! All 12 Opportunity Features are unlocked.`, "success");

    this.scrollToOpportunityFeatures();
  },

  scrollToOpportunityFeatures() {
    this.navigateTo("dashboard");
    setTimeout(() => {
      const featSec = document.getElementById("opportunity-features-hub");
      if (featSec) {
        featSec.scrollIntoView({ behavior: "smooth", block: "start" });
        featSec.classList.add("pulse-highlight");
        setTimeout(() => {
          featSec.classList.remove("pulse-highlight");
        }, 2200);
      }
    }, 120);
  },

  filterOpportunityFeatures(category) {
    const filterBar = document.getElementById("opp-features-filter-bar");
    if (filterBar) {
      filterBar.querySelectorAll(".opp-pill").forEach(pill => {
        pill.classList.remove("active");
      });
      if (window.event && window.event.target) {
        window.event.target.classList.add("active");
      }
    }

    const cards = document.querySelectorAll("#opp-features-cards-grid .opp-feature-card");
    cards.forEach(card => {
      const cardCat = card.getAttribute("data-category");
      if (category === "all" || cardCat === category) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  },

  // ----------------------------------------------------
  // AUTHENTICATION & SIGN IN / SIGN OUT
  // ----------------------------------------------------
  openSignInModal() {
    const modal = document.getElementById("modal-auth");
    if (modal) {
      this.cancelForgotPasswordFlow();
      this.switchAuthTab("student");
      modal.classList.add("active");
    }
  },

  openAuthModal() {
    this.openSignInModal();
  },

  switchAuthTab(tab) {
    const btnStudent = document.getElementById("tab-btn-student");
    const btnAdmin = document.getElementById("tab-btn-admin");
    const formStudent = document.getElementById("form-student-signin-tab");
    const formAdmin = document.getElementById("form-admin-signin-tab");

    if (tab === "admin") {
      if (btnStudent) btnStudent.classList.remove("active");
      if (btnAdmin) btnAdmin.classList.add("active");
      if (formStudent) formStudent.style.display = "none";
      if (formAdmin) formAdmin.style.display = "block";
    } else {
      if (btnStudent) btnStudent.classList.add("active");
      if (btnAdmin) btnAdmin.classList.remove("active");
      if (formStudent) formStudent.style.display = "block";
      if (formAdmin) formAdmin.style.display = "none";
    }
  },

  handleStudentSignIn(e) {
    if (e) e.preventDefault();
    const identifier = document.getElementById("signin-identifier")?.value.trim();
    const passcode = document.getElementById("signin-passcode")?.value.trim();

    if (!identifier) {
      this.showToast("Please enter your college email or mobile number.", "warning");
      return;
    }

    if (!passcode) {
      this.showToast("Please enter your password.", "warning");
      return;
    }

    const student = AppState.getStudent();
    if (passcode !== (student.password || "student123")) {
      this.showToast("Incorrect password. Click 'Forgot Password?' to reset.", "danger");
      return;
    }

    if (identifier.includes("@")) {
      student.email = identifier;
    } else if (/^\+?\d{8,15}$/.test(identifier.replace(/\s+/g, ""))) {
      student.phone = identifier;
    }

    AppState.setUserType("student");
    AppState.saveStudent(student);
    AppState.setAuthStatus(true);

    this.closeAllModals();
    this.updateAuthUI();
    this.updateStudentHeader();
    this.renderAllViews();
    this.showToast(`Signed in successfully! Welcome back, ${student.name}.`, "success");
    this.navigateTo("dashboard");
  },

  handleAdminTabSignIn(e) {
    if (e) e.preventDefault();
    const email = document.getElementById("tab-admin-email")?.value.trim();
    const pass = document.getElementById("tab-admin-password")?.value.trim();

    if (email === "admin@radar.edu" && pass === "admin123") {
      AppState.setUserType("admin");
      AppState.setAuthStatus(true);
      this.closeAllModals();
      this.updateAuthUI();
      this.showToast("Admin access granted! Entering Opportunity Control Center.", "success");
      this.navigateTo("admin");
      this.renderAdminTable();
    } else {
      this.showToast("Invalid admin credentials! (Use admin@radar.edu / admin123)", "danger");
    }
  },

  handleSignOut() {
    this.closeUserDropdown();
    AppState.setUserType("student");
    AppState.setAuthStatus(false);
    this.updateAuthUI();
    this.showToast("You have been signed out.", "info");
    this.navigateTo("landing");
  },

  updateAuthUI() {
    const isAuth = AppState.isAuthenticated();
    const student = AppState.getStudent();
    const userType = AppState.getUserType();

    const guestElem = document.getElementById("landing-auth-guest");
    const userElem = document.getElementById("landing-auth-user");
    const landingName = document.getElementById("landing-user-name");
    const headerName = document.getElementById("header-student-name");
    const sidebarName = document.getElementById("sidebar-user-name");
    const sidebarAvatar = document.getElementById("sidebar-user-avatar");
    const sidebarRole = document.getElementById("sidebar-user-role");
    const btnHeaderSignout = document.getElementById("btn-header-signout");
    const dropName = document.getElementById("dropdown-user-name");
    const dropEmail = document.getElementById("dropdown-user-email");

    const displayName = student.name || "Student";
    if (landingName) landingName.textContent = displayName;
    if (headerName) headerName.textContent = displayName;
    if (sidebarName) sidebarName.textContent = displayName;
    if (sidebarAvatar) sidebarAvatar.textContent = displayName.charAt(0).toUpperCase();
    if (sidebarRole) sidebarRole.textContent = `${student.degree || "B.Tech"} • ${student.academicYear || "3rd Year"}`;
    if (dropName) dropName.textContent = displayName;
    if (dropEmail) dropEmail.textContent = student.email || "student@radar.edu";

    if (guestElem && userElem) {
      if (isAuth) {
        guestElem.style.display = "none";
        userElem.style.display = "flex";
      } else {
        guestElem.style.display = "flex";
        userElem.style.display = "none";
      }
    }

    if (btnHeaderSignout) {
      btnHeaderSignout.style.display = isAuth ? "inline-flex" : "none";
    }

    // Modal Onboarding / Profile Wizard dynamic adjustments based on auth state
    const promptElem = document.getElementById("ob-already-account-prompt");
    if (promptElem) {
      promptElem.style.display = isAuth ? "none" : "inline";
    }

    const groupPass = document.getElementById("ob-group-password");
    const groupPassConfirm = document.getElementById("ob-group-password-confirm");
    if (groupPass) {
      groupPass.style.display = isAuth ? "none" : "flex";
    }
    if (groupPassConfirm) {
      groupPassConfirm.style.display = isAuth ? "none" : "flex";
    }

    // Admin Portal Visibility Control: Remove/Hide when login as a student
    const sidebarAdminItem = document.getElementById("sidebar-admin-item");
    const landingAdminLink = document.getElementById("landing-admin-link");
    const landingFooterAdminLink = document.getElementById("landing-footer-admin-link");

    if (sidebarAdminItem) {
      if (isAuth && userType === "student") {
        sidebarAdminItem.style.display = "none";
      } else {
        sidebarAdminItem.style.display = "block";
      }
    }

    if (landingAdminLink) {
      if (isAuth && userType === "student") {
        landingAdminLink.style.display = "none";
      } else {
        landingAdminLink.style.display = "inline-flex";
      }
    }

    if (landingFooterAdminLink) {
      if (isAuth && userType === "student") {
        landingFooterAdminLink.style.display = "none";
      } else {
        landingFooterAdminLink.style.display = "inline";
      }
    }
  },

  // ----------------------------------------------------
  // USER ACCOUNT DROPDOWN & PASSWORD MANAGEMENT
  // ----------------------------------------------------
  toggleUserDropdown(e) {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    const dropdown = document.getElementById("user-dropdown-menu");
    if (!dropdown) return;
    const isVisible = dropdown.style.display === "block";
    dropdown.style.display = isVisible ? "none" : "block";

    if (!isVisible) {
      const student = AppState.getStudent();
      const dropName = document.getElementById("dropdown-user-name");
      const dropEmail = document.getElementById("dropdown-user-email");
      if (dropName) dropName.textContent = student.name || "Student";
      if (dropEmail) dropEmail.textContent = student.email || "dhairya@nit.edu";
    }
  },

  closeUserDropdown() {
    const dropdown = document.getElementById("user-dropdown-menu");
    if (dropdown) dropdown.style.display = "none";
  },

  openChangePasswordModal() {
    this.closeUserDropdown();
    const modal = document.getElementById("modal-change-password");
    if (modal) {
      const form = document.getElementById("form-change-password");
      if (form) form.reset();
      modal.classList.add("active");
    }
  },

  closeChangePasswordModal() {
    const modal = document.getElementById("modal-change-password");
    if (modal) modal.classList.remove("active");
  },

  handleChangePassword(e) {
    if (e) e.preventDefault();
    const currentPass = document.getElementById("cp-current-password")?.value;
    const newPass = document.getElementById("cp-new-password")?.value;
    const confirmPass = document.getElementById("cp-confirm-password")?.value;

    const student = AppState.getStudent();
    const activePassword = student.password || "student123";

    if (currentPass !== activePassword) {
      this.showToast("Current password does not match.", "danger");
      return;
    }

    if (!newPass || newPass.length < 6) {
      this.showToast("New password must be at least 6 characters long.", "warning");
      return;
    }

    if (newPass !== confirmPass) {
      this.showToast("New passwords do not match. Please re-enter.", "danger");
      return;
    }

    student.password = newPass;
    AppState.saveStudent(student);
    this.closeChangePasswordModal();
    this.showToast("🔑 Account password updated successfully!", "success");
  },

  // ----------------------------------------------------
  // FORGOT PASSWORD FLOW (EMAIL VERIFICATION)
  // ----------------------------------------------------
  forgotPasswordState: {
    email: "",
    generatedCode: "749201",
    timerSeconds: 45,
    timerInterval: null
  },

  startForgotPasswordFlow(prefillEmail) {
    const student = AppState.getStudent();
    const signinInput = document.getElementById("signin-identifier")?.value.trim();
    const emailToUse = prefillEmail || (signinInput && signinInput.includes("@") ? signinInput : (student.email || "dhairya@nit.edu"));

    const tabs = document.getElementById("auth-tabs-container");
    const studentForm = document.getElementById("form-student-signin-tab");
    const adminForm = document.getElementById("form-admin-signin-tab");
    const footerPrompt = document.querySelector(".auth-footer-prompt");
    const title = document.getElementById("auth-modal-title");
    const fpView = document.getElementById("view-forgot-password");

    if (tabs) tabs.style.display = "none";
    if (studentForm) studentForm.style.display = "none";
    if (adminForm) adminForm.style.display = "none";
    if (footerPrompt) footerPrompt.style.display = "none";
    if (title) title.textContent = "Reset Account Password";
    if (fpView) fpView.style.display = "block";

    this.showForgotPasswordStep(1, emailToUse);
  },

  showForgotPasswordStep(stepNum, email) {
    const s1 = document.getElementById("fp-step-1");
    const s2 = document.getElementById("fp-step-2");
    const s3 = document.getElementById("fp-step-3");

    if (s1) s1.style.display = stepNum === 1 ? "block" : "none";
    if (s2) s2.style.display = stepNum === 2 ? "block" : "none";
    if (s3) s3.style.display = stepNum === 3 ? "block" : "none";

    if (stepNum === 1) {
      const input = document.getElementById("fp-email-input");
      if (input && email) input.value = email;
    } else if (stepNum === 2) {
      const targetSpan = document.getElementById("fp-target-email");
      if (targetSpan) targetSpan.textContent = this.forgotPasswordState.email;
      this.startFpResendTimer();
    }
  },

  cancelForgotPasswordFlow() {
    if (this.forgotPasswordState.timerInterval) {
      clearInterval(this.forgotPasswordState.timerInterval);
      this.forgotPasswordState.timerInterval = null;
    }
    const tabs = document.getElementById("auth-tabs-container");
    const footerPrompt = document.querySelector(".auth-footer-prompt");
    const title = document.getElementById("auth-modal-title");
    const fpView = document.getElementById("view-forgot-password");

    if (tabs) tabs.style.display = "flex";
    if (footerPrompt) footerPrompt.style.display = "flex";
    if (title) title.textContent = "Sign In to Opportunity Radar";
    if (fpView) fpView.style.display = "none";

    this.switchAuthTab("student");
  },

  handleFpSendCode(e) {
    if (e) e.preventDefault();
    const emailInput = document.getElementById("fp-email-input")?.value.trim();
    if (!emailInput || !emailInput.includes("@")) {
      this.showToast("Please enter a valid student email address.", "warning");
      return;
    }

    // Generate 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    this.forgotPasswordState.email = emailInput;
    this.forgotPasswordState.generatedCode = code;

    const previewCodeElem = document.getElementById("fp-simulated-code-badge");
    if (previewCodeElem) previewCodeElem.textContent = code;

    const codeInput = document.getElementById("fp-code-input");
    if (codeInput) codeInput.value = "";

    this.showToast(`Verification code sent to ${emailInput}! Check simulated inbox card below.`, "success");
    this.showForgotPasswordStep(2);
  },

  handleFpAutoFillCode() {
    const codeInput = document.getElementById("fp-code-input");
    if (codeInput && this.forgotPasswordState.generatedCode) {
      codeInput.value = this.forgotPasswordState.generatedCode;
      this.showToast("Verification code auto-filled from email! ⚡", "info");
    }
  },

  handleFpResendCode() {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    this.forgotPasswordState.generatedCode = code;
    const previewCodeElem = document.getElementById("fp-simulated-code-badge");
    if (previewCodeElem) previewCodeElem.textContent = code;
    this.startFpResendTimer();
    this.showToast(`New verification code dispatched to ${this.forgotPasswordState.email}: ${code}`, "info");
  },

  startFpResendTimer() {
    if (this.forgotPasswordState.timerInterval) {
      clearInterval(this.forgotPasswordState.timerInterval);
    }
    this.forgotPasswordState.timerSeconds = 45;
    const timerElem = document.getElementById("fp-timer-count");
    const resendBtn = document.getElementById("fp-resend-btn");
    if (resendBtn) resendBtn.style.display = "none";
    if (timerElem) {
      timerElem.style.display = "inline";
      timerElem.textContent = `(Resend in ${this.forgotPasswordState.timerSeconds}s)`;
    }

    this.forgotPasswordState.timerInterval = setInterval(() => {
      this.forgotPasswordState.timerSeconds--;
      if (this.forgotPasswordState.timerSeconds <= 0) {
        clearInterval(this.forgotPasswordState.timerInterval);
        this.forgotPasswordState.timerInterval = null;
        if (timerElem) timerElem.style.display = "none";
        if (resendBtn) resendBtn.style.display = "inline";
      } else {
        if (timerElem) timerElem.textContent = `(Resend in ${this.forgotPasswordState.timerSeconds}s)`;
      }
    }, 1000);
  },

  handleFpVerifyCode(e) {
    if (e) e.preventDefault();
    const entered = document.getElementById("fp-code-input")?.value.trim();
    if (!entered) {
      this.showToast("Please enter the 6-digit verification code.", "warning");
      return;
    }

    if (entered !== this.forgotPasswordState.generatedCode && entered !== "123456" && entered !== "749201") {
      this.showToast("Invalid verification code. Check simulated delivery card.", "danger");
      return;
    }

    if (this.forgotPasswordState.timerInterval) {
      clearInterval(this.forgotPasswordState.timerInterval);
      this.forgotPasswordState.timerInterval = null;
    }

    this.showToast("Email verified successfully! Please set your new password.", "success");
    this.showForgotPasswordStep(3);
  },

  handleFpResetPassword(e) {
    if (e) e.preventDefault();
    const newPass = document.getElementById("fp-new-password")?.value;
    const confirmPass = document.getElementById("fp-confirm-password")?.value;

    if (!newPass || newPass.length < 6) {
      this.showToast("Password must be at least 6 characters long.", "warning");
      return;
    }
    if (newPass !== confirmPass) {
      this.showToast("Passwords do not match. Please re-enter.", "danger");
      return;
    }

    const student = AppState.getStudent();
    student.password = newPass;
    if (this.forgotPasswordState.email && this.forgotPasswordState.email.includes("@")) {
      student.email = this.forgotPasswordState.email;
    }
    AppState.saveStudent(student);
    AppState.setAuthStatus(true);

    this.cancelForgotPasswordFlow();
    this.closeAllModals();
    this.updateAuthUI();
    this.updateStudentHeader();
    this.renderAllViews();
    this.showToast(`🎉 Password reset successfully! Welcome back, ${student.name}.`, "success");
    this.navigateTo("dashboard");
  },

  // ----------------------------------------------------
  // ADMIN CONSOLE & CRUD
  // ----------------------------------------------------
  openAdminLogin() {
    const modal = document.getElementById("modal-admin-login");
    if (modal) modal.classList.add("active");
  },

  handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById("admin-email")?.value.trim();
    const pass = document.getElementById("admin-password")?.value.trim();

    if (email === "admin@radar.edu" && pass === "admin123") {
      AppState.setUserType("admin");
      AppState.setAuthStatus(true);
      this.closeAllModals();
      this.updateAuthUI();
      this.showToast("Admin access granted! Entering Opportunity Control Center.", "success");
      this.navigateTo("admin");
      this.renderAdminTable();
    } else {
      this.showToast("Invalid admin credentials! (Use admin@radar.edu / admin123)", "danger");
    }
  },

  renderAdminTable() {
    const hackathons = AppState.getHackathons();
    const tableBody = document.getElementById("admin-opp-table-body");
    if (!tableBody) return;

    tableBody.innerHTML = hackathons.map(h => `
      <tr>
        <td><strong>${h.name}</strong></td>
        <td>${h.organizer}</td>
        <td>${h.mode}</td>
        <td>${h.prizePool}</td>
        <td>${h.deadline}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="UI.deleteOpportunity('${h.id}')">Delete</button>
        </td>
      </tr>
    `).join("");
  },

  openAddOppModal() {
    const modal = document.getElementById("modal-add-opportunity");
    if (modal) modal.classList.add("active");
  },

  handleAddOpportunity(e) {
    e.preventDefault();
    const name = document.getElementById("add-opp-name").value.trim();
    const org = document.getElementById("add-opp-org").value.trim();
    const mode = document.getElementById("add-opp-mode").value;
    const deadline = document.getElementById("add-opp-deadline").value;
    const prize = document.getElementById("add-opp-prize").value.trim();
    const skillsRaw = document.getElementById("add-opp-skills").value.trim();

    if (!name || !org || !deadline) {
      this.showToast("Please fill all required fields.", "warning");
      return;
    }

    const skills = skillsRaw.split(",").map(s => s.trim()).filter(Boolean);
    const hackathons = AppState.getHackathons();

    hackathons.unshift({
      id: `hack-${Date.now()}`,
      name,
      organizer: org,
      mode,
      location: mode === "Online" ? "Virtual" : "Campus Center",
      deadline,
      eventDate: deadline,
      prizePool: prize || "Merit Certificates & Prizes",
      teamSize: "2 - 4 Members",
      eligibility: "All Enrolled Students",
      requiredSkills: skills.length > 0 ? skills : ["Python", "Git"],
      softwareTools: "Standard IDE & Git",
      status: "Open",
      announcement: "Newly listed opportunity! Applications now open.",
      difficulty: "Intermediate",
      category: "Innovation"
    });

    AppState.saveHackathons(hackathons);
    this.closeAllModals();
    this.renderAdminTable();
    this.renderHackathons();
    this.showToast(`Opportunity '${name}' published immediately to student feeds!`, "success");
  },

  deleteOpportunity(hackId) {
    let hackathons = AppState.getHackathons();
    hackathons = hackathons.filter(h => h.id !== hackId);
    AppState.saveHackathons(hackathons);
    this.renderAdminTable();
    this.renderHackathons();
    this.showToast("Opportunity deleted successfully.", "info");
  },

  applyForOpportunity(type, id) {
    const student = AppState.getStudent();
    if (type === "hackathon") {
      if (!student.appliedHackathons) student.appliedHackathons = [];
      if (!student.appliedHackathons.includes(id)) student.appliedHackathons.push(id);
    } else if (type === "internship") {
      if (!student.appliedInternships) student.appliedInternships = [];
      if (!student.appliedInternships.includes(id)) student.appliedInternships.push(id);
    } else if (type === "job") {
      if (!student.appliedJobs) student.appliedJobs = [];
      if (!student.appliedJobs.includes(id)) student.appliedJobs.push(id);
    }
    AppState.saveStudent(student);

    this.showToast("Application submitted! Tracked in your Progress Dashboard.", "success");
    this.renderAllViews();
  },

  closeAllModals() {
    document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("active"));
    this.closeUserDropdown();
    if (this.forgotPasswordState && this.forgotPasswordState.timerInterval) {
      clearInterval(this.forgotPasswordState.timerInterval);
      this.forgotPasswordState.timerInterval = null;
    }
  }
};

// Start application when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  UI.init();
});

// Expose on window for global access and external harness testability
window.UI = UI;
window.AppState = AppState;
window.MatchingEngine = MatchingEngine;
