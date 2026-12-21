import fusionCertificate from "@/assets/fusion-hardware-hackathon-certificate.jpg.asset.json";
import hackathonCertificate from "@/assets/hackathon-certificate.jpg.asset.json";
import machineLearningOnramp from "@/assets/machine-learning-onramp-certificate.jpg.asset.json";
import matlabOnramp from "@/assets/matlab-onramp-certificate.jpg.asset.json";
import smartRoomMonitor from "@/assets/smart-room-monitor.jpg.asset.json";
import vectorsMatrices from "@/assets/vectors-matrices-certificate.jpg.asset.json";

export const EMAIL = "aadityayadav9001@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/aaditya-yadav-8755213a2/";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

export const TITLES = [
  "Computer Science Engineering Student",
  "Python Programmer",
  "Future AI & ML Engineer",
  "Future Software Engineer",
  "Software Engineer",
] as const;

export const INTRO =
  "I'm a passionate Computer Science Engineering student at KPR Institute of Engineering and Technology. I enjoy exploring technology, programming, web development and artificial intelligence. I love learning new skills, participating in hackathons and transforming creative ideas into practical projects.";

export const ABOUT = [
  "I'm Aaditya Yadav, currently pursuing my Bachelor of Engineering in Computer Science and Engineering at KPR Institute of Engineering and Technology, Tamil Nadu, India.",
  "I am enthusiastic about programming, web development, artificial intelligence and emerging technologies. I enjoy solving problems, developing innovative projects and continuously improving my technical knowledge.",
  "My goal is to become a skilled software engineer and build technology-driven solutions that make a positive impact.",
] as const;

export const EDUCATION = [
  { label: "Degree", value: "B.E. Computer Science and Engineering" },
  { label: "Institution", value: "KPR Institute of Engineering and Technology" },
  { label: "Academic Period", value: "2026–2030" },
  { label: "Status", value: "Currently Pursuing" },
] as const;

export const FACTS = [
  { value: "1st", label: "Position in a hackathon" },
  { value: "3", label: "MathWorks certifications" },
  { value: "2030", label: "Graduating year" },
] as const;

export type SkillLevel = "Beginner" | "Learning" | "Developing";

export const SKILLS: ReadonlyArray<{ name: string; level: SkillLevel; mark: string }> = [
  { name: "C Programming", level: "Developing", mark: "C" },
  { name: "Python", level: "Developing", mark: "Py" },
  { name: "HTML", level: "Developing", mark: "</>" },
  { name: "CSS", level: "Learning", mark: "{ }" },
  { name: "JavaScript", level: "Learning", mark: "JS" },
  { name: "MATLAB", level: "Learning", mark: "M" },
  { name: "Machine Learning", level: "Beginner", mark: "ML" },
];

export type Project = {
  title: string;
  tag: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** "cover" fills the picture area; "contain" shows the whole picture, for documents. */
  imageFit: "cover" | "contain";
  /** Heading and items of the checklist; an empty list hides it. */
  listTitle: string;
  list: readonly string[];
  /** An empty list hides the Technologies block. */
  tech: readonly string[];
};

export const PROJECTS: readonly Project[] = [
  {
    title: "Smart Room Monitoring System",
    tag: "IoT · Hardware",
    summary:
      "An IoT-based smart room monitoring solution designed to monitor environmental conditions and detect potentially hazardous gas or smoke.",
    detail:
      "An ESP32 reads an MQ-2 gas and smoke sensor and a DHT11 temperature and humidity sensor, and shows the live readings on a monitoring dashboard. When gas or smoke is detected, an LED lights up as an alert.",
    image: smartRoomMonitor.url,
    imageAlt: "ESP32 board wired to a gas sensor and a temperature sensor on a breadboard",
    imageWidth: 1280,
    imageHeight: 960,
    imageFit: "cover",
    listTitle: "Features",
    list: [
      "Gas and smoke detection",
      "Temperature monitoring",
      "Humidity monitoring",
      "Real-time sensor data monitoring",
      "LED-based alert indication",
    ],
    tech: [
      "ESP32",
      "MQ-2 Gas and Smoke Sensor",
      "DHT11 Temperature and Humidity Sensor",
      "Arduino IDE",
      "Monitoring Dashboard",
    ],
  },
  {
    title: "Hardware Hackathon – FUSION 2026",
    tag: "Hackathon · Hardware",
    summary:
      "A hardware build made in 24 hours at FUSION 2026, the hardware hackathon at KPR Institute of Engineering and Technology.",
    detail:
      "Took part under the Healthcare and Assistive Technology theme and received a Certificate of Participation.",
    image: fusionCertificate.url,
    imageAlt:
      "Certificate of Participation in FUSION 2026, the 24-Hours Hardware Hackathon at KPR Institute of Engineering and Technology",
    imageWidth: 723,
    imageHeight: 512,
    imageFit: "contain",
    listTitle: "Event",
    list: [
      "24-hour hardware hackathon",
      "Theme 2: Healthcare and Assistive Technology",
      "Department of First Year Engineering, KPRIET",
      "04–05 December 2026",
    ],
    tech: [],
  },
];

export const SERVICES = [
  {
    title: "Basic Frontend Development",
    text: "Creating simple, responsive and attractive web interfaces using HTML, CSS and JavaScript.",
  },
  {
    title: "Python Programming",
    text: "Basic Python programming and beginner-level coding solutions.",
  },
  {
    title: "Student Project Development",
    text: "Helping develop and implement academic and technical project ideas.",
  },
  {
    title: "AI & Machine Learning Projects",
    text: "Exploring beginner-level machine learning concepts and practical implementations.",
  },
] as const;

export const HACKATHON = {
  label: "Hackathon Achievement",
  title: "1st Position",
  subtitle: "Hackathon Winner",
  organiser: "KPRIET International Student Council",
  image: hackathonCertificate.url,
} as const;

export const FUSION_CERTIFICATE = {
  image: fusionCertificate.url,
  alt: "Certificate of Participation in FUSION 2026, the 24-Hours Hardware Hackathon at KPR Institute of Engineering and Technology, on the Healthcare and Assistive Technology theme",
  caption: "Certificate of Participation · 04–05 December 2026",
} as const;

export const ACTIVITIES = [
  "FUSION 2026 – 24-Hours Hardware Hackathon",
  "Healthcare and Assistive Technology theme",
  "Project Expo – Hot Air Balloon",
] as const;

// To show a certificate, upload its picture as an asset and set `image` to the
// imported pointer's url (e.g. `image: matlabOnramp.url`). `null` shows an empty slot.
export type Certification = {
  name: string;
  issuer: string;
  note: string;
  image: string | null;
};

export const CERTIFICATE_SLOT_TEXT = "Certificate image coming soon";

export const CERTIFICATIONS: ReadonlyArray<Certification> = [
  { name: "MATLAB Onramp", issuer: "MathWorks", note: "100% completed", image: matlabOnramp.url },
  {
    name: "Calculations with Vectors and Matrices",
    issuer: "MathWorks",
    note: "100% completed",
    image: vectorsMatrices.url,
  },
  {
    name: "Machine Learning Onramp",
    issuer: "MathWorks",
    note: "100% completed",
    image: machineLearningOnramp.url,
  },
];
