export const portfolioData = {
  navLinks: [
    { label: 'Systems', href: '#systems' },
    { label: 'Work', href: '#work' },
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Machine Learning Engineer / Edge AI / Embedded Systems',
    title: ['AI that survives', 'outside the lab.'],
    summary:
      'I build machine learning products that bridge embedded hardware, retrieval systems, and production deployment. From TFLite on ESP32 and STM32 to Kubernetes-backed AI services, my focus is simple: make intelligent systems stay useful in the real world.',
    signalTags: ['Edge deployment', 'RAG systems', 'Computer vision', 'Embedded firmware'],
    focusLabel: 'Current focus',
    focusTitle: 'Hardware-aware AI with human-friendly interfaces.',
    focusCopy:
      'Quantized models, noisy sensors, agentic workflows, and production-grade deployment all in one engineering loop.',
  },
  stats: [
    { value: '3+', label: 'years building ML systems' },
    { value: '10+', label: 'end-to-end pipelines shipped' },
    { value: 'ESP32', label: 'STM32 and TFLite optimization' },
    { value: 'Top 15K', label: 'Google The Big Code 2026' },
  ],
  capabilities: [
    {
      kicker: '01 / Edge Intelligence',
      title: 'Run models where the decision happens.',
      description:
        'I optimize machine learning systems for constrained devices so inference stays fast, local, and dependable even when connectivity is limited.',
      bullets: [
        'Post-training quantization for TFLite deployment',
        'MicroPython and C/C++ workflows for ESP32, AVR, and STM32',
        'Sensor cleanup pipelines that improved signal reliability by 15%',
      ],
      metrics: ['TFLite + MicroPython', 'ESP32 / STM32', 'Field-ready inference'],
      panelTitle: 'Edge inference loop',
      panelBody:
        'Compress, profile, deploy, and validate models directly against device constraints instead of treating hardware like an afterthought.',
      accent: 'Latency-sensitive systems',
    },
    {
      kicker: '02 / Agentic Systems',
      title: 'Give complex data a conversational interface.',
      description:
        'I design RAG and agentic experiences that translate hidden context into answers people can actually act on, whether the user is a student, farmer, or engineer.',
      bullets: [
        'Context-aware campus assistant built with RAG, Dialogflow, and Flask',
        'LLM integration for analytics, assistants, and collections strategy workflows',
        'Structured prompts and retrieval layers designed for precision over noise',
      ],
      metrics: ['RAG orchestration', 'Dialogflow + Flask', 'Plain-language UX'],
      panelTitle: 'Retrieval + reasoning stack',
      panelBody:
        'I treat knowledge retrieval, prompt design, and backend orchestration as one product surface so the interaction feels trustworthy end to end.',
      accent: 'Human-readable intelligence',
    },
    {
      kicker: '03 / Platform Scale',
      title: 'Prototype quickly, deploy like it matters.',
      description:
        'Beyond models, I build the surrounding system: containers, workflows, observability-minded deployment, and architecture that can keep up with growing usage.',
      bullets: [
        'Containerized machine learning services with Kubernetes and Docker',
        'Open-source contribution workflows aligned with GSoC 2026 preparation',
        'Cross-functional builds spanning web, Android, embedded, and cloud',
      ],
      metrics: ['Dockerized services', 'Kubernetes scaling', 'End-to-end delivery'],
      panelTitle: 'Production deployment rail',
      panelBody:
        'The goal is not just a working demo. It is an ML system that stays stable, maintainable, and understandable after launch.',
      accent: 'Ship-ready architecture',
    },
  ],
  projects: [
    {
      title: 'CropDoc',
      meta: 'Smart India Hackathon / Edge CV',
      summary:
        'A real-time plant disease detection system designed for on-device diagnostics in rural environments where stable connectivity is not guaranteed.',
      impact: 'Built to help farmers access computer vision support directly in the field.',
      stack: ['TFLite', 'Computer vision', 'Mobile interface', 'Agriculture AI'],
      size: 'wide',
      accent: '#ff6a3d',
    },
    {
      title: 'Campus Compass Assistant',
      meta: 'Smart India Hackathon / RAG Experience',
      summary:
        'An intelligent navigation assistant using a three-brained architecture to answer campus queries with context-aware guidance.',
      impact: 'Merged RAG, Dialogflow, and Flask into a more natural support layer.',
      stack: ['RAG', 'Dialogflow', 'Flask', 'Information retrieval'],
      size: 'square',
      accent: '#84d7ff',
    },
    {
      title: 'Palm Vein Authentication',
      meta: 'Biometric Security / CV',
      summary:
        'A contactless biometric system trained on complex palm vein patterns to improve authentication robustness and reduce spoofing risk.',
      impact: 'Focused on secure-by-design computer vision for sensitive environments.',
      stack: ['OpenCV', 'Deep learning', 'Biometrics', 'Security'],
      size: 'tall',
      accent: '#ffd36f',
    },
    {
      title: 'Motion Blur Mitigation',
      meta: 'AIDTM Hackathon / Industrial Vision',
      summary:
        'An RT-DETR based solution for high-speed wagon monitoring, paired with image restoration techniques to recover inspectable frames.',
      impact: 'Targets faster automated inspection in motion-heavy industrial conditions.',
      stack: ['RT-DETR', 'GANs', 'Deconvolution', 'Rail systems'],
      size: 'wide',
      accent: '#f69eff',
    },
    {
      title: 'Scalable ML Deployment',
      meta: 'Infrastructure / Cloud',
      summary:
        'Containerized machine learning services with Kubernetes and Docker to support auto-scaling, availability, and cleaner deployment workflows.',
      impact: 'Turns experimental models into systems that can survive production traffic.',
      stack: ['Kubernetes', 'Docker', 'Cloud deployment', 'MLOps'],
      size: 'square',
      accent: '#7ef0c3',
    },
    {
      title: 'Embedded Systems Toolkit',
      meta: 'Firmware / Hardware',
      summary:
        'A cluster of embedded builds including a scientific calculator, battery health checker, and security alarms using ATmega32 and I2C peripherals.',
      impact: 'Shows the same engineering care at the firmware layer, not just in the model.',
      stack: ['ATmega32', 'C/C++', 'I2C LCD', 'Proteus'],
      size: 'square',
      accent: '#9db2ff',
    },
  ],
  principles: [
    {
      title: 'Models should run where reality happens.',
      copy:
        'If the user is in a field, on a campus, or next to a moving machine, the ML system has to respect that environment. Latency and resilience are product decisions.',
    },
    {
      title: 'Constraints are not a limitation. They are the brief.',
      copy:
        'Memory limits, sensor noise, power budgets, and messy data are where strong engineering shows up. I like designing inside those boundaries.',
    },
    {
      title: 'Good AI should feel legible, not magical.',
      copy:
        'Whether I am building a retrieval layer or an embedded pipeline, I care about making the system understandable enough to trust and maintain.',
    },
  ],
  marquee: [
    'TensorFlow',
    'Scikit-Learn',
    'OpenCV',
    'TFLite',
    'MicroPython',
    'RAG',
    'Agentic AI',
    'Dialogflow',
    'ESP32',
    'STM32',
    'Arduino',
    'React',
    'Tailwind CSS',
    'Kubernetes',
    'Docker',
    'Android Studio',
    'Verilog',
    'MySQL',
  ],
  highlights: [
    'B.Tech in Electronics and Communication at CHARUSAT with a strong AI/ML and embedded systems focus.',
    'Built 10+ personal and academic ML pipelines spanning environmental monitoring, home security, and fintech workflows.',
    'Qualified in Google "The Big Code" 2026 and completed multiple Google Cloud, IBM, and Coursera certifications.',
  ],
  leadership: [
    'Student Coordinator, Code for Cause',
    'Perplexity Student Ambassador',
    'Google Cloud Skills Boost badges',
    'Table Tennis Captain',
    'Open-source contributor preparing for GSoC 2026',
  ],
  contact: {
    email: 'dabhikavya189@gmail.com',
    phone: '+91 9313713692',
    github: 'https://github.com/KavyaDabhi',
    linkedin: 'https://linkedin.com/in/KavyaDabhi',
    location: 'Nadiad, Gujarat, India',
    resumeHref: '/resume.pdf',
  },
};
