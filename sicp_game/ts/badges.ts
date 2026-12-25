import { quests, type Lang, type Save } from "./engine";

type Copy = [string, string];

export interface WizardRank {
  level: number;
  points: number;
  nextAt: number;
  title: Copy;
  color: string;
}

export interface Badge {
  id: string;
  title: Copy;
  desc: Copy;
  earned: boolean;
  year?: number;
  color: string;
  accent: string;
  icon: "flame" | "lanterns" | "spark" | "torch" | "shield" | "crown" | "wand";
}

export function islandTorches(s: Save): boolean[] {
  return [1, 2, 3, 4, 5].map(
    (y) => s.cleared.includes(y) || quests[y - 1].every((k) => s.mastered.includes(k)),
  );
}

export function wizardPoints(s: Save): number {
  const lanterns = s.tutorial.levels.filter((lv) => lv === 3).length;
  const torches = islandTorches(s).filter(Boolean).length;
  return (
    lanterns +
    s.mastered.length * 2 +
    Math.min(10, s.warmups.length) +
    s.wins.length * 2 +
    torches * 3 +
    Math.min(3, Object.keys(s.inventory).length)
  );
}

const RANKS: { min: number; title: Copy; color: string }[] = [
  { min: 0, title: ["星火学徒", "Spark Apprentice"], color: "#0284c7" },
  { min: 4, title: ["点灯小巫师", "Lantern Keeper"], color: "#0d9488" },
  { min: 10, title: ["咒语巧匠", "Spell Builder"], color: "#16a34a" },
  { min: 18, title: ["星图领航员", "Star Navigator"], color: "#d97706" },
  { min: 28, title: ["魔法塔探险家", "Tower Explorer"], color: "#7c3aed" },
  { min: 40, title: ["学院大魔法师", "Grand Academy Wizard"], color: "#dc2626" },
];

export function wizardRank(s: Save): WizardRank {
  const pts = wizardPoints(s);
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (pts >= RANKS[i].min) idx = i;
  }
  const nextAt = idx < RANKS.length - 1 ? RANKS[idx + 1].min : RANKS[idx].min;
  return {
    level: idx + 1,
    points: pts,
    nextAt,
    title: RANKS[idx].title,
    color: RANKS[idx].color,
  };
}

export function computeBadges(s: Save): Badge[] {
  const litLanterns = s.tutorial.levels.filter((lv) => lv === 3).length;
  const torches = islandTorches(s);
  const allTorches = torches.every(Boolean);

  return [
    {
      id: "first-lantern",
      title: ["第一簇火光", "First Flame"],
      desc: ["点亮入门课的第 1 盏魔法灯", "Light your very first starter lantern"],
      earned: litLanterns >= 1,
      color: "#f59e0b",
      accent: "#fef3c7",
      icon: "flame",
    },
    {
      id: "all-lanterns",
      title: ["八灯大师", "Lantern Master"],
      desc: ["点亮烛光塔的全部 8 盏入门灯", "Light all 8 starter lanterns at Candlekeep"],
      earned: litLanterns === 8,
      color: "#ea580c",
      accent: "#ffedd5",
      icon: "lanterns",
    },
    {
      id: "warmup-hero",
      title: ["爱思考的小巫师", "Curious Thinker"],
      desc: ["完成 3 道故事课里的零打字热身题", "Solve 3 zero-typing story warm-ups"],
      earned: s.warmups.length >= 3,
      color: "#0284c7",
      accent: "#e0f2fe",
      icon: "spark",
    },
    {
      id: "year-1",
      title: ["烛光塔火炬", "Candlekeep Torch"],
      desc: ["通关第 1 学年，点亮烛光塔火炬", "Clear Year 1 to light Candlekeep's beacon"],
      earned: torches[0],
      year: 1,
      color: "#e11d48",
      accent: "#ffe4e6",
      icon: "torch",
    },
    {
      id: "year-2",
      title: ["星图库火炬", "Star Archive Torch"],
      desc: ["通关第 2 学年，点亮星图库火炬", "Clear Year 2 to light Star Archive's beacon"],
      earned: torches[1],
      year: 2,
      color: "#0d9488",
      accent: "#ccfbf1",
      icon: "torch",
    },
    {
      id: "year-3",
      title: ["记忆堡火炬", "Echo Fort Torch"],
      desc: ["通关第 3 学年，点亮记忆堡火炬", "Clear Year 3 to light Echo Fort's beacon"],
      earned: torches[2],
      year: 3,
      color: "#16a34a",
      accent: "#dcfce7",
      icon: "torch",
    },
    {
      id: "year-4",
      title: ["秘语双塔火炬", "Twin Spires Torch"],
      desc: ["通关第 4 学年，点亮秘语双塔火炬", "Clear Year 4 to light Twin Spires' beacon"],
      earned: torches[3],
      year: 4,
      color: "#7c3aed",
      accent: "#ede9fe",
      icon: "torch",
    },
    {
      id: "year-5",
      title: ["天穹城火炬", "Sky Citadel Torch"],
      desc: ["通关第 5 学年，点亮天穹城火炬", "Clear Year 5 to light Sky Citadel's beacon"],
      earned: torches[4],
      year: 5,
      color: "#2563eb",
      accent: "#dbeafe",
      icon: "torch",
    },
    {
      id: "first-duel",
      title: ["护盾小勇士", "Shield Weaver"],
      desc: ["在守护兽决斗中赢得第 1 场胜利", "Win your first Guardian Duel"],
      earned: s.wins.length >= 1,
      color: "#059669",
      accent: "#d1fae5",
      icon: "shield",
    },
    {
      id: "duel-champ",
      title: ["守护兽冠军", "Guardian Champion"],
      desc: ["赢得全部 5 座岛屿的守护兽决斗", "Win Guardian Duels on all 5 islands"],
      earned: s.wins.length >= 5,
      color: "#b45309",
      accent: "#fef3c7",
      icon: "shield",
    },
    {
      id: "spell-inventor",
      title: ["咒语发明家", "Spell Inventor"],
      desc: ["在咒语工坊里收藏 1 个自己的咒语", "Save a custom spell in the Spell Studio"],
      earned: Object.keys(s.inventory).length >= 1,
      color: "#9333ea",
      accent: "#f3e8ff",
      icon: "wand",
    },
    {
      id: "grand-wizard",
      title: ["魔法学院传奇", "Academy Legend"],
      desc: ["点亮全部 5 座岛屿的学院火炬！", "Light all 5 Island Beacons across the Academy!"],
      earned: allTorches,
      color: "#d97706",
      accent: "#fef08a",
      icon: "crown",
    },
  ];
}

export function earnedBadgeIds(s: Save): string[] {
  return computeBadges(s)
    .filter((b) => b.earned)
    .map((b) => b.id);
}

// Render crisp storybook SVG emblem for each magic badge (bright gold when earned, soft silhouette when locked).
export function renderBadgeSvg(b: Badge, lang: Lang): string {
  const fillBg = b.earned ? b.accent : "#eef2f6";
  const ring = b.earned ? b.color : "#cbd5e1";
  const fg = b.earned ? b.color : "#94a3b8";
  const label = b.title[lang];

  let glyph = "";
  switch (b.icon) {
    case "flame":
      glyph = `<path d="M36 16c4 7 11 11 11 20a11 11 0 1 1-22 0c0-6 4-11 7-15 0 4 2 6 4 6 0-5 0-8 0-11z" fill="${fg}"/><path d="M36 28c2 4 5 6 5 10a5 5 0 1 1-10 0c0-3 2-6 5-10z" fill="#fde047"/>`;
      break;
    case "lanterns":
      glyph = `<path d="M27 20h18l3 8-4 22H28l-4-22z" fill="${fg}" opacity="0.22" stroke="${fg}" stroke-width="2.5"/><path d="M23 28h26M26 50h20M33 20v-4h6v4" stroke="${fg}" stroke-width="2.5" stroke-linecap="round"/><path d="M36 31c4 5 5 12 0 14-5-2-4-9 0-14z" fill="#f59e0b"/>`;
      break;
    case "spark":
      glyph = `<path d="M36 14l4.5 14.5L55 33l-14.5 4.5L36 52l-4.5-14.5L17 33l14.5-4.5z" fill="${fg}"/><circle cx="51" cy="20" r="3" fill="#f59e0b"/>`;
      break;
    case "torch":
      glyph = `<path d="M31 35h10l-3 19h-4z" fill="${fg}"/><path d="M27 33h18l-2 4H29z" fill="${fg}"/><path d="M36 14c5 6 9 10 9 15a9 9 0 1 1-18 0c0-5 4-9 9-15z" fill="#f59e0b"/><path d="M36 20c3 4 5 6 5 9a5 5 0 1 1-10 0c0-3 2-5 5-9z" fill="#fef08a"/>${b.year ? `<circle cx="52" cy="52" r="10" fill="${fg}"/><text x="52" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${b.year}</text>` : ""}`;
      break;
    case "shield":
      glyph = `<path d="M36 15l17 6v13c0 10-7 17-17 21-10-4-17-11-17-21V21z" fill="${fg}" opacity="0.2" stroke="${fg}" stroke-width="3"/><path d="M36 24l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="${fg}"/>`;
      break;
    case "wand":
      glyph = `<path d="M21 51l22-22" stroke="${fg}" stroke-width="5" stroke-linecap="round"/><path d="M46 16l2.5 6.5L55 25l-6.5 2.5L46 34l-2.5-6.5L37 25l6.5-2.5z" fill="#f59e0b"/>`;
      break;
    case "crown":
      glyph = `<path d="M18 46l4-20 9 9 5-14 5 14 9-9 4 20z" fill="#f59e0b" stroke="${fg}" stroke-width="2.5" stroke-linejoin="round"/><rect x="20" y="46" width="32" height="6" rx="3" fill="${fg}"/>`;
      break;
  }

  return `<svg viewBox="0 0 72 72" class="badge-svg" font-family="system-ui, -apple-system, PingFang SC, sans-serif" role="img" aria-label="${label}">
    <circle cx="36" cy="36" r="32" fill="${fillBg}" stroke="${ring}" stroke-width="3.5"/>
    ${b.earned ? `<circle cx="36" cy="36" r="27" fill="none" stroke="${ring}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>` : ""}
    ${glyph}
  </svg>`;
}
