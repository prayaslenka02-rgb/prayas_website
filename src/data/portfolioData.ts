import { SkillItem, ProjectItem, EducationItem, ContactInfo } from '../types';

export const PROFILE_DATA = {
  name: 'Prayaskanti Lenka',
  tagline: 'AI/ML Enthusiast | Food Process Engineering Student | Aspiring Software & AI Engineer',
  location: 'NIT Rourkela, India',
  email: 'prayaslenka02@gmail.com',
  phone: '+91 6371578813',
  linkedin: 'https://linkedin.com/in/prayaskantilenka',
  github: 'https://github.com/prayaskantilenka',
  
  aboutMe: `I am a second-year Food Process Engineering student at National Institute of Technology (NIT) Rourkela with a strong interest in Artificial Intelligence, Machine Learning, Data Science, and Software Development.

Although my academic background is in food engineering, I am actively building my skills in technology through hands-on projects involving Python, AI agents, computer vision, APIs, and full-stack development.

I enjoy solving real-world problems using technology and aim to build innovative AI-powered solutions that combine engineering knowledge with modern computing.`,

  careerObjective: `To obtain an opportunity in Artificial Intelligence, Machine Learning, Software Development, or Data Science where I can apply my engineering mindset, programming skills, and passion for emerging technologies to create impactful solutions.`,

  interests: [
    { title: 'Artificial Intelligence', desc: 'LLM agents, prompt engineering, & autonomous tools' },
    { title: 'Machine Learning', desc: 'Predictive modeling, data analytics, & deep learning' },
    { title: 'Film Making & VFX', desc: 'Blender 3D animation, After Effects & visual effects' },
    { title: 'Technology Innovation', desc: 'Bridging food process engineering with modern AI' },
    { title: 'Problem Solving', desc: 'Algorithmic thinking & custom software design' },
    { title: 'Creative Engineering', desc: 'Crafting intelligent & artistic user experiences' }
  ],

  learningGoals: [
    { name: 'Advanced Machine Learning & Deep Learning', progress: 80 },
    { name: 'AI Agent Development & Tool Calling', progress: 85 },
    { name: 'Full Stack Web Development', progress: 75 },
    { name: 'Data Structures & Algorithms', progress: 70 },
    { name: 'Cloud & DevOps for Scalable Web & AI Systems', progress: 65 }
  ],

  achievements: [
    {
      title: 'Independent AI Project Development',
      desc: 'Engineered JARVIS voice AI assistant with custom API integrations and camera research.'
    },
    {
      title: 'Exploration of Generative AI & LLMs',
      desc: 'Mastered LangChain pipelines, prompt engineering, and multi-model agent architectures.'
    },
    {
      title: 'Interdisciplinary Engineering Mastery',
      desc: 'Balancing rigorous NIT Rourkela Food Process Engineering curriculum with self-taught AI/ML.'
    },
    {
      title: 'Project-Based Hands-On Mastery',
      desc: 'Developing real-world computer vision systems, travel platforms, and creative 3D VFX.'
    }
  ]
};

export const EDUCATION_DATA: EducationItem = {
  institution: 'National Institute of Technology (NIT) Rourkela',
  degree: 'B.Tech – Food Process Engineering',
  department: 'Department of Food Process Engineering',
  period: '2024 – Present (2nd Year)',
  location: 'Rourkela, Odisha, India',
  cgpa: '7.18 CGPA',
  highlights: [
    'Actively pursuing dual mastery in core Process Engineering & Advanced AI/ML Computing.',
    'Building hands-on software & data science projects alongside university coursework.',
    'Participating in technical workshops, open-source AI agent research, and computer vision experiments.'
  ]
};

export const SKILLS_DATA: SkillItem[] = [
  // Programming Languages
  {
    name: 'Python',
    category: 'Programming Languages',
    level: 90,
    jutsuName: 'Pythonic Snake Technique',
    iconName: 'Code',
    description: 'Core language for AI models, automation scripts, LangChain agents, & data pipelines.',
    status: 'Mastered'
  },
  {
    name: 'C++ (Basic)',
    category: 'Programming Languages',
    level: 60,
    jutsuName: 'Basic Steel Blade',
    iconName: 'Terminal',
    description: 'Foundational memory management and algorithmic logic for competitive programming.',
    status: 'Active Practice'
  },
  {
    name: 'SQL',
    category: 'Programming Languages',
    level: 75,
    jutsuName: 'Scroll Database Query',
    iconName: 'Database',
    description: 'Relational data querying, schema structuring, and analytical data extraction.',
    status: 'Mastered'
  },
  {
    name: 'HTML & CSS',
    category: 'Programming Languages',
    level: 85,
    jutsuName: 'Visual Illusion Layout',
    iconName: 'Layout',
    description: 'Structuring responsive dark aesthetic web user interfaces.',
    status: 'Mastered'
  },
  {
    name: 'JavaScript (Learning)',
    category: 'Programming Languages',
    level: 65,
    jutsuName: 'Wind Speed Scripting',
    iconName: 'FileCode',
    description: 'Dynamic frontend client interactivity, DOM manipulation, and web APIs.',
    status: 'Learning'
  },

  // AI & ML
  {
    name: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence & ML',
    level: 85,
    jutsuName: 'Predictive Foresight',
    iconName: 'Brain',
    description: 'Supervised & unsupervised classification, regression models, and evaluation metrics.',
    status: 'Mastered'
  },
  {
    name: 'Generative AI & LLMs',
    category: 'Artificial Intelligence & ML',
    level: 90,
    jutsuName: 'Generative Genesis',
    iconName: 'Sparkles',
    description: 'Large Language Model integrations using OpenAI/OpenRouter APIs and custom prompts.',
    status: 'Mastered'
  },
  {
    name: 'AI Agents & LangChain',
    category: 'Artificial Intelligence & ML',
    level: 85,
    jutsuName: 'Autonomous Shadow Clone',
    iconName: 'Bot',
    description: 'Multi-tool agent architectures, memory stores, and automated task execution chains.',
    status: 'Active Practice'
  },
  {
    name: 'Prompt Engineering',
    category: 'Artificial Intelligence & ML',
    level: 90,
    jutsuName: 'Word Command Technique',
    iconName: 'MessageSquare',
    description: 'Crafting system instructions, few-shot prompting, and structured output formatting.',
    status: 'Mastered'
  },

  // Data Science
  {
    name: 'NumPy & Pandas',
    category: 'Data Science',
    level: 85,
    jutsuName: 'Matrix Calculation',
    iconName: 'BarChart3',
    description: 'High-performance numerical matrix operations, data cleaning, and dataset wrangling.',
    status: 'Mastered'
  },
  {
    name: 'Data Analysis & Visualization',
    category: 'Data Science',
    level: 80,
    jutsuName: 'All-Seeing Eye Graphs',
    iconName: 'LineChart',
    description: 'Extracting key trends, plotting statistical insights, and visual reporting.',
    status: 'Mastered'
  },
  {
    name: 'Jupyter Notebook',
    category: 'Data Science',
    level: 90,
    jutsuName: 'Experimental Scroll',
    iconName: 'BookOpen',
    description: 'Interactive prototyping, model testing, and documented exploratory analysis.',
    status: 'Mastered'
  },

  // Computer Vision
  {
    name: 'OpenCV',
    category: 'Computer Vision',
    level: 80,
    jutsuName: 'Visual Detection Sight',
    iconName: 'Eye',
    description: 'Real-time video stream processing, color thresholding, and frame manipulation.',
    status: 'Active Practice'
  },
  {
    name: 'Image Processing',
    category: 'Computer Vision',
    level: 75,
    jutsuName: 'Image Transformation',
    iconName: 'Image',
    description: 'Filtering, edge detection, blurring, feature scaling, and geometric transformations.',
    status: 'Active Practice'
  },
  {
    name: 'Camera Integration & Object Detection',
    category: 'Computer Vision',
    level: 70,
    jutsuName: 'Target Lock Tracking',
    iconName: 'Camera',
    description: 'Interfacing physical webcams with real-time AI recognition algorithms.',
    status: 'Learning'
  },

  // Dev Tools
  {
    name: 'Git & GitHub',
    category: 'Development Tools',
    level: 85,
    jutsuName: 'Time-Space Version Scroll',
    iconName: 'GitBranch',
    description: 'Version control workflows, repository management, and collaboration.',
    status: 'Mastered'
  },
  {
    name: 'VS Code & Linux Basics',
    category: 'Development Tools',
    level: 85,
    jutsuName: 'Shadow Terminal Shell',
    iconName: 'Terminal',
    description: 'Bash scripting, virtual environments, extension configuration, & efficient coding.',
    status: 'Mastered'
  },
  {
    name: 'APIs & Virtual Environments',
    category: 'Development Tools',
    level: 85,
    jutsuName: 'Isolated Barrier Environments',
    iconName: 'Server',
    description: 'RESTful API consumption, environment variable secrets management, and venv isolation.',
    status: 'Mastered'
  },

  // Creative Tech
  {
    name: 'Blender 3D',
    category: 'Creative Technology',
    level: 70,
    jutsuName: '3D Dimension Sculpting',
    iconName: 'Box',
    description: '3D spatial modeling, lighting, rendering, and procedural geometry.',
    status: 'Active Practice'
  },
  {
    name: 'Adobe After Effects & Video Editing',
    category: 'Creative Technology',
    level: 80,
    jutsuName: 'Cinematic Motion Editing',
    iconName: 'Film',
    description: 'Motion graphics, color grading, cinematic video cuts, and audio sync.',
    status: 'Active Practice'
  },
  {
    name: 'VFX (Learning)',
    category: 'Creative Technology',
    level: 65,
    jutsuName: 'Visual Effect Compositing',
    iconName: 'Wand2',
    description: 'Compositing green screen, particle simulations, and visual effects.',
    status: 'Learning'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'jarvis-ai',
    title: 'Jarvis AI Assistant',
    subtitle: 'Python | AI | Speech Recognition | APIs',
    description: 'A personal intelligent voice assistant inspired by Marvel\'s JARVIS that interacts through natural voice commands and executes intelligent tool-calling workflows.',
    features: [
      'Speech recognition voice-to-text pipeline',
      'Natural text-to-speech voice audio responses',
      'LLM integration via OpenAI-compatible APIs & LangChain',
      'Tool-calling architecture for automated tasks',
      'Camera integration research for real-time visual input'
    ],
    technologies: ['Python', 'LangChain', 'OpenAI API', 'SpeechRecognition', 'pyttsx3', 'OpenCV'],
    category: 'AI / ML',
    ninjaRank: 'S-Rank Jutsu',
    hasInteractiveDemo: true
  },
  {
    id: 'guider-travel',
    title: 'Guider – Travel Guide Website',
    subtitle: 'HTML | CSS | Web Development',
    description: 'A sleek, travel assistance web platform concept designed to help tourists discover famous landmarks, scenic routes, and nearby local destinations.',
    features: [
      'Location-based landmark discovery interface',
      'Clean intuitive user navigation & dark/light contrast cards',
      'Tourism-focused responsive layout',
      'Curated destination guides & travel tips'
    ],
    technologies: ['HTML5', 'CSS3', 'Responsive Design', 'JavaScript'],
    category: 'Web Dev',
    ninjaRank: 'A-Rank Scroll',
    hasInteractiveDemo: true
  },
  {
    id: 'ai-vision-system',
    title: 'AI Vision System',
    subtitle: 'Python | OpenCV | Computer Vision',
    description: 'An experimental learning project exploring real-time computer vision capabilities, object identification, and frame processing through live camera hardware.',
    features: [
      'Real-time webcam video stream capturing',
      'Image filtering, edge detection, and matrix scaling',
      'Object detection bounding box experiments',
      'FPS performance monitoring & optical frame analysis'
    ],
    technologies: ['Python', 'OpenCV', 'NumPy', 'Computer Vision'],
    category: 'Computer Vision',
    ninjaRank: 'A-Rank Scroll',
    hasInteractiveDemo: true
  }
];

