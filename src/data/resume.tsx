import { Icons } from "@/components/icons";
import {
  Facebook,
  GithubIcon,
  HomeIcon,
  Instagram,
  Linkedin,
  NotebookIcon,
  Twitter,
  Globe,
  Github,
  FileText,
  ShoppingCart,
  MapPin,
  Stethoscope,
  HeartPulse,
  BrickWall,
  BrainCircuit,
  Home,
  Utensils
} from "lucide-react";


export const DATA = {
  name: "Muhammad Misbah Ul Hassan",
  initials: "DV",
  url: "https://dillion.io",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Full-Stack JavaScript Developer | React, Next.js, Node.js Enthusiast | Entrepreneur at Heart | Sharing & Building in Public",
  summary_one:
    "AI'm Muhammad Misbah Ul Hassan, a dedicated and detail-oriented Full-Stack JavaScript Developer with a strong command over modern web technologies like React.js, Next.js, Node.js, Express, MongoDB, and Firebase. With a deep passion for building clean, scalable, and user-focused web applications, I specialize in creating seamless user interfaces and robust backend systems.",
  summary_two:
    "I enjoy turning complex problems into simple, beautiful, and intuitive digital solutions. Whether it's building a blazing-fast frontend with React and Tailwind CSS or setting up powerful REST APIs and real-time features using Node.js and MongoDB — I’m always up for the challenge.",
  avatarUrl: "/me.webp",
  skills: [
    // Frontend
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
    "Chakra UI",
    "Ant Design",
    "ShadCN UI",
    "Aceternity UI",

    // State Management & API
    "Redux",
    "Redux Toolkit",
    "React Query",
    "Axios",
    "REST API",
    "GraphQL",

    // Backend & Database
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",

    // Tools & Platforms
    "Git",
    "GitHub",
    "Vercel",

    // Basics (to cover general development)
    "Responsive Design",
    "API Integration",
    "Version Control",
    "Frontend Architecture",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "MisbahUlHassan@protonmail.com",
    tel: "+92 319 5985750",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/misbah2004/misbahportfolio",
        icon: GithubIcon,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/muhammad-misbah-ul-hassan-1a2bb3268/",
        icon: Linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/_alpha0x",
        icon: Twitter,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/_alpha0x/",
        icon: Instagram,
        navbar: true,
      },
      Facebook: {
        name: "Facebook",
        url: "https://www.facebook.com/has.san.635358",
        icon: Facebook,
        navbar: true,
      },
    },
  },

  work: [
    // {
    //   company: "Freelance Web Developer",
    //   badges: [],
    //   href: "/",
    //   location: "Remote",
    //   title: "Software Engineer",
    //   logoUrl: "/freelancer.png",
    //   start: "May 2021",
    //   end: "October 2022 | Remote",
    //   description:
    //     "Implemented a custom Kubernetes controller in Go to automate the deployment of MySQL and ProxySQL custom resources in order to enable 2,000+ internal developers to instantly deploy their app databases to production. Wrote several scripts in Go to automate MySQL database failovers while maintaining master-slave replication topologies and keeping Zookeeper nodes consistent with changes.",
    // },
    {
      company: "HNH SOFT Tech Solutions",
      href: "/",
      badges: [],
      location: "Remote",
      title: "Full-Stack JavaScript Developer",
      logoUrl: "/hnh.png",
      start: "January 2025",
      end: "Present | On-site",
      description:
        "Implemented the Bitcoin discreet log contract (DLC) protocol specifications as an open source Typescript SDK. Dockerized all microservices and setup production kubernetes cluster. Architected a data lake using AWS S3 and Athena for historical backtesting of bitcoin trading strategies. Built a mobile app using react native and typescript.",
    },
  ],
  education: [
    {
      school: "Jinnah Public School",
      href: "/",
      degree: "Matriculation (Science)",
      logoUrl: "/education.avif",
      start: "2021",
      end: "2022",
      description:
        "Completed foundational education with a focus on science subjects, laying the groundwork for a future in technology and computer science.",
    },
    {
      school: "Government Degree Boys College, Razakabad",
      href: "/",
      degree: "PRE-Engineering",
      logoUrl: "/education.avif",
      start: "2023",
      end: "2024",
      description:
        "Studied core subjects like Mathematics, Physics, and Computer Science, strengthening analytical and problem-solving skills.",
    },
    {
      school: "Virtual University of Pakistan",
      href: "/",
      degree: "Bachelor's Degree in Computer Science (In Progress)",
      logoUrl: "/education.avif",
      start: "2025",
      end: "Present",
      description:
        "Pursuing a comprehensive computer science degree covering programming, web technologies, databases, and software engineering.",
    },
  ],
  projects: [
    {
      title: "RX100 - Real Estate Platform",
      href: "https://personal-real-state.vercel.app/",
      dates: "2024 - Present",
      active: true,
      description: "Digital platform connecting builders, agents, and customers for real estate transactions with exclusive network access.",
      technologies: [
        "Next.js",
        "Tailwind CSS",
        "Shadcn UI",
        "React.js"
      ],
      links: [
        {
          type: "Website",
          href: "https://personal-real-state.vercel.app/",
          icon: <Icons.globe className="size-3" />
        },
        {
          type: "Source",
          href: "https://github.com/",
          icon: <Icons.github className="size-3" />
        }
      ],
      image: "/projects/property.png"
    },
    {
      title: "FRA-Transfer - Frankfurt Airport Transfers",
      href: "https://nextjs-transfer511.vercel.app/",
      dates: "2024 - Present",
      active: true,
      description: "Reliable airport transfer service in Frankfurt offering punctual, comfortable, and safe transportation with easy online booking.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn UI"
      ],
      links: [
        {
          type: "Website",
          href: "https://nextjs-transfer511.vercel.app/",
          icon: <Icons.globe className="size-3" />
        },
        {
          type: "Source",
          href: "https://github.com/",
          icon: <Icons.github className="size-3" />
        }
      ],
      image: "/projects/transfer.png"
    },
    {
      title: "Skyshield Roofing",
      href: "https://roofing-website-two.vercel.app/",
      dates: "2024 - Present",
      active: true,
      description: "Premium roofing solutions provider offering expert craftsmanship and durable materials to protect homes with unmatched quality and service.",
      technologies: [
        "Next.js",
        "Tailwind CSS",
        "React.js",
        "Shadcn UI"
      ],
      links: [
        {
          type: "Website",
          href: "https://roofing-website-two.vercel.app/",
          icon: <Icons.globe className="size-3" />
        },
        {
          type: "Source",
          href: "https://github.com/",
          icon: <Icons.github className="size-3" />
        }
      ],
      image: "/projects/roofing.png"
    },
    {
      title: "Lilia AI Medical",
      href: "https://www.lilia-ai.com/",
      dates: "2023 - Present",
      active: true,
      description: "CNN/LLM solution for brain aneurysm detection with EHR/PACS integration.",
      technologies: [
        "Next.js",
        "TypeScript",
        "TensorFlow.js",
        "Tailwind CSS",
        "HL7/FHIR"
      ],
      links: [
        {
          type: "Website",
          href: "https://www.lilia-ai.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/lilia.png"
    },
    {
      title: "Sean Anyanwu E-Commerce",
      href: "https://09to05.vercel.app/",
      dates: "2023 - Present",
      active: true,
      description: "24/7 food delivery platform with real-time order tracking.",
      technologies: [
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Firebase",
        "Stripe"
      ],
      links: [
        {
          type: "Website",
          href: "https://09to05.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/09-to-05.png"
    },
    {
      title: "Lilia-Al - Brain Aneurysm Detection",
      href: "https://liliaai.vercel.app/",
      dates: "2024 - Present",
      active: true,
      description: "Advanced AI system for early detection of brain aneurysms through medical imaging analysis, helping save lives with high-accuracy identification.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "AI/ML",
        "Medical Imaging API"
      ],
      links: [
        {
          type: "Website",
          href: "https://liliaai.vercel.app/",
          icon: <Icons.globe className="size-3" />
        },
        {
          type: "Source",
          href: "https://github.com/",
          icon: <Icons.github className="size-3" />
        }
      ],
      image: "/projects/brain.png"
    }
  ],
} as const;
