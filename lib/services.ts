export interface Service {
  slug: string
  name: string
  heading: string
  metaTitle: string
  metaDescription: string
  intro: string
  offerings: { title: string; description: string }[]
  goodFit: string[]
  technologies: string[]
  faqs: { question: string; answer: string }[]
  projectSlugs: string[]
  industrySlugs: string[]
}

const remoteFaq = {
  question: "Do you work with clients outside India?",
  answer:
    "Yes. We are based in Greater Noida, India, and work with clients worldwide. Send your project through our contact form from anywhere and we will reply by email.",
}

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    heading: "Custom Web Development Services",
    metaTitle: "Custom Web Development Services",
    metaDescription:
      "Custom websites, online stores and web applications built with React and Next.js for clients worldwide. See our work and get a free project estimate.",
    intro:
      "We design and build websites and web applications around what your visitors need to do, whether that is booking an appointment, reading a menu, joining a course or buying a product. Every site is built to work well on phones as well as desktops.",
    offerings: [
      {
        title: "Business websites",
        description:
          "A clear, fast site that explains what you do and makes it easy for visitors to call, book or send an enquiry.",
      },
      {
        title: "E-commerce websites",
        description: "Online stores with product pages, a cart and payments, designed so that buying takes as few steps as possible.",
      },
      {
        title: "Web applications",
        description: "Customer portals, dashboards and booking systems that run in the browser, with secure sign-in.",
      },
      {
        title: "Progressive web apps",
        description: "Websites that people can add to their home screen and use much like an installed app.",
      },
      {
        title: "Content management",
        description: "A CMS set up around your content, so your own team can update pages without a developer.",
      },
      {
        title: "API development and integration",
        description: "Connections between your site and the payment, booking, CRM or other tools you already use.",
      },
    ],
    goodFit: [
      "Your business has no website yet, or the current one looks dated",
      "Visitors find your site but few of them get in touch",
      "Your site is slow or hard to use on a phone",
      "You need a web application that off-the-shelf tools do not cover",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL"],
    faqs: [
      {
        question: "How much does a website cost?",
        answer:
          "It depends on the number of pages, the features and the systems it connects to. Tell us what you need and we will send a free estimate before any work starts.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "It depends on the scope. After the discovery stage you get a project plan with the timeline, deliverables and key milestones.",
      },
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes. We review what the current site does well and rebuild the parts that hold it back. Existing page addresses can be kept or redirected so that search rankings carry over.",
      },
      remoteFaq,
    ],
    projectSlugs: ["maa-ahilya-bai-hospital", "tradeneeti", "chilli-restaurant", "speaking-warrior"],
    industrySlugs: ["healthcare", "retail", "education"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    heading: "Mobile App Development Services for iOS and Android",
    metaTitle: "Mobile App Development for iOS & Android",
    metaDescription:
      "Native and cross-platform mobile app development for iOS and Android, from app design to store release and support. Get a free project estimate.",
    intro:
      "We design and build mobile apps for iPhone and Android, from the first sketch to the app store release and the updates that follow. We help you choose between a native and a cross-platform app based on your users, features and budget.",
    offerings: [
      {
        title: "iOS and Android apps",
        description: "Native apps for when performance or deep access to device features matters most.",
      },
      {
        title: "Cross-platform apps",
        description: "One codebase for both iOS and Android, which usually means less to build and maintain.",
      },
      {
        title: "App UI/UX design",
        description: "Screen flows and prototypes you can try and comment on before development begins.",
      },
      {
        title: "Backend and APIs",
        description: "The accounts, data storage, notifications and payments that sit behind the app.",
      },
      {
        title: "App store release",
        description: "Help preparing the store listing and submitting the app to the App Store and Google Play.",
      },
      {
        title: "Maintenance and support",
        description: "Fixes, new features and updates for new versions of iOS and Android.",
      },
    ],
    goodFit: [
      "You have an app idea and need a team to design and build it",
      "Your customers use your service often enough to want an app",
      "Your staff need a mobile tool for work in the field",
      "You have an app that needs new features or ongoing maintenance",
    ],
    technologies: ["iOS", "Android", "React", "Node.js", "MongoDB", "PostgreSQL"],
    faqs: [
      {
        question: "Should I build a native or a cross-platform app?",
        answer:
          "Cross-platform suits many business apps because one codebase covers both iOS and Android. Native is the better choice when the app depends on heavy graphics, top performance or the newest device features.",
      },
      {
        question: "How much does it cost to build a mobile app?",
        answer:
          "The main factors are the number of screens, the platforms and the backend the app needs. Share your idea and we will send a free estimate.",
      },
      {
        question: "Do you support the app after launch?",
        answer:
          "Yes. We offer maintenance and support so that the app keeps working as phones and operating systems change.",
      },
      remoteFaq,
    ],
    projectSlugs: [],
    industrySlugs: ["retail", "healthcare", "transportation"],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    heading: "Custom Software Development Services",
    metaTitle: "Custom Software Development Services",
    metaDescription:
      "Business software and SaaS products built around how you work, including automation, AI features and legacy modernization. Get a free project estimate.",
    intro:
      "When spreadsheets and off-the-shelf tools no longer fit, we build software around the way your business works. That includes internal systems, products you sell to your own customers, and updates to older software that has become hard to change.",
    offerings: [
      {
        title: "Business software",
        description: "Internal tools that replace manual steps and keep your team working from the same data.",
      },
      {
        title: "SaaS products",
        description: "Subscription software for founders and companies, from a first version to a product ready to grow.",
      },
      {
        title: "AI features",
        description: "Chatbots, automated calculations and report generation built into the software you use.",
      },
      {
        title: "Legacy modernization",
        description: "Older systems moved step by step to a modern stack that is easier to maintain.",
      },
      {
        title: "System integration",
        description: "APIs that let your separate systems share data, so nobody has to type it twice.",
      },
      {
        title: "DevOps and CI/CD",
        description: "Automated testing and releases, so updates reach your users safely and more often.",
      },
    ],
    goodFit: [
      "Your team relies on spreadsheets that have outgrown their purpose",
      "You are launching a software product and need a development team",
      "You pay for several tools that do not work together",
      "An older system is slow, risky or expensive to change",
    ],
    technologies: ["React", "Java", "Spring Boot", "Python", "Node.js", "MySQL", "PostgreSQL", "Docker"],
    faqs: [
      {
        question: "Is custom software better than an off-the-shelf product?",
        answer:
          "Not always. If an existing product covers your process well, it is usually cheaper. Custom software makes sense when your process is unusual, when licence costs grow with your team, or when the software itself is your product.",
      },
      {
        question: "Can we start with a small first version?",
        answer:
          "Yes, and we often recommend it. A first version with only the essential features lets you learn from real users before you invest in the rest.",
      },
      {
        question: "How do we follow progress?",
        answer:
          "You get a project plan with milestones, then regular updates and feedback sessions while we build, so you can see working software early.",
      },
      remoteFaq,
    ],
    projectSlugs: ["taxall"],
    industrySlugs: ["financial-services", "manufacturing", "technology"],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    heading: "Cloud Migration and DevOps Services",
    metaTitle: "Cloud Migration & DevOps Services",
    metaDescription:
      "Cloud migration, serverless architecture and DevOps on AWS, Azure and Google Cloud for businesses worldwide. Get a free project estimate from Nikosta.",
    intro:
      "We help you move applications and data to the cloud, set up infrastructure that can grow with demand, and automate releases. We work with AWS, Microsoft Azure and Google Cloud, and choose based on what you already use and need.",
    offerings: [
      {
        title: "Cloud migration",
        description: "A planned move from your own servers or older hosting, with testing before the switch.",
      },
      {
        title: "Cloud infrastructure setup",
        description: "Servers, databases, storage and networking set up in a way that can be repeated and documented.",
      },
      {
        title: "Serverless applications",
        description: "Applications that scale with traffic and avoid paying for idle servers.",
      },
      {
        title: "Containers and Kubernetes",
        description: "Applications packaged with Docker and run on Kubernetes when the scale calls for it.",
      },
      {
        title: "DevOps automation",
        description: "Build, test and release pipelines that take the manual work out of shipping updates.",
      },
      {
        title: "Performance and cost review",
        description: "A look at where your cloud setup is slow or costs more than it should, with practical fixes.",
      },
    ],
    goodFit: [
      "Your application slows down or fails when traffic rises",
      "You still run important systems on ageing servers",
      "Releases are manual, slow or stressful",
      "Your cloud bill keeps growing and nobody is sure why",
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"],
    faqs: [
      {
        question: "Which cloud provider should we choose?",
        answer:
          "AWS, Azure and Google Cloud can all run most business applications. The best choice usually depends on the tools your team already uses, the services you need and where your users are.",
      },
      {
        question: "Will our systems go down during a migration?",
        answer:
          "We plan migrations to keep any interruption short. The new setup is tested alongside the old one, and we agree the timing of the switch with you in advance.",
      },
      {
        question: "Can you work with our existing cloud account?",
        answer: "Yes. We can review and improve what you already have instead of starting again.",
      },
      remoteFaq,
    ],
    projectSlugs: [],
    industrySlugs: ["technology", "financial-services", "government"],
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    heading: "Data Analytics and Business Intelligence Services",
    metaTitle: "Data Analytics & BI Services",
    metaDescription:
      "Dashboards, reporting, data pipelines and predictive analytics that turn your business data into clear decisions. Get a free project estimate.",
    intro:
      "Most businesses collect more data than they use. We bring it together from the systems you already have and turn it into dashboards, reports and forecasts that your team can act on.",
    offerings: [
      {
        title: "Dashboards",
        description: "The numbers that matter to your business in one place, kept up to date.",
      },
      {
        title: "Automated reporting",
        description: "Regular reports that build themselves, so nobody spends hours copying figures into spreadsheets.",
      },
      {
        title: "Data pipelines",
        description: "Data from your website, sales, finance and other systems, cleaned and combined.",
      },
      {
        title: "Predictive analytics",
        description: "Models that estimate what is likely to happen next, such as demand or customer behaviour.",
      },
      {
        title: "Machine learning",
        description: "Custom models for tasks such as classifying images or spotting unusual activity.",
      },
      {
        title: "Data visualization",
        description: "Charts designed so that people who are not analysts can read them quickly.",
      },
    ],
    goodFit: [
      "Reports take hours to prepare every week or month",
      "Different teams have different figures for the same thing",
      "You have data in several systems and no single view of it",
      "You want to forecast demand or understand your customers better",
    ],
    technologies: ["Python", "TensorFlow", "PostgreSQL", "MongoDB", "AWS", "Google Cloud"],
    faqs: [
      {
        question: "What do you need from us to get started?",
        answer:
          "A list of the decisions you want to improve and the systems where your data sits today. We help you work out the rest during discovery.",
      },
      {
        question: "Is our business too small for data analytics?",
        answer:
          "Probably not. A single dashboard that combines sales and marketing figures can be useful to a small team, and it is a sensible place to start.",
      },
      {
        question: "Can you use the tools we already have?",
        answer:
          "In most cases, yes. We prefer to connect to the systems you already use before suggesting anything new.",
      },
      remoteFaq,
    ],
    projectSlugs: [],
    industrySlugs: ["retail", "manufacturing", "transportation"],
  },
]
