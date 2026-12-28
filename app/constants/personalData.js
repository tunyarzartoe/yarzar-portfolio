import {
  FaBug,
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJava,
  FaJs,
  FaNode,
  FaReact,
} from "react-icons/fa";
import {
  SiDotnet,
  SiFirebase,
  SiFramer,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import KUMO from "../../public/logos/kumo_logo.jpeg";
import HM from "../../public/logos/hm_logo.jpeg";
import EC from "../../public/logos/es_logo.jpeg";
import TU from "../../public/logos/tu_logo.png";
import DF from "../../public/logos/default-logo-img.jpg";
import P5 from "../../public/works/project-social-app.png";

import AI_CARBON_LOGO from "@/public/logos/ai-carbon-logo.png";
import RECIPE_LOGO from "@/public/logos/recipe-logo.svg";
import J4U_LOGO from "@/public/logos/j4u-logo.svg";
import SOCIAL_LOGO from "@/public/logos/social-logo.svg";
import JAPANESE_STUDY_LOGO from "@/public/logos/japanese-study-logo.svg";
import MAC_PORTFOLIO_LOGO from "@/public/logos/mac-portfolio-logo.svg";
import YSK from "@/public/logos/ysk_logo.jpg";
import TOKYO_ASAHI from "@/public/logos/tokyo-asahi-academy-logo.svg";
import TOKYO_IT from "@/public/logos/tokyo-itkaikei-logo.svg";

export const personalData = [
  {
    title: "expertise",
    type: "expertise",
    info: [
      {
        title: "Frontend Development",
        icons: [
          { icon: <FaHtml5 style={{ fontSize: "30px", color: "#E44D26" }} /> },
          { icon: <FaCss3 style={{ fontSize: "30px", color: "#264de4" }} /> },
          { icon: <FaJs style={{ fontSize: "30px", color: "#F0DB4F" }} /> },
          { icon: <SiTypescript style={{ fontSize: "30px", color: "#3178C6" }} /> },
          { icon: <FaReact style={{ fontSize: "30px", color: "#61DAFB" }} /> },
          { icon: <SiNextdotjs style={{ fontSize: "30px" }} className="text-slate-900 dark:text-white" /> },
          { icon: <SiTailwindcss style={{ fontSize: "30px", color: "#38BDF8" }} /> },
          { icon: <SiFramer style={{ fontSize: "30px", color: "#0055FF" }} /> },
        ],
      },
      {
        title: "Backend Development",
        icons: [
          { icon: <FaJava style={{ fontSize: "30px", color: "#007396" }} /> },
          { icon: <SiSpringboot style={{ fontSize: "30px", color: "#6DB33F" }} /> },
          { icon: <SiDotnet style={{ fontSize: "30px", color: "#512BD4" }} /> },
          { icon: <SiNodedotjs style={{ fontSize: "30px", color: "#68A063" }} /> },
          { icon: <SiPython style={{ fontSize: "30px", color: "#306998" }} /> },
        ],
      },
      {
        title: "Database",
        icons: [
          { icon: <SiMysql style={{ fontSize: "30px", color: "#4479A1" }} /> },
          { icon: <SiMongodb style={{ fontSize: "30px", color: "#47A248" }} /> },
          { icon: <SiFirebase style={{ fontSize: "30px", color: "#FFCA28" }} /> },
        ],
      },
    ],
  },
  {
    title: "experience",
    type: "experience",
    info: [
      {
        title: "Junior Software Developer - KUMO SOLUTIONS Co. Ltd (incl. Evercomm SG / CO2 Connect)",
        year: "2023.06 - 2024.09",
        logo: KUMO,
      },
      {
        title: "Java Web Development (OJT) - Host Myanmar Mandalay",
        year: "2023.03 - 2023.06",
        logo: HM,
      },
      {
        title: "Technical Staff (技術職員) - YSK Japanese Language School",
        year: "2022.07 - 2023.02",
        logo: YSK,
      },
    ],
  },
  {
    title: "Education",
    type: "Education",
    info: [
      {
        title: "東京ITプログラミング＆会計専門学校 ITビジネス学科",
        year: "2026.04 - 2028.03 (卒業見込み)",
        logo: TOKYO_IT,
      },
      {
        title: "東京朝日アカデミー日本語学校 (Tokyo Asahi Academy)",
        year: "2024.10 - 2026.03",
        logo: TOKYO_ASAHI,
      },
      {
        title: "Host Myanmar Software Solutions Mandalay (Java Web Development)",
        year: "2022.10 - 2023.05",
        logo: HM,
      },
      {
        title: "YSK Japanese Language School",
        year: "2020.05 - 2022.06",
        logo: YSK,
      },
      {
        title: "Mandalay Technological University (MTU)",
        year: "2017.12 - 2020.04",
        logo: TU,
      },
    ],
  },
  {
    title: "Certifications",
    type: "Certifications",
    info: [
      {
        title: "Java™プログラミング能力認定試験 ３級 (Certify Java Level 3)",
        year: "2026.11",
        logo: DF,
      },
      {
        title: "Gemini 認定学生 (Google Gemini Certified Student)",
        year: "2026.09",
        logo: DF,
      },
      {
        title: "JLPT N2 (日本語能力試験 N2 合格)",
        year: "2025.12",
        logo: DF,
      },
      {
        title: "JLPT N3 (日本語能力試験 N3 合格)",
        year: "2024.07",
        logo: DF,
      },
      {
        title: "Java Web Development Course - Host Myanmar Mandalay",
        year: "2023.06",
        logo: HM,
      },
      {
        title: "JLPT N4 (日本語能力試験 N4 合格)",
        year: "2022.12",
        logo: DF,
      },
    ],
  },
];

export const certificationsData = [
  {
    id: "java-programming-level-3",
    title: "Java™ Programming Proficiency Test Level 3",
    japaneseTitle: "Java™プログラミング能力認定試験 ３級",
    issuer: "Certify Information Processing Proficiency Accreditation Committee (サーティファイ情報処理能力認定委員会)",
    issuerShort: "Certify / サーティファイ",
    date: "Nov 2026",
    category: "Software Engineering",
    badge: "Java Level 3",
    status: "Certified",
    score: "Passed (合格)",
    description:
      "Japanese certification measuring practical Java programming fundamentals, object-oriented programming concepts, basic algorithms, and structured code writing.",
    skills: ["Java", "Object-Oriented Programming", "Control Flow", "Exception Handling"],
    credentialId: "証第261117T00018号",
    verificationUrl: "/java3_certificate.pdf",
    featured: true,
  },
  {
    id: "gemini-cert",
    title: "Gemini Certified Student",
    japaneseTitle: "Gemini 認定学生",
    issuer: "Google",
    issuerShort: "Google",
    date: "Sep 2026",
    category: "AI & Development",
    badge: "Gemini Certified",
    status: "Certified",
    score: "Certified",
    description:
      "Recognizes foundational knowledge of applying Google Gemini models and the Gemini API to practical application workflows.",
    skills: ["Gemini API", "Prompt Design", "Web Integration"],
    credentialId: "GEMINI-STUDENT-202609",
    verificationUrl: "https://github.com/tunyarzartoe",
    featured: true,
  },
  {
    id: "jlpt-n2",
    title: "Japanese-Language Proficiency Test (JLPT) N2",
    japaneseTitle: "日本語能力試験 N2 合格",
    issuer: "Japan Educational Exchanges and Services / The Japan Foundation",
    issuerShort: "JEES / Japan Foundation",
    date: "Dec 2025",
    category: "Language",
    badge: "JLPT N2",
    status: "Certified",
    score: "Passed",
    description:
      "Everyday and workplace Japanese proficiency: capable of communicating in Japanese on the job, writing basic business emails, and reading technical documentation.",
    skills: ["Workplace Japanese", "Business Emails", "Technical Reading", "Kanji"],
    credentialId: "JLPT-N2-202512",
    verificationUrl: "https://www.jlpt.jp/e/",
    featured: true,
  },
  {
    id: "jlpt-n3",
    title: "Japanese-Language Proficiency Test (JLPT) N3",
    japaneseTitle: "日本語能力試験 N3 合格",
    issuer: "Japan Educational Exchanges and Services / The Japan Foundation",
    issuerShort: "JEES / Japan Foundation",
    date: "Jul 2024",
    category: "Language",
    badge: "JLPT N3",
    status: "Certified",
    score: "Passed",
    description:
      "Intermediate Japanese proficiency: reading and understanding everyday materials and following daily conversations.",
    skills: ["Daily Conversation", "Grammar & Vocabulary", "Reading Comprehension"],
    credentialId: "JLPT-N3-202407",
    verificationUrl: "https://www.jlpt.jp/e/",
    featured: false,
  },
  {
    id: "java-web-dev",
    title: "Java Web Development Certificate",
    japaneseTitle: "Java Web開発 修了認定",
    issuer: "HOST MYANMAR Software Solutions (Mandalay)",
    issuerShort: "HOST MYANMAR",
    date: "Jun 2023",
    category: "Software Engineering",
    badge: "Java Web",
    status: "Certified",
    score: "Completed",
    description:
      "Practical training covering Java Core, Spring Boot, RESTful APIs, relational databases with MySQL, and OJT team development.",
    skills: ["Java", "Spring Boot", "MySQL", "OOP", "MVC"],
    credentialId: "HM-JAVA-202306",
    verificationUrl: "https://github.com/tunyarzartoe",
    featured: true,
  },
  {
    id: "jlpt-n4",
    title: "Japanese-Language Proficiency Test (JLPT) N4",
    japaneseTitle: "日本語能力試験 N4 合格",
    issuer: "Japan Educational Exchanges and Services / The Japan Foundation",
    issuerShort: "JEES / Japan Foundation",
    date: "Dec 2022",
    category: "Language",
    badge: "JLPT N4",
    status: "Certified",
    score: "Passed",
    description:
      "Foundational Japanese proficiency: understanding basic vocabulary, kanji, and everyday conversations.",
    skills: ["Basic Japanese", "Hiragana & Katakana", "Basic Kanji"],
    credentialId: "JLPT-N4-202212",
    verificationUrl: "https://www.jlpt.jp/e/",
    featured: false,
  },
];

export const experienceData = [
  {
    id: "kumo",
    role: "Junior Software Developer",
    roleJapanese: "ジュニアソフトウェア開発者",
    company: "KUMO SOLUTIONS Co. Ltd",
    companyJapanese: "クモソリューションズ株式会社（Evercomm Singapore / CO2 Connect 案件含む）",
    location: "Mandalay, Myanmar",
    period: "Jun 2023 – Sep 2024",
    duration: "1 yr 4 mos",
    type: "Full-time",
    logo: KUMO,
    current: false,
    description:
      "Worked as a Junior Software Developer on web applications and client projects including Evercomm Singapore and CO2 Connect (CO2X).",
    highlights: [
      "Built reusable frontend UI components and dashboards in React.js and JavaScript.",
      "Handled Redux state management, MongoDB data operations, and RESTful API integration with backend services using Node.js.",
      "Contributed to Evercomm Singapore IoT energy and carbon analytics dashboard interfaces and responsive layouts.",
      "Collaborated using Git/GitHub in team code reviews and iterative sprints."
    ],
    techStack: ["React.js", "Redux", "JavaScript", "Node.js", "MongoDB", "REST APIs", "Git"],
  },
  {
    id: "host-myanmar-ojt",
    role: "Java Web Development (OJT)",
    roleJapanese: "Java Web 開発（OJT実務研修）",
    company: "Host Myanmar Software Solutions",
    companyJapanese: "Host Myanmar - Mandalay",
    location: "Mandalay, Myanmar",
    period: "Mar 2023 – Jun 2023",
    duration: "4 mos",
    type: "OJT",
    logo: HM,
    current: false,
    description:
      "Completed On-the-Job Training building web applications with Java, Spring Boot, and MySQL following formal coursework.",
    highlights: [
      "Implemented server-side logic and CRUD endpoints using Java and Spring Boot.",
      "Designed relational schemas and SQL queries in MySQL.",
      "Built responsive frontend views using HTML, CSS, Bootstrap, and JavaScript."
    ],
    techStack: ["Java", "Spring Boot", "MySQL", "JavaScript", "Bootstrap", "HTML/CSS"],
  },
  {
    id: "ysk",
    role: "Technical Staff",
    roleJapanese: "技術職員",
    company: "YSK Japanese Language School",
    companyJapanese: "YSK 日本語学校",
    location: "Mandalay, Myanmar",
    period: "Jul 2022 – Feb 2023",
    duration: "8 mos",
    type: "Staff",
    logo: YSK,
    current: false,
    description:
      "Supported school IT systems, student administrative tools, and day-to-day technical operations.",
    highlights: [
      "Maintained school computers, network setup, and digital teaching materials.",
      "Assisted staff and students with technical troubleshooting and internal web updates."
    ],
    techStack: ["IT Support", "Web Maintenance", "HTML/CSS"],
  },
  {
    id: "self-driven-projects",
    role: "Personal & Academic Software Projects (C# / .NET, React, Next.js)",
    roleJapanese: "個人開発・専門学校制作（C# / .NET・Webアプリ）",
    company: "GitHub & Tokyo IT College",
    companyJapanese: "個人開発 / 東京ITプログラミング＆会計専門学校",
    location: "Tokyo, Japan",
    period: "2024 – Present",
    duration: "Ongoing",
    type: "Projects",
    logo: DF,
    current: true,
    description:
      "Continuing full-stack and backend practice in Tokyo alongside coursework, including ASP.NET Core APIs, PWA tools, and Japanese learning apps.",
    highlights: [
      "Built C# / ASP.NET Core training and API repositories (DotNetBasic, DotNetTrainingBatch4, Batch4.Api.StudentResultManagementSystem) using Entity Framework and SQL Server/MySQL.",
      "Developed Japanese Self-Study Guide (JLPT N5–N1 study app), CO2 Compass PWA (with Gemini API & Open-Meteo API), and 冷蔵庫会議 (Reizouko Kaigi)."
    ],
    techStack: ["C#", ".NET Core", "ASP.NET Core", "React", "Next.js", "Java", "SQL Server", "GitHub"],
  },
];

export const educationData = [
  {
    id: "tokyo-it",
    school: "Tokyo IT Programming & Accounting College",
    schoolJapanese: "東京ITプログラミング＆会計専門学校",
    location: "Tokyo, Japan (東京都)",
    degree: "IT Business Department",
    degreeJapanese: "ITビジネス学科（2028年3月 卒業見込み）",
    period: "Apr 2026 – Mar 2028",
    status: "Enrolled",
    current: true,
    logo: TOKYO_IT,
    description:
      "Studying software development, Java, Python, JavaScript, database systems, and business IT practices in Tokyo.",
    coursework: ["Java", "Python", "JavaScript", "Web Systems", "Database Design"],
  },
  {
    id: "tokyo-asahi",
    school: "Tokyo Asahi Academy Japanese Language School",
    schoolJapanese: "東京朝日アカデミー日本語学校",
    location: "Tokyo, Japan (東京都)",
    degree: "Japanese Language Course",
    degreeJapanese: "日本語学科 卒業",
    period: "Oct 2024 – Mar 2026",
    status: "Graduated",
    current: false,
    logo: TOKYO_ASAHI,
    description:
      "Completed Japanese language studies in Tokyo and passed JLPT N2 in December 2025.",
    coursework: ["JLPT N2", "Business Japanese", "Reading & Writing", "Communication"],
  },
  {
    id: "host-myanmar-edu",
    school: "HOST MYANMAR Software Solutions",
    schoolJapanese: "HOST MYANMAR (Java Web Development)",
    location: "Mandalay, Myanmar",
    degree: "Java Web Development Course",
    degreeJapanese: "Java Web開発コース 修了",
    period: "Oct 2022 – May 2023",
    status: "Completed",
    current: false,
    logo: HM,
    description:
      "Training in Java programming, Spring Boot web development, OOP principles, and MySQL database design.",
    coursework: ["Java", "Spring Boot", "MySQL", "REST APIs"],
  },
  {
    id: "ysk-school",
    school: "YSK Japanese Language School",
    schoolJapanese: "YSK 日本語学校",
    location: "Mandalay, Myanmar",
    degree: "Japanese Language Studies",
    degreeJapanese: "日本語学習コース",
    period: "May 2020 – Jun 2022",
    status: "Completed",
    current: false,
    logo: YSK,
    description:
      "Foundational Japanese grammar, kanji, reading, and listening studies leading to JLPT N4.",
    coursework: ["Japanese Grammar", "Kanji", "Conversation", "Reading"],
  },
  {
    id: "mtu",
    school: "Mandalay Technological University (MTU)",
    schoolJapanese: "ミャンマー技術大学 (Mandalay Technological University)",
    location: "Mandalay, Myanmar",
    degree: "Engineering Studies",
    degreeJapanese: "工学専攻（2020年4月 中退）",
    period: "Dec 2017 – Apr 2020",
    status: "Attended (2017–2020)",
    current: false,
    logo: TU,
    description:
      "Studied university engineering fundamentals, mathematics, and computing concepts prior to transitioning to software development.",
    coursework: ["Engineering Mathematics", "Computing Fundamentals", "Logic & Algorithms"],
  },
];

export const servicesData = [
  {
    icon: <FaFigma style={{ fontSize: "30px", color: "#0055FF" }} />,
    title: "UI Implementation",
  },
  {
    icon: <SiJavascript style={{ fontSize: "30px", color: "#F0DB4F" }} />,
    title: "Web Development",
  },
  {
    icon: <FaReact style={{ fontSize: "30px", color: "#61DAFB" }} />,
    title: "Frontend Apps",
  },
  {
    icon: <FaBug style={{ fontSize: "30px", color: "#2d2d2d" }} />,
    title: "Debugging & Maintenance",
  },
  {
    icon: <FaNode style={{ fontSize: "30px", color: "#68A063" }} />,
    title: "Backend APIs",
  },
];

export const workData = [
  {
    id: 4,
    description:
      "A Japanese self-study web app covering hiragana, katakana, vocabulary, grammar, kanji quizzes, and JLPT N5–N1 study content with light/dark theme support.",
    title: "学習ガイド",
    name: "Japanese Self-Study Guide",
    role: "Personal Project",
    period: "Aug 2026 – Sep 2026",
    images: [{ url: JAPANESE_STUDY_LOGO }],
    logo: JAPANESE_STUDY_LOGO,
    languages: ["React.js", "React Router", "CSS3"],
    demoLink: "https://japanese-self-study-guide.vercel.app/",
    githubLink: "https://github.com/tunyarzartoe/japanese-self-study-guide",
    lang: { name: "ReactJs", icon: "FaReact" },
  },
  {
    id: 3,
    description:
      "Japanese carbon footprint tracker and PWA started as a 5-person college team project. Calculates daily CO2 emissions, integrates Open-Meteo weather data, and generates reduction suggestions via Gemini API.",
    title: "CO2 Compass",
    name: "AI Carbon Calculator (CO2 Compass)",
    role: "Team Project (Frontend & AI Logic)",
    period: "May 2026 – Jul 2026",
    images: [{ url: AI_CARBON_LOGO }],
    logo: AI_CARBON_LOGO,
    languages: ["HTML5", "CSS3", "JavaScript", "PWA", "Gemini API", "Open-Meteo API"],
    demoLink: "https://ai-carbon-calculator.vercel.app/",
    githubLink: "https://github.com/tunyarzartoe/ai-carbon-calculator",
    lang: { name: "JavaScript", icon: "FaJs" },
  },
  {
    id: 2,
    description:
      "A Burmese traditional recipe collection SPA with category browsing, ingredient lists, and cooking instructions managed with MobX.",
    title: "Recipe App",
    name: "Burmese Recipe App",
    role: "Personal Project",
    period: "Apr 2023 – May 2023",
    images: [{ url: RECIPE_LOGO }],
    logo: RECIPE_LOGO,
    languages: ["React.js", "MobX", "React Router", "CSS3"],
    demoLink: "https://burmese-recipe-app-iota.vercel.app/",
    githubLink: "https://github.com/tunyarzartoe/burmese-recipe-app",
    lang: { name: "ReactJs", icon: "FaReact" },
  },
  {
    id: 1,
    description:
      "Job portal frontend connecting job seekers and companies, featuring multi-criteria filtering, saved jobs, Redux state management, and REST API authentication flows.",
    title: "J4U",
    name: "J4U - Job Portal Platform",
    role: "Personal Project",
    period: "Oct 2023 – Jan 2024",
    images: [{ url: J4U_LOGO }],
    logo: J4U_LOGO,
    languages: ["React.js", "Redux", "React Router", "Axios", "Bootstrap"],
    demoLink: "https://j4u-frontend.vercel.app/",
    githubLink: "https://github.com/tunyarzartoe/j4u-frontend",
    lang: { name: "ReactJs", icon: "FaReact" },
  },
  {
    id: 5,
    description:
      "An interactive portfolio styled after macOS with draggable windows, a dock, and command-based navigation.",
    title: "Mac Portfolio",
    name: "macOS-Style Interactive Portfolio",
    role: "Personal Project",
    period: "2024",
    images: [{ url: MAC_PORTFOLIO_LOGO }],
    logo: MAC_PORTFOLIO_LOGO,
    languages: ["Next.js", "TypeScript", "Tailwind CSS"],
    demoLink: "https://yarzardevportfolio.vercel.app/",
    githubLink: "https://github.com/tunyarzartoe/mac-portfolio",
    lang: { name: "Next.js", icon: "SiNextdotjs" },
  },
  {
    id: 6,
    description:
      "Responsive social networking web app built with React and Redux, featuring posts, user feeds, author profiles, and comments via REST APIs.",
    title: "Social App",
    name: "React Social App",
    role: "Personal Project",
    period: "2023",
    images: [{ url: P5 }],
    logo: SOCIAL_LOGO,
    languages: ["React.js", "Redux", "Bootstrap", "Axios", "REST APIs"],
    demoLink: "https://react-social-app-gules.vercel.app",
    githubLink: "https://github.com/tunyarzartoe/ReactSocialApp",
    lang: { name: "ReactJs", icon: "FaReact" },
  },
];
