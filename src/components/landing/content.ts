import {
  BookOpen,
  Image,
  MessageCircle,
  Play,
  Settings,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const repo = "https://github.com/Abstergo-Remedy/Venice_Forge";

export type StudioGroup = {
  title: string;
  icon: LucideIcon;
  detail: string;
  tools: string[];
};

export const groups: StudioGroup[] = [
  {
    title: "Chat",
    icon: MessageCircle,
    detail:
      "Organize conversations by project, attach references and revisit earlier drafts in History.",
    tools: ["Chat", "History", "Prompt Library"],
  },
  {
    title: "Images",
    icon: Image,
    detail:
      "Compose scenes, edit an image, inspect its details and compare variations in Media Studio.",
    tools: ["Image Studio", "Image Editor", "Image Inspector", "Scene Composer", "Media Studio"],
  },
  {
    title: "Motion & sound",
    icon: Play,
    detail:
      "Queue video clips, prepare voiceovers and shape a soundtrack with lyrics or instrumental settings.",
    tools: ["Video Studio", "Audio Studio", "Music Studio"],
  },
  {
    title: "Research",
    icon: BookOpen,
    detail: "Combine Venice and Jina search, inspect embeddings and review document revisions.",
    tools: ["Research", "Documents", "Embeddings"],
  },
  {
    title: "Characters",
    icon: Users,
    detail: "Build character cards and lorebooks, then bring a cast into a shared roleplay scene.",
    tools: ["Character Creator", "Character Chats", "RP Studio"],
  },
  {
    title: "Workflows",
    icon: Workflow,
    detail: "Link steps in the visual Playground or start from a reusable workflow template.",
    tools: ["Workflows", "Playground"],
  },
  {
    title: "Settings",
    icon: Settings,
    detail: "Customize profiles and themes, review local storage and check provider diagnostics.",
    tools: ["Config", "Privacy", "Status"],
  },
];

export const samples: string[][] = [
  [
    "Write an opening line set in Venice.",
    "By the time the last vaporetto left, every window on the canal was lit except hers.",
  ],
  [
    "Suggest a name for my studio.",
    "Try “Canal Light” for a photography studio or “Laguna Press” for an editorial project.",
  ],
  [
    "Describe the color palette.",
    "Pair the cool blue of the lagoon with cherry blossom pink. Use pearl white for highlights and slate for shadows.",
  ],
];

export const scenes = ["The last ferry", "A letter at dawn", "The glassmaker"];

export const cast: { name: string; role: string }[] = [
  { name: "Mira", role: "Photographer" },
  { name: "Luca", role: "Boat builder" },
  { name: "Ada", role: "Archivist" },
];

export const lines = [
  "The ferry is leaving. Are you coming?",
  "I found your letter under the blue door.",
  "The glass is still warm. Hold it to the light.",
];

export const jobs = ["Video storyboard", "Voiceover script", "Music brief"];

export const faqs = [
  [
    "What runs locally?",
    "This demo uses bundled artwork and scripted examples. Your changes stay in this tab until you reset or reload. The Electron desktop app keeps its workspace locally and sends live requests to the providers you configure.",
  ],
  [
    "Do I need a subscription?",
    "The walkthrough needs no account or API key. The media studio on this site sends live jobs only after you paste a Venice key, and that key stays in the tab. Venice bills those jobs. Forge does not sell a plan.",
  ],
  [
    "How do I try the desktop beta?",
    "Open the source repository and follow its Quick Start instructions. You may need repository access. This independent project is not affiliated with Venice.ai.",
  ],
] as const;

export function asset(file: string) {
  if (typeof document !== "undefined" && document.documentElement.dataset.offline === "1") {
    return `./${file}`;
  }
  return `/${file}`;
}

export function studioHref() {
  if (typeof document !== "undefined" && document.documentElement.dataset.offline === "1") {
    return "#access";
  }
  return "/studio";
}

export function showDemo() {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("demo")?.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}
