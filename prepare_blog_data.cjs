const fs = require('fs');

const html = fs.readFileSync('docs/contoh/blog.html', 'utf8');

// 1. Hubs
const hubs = [
  {
    icon: "🧠",
    title: "Fiber Basics",
    desc: "Understand fiber raceway systems and cable management fundamentals.",
    topics: "Topics: fiber raceway, fiber pathway, cable management",
    count: "20+ Articles",
    category: "Fiber Basics"
  },
  {
    icon: "🏗",
    title: "Design & Engineering",
    desc: "Learn how to design efficient fiber pathways for data centers and telecom networks.",
    topics: "Topics: fiber raceway design, routing, capacity planning",
    count: "40+ Articles",
    category: "Design & Engineering"
  },
  {
    icon: "⚙️",
    title: "Material Selection",
    desc: "Compare PVC, PC+ABS, and PPO fiber raceway materials for different environments.",
    topics: "Topics: fiber raceway material, PVC, PPO, PC+ABS",
    count: "30+ Articles",
    category: "Material Selection"
  },
  {
    icon: "🔧",
    title: "Installation Guide",
    desc: "Step-by-step installation methods and best practices for fiber raceway systems.",
    topics: "Topics: installation, mounting, routing methods",
    count: "40+ Articles",
    category: "Installation Guide"
  },
  {
    icon: "🧯",
    title: "Troubleshooting",
    desc: "Identify and fix common fiber cable management problems in real-world projects.",
    topics: "Topics: fiber damage, routing issues, slack management",
    count: "30+ Articles",
    category: "Troubleshooting"
  },
  {
    icon: "💼",
    title: "Buying Guide",
    desc: "Learn how to choose suppliers, materials, and build your project BOM.",
    topics: "Topics: supplier selection, cost, project planning",
    count: "20+ Articles",
    category: "Buying Guide"
  }
];

// 2. Featured Guides
const featuredGuides = [
  {
    title: "Fiber Raceway vs Cable Tray: Which One Should You Choose?",
    desc: "Compare fiber raceway and cable tray for data centers, telecom rooms, and industrial environments.",
    note: "Helps engineers choose the right system for different routing scenarios.",
    slug: "ppo-vs-pc-abs-comparison"
  },
  {
    title: "PVC vs PC+ABS vs PPO Fiber Raceway: Material Comparison Guide",
    desc: "Compare strength, fire resistance, and durability across different fiber raceway materials.",
    note: "Ensures long-term performance and compliance.",
    slug: "ppo-vs-pc-abs-comparison"
  },
  {
    title: "Fiber Raceway Installation Guide: Step-by-Step for Data Centers",
    desc: "A practical guide covering routing, mounting, fittings, and best practices.",
    note: "Reduces installation time and avoids mistakes.",
    slug: "ppo-vs-pc-abs-comparison"
  }
];

// 3. Common Problems
const commonProblems = [
  {
    title: "Why does fiber cable routing become messy?",
    desc: "Poor routing planning can lead to congestion, difficult maintenance, and reduced visibility in network rooms."
  },
  {
    title: "Why is fiber bend radius often ignored?",
    desc: "Improper routing and tight turns can damage fiber optic cables and affect long-term network performance."
  },
  {
    title: "What happens when fiber pathways are overfilled?",
    desc: "Exceeding pathway capacity increases cable stress, complicates maintenance, and reduces routing efficiency."
  },
  {
    title: "How do you manage excess fiber cable correctly?",
    desc: "Uncontrolled fiber slack can create clutter, reduce airflow, and make future upgrades more difficult."
  }
];

// 4. Applications Across Industries
const applications = [
  {
    title: "Data Center Fiber Management",
    desc: "Fiber raceway systems are widely used in modern data centers to organize and protect high-density fiber cables while maintaining clear routing pathways.",
    image: "/images/Madrid-Data-Center-Expansion-Phase-3.webp"
  },
  {
    title: "Telecom Network Infrastructure",
    desc: "Telecom facilities require reliable fiber routing solutions to support backbone networks, switching centers, and large-scale communication systems.",
    image: "/images/Frankfurt-Telekom-Central-Office-Upgrade.webp"
  },
  {
    title: "Cloud & Hyperscale Facilities",
    desc: "Cloud service providers deploy large-scale fiber routing systems to manage massive network traffic and ensure efficient infrastructure scalability.",
    image: "/images/Equinix-Data-Center-Expansion-Phase-2.webp"
  },
  {
    title: "Enterprise Network Facilities",
    desc: "Server rooms and enterprise IT environments benefit from structured fiber cable routing to improve maintenance efficiency and network reliability.",
    image: "/images/Singapore-Hyperscale-Facility-Deployment.webp"
  }
];

// 5. Decision Steps
const decisionSteps = {
  eyebrow: "DECISION GUIDE",
  title: "Common Fiber Cable Management Problems & Solutions",
  steps: [
    {
      step: "Step 1",
      title: "Define Your Environment",
      desc: "Identify where the system will be installed, such as data centers, telecom rooms, or commercial buildings."
    },
    {
      step: "Step 2",
      title: "Choose the Right Material",
      desc: "Select between PVC, PC+ABS, or PPO based on strength, fire safety, and environmental conditions."
    },
    {
      step: "Step 3",
      title: "Plan Capacity and Routing",
      desc: "Determine cable volume, routing paths, and future expansion needs to avoid overfilled pathways."
    }
  ],
  note: "Not sure which option fits your project? Our engineers can help.",
  action_text: "Get Expert Advice →"
};

console.log('Structure prepared.');
