// All page content lives here. Components only lay it out.
import pi5Cluster from "../assets/pi5-cluster.jpg";

export const person = {
  name: "Sharan Thakur",
  fullName: "Sharan Deepak Thakur",
  role: "AI/ML Researcher & Software Engineer",
  email: "sharanthakur2001@gmail.com",
  github: "https://github.com/c2p-cmd/",
  linkedin: "https://linkedin.com/in/sharan-thakur-a4a0861b5",
};

// The menu shown on the pixel-art display (see components/DeskPane.astro).
// Each id is an element on the page; six rows is all the screen has room for.
export const nav: { label: string; id: string }[] = [
  { label: "Intro", id: "intro" },
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export const about: {
  term: string;
  title?: string;
  body: string;
  link?: { label: string; href: string };
}[] = [
  {
    term: "Now",
    title: "Research Scientist & PhD Student @ TU Berlin",
    body: "Pursuing a PhD and researching AI for the management and orchestration of open source 5G/6G networks at Technische Universität Berlin.",
    link: { label: "AI4Open6GNet", href: "https://www.ai4open6gnet.org/" },
  },
  {
    term: "Off hours",
    title: "Gaming & Tech",
    body: "When I'm not at a tech-event, you can usually find me gaming.",
  },
];

export const focus: { area: string; detail: string }[] = [
  { area: "ML Systems", detail: "Edge deployment, Local AI." },
  { area: "Networks", detail: "Open Source 5G software stacks." },
  { area: "Mobile", detail: "Native iOS & SwiftUI." },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Swift", "SQL"] },
  {
    group: "ML & AI",
    items: ["PyTorch", "TensorFlow", "Apple MLX", "OpenCV", "scikit-learn"],
  },
  { group: "Backend", items: ["FastAPI", "Docker"] },
  { group: "Mobile", items: ["SwiftUI", "Flutter"] },
  { group: "Cloud & tools", items: ["AWS", "Linux", "Git"] },
];

export const work: { company: string; title: string; duration: string }[] = [
  {
    company: "Technische Universität Berlin",
    title: "Research Scientist",
    duration: "Nov 2026 – Present",
  },
  {
    company: "Fraunhofer FOKUS",
    title: "Working Student AI/ML Researcher for Next Generation Networks (5G)",
    duration: "Feb 2025 – Oct 2026",
  },
  {
    company: "KIDA Studios Pvt Ltd",
    title: "Software Engineer",
    duration: "Jul 2023 – Aug 2024",
  },
  {
    company: "KIDA Studios Pvt Ltd",
    title: "Game Engineer Intern",
    duration: "Dec 2021 – May 2023",
  },
];

export const education: {
  uni: string;
  degree: string;
  location: string;
  year: string;
}[] = [
  {
    uni: "Technische Universität Berlin",
    degree: "PhD",
    year: "2026 – Present",
    location: "Germany",
  },
  {
    uni: "GISMA University of Applied Sciences",
    degree: "MEng in Computer Science",
    year: "2024 – 2026",
    location: "Germany",
  },
  {
    uni: "Dr. D.Y. Patil Institute of Technology",
    degree: "BE in Computer Engineering",
    year: "2019 – 2023",
    location: "India",
  },
];

export const workshop = {
  title: "Open Source Mobile Network Technologies (OSMNT) Workshop",
  duration: "Nov 2025 – Dec 2025",
  points: [
    "Deployed a full 5G Standalone (SA) network using Open5GS (Core) and srsRAN (gNB) interfaced with Ettus B210 USRP SDR hardware to establish a live over-the-air radio link.",
    "Successfully attached and validated data connectivity with a commercial Nokia X30 smartphone on the private 5G network.",
    "Demonstrated network architecture flexibility by deploying the Core in both local on-notebook and cloud-based environments.",
    "Setting up experiments on the SLICES Research Infrastructure. Using the SLICES-CLI and Webshell interfaces.",
  ],
  coverage: {
    label: "digitafrica.eu",
    href: "https://www.digitafrica.eu/bringing-5g-research-to-practice-tu-berlin-workshop-on-slices-ri-and-post-5g-services/",
  },
};

export const volunteering: { title: string; certificate: string }[] = [
  {
    title: "Volunteered for Formula-E Berlin 2026",
    certificate:
      "https://github.com/c2p-cmd/c2p-cmd/blob/main/2026%20Berlin%20E-Prix%20Volunteer%20Certificate.pdf",
  },
  {
    title: "Volunteered for Formula-E Berlin 2025",
    certificate:
      "https://github.com/c2p-cmd/c2p-cmd/blob/main/2025%20Berlin%20E-Prix%20Volunteer%20Certificate.pdf",
  },
];

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  links: { label: string; href: string }[];
  img: string | ImageMetadata;
  /** YouTube Short, embedded under the links. */
  short?: { id: string; title: string };
}

export const projects: Project[] = [
  {
    title: "Private 5G on a Raspberry Pi 5 Cluster",
    desc: "A full-stack private 5G network running entirely on a cluster of Raspberry Pi 5s, demonstrated live at the Berlin 6G Conference, with calls over Kamailio, Grafana and Prometheus monitoring, and K-Means profiling of user traffic.",
    tags: ["5G", "srsRAN", "Open5GS", "Raspberry Pi"],
    links: [
      {
        label: "Write-up",
        href: "https://www.open6gnet.org/2026/09/full-stack-private-5g-on-a-cluster-of-raspberry-pi-5-devices-we-did-it-live/",
      },
      { label: "Demo video", href: "https://tubcloud.tu-berlin.de/s/xEZNzRyNb587cwn" },
    ],
    img: pi5Cluster,
  },
  {
    title: "Agentic AI Debate Simulator",
    desc: "Multi-agent orchestration system with tool use for simulating debates",
    tags: ["AI", "Multi-agent", "LLM"],
    links: [
      { label: "Source", href: "https://github.com/c2p-cmd/win_my_argument" },
    ],
    img: "https://raw.githubusercontent.com/c2p-cmd/win_my_argument/master/screenshots/thumbnail.png",
  },
  {
    title: "ScrollCast",
    desc: "Full-stack news aggregation platform with real-time updates",
    tags: ["Full-stack", "Real-time", "News"],
    links: [
      { label: "Source", href: "https://github.com/c2p-cmd/scroll_cast" },
      { label: "Demo video", href: "https://www.youtube.com/watch?v=UjMPYivrAcI" },
    ],
    img: "https://raw.githubusercontent.com/c2p-cmd/scroll_cast/master/thumbnail.png",
  },
  {
    title: "Squirrel Finder",
    desc: "An arcade game that small AI decision models play by themselves, dodging ghosts to reach a penguin. Some run entirely in the browser, and I benchmarked seven of them against random moves. You can also play it yourself.",
    tags: ["WebGPU", "Three.js", "On-Device Inference", "Swift"],
    links: [
      { label: "Live demo", href: "https://c2p-cmd.github.io/penguin_finder_ai/" },
      { label: "Source", href: "https://github.com/c2p-cmd/penguin_finder_ai" },
      { label: "Demo video", href: "https://www.youtube.com/watch?v=SyMvnFjoqfw" },
    ],
    img: "https://raw.githubusercontent.com/c2p-cmd/penguin_finder_ai/main/docs/hero-bg.jpg",
    short: {
      id: "mDqTMibFLgs",
      title: "7 AIs played my game. 3 lost to random button mashing",
    },
  },
  {
    title: "Image Generative Models with MLX",
    desc: "GANs, VAEs and UniGen, a 25M-parameter flow-matching model that draws doodles, photos, digits and clothing, and can mix two classes, such as a cat and a bird. UniGen runs on iPhone, Mac and an AMD KRIA KR260 FPGA board.",
    tags: ["On-Device Inference", "GenAI", "MLX", "FPGA"],
    links: [
      { label: "Source", href: "https://github.com/c2p-cmd/all_about_gans" },
      { label: "Weights", href: "https://huggingface.co/c2p-cmd/unigen" },
      { label: "Demo video", href: "https://www.youtube.com/watch?v=4-lVHswQO2E" },
    ],
    img: "https://raw.githubusercontent.com/c2p-cmd/all_about_gans/master/screenshots/thumbnail.png",
    short: { id: "oZJCriBDwE8", title: "I asked my AI for a cat-bird 144 times" },
  },
  {
    title: "Lookout Dual Camera Recorder",
    desc: "Published iPhone, Mac, and Apple Watch app for simultaneously recording front and rear camera video, with hands-free controls and remote Apple Watch previews.",
    tags: ["iOS", "macOS", "Apple Watch"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/lookout-dual-camera-recorder/id6744577632",
      },
    ],
    img: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a6/d9/26/a6d926c3-3fb5-6c86-1979-83805d16641d/AppIcon-0-0-1x_U007ephone-0-1-0-GLES2_U002c0-85-220.png/512x512bb.jpg",
  },
  {
    title: "Kaal: Divine Watch Faces",
    desc: "Published app offering a curated collection of cultural and devotional Apple Watch face designs, with simple browsing, previews, and personalization.",
    tags: ["iOS", "Apple Watch", "Published"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/kaal-divine-watch-faces/id6448176042",
      },
    ],
    img: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/81/6b/4a/816b4a44-51c8-75df-c1cd-27b2da91dbfc/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
  },
];

export const research: {
  title: string;
  desc: string;
  status: string;
  link?: string;
}[] = [
  {
    title:
      "Network Slicing Performance Analysis on an Open-Source-Based 5G Nomadic Node",
    desc: "Designed and evaluated a containerized 5G SA slicing testbed (Open5GS, UERANSIM, Kamailio, Prometheus/Grafana) on a nomadic edge node; demonstrated measurable QoS differentiation in packet loss and jitter across traffic priority classes.",
    status: "Published at CITS 2026",
    link: "https://ieeexplore.ieee.org/abstract/document/11637331",
  },
  {
    title:
      "An Empirical Study of Compute Platform Influence on 5G gNB Performance and Energy Efficiency Using srsRAN",
    desc: "Empirically compared srsRAN gNB on x86 and Raspberry Pi using a USRP B210 + Nokia X30 UE; Pi achieved 5× lower power at competitive throughput.",
    status: "Accepted at SoftCOM 2026",
    link: "https://ieeexplore.ieee.org/document/11762247",
  },
  {
    title:
      "End-to-End Network Slicing with Radio-Level QoS in a Fully Virtualized Kubernetes 5G Testbed",
    desc: "Built a containerized 5G testbed with Open5GS, srsRAN, UERANSIM, and Kubernetes to evaluate radio-level QoS across network slices. Benchmarks across 60 test runs showed slice differentiation in a virtualized environment, alongside compute overhead, bandwidth, and deployment complexity tradeoffs.",
    status: "Accepted at SoftCOM 2026",
    link: "https://ieeexplore.ieee.org/document/11762094",
  },
  {
    title:
      "Simulated Real-Time Experiments toward LLM-based Agentic Core Networks",
    desc: "Benchmarked edge-deployable open-weight LLMs for 6G core networks and studied their use in real-time mobility decisions. Proposed fast-path/slow-path and hybrid heuristic-LLM approaches, evaluated in simulated mobility experiments against a refined UE-to-BS association baseline.",
    status: "Accepted at FNWF'26",
  },
  {
    title:
      "Evaluating Apple's MLX Framework for Machine Learning: A Comparative Study of K-Means",
    desc: "Conducted experimental evaluation of Apple’s MLX framework for machine learning workloads, benchmarking K-Means algorithm and analyzing GPU acceleration performance on Apple Silicon.",
    status: "Preprint",
    link: "https://doi.org/10.6084/m9.figshare.30574280",
  },
];
