// ============================================================
//  PORTFOLIO DATA — edit everything here, nowhere else
// ============================================================
import SmartCampBoxVideo from "../assets/videos/SmartCampBox-Intro.mp4";
import Campbox_thumbnail from "../assets/images/camp-box/Thumbnail.webp";
import Campbox_dashboard from "../assets/images/camp-box/dashboard1.webp";
import Campbox_idea from "../assets/images/camp-box/idea.webp";
import Campbox_proof from "../assets/images/camp-box/proof.webp";
import Campbox_proof1 from "../assets/images/camp-box/proof1.webp";
import Campbox_mqtt from "../assets/images/camp-box/mqtt1.webp";
import Campbox_camp from "../assets/images/camp-box/camp.webp";
import Campbox_child from "../assets/images/camp-box/child.webp";
import Campbox_child1 from "../assets/images/camp-box/child1.webp";
import Campbox_api from "../assets/images/camp-box/api.webp";

export const personal = {
  name: "Pasindu Hansana",
  role: "Full Stack Software Engineer",
  tagline: "I design and build production-grade systems — from FinTech payment platforms processing real transactions at Advantage Group Australia, to AI-powered IoT frameworks published in international research.",
  headline: "Engineering production systems that matter.",
  location: "Sri Lanka",
  email: "gallagepasinduhansana@gmail.com",
  github: "https://github.com/pasindu-hansana",
  linkedin: "https://linkedin.com/in/pasindu-hansana",
  portfolio: "#",
  availableForWork: true,
  stats: [
    { value: "3+", label: "Years of Industry Experience" },
    { value: "4", label: "Production Systems" },
    { value: "FinTech", label: "Payments & Auth" },
    { value: "AI/ML", label: "Research Published" },
  ],
};

export const about = {
  headline: "Engineering is craft. I treat it that way.",
  bio: "Full Stack Software Engineer with three years of industry experience across FinTech, supply chain, and AI research. I've taken products from whiteboard to production — architecting backend services, designing frontend systems, building CI/CD pipelines, and deploying ML models powering it all.",
  bio2: "My research on an IoT–AI disaster management framework — Smart Camp Box — was published at ICTICM 2026. I focus on building systems that are reliable, observable, and built to scale.",
};

export const projects = [
  {
    id: "smart-camp-box",
    title: "Smart Camp Box",
    subtitle: "IoT & AI Disaster Relief System",
    year: "2026",
    tag: "Published — ICTICM 2026",
    type: "Research / Full Stack",
    color: "#2a1810",
    accent: "#f97316",
    cover: Campbox_dashboard,
    summary: "Designed and developed an integrated IoT–AI disaster relief framework for Sri Lanka, published at ICTICM 2026 — combining real-time sensor networks, ML-based risk prediction, and intelligent message routing into a single deployable platform.",
    description: `Smart Camp Box is Sri Lanka's first unified disaster relief camp management platform, integrating three intelligent subsystems into a single deployable solution for relief coordinators.\n\nThe system includes real-time flood and landslide risk monitoring using GPS elevation analysis, river gauge data, and watershed modelling. PAGES (Psycho-Attentional Gated Educational System) provides adaptive education support for children displaced in camps. SAAMP (Semantic-Aware Adaptive Message Prioritization) intelligently routes and prioritises MQTT messages under constrained network conditions.\n\nWe also developed Sri Lanka's first unified flood intelligence API — a single endpoint combining multiple live data sources for localised flood forecasting.`,
    role: "Lead Developer & Researcher",
    team: ["Kashmira S S", "Hansana G P", "Deerasinghe A D S N S"],
    supervisor: "Prof. Anuradha Jayakody & Ms. Shashika Lokuliyana",
    tech: ["MERN Stack", "Python", "TensorFlow","Arduino", "IoT", "MQTT", "REST APIs", "Tailwind CSS"],
    highlights: [
      "Published at ICTICM 2026",
      "3 intelligent subsystems in one platform",
      "Sri Lanka's first unified flood intelligence API",
      "Real-time multi-source crisis coordination",
    ],
    resources: {
      images: [
        { url: Campbox_dashboard, caption: "Real-time data dashboard" },
        { url: Campbox_camp, caption: "Camp management interface" },
        { url: Campbox_mqtt, caption: "MQTT message routing" },
        { url: Campbox_idea, caption: "Key Concept architecture" },
        { url: Campbox_proof, caption: "Trained ML Models Insights" },
        { url: Campbox_api, caption: "Flood intelligence API integration - First Unified API in Sri Lanka" },
        { url: Campbox_child1, caption: "Child education support - Focus Training" },
        { url: Campbox_child, caption: "Child education support - Cognitive Learning" },
      ],
      videos: [{ url: SmartCampBoxVideo, thumbnail: Campbox_thumbnail, caption: "GPS Fetching using IOT and Disaster Dashboard walkthrough" }],
    },
  },
  {
    id: "billypay",
    title: "BillyPay",
    subtitle: "Payment Processing Platform",
    year: "2026",
    tag: "Production",
    type: "FinTech / Full Stack",
    color: "#1a1810",
    accent: "#fb923c",
    cover: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
    summary: "Architected and deployed a production payment platform for Advantage Group Australia with Monoova integration, Keycloak RBAC authentication, real-time transaction monitoring, and automated reconciliation workflows.",
    description: `BillyPay is a production payment platform built for Advantage Group Australia. I led the full development lifecycle from system architecture design through to production deployment.\n\nThe backend is built on Node.js and Express.js with MongoDB, exposing RESTful APIs for payment processing, transaction management, and reconciliation. Authentication is handled via Keycloak with role-based access control — ensuring PCI-compliant access segregation.\n\nThe frontend (Next.js + TypeScript + Tailwind CSS) features real-time transaction dashboards with anomaly highlighting, audit trail visualization, and responsive UI architecture. The full CI/CD pipeline runs on GitLab with Docker containerisation and automated deployment to company-hosted production servers.`,
    role: "Full Stack Developer (Intern)",
    team: ["Advantage Group Australia"],
    supervisor: null,
    tech: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Keycloak", "Docker", "GitLab CI/CD"],
    highlights: [
      "End-to-end ownership from design to production",
      "Keycloak RBAC authentication",
      "Real-time transaction monitoring",
      "GitLab CI/CD with Docker",
    ],
    resources: {
      images: [
        { url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80", caption: "Transaction dashboard" },
        { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", caption: "Analytics & monitoring" },
        { url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80", caption: "Payment flow UI" },
      ],
      videos: [
        {
          url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
          caption: "Platform overview",
        },
      ],
    },
  },
  {
    id: "supplier-po-tracker",
    title: "Supplier PO Tracker",
    subtitle: "Live Desktop Supply Chain System",
    year: "2023–2025",
    tag: "Live at INQUBE",
    type: "Desktop / ML",
    color: "#1f1510",
    accent: "#ea580c",
    cover: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
    summary:
      "Designed and deployed a production supply chain management system for INQUBE Global — featuring ML-driven risk detection, real-time operational dashboards, automated workflows, and a Xamarin mobile companion app, reducing manual procurement effort by ~40%.",
    description: `Built and deployed a supply chain management system currently in production at INQUBE Global. The system replaced a heavily manual procurement process, reducing manual effort by approximately 40% through intelligent automation.\n\nThe architecture includes real-time supplier performance dashboards, ML-driven risk detection for procurement anomalies using Scikit-learn, inventory intelligence with trend analysis, and a Xamarin mobile companion app for order monitoring with push notifications.\n\nPower BI dashboards track KPIs across inventory turnover, fulfillment rates, and supplier accuracy. Business workflows are automated via Power Automate and Excel VBA integration, creating end-to-end process automation.`,
    role: "Lead Developer",
    team: ["INQUBE Global"],
    supervisor: "Mr. Neel Bandara (VP) · Mr. Chathushka Madushan (Sr. SWE)",
    tech: ["C#", "WPF", "Xamarin", "Python", "Scikit-learn", "Power BI", "Power Automate", "VB.NET"],
    highlights: ["~40% reduction in manual processing effort", "ML-driven risk detection", "Mobile companion app", "Live in production"],
    resources: {
      images: [
        { url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80", caption: "Supply chain dashboard" },
        { url: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80", caption: "Inventory tracking view" },
        { url: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&q=80", caption: "ML risk alerts panel" },
      ],
      videos: [],
    },
  },
  {
    id: "disaster-management-webapp",
    title: "Disaster Management Platform",
    subtitle: "AI-Powered Community Web App",
    year: "2025",
    tag: "Full Stack",
    type: "AI / Web",
    color: "#1a1410",
    accent: "#fdba74",
    cover: "https://images.unsplash.com/photo-1532996122720-e3c354a0b15b?w=1200&q=80",
    summary: "Built a full-stack community disaster response platform with TensorFlow-powered predictive analytics, real-time incident coordination, and Stripe-integrated funding workflows.",
    description: `A full-stack web platform for community disaster response coordination. Users can report incidents, coordinate aid, manage funding, and receive predictive alerts powered by ML models.\n\nArchitected on the MERN stack with a separate Python/Flask microservice serving TensorFlow-powered prediction endpoints. Stripe integration handles secure donation and funding flows. The admin dashboard provides real-time reporting and oversight of all active incidents with data visualization.`,
    role: "Full Stack Developer",
    team: ["SLIIT Group Project"],
    supervisor: null,
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Python", "TensorFlow", "Flask", "Stripe"],
    highlights: ["Predictive disaster analytics", "Community coordination features", "Stripe payment integration", "Admin reporting dashboard"],
    resources: {
      images: [
        { url: "https://images.unsplash.com/photo-1532996122720-e3c354a0b15b?w=800&q=80", caption: "Community alert map" },
        { url: "https://images.unsplash.com/photo-1466611653911-950815379187?w=800&q=80", caption: "Incident reporting flow" },
        { url: "https://images.unsplash.com/photo-1573164713714-d95e436058b6?w=800&q=80", caption: "Admin analytics dashboard" },
      ],
      videos: [
        {
          url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
          caption: "Platform demo",
        },
      ],
    },
  },
];

export const skills = {
  Languages: ["Python", "JavaScript", "TypeScript", "Java", "C#", "SQL"],
  Frontend: ["React.js", "Next.js", "Tailwind CSS", "WPF", "Xamarin"],
  Backend: ["Node.js", "Express.js", "Flask", "Spring Boot", "GraphQL"],
  Databases: ["MongoDB", "MySQL", "SQLite", "Firebase"],
  "AI & ML": ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
  "DevOps & Cloud": ["Docker", "GitLab CI/CD", "GitHub Actions", "GCP"],
};

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Advantage Group Australia",
    period: "2026 – Present",
    location: "Remote · Australia",
    highlights: [
      "Architected and built BillyPay payment platform with Keycloak RBAC and real-time transaction monitoring",
      "Designed responsive frontend architecture using Next.js, TypeScript, and Tailwind CSS",
      "Implemented GitLab CI/CD pipelines and Docker containerization for production deployments",
    ],
  },
  {
    role: "Full Stack Developer (Part-time)",
    company: "WEB MINDS",
    period: "2025 – 2026",
    location: "Sri Lanka",
    highlights: [
      "Developed and deployed client-facing web applications using React and Node.js",
      "Integrated third-party payment gateways and RESTful APIs",
      "Collaborated on system architecture and responsive UI design",
    ],
  },
  {
    role: "Supply Chain Data Analyst",
    company: "INQUBE Global",
    period: "2022 – 2025",
    location: "Sri Lanka",
    highlights: [
      "Designed and deployed Supplier PO Tracker — live in production at INQUBE Global",
      "Reduced manual procurement effort by ~40% with ML-driven risk detection automation",
      "Built Power BI dashboards, Xamarin mobile companion app, and Power Automate workflows",
    ],
  },
];

export const certifications = [
  [
    {
      title: "Microsoft Azure AI Engineer Associate (AI-102)",
      issuer: "Microsoft",
      date: "2026",
      highlights: [
        "Designed and implemented Azure AI solutions using Azure AI services",
        "Built, deployed, and managed generative AI and machine learning applications",
      ],
      credentialId: "AI-102-2026",
    },
    {
      title: "Google Cloud Professional Machine Learning Engineer",
      issuer: "Google Cloud",
      date: "2026",
      highlights: [
        "Designed, deployed, and optimized machine learning models on Google Cloud",
        "Managed end-to-end ML workflows, monitoring, and production deployment",
      ],
      credentialId: "GCP-PMLE-2026",
    },
    {
      title: "REST APIs Essential Training",
      issuer: "LinkedIn Learning",
      date: "2026",
      highlights: [
        "Learned REST API design principles, HTTP methods, and status codes",
        "Worked with API requests, authentication, and best practices for integration",
      ],
      credentialId: "LL-RESTAPI-2026",
    },
  ],
];

export const achievements = [
  {
    title: "Research Paper Published — ICTICM 2026",
    organization: "Smart Camp Box · SLIIT",
    date: "2026",
    highlights: [
      "IoT–AI disaster relief framework accepted at international conference",
      "Lead developer on Sri Lanka's first unified flood intelligence API",
    ],
  },
  {
    title: "40% Process Efficiency Gain",
    organization: "INQUBE Global",
    date: "2023",
    highlights: ["Supplier PO Tracker reduced manual procurement effort by ~40%", "System deployed live and adopted across operations team"],
  },
  {
    title: "Microsoft Azure AI Engineer Associate (AI-102)",
    issuer: "Microsoft",
    date: "2026",
    highlights: [
      "Designed and implemented Azure AI solutions using Azure AI services",
      "Built, deployed, and managed generative AI and machine learning applications",
    ],
    credentialId: "AI-102-2026",
  },
  {
    title: "Google Cloud Professional Machine Learning Engineer",
    issuer: "Google Cloud",
    date: "2026",
    highlights: [
      "Designed, deployed, and optimized machine learning models on Google Cloud",
      "Managed end-to-end ML workflows, monitoring, and production deployment",
    ],
    credentialId: "GCP-PMLE-2026",
  },
  {
    title: "REST APIs Essential Training",
    issuer: "LinkedIn Learning",
    date: "2026",
    highlights: [
      "Learned REST API design principles, HTTP methods, and status codes",
      "Worked with API requests, authentication, and best practices for integration",
    ],
    credentialId: "LL-RESTAPI-2026",
  },
];

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Achievements", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];
