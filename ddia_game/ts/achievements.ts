import achData from "../../docs/ddia_game/achievements.json";
import reviewData from "../../docs/ddia_game/review.json";
import { prefaceCheckpoints } from "./ch1";
import { finishedChapters, type World } from "./engine";
import { allReviewCards } from "./review";

export interface AchievementStatus {
  id: string;
  icon: string;
  title: readonly [string, string];
  desc: readonly [string, string];
  unlocked: boolean;
}

export interface AchievementsSummary {
  medals: AchievementStatus[];
  unlockedCount: number;
  totalCount: number;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function computeAchievements(world: World): AchievementsSummary {
  const cleared = new Set<number>(finishedChapters(world));
  const prefDone = prefaceCheckpoints.every((id) => world.ch1Checkpoints.includes(id));
  const masteredCards = allReviewCards.filter((c) => world.ch1Checkpoints.includes(c.id)).length;

  const hasAll = (chs: number[]) => chs.every((n) => cleared.has(n));

  const checks: Record<string, boolean> = {
    preface_compass: prefDone,
    first_harbor: cleared.size >= 1,
    part1_foundations: hasAll([1, 2, 3, 4, 5]),
    data_isles_gov: hasAll([6, 7]),
    storm_conqueror: hasAll([8, 9, 10]),
    endless_voyager: hasAll([11, 12, 13, 14]),
    century_100: masteredCards >= 100,
    clean_captain: masteredCards >= 20 && world.missedCheckpoints.length === 0,
    scholar_200: world.masteredTopics.length >= 200,
    grand_admiral: cleared.size === 14,
  };

  const medals: AchievementStatus[] = achData.medals.map((m) => ({
    id: m.id,
    icon: m.icon,
    title: m.title as unknown as readonly [string, string],
    desc: m.desc as unknown as readonly [string, string],
    unlocked: Boolean(checks[m.id]),
  }));
  const unlockedCount = medals.filter((m) => m.unlocked).length;
  return { medals, unlockedCount, totalCount: medals.length };
}

export function renderAchievementsHtml(world: World, zh: boolean): string {
  const r = reviewData as unknown as Record<string, readonly [string, string]>;
  const p = (pair: readonly string[]) => pair[zh ? 1 : 0];
  const { medals, unlockedCount, totalCount } = computeAchievements(world);
  const countBadge = p(r.medalsCount)
    .replace("{done}", String(unlockedCount))
    .replace("{total}", String(totalCount));

  const cards = medals
    .map(
      (m) => `<div class="medal-card ${m.unlocked ? "unlocked" : "locked"}" data-medal="${m.id}">
        <div class="medal-icon" aria-hidden="true">${m.icon}</div>
        <div class="medal-body">
          <strong>${esc(p(m.title))}${m.unlocked ? " ★" : ""}</strong>
          <p class="fine">${esc(p(m.desc))}</p>
        </div>
      </div>`,
    )
    .join("");

  return `<h2 class="dash-heading">${esc(p(r.medalsHeading))} <span class="chip ${unlockedCount === totalCount ? "done" : ""}">${esc(countBadge)}</span></h2>
    <div class="medals-grid">${cards}</div>`;
}
