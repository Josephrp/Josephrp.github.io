export const profileData = {
  name: "Joseph Pollack",
  handle: "Tonic",
  tagline: "Making robots to help people learn things quicker",
  title: "CIO at tonic-ai",
  subtitle: "AI/ML Engineer | Open Source Builder | Applied Statistician",
  bio: "Statistician with training in development economics, law and econometrics. Building the next generation of AI tools and open-source demos. Experience spanning disaster management, systems integration, regenerative medicine, and financial AI.",
  location: "Boulogne-Billancourt, France",
  profileImage: "https://cdn-avatars.huggingface.co/v1/production/uploads/62a3bb1cd0d8c2c2169f0b88/eT2TS0IlQbZtz-F_zHLz9.jpeg",
  avatarGithub: "https://avatars.githubusercontent.com/u/18212928?v=4",
};

export const stats = [
  { label: "HF Spaces", value: "155+", description: "Live AI demos" },
  { label: "Models", value: "27", description: "Published on HuggingFace" },
  { label: "Datasets", value: "28", description: "Curated & published" },
  { label: "Contributions", value: "497", description: "Community contributions" },
  { label: "Likes", value: "2,175", description: "Across HuggingFace" },
  { label: "GitHub Repos", value: "913", description: "Across organizations" },
];

export const featuredDemos = [
  {
    id: "salamandra",
    title: "Salamandra 7B",
    description: "Multilingual instruct model verifiably trained on open data",
    url: "https://huggingface.co/spaces/Tonic/Salamandra-7B",
    category: "NLP",
    pinned: true,
  },
  {
    id: "l-operator",
    title: "L Operator Demo",
    description: "Demo of L-operator with no commands",
    url: "https://huggingface.co/spaces/Tonic/l-operator-demo",
    category: "Vision",
    pinned: true,
  },
  {
    id: "med-gpt",
    title: "Med-GPT-OSS-20B",
    description: "Generate detailed responses to medical text prompts",
    url: "https://huggingface.co/spaces/Tonic/med-gpt-oss-20b-demo",
    category: "Medical AI",
    pinned: true,
  },
  {
    id: "petite-llm",
    title: "Petite LLM 3",
    description: "SmolLM3 for French understanding and generation",
    url: "https://huggingface.co/spaces/Tonic/Petite-LLM-3",
    category: "NLP",
    pinned: true,
  },
  {
    id: "moonshot-math",
    title: "Moonshot Math",
    description: "Formal reasoning model that can reason and prove theorems",
    url: "https://huggingface.co/spaces/Tonic/Math",
    category: "Reasoning",
    pinned: true,
  },
  {
    id: "convert-json",
    title: "Convert To JSON",
    description: "Convert free text into structured JSON using AI",
    url: "https://huggingface.co/spaces/Tonic/Convert-to-Json",
    category: "Utility",
    pinned: true,
  },
  {
    id: "deepcritical",
    title: "DeepCritical",
    description: "AI-driven critical analysis for preclinical biology data and disease cures",
    url: "https://github.com/DeepCritical/DeepCritical",
    category: "BioTech",
    pinned: false,
  },
  {
    id: "smolfactory",
    title: "SmolFactory",
    description: "Finetune GPT-OSS and SmolLM3 on your data easily and cheaply",
    url: "https://github.com/Josephrp/SmolFactory",
    category: "Training",
    pinned: false,
  },
];

export const projects = [
  {
    id: "tonic-ai",
    name: "tonic-ai",
    description: "An AI company producing dozens of viral demos and open-source tools for the ML community.",
    url: "https://github.com/Tonic-AI",
    role: "CIO",
    stars: null,
    language: "Python",
    category: "Organization",
  },
  {
    id: "fintechtonic",
    name: "FinTechTonic",
    description: "Open-source initiative building Reinforcement Learning environments for financial LLMs with live-fire infrastructure and compliant tooling.",
    url: "https://github.com/FinTechTonic",
    role: "Founder",
    stars: null,
    language: "Python",
    category: "Organization",
  },
  {
    id: "creditnexus",
    name: "CreditNexus",
    description: "Loan market streamlining using AI agents and reinforcement learning.",
    url: "https://github.com/FinTechTonic/creditnexus",
    role: "Lead",
    stars: 3,
    language: "Python",
    category: "FinTech",
  },
  {
    id: "autonomous-agent",
    name: "Autonomous Agent",
    description: "Multi-wallet multi-chain skills for Anthropic, OpenAI, and local agents with x402, ETH, and APTOS support.",
    url: "https://github.com/FinTechTonic/autonomous-agent",
    role: "Lead",
    stars: 4,
    language: "JavaScript",
    category: "Web3",
  },
  {
    id: "datatonic",
    name: "DataTonic",
    description: "Data-capable AGI-style agent builder for complex data workflows.",
    url: "https://github.com/Tonic-AI/DataTonic",
    role: "Creator",
    stars: 87,
    language: "Python",
    category: "AI Agent",
  },
  {
    id: "scitonic",
    name: "SciTonic",
    description: "Technical data analysis agent for scientific research workflows.",
    url: "https://github.com/Tonic-AI/SciTonic",
    role: "Creator",
    stars: 51,
    language: "Python",
    category: "AI Agent",
  },
];

export const experience = [
  {
    role: "CIO",
    company: "tonic-ai",
    period: "2023 - Present",
    description: "Leading an AI company producing dozens of viral demos and open-source tools. Building the next generation of AI applications.",
    current: true,
  },
  {
    role: "Investment Partner",
    company: "Lamiheart",
    period: "2024 - 2025",
    description: "Investing in the cure of HFpEF and rejuvenating hearts for everyone.",
    current: false,
  },
  {
    role: "Regenerative Medicine",
    company: "Livedyne",
    period: "2016 - 2025",
    description: "Working with novel compounds to improve health outcomes in regenerative medicine.",
    current: false,
  },
  {
    role: "Board Member",
    company: "TIEMS - USA Chapter",
    period: "2014 - 2024",
    description: "Promoting professionalization, knowledge transfer, and capacity building of emergency management.",
    current: false,
  },
  {
    role: "Systems Engineer & BD",
    company: "Crisis Training AS",
    period: "2009 - 2017",
    description: "Creating consortium agreements and producing original research. Company acquired by EON Reality.",
    current: false,
  },
];

export const education = [
  {
    institution: "International Graduate School on Networks, IT & Innovation",
    degree: "Marie Curie Research Fellow",
    field: "Information Systems: Networked Humanitarian Logistics",
    year: "2013 - 2014",
  },
  {
    institution: "Universit\u00e9 Panth\u00e9on Sorbonne (Paris I)",
    degree: "M2R",
    field: "Applied Economics",
    year: "2012 - 2013",
  },
  {
    institution: "IGIDR / Bologna / Hamburg",
    degree: "MSc / MA / LLM",
    field: "Law, Development Economics & Law and Economics",
    year: "2011 - 2012",
  },
];

export const publications = [
  "Towards Ontological Empiricism in Crisis Management Training",
  "A guide to social media emergency management analytics: Understanding its place through Typhoon Haiyan tweets",
  "Societal security as a vector for innovation",
  "Summary report of systematic reviews for public health emergency operations centres",
];

export const socialLinks = [
  { label: "HuggingFace", url: "https://hf.co/tonic", icon: "huggingface" },
  { label: "GitHub", url: "https://github.com/Josephrp", icon: "github" },
  { label: "FinTechTonic", url: "https://github.com/FinTechTonic", icon: "github" },
  { label: "LinkedIn", url: "https://linkedin.com/in/josephpollack", icon: "linkedin" },
  { label: "Twitter/X", url: "https://twitter.com/josephpollack", icon: "twitter" },
  { label: "Discord", url: "https://discord.gg/qdfnvSPcqP", icon: "discord" },
];

export const expertise = [
  { name: "Applied Machine Learning", level: 95 },
  { name: "AI Agent Systems", level: 90 },
  { name: "NLP & LLMs", level: 92 },
  { name: "Financial AI / RL", level: 85 },
  { name: "Medical AI", level: 80 },
  { name: "Open Source Development", level: 95 },
  { name: "Crisis Management", level: 85 },
  { name: "DevOps & Systems", level: 82 },
];
