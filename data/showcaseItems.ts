export type Filter = "web-app" | "art" | "rock-climb" | "school" | "research";

export type ShowcaseItem = {
  id: string;
  name: string;
  meta: string;
  tag: string;
  filter: Filter;
  createdAt: string;
  status?: "in-progress" | "done";
  archived?: boolean;
  /** When set, homepage links straight to this URL instead of a project page. */
  externalUrl?: string;
};

export const filterLabels: Record<Filter, string> = {
  "web-app": "Web Apps",
  art: "Sketches",
  "rock-climb": "Hiking/Climbing",
  school: "School Projects",
  research: "Research Projects",
};

export const showcaseItems: ShowcaseItem[] = [
  {
    id: "playing-card-game-cs672-group-project",
    name: "Playing Card Detection and Game Classification",
    meta: "Computer vision and card game recognition",
    tag: "School Project",
    filter: "school",
    createdAt: "2026-12-17",
    externalUrl: "https://github.com/ttran293/playing-card-game-cs672-group-project",
  },
  {
    id: "garage-pinpad-attack-cs687",
    name: "Garage Keypad Acoustic Side-Channel Attack",
    meta: "Machine learning and acoustic side-channel analysis",
    tag: "Research Projects",
    filter: "research",
    createdAt: "2026-12-17",
    externalUrl: "https://github.com/ttran293/garage-pinpad-attack-cs687",
  },
  {
    id: "jellys-lab",
    name: "Jelly's Lab",
    meta: "Recipe notebook with printable cards and a 3D preview",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2026-10-05",
    externalUrl: "https://jelly-coffee-and-tea-one.vercel.app/",
  },
  {
    id: "jelly",
    name: "Jelly",
    meta: "Gambling-awareness and support prototype",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2026-09-26",
    status: "in-progress",
    externalUrl: "https://www.myjelly.club/",
  },
  {
    id: "dearly",
    name: "dearly.blog",
    meta: "Community mailboxes",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2026-07-19",
    status: "done",
    externalUrl: "https://dearly.blog/",
  },
  {
    id: "neural-networks",
    name: "Neural Networks",
    meta: "Neural network architectures",
    tag: "School Project",
    filter: "school",
    createdAt: "2026-07-05",
    status: "done",
    externalUrl: "https://github.com/ttran293/neural-networks",
  },
  {
    id: "sticker-vending-machine",
    name: "mystickervendingmachine.com",
    meta: "Sticker shop",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2026-06-14",
    status: "in-progress",
    externalUrl: "https://mystickervendingmachine.com/",
  },
  {
    id: "style-guide-demo",
    name: "A Company UX/UI Style Guide Template",
    meta: "Design system",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2026-05-27",
    status: "done",
  },
  {
    id: "vision-gnn-sar-iceberg",
    name: "Adapting Vision GNN SAR Iceberg Imagery Classification",
    meta: "Graph neural networks",
    tag: "Research Projects",
    filter: "research",
    createdAt: "2026-05-15",
    status: "done",
  },
  {
    id: "pronunciation-app",
    name: "Did I pronounce that right?",
    meta: "Automatic Speech Recognition",
    tag: "School Project",
    filter: "school",
    createdAt: "2026-04-15",
    status: "done",
  },
  {
    id: "movie-recommendation",
    name: "MiniBERT4Rec + MF",
    meta: "Recommender systems",
    tag: "Research Projects",
    filter: "research",
    createdAt: "2025-05-18",
    status: "done",
  },
  {
    id: "tictactoe-nasmx86-64",
    name: "Tic Tac Toe NASM x86-64",
    meta: "Assembly game",
    tag: "School Project",
    filter: "school",
    createdAt: "2020-12-19",
    status: "done",
  },
  {
    id: "skew-heap-priority-queue",
    name: "Skew Heap Priority Queue",
    meta: "C++ data structures",
    tag: "School Project",
    filter: "school",
    createdAt: "2020-12-16",
    status: "done",
  },
  {
    id: "adjacency-lists",
    name: "Adjacency Lists",
    meta: "Graph representation",
    tag: "School Project",
    filter: "school",
    createdAt: "2020-12-16",
    status: "done",
  },
  {
    id: "wsrylt-v2",
    name: "What song are you listening to?",
    meta: "Music sharing",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2026-05-24",
    status: "done",
    externalUrl: "https://wsrylt.vercel.app/",
  },
  {
    id: "mount-rainier",
    name: "Mount Rainier",
    meta: "National park",
    tag: "Hiking",
    filter: "rock-climb",
    createdAt: "2026-06-29",
    status: "done",
  },
  {
    id: "yosemite",
    name: "Yosemite",
    meta: "National park",
    tag: "Hiking",
    filter: "rock-climb",
    createdAt: "2024-10-03",
    status: "done",
  },
  {
    id: "wsrylt",
    name: "What's song are you listening to?",
    meta: "Music sharing",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2022-02-21",
    status: "done",
    archived: true,
  },
  {
    id: "15-puzzle",
    name: "15 Puzzle",
    meta: "Sliding puzzle",
    tag: "Web App",
    filter: "web-app",
    createdAt: "2025-12-31",
    status: "done",
    externalUrl: "https://15-puzzle-henna.vercel.app/",
  },
  {
    id: "mr-nobody",
    name: "Mr. Nobody",
    meta: "Interactive fiction",
    tag: "School Project",
    filter: "school",
    createdAt: "2025-10-16",
    status: "done",
  },
  {
    id: "drawings",
    name: "Sketches",
    meta: "Pencil",
    tag: "Art",
    filter: "art",
    createdAt: "2023-03-11",
    status: "done",
  },
  {
    id: "first-v6",
    name: "First V6",
    meta: "Indoor bouldering",
    tag: "Rock Climb",
    filter: "rock-climb",
    createdAt: "2025-09-15",
    status: "done",
  },
  {
    id: "northwest-branch",
    name: "Northwest Branch",
    meta: "Outdoor bouldering",
    tag: "Rock Climb",
    filter: "rock-climb",
    createdAt: "2025-08-30",
    status: "done",
  },
  {
    id: "v5-indoor",
    name: "V5 Indoor",
    meta: "Indoor bouldering",
    tag: "Rock Climb",
    filter: "rock-climb",
    createdAt: "2025-10-14",
    status: "done",
  },
];

export function getItemHref(id: string): string {
  const item = getShowcaseItem(id);
  return item?.externalUrl ?? `/project/${id}`;
}

export function getSortedShowcaseItems(
  filter: Filter | "all" = "all"
): ShowcaseItem[] {
  const items =
    filter === "all"
      ? [...showcaseItems]
      : showcaseItems.filter((item) => item.filter === filter);

  return items.sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );
}

export function getShowcaseItem(id: string): ShowcaseItem | undefined {
  return showcaseItems.find((item) => item.id === id);
}

export type ItemNeighbors = {
  prev: ShowcaseItem | null;
  next: ShowcaseItem | null;
};

export function getItemNeighbors(id: string): ItemNeighbors {
  const sorted = getSortedShowcaseItems("all");
  const index = sorted.findIndex((item) => item.id === id);

  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? sorted[index - 1] : null,
    next: index < sorted.length - 1 ? sorted[index + 1] : null,
  };
}

export function getRelatedItems(id: string, limit = 2): ShowcaseItem[] {
  const item = getShowcaseItem(id);
  if (!item) return [];

  return getSortedShowcaseItems("all")
    .filter((entry) => entry.filter === item.filter && entry.id !== id)
    .slice(0, limit);
}

export const itemTitleClassName =
  "poster-blue text-[clamp(1.75rem,4vw,2.25rem)] font-medium tracking-[-0.04em] leading-[1.2] mb-6";

export const sketchItemTitleClassName =
  "display-font poster-blue text-[clamp(2.5rem,10vw,4.5rem)] leading-[0.9] mb-6";
