export interface Project {
  id: string
  slug: string
  title: string
  category: string
  client: string
  year: string
  websiteUrl: string
  status: string
  description: string
  challenge: string
  solution: string
  results: string
  technologies: string[]
  images: string[]
  /** Not shown in the portfolio list, so it is kept out of the sitemap too. */
  unlisted?: boolean
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "taxall",
    title: "Taxall - AI-Powered Tax Solution",
    category: "FinTech / AI Integration",
    client: "General Public & Businesses",
    year: "2024",
    websiteUrl: "https://www.taxall.co.in/",
    status: "completed",
    description:
      "Developed an AI-powered tax solution platform to simplify income tax filing with automation, smart reports, and chatbot support.",
    challenge:
      "Users needed a simple, secure, and intelligent platform to manage and file taxes with minimal manual effort.",
    solution:
      "We built a full-stack platform using React and Spring Boot with integrated AI chatbot, secure login, and automated calculations.",
    results:
      "Improved user experience and accuracy in tax filing. Enabled seamless, quick, and reliable tax report generation and assistance.",
    technologies: ["React.js", "Spring Boot", "Java", "AI Chatbot", "MySQL"],
    images: ["/images/taxall23.webp", "/images/taxallpro.webp", "/images/taxall04.webp"],
  },
  {
    id: "2",
    slug: "tradeneeti",
    title: "Tradeneeti - Stock Market Training Institute",
    category: "Finance / Education",
    client: "Aspiring Traders & Investors",
    year: "2024",
    websiteUrl: "https://www.tradeneetiacademy.com/",
    status: "completed",
    description:
      "Tradeneeti is a financial stock market institute offering expert-led courses, real-time trading insights, and practical training.",
    challenge:
      "Many aspiring traders lacked proper guidance, market knowledge, and real-time learning opportunities in the stock trading domain.",
    solution:
      "We developed a digital platform for Tradeneeti, featuring interactive courses, live market updates, mentorship, and demo trading tools.",
    results:
      "Increased student engagement, enhanced trading knowledge, and improved confidence among learners entering the financial markets.",
    technologies: ["React.js", "Next.js", "Node.js", "MongoDB", "Trading APIs"],
    images: ["/images/tn1.webp", "/images/tn2.webp", "/images/tn3.webp"],
  },
  {
    id: "3",
    slug: "chilli-restaurant",
    title: "Chilli Restaurant - Dining Experience",
    category: "Restaurant",
    client: "Local Food Lovers",
    year: "2024",
    websiteUrl: "",
    status: "completed",
    description:
      "Chilli Restaurant is a vibrant dining spot located in Patna, Bihar, known for its delicious multi-cuisine menu and warm ambiance.",
    challenge:
      "The restaurant needed a modern digital presence to showcase its menu, ambiance, and attract more local customers.",
    solution:
      "We developed a responsive website highlighting the menu, special dishes, gallery, and easy reservation options for a better user experience.",
    results:
      "The restaurant saw increased footfall, improved customer engagement, and enhanced visibility in the Patna food scene.",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Firebase"],
    images: ["/images/chilli.webp", "/images/chilli02.webp", "/images/chilli03.webp"],
  },
  {
    id: "4",
    slug: "maa-ahilya-bai-hospital",
    title: "Maa Ahilya Bai Hospital - Healthcare Facility",
    category: "Hospital / Healthcare",
    client: "Patients & Local Community",
    year: "2024",
    websiteUrl: "https://maaahilyabai.com/",
    status: "completed",
    description:
      "Maa Ahilya Bai Hospital is a trusted healthcare facility in Kanpur Nagar, offering quality medical services and 24/7 emergency care.",
    challenge:
      "The hospital needed a digital platform to enhance patient engagement, share service details, and improve appointment accessibility.",
    solution:
      "We created a responsive website showcasing departments, emergency services, doctor profiles, and an easy appointment booking system.",
    results:
      "The hospital saw better patient communication, improved online visibility, and smoother operations for appointments and information access.",
    technologies: ["React.js", "HTML", "CSS", "JavaScript", "Firebase"],
    images: ["/images/hospital.webp", "/images/hospital022.webp", "/images/hospital033.webp"],
  },
  {
    id: "5",
    slug: "skin-cancer-classification",
    unlisted: true,
    title: "Skin Cancer Classification System",
    category: "AI / Healthcare",
    client: "Hospitals & Dermatology Clinics",
    year: "2024",
    websiteUrl: "",
    status: "completed",
    description:
      "Developed a machine learning-based system for early detection of skin cancer through medical image classification with 93% accuracy.",
    challenge:
      "Hospitals needed a fast, accurate tool to assist in diagnosing skin cancer from dermatoscopic images with minimal error.",
    solution:
      "We built a user-friendly platform that processes up to 200 images at once and provides instant, high-confidence predictions using ML algorithms.",
    results:
      "Enabled early diagnosis, reduced workload on doctors, and improved treatment outcomes through AI-powered decision support.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "Streamlit"],
    images: ["/images/cancerdet.webp", "/images/cancer2.webp", "/images/cancer3.webp"],
  },
  {
    id: "6",
    slug: "speaking-warrior",
    title: "Speaking Warrior - Public Speaking Academy",
    category: "Education / Coaching",
    client: "Aspiring Public Speakers & Professionals",
    year: "2024",
    websiteUrl: "https://speakingwarrior.in/",
    status: "completed",
    description:
      "Speaking Warrior is a premier public speaking and communication training platform dedicated to empowering individuals with confidence and clarity in their voice.",
    challenge:
      "Many professionals and students struggle with public speaking anxiety, lack of confidence, and ineffective communication skills, limiting their personal and career growth.",
    solution:
      "We developed a comprehensive digital platform offering structured courses, personalized coaching sessions, batch training programs, and interactive learning modules to build speaking confidence.",
    results:
      "Successfully launched a platform that has helped hundreds of individuals overcome speaking fears, improve communication skills, and achieve their personal and professional goals.",
    technologies: ["React.js", "Next.js", "Node.js", "MongoDB", "Video Streaming", "Payment Gateway"],
    images: ["/images/speaking.webp", "/images/spea1.webp", "/images/spea2.webp"],
  },
  {
    id: "7",
    slug: "ms-video",
    title: "MS Video - Photography & Videography Portfolio",
    category: "Creative / Portfolio",
    client: "Professional Photographers & Videographers",
    year: "2024",
    websiteUrl: "https://m-svideo.vercel.app/",
    status: "development",
    description:
      "MS Video is an innovative portfolio platform currently under active development, designed specifically for professional photographers and videographers to showcase their creative work with stunning visual presentations.",
    challenge:
      "Creative professionals need a sophisticated, modern platform to display their photography and videography work with high-quality image galleries, seamless video players, client booking systems, and portfolio management features.",
    solution:
      "We are actively developing a cutting-edge portfolio website featuring advanced gallery systems, optimized video streaming capabilities, integrated client booking and management tools, and a fully responsive design optimized for visual content across all devices.",
    results:
      "The platform is currently being built with modern technologies and will provide photographers and videographers with a professional online presence to attract clients, showcase their artistic vision, and manage their business operations efficiently.",
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Vercel",
      "Image Optimization",
      "Video Streaming",
      "Client Management System",
    ],
    images: [
      "/images/ms01.webp",
      "/images/ms02.webp",
      "/images/ms03.webp",
    ],
  },
  {
    id: "8",
    slug: "manglam-event",
    title: "Manglam Event - Premium Wedding & Event Planning",
    category: "Event Management / Wedding Planning",
    client: "Couples & Event Organizers",
    year: "2024",
    websiteUrl: "https://manglam-event.vercel.app/",
    status: "development",
    description:
      "Manglam Event is a premium wedding and event planning platform currently under development, bringing over 8 years of experience in creating magical weddings and unforgettable celebrations across India.",
    challenge:
      "Couples and event organizers need a comprehensive digital platform to plan, visualize, and manage their dream weddings and events with professional guidance, vendor coordination, and seamless execution from intimate ceremonies to grand celebrations.",
    solution:
      "We are developing an all-in-one event management platform featuring wedding planning tools, vendor marketplace, budget management, timeline coordination, guest management systems, and virtual venue tours to transform dreams into perfectly executed celebrations.",
    results:
      "The platform will revolutionize wedding and event planning by providing couples with professional-grade tools and expert guidance. With 8+ years of industry experience, Manglam Event will offer end-to-end solutions for creating magical celebrations that reflect each couple's unique love story.",
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "MongoDB",
      "Payment Gateway",
      "Calendar Integration",
      "Image Gallery",
      "Vendor Management System",
      "Real-time Chat",
    ],
    images: [
      "/images/mang01.webp",
      "/images/mang02.webp",
      "/images/mang03.webp",
    ],
  },
]

/** Titles are written "Name - what it is". */
export const projectName = (project: Project) => project.title.split(" - ")[0]
export const projectKind = (project: Project) => project.title.split(" - ")[1] ?? project.category
export const listedProjects = projects.filter((project) => !project.unlisted)
