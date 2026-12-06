export const navLinksdata = [
  { _id: 1001, title: "Home", link: "home" },
  { _id: 1002, title: "About", link: "about" },
  { _id: 1003, title: "Expertise", link: "expertise" },
  { _id: 1004, title: "Skills", link: "skills" },
  { _id: 1005, title: "Projects", link: "projects" },
  { _id: 1006, title: "Experience", link: "experience" },
  { _id: 1007, title: "Contact", link: "contact" },
];

export const profile = {
  name: "Md. Amirul Islam",
  shortName: "Amirul",
  title: "Full Stack Software Engineer",
  focus: ".NET & React",
  location: "Dhaka, Bangladesh",
  summary:
    "Full Stack Software Engineer with 4 years of professional experience developing enterprise applications using C#, ASP.NET Core, Microsoft SQL Server, React, and TypeScript.",
  highlights: [
    "Currently working at Fortis Infotech Ltd.",
    "Enterprise application experience supporting 15,000+ employees",
    "Achieved 60% payroll processing improvement through SQL optimization",
    "Focused on scalable architecture, database optimization, and enterprise software",
  ],
};

export const overview = {
  experience: "4 Years",
  position: "Software Developer",
  backend: "C#, ASP.NET Core, Web API, ADO.NET",
  frontend: "React.js, Next.js, TypeScript",
  state: "Redux Toolkit",
  database: "SQL Server, PostgreSQL, MongoDB",
  architecture: "Clean Architecture, SOLID",
  server: "IIS, Linux, Nginx",
  domains: "HRMS, ERP, POS, Inventory, E-Commerce",
};

export const skillsData = {
  backend: [
    "C#",
    "OOP",
    ".NET 6/8/10",
    "ASP.NET Core MVC",
    "ASP.NET Core Web API",
    "Entity Framework Core",
    "ADO.NET",
    "LINQ",
    "RESTful APIs",
    "JWT",
    "Dependency Injection",
  ],
  frontend: [
    "React.js",
    "Next.js",
    "Svelte",
    "JavaScript",
    "TypeScript",
    "jQuery",
    "Redux Toolkit",
    "HTML5",
    "CSS3",
    "Bootstrap 5",
    "Tailwind CSS",
  ],
  database: [
    "Microsoft SQL Server",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Advanced T-SQL",
    "Stored Procedures",
    "Query Optimization",
    "Index Tuning",
    "Database Design",
  ],
  architecture: [
    "Clean Architecture",
    "N-Tier Architecture",
    "SOLID Principles",
    "Repository Pattern",
    "Unit of Work",
    "Modular Monolith",
  ],
  deployment: [
    "IIS & Windows Server",
    "Linux VPS & Nginx",
    "Docker Fundamentals",
    "Azure DevOps",
    "Git & GitHub",
    "Visual Studio",
    "VS Code",
    "Postman & Swagger",
  ],
};

export const domainData = [
  {
    id: 1,
    title: "HRMS & Payroll",
    items: [
      "Employee Management",
      "Recruitment Management",
      "Attendance & Leave",
      "Payroll Processing",
      "Tax & Bonus Management",
      "Service Charge Management",
      "HR Reports & Reconciliation",
    ],
  },
  {
    id: 2,
    title: "Inventory & Supply Chain",
    items: [
      "Indent & Requisition",
      "Purchase Order (PO)",
      "Goods Receive Note (GRN)",
      "Quality Control (QC)",
      "Issue & Distribution",
      "Stock Adjustment & Transfer",
      "Warehouse / Store / Rack / Bin",
      "Supplier & Purchase Management",
    ],
  },
  {
    id: 3,
    title: "ERP & Workflow",
    items: [
      "Gate Pass In/Out",
      "Gate Pass Approval Workflow",
      "IOU Management",
      "Service Work Order",
      "Visitor Management",
      "Multi-Level Approvals",
      "Role-Based Permissions",
    ],
  },
  {
    id: 4,
    title: "Other Applications",
    items: [
      "Land Management",
      "Bill Tracking",
      "Point of Sale (POS)",
      "E-Commerce Management",
      "Resort Management",
      "Vendor Management (VMS)",
    ],
  },
];

export const achievementsData = [
  {
    id: 1,
    label: "Enterprise HRMS",
    value: "15,000+",
    detail: "Employees supported",
  },
  {
    id: 2,
    label: "Payroll Optimization",
    value: "60%",
    detail: "Faster processing time",
  },
  {
    id: 3,
    label: "Offline POS",
    value: "IndexedDB",
    detail: "Offline-first support",
  },
  {
    id: 4,
    label: "ERP Modules",
    value: "Multi",
    detail: "Integrated business systems",
  },
];

export const projectsData = [
  {
    id: 1,
    title: "Enterprise HRIS & Payroll System",
    description:
      "End-to-end HR and payroll platform covering employee management, attendance, leave, recruitment, tax, bonus, service charge, and reconciliation — with SQL performance work that cut payroll processing time by 60%.",
    tags: ["ASP.NET Core", "React", "TypeScript", "Redux Toolkit", "SQL Server"],
    featured: true,
    highlights: [
      "Employee and HR Management",
      "Payroll, Tax and Bonus Processing",
      "Attendance and Leave Management",
      "Recruitment and Service Charge",
      "Reporting and Reconciliation",
      "SQL Performance Optimization",
    ],
  },
  {
    id: 2,
    title: "Enterprise Inventory & ERP System",
    description:
      "Integrated inventory and ERP workflows spanning indent, requisition, purchase order, GRN, quality control, issue, stock transfer, and multi-warehouse operations with admin and employee dashboards.",
    tags: ["ASP.NET Core Web API", "EF Core", "React", "TypeScript", "SQL Server"],
    featured: true,
    highlights: [
      "Indent and Requisition Management",
      "Purchase Order and GRN",
      "Quality Control and Inventory Issue",
      "Stock Adjustment and Transfer",
      "Multi-Company / Multi-Warehouse",
      "Admin and Employee Dashboards",
    ],
  },
  {
    id: 3,
    title: "Offline-First POS System",
    description:
      "Multi-terminal point of sale with IndexedDB-backed offline transactions, barcode management, inventory synchronization, and sales dashboards for uninterrupted retail operations.",
    tags: ["ASP.NET Core Web API", "React", "IndexedDB", "SQL Server"],
    featured: false,
    highlights: [
      "Offline Transaction Processing",
      "Barcode Management",
      "Multi-Terminal Operations",
      "Inventory Synchronization",
      "Sales Dashboard",
    ],
  },
  {
    id: 4,
    title: "E-Commerce Platform",
    description:
      "Full-stack commerce experience with product catalog, shopping cart, checkout, order management, invoice generation, and REST API integration built on ASP.NET Core and Next.js.",
    tags: ["ASP.NET Core Web API", "Next.js", "SQL Server"],
    featured: false,
    highlights: [
      "Product Catalog",
      "Shopping Cart and Checkout",
      "Order Management",
      "Invoice Generation",
      "REST API Integration",
    ],
  },
];

export const experienceData = [
  {
    id: 1,
    role: "Software Developer",
    company: "Fortis Infotech Ltd.",
    location: "Dhaka, Bangladesh",
    period: "September 2024 – Present",
    bullets: [
      "Developing and maintaining enterprise HRMS and ERP applications",
      "Working on Payroll, Attendance, Leave, Recruitment, Tax, and Bonus modules",
      "Building inventory workflows including IND, REQ, PO, GRN, QC, and Issue",
      "Implementing stock adjustment, stock transfer, and warehouse management",
      "Developing Gate Pass, IOU, Service Work Order, and Visitor Management workflows",
      "Building React and TypeScript dashboards and frontend modules",
      "Optimizing SQL queries and improving application performance",
      "Deploying and maintaining applications on IIS and Linux environments",
    ],
  },
  {
    id: 2,
    role: "Web Developer",
    company: "Classic IT & Sky Mart Ltd.",
    location: "Dhaka, Bangladesh",
    period: "February 2023 – September 2024",
    bullets: [
      "Developed full-stack e-commerce applications",
      "Built React.js and Redux-based POS modules",
      "Implemented offline transactions using IndexedDB",
      "Developed inventory management solutions",
      "Worked on multi-warehouse and supplier management",
      "Integrated REST APIs for data synchronization",
    ],
  },
];

export const educationData = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "Daffodil International University (DIU)",
  year: "2022",
  cgpa: "3.79 / 4.00",
};

export const activitiesData = [
  "Participated in DIU Intra-University Programming Contests",
  "Participated in DIU CPC Take-Off Programming Contest",
  "Member of DIU Robotics Club",
  "Provided technical guidance and mentorship to junior developers",
];

export const infrastructureData = [
  "ASP.NET Core API deployment on IIS",
  "Linux VPS deployment using Nginx and systemd",
  "Next.js application deployment and process management",
  "Domain, reverse proxy, and HTTPS configuration",
  "SQL Server database configuration and application connectivity",
];

export const contactInfo = {
  email: "amirulislamamir412@gmail.com",
  phone: "+880 1773498884",
  github: "github.com/A-amirul",
  githubUrl: "https://github.com/A-amirul",
  linkedin: "linkedin.com/in/md-amirul-islam-518a2b261",
  linkedinUrl: "https://www.linkedin.com/in/md-amirul-islam-518a2b261/",
  resume: "/Md Amirul Islam-Resume.pdf",
};
