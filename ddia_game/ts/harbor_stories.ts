import ch1Data from "../../docs/ddia_game/ch1.json";
import ch2Data from "../../docs/ddia_game/ch2.json";
import ch3Data from "../../docs/ddia_game/ch3.json";
import ch4Data from "../../docs/ddia_game/ch4.json";
import ch5Data from "../../docs/ddia_game/ch5.json";
import ch7Data from "../../docs/ddia_game/ch7.json";
import ch8Data from "../../docs/ddia_game/ch8.json";
import ch9Data from "../../docs/ddia_game/ch9.json";
import ch10Data from "../../docs/ddia_game/ch10.json";
import ch11Data from "../../docs/ddia_game/ch11.json";
import ch12Data from "../../docs/ddia_game/ch12.json";
import ch13Data from "../../docs/ddia_game/ch13.json";
import ch14Data from "../../docs/ddia_game/ch14.json";
import storiesP1 from "../../docs/ddia_game/harbor_stories_p1.json";
import storiesP2 from "../../docs/ddia_game/harbor_stories_p2.json";
import storiesP3 from "../../docs/ddia_game/harbor_stories_p3.json";
import { missionTopics as ch1MissionTopics } from "./ch1";
import { ch2MissionTopics } from "./ch2";
import { ch3MissionTopics } from "./ch3";
import { ch4MissionTopics } from "./ch4";
import { ch5MissionTopics } from "./ch5";
import { ch7MissionTopics } from "./ch7";
import { ch8MissionTopics } from "./ch8";
import { ch9MissionTopics } from "./ch9";
import { ch10MissionTopics } from "./ch10";
import { ch11MissionTopics } from "./ch11";
import { ch12MissionTopics } from "./ch12";
import { ch13MissionTopics } from "./ch13";
import { ch14MissionTopics } from "./ch14";

export type Pair = readonly [string, string];
export type StoryChapter = 1 | 2 | 3 | 4 | 5 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;
export type StatusTone = "idle" | "ok" | "warn" | "bad";
export type RouteTone = "ok" | "warn" | "bad";

export interface StoryRoute {
  from: string;
  to: string;
  tone: RouteTone;
  label?: Pair;
}

export interface StoryChoice {
  id: string;
  label: Pair;
  correct: boolean;
  feedback: Pair;
}

export interface StoryLaunchOption {
  tab: string;
  label: Pair;
}

export interface StoryStop {
  kind: "action" | "predict" | "choose" | "transfer" | "launch";
  focusRole: string;
  stepMeta: Pair;
  text: Pair;
  pinStates: Record<string, readonly [Pair, StatusTone]>;
  routes: readonly StoryRoute[];
  actionLabel?: Pair;
  choices?: readonly StoryChoice[];
  launches?: readonly StoryLaunchOption[];
}

export interface HarborStory {
  chapter: StoryChapter;
  chapterTag: Pair;
  ctaLabel: Pair;
  title: Pair;
  transferTitle: Pair;
  glossaryTitle: Pair;
  glossaryBody: Pair;
  stops: readonly StoryStop[];
}

export interface PrefaceTour {
  chapterTag: Pair;
  ctaLabel: Pair;
  title: Pair;
  transferTitle: Pair;
  glossaryTitle: Pair;
  glossaryBody: Pair;
  roles: Record<string, readonly string[]>;
  stops: readonly StoryStop[];
}

export const STORY_CHAPTERS: readonly StoryChapter[] = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14];

export const PREFACE_ROLE_COORDS: Record<string, readonly [number, number]> = {
  chart: [22, 46],
  harbor: [46, 26],
  lab: [68, 46],
  review: [50, 74],
};

export function isStoryChapter(n: number): n is StoryChapter {
  return (STORY_CHAPTERS as readonly number[]).includes(n);
}

// Exact CSS pin positions (left%, top%) matching docs/ddia_game/style.css.
export const HARBOR_ROLE_COORDS: Record<StoryChapter, Record<string, readonly [number, number]>> = {
  1: { front: [56, 86], oltp: [25, 41], olap: [52, 29], cloud: [84, 34], audit: [74, 52] },
  2: { feed: [22, 40], slo: [49, 25], chaos: [74, 37], scale: [34, 63], ops: [75, 62] },
  3: { rel: [22, 40], loc: [49, 26], graph: [74, 38], es: [34, 60], ml: [75, 62] },
  4: { lsm: [22, 40], btree: [49, 26], sec: [74, 38], col: [34, 61], vec: [75, 61] },
  5: { fmt: [22, 40], proto: [49, 26], db: [74, 38], rpc: [34, 61], wf: [75, 61] },
  7: { range: [24, 40], rebal: [52, 28], route: [75, 40], idx: [38, 61] },
  8: { acid: [22, 40], lost: [49, 26], skew: [74, 38], ssi: [34, 61], dist: [75, 61] },
  9: { net: [22, 40], clock: [49, 26], fence: [74, 38], model: [34, 61], dst: [75, 61] },
  10: { lin: [22, 40], clock: [49, 26], faces: [74, 38], raft: [34, 61], coord: [75, 61] },
  11: { unix: [24, 40], orch: [52, 28], flow: [75, 40], serve: [38, 61] },
  12: { logs: [22, 40], cdc: [49, 26], time: [74, 38], joins: [34, 61], faults: [75, 61] },
  13: { kappa: [22, 40], unbundle: [49, 26], observe: [74, 38], e2e: [34, 61], audit: [75, 61] },
  14: { fairness: [26, 36], privacy: [52, 30], steward: [75, 46] },
};

const HARBOR_ROLES_BY_CH: Record<StoryChapter, Record<string, readonly string[]>> = {
  1: ch1Data.harbor.roles,
  2: ch2Data.harbor.roles,
  3: ch3Data.harbor.roles,
  4: ch4Data.harbor.roles,
  5: ch5Data.harbor.roles,
  7: ch7Data.harbor.roles,
  8: ch8Data.harbor.roles,
  9: ch9Data.harbor.roles,
  10: ch10Data.harbor.roles,
  11: ch11Data.harbor.roles,
  12: ch12Data.harbor.roles,
  13: ch13Data.harbor.roles,
  14: ch14Data.harbor.roles,
};

// Real verified leaf topics from each chapter's primary mission (marked explored upon completing the harbor story).
export const STORY_EXPLORE_TOPICS: Record<StoryChapter, readonly string[]> = {
  1: ch1MissionTopics.analytics.slice(0, 3),
  2: ch2MissionTopics.timelines.slice(0, 3),
  3: ch3MissionTopics.relational_doc.slice(0, 3),
  4: ch4MissionTopics.lsm_log.slice(0, 3),
  5: ch5MissionTopics.protobuf_avro.slice(0, 3),
  7: ch7MissionTopics.range_tenant.slice(0, 3),
  8: ch8MissionTopics.write_skew.slice(0, 3),
  9: ch9MissionTopics.quorum_fencing.slice(0, 3),
  10: ch10MissionTopics.consensus_practice.slice(0, 3),
  11: ch11MissionTopics.unix_storage.slice(0, 3),
  12: ch12MissionTopics.stream_uses_time.slice(0, 3),
  13: ch13MissionTopics.e2e_constraints.slice(0, 3),
  14: ch14MissionTopics.predictive_ethics.slice(0, 3),
};

// SAFETY: Static JSON story packs match HarborStory / PrefaceTour schemas; every chapter, role key,
// stop structure, and launch tab ID is exhaustively verified by ddia_game/engine.test.mjs.
const ALL_STORIES_RAW = {
  ...storiesP1,
  ...storiesP2,
  ...storiesP3,
} as unknown as Record<string, HarborStory>;

// SAFETY: Static JSON entry "0" matches PrefaceTour schema, verified exhaustively by ddia_game/engine.test.mjs.
export const PREFACE_TOUR = storiesP1["0"] as unknown as PrefaceTour;

export const HARBOR_STORIES: Record<StoryChapter, HarborStory> = {
  1: ALL_STORIES_RAW["1"],
  2: ALL_STORIES_RAW["2"],
  3: ALL_STORIES_RAW["3"],
  4: ALL_STORIES_RAW["4"],
  5: ALL_STORIES_RAW["5"],
  7: ALL_STORIES_RAW["7"],
  8: ALL_STORIES_RAW["8"],
  9: ALL_STORIES_RAW["9"],
  10: ALL_STORIES_RAW["10"],
  11: ALL_STORIES_RAW["11"],
  12: ALL_STORIES_RAW["12"],
  13: ALL_STORIES_RAW["13"],
  14: ALL_STORIES_RAW["14"],
};

const ROUTE_COLOR: Record<RouteTone, string> = {
  ok: "#006553",
  warn: "#b86b08",
  bad: "#b63713",
};

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pick = (pair: Pair, zh: boolean) => pair[zh ? 1 : 0];
const btn = (action: string, label: string, style = "") =>
  `<button data-action="${action}" class="${style}">${label}</button>`;

// Interactive story runtime state
let activeChapter: StoryChapter | null = null;
let stage = 0;
let activeRole = "";
let feedback: Pair | null = null;
let feedbackKind: "ok" | "wrong" = "ok";
let wrongPicks: string[] = [];
const completed = new Set<StoryChapter>();

// Interactive Preface (Ch. 00) 4-step voyage guide state
let prefaceActive = false;
let prefaceStage = 0;
let prefaceRole = "chart";
let prefaceFeedback: Pair | null = null;
let prefaceFeedbackKind: "ok" | "wrong" = "ok";
let prefaceWrongPicks: string[] = [];
let prefaceCompleted = false;

export function getActiveStoryChapter(): StoryChapter | null {
  return activeChapter;
}

export function isPrefaceTourActive(): boolean {
  return prefaceActive;
}

export function isPrefaceTourCompleted(): boolean {
  return prefaceCompleted;
}

export function getPrefaceTourState() {
  return {
    active: prefaceActive,
    stage: prefaceStage,
    role: prefaceRole,
    feedback: prefaceFeedback,
    feedbackKind: prefaceFeedbackKind,
    wrongPicks: [...prefaceWrongPicks],
    completed: prefaceCompleted,
  };
}

export function getHarborStoryState() {
  return {
    chapter: activeChapter,
    stage,
    role: activeRole,
    feedback,
    feedbackKind,
    wrongPicks: [...wrongPicks],
    completed: [...completed],
  };
}

export function isHarborStoryCompleted(ch: StoryChapter): boolean {
  return completed.has(ch);
}

export function resetAllHarborStories() {
  activeChapter = null;
  stage = 0;
  activeRole = "";
  feedback = null;
  feedbackKind = "ok";
  wrongPicks = [];
  completed.clear();
  prefaceActive = false;
  prefaceStage = 0;
  prefaceRole = "chart";
  prefaceFeedback = null;
  prefaceFeedbackKind = "ok";
  prefaceWrongPicks = [];
  prefaceCompleted = false;
}

export function startPrefaceTour() {
  activeChapter = null;
  prefaceActive = true;
  prefaceStage = 0;
  prefaceRole = PREFACE_TOUR.stops[0].focusRole;
  prefaceFeedback = null;
  prefaceFeedbackKind = "ok";
  prefaceWrongPicks = [];
}

export function exitPrefaceTour() {
  prefaceActive = false;
  prefaceFeedback = null;
  prefaceWrongPicks = [];
}

export function setPrefaceTourRole(roleKey: string) {
  if (!prefaceActive) return;
  if (roleKey in PREFACE_TOUR.roles) prefaceRole = roleKey;
}

export function prevPrefaceTourStop() {
  if (!prefaceActive || prefaceStage <= 0) return;
  prefaceStage -= 1;
  prefaceRole = PREFACE_TOUR.stops[prefaceStage].focusRole;
  prefaceFeedback = null;
  prefaceFeedbackKind = "ok";
  prefaceWrongPicks = [];
}

export function advancePrefaceTourAction(): { completedNow: boolean } {
  if (!prefaceActive) return { completedNow: false };
  const stop = PREFACE_TOUR.stops[prefaceStage];
  if (stop.kind !== "action" || prefaceStage >= PREFACE_TOUR.stops.length - 1) {
    return { completedNow: false };
  }
  prefaceStage += 1;
  prefaceRole = PREFACE_TOUR.stops[prefaceStage].focusRole;
  prefaceFeedback = null;
  prefaceFeedbackKind = "ok";
  prefaceWrongPicks = [];
  const reachedEnd = prefaceStage === PREFACE_TOUR.stops.length - 1;
  if (reachedEnd) prefaceCompleted = true;
  return { completedNow: reachedEnd };
}

export function answerPrefaceTourChoice(choiceId: string): {
  outcome: "ok" | "wrong";
  advanced: boolean;
  completedNow: boolean;
} {
  if (!prefaceActive) return { outcome: "wrong", advanced: false, completedNow: false };
  const stop = PREFACE_TOUR.stops[prefaceStage];
  const choice = stop.choices?.find((c) => c.id === choiceId);
  if (!choice) return { outcome: "wrong", advanced: false, completedNow: false };

  const outcome: "ok" | "wrong" = choice.correct ? "ok" : "wrong";
  prefaceFeedback = choice.feedback;
  prefaceFeedbackKind = outcome;

  if ((stop.kind === "predict" || choice.correct) && prefaceStage < PREFACE_TOUR.stops.length - 1) {
    prefaceStage += 1;
    prefaceRole = PREFACE_TOUR.stops[prefaceStage].focusRole;
    prefaceWrongPicks = [];
    const reachedEnd = prefaceStage === PREFACE_TOUR.stops.length - 1;
    if (reachedEnd) prefaceCompleted = true;
    return { outcome, advanced: true, completedNow: reachedEnd };
  }

  if (!choice.correct && !prefaceWrongPicks.includes(choiceId)) {
    prefaceWrongPicks.push(choiceId);
  }
  return { outcome, advanced: false, completedNow: false };
}

export function prefaceTourCtaLabel(zh: boolean): string {
  const base = pick(PREFACE_TOUR.ctaLabel, zh);
  return prefaceCompleted ? `${base} ✓` : base;
}

export function startHarborStory(ch: StoryChapter) {
  const story = HARBOR_STORIES[ch];
  activeChapter = ch;
  stage = 0;
  activeRole = story.stops[0].focusRole;
  feedback = null;
  feedbackKind = "ok";
  wrongPicks = [];
}

export function exitHarborStory() {
  activeChapter = null;
  feedback = null;
  wrongPicks = [];
}

export function setHarborStoryRole(roleKey: string) {
  if (!activeChapter) return;
  if (roleKey in HARBOR_ROLES_BY_CH[activeChapter]) {
    activeRole = roleKey;
  }
}

export function prevHarborStoryStop() {
  if (!activeChapter || stage <= 0) return;
  const story = HARBOR_STORIES[activeChapter];
  stage -= 1;
  activeRole = story.stops[stage].focusRole;
  feedback = null;
  feedbackKind = "ok";
  wrongPicks = [];
}

export function advanceHarborStoryAction(): { completedNow: boolean; exploreTopics: readonly string[] } {
  if (!activeChapter) return { completedNow: false, exploreTopics: [] };
  const story = HARBOR_STORIES[activeChapter];
  const stop = story.stops[stage];
  if (stop.kind !== "action" || stage >= story.stops.length - 1) {
    return { completedNow: false, exploreTopics: [] };
  }
  stage += 1;
  activeRole = story.stops[stage].focusRole;
  feedback = null;
  feedbackKind = "ok";
  wrongPicks = [];
  const reachedEnd = stage === story.stops.length - 1;
  if (reachedEnd) completed.add(activeChapter);
  return {
    completedNow: reachedEnd,
    exploreTopics: reachedEnd ? STORY_EXPLORE_TOPICS[activeChapter] : [],
  };
}

export function answerHarborStoryChoice(choiceId: string): {
  outcome: "ok" | "wrong";
  advanced: boolean;
  completedNow: boolean;
  exploreTopics: readonly string[];
} {
  if (!activeChapter) {
    return { outcome: "wrong", advanced: false, completedNow: false, exploreTopics: [] };
  }
  const story = HARBOR_STORIES[activeChapter];
  const stop = story.stops[stage];
  const choice = stop.choices?.find((c) => c.id === choiceId);
  if (!choice) {
    return { outcome: "wrong", advanced: false, completedNow: false, exploreTopics: [] };
  }

  const outcome: "ok" | "wrong" = choice.correct ? "ok" : "wrong";
  feedback = choice.feedback;
  feedbackKind = outcome;

  // Predict stops advance on either choice (Predict-Observe-Explain, just like Ch6's canSee/cannotSee).
  // Choose & Transfer stops advance only on the right answer and show a tailored hint on wrong picks.
  const shouldAdvance = (stop.kind === "predict" || choice.correct) && stage < story.stops.length - 1;
  if (shouldAdvance) {
    stage += 1;
    activeRole = story.stops[stage].focusRole;
    wrongPicks = [];
    const reachedEnd = stage === story.stops.length - 1;
    if (reachedEnd) completed.add(activeChapter);
    return {
      outcome,
      advanced: true,
      completedNow: reachedEnd,
      exploreTopics: reachedEnd ? STORY_EXPLORE_TOPICS[activeChapter] : [],
    };
  }

  if (!choice.correct && !wrongPicks.includes(choiceId)) {
    wrongPicks.push(choiceId);
  }
  return { outcome, advanced: false, completedNow: false, exploreTopics: [] };
}

export function harborStoryCtaLabel(ch: StoryChapter, zh: boolean): string {
  const story = HARBOR_STORIES[ch];
  const base = pick(story.ctaLabel, zh);
  return completed.has(ch) ? `${base} ✓` : base;
}

export function harborStoryReplayLabel(zh: boolean): string {
  return zh ? "重走港口引导" : "Replay harbor story";
}

function renderRoutesSvgWithCoords(
  coords: Record<string, readonly [number, number]>,
  routes: readonly StoryRoute[],
  zh: boolean,
): string {
  if (!routes.length) return "";
  const defs = (["ok", "warn", "bad"] as const)
    .map(
      (tone) =>
        `<marker id="hs-arr-${tone}" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M1 1.4 L7 4 L1 6.6 Z" fill="${ROUTE_COLOR[tone]}"/></marker>`,
    )
    .join("");

  const paths = routes
    .map((r, idx) => {
      const a = coords[r.from];
      const b = coords[r.to];
      if (!a || !b) return "";
      const col = ROUTE_COLOR[r.tone];
      const x1 = a[0];
      const y1 = a[1] * 0.64;
      const x2 = b[0];
      const y2 = b[1] * 0.64;
      const lbl = r.label ? esc(pick(r.label, zh)) : "";

      if (r.from === r.to) {
        // Feedback self-loop arc above the building (e.g. Ch. 14 algorithmic feedback loop)
        const rx = x1;
        const ry = Math.max(7, y1 - 8.5);
        const pillW = Math.max(10, Math.min(20, lbl.length * 1.6 + 4));
        return `<path d="M${(x1 - 5).toFixed(1)} ${(y1 - 2).toFixed(1)} C${(x1 - 11).toFixed(1)} ${(ry - 5).toFixed(1)}, ${(x1 + 11).toFixed(1)} ${(ry - 5).toFixed(1)}, ${(x1 + 5).toFixed(1)} ${(y1 - 2).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.15" stroke-dasharray="1.8 1.1" marker-end="url(#hs-arr-${r.tone})"/>` +
          (lbl
            ? `<g transform="translate(${rx.toFixed(1)},${(ry - 3.6).toFixed(1)})"><rect x="${(-pillW / 2).toFixed(1)}" y="-2.5" width="${pillW.toFixed(1)}" height="5" rx="2.5" fill="${col}" stroke="#fff9d9" stroke-width="0.35"/><text text-anchor="middle" y="0.9" font-size="2.5" font-weight="700" fill="#fffdf2">${lbl}</text></g>`
            : "");
      }

      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy) || 1;
      // Pull endpoints slightly inward so arrows stop cleanly beside the pins
      const pad = Math.min(5.5, dist * 0.16);
      const sx = x1 + (dx / dist) * pad;
      const sy = y1 + (dy / dist) * pad;
      const ex = x2 - (dx / dist) * pad;
      const ey = y2 - (dy / dist) * pad;
      // Gentle arch so multiple routes look nautical and never collide
      const curveSign = idx % 2 === 0 ? -1 : 1;
      const lift = Math.min(6.5, dist * 0.16) * curveSign;
      const cx = (sx + ex) / 2 - (dy / dist) * lift;
      const cy = (sy + ey) / 2 + (dx / dist) * lift;
      const mx = 0.25 * sx + 0.5 * cx + 0.25 * ex;
      const my = 0.25 * sy + 0.5 * cy + 0.25 * ey;
      const pillW = Math.max(11, Math.min(22, lbl.length * 1.55 + 4.5));
      return (
        `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.15" stroke-dasharray="1.8 1.05" marker-end="url(#hs-arr-${r.tone})"/>` +
        (lbl
          ? `<g transform="translate(${mx.toFixed(1)},${my.toFixed(1)})"><rect x="${(-pillW / 2).toFixed(1)}" y="-2.5" width="${pillW.toFixed(1)}" height="5" rx="2.5" fill="${col}" stroke="#fff9d9" stroke-width="0.35"/><text text-anchor="middle" y="0.9" font-size="2.45" font-weight="700" fill="#fffdf2">${lbl}</text></g>`
          : `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="2.2" fill="${col}" stroke="#fff9d9" stroke-width="0.3"/>`)
      );
    })
    .join("");

  return `<svg class="routes" viewBox="0 0 100 64" aria-hidden="true"><defs>${defs}</defs>${paths}</svg>`;
}

export function renderHarborStoryMarkersHtml(ch: StoryChapter, zh: boolean): string {
  const story = HARBOR_STORIES[ch];
  const stop = story.stops[stage] ?? story.stops[0];
  const roles = HARBOR_ROLES_BY_CH[ch];
  const roleKeys = Object.keys(roles);
  const pins = roleKeys
    .map((rk) => {
      const info = roles[rk];
      const state = stop.pinStates[rk];
      const statusText = state ? pick(state[0], zh) : "";
      const tone: StatusTone = state ? state[1] : "idle";
      const toneCls = tone === "idle" ? "" : ` pin-${tone}`;
      const selCls = activeRole === rk ? " selected" : "";
      return btn(
        `hsRole-${rk}`,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusText)}</span>`,
        `pin role ch${ch}role-${rk}${toneCls}${selCls}`,
      );
    })
    .join("");
  return renderRoutesSvgWithCoords(HARBOR_ROLE_COORDS[ch], stop.routes, zh) + pins;
}

export function renderPrefaceTourMarkersHtml(zh: boolean): string {
  const stop = PREFACE_TOUR.stops[prefaceStage] ?? PREFACE_TOUR.stops[0];
  const roles = PREFACE_TOUR.roles;
  const pins = Object.keys(roles)
    .map((rk) => {
      const info = roles[rk];
      const state = stop.pinStates[rk];
      const statusText = state ? pick(state[0], zh) : "";
      const tone: StatusTone = state ? state[1] : "idle";
      const toneCls = tone === "idle" ? "" : ` pin-${tone}`;
      const selCls = prefaceRole === rk ? " selected" : "";
      return btn(
        `pfRole-${rk}`,
        `<b>${esc(info[zh ? 1 : 0])}</b><span>${esc(statusText)}</span>`,
        `pin role ch0role-${rk}${toneCls}${selCls}`,
      );
    })
    .join("");
  return renderRoutesSvgWithCoords(PREFACE_ROLE_COORDS, stop.routes, zh) + pins;
}

export function renderPrefaceTourPanelHtml(
  zh: boolean,
  readButton: (chapter: number, anchor: string) => string,
): string {
  const stop = PREFACE_TOUR.stops[prefaceStage] ?? PREFACE_TOUR.stops[0];
  const roleInfo = PREFACE_TOUR.roles[prefaceRole] ?? PREFACE_TOUR.roles[stop.focusRole] ?? PREFACE_TOUR.roles.chart;
  const heading = stop.kind === "launch" ? pick(PREFACE_TOUR.transferTitle, zh) : pick(PREFACE_TOUR.title, zh);
  const okBadge = zh ? "判断正确" : "Correct";
  const wrongBadge = zh ? "再想想" : "Not quite";

  let actionsHtml = "";
  if (stop.kind === "action" && stop.actionLabel) {
    actionsHtml = btn("pfNext", esc(pick(stop.actionLabel, zh)), "primary");
  } else if (stop.choices?.length) {
    actionsHtml = stop.choices
      .map((c) => {
        const isWrong = prefaceWrongPicks.includes(c.id);
        const label = (isWrong ? "✗ " : "") + esc(pick(c.label, zh));
        return btn(`pfChoice-${c.id}`, label, isWrong ? "choice-wrong" : "");
      })
      .join("");
  } else if (stop.kind === "launch" && stop.launches?.length) {
    const prompt = zh ? "挑一个起点开始你的数据之海航程：" : "Choose where to begin your voyage:";
    actionsHtml =
      `<p>${esc(prompt)}</p>` +
      stop.launches
        .map((opt) => btn(`pfLaunch-${opt.tab}`, esc(pick(opt.label, zh)), "primary"))
        .join("");
  }

  const feedbackHtml = prefaceFeedback
    ? `<p class="callout ${prefaceFeedbackKind === "ok" ? "is-ok" : "is-wrong"}"><strong>${
        prefaceFeedbackKind === "ok" ? `✓ ${esc(okBadge)}` : `✗ ${esc(wrongBadge)}`
      }</strong> · ${esc(pick(prefaceFeedback, zh))}</p>`
    : "";

  const prevBtn = prefaceStage > 0 ? btn("pfPrev", esc(zh ? "上一步" : "Previous"), "reference") : "";
  const exitBtn = btn("pfExit", esc(zh ? "返回序言岛" : "Back to Preface Isle"), "reference");

  return `<aside class="mission teaching">
    <small class="tag">${esc(pick(PREFACE_TOUR.chapterTag, zh))} · ${prefaceStage + 1}/${PREFACE_TOUR.stops.length}</small>
    <h1>${esc(heading)}</h1>
    <div class="lessonText" aria-live="polite">
      <b>${esc(pick(stop.stepMeta, zh))}</b>
      <p>${esc(pick(stop.text, zh))}</p>
      ${feedbackHtml}
    </div>
    ${actionsHtml}
    <div class="lessonLinks">${prevBtn}${exitBtn}${readButton(0, "preface")}</div>
  </aside>
  <section class="legend">
    <div class="primer" id="pf-role">
      <b>${esc(roleInfo[zh ? 1 : 0])}</b>
      <p>${esc(roleInfo[zh ? 3 : 2])}</p>
    </div>
    <div class="primer">
      <b>${esc(pick(PREFACE_TOUR.glossaryTitle, zh))}</b>
      <p>${esc(pick(PREFACE_TOUR.glossaryBody, zh))}</p>
    </div>
  </section>`;
}

export function renderHarborStoryPanelHtml(
  ch: StoryChapter,
  zh: boolean,
  readButton: (chapter: number, anchor: string) => string,
): string {
  const story = HARBOR_STORIES[ch];
  const stop = story.stops[stage] ?? story.stops[0];
  const roles = HARBOR_ROLES_BY_CH[ch];
  const roleInfo = roles[activeRole] ?? roles[stop.focusRole] ?? Object.values(roles)[0];
  const heading =
    stop.kind === "transfer" || stop.kind === "launch" ? pick(story.transferTitle, zh) : pick(story.title, zh);
  const okBadge = zh ? "判断正确" : "Correct";
  const wrongBadge = zh ? "再想想" : "Not quite";

  let actionsHtml = "";
  if (stop.kind === "action" && stop.actionLabel) {
    actionsHtml = btn("hsNext", esc(pick(stop.actionLabel, zh)), "primary");
  } else if (stop.choices?.length) {
    actionsHtml = stop.choices
      .map((c) => {
        const isWrong = wrongPicks.includes(c.id);
        const label = (isWrong ? "✗ " : "") + esc(pick(c.label, zh));
        return btn(`hsChoice-${c.id}`, label, isWrong ? "choice-wrong" : "");
      })
      .join("");
  } else if (stop.kind === "launch" && stop.launches?.length) {
    const prompt = zh
      ? "选择一项任务进入本章工作台，亲手验证和调优："
      : "Pick a mission to launch straight into the chapter workbench:";
    actionsHtml =
      `<p>${esc(prompt)}</p>` +
      stop.launches
        .map((opt) => btn(`hsLaunch-${ch}-${opt.tab}`, esc(pick(opt.label, zh)), "primary"))
        .join("");
  }

  const feedbackHtml = feedback
    ? `<p class="callout ${feedbackKind === "ok" ? "is-ok" : "is-wrong"}"><strong>${
        feedbackKind === "ok" ? `✓ ${esc(okBadge)}` : `✗ ${esc(wrongBadge)}`
      }</strong> · ${esc(pick(feedback, zh))}</p>`
    : "";

  const prevBtn = stage > 0 ? btn("hsPrev", esc(zh ? "上一步" : "Previous"), "reference") : "";
  const wbBtn = btn(`hsExit-${ch}`, esc(zh ? "直接进工作台" : "Open workbench"), "reference");
  const portBtn = btn(`arrive-${ch}`, esc(zh ? "返回港口" : "Back to harbor"), "reference");
  const firstAnchor = STORY_EXPLORE_TOPICS[ch][0] ?? "";

  return `<aside class="mission teaching">
    <small class="tag">${esc(pick(story.chapterTag, zh))} · ${stage + 1}/${story.stops.length}</small>
    <h1>${esc(heading)}</h1>
    <div class="lessonText" aria-live="polite">
      <b>${esc(pick(stop.stepMeta, zh))}</b>
      <p>${esc(pick(stop.text, zh))}</p>
      ${feedbackHtml}
    </div>
    ${actionsHtml}
    <div class="lessonLinks">${prevBtn}${wbBtn}${portBtn}${firstAnchor ? readButton(ch, firstAnchor) : ""}</div>
  </aside>
  <section class="legend">
    <details class="primer" id="hs-role" ${stop.kind==="transfer"||stop.kind==="launch"?"open":""}>
      <summary><b>${esc(roleInfo[zh ? 1 : 0])}</b> · ${zh?"查看提示":"View hint"}</summary>
      <p>${esc(roleInfo[zh ? 3 : 2])}</p>
    </details>
    <details class="primer" ${stop.kind==="transfer"||stop.kind==="launch"?"open":""}>
      <summary><b>${esc(pick(story.glossaryTitle, zh))}</b> · ${zh?"查看原理":"View explanation"}</summary>
      <p>${esc(pick(story.glossaryBody, zh))}</p>
    </details>
  </section>`;
}
