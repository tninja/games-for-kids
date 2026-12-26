import { expeditionRoutes, routeForChapter, evaluateExpedition, expeditionCleared, renderMuseum, renderCampaign, renderRelicDiagnostic, recordExpedition, type ExpeditionForecast, type ExpeditionMode } from "./expeditions";
import { discoverClue, foundRelic, relicCount, treasureProgress } from "./treasure_state";
import { relics, renderTreasureRumor, renderTreasureHunt, treasureScenarios, testRelic, type TreasureTrial } from "./treasure";
import { discoveryPrompt, shouldRevealLesson } from "./discovery";
import { chapterChallenges, renderChapterChallenges, type ChapterTrials } from "./chapter_challenges";
import { checkpointChoices, checkpointOption, checkpointFeedback } from "./checkpoints";
import {
  evaluateReplicationScenario, renderReplicationChallenges, replicationScenarios, shouldRevealReplicationLesson,
  type ReplicationScenarioId, type ScenarioTrials,
} from "./replication_challenges";
import {
  analyticsModes,
  ch1Sidebar,
  ch1Summary,
  ch6Checkpoints,
  collectionModes,
  decisionAnswers,
  erasureModes,
  hostingModes,
  initialAnalytics,
  initialCloud,
  initialCompliance,
  initialDistributed,
  missionCheckpoints,
  missions,
  missionTopics,
  prefaceCheckpoints,
  qualifiesAnalytics,
  qualifiesCloud,
  qualifiesCompliance,
  qualifiesDistributed,
  retentionOptions,
  runTradeFair,
  simulateAnalytics,
  simulateCloud,
  simulateCompliance,
  simulateDistributed,
  teamSizes,
  topicToWorkbench,
  topologyModes,
  workloadProfiles,
  type AnalyticsConfig,
  type AnalyticsMode,
  type AnalyticsReport,
  type CloudConfig,
  type CloudReport,
  type CollectionMode,
  type ComplianceConfig,
  type ComplianceReport,
  type DistributedConfig,
  type DistributedReport,
  type ErasureMode,
  type HostingMode,
  type MissionId,
  type RetentionDays,
  type TeamSize,
  type TopologyMode,
  type TradeFairReport,
  type WorkbenchTab,
  type WorkloadProfile,
} from "./ch1";
import {
  allCheckpointAnswers,
  benchmark,
  ch1DeployedCount,
  ch2DeployedCount,
  ch3DeployedCount,
  ch4DeployedCount,
  ch5DeployedCount,
  ch6DeployedCount,
  ch7DeployedCount,
  ch8DeployedCount,
  ch9DeployedCount,
  ch10DeployedCount,
  ch11DeployedCount,
  ch12DeployedCount,
  ch13DeployedCount,
  ch14DeployedCount,
  chapterLearningStats,
  completeCh1Synthesis,
  deploy,
  deployCh1,
  finishedChapters,
  freshWorld,
  initial,
  isChapterFinished,
  isDockedAt,
  isIslandScouted,
  markExplored,
  missionCheckpointsComplete,
  policies,
  qualifies,
  recordCheckpoint,
  recordIslandDecision,
  restore,
  startVoyage,
  topic,
  trace,
  type PlayableIsland,
  type Policy,
  type Report,
} from "./engine";
import { ch2MissionTopics, ch2Sidebars, ch2Summary, topicToCh2Tab, type Ch2Tab } from "./ch2";
import {
  certifyCurrentCh2,
  ch2AnchorForTab,
  ch2RoleInfoHtml,
  ch2Tab,
  deployCurrentCh2,
  handleCh2Input,
  handleCh2Pick,
  renderCh2WorkbenchHtml,
  resetCh2History,
  runCh2Simulation,
  setCh2Role,
  setCh2Tab,
  signalHarborPins,
  syncCh2FromWorld,
  type Ch2Role,
} from "./ch2view";
import { ch3MissionTopics, ch3Sidebars, ch3Summary, topicToCh3Tab, type Ch3Tab } from "./ch3";
import {
  certifyCurrentCh3,
  ch3AnchorForTab,
  ch3RoleInfoHtml,
  ch3Tab,
  deployCurrentCh3,
  handleCh3Input,
  handleCh3Pick,
  renderCh3WorkbenchHtml,
  resetCh3History,
  runCh3Simulation,
  schemaHarborPins,
  setCh3Role,
  setCh3Tab,
  syncCh3FromWorld,
  type Ch3Role,
} from "./ch3view";
import { ch4MissionTopics, ch4Sidebars, ch4Summary, topicToCh4Tab, type Ch4Tab } from "./ch4";
import {
  certifyCurrentCh4,
  ch4AnchorForTab,
  ch4RoleInfoHtml,
  ch4Tab,
  deployCurrentCh4,
  handleCh4Input,
  handleCh4Pick,
  indexHarborPins,
  renderCh4WorkbenchHtml,
  resetCh4History,
  runCh4Simulation,
  setCh4Role,
  setCh4Tab,
  syncCh4FromWorld,
  type Ch4Role,
} from "./ch4view";
import { ch5MissionTopics, ch5Summary, topicToCh5Tab, type Ch5Tab } from "./ch5";
import {
  certifyCurrentCh5,
  ch5AnchorForTab,
  ch5RoleInfoHtml,
  ch5Tab,
  codecHarborPins,
  deployCurrentCh5,
  handleCh5Input,
  handleCh5Pick,
  renderCh5WorkbenchHtml,
  resetCh5History,
  runCh5Simulation,
  setCh5Role,
  setCh5Tab,
  syncCh5FromWorld,
  type Ch5Role,
} from "./ch5view";
import { ch6MissionTopics, ch6Sidebars, ch6Summary, topicToCh6Tab, type Ch6Tab } from "./ch6";
import {
  certifyCurrentCh6,
  ch6AnchorForTab,
  ch6Tab,
  ch6TabsHtml,
  deployCurrentCh6Extra,
  handleCh6Input,
  handleCh6Pick,
  renderCh6ExtraWorkbenchHtml,
  resetCh6History,
  runCh6Simulation,
  setCh6Tab,
  syncCh6FromWorld,
} from "./ch6view";
import { ch7MissionTopics, ch7Sidebars, ch7Summary, topicToCh7Tab, type Ch7Tab } from "./ch7";
import {
  certifyCurrentCh7,
  ch7AnchorForTab,
  ch7RoleInfoHtml,
  ch7Tab,
  deployCurrentCh7,
  handleCh7Input,
  handleCh7Pick,
  renderCh7WorkbenchHtml,
  resetCh7History,
  runCh7Simulation,
  setCh7Role,
  setCh7Tab,
  shardHarborPins,
  syncCh7FromWorld,
  type Ch7Role,
} from "./ch7view";
import { ch8MissionTopics, ch8Sidebars, ch8Summary, topicToCh8Tab, type Ch8Tab } from "./ch8";
import {
  certifyCurrentCh8,
  ch8AnchorForTab,
  ch8RoleInfoHtml,
  ch8Tab,
  deployCurrentCh8,
  handleCh8Input,
  handleCh8Pick,
  isolationHarborPins,
  renderCh8WorkbenchHtml,
  resetCh8History,
  runCh8Simulation,
  setCh8Role,
  setCh8Tab,
  syncCh8FromWorld,
  type Ch8Role,
} from "./ch8view";
import { ch9MissionTopics, ch9Sidebars, ch9Summary, topicToCh9Tab, type Ch9Tab } from "./ch9";
import {
  certifyCurrentCh9,
  ch9AnchorForTab,
  ch9RoleInfoHtml,
  ch9Tab,
  deployCurrentCh9,
  faultHarborPins,
  handleCh9Input,
  handleCh9Pick,
  renderCh9WorkbenchHtml,
  resetCh9History,
  runCh9Simulation,
  setCh9Role,
  setCh9Tab,
  syncCh9FromWorld,
  type Ch9Role,
} from "./ch9view";
import { ch10MissionTopics, ch10Sidebars, ch10Summary, topicToCh10Tab, type Ch10Tab } from "./ch10";
import {
  certifyCurrentCh10,
  ch10AnchorForTab,
  ch10RoleInfoHtml,
  ch10Tab,
  deployCurrentCh10,
  handleCh10Input,
  handleCh10Pick,
  quorumHarborPins,
  renderCh10WorkbenchHtml,
  resetCh10History,
  runCh10Simulation,
  setCh10Role,
  setCh10Tab,
  syncCh10FromWorld,
  type Ch10Role,
} from "./ch10view";
import { ch11MissionTopics, ch11Sidebars, ch11Summary, topicToCh11Tab, type Ch11Tab } from "./ch11";
import {
  batchHarborPins,
  certifyCurrentCh11,
  ch11AnchorForTab,
  ch11RoleInfoHtml,
  ch11Tab,
  deployCurrentCh11,
  handleCh11Input,
  handleCh11Pick,
  renderCh11WorkbenchHtml,
  resetCh11History,
  runCh11Simulation,
  setCh11Role,
  setCh11Tab,
  syncCh11FromWorld,
  type Ch11Role,
} from "./ch11view";
import { ch12MissionTopics, ch12Sidebars, ch12Summary, topicToCh12Tab, type Ch12Tab } from "./ch12";
import {
  certifyCurrentCh12,
  ch12AnchorForTab,
  ch12RoleInfoHtml,
  ch12Tab,
  deployCurrentCh12,
  handleCh12Input,
  handleCh12Pick,
  renderCh12WorkbenchHtml,
  resetCh12History,
  runCh12Simulation,
  setCh12Role,
  setCh12Tab,
  streamHarborPins,
  syncCh12FromWorld,
  type Ch12Role,
} from "./ch12view";
import { ch13MissionTopics, ch13Sidebars, ch13Summary, topicToCh13Tab, type Ch13Tab } from "./ch13";
import {
  certifyCurrentCh13,
  ch13AnchorForTab,
  ch13RoleInfoHtml,
  ch13Tab,
  dataflowHarborPins,
  deployCurrentCh13,
  handleCh13Input,
  handleCh13Pick,
  renderCh13WorkbenchHtml,
  resetCh13History,
  runCh13Simulation,
  setCh13Role,
  setCh13Tab,
  syncCh13FromWorld,
  type Ch13Role,
} from "./ch13view";
import { ch14MissionTopics, ch14Summary, topicToCh14Tab, type Ch14Tab } from "./ch14";
import {
  certifyCurrentCh14,
  ch14AnchorForTab,
  ch14RoleInfoHtml,
  ch14Tab,
  deployCurrentCh14,
  ethicsHarborPins,
  handleCh14Input,
  handleCh14Pick,
  renderCh14WorkbenchHtml,
  resetCh14History,
  runCh14Simulation,
  setCh14Role,
  setCh14Tab,
  syncCh14FromWorld,
  type Ch14Role,
} from "./ch14view";
import {
  allReviewCards,
  answerReviewCard,
  getActiveQuizCardId,
  getReviewHubTab,
  jumpToReviewCard,
  rebuildDeck,
  renderReviewHtml,
  renderReviewShellHtml,
  resetReviewState,
  setReviewChapter,
  setReviewDisplay,
  setReviewHubTab,
  setReviewMode,
  stepReviewCard,
  type ReviewDeckMode,
  type ReviewDisplay,
  type ReviewHubTab,
} from "./review";
import { buildMarkdownReport, renderDashboardHtml } from "./dashboard";
import {
  buildFullHandbookMarkdown,
  renderHandbookHtml,
  resetHandbookState,
  setHandbookChapter,
  setHandbookPart,
  setHandbookQuery,
  type HandbookPart,
} from "./handbook";
import {
  isAnimLab,
  renderAnimLabHtml,
  resetAllAnimLabs,
  resetAnimLab,
  setAnimLabMode,
  stepAnimLab,
} from "./animlabs";
import {
  clearLessonPointHint,
  highlightLessonPoint,
  markLessonRead,
  missionLessons,
  renderChapterPrimerHtml,
  renderMissionLessonHtml,
  resetReadLessons,
} from "./lessons";
import { diagramUi, pointIndexForCheckpoint } from "./diagrams";
import { renderDdiaRefsLinkHtml, renderTermReferenceLinkHtml } from "./references";
import {
  audioSceneFor,
  cycleBgmLevel,
  getAudioEngine,
  getAudioScene,
  getBgmLevel,
  initAudio,
  isSfxEnabled,
  playSfx,
  setAudioScene,
  toggleSfx,
} from "./audio";
import {
  answerExamQuestion,
  renderExamHtml,
  resetExamState,
  setExamScope,
  startMockExam,
  submitMockExam,
  syncExamMistakes,
  type ExamScope,
} from "./exam";
import ch1Data from "../../docs/ddia_game/ch1.json";
import ch2Data from "../../docs/ddia_game/ch2.json";
import ch3Data from "../../docs/ddia_game/ch3.json";
import ch4Data from "../../docs/ddia_game/ch4.json";
import ch5Data from "../../docs/ddia_game/ch5.json";
import ch6Data from "../../docs/ddia_game/ch6.json";
import ch7Data from "../../docs/ddia_game/ch7.json";
import ch8Data from "../../docs/ddia_game/ch8.json";
import ch9Data from "../../docs/ddia_game/ch9.json";
import ch10Data from "../../docs/ddia_game/ch10.json";
import ch11Data from "../../docs/ddia_game/ch11.json";
import ch12Data from "../../docs/ddia_game/ch12.json";
import ch13Data from "../../docs/ddia_game/ch13.json";
import ch14Data from "../../docs/ddia_game/ch14.json";
import decisions from "../../docs/ddia_game/decisions.json";
import { stops, canServe, explanations } from "./lesson";
import {
  advanceHarborStoryAction,
  advancePrefaceTourAction,
  answerHarborStoryChoice,
  answerPrefaceTourChoice,
  exitHarborStory,
  exitPrefaceTour,
  getActiveStoryChapter,
  harborStoryCtaLabel,
  harborStoryReplayLabel,
  isPrefaceTourActive,
  isStoryChapter,
  prefaceTourCtaLabel,
  prevHarborStoryStop,
  prevPrefaceTourStop,
  renderHarborStoryMarkersHtml,
  renderHarborStoryPanelHtml,
  renderPrefaceTourMarkersHtml,
  renderPrefaceTourPanelHtml,
  resetAllHarborStories,
  setHarborStoryRole,
  setPrefaceTourRole,
  startHarborStory,
  startPrefaceTour,
  type StoryChapter,
} from "./harbor_stories";
import { openBook, bookCache } from "./reader";
import notesData from "../../docs/ddia_game/notes.json";
import { createScene, islands, prefaceIsland } from "./scene";
import { load, save } from "./store";
import labels from "../../docs/ddia_game/labels.json";
import catalog from "../../docs/ddia_game/catalog.json";
import {
  analyticsDiagram,
  cloudDiagram,
  complianceDiagram,
  distributedDiagram,
  synthesisSummaryGrid,
} from "./workbench";

type View = "map" | "port" | "lab" | "book" | "review" | "expedition";
type GuideFilter = "all" | "playable" | "unmastered";
type Key = keyof typeof labels;
type Entry = [number, number, string, string, string];
type Ch1Role = keyof typeof ch1Data.harbor.roles;

const entries = catalog.entries as Entry[];
const chapters = entries.filter((row) => row[1] === 0);
const el = (id: string) => document.getElementById(id)!;
const html = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const main = el("main");
const canvas = el("chart") as HTMLCanvasElement;

let view: View = "map",
  guideFilter: GuideFilter = "all",
  selected = 1,
  labChapter: PlayableIsland = 1;
let world = freshWorld();
let expeditionTab: "museum" | "campaign" = "museum";
let expeditionRoute = 0;
let expeditionMode: ExpeditionMode = "charted";
let expeditionShown = 0;
let expeditionInspect: number | null = null;
let expeditionForecasts: Partial<Record<number,ExpeditionForecast>> = {};
function resetExpeditionProgress() { expeditionShown=0; expeditionInspect=null; expeditionForecasts={}; }
let config = { ...initial };
let scene: Awaited<ReturnType<typeof createScene>>;
let frames = trace(config).frames,
  cursor = -1,
  running = false,
  requestId = 0;
let playTimer = 0;
let report: Report | undefined;
let history: { config: typeof config; result: Report }[] = [];
let storageError = false;
let ch6StudyFirst = false;
let ch6TriedAlternative = false;
let ch6Scenario: ReplicationScenarioId = "small";
let ch6ScenarioTrials: ScenarioTrials = {};

// Chapter 1 workbench state
let ch1Tab: WorkbenchTab = "analytics";
let ch1Role: Ch1Role = "front";
let ch1Analytics: AnalyticsConfig = { ...initialAnalytics };
let ch1Cloud: CloudConfig = { ...initialCloud };
let ch1Distributed: DistributedConfig = { ...initialDistributed };
let ch1Compliance: ComplianceConfig = { ...initialCompliance };
let ch1AnalyticsRep: AnalyticsReport = simulateAnalytics(ch1Analytics);
let ch1CloudRep: CloudReport = simulateCloud(ch1Cloud);
let ch1DistributedRep: DistributedReport = simulateDistributed(ch1Distributed);
let ch1ComplianceRep: ComplianceReport = simulateCompliance(ch1Compliance, world.ch1Deployments);
let ch1TradeFairRep: TradeFairReport = runTradeFair(world.ch1Deployments);
let ch1History: Record<MissionId, { label: string; summary: string; pass: boolean }[]> = {
  analytics: [],
  cloud: [],
  distributed: [],
  compliance: [],
};
let cpFeedback: Record<string, { choice: number; ok: boolean }> = {};
let ch1ReqId = 0;

const isZh = () => world.language === "zh";
const pair = (p: readonly string[]) => p[isZh() ? 1 : 0];
const t = (key: Key) => labels[key][isZh() ? 1 : 0];
const nameOf = (row: Entry) => html(row[isZh() ? 4 : 3]);
const done = () => cursor === frames.length - 1;
const btn = (action: string, label: string, style = "", disabled = false) =>
  `<button data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;
const action = (key: Key, style = "", disabled = false) => btn(key, t(key), style, disabled);
const persist = () =>
  save(world, () => {
    storageError = true;
    el("storage").textContent = t("unsaved");
  });

function activePlayableIsland(): PlayableIsland {
  return selected >= 1 && selected <= 14 ? (selected as PlayableIsland) : world.location;
}

function stats(island: PlayableIsland) {
  const s = chapterLearningStats(world, island);
  const statusText = s.finished ? t("statusCleared") : s.pillarsDone > 0 ? t("statusLearning") : t("statusReady");
  const primer = view === "map" ? renderChapterPrimerHtml(island, isZh()) : "";
  return `<div class="stats"><span>${t("mastered")}<b>${s.mastered}/${s.totalTopics}</b></span>
    <span>${t("pillars")}<b>${s.pillarsDone}/${s.pillarsTotal}</b></span>
    <span>${t("chapterStatus")}<b>${statusText}</b></span></div>${primer}`;
}

function renderQuickJump() {
  const host = document.getElementById("quickjump");
  if (!host) return;
  if (view === "book" || view === "review" || view === "expedition") {
    host.innerHTML = "";
    host.hidden = true;
    return;
  }
  host.hidden = false;
  const activeCh = view === "lab" ? labChapter : view === "port" ? activePlayableIsland() : selected;
  const prefDone = prefaceCheckpoints.every((id) => world.ch1Checkpoints.includes(id));
  const prefPill = `<button data-action="qjump-0" class="qj-btn qj-playable${activeCh === 0 ? " active" : ""}${
    prefDone ? " finished" : ""
  }" title="${html(pair(ch1Data.preface.guideTitle)).replace(/"/g, "&quot;")}">${prefDone ? "★" : ""}00</button>`;
  const pills =
    prefPill +
    chapters
      .map((ch) => {
        const n = ch[0];
        const finished = isChapterFinished(world, n);
        const scouted = isIslandScouted(world, n);
        const isPlayable = n <= 14;
        const prefix = finished ? "★" : scouted ? "✓" : "";
        const cls =
          "qj-btn" +
          (isPlayable ? " qj-playable" : "") +
          (activeCh === n ? " active" : "") +
          (finished ? " finished" : scouted ? " scouted" : "");
        return `<button data-action="qjump-${n}" class="${cls}" title="${n}. ${nameOf(ch).replace(/"/g, "&quot;")}">${prefix}${String(
          n,
        ).padStart(2, "0")}</button>`;
      })
      .join("");
  host.innerHTML = `<span class="qj-label">${html(pair(ch7Data.common.quickJump))}</span><div class="qj-strip">${pills}</div>`;
}

function navigation() {
  el("brand").innerHTML = `<strong>${t("title")}</strong><small>${t("edition")}</small>`;
  const canHarbor =
    isDockedAt(world, 1) ||
    isDockedAt(world, 2) ||
    isDockedAt(world, 3) ||
    isDockedAt(world, 4) ||
    isDockedAt(world, 5) ||
    isDockedAt(world, 6) ||
    isDockedAt(world, 7) ||
    isDockedAt(world, 8) ||
    isDockedAt(world, 9) ||
    isDockedAt(world, 10) ||
    isDockedAt(world, 11) ||
    isDockedAt(world, 12) ||
    isDockedAt(world, 13) ||
    isDockedAt(world, 14);
  el("tabs").innerHTML = (["map", "port", "lab", "book", "review", "expedition"] as const)
    .map((v) => {
      const label = v === "expedition" ? (isZh() ? "探险" : "Expeditions") :
        v === "review" && world.missedCheckpoints.length
          ? `${t(v)} (${world.missedCheckpoints.length})`
          : t(v);
      return btn(v, label, view === v ? "active" : "", v === "port" && !canHarbor);
    })
    .join("");
  const activeCh = view === "lab" ? labChapter : view === "port" ? activePlayableIsland() : selected;
  setAudioScene(audioSceneFor(view, activeCh));
  const bgmLevel = getBgmLevel();
  const sfxOn = isSfxEnabled();
  const sceneNow = getAudioScene();
  const bgmTitleKey: Key =
    sceneNow === "storm"
      ? "bgmStormTitle"
      : sceneNow === "isles"
        ? "bgmIslesTitle"
        : sceneNow === "endless"
          ? "bgmEndlessTitle"
          : sceneNow === "orient"
            ? "bgmOrientTitle"
            : sceneNow === "sea"
              ? "bgmSeaTitle"
              : "bgmHarborTitle";
  const bgmShortKey: Key =
    sceneNow === "storm"
      ? "bgmStormShort"
      : sceneNow === "isles"
        ? "bgmIslesShort"
        : sceneNow === "endless"
          ? "bgmEndlessShort"
          : sceneNow === "orient"
            ? "bgmOrientShort"
            : sceneNow === "sea"
              ? "bgmSeaShort"
              : "bgmHarborShort";
  const bgmTitle = t(bgmTitleKey);
  const bgmLabel =
    bgmLevel === "mute"
      ? t("bgmOff")
      : `♪ ${t(bgmShortKey)}${bgmLevel === "low" ? t("bgmSoftSuffix") : ""}`;
  const bgmCls =
    "audio-btn" +
    (bgmLevel === "normal" ? " audio-on" : bgmLevel === "low" ? " audio-soft" : "") +
    (bgmLevel !== "mute" && sceneNow === "storm"
      ? " audio-storm"
      : bgmLevel !== "mute" && sceneNow === "isles"
        ? " audio-isles"
        : bgmLevel !== "mute" && sceneNow === "endless"
          ? " audio-endless"
          : bgmLevel !== "mute" && sceneNow === "orient"
            ? " audio-orient"
            : "");
  const bgmBtn = `<button data-action="toggleBgm" class="${bgmCls}" data-bgm-level="${bgmLevel}" data-audio-scene="${sceneNow}" data-audio-engine="${getAudioEngine()}" title="${html(bgmTitle)}" aria-pressed="${bgmLevel !== "mute"}">${bgmLabel}</button>`;
  const sfxBtn = `<button data-action="toggleSfx" class="audio-btn ${sfxOn ? "audio-on" : ""}" title="${html(t("sfxTitle"))}" aria-pressed="${sfxOn}">${t(sfxOn ? "sfxOn" : "sfxOff")}</button>`;
  mountMarkup(el("tools"), bgmBtn + sfxBtn + action("language") + action("save") + action("newVoyage"));
  mountMarkup(el("clock"), `<span>${t("turn")} <b id="time"></b></span>`);
  const clearedCount = finishedChapters(world).length;
  mountMarkup(
    el("progress"),
    `<button data-action="openDashboard" class="badge-count ${clearedCount ? "done" : ""}">★ ${html(pair(ch1Data.common.islandsCleared))} ${clearedCount} / 14</button>` +
      `   ·   ${t("explored")} ${world.exploredTopics.length} / 325` +
      `   ·   ${t("mastered")} ${world.masteredTopics.length} / 325` +
      `   ·   <button data-action="openMuseum" class="badge-count relic-count">✦ ${isZh()?"宝物":"Relics"} ${relicCount(world.treasureLog)}/14</button>`,
  );
  el("storage").textContent = t(storageError ? "unsaved" : "local");
  el("storage").classList.toggle("warn", storageError);
  el("manage").innerHTML = action("export", "primary") + action("import") + action("close");
  renderQuickJump();
}

function harborTourChapter(): PlayableIsland | null {
  if (view !== "lab") return null;
  if (labChapter === 6 && ch6Tab === "ryw" && guided) return 6;
  const activeStory = getActiveStoryChapter();
  if (activeStory && activeStory === labChapter) return activeStory;
  return null;
}

function refreshWorld() {
  const tourCh = harborTourChapter();
  if (view === "map" && isPrefaceTourActive()) {
    scene(world, "map", world.location);
    el("time").textContent = String(world.seconds);
    return;
  }
  const harborIsland: PlayableIsland = tourCh ?? (view === "port" ? activePlayableIsland() : world.location);
  scene(world, tourCh ? "port" : view, harborIsland);
  el("time").textContent = String(world.seconds);
}

type Role = "C" | "L" | "A" | "B";
const roles: Role[] = ["C", "L", "A", "B"];
let role: Role = "C";
let guided = true;
let stage = 0;
let decision: number | undefined;
let feedback: Key | undefined;
let feedbackKind: "ok" | "wrong" = "ok";
let lessonWrongPicks: string[] = [];
let reader: ReturnType<typeof openBook> | undefined;
let releaseImages: (() => void) | undefined;
const notes: Record<string, string[]> = notesData;
const note = (row: Entry) => notes[row[2]]?.[isZh() ? 1 : 0] ?? "";
const bookInfo = () => `<div class="primer"><b>${t("bookTitle")}</b><p>${t("intro")}</p></div>`;
const chapterInfo = () => `<div class="primer"><b>${t("chapter")}</b><p>${t("replication")}</p></div>`;

function prefacePanelHtml() {
  const p = ch1Data.preface;
  const prefDone = prefaceCheckpoints.every((id) => world.ch1Checkpoints.includes(id));
  const doneBadge = prefDone
    ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
    : "";
  const blocks = p.blocks
    .map(
      (b) =>
        `<div class="block-pill"><strong>${html(b[isZh() ? 1 : 0])}</strong>${html(b[isZh() ? 3 : 2])}</div>`,
    )
    .join("");
  return `${bookInfo()}<aside class="mission preface-mission">
    <small class="tag">${html(pair(p.tag))}${doneBadge}</small>
    <h1>${html(pair(p.title))}</h1>
    <p>${html(pair(p.thesis))}</p>
    <p class="fine">${html(pair(p.newIn2e))}</p>
    <div class="block-strip preface-blocks">${blocks}</div>
    ${renderCheckpointGroup(prefaceCheckpoints, pair(p.warmupTitle), pair(ch1Data.common.ch6QuizHint))}
    <div class="preface-actions">
      ${btn("startPrefaceTour", html(prefaceTourCtaLabel(isZh())), "primary")}
      ${btn("isle-1", html(pair(p.startCh1)), "")}
      ${readButton(0, "preface")}
      ${renderDdiaRefsLinkHtml(isZh())}
    </div>
  </aside>`;
}

function harborPins(lesson: boolean) {
  const frame = stops[stage].frame;
  const sent = stage > 0;
  const lanes = (["A", "B"] as const)
    .map((n, i) => {
      const arrived = frame.lsn[n] === 41;
      const y = 29;
      const x = i ? 71 : 22;
      return `<path d="M49 15 L${x} ${y}" stroke="${arrived ? "#006553" : "#b63713"}" stroke-width="1.1" stroke-dasharray="1.5 1" />
      <g transform="translate(${(x + 49) / 2},22)">
        <circle r="3.15" fill="${arrived ? "#006553" : "#b63713"}" stroke="#fff9d9" stroke-width=".3"/>
        <path fill="#fff5d2" d="M-.2 -2.3V.5H-2Z M.2 -1.6V.5H2Z M-2.1 .9H2.1L1.4 1.7H-1.4Z"/>
      </g>`;
    })
    .join("");
  return (
    (lesson && sent ? `<svg class="routes" viewBox="0 0 100 64">${lanes}</svg>` : "") +
    roles
      .map((n) => {
        const detail =
          n === "C"
            ? t("shipCopy")
            : n === "L"
              ? t("mainLedger")
              : t(!sent ? "notSent" : frame.lsn[n] === 41 ? "synced" : "inTransit");
        return btn(
          "role-" + n,
          `<b>${t(`role${n}`)} · ${t(n)}</b>` +
            (lesson ? `<span>${detail} · ${n === "C" && frame.lsn.C < 41 ? "—" : frame.lsn[n]}</span>` : ""),
          "pin role role" + n + (role === n ? " selected" : ""),
        );
      })
      .join("")
  );
}

function ledgerHarborPins() {
  const list: Ch1Role[] = ["front", "oltp", "olap", "cloud", "audit"];
  const statusOf = (r: Ch1Role) => {
    const dep = world.ch1Deployments;
    if (r === "front") return "HTTP / UI";
    if (r === "oltp") return dep.analytics ? `SoR${dep.analytics.cache ? " + Cache" : ""}` : "OLTP";
    if (r === "olap") return dep.analytics ? dep.analytics.mode : "—";
    if (r === "cloud") return dep.cloud ? dep.cloud.hosting : "local";
    return dep.compliance ? "GDPR OK" : dep.distributed ? dep.distributed.topology : "—";
  };
  return list
    .map((r) => {
      const info = ch1Data.harbor.roles[r];
      return btn(
        "ch1role-" + r,
        `<b>${html(info[isZh() ? 1 : 0])}</b><span>${html(statusOf(r))}</span>`,
        `pin role ch1role-${r}` + (ch1Role === r ? " selected" : ""),
      );
    })
    .join("");
}

function ch1RoleInfo() {
  const info = ch1Data.harbor.roles[ch1Role];
  return `<div class="primer" id="ch1role"><b>${html(info[isZh() ? 1 : 0])}</b><p>${html(info[isZh() ? 3 : 2])}</p></div>`;
}

function roleInfo() {
  return `<div class="primer" id="role"><b>${t(`role${role}`)} · ${t(role)}</b><p>${t(`about${role}`)}</p></div>`;
}

function lessonActions() {
  const { next } = stops[stage];
  const cls = (act: Key) => (lessonWrongPicks.includes(act) ? "choice-wrong" : "");
  const mark = (act: Key) => (lessonWrongPicks.includes(act) ? "✗ " : "") + t(act);
  if (next === "predict") return btn("canSee", mark("canSee"), cls("canSee")) + btn("cannotSee", mark("cannotSee"), cls("cannotSee"));
  if (next === "choose")
    return btn("pickA", mark("pickA"), cls("pickA")) + btn("pickL", mark("pickL"), cls("pickL")) + btn("pickB", mark("pickB"), cls("pickB"));
  if (next === "transfer") return btn("myself", mark("myself"), cls("myself")) + btn("everyone", mark("everyone"), cls("everyone"));
  if (next === "trial")
    return (
      `<p>${t("chooseRoute")}</p>` +
      (["primary", "wait", "position"] as const).map((p) => btn("trial-" + p, t(p))).join("")
    );
  return action(next, "primary");
}

function lesson() {
  const { frame, text, next } = stops[stage];
  const c = ch1Data.common;
  el("markers").innerHTML = harborPins(true);
  main.innerHTML = `<aside class="mission teaching">
    <small class="tag">${t("chapter")} · ${stage + 1}/${stops.length}</small>
    <h1>${t(next === "trial" || next === "transfer" ? "transfer" : "lessonTitle")}</h1>
    <div class="lessonText" aria-live="polite">
    <b>${frame.time} ms · ${t(`role${stops[stage].role}`)}</b>
    <p>${t(text)}</p>
    ${
      feedback
        ? `<p class="callout ${feedbackKind === "ok" ? "is-ok" : "is-wrong"}"><strong>${
            feedbackKind === "ok" ? "✓ " + html(pair(c.correctBadge)) : "✗ " + html(pair(c.wrongBadge))
          }</strong> · ${t(feedback)}</p>`
        : ""
    }</div>
    ${lessonActions()}
    <div class="lessonLinks">${stage ? action("previous", "reference") : ""}${action("sandbox", "reference")}${btn("openCh6", html(pair(ch6Data.common.openFullCh6)), "reference")}${readButton(6, topic)}</div>
    </aside>
    <section class="legend">${roleInfo()}${stage === 0 ? chapterInfo() : `<div class="primer"><b>${t("displayLog")}</b><p>${t("progressNote")}</p></div>`}</section>`;
}

function currentMissionTab(): string {
  return [ "", ch1Tab, ch2Tab, ch3Tab, ch4Tab, ch5Tab, ch6Tab, ch7Tab, ch8Tab, ch9Tab, ch10Tab, ch11Tab, ch12Tab, ch13Tab, ch14Tab ][labChapter] ?? "";
}

const discoveryExplored = new Set<string>();
let chapterScenarioIds: Record<number, string> = {};
let chapterTrials: ChapterTrials = {};
const studiedChoices = new Set<string>();
const testedChoices = new Set<string>();
let activeRelic: number | null = null;
let relicCase = 0;
let relicSelection: number | null = null;
let relicTrial: TreasureTrial | null = null;
function resetRelicView() {
  activeRelic = null;
  relicCase = 0;
  relicSelection = null;
  relicTrial = null;
}
function insertRelicLink() {
  if (view !== "lab" || main.querySelector("[data-action^='relicMap-']")) return;
  const h = main.querySelector("section.instrument > h1, aside.mission > h1");
  h?.insertAdjacentHTML("afterend", `<div class="expedition-lab-links">${btn(`relicMap-${labChapter}`, isZh() ? "探索本岛隐藏宝物" : "Explore hidden relic", "reference")}${btn(`expLab-${labChapter}`,isZh()?"本章的海域挑战":"Regional challenge","reference")}${foundRelic(world.treasureLog,labChapter)?`<details><summary>${isZh()?"使用已解锁宝物诊断":"Use unlocked relic diagnostic"}</summary>${renderRelicDiagnostic(world,labChapter,isZh())}</details>`:""}</div>`);
}
function renderRelicMap() {
  if (view !== "map" || !relics[selected]) return;
  const ch = selected;
  const progress = treasureProgress(world.treasureLog, ch);
  if (progress.clues===3) {
    const [x,y] = islands[ch-1];
    // Reveal a nearby waypoint only for the selected island, so labels never crowd the chart.
    const offsetX = x > 800 ? -77 : 77;
    el("markers").insertAdjacentHTML("beforeend", `<button class="treasure-pin" style="left:${(x+offsetX)/10}%;top:${(y-45)/6.4}%" data-action="relicOpen-${ch}" title="${html(pair(relics[ch].site))}" aria-label="${html(pair(relics[ch].site))}">${foundRelic(world.treasureLog,ch)?"✓":"✦"}</button>`);
  }
  if (activeRelic===ch && progress.clues===3) {
    main.innerHTML=renderTreasureHunt(world.treasureLog,ch,relicCase,relicSelection,relicTrial,isZh());
  } else {
    main.insertAdjacentHTML("beforeend",renderTreasureRumor(world.treasureLog,ch,isZh()));
    main.querySelector("aside.mission h1")?.insertAdjacentHTML("afterend",btn("relicRumor",isZh()?"调查隐藏遗迹":"Investigate hidden ruins","reference"));
  }
}

function currentDiscoveryIds(): string[] {
  if (view !== "lab") return [];
  return allReviewCards.filter(c => c.labAction === `ch${labChapter}go-${currentMissionTab()}`).map(c => c.id);
}
function lessonNeedsDiscovery(ids = currentDiscoveryIds()): boolean {
  return !shouldRevealLesson(ids, world.ch1Checkpoints, discoveryExplored);
}
function markCurrentExperiment() {
  const ids = currentDiscoveryIds();
  if (ids.length) discoveryExplored.add(ids[0]);
}

function mountMarkup(target: Element, markup: string) {
  const doc = new DOMParser().parseFromString(markup, "text/html");
  target.replaceChildren(...Array.from(doc.body.childNodes));
  if (target !== main || view !== "lab" || getActiveStoryChapter()) return;
  const instrument = target.querySelector("section.instrument");
  const challenge = chapterChallenges[labChapter];
  // Put the measured results before explanations, even after the lesson unlocks.
  const learning = instrument?.querySelector("#mission-learning");
  if (challenge?.tab === currentMissionTab()) {
    instrument?.insertAdjacentHTML("beforeend",
      renderChapterChallenges(labChapter, chapterScenarioIds[labChapter], chapterTrials, isZh()));
    const prompt = instrument?.querySelector("#discovery-prompt");
    prompt?.insertAdjacentHTML("beforeend", btn("discoveryChallenge", isZh() ? "前往场景挑战" : "Go to scenario challenge", "reference"));
  }
  if (learning) instrument?.appendChild(learning);
  insertRelicLink();
}

function renderHarborStoryView(ch: StoryChapter) {
  mountMarkup(el("markers"), renderHarborStoryMarkersHtml(ch, isZh()));
  mountMarkup(main, renderHarborStoryPanelHtml(ch, isZh(), readButton));
  insertRelicLink();
}

function renderPrefaceTourView() {
  mountMarkup(el("markers"), renderPrefaceTourMarkersHtml(isZh()));
  mountMarkup(main, renderPrefaceTourPanelHtml(isZh(), readButton));
}

function insertStoryReplayDom(ch: StoryChapter) {
  const heading = main.querySelector("section.instrument > h1");
  if (!heading) return;
  const replayBtn = document.createElement("button");
  replayBtn.dataset.action = `startStory-${ch}`;
  replayBtn.className = "reference";
  replayBtn.textContent = harborStoryReplayLabel(isZh());
  heading.insertAdjacentElement("afterend", replayBtn);
}

function openChapterTab(ch: StoryChapter, tab?: string) {
  exitHarborStory();
  if (ch === 1) return openCh1Tab((tab as WorkbenchTab) ?? ch1Tab);
  if (ch === 2) return openCh2Tab((tab as Ch2Tab) ?? ch2Tab);
  if (ch === 3) return openCh3Tab((tab as Ch3Tab) ?? ch3Tab);
  if (ch === 4) return openCh4Tab((tab as Ch4Tab) ?? ch4Tab);
  if (ch === 5) return openCh5Tab((tab as Ch5Tab) ?? ch5Tab);
  if (ch === 7) return openCh7Tab((tab as Ch7Tab) ?? ch7Tab);
  if (ch === 8) return openCh8Tab((tab as Ch8Tab) ?? ch8Tab);
  if (ch === 9) return openCh9Tab((tab as Ch9Tab) ?? ch9Tab);
  if (ch === 10) return openCh10Tab((tab as Ch10Tab) ?? ch10Tab);
  if (ch === 11) return openCh11Tab((tab as Ch11Tab) ?? ch11Tab);
  if (ch === 12) return openCh12Tab((tab as Ch12Tab) ?? ch12Tab);
  if (ch === 13) return openCh13Tab((tab as Ch13Tab) ?? ch13Tab);
  return openCh14Tab((tab as Ch14Tab) ?? ch14Tab);
}

function progressLesson(next: number, message?: Key, kind: "ok" | "wrong" = "ok", wrongPick?: string) {
  if (next !== stage) lessonWrongPicks = [];
  else if (wrongPick && !lessonWrongPicks.includes(wrongPick)) lessonWrongPicks.push(wrongPick);
  stage = next;
  feedback = message;
  feedbackKind = kind;
  role = stops[stage].role;
  if (stops[stage].frame.event === "stale" && !world.witnessed) {
    world.witnessed = true;
    markExplored(world, [topic]);
    persist();
  }
  lesson();
  if (matchMedia("(max-width:950px)").matches) el("panel").scrollIntoView({ block: "start" });
}

function islandDecision() {
  const cards: Record<string, string[][]> = decisions;
  const card = cards[selected];
  const text = (i: number) => card[i][isZh() ? 1 : 0];
  const rightIdx = decisionAnswers[selected];
  const pickedOk = decision !== undefined && decision === rightIdx;
  const scouted = isIslandScouted(world, selected);
  const c = ch1Data.common;
  return (
    `<b>${t("decision")}</b>${
      scouted ? ` <span class="chapter-badge scouted">${html(pair(ch3Data.common.scoutBadge))}</span>` : ""
    }<p>${text(0)}</p>` +
    [1, 2]
      .map((i) => {
        const isPicked = decision === i;
        const style = isPicked ? (i === rightIdx ? "choice-right" : "choice-wrong") : "";
        const prefix = isPicked ? (i === rightIdx ? "✓ " : "✗ ") : "";
        return btn("decision-" + i, prefix + text(i), style);
      })
      .join("") +
    (decision
      ? `<p class="callout ${pickedOk ? "is-ok" : "is-wrong"}" aria-live="polite"><strong>${
          pickedOk ? "✓ " + html(pair(c.decisionRight)) : "✗ " + html(pair(c.decisionWrong))
        }</strong> · ${text(decision + 2)}</p>`
      : `<p class="fine" aria-live="polite">${html(pair(scouted ? ch3Data.common.scoutHint : c.ch6QuizHint))}</p>`) +
    btn("chapter-" + selected, t("readMore"), "primary") +
    btn("isle-1", html(pair(ch1Data.harbor.title)), "reference") +
    btn("isle-5", html(pair(ch5Data.harbor.name)), "reference") +
    btn("isle-6", t("mission"), "reference")
  );
}

function readerTools() {
  return `<div id="library">
    ${reader ? t("bookLoaded") + action("removeBook", "reference") : action("bookAccess") + `<p class="fine">${t("bookHint")}</p>`}
    <span id="bookStatus" role="status"></span></div>`;
}
function readButton(n: number, key: string) {
  return reader ? btn("read-" + n + "/" + key, t("textLink"), "reference") : "";
}
const picker = el("epub") as HTMLInputElement;
picker.onchange = async () => {
  const file = picker.files?.[0];
  picker.value = "";
  if (!file) return;
  el("bookStatus").textContent = t("loadingBook");
  try {
    if (file.size > 24000000) throw new Error("Unexpected file size");
    const bytes = await file.arrayBuffer();
    reader = openBook(bytes);
    if (view === "book" || view === "map" || view === "lab") render();
    await bookCache(bytes).catch(() => {
      if (el("bookStatus")) el("bookStatus").textContent = t("storeError");
    });
  } catch {
    if (el("bookStatus")) el("bookStatus").textContent = t("noMatch");
  }
};
const reading = el("reading") as HTMLDialogElement;
reading.onclose = () => {
  releaseImages?.();
  el("excerpt").replaceChildren();
};

function voyage() {
  const harbor = view === "port";
  const harborIsland = activePlayableIsland();
  const showPreface = !harbor && selected === 0;
  const showCh1 = harbor ? harborIsland === 1 : selected === 1;
  const showCh2 = harbor ? harborIsland === 2 : selected === 2;
  const showCh3 = harbor ? harborIsland === 3 : selected === 3;
  const showCh4 = harbor ? harborIsland === 4 : selected === 4;
  const showCh5 = harbor ? harborIsland === 5 : selected === 5;
  const showCh6 = harbor ? harborIsland === 6 : selected === 6;
  const showCh7 = harbor ? harborIsland === 7 : selected === 7;
  const showCh8 = harbor ? harborIsland === 8 : selected === 8;
  const showCh9 = harbor ? harborIsland === 9 : selected === 9;
  const showCh10 = harbor ? harborIsland === 10 : selected === 10;
  const showCh11 = harbor ? harborIsland === 11 : selected === 11;
  const showCh12 = harbor ? harborIsland === 12 : selected === 12;
  const showCh13 = harbor ? harborIsland === 13 : selected === 13;
  const showCh14 = harbor ? harborIsland === 14 : selected === 14;
  const bookOnly =
    !harbor &&
    !showPreface &&
    !showCh1 &&
    !showCh2 &&
    !showCh3 &&
    !showCh4 &&
    !showCh5 &&
    !showCh6 &&
    !showCh7 &&
    !showCh8 &&
    !showCh9 &&
    !showCh10 &&
    !showCh11 &&
    !showCh12 &&
    !showCh13 &&
    !showCh14;

  if (showPreface) {
    main.innerHTML = prefacePanelHtml();
  } else if (showCh1) {
    const h = ch1Data.harbor;
    const count = ch1DeployedCount(world);
    const docked1 = isDockedAt(world, 1);
    const primaryBtn = harbor
      ? btn("startStory-1", html(harborStoryCtaLabel(1, isZh())), "primary")
      : docked1
        ? btn("arrive-1", html(pair(h.enterHarbor)), "primary")
        : btn("sail-1", html(pair(h.sailTo1)), "primary");
    const secondaryBtn = harbor
      ? btn("openCh1", html(pair(h.openWorkbench)), "") +
        btn("isle-2", html(pair(ch2Data.harbor.sailTo2)), "reference")
      : btn("openCh1", html(pair(h.openWorkbench)), docked1 ? "" : "reference");
    const doneBadge = world.ch1SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/4${doneBadge}</small>
      <h1>${html(pair(world.ch1SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch1SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch1RoleInfo() : ""}
      ${primaryBtn}
      ${secondaryBtn}
      ${stats(1)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh2) {
    const h = ch2Data.harbor;
    const count = ch2DeployedCount(world);
    const docked2 = isDockedAt(world, 2);
    const primaryBtn = harbor
      ? btn("startStory-2", html(harborStoryCtaLabel(2, isZh())), "primary")
      : docked2
        ? btn("arrive-2", html(pair(h.enterHarbor)), "primary")
        : btn("sail-2", html(pair(h.sailTo2)), "primary");
    const doneBadge = world.ch2SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch2SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch2SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch2RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh2", html(pair(h.openWorkbench)), "") +
            btn("isle-3", html(pair(ch3Data.harbor.sailTo3)), "reference")
          : btn("openCh2", html(pair(h.openWorkbench)), docked2 ? "" : "reference")
      }
      ${stats(2)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh3) {
    const h = ch3Data.harbor;
    const count = ch3DeployedCount(world);
    const docked3 = isDockedAt(world, 3);
    const primaryBtn = harbor
      ? btn("startStory-3", html(harborStoryCtaLabel(3, isZh())), "primary")
      : docked3
        ? btn("arrive-3", html(pair(h.enterHarbor)), "primary")
        : btn("sail-3", html(pair(h.sailTo3)), "primary");
    const doneBadge = world.ch3SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch3SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch3SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch3RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh3", html(pair(h.openWorkbench)), "") +
            btn("isle-4", html(pair(ch4Data.harbor.sailTo4)), "reference")
          : btn("openCh3", html(pair(h.openWorkbench)), docked3 ? "" : "reference")
      }
      ${stats(3)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh4) {
    const h = ch4Data.harbor;
    const count = ch4DeployedCount(world);
    const docked4 = isDockedAt(world, 4);
    const primaryBtn = harbor
      ? btn("startStory-4", html(harborStoryCtaLabel(4, isZh())), "primary")
      : docked4
        ? btn("arrive-4", html(pair(h.enterHarbor)), "primary")
        : btn("sail-4", html(pair(h.sailTo4)), "primary");
    const doneBadge = world.ch4SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch4SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch4SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch4RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh4", html(pair(h.openWorkbench)), "") +
            btn("isle-5", html(pair(ch5Data.harbor.sailTo5)), "reference")
          : btn("openCh4", html(pair(h.openWorkbench)), docked4 ? "" : "reference")
      }
      ${stats(4)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh5) {
    const h = ch5Data.harbor;
    const count = ch5DeployedCount(world);
    const docked5 = isDockedAt(world, 5);
    const primaryBtn = harbor
      ? btn("startStory-5", html(harborStoryCtaLabel(5, isZh())), "primary")
      : docked5
        ? btn("arrive-5", html(pair(h.enterHarbor)), "primary")
        : btn("sail-5", html(pair(h.sailTo5)), "primary");
    const doneBadge = world.ch5SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch5SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch5SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch5RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh5", html(pair(h.openWorkbench)), "") +
            btn("isle-6", html(pair(ch1Data.harbor.sailTo6)), "reference")
          : btn("openCh5", html(pair(h.openWorkbench)), docked5 ? "" : "reference")
      }
      ${stats(5)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh6) {
    const live = world.deployment;
    const count = ch6DeployedCount(world);
    const docked6 = isDockedAt(world, 6);
    const next = harbor
      ? action("enter", "primary")
      : docked6
        ? action("arrive", "primary")
        : action("sail", "primary");
    const doneBadge = world.ch6SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${t("chapter")} · ${count}/5${doneBadge}</small>
      <h1>${t(live ? "success" : "mission")}</h1>
      <p>${t(live ? "fixed" : harbor ? "clue" : "brief")}</p>
      ${live ? `<p>${t("policy")} · ${t(live.policy)} · ${live.lag} ms</p>` : ""}
      ${harbor ? roleInfo() : chapterInfo()}
      ${next}${btn("openCh6", html(pair(ch6Data.common.openFullCh6)), harbor ? "" : "reference")}${
        harbor ? btn("isle-7", html(pair(ch7Data.harbor.sailTo7)), "reference") : ""
      }${stats(6)}<p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh7) {
    const h = ch7Data.harbor;
    const count = ch7DeployedCount(world);
    const docked7 = isDockedAt(world, 7);
    const primaryBtn = harbor
      ? btn("startStory-7", html(harborStoryCtaLabel(7, isZh())), "primary")
      : docked7
        ? btn("arrive-7", html(pair(h.enterHarbor)), "primary")
        : btn("sail-7", html(pair(h.sailTo7)), "primary");
    const doneBadge = world.ch7SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/4${doneBadge}</small>
      <h1>${html(pair(world.ch7SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch7SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch7RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh7", html(pair(h.openWorkbench)), "") +
            btn("isle-8", html(pair(ch8Data.harbor.sailTo8)), "reference")
          : btn("openCh7", html(pair(h.openWorkbench)), docked7 ? "" : "reference")
      }
      ${stats(7)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh8) {
    const h = ch8Data.harbor;
    const count = ch8DeployedCount(world);
    const docked8 = isDockedAt(world, 8);
    const primaryBtn = harbor
      ? btn("startStory-8", html(harborStoryCtaLabel(8, isZh())), "primary")
      : docked8
        ? btn("arrive-8", html(pair(h.enterHarbor)), "primary")
        : btn("sail-8", html(pair(h.sailTo8)), "primary");
    const doneBadge = world.ch8SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch8SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch8SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch8RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh8", html(pair(h.openWorkbench)), "") +
            btn("isle-9", html(pair(ch9Data.harbor.sailTo9)), "reference")
          : btn("openCh8", html(pair(h.openWorkbench)), docked8 ? "" : "reference")
      }
      ${stats(8)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh9) {
    const h = ch9Data.harbor;
    const count = ch9DeployedCount(world);
    const docked9 = isDockedAt(world, 9);
    const primaryBtn = harbor
      ? btn("startStory-9", html(harborStoryCtaLabel(9, isZh())), "primary")
      : docked9
        ? btn("arrive-9", html(pair(h.enterHarbor)), "primary")
        : btn("sail-9", html(pair(h.sailTo9)), "primary");
    const doneBadge = world.ch9SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch9SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch9SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch9RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh9", html(pair(h.openWorkbench)), "") +
            btn("isle-10", html(pair(ch10Data.harbor.sailTo10)), "reference")
          : btn("openCh9", html(pair(h.openWorkbench)), docked9 ? "" : "reference")
      }
      ${stats(9)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh10) {
    const h = ch10Data.harbor;
    const count = ch10DeployedCount(world);
    const docked10 = isDockedAt(world, 10);
    const primaryBtn = harbor
      ? btn("startStory-10", html(harborStoryCtaLabel(10, isZh())), "primary")
      : docked10
        ? btn("arrive-10", html(pair(h.enterHarbor)), "primary")
        : btn("sail-10", html(pair(h.sailTo10)), "primary");
    const doneBadge = world.ch10SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch10SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch10SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch10RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh10", html(pair(h.openWorkbench)), "") +
            btn("isle-11", html(pair(ch11Data.harbor.sailTo11)), "reference")
          : btn("openCh10", html(pair(h.openWorkbench)), docked10 ? "" : "reference")
      }
      ${stats(10)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh11) {
    const h = ch11Data.harbor;
    const count = ch11DeployedCount(world);
    const docked11 = isDockedAt(world, 11);
    const primaryBtn = harbor
      ? btn("startStory-11", html(harborStoryCtaLabel(11, isZh())), "primary")
      : docked11
        ? btn("arrive-11", html(pair(h.enterHarbor)), "primary")
        : btn("sail-11", html(pair(h.sailTo11)), "primary");
    const doneBadge = world.ch11SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/4${doneBadge}</small>
      <h1>${html(pair(world.ch11SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch11SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch11RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh11", html(pair(h.openWorkbench)), "") +
            btn("isle-12", html(pair(ch12Data.harbor.sailTo12)), "reference")
          : btn("openCh11", html(pair(h.openWorkbench)), docked11 ? "" : "reference")
      }
      ${stats(11)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh12) {
    const h = ch12Data.harbor;
    const count = ch12DeployedCount(world);
    const docked12 = isDockedAt(world, 12);
    const primaryBtn = harbor
      ? btn("startStory-12", html(harborStoryCtaLabel(12, isZh())), "primary")
      : docked12
        ? btn("arrive-12", html(pair(h.enterHarbor)), "primary")
        : btn("sail-12", html(pair(h.sailTo12)), "primary");
    const doneBadge = world.ch12SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch12SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch12SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch12RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh12", html(pair(h.openWorkbench)), "") +
            btn("isle-13", html(pair(ch13Data.harbor.sailTo13)), "reference")
          : btn("openCh12", html(pair(h.openWorkbench)), docked12 ? "" : "reference")
      }
      ${stats(12)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh13) {
    const h = ch13Data.harbor;
    const count = ch13DeployedCount(world);
    const docked13 = isDockedAt(world, 13);
    const primaryBtn = harbor
      ? btn("startStory-13", html(harborStoryCtaLabel(13, isZh())), "primary")
      : docked13
        ? btn("arrive-13", html(pair(h.enterHarbor)), "primary")
        : btn("sail-13", html(pair(h.sailTo13)), "primary");
    const doneBadge = world.ch13SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/5${doneBadge}</small>
      <h1>${html(pair(world.ch13SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch13SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch13RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh13", html(pair(h.openWorkbench)), "") +
            btn("isle-14", html(pair(ch14Data.harbor.sailTo14)), "reference")
          : btn("openCh13", html(pair(h.openWorkbench)), docked13 ? "" : "reference")
      }
      ${stats(13)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else if (showCh14) {
    const h = ch14Data.harbor;
    const count = ch14DeployedCount(world);
    const docked14 = isDockedAt(world, 14);
    const primaryBtn = harbor
      ? btn("startStory-14", html(harborStoryCtaLabel(14, isZh())), "primary")
      : docked14
        ? btn("arrive-14", html(pair(h.enterHarbor)), "primary")
        : btn("sail-14", html(pair(h.sailTo14)), "primary");
    const doneBadge = world.ch14SynthesisPassed
      ? ` <span class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</span>`
      : "";
    main.innerHTML = `${harbor ? "" : bookInfo()}<aside class="mission">
      <small class="tag">${html(pair(h.tag))} · ${count}/3${doneBadge}</small>
      <h1>${html(pair(world.ch14SynthesisPassed ? h.doneTitle : h.title))}</h1>
      <p>${html(pair(harbor ? h.clue : world.ch14SynthesisPassed ? h.doneBrief : h.brief))}</p>
      ${harbor ? ch14RoleInfoHtml(isZh()) : ""}
      ${primaryBtn}
      ${
        harbor
          ? btn("openCh14", html(pair(h.openWorkbench)), "") + btn("review", t("review"), "reference")
          : btn("openCh14", html(pair(h.openWorkbench)), docked14 ? "" : "reference")
      }
      ${stats(14)}
      <p class="fine">${t("clock")}</p>
    </aside>`;
  } else {
    const scouted = isIslandScouted(world, selected);
    const scoutTag = scouted
      ? ` <span class="chapter-badge scouted">${html(pair(ch3Data.common.scoutBadge))}</span>`
      : "";
    main.innerHTML = `${bookInfo()}<aside class="mission">
      <small class="tag">${t("later")}${scoutTag}</small>
      <h1>${nameOf(chapters[selected - 1])}</h1>
      <p>${note(chapters[selected - 1])}</p>
      ${islandDecision()}
    </aside>`;
  }

  el("markers").innerHTML = harbor
    ? showCh1
      ? ledgerHarborPins()
      : showCh2
        ? signalHarborPins(world, isZh())
        : showCh3
          ? schemaHarborPins(world, isZh())
          : showCh4
            ? indexHarborPins(world, isZh())
            : showCh5
              ? codecHarborPins(world, isZh())
              : showCh7
                ? shardHarborPins(world, isZh())
                : showCh8
                  ? isolationHarborPins(world, isZh())
                  : showCh9
                    ? faultHarborPins(world, isZh())
                    : showCh10
                      ? quorumHarborPins(world, isZh())
                      : showCh11
                        ? batchHarborPins(world, isZh())
                        : showCh12
                          ? streamHarborPins(world, isZh())
                          : showCh13
                            ? dataflowHarborPins(world, isZh())
                            : showCh14
                              ? ethicsHarborPins(world, isZh())
                              : harborPins(false)
    : (() => {
        const prefDone = prefaceCheckpoints.every((id) => world.ch1Checkpoints.includes(id));
        const prefBadge = prefDone
          ? `<span class="pin-star" aria-label="${html(pair(ch1Data.common.chapterDoneBadge))}">★</span>`
          : "";
        const [px, py] = prefaceIsland;
        return `<button style="left:${px / 10}%;top:${(py + 35) / 6.4}%" class="pin ${
          selected === 0 ? "selected " : ""
        }${prefDone ? "finished" : ""}" title="${html(pair(ch1Data.preface.guideTitle)).replace(/"/g, "&quot;")}" data-action="isle-0">${prefBadge}00 ${html(
          pair(ch1Data.preface.islandName),
        )}</button>`;
      })() +
      islands
        .map(([x, y], i) => {
          const n = i + 1;
          const finished = isChapterFinished(world, n);
          const scouted = isIslandScouted(world, n);
          const partial =
            !finished && n === 1 && ch1DeployedCount(world) > 0
              ? ` ${ch1DeployedCount(world)}/4`
              : !finished && n === 2 && ch2DeployedCount(world) > 0
                ? ` ${ch2DeployedCount(world)}/5`
                : !finished && n === 3 && ch3DeployedCount(world) > 0
                  ? ` ${ch3DeployedCount(world)}/5`
                  : !finished && n === 4 && ch4DeployedCount(world) > 0
                    ? ` ${ch4DeployedCount(world)}/5`
                    : !finished && n === 5 && ch5DeployedCount(world) > 0
                      ? ` ${ch5DeployedCount(world)}/5`
                      : !finished && n === 6 && ch6DeployedCount(world) > 0
                        ? ` ${ch6DeployedCount(world)}/5`
                        : !finished && n === 7 && ch7DeployedCount(world) > 0
                          ? ` ${ch7DeployedCount(world)}/4`
                          : !finished && n === 8 && ch8DeployedCount(world) > 0
                            ? ` ${ch8DeployedCount(world)}/5`
                            : !finished && n === 9 && ch9DeployedCount(world) > 0
                              ? ` ${ch9DeployedCount(world)}/5`
                              : !finished && n === 10 && ch10DeployedCount(world) > 0
                                ? ` ${ch10DeployedCount(world)}/5`
                                : !finished && n === 11 && ch11DeployedCount(world) > 0
                                  ? ` ${ch11DeployedCount(world)}/4`
                                  : !finished && n === 12 && ch12DeployedCount(world) > 0
                                    ? ` ${ch12DeployedCount(world)}/5`
                                    : !finished && n === 13 && ch13DeployedCount(world) > 0
                                      ? ` ${ch13DeployedCount(world)}/5`
                                      : !finished && n === 14 && ch14DeployedCount(world) > 0
                                        ? ` ${ch14DeployedCount(world)}/3`
                                        : "";
          const badge = finished
            ? `<span class="pin-star" aria-label="${html(pair(ch1Data.common.chapterDoneBadge))}">★</span>`
            : scouted
              ? `<span class="pin-check" aria-label="${html(pair(ch3Data.common.scoutBadge))}">✓</span>`
              : "";
          const islandName =
            i === 5
              ? t("island")
              : i === 0
                ? t("origin")
                : i === 1
                  ? html(pair(ch2Data.harbor.name))
                  : i === 2
                    ? html(pair(ch3Data.harbor.name))
                    : i === 3
                      ? html(pair(ch4Data.harbor.name))
                      : i === 4
                        ? html(pair(ch5Data.harbor.name))
                        : i === 6
                          ? html(pair(ch7Data.harbor.name))
                          : i === 7
                            ? html(pair(ch8Data.harbor.name))
                            : i === 8
                              ? html(pair(ch9Data.harbor.name))
                              : i === 9
                                ? html(pair(ch10Data.harbor.name))
                                : i === 10
                                  ? html(pair(ch11Data.harbor.name))
                                  : i === 11
                                    ? html(pair(ch12Data.harbor.name))
                                    : i === 12
                                      ? html(pair(ch13Data.harbor.name))
                                      : i === 13
                                        ? html(pair(ch14Data.harbor.name))
                                        : "";
          return `<button style="left:${x / 10}%;top:${(y + 39) / 6.4}%" class="pin ${
            selected === n ? "selected " : ""
          }${finished ? "finished" : scouted ? "scouted" : ""}" title="${nameOf(chapters[i]).replace(/"/g, "&quot;")}" data-action="isle-${n}">${badge}${String(
            n,
          ).padStart(2, "0")} ${islandName}${partial}</button>`;
        })
        .join("") +
      (["startSea", "dataSea", "stormSea", "endSea"] as const)
        .map((key, i) => `<span class="sea s${i}">${t(key)}</span>`)
        .join("");

  if (bookOnly) refreshWorld();
}

function guide(query = "", chapter = selected) {
  const q = query.trim().toLowerCase();
  const match = (row: Entry) => row.slice(3).join(" ").toLowerCase().includes(q);
  const pref = ch1Data.preface;
  const prefMatches =
    !q ||
    [pref.tag[0], pref.tag[1], pref.guideTitle[0], pref.guideTitle[1], pref.thesis[0], pref.thesis[1]]
      .join(" ")
      .toLowerCase()
      .includes(q);
  const prefMastered = prefaceCheckpoints.every((id) => world.ch1Checkpoints.includes(id));
  const prefaceBlock =
    prefMatches && (guideFilter !== "unmastered" || !prefMastered)
      ? `<details ${q || chapter === 0 ? "open" : ""}><summary>${html(pair(pref.guideTitle))}
        <small>${t(prefMastered ? "mastered" : "available")}</small></summary>
        <p class="intro">${html(pair(pref.guideNote))} ${readButton(0, "preface")}</p>
        <div class="entry depth1">${html(pair(pref.title))}
          ${btn("reopenPreface", html(pair(pref.reopen)) + " →", "primary")}</div>
      </details>`
      : "";

  const rows = chapters
    .map((ch) => {
      const rawChildren = entries.filter((row) => row[0] === ch[0] && row[1] && (match(ch) || match(row)));
      if (!rawChildren.length) return "";
      const mapped = rawChildren.map((row) => {
        const isCh6Playable = row[0] === 6 && row[2] === topic;
        const ch1Mapped = row[0] === 1 ? topicToWorkbench(row[2]) : undefined;
        const ch1Btn =
          row[0] === 1 &&
          ch1Mapped &&
          (row[2] === ch1Sidebar ||
            row[2] === ch1Summary ||
            missionTopics[ch1Mapped === "synthesis" ? "analytics" : ch1Mapped].includes(row[2]));
        const ch2Mapped = row[0] === 2 ? topicToCh2Tab(row[2]) : undefined;
        const ch2Btn =
          row[0] === 2 &&
          ch2Mapped &&
          ((ch2Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch2Summary ||
            ch2MissionTopics[ch2Mapped === "synthesis" ? "timelines" : ch2Mapped].includes(row[2]));
        const ch3Mapped = row[0] === 3 ? topicToCh3Tab(row[2]) : undefined;
        const ch3Btn =
          row[0] === 3 &&
          ch3Mapped &&
          ((ch3Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch3Summary ||
            ch3MissionTopics[ch3Mapped === "synthesis" ? "relational_doc" : ch3Mapped].includes(row[2]));
        const ch4Mapped = row[0] === 4 ? topicToCh4Tab(row[2]) : undefined;
        const ch4Btn =
          row[0] === 4 &&
          ch4Mapped &&
          ((ch4Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch4Summary ||
            ch4MissionTopics[ch4Mapped === "synthesis" ? "lsm_log" : ch4Mapped].includes(row[2]));
        const ch5Mapped = row[0] === 5 ? topicToCh5Tab(row[2]) : undefined;
        const ch5Btn =
          row[0] === 5 &&
          ch5Mapped &&
          (row[2] === ch5Summary ||
            ch5MissionTopics[ch5Mapped === "synthesis" ? "formats_json" : ch5Mapped].includes(row[2]));
        const ch6Mapped = row[0] === 6 && !isCh6Playable ? topicToCh6Tab(row[2]) : undefined;
        const ch6Btn =
          row[0] === 6 &&
          ch6Mapped &&
          ch6Mapped !== "ryw" &&
          ((ch6Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch6Summary ||
            ch6MissionTopics[ch6Mapped === "synthesis" ? "leader_ops" : ch6Mapped].includes(row[2]));
        const ch7Mapped = row[0] === 7 ? topicToCh7Tab(row[2]) : undefined;
        const ch7Btn =
          row[0] === 7 &&
          ch7Mapped &&
          ((ch7Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch7Summary ||
            ch7MissionTopics[ch7Mapped === "synthesis" ? "range_tenant" : ch7Mapped].includes(row[2]));
        const ch8Mapped = row[0] === 8 ? topicToCh8Tab(row[2]) : undefined;
        const ch8Btn =
          row[0] === 8 &&
          ch8Mapped &&
          ((ch8Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch8Summary ||
            ch8MissionTopics[ch8Mapped === "synthesis" ? "acid_read_snap" : ch8Mapped].includes(row[2]));
        const ch9Mapped = row[0] === 9 ? topicToCh9Tab(row[2]) : undefined;
        const ch9Btn =
          row[0] === 9 &&
          ch9Mapped &&
          ((ch9Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch9Summary ||
            ch9MissionTopics[ch9Mapped === "synthesis" ? "unreliable_networks" : ch9Mapped].includes(row[2]));
        const ch10Mapped = row[0] === 10 ? topicToCh10Tab(row[2]) : undefined;
        const ch10Btn =
          row[0] === 10 &&
          ch10Mapped &&
          ((ch10Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch10Summary ||
            ch10MissionTopics[ch10Mapped === "synthesis" ? "linearizability_cap" : ch10Mapped].includes(row[2]));
        const ch11Mapped = row[0] === 11 ? topicToCh11Tab(row[2]) : undefined;
        const ch11Btn =
          row[0] === 11 &&
          ch11Mapped &&
          ((ch11Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch11Summary ||
            ch11MissionTopics[ch11Mapped === "synthesis" ? "unix_storage" : ch11Mapped].includes(row[2]));
        const ch12Mapped = row[0] === 12 ? topicToCh12Tab(row[2]) : undefined;
        const ch12Btn =
          row[0] === 12 &&
          ch12Mapped &&
          ((ch12Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch12Summary ||
            ch12MissionTopics[ch12Mapped === "synthesis" ? "messaging_logs" : ch12Mapped].includes(row[2]));
        const ch13Mapped = row[0] === 13 ? topicToCh13Tab(row[2]) : undefined;
        const ch13Btn =
          row[0] === 13 &&
          ch13Mapped &&
          ((ch13Sidebars as readonly string[]).includes(row[2]) ||
            row[2] === ch13Summary ||
            ch13MissionTopics[ch13Mapped === "synthesis" ? "integration_unify" : ch13Mapped].includes(row[2]));
        const ch14Mapped = row[0] === 14 ? topicToCh14Tab(row[2]) : undefined;
        const ch14Btn =
          row[0] === 14 &&
          ch14Mapped &&
          (row[2] === ch14Summary ||
            ch14MissionTopics[ch14Mapped === "synthesis" ? "predictive_ethics" : ch14Mapped].includes(row[2]));
        const hasBtn = Boolean(
          isCh6Playable ||
            ch1Btn ||
            ch2Btn ||
            ch3Btn ||
            ch4Btn ||
            ch5Btn ||
            ch6Btn ||
            ch7Btn ||
            ch8Btn ||
            ch9Btn ||
            ch10Btn ||
            ch11Btn ||
            ch12Btn ||
            ch13Btn ||
            ch14Btn,
        );
        const isMastered =
          isCh6Playable
            ? world.masteredTopics.includes(topic)
            : row[2] === ch1Summary
              ? world.ch1SynthesisPassed
              : row[2] === ch1Sidebar
                ? world.ch1Checkpoints.includes("cp_backend")
                : row[2] === ch2Summary
                  ? world.ch2SynthesisPassed
                  : row[2] === ch3Summary
                    ? world.ch3SynthesisPassed
                    : row[2] === ch4Summary
                      ? world.ch4SynthesisPassed
                      : row[2] === ch5Summary
                        ? world.ch5SynthesisPassed
                        : row[2] === ch6Summary
                          ? world.ch6SynthesisPassed
                          : row[2] === ch7Summary
                            ? world.ch7SynthesisPassed
                            : row[2] === ch8Summary
                              ? world.ch8SynthesisPassed
                              : row[2] === ch9Summary
                                ? world.ch9SynthesisPassed
                                : row[2] === ch10Summary
                                  ? world.ch10SynthesisPassed
                                  : row[2] === ch11Summary
                                    ? world.ch11SynthesisPassed
                                    : row[2] === ch12Summary
                                      ? world.ch12SynthesisPassed
                                      : row[2] === ch13Summary
                                        ? world.ch13SynthesisPassed
                                        : row[2] === ch14Summary
                                          ? world.ch14SynthesisPassed
                                          : row[2] === "sidebar_declarative"
                                    ? world.ch3Deployments.relational_doc !== null
                                    : row[2] === "sidebar_semantic_web"
                                      ? world.ch3Deployments.graphs !== null
                                      : row[2] === "sidebar_embedded"
                                        ? world.ch4Deployments.lsm_log !== null
                                        : row[2] === "sidebar_sequential"
                                          ? world.ch4Deployments.btree_compare !== null
                                          : row[2] === "sidebar_backup_replication" ||
                                              row[2] === "sec_replication_object_storage"
                                            ? world.ch6Deployments.leader_ops !== null
                                            : row[2] === "sidebar_regions_zones"
                                              ? world.ch6Deployments.lag_guarantees !== null
                                              : row[2] === "sidebar_replication_concurrency"
                                                ? world.ch6Deployments.leaderless !== null
                                                : row[2] === "sidebar_sharding_sharding"
                                                  ? world.ch7Deployments.range_tenant !== null
                                                  : row[2] === "sidebar_partitioning_dwh"
                                                    ? world.ch7Deployments.hash_rebalance !== null
                                                    : row[2] === "sidebar_transactions_durability"
                                                      ? world.ch8Deployments.acid_read_snap !== null
                                                      : row[2] === "sidebar_distributed_tcp_udp" ||
                                                          row[2] === "sidebar_distributed_latency_utilization"
                                                        ? world.ch9Deployments.unreliable_networks !== null
                                                        : row[2] === "sidebar_distributed_byzantine_generals"
                                                          ? world.ch9Deployments.byzantine_models !== null
                                                          : row[2] === "sidebar_distributed_determinism"
                                                            ? world.ch9Deployments.formal_dst !== null
                                                            : row[2] === "sidebar_consistency_serializability" ||
                                                                row[2] === "sidebar_consistency_cap_theorem"
                                                              ? world.ch10Deployments.linearizability_cap !== null
                                                              : row[2] === "sidebar_consistency_flp"
                                                                ? world.ch10Deployments.consensus_faces !== null
                                                                : row[2] === "sidebar_leader_election"
                                                                  ? world.ch10Deployments.consensus_practice !== null
                                                                  : row[2] === "sidebar_config_management"
                                                                    ? world.ch10Deployments.coordination_services !== null
                                                                    : row[2] === "sidebar_shared_nothing"
                                                                      ? world.ch11Deployments.unix_storage !== null
                                                                      : row[2] === "sec_map_reduce_functional" ||
                                                                          row[2] === "sec_batch_sql_cdwh"
                                                                        ? world.ch11Deployments.dataflow_shuffle !== null
                                                                        : row[2] === "sidebar_cdc_schemas"
                                                                          ? world.ch12Deployments.cdc_immutability !== null
                                                                          : row[2] === "sec_stream_ivm"
                                                                            ? world.ch12Deployments.stream_uses_time !== null
                                                                            : row[2] === "sidebar_railway_gauges"
                                                                              ? world.ch13Deployments.integration_unify !== null
                                                                              : world.masteredTopics.includes(row[2]);
        return {
          row,
          isCh6Playable,
          ch1Mapped,
          ch1Btn,
          ch2Mapped,
          ch2Btn,
          ch3Mapped,
          ch3Btn,
          ch4Mapped,
          ch4Btn,
          ch5Mapped,
          ch5Btn,
          ch6Mapped,
          ch6Btn,
          ch7Mapped,
          ch7Btn,
          ch8Mapped,
          ch8Btn,
          ch9Mapped,
          ch9Btn,
          ch10Mapped,
          ch10Btn,
          ch11Mapped,
          ch11Btn,
          ch12Mapped,
          ch12Btn,
          ch13Mapped,
          ch13Btn,
          ch14Mapped,
          ch14Btn,
          hasBtn,
          isMastered,
        };
      });
      const children =
        guideFilter === "playable"
          ? mapped.filter((item) => item.hasBtn)
          : guideFilter === "unmastered"
            ? mapped.filter((item) => item.hasBtn && !item.isMastered)
            : mapped;
      if (!children.length) return "";
      const playableChapter = ch[0] >= 1 && ch[0] <= 14;
      const chapterDone = isChapterFinished(world, ch[0]);
      const chapterScouted = isIslandScouted(world, ch[0]);
      const chapterStatus = chapterDone
        ? `<small class="chapter-badge done">${html(pair(ch1Data.common.chapterDoneBadge))}</small>`
        : ch[0] === 1 && ch1DeployedCount(world) > 0
          ? `<small class="chapter-badge progress">${t("available")} · ${ch1DeployedCount(world)}/4</small>`
          : ch[0] === 2 && ch2DeployedCount(world) > 0
            ? `<small class="chapter-badge progress">${t("available")} · ${ch2DeployedCount(world)}/5</small>`
            : ch[0] === 3 && ch3DeployedCount(world) > 0
              ? `<small class="chapter-badge progress">${t("available")} · ${ch3DeployedCount(world)}/5</small>`
              : ch[0] === 4 && ch4DeployedCount(world) > 0
                ? `<small class="chapter-badge progress">${t("available")} · ${ch4DeployedCount(world)}/5</small>`
                : ch[0] === 5 && ch5DeployedCount(world) > 0
                  ? `<small class="chapter-badge progress">${t("available")} · ${ch5DeployedCount(world)}/5</small>`
                  : ch[0] === 6 && ch6DeployedCount(world) > 0
                    ? `<small class="chapter-badge progress">${t("available")} · ${ch6DeployedCount(world)}/5</small>`
                    : ch[0] === 7 && ch7DeployedCount(world) > 0
                      ? `<small class="chapter-badge progress">${t("available")} · ${ch7DeployedCount(world)}/4</small>`
                      : ch[0] === 8 && ch8DeployedCount(world) > 0
                        ? `<small class="chapter-badge progress">${t("available")} · ${ch8DeployedCount(world)}/5</small>`
                        : ch[0] === 9 && ch9DeployedCount(world) > 0
                          ? `<small class="chapter-badge progress">${t("available")} · ${ch9DeployedCount(world)}/5</small>`
                          : ch[0] === 10 && ch10DeployedCount(world) > 0
                            ? `<small class="chapter-badge progress">${t("available")} · ${ch10DeployedCount(world)}/5</small>`
                            : ch[0] === 11 && ch11DeployedCount(world) > 0
                              ? `<small class="chapter-badge progress">${t("available")} · ${ch11DeployedCount(world)}/4</small>`
                              : ch[0] === 12 && ch12DeployedCount(world) > 0
                                ? `<small class="chapter-badge progress">${t("available")} · ${ch12DeployedCount(world)}/5</small>`
                                : ch[0] === 13 && ch13DeployedCount(world) > 0
                                  ? `<small class="chapter-badge progress">${t("available")} · ${ch13DeployedCount(world)}/5</small>`
                                  : ch[0] === 14 && ch14DeployedCount(world) > 0
                                    ? `<small class="chapter-badge progress">${t("available")} · ${ch14DeployedCount(world)}/3</small>`
                                    : chapterScouted
                              ? `<small class="chapter-badge scouted">${html(pair(ch3Data.common.scoutBadge))}</small>`
                              : `<small>${t(playableChapter ? "available" : "later")}</small>`;
      return (
        `<details ${q || ch[0] === chapter ? "open" : ""}><summary>${ch[0]}. ${nameOf(ch)}
        ${chapterStatus}</summary>
        <p class="intro">${note(ch)} ${readButton(ch[0], ch[2])}</p>` +
        children
          .map(
            ({
              row,
              isCh6Playable,
              ch1Mapped,
              ch1Btn,
              ch2Mapped,
              ch2Btn,
              ch3Mapped,
              ch3Btn,
              ch4Mapped,
              ch4Btn,
              ch5Mapped,
              ch5Btn,
              ch6Mapped,
              ch6Btn,
              ch7Mapped,
              ch7Btn,
              ch8Mapped,
              ch8Btn,
              ch9Mapped,
              ch9Btn,
              ch10Mapped,
              ch10Btn,
              ch11Mapped,
              ch11Btn,
              ch12Mapped,
              ch12Btn,
              ch13Mapped,
              ch13Btn,
              ch14Mapped,
              ch14Btn,
              isMastered,
            }) => `<div class="entry depth${row[1]}" id="ch${row[0]}-${row[2]}">
          ${row[1] === 4 ? t("side") + " · " : ""}${nameOf(row)}
          ${readButton(row[0], row[2])}
          ${row[1] === 1 && note(row) ? `<p class="note">${note(row)}</p>` : ""}
          ${isCh6Playable ? btn("lab6", t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch1Btn ? btn("ch1go-" + ch1Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch2Btn ? btn("ch2go-" + ch2Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch3Btn ? btn("ch3go-" + ch3Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch4Btn ? btn("ch4go-" + ch4Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch5Btn ? btn("ch5go-" + ch5Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch6Btn ? btn("ch6go-" + ch6Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch7Btn ? btn("ch7go-" + ch7Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch8Btn ? btn("ch8go-" + ch8Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch9Btn ? btn("ch9go-" + ch9Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch10Btn ? btn("ch10go-" + ch10Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch11Btn ? btn("ch11go-" + ch11Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch12Btn ? btn("ch12go-" + ch12Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch13Btn ? btn("ch13go-" + ch13Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}
          ${ch14Btn ? btn("ch14go-" + ch14Mapped, t(isMastered ? "mastered" : "available") + " →", "primary") : ""}</div>`,
          )
          .join("") +
        "</details>"
      );
    })
    .join("");
  const terms =
    guideFilter === "all"
      ? Object.entries(catalog.terms).filter((pairItem) => pairItem.join(" ").toLowerCase().includes(q))
      : [];
  el("entries").innerHTML =
    prefaceBlock +
      rows +
      (terms.length
        ? `<details ${q ? "open" : ""}><summary>${t("terms")} · ${terms.length}</summary>` +
          terms
            .map(([a, b]) => `<div class="entry">${html(a)} · ${html(b)}${renderTermReferenceLinkHtml(a, isZh())}</div>`)
            .join("") +
          "</details>"
        : "") || t("empty");
}

function pushCh1History(mission: MissionId, label: string, summary: string, pass: boolean) {
  ch1History[mission] = [
    { label, summary, pass },
    ...ch1History[mission].filter((item) => item.label !== label),
  ].slice(0, 4);
}

function recordCurrentCh1Trial(mission: MissionId) {
  const c = ch1Data.common;
  if (mission === "analytics") {
    const pass = qualifiesAnalytics(ch1Analytics, ch1AnalyticsRep);
    pushCh1History(
      mission,
      `${ch1Analytics.mode}${ch1Analytics.cache ? "+cache" : ""}${ch1Analytics.mlNeed ? "+ML" : ""}`,
      `P99 ${ch1AnalyticsRep.checkoutP99}ms · ${ch1AnalyticsRep.reportLagMin}m · ${pass ? pair(c.statusPass) : pair(c.statusFail)}`,
      pass,
    );
  } else if (mission === "cloud") {
    const pass = qualifiesCloud(ch1Cloud, ch1CloudRep);
    pushCh1History(
      mission,
      `${ch1Cloud.hosting}/${ch1Cloud.workload}${ch1Cloud.finops ? "+FinOps" : ""}${ch1Cloud.outage ? "+glitch" : ""}`,
      `$${ch1CloudRep.monthlyCostK}k · P99 ${ch1CloudRep.spikeP99}ms · ${ch1CloudRep.opsHours}h · ${pass ? pair(c.statusPass) : pair(c.statusFail)}`,
      pass,
    );
  } else if (mission === "distributed") {
    const pass = qualifiesDistributed(ch1Distributed, ch1DistributedRep);
    pushCh1History(
      mission,
      `${ch1Distributed.topology}/${ch1Distributed.teams}t${ch1Distributed.tracing ? "+trace" : ""}${ch1Distributed.netFault ? "+fault" : ""}`,
      `P99 ${ch1DistributedRep.requestP99}ms · ${ch1DistributedRep.teamDelivery}/wk · MTTR ${ch1DistributedRep.mttrMin}m · ${pass ? pair(c.statusPass) : pair(c.statusFail)}`,
      pass,
    );
  } else {
    const pass = qualifiesCompliance(ch1Compliance, world.ch1Deployments, ch1ComplianceRep);
    pushCh1History(
      mission,
      `${ch1Compliance.collection}/${ch1Compliance.erasure}/${ch1Compliance.retentionDays}d`,
      `${ch1ComplianceRep.erasureCoverage}% · Risk ${ch1ComplianceRep.breachExposure} · Util ${ch1ComplianceRep.utilityScore}% · ${pass ? pair(c.statusPass) : pair(c.statusFail)}`,
      pass,
    );
  }
}

function runCh1Simulation(tab: WorkbenchTab) {
  const id = ++ch1ReqId;
  // Chapter 1 deterministic models complete in ~1 ms; run synchronously so UI updates
  // immediately and never stalls if a browser serves a stale cached worker.js.
  applyCh1Result(
    id,
    tab,
    tab === "analytics"
      ? simulateAnalytics(ch1Analytics)
      : tab === "cloud"
        ? simulateCloud(ch1Cloud)
        : tab === "distributed"
          ? simulateDistributed(ch1Distributed)
          : tab === "compliance"
            ? simulateCompliance(ch1Compliance, world.ch1Deployments)
            : runTradeFair(world.ch1Deployments),
  );
}

function applyCh1Result(id: number, kind: WorkbenchTab, result: unknown) {
  if (id !== ch1ReqId) return;
  if (kind === "analytics") ch1AnalyticsRep = result as AnalyticsReport;
  else if (kind === "cloud") ch1CloudRep = result as CloudReport;
  else if (kind === "distributed") ch1DistributedRep = result as DistributedReport;
  else if (kind === "compliance") ch1ComplianceRep = result as ComplianceReport;
  else ch1TradeFairRep = result as TradeFairReport;
  if (kind !== "synthesis") recordCurrentCh1Trial(kind);
  if (view === "lab" && labChapter === 1) renderCh1Workbench();
}

function ch1AnchorForTab(tab: WorkbenchTab) {
  if (tab === "analytics") return "sec_introduction_analytics";
  if (tab === "cloud") return "sec_introduction_cloud";
  if (tab === "distributed") return "sec_introduction_distributed";
  if (tab === "compliance") return "sec_introduction_compliance";
  return ch1Summary;
}

const cpToLessonKey = new Map<string, string>();

function renderCheckpointGroup(
  ids: readonly string[],
  heading: string,
  subtitle: string,
  highlightNext = false,
) {
  const c = ch1Data.common;
  const activeIds = currentDiscoveryIds();
  if (ids.length && ids[0] === activeIds[0] && lessonNeedsDiscovery(activeIds)) {
    return discoveryPrompt(isZh());
  }
  const solvedCount = ids.filter((id) => world.ch1Checkpoints.includes(id)).length;
  const firstId = ids.length && missionLessons[ids[0]] ? ids[0] : "";
  if (firstId) {
    for (const id of ids) cpToLessonKey.set(id, firstId);
  }
  const lessonBlock = ids.length ? renderMissionLessonHtml(ids[0], solvedCount, highlightNext, isZh()) : { html: "", waitingForRead: false };
  const firstPending =
    !lessonBlock.waitingForRead && highlightNext ? ids.find((id) => !world.ch1Checkpoints.includes(id)) : undefined;
  const items = ids
    .map((id) => {
      const cp =
        (ch1Data.checkpoints as Record<string, string[]>)[id] ??
        (ch2Data.checkpoints as Record<string, string[]>)[id] ??
        (ch3Data.checkpoints as Record<string, string[]>)[id] ??
        (ch4Data.checkpoints as Record<string, string[]>)[id] ??
        (ch5Data.checkpoints as Record<string, string[]>)[id] ??
        (ch6Data.checkpoints as Record<string, string[]>)[id] ??
        (ch7Data.checkpoints as Record<string, string[]>)[id] ??
        (ch8Data.checkpoints as Record<string, string[]>)[id] ??
        (ch9Data.checkpoints as Record<string, string[]>)[id] ??
        (ch10Data.checkpoints as Record<string, string[]>)[id] ??
        (ch11Data.checkpoints as Record<string, string[]>)[id] ??
        (ch12Data.checkpoints as Record<string, string[]>)[id] ??
        (ch13Data.checkpoints as Record<string, string[]>)[id] ??
        (ch14Data.checkpoints as Record<string, string[]>)[id];
      const verified = world.ch1Checkpoints.includes(id);
      const isNext = id === firstPending;
      const rightChoice = allCheckpointAnswers[id];
      const fb = cpFeedback[id];
      const optButton = (idx: number) => {
        const label = html(checkpointOption(cp, idx, isZh()));
        const isPicked = fb?.choice === idx;
        const showRight = (isPicked && fb.ok) || (verified && idx === rightChoice && !fb);
        const showWrong = isPicked && !fb.ok;
        const style = showRight ? "choice-right" : showWrong ? "choice-wrong" : "";
        const prefix = showRight ? "✓ " : showWrong ? "✗ " : "";
        return btn(`cp-${id}-${idx}`, prefix + label, style);
      };
      const explain = fb
        ? checkpointFeedback(cp, fb.choice, isZh())
        : verified
          ? checkpointFeedback(cp, rightChoice, isZh())
          : "";
      const calloutOk = fb ? fb.ok : verified;
      const reviewBtn =
        !calloutOk && firstId
          ? ` <button class="review-point-link" data-action="reviewPoint-${html(firstId)}-${pointIndexForCheckpoint(id)}">${html(pair(diagramUi.reviewPointBtn))}</button>`
          : "";
      return `<div class="cp-item ${isNext ? "next-focus" : ""}">
        ${isNext ? `<span class="pointer-badge">${html(pair(c.pointerAnswer))}</span>` : ""}
        <p><strong>${verified ? "✓ " : ""}${html(cp[isZh() ? 1 : 0])}</strong></p>
        <div class="cp-opts">${checkpointChoices(cp).map(optButton).join("")}</div>
        ${
          explain
            ? `<p class="callout ${calloutOk ? "is-ok" : "is-wrong"}" aria-live="polite"><strong>${
                calloutOk ? "✓ " + html(pair(c.correctBadge)) : "✗ " + html(pair(c.wrongBadge))
              }</strong> · ${html(explain)}${reviewBtn}</p>`
            : ""
        }
      </div>`;
    })
    .join("");
  const animBlock = ids.length ? renderAnimLabHtml(ids[0], isZh()) : "";
  const content = `${lessonBlock.html}${animBlock}<div class="checkpoints">
    <div class="cp-head"><strong>${html(heading)}</strong><span class="chip ${
      solvedCount === ids.length ? "done" : ""
    }">${solvedCount} / ${ids.length} · ${html(subtitle)}</span></div>
    ${items}
  </div>`;
  return ids.length && ids[0] === activeIds[0] ? `<div id="mission-learning">${content}</div>` : content;
}

function renderCheckpoints(mission: MissionId, highlightNext = false) {
  const ids = missionCheckpoints[mission];
  const allDone = missionCheckpointsComplete(world, mission);
  const c = ch1Data.common;
  return renderCheckpointGroup(
    ids,
    pair(c.checkpointTitle),
    pair(allDone ? c.checkpointDone : c.checkpointTodo),
    highlightNext,
  );
}

function choiceCards<T extends string>(
  heading: string,
  actionPrefix: string,
  values: readonly T[],
  current: T,
  labelOf: (v: T) => string,
  infoOf: (v: T) => string,
  focus = false,
) {
  const c = ch1Data.common;
  return `<div class="choice-group ${focus ? "next-focus" : ""}">
    ${focus ? `<span class="pointer-badge">${html(pair(c.pointerTune))}</span>` : ""}
    <span class="group-label">${html(heading)}</span><div class="option-cards">${values
    .map(
      (v) =>
        `<button data-action="${actionPrefix}-${v}" class="option-card ${current === v ? "chosen" : ""}">
          <strong>${current === v ? "● " : ""}${html(labelOf(v))}</strong>
          ${(view !== "lab" ||
        (actionPrefix === "ch6pick" ? ch6StudyFirst || !!world.deployment : currentDiscoveryIds().every(id => world.ch1Checkpoints.includes(id)) || studiedChoices.has(currentDiscoveryIds()[0])) ||
        testedChoices.has(`${actionPrefix}-${v}`)) ? `<span>${html(infoOf(v))}</span>` : ""}
        </button>`,
    )
    .join("")}</div></div>`;
}

function focusWrap(inner: string, focus: boolean, badge: string) {
  return focus ? `<div class="next-focus next-inline"><span class="pointer-badge">${html(badge)}</span>${inner}</div>` : inner;
}

function nextStepBanner(
  activeStep: 1 | 2 | 3,
  s1Done: boolean,
  s2Done: boolean,
  s3Done: boolean,
  message: string,
) {
  const c = ch1Data.common;
  if (lessonNeedsDiscovery()) {
    return `<div class="step-guide" role="status">
      <div class="step-rail"><span class="step-pill current">${isZh() ? "▶ 1. 探索" : "▶ 1. Explore"}</span>
      <span class="step-arrow">→</span><span class="step-pill">${isZh() ? "2. 学习与验证" : "2. Learn and verify"}</span>
      <span class="step-arrow">→</span><span class="step-pill">${isZh() ? "3. 达标部署" : "3. Meet targets and deploy"}</span></div>
      <div class="step-prompt">${isZh() ? "先预测、修改参数、观察结果。" : "Predict, change a parameter, and observe the result."}</div>
    </div>`;
  }
  const pill = (n: 1 | 2 | 3, label: string, isDone: boolean) =>
    `<span class="step-pill ${isDone ? "done" : activeStep === n ? "current" : ""}">${
      isDone ? "✓ " : activeStep === n ? "▶ " : ""
    }${html(label)}</span>`;
  return `<div class="step-guide" role="status" aria-live="polite">
    <div class="step-rail">
      ${pill(1, pair(c.step1), s1Done)}
      <span class="step-arrow" aria-hidden="true">→</span>
      ${pill(2, pair(c.step2), s2Done)}
      <span class="step-arrow" aria-hidden="true">→</span>
      ${pill(3, pair(c.step3), s3Done)}
    </div>
    <div class="step-prompt">
      <span><strong class="step-tag">${html(pair(c.nextStepTag))}</strong> ${html(message)}</span>
      ${btn("wbFocusNext", html(pair(c.jumpNext)), "jump-btn")}
    </div>
  </div>`;
}

function renderCh1Workbench() {
  const zh = isZh();
  const c = ch1Data.common;
  const firstMissingMission = missions.find((id) => world.ch1Deployments[id] === null);
  const tabsHtml = ([...missions, "synthesis"] as WorkbenchTab[])
    .map((id) => {
      const isDone = id === "synthesis" ? world.ch1SynthesisPassed : world.ch1Deployments[id] !== null;
      const lbl = pair(ch1Data.tabs[id]) + (isDone ? " ✓" : "");
      const focusTab = ch1Tab === "synthesis" && id === firstMissingMission;
      return btn(
        "ch1tab-" + id,
        (focusTab ? "👉 " : "") + html(lbl),
        (ch1Tab === id ? "active " : "") + (isDone ? "done " : "") + (focusTab ? "next-focus" : ""),
      );
    })
    .join("");

  const anchor = ch1AnchorForTab(ch1Tab);

  if (ch1Tab === "synthesis") {
    const s = ch1Data.missions.synthesis;
    const allDeployed = ch1DeployedCount(world) === 4;
    const docked1 = isDockedAt(world, 1);
    const passed = ch1TradeFairRep.passed;
    const statusText = !allDeployed
      ? pair(s.needAll)
      : passed
        ? pair(s.passedMsg)
        : pair(s.failedMsg);
    const synthMsg = world.ch1SynthesisPassed
      ? pair(c.guideSynthDone)
      : !allDeployed || !passed
        ? pair(c.guideSynthNeed)
        : docked1
          ? pair(c.guideSynthReady)
          : pair(c.guideReturn);
    const banner = nextStepBanner(
      allDeployed && passed ? 3 : 2,
      allDeployed,
      passed,
      world.ch1SynthesisPassed,
      synthMsg,
    );
    const actionBlock = world.ch1SynthesisPassed
      ? `<p class="feedback">${html(pair(s.certified))}</p>` +
        focusWrap(btn("isle-6", html(pair(ch1Data.harbor.sailTo6)), "primary"), true, pair(c.nextStepTag))
      : passed && !docked1
        ? focusWrap(btn("sail-1", html(pair(c.returnToDeploy)), "primary"), true, pair(c.pointerDeploy))
        : focusWrap(
            btn("ch1certify", html(pair(s.complete)), "primary", !(passed && docked1)),
            passed && docked1,
            pair(c.pointerCertify),
          );
    mountMarkup(
      main,
      `<section class="instrument">
      ${btn("ch1source", html(pair(s.source)) + " ↗", "reference")}
      <h1>${html(pair(s.title))}</h1>
      ${readButton(1, ch1Summary)}
      <div class="wb-tabs">${tabsHtml}</div>
      ${banner}
      <p>${html(pair(s.brief))}</p>
      ${synthesisSummaryGrid(ch1TradeFairRep, zh)}
      <div id="controls">${btn("ch1sim", html(pair(s.run)), "")}</div>
    </section><aside>
      <b>${html(pair(c.workbenchTitle))}</b>
      <p class="callout ${passed ? "is-ok" : "is-wrong"}">${html(statusText)}</p>
      ${actionBlock}
    </aside>`,
    );
    insertStoryReplayDom(1);
    return;
  }

  const m = ch1Tab;
  const cpsOk = missionCheckpointsComplete(world, m);
  const remainingCps = missionCheckpoints[m].filter((id) => !world.ch1Checkpoints.includes(id)).length;
  const docked1 = isDockedAt(world, 1);
  const topicChips = missionTopics[m]
    .map((tid) => {
      const row = entries.find((e) => e[0] === 1 && e[2] === tid);
      const mastered = world.masteredTopics.includes(tid);
      return `<span class="chip ${mastered ? "done" : ""}">${row ? nameOf(row) : tid}${mastered ? " ✓" : ""}</span>`;
    })
    .join("");

  let diagramHtml = "";
  let metricsHtml = "";
  let controlsHtml = "";
  let adviceText = "";
  let targetsText = "";
  let assumptionsText = "";
  let titleText = "";
  let sourceText = "";
  let briefText = "";
  let simPassed = false;

  if (m === "analytics") {
    const txt = ch1Data.missions.analytics;
    titleText = pair(txt.title);
    sourceText = pair(txt.source);
    briefText = pair(txt.brief);
    targetsText = pair(txt.targets);
    assumptionsText = pair(txt.assumptions);
    simPassed = qualifiesAnalytics(ch1Analytics, ch1AnalyticsRep);
    const needTune = cpsOk && !simPassed;
    const focusMl = needTune && !ch1Analytics.mlNeed;
    const focusMode = needTune && ch1Analytics.mlNeed;
    diagramHtml = analyticsDiagram(ch1Analytics, ch1AnalyticsRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${ch1AnalyticsRep.checkoutP99 < 80 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.checkoutP99))}</small><b>${ch1AnalyticsRep.checkoutP99} ms</b></div>
      <div class="metric-card ${ch1AnalyticsRep.reportLagMin <= 5 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.reportLagMin))}</small><b>${ch1AnalyticsRep.reportLagMin} min</b></div>
      <div class="metric-card ${ch1AnalyticsRep.mlReady ? "ok" : "bad"}"><small>${html(pair(txt.metrics.mlReady))}</small><b>${html(pair(ch1AnalyticsRep.mlReady ? c.yes : c.no))}</b></div>
      <div class="metric-card ${ch1AnalyticsRep.lineageClear ? "ok" : "bad"}"><small>${html(pair(txt.metrics.lineageClear))}</small><b>${html(pair(ch1AnalyticsRep.lineageClear ? c.yes : c.no))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        pair(txt.controls.mode),
        "ch1pick-amode",
        analyticsModes,
        ch1Analytics.mode,
        (v) => pair(txt.controls[`mode_${v}` as keyof typeof txt.controls]),
        (v) => pair(txt.controls[`mode_${v}_info` as keyof typeof txt.controls]),
        focusMode,
      ) +
      `<label><input id="ch1-a-cache" type="checkbox" ${ch1Analytics.cache ? "checked" : ""}> ${html(pair(txt.controls.cache))}</label>` +
      focusWrap(
        `<label><input id="ch1-a-ml" type="checkbox" ${ch1Analytics.mlNeed ? "checked" : ""}> ${html(pair(txt.controls.mlNeed))}</label>`,
        focusMl,
        pair(c.pointerTune),
      );
    adviceText = !ch1Analytics.mlNeed
      ? pair(txt.advice.enableDemand)
      : ch1AnalyticsRep.checkoutP99 >= 80
        ? pair(txt.advice.slowOltp)
        : !simPassed
          ? pair(txt.advice.needLake)
          : pair(c.passMission);
  } else if (m === "cloud") {
    const txt = ch1Data.missions.cloud;
    titleText = pair(txt.title);
    sourceText = pair(txt.source);
    briefText = pair(txt.brief);
    targetsText = pair(txt.targets);
    assumptionsText = pair(txt.assumptions);
    simPassed = qualifiesCloud(ch1Cloud, ch1CloudRep);
    const needTune = cpsOk && !simPassed;
    const focusWorkload = needTune && ch1Cloud.workload !== "spiky";
    const focusHosting = needTune && !focusWorkload && ch1Cloud.hosting !== "cloud_native";
    const focusFinops = needTune && !focusWorkload && !focusHosting && !ch1Cloud.finops;
    diagramHtml = cloudDiagram(ch1Cloud, ch1CloudRep, zh);
    const lockLabel = pair(c[ch1CloudRep.lockInRisk]);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${ch1CloudRep.monthlyCostK <= 24 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.monthlyCostK))}</small><b>$${ch1CloudRep.monthlyCostK}k</b></div>
      <div class="metric-card ${ch1CloudRep.spikeP99 < 100 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.spikeP99))}</small><b>${ch1CloudRep.spikeP99} ms</b></div>
      <div class="metric-card ${ch1CloudRep.opsHours <= 16 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.opsHours))}</small><b>${ch1CloudRep.opsHours} h</b></div>
      <div class="metric-card ${ch1CloudRep.quotaBreaches === 0 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.quotaBreaches))}</small><b>${ch1CloudRep.quotaBreaches}</b></div>
      <div class="metric-card"><small>${html(pair(txt.metrics.lockInRisk))}</small><b>${html(lockLabel)}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        pair(txt.controls.hosting),
        "ch1pick-chost",
        hostingModes,
        ch1Cloud.hosting,
        (v) => pair(txt.controls[`hosting_${v}` as keyof typeof txt.controls]),
        (v) => pair(txt.controls[`hosting_${v}_info` as keyof typeof txt.controls]),
        focusHosting,
      ) +
      focusWrap(
        `<label>${html(pair(txt.controls.workload))}<select id="ch1-c-workload">${workloadProfiles
          .map(
            (v) =>
              `<option value="${v}" ${ch1Cloud.workload === v ? "selected" : ""}>${html(
                pair(txt.controls[`workload_${v}` as keyof typeof txt.controls]),
              )}</option>`,
          )
          .join("")}</select></label>`,
        focusWorkload,
        pair(c.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch1-c-finops" type="checkbox" ${ch1Cloud.finops ? "checked" : ""}> ${html(pair(txt.controls.finops))}</label>`,
        focusFinops,
        pair(c.pointerTune),
      ) +
      `<label><input id="ch1-c-outage" type="checkbox" ${ch1Cloud.outage ? "checked" : ""}> ${html(pair(txt.controls.outage))}</label>`;
    adviceText =
      ch1Cloud.workload === "steady"
        ? pair(txt.advice.steadyCounter)
        : ch1CloudRep.quotaBreaches > 0 || (ch1Cloud.hosting === "cloud_native" && !ch1Cloud.finops)
          ? pair(txt.advice.needFinops)
          : ch1Cloud.hosting === "iaas_vm" && ch1CloudRep.spikeP99 >= 100
            ? pair(txt.advice.ebsSlow)
            : !simPassed
              ? pair(txt.advice.tooCostly)
              : pair(c.passMission);
  } else if (m === "distributed") {
    const txt = ch1Data.missions.distributed;
    titleText = pair(txt.title);
    sourceText = pair(txt.source);
    briefText = pair(txt.brief);
    targetsText = pair(txt.targets);
    assumptionsText = pair(txt.assumptions);
    simPassed = qualifiesDistributed(ch1Distributed, ch1DistributedRep);
    const needTune = cpsOk && !simPassed;
    const focusTeams = needTune && ch1Distributed.teams !== 5;
    const focusTopo = needTune && !focusTeams && ch1Distributed.topology !== "isolated_micro";
    const focusTrace = needTune && !focusTeams && !focusTopo && !ch1Distributed.tracing;
    diagramHtml = distributedDiagram(ch1Distributed, ch1DistributedRep, zh);
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${ch1DistributedRep.requestP99 < 100 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.requestP99))}</small><b>${ch1DistributedRep.requestP99} ms</b></div>
      <div class="metric-card ${ch1DistributedRep.teamDelivery >= 20 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.teamDelivery))}</small><b>${ch1DistributedRep.teamDelivery}/wk</b></div>
      <div class="metric-card ${ch1DistributedRep.mttrMin <= 15 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.mttrMin))}</small><b>${ch1DistributedRep.mttrMin} min</b></div>
      <div class="metric-card ${ch1DistributedRep.couplingRisk === "low" ? "ok" : "bad"}"><small>${html(pair(txt.metrics.couplingRisk))}</small><b>${html(pair(c[ch1DistributedRep.couplingRisk]))}</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        pair(txt.controls.topology),
        "ch1pick-dtopo",
        topologyModes,
        ch1Distributed.topology,
        (v) => pair(txt.controls[`topology_${v}` as keyof typeof txt.controls]),
        (v) => pair(txt.controls[`topology_${v}_info` as keyof typeof txt.controls]),
        focusTopo,
      ) +
      focusWrap(
        `<label>${html(pair(txt.controls.teams))}<select id="ch1-d-teams">${teamSizes
          .map(
            (v) =>
              `<option value="${v}" ${ch1Distributed.teams === v ? "selected" : ""}>${html(
                pair(txt.controls[`teams_${v}` as keyof typeof txt.controls]),
              )}</option>`,
          )
          .join("")}</select></label>`,
        focusTeams,
        pair(c.pointerTune),
      ) +
      focusWrap(
        `<label><input id="ch1-d-tracing" type="checkbox" ${ch1Distributed.tracing ? "checked" : ""}> ${html(pair(txt.controls.tracing))}</label>`,
        focusTrace,
        pair(c.pointerTune),
      ) +
      `<label><input id="ch1-d-fault" type="checkbox" ${ch1Distributed.netFault ? "checked" : ""}> ${html(pair(txt.controls.netFault))}</label>`;
    adviceText =
      ch1Distributed.teams === 1
        ? pair(txt.advice.smallTeamNote)
        : ch1Distributed.topology === "shared_db_micro"
          ? pair(txt.advice.sharedDbBad)
          : ch1Distributed.topology === "serverless"
            ? pair(txt.advice.coldStart)
            : ch1Distributed.topology === "single_node"
              ? pair(txt.advice.needScaleTeams)
              : !ch1Distributed.tracing
                ? pair(txt.advice.needTracing)
                : pair(c.passMission);
  } else {
    const txt = ch1Data.missions.compliance;
    titleText = pair(txt.title);
    sourceText = pair(txt.source);
    briefText = pair(txt.brief);
    targetsText = pair(txt.targets);
    assumptionsText = pair(txt.assumptions);
    simPassed = qualifiesCompliance(ch1Compliance, world.ch1Deployments, ch1ComplianceRep);
    const needTune = cpsOk && !simPassed;
    const focusCol = needTune && ch1Compliance.collection !== "minimal";
    const focusErasure = needTune && !focusCol && ch1Compliance.erasure !== "crypto_shred";
    const focusTtl = needTune && !focusCol && !focusErasure && ch1Compliance.retentionDays > 90;
    diagramHtml = complianceDiagram(
      ch1Compliance,
      ch1ComplianceRep,
      txt.stores as Record<string, string[]>,
      zh,
    );
    metricsHtml = `<div class="metrics-grid">
      <div class="metric-card ${ch1ComplianceRep.erasureCoverage === 100 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.erasureCoverage))}</small><b>${ch1ComplianceRep.erasureCoverage}%</b></div>
      <div class="metric-card ${ch1ComplianceRep.breachExposure <= 30 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.breachExposure))}</small><b>${ch1ComplianceRep.breachExposure}</b></div>
      <div class="metric-card ${ch1ComplianceRep.utilityScore >= 85 ? "ok" : "bad"}"><small>${html(pair(txt.metrics.utilityScore))}</small><b>${ch1ComplianceRep.utilityScore}%</b></div>
    </div>`;
    controlsHtml =
      choiceCards(
        pair(txt.controls.collection),
        "ch1pick-gcol",
        collectionModes,
        ch1Compliance.collection,
        (v) => pair(txt.controls[`collection_${v}` as keyof typeof txt.controls]),
        (v) => pair(txt.controls[`collection_${v}_info` as keyof typeof txt.controls]),
        focusCol,
      ) +
      choiceCards(
        pair(txt.controls.erasure),
        "ch1pick-gerasure",
        erasureModes,
        ch1Compliance.erasure,
        (v) => pair(txt.controls[`erasure_${v}` as keyof typeof txt.controls]),
        (v) => pair(txt.controls[`erasure_${v}_info` as keyof typeof txt.controls]),
        focusErasure,
      ) +
      focusWrap(
        `<label>${html(pair(txt.controls.retentionDays))}<select id="ch1-g-ttl">${retentionOptions
          .map((v) => `<option value="${v}" ${ch1Compliance.retentionDays === v ? "selected" : ""}>${v} d</option>`)
          .join("")}</select></label>`,
        focusTtl,
        pair(c.pointerTune),
      );
    adviceText =
      ch1Compliance.collection !== "minimal"
        ? pair(txt.advice.speculative)
        : ch1ComplianceRep.erasureCoverage < 100
          ? pair(txt.advice.lingering)
          : ch1Compliance.retentionDays > 90
            ? pair(txt.advice.retentionLong)
            : pair(c.passMission);
  }

  const canDeploy = simPassed && cpsOk && docked1;
  const isDeployed = world.ch1Deployments[m] !== null;
  const activeStep: 1 | 2 | 3 = !cpsOk ? 1 : !simPassed ? 2 : 3;
  const guideMsg = !cpsOk
    ? pair(c.guideAnswer).replace("{n}", String(remainingCps))
    : !simPassed
      ? pair(c.guideTune)
      : docked1
        ? pair(c.guideDeploy)
        : pair(c.guideReturn);
  const banner = nextStepBanner(activeStep, cpsOk, simPassed, isDeployed, guideMsg);
  const finalAdvice = !cpsOk
    ? pair(c.completeCheckpoints)
    : simPassed && !docked1
      ? pair(c.previewMission)
      : adviceText;
  const histRows = ch1History[m];
  const compareHtml = histRows.length
    ? `<table><thead><tr><th>${html(pair(c.configCol))}</th><th>${html(pair(c.statusPass))}</th></tr></thead><tbody>${histRows
        .map(
          (h) =>
            `<tr><td>${html(h.label)}</td><td class="${h.pass ? "feedback" : "warn"}">${html(h.summary)}</td></tr>`,
        )
        .join("")}</tbody></table>`
    : html(pair(c.compareEmpty));
  const submitHtml =
    simPassed && cpsOk && !docked1
      ? focusWrap(btn("sail-1", html(pair(c.returnToDeploy)), "primary"), true, pair(c.pointerDeploy))
      : focusWrap(
          btn("ch1deploy", html(pair(c.deployMission)), "primary", !canDeploy),
          canDeploy,
          pair(c.pointerDeploy),
        );

  mountMarkup(
    main,
    `<section class="instrument">
    ${btn("ch1source", html(sourceText) + " ↗", "reference")}
    <h1>${html(titleText)}</h1>
    ${readButton(1, anchor)}
    <div class="wb-tabs">${tabsHtml}</div>
    ${banner}
    <p>${html(briefText)}</p>
    <div class="topic-chips"><small class="fine">${html(pair(c.mappedTopics))}:</small> ${topicChips}</div>
    ${renderCheckpoints(m, !cpsOk)}
    <div class="diagram">${diagramHtml}</div>
    ${metricsHtml}
    <div id="controls">${btn("ch1sim", html(pair(c.rerunSim)), "")}</div>
    <details open><summary>${html(targetsText)}</summary><div id="compare">${compareHtml}</div></details>
    <details><summary>${html(pair(c.modelTitle))}</summary><p class="fine">${html(assumptionsText)}</p></details>
  </section><aside>
    ${controlsHtml}
    <hr>
    <b>${html(pair(c.workbenchTitle))}</b>
    <p id="help" class="callout ${simPassed && cpsOk ? "is-ok" : "is-wrong"}"><strong>${
      simPassed && cpsOk ? "✓ " + html(pair(c.statusPass)) : "✗ " + html(pair(c.statusFail))
    }</strong> · ${html(finalAdvice)}</p>
    <div id="submit">${submitHtml}</div>
  </aside>`,
  );
  insertStoryReplayDom(1);
}

function ch6NextTarget(): "policy" | "controls" | "submit" {
  const ok = !!(report && qualifies(report) && world.witnessed && done());
  if (ok) return "submit";
  if (!world.witnessed) return config.policy === "near" ? "controls" : "policy";
  if (!done()) return config.policy === "near" ? "policy" : "controls";
  return "policy";
}

function ch6StepBannerHtml() {
  const c = ch1Data.common;
  const s1 = world.witnessed;
  const s2 = !!(world.witnessed && done() && report && qualifies(report));
  const s3 = world.deployment !== null;
  const target = ch6NextTarget();
  const activeStep: 1 | 2 | 3 = !s1 ? 1 : !s2 ? 2 : 3;
  const docked6 = isDockedAt(world, 6);
  const msg = !s1
    ? target === "policy"
      ? pair(c.ch6GuidePickNear)
      : pair(c.ch6GuideRunStale)
    : !s2
      ? target === "controls"
        ? pair(c.ch6GuideRunTrial)
        : pair(c.ch6GuidePickFix)
      : docked6
        ? pair(c.ch6GuideDeploy)
        : pair(c.ch6GuideReturn);
  const pill = (n: 1 | 2 | 3, label: string, isDone: boolean) =>
    `<span class="step-pill ${isDone ? "done" : activeStep === n ? "current" : ""}">${
      isDone ? "✓ " : activeStep === n ? "▶ " : ""
    }${html(label)}</span>`;
  return `<div class="step-guide" role="status" aria-live="polite">
    <div class="step-rail">
      ${pill(1, pair(c.ch6Step1), s1)}
      <span class="step-arrow" aria-hidden="true">→</span>
      ${pill(2, pair(c.ch6Step2), s2)}
      <span class="step-arrow" aria-hidden="true">→</span>
      ${pill(3, pair(c.ch6Step3), s3)}
    </div>
    <div class="step-prompt">
      <span><strong class="step-tag">${html(pair(c.nextStepTag))}</strong> ${html(msg)}</span>
      ${btn("wbFocusNext", html(pair(c.jumpNext)), "jump-btn")}
    </div>
  </div>`;
}

function renderCh2Workbench() {
  mountMarkup(
    main,
    renderCh2WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(2);
}

function renderCh3Workbench() {
  mountMarkup(
    main,
    renderCh3WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(3);
}

function renderCh4Workbench() {
  mountMarkup(
    main,
    renderCh4WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(4);
}

function renderCh5Workbench() {
  mountMarkup(
    main,
    renderCh5WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(5);
}

function renderCh6ExtraWorkbench() {
  mountMarkup(
    main,
    renderCh6ExtraWorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
}

function renderCh7Workbench() {
  mountMarkup(
    main,
    renderCh7WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(7);
}

function renderCh8Workbench() {
  mountMarkup(
    main,
    renderCh8WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(8);
}

function renderCh9Workbench() {
  mountMarkup(
    main,
    renderCh9WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(9);
}

function renderCh10Workbench() {
  mountMarkup(
    main,
    renderCh10WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(10);
}

function renderCh11Workbench() {
  mountMarkup(
    main,
    renderCh11WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(11);
}

function renderCh12Workbench() {
  mountMarkup(
    main,
    renderCh12WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(12);
}

function renderCh13Workbench() {
  mountMarkup(
    main,
    renderCh13WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(13);
}

function renderCh14Workbench() {
  mountMarkup(
    main,
    renderCh14WorkbenchHtml({
      world,
      zh: isZh(),
      entries,
      readButton,
      renderCheckpointGroup,
      choiceCards,
      focusWrap,
      nextStepBanner,
    }),
  );
  insertStoryReplayDom(14);
}

function timeline() {
  const frame = frames[cursor];
  const positions = { C: 74, L: 270, A: 466, B: 662 };
  const lanes = ["C", "L", "A", "B"] as const;
  const nodes = lanes
    .map((n) => {
      const disabled = n === "B" && !config.second;
      return `<g transform="translate(${positions[n]},0)" opacity="${disabled ? 0.45 : 1}">
      <rect x="-70" y="2" width="140" height="58" rx="12" fill="${frame?.to === n ? "#f6b54b" : "#134f54"}"/>
      <text y="25" fill="${frame?.to === n ? "#163b3b" : "white"}">${t(n)}</text>
      <text y="47" fill="${frame?.to === n ? "#163b3b" : "#ffe1ac"}">${disabled ? t("off") : "LSN " + (frame?.lsn[n] ?? 40)}</text>
      <path d="M0 60V375" stroke="#96b5aa" stroke-dasharray="5 5"/></g>`;
    })
    .join("");
  const arrows = frames
    .slice(0, cursor + 1)
    .map((f, i) => {
      const x = positions[f.from],
        end = positions[f.to],
        y = 92 + i * 37;
      const color = f.event === "stale" ? "#be472c" : i === cursor ? "#007369" : "#465f62";
      const path = x === end ? `M${x} ${y - 15} h38 v15 h-38` : `M${x} ${y}H${end}`;
      const label = f.event === "fresh" ? "LSN 41" : f.event === "stale" ? "LSN 40" : t(f.event);
      return `<g fill="${color}"><path d="${path}" stroke="${color}" stroke-width="2" fill="none"/>
      <path d="M${end} ${y}l${end > x ? -9 : 9} -5v10Z"/>
      <text x="${x === end ? x + 112 : (x + end) / 2}" y="${y - 7}">${f.time} ms · ${label}</text></g>`;
    })
    .join("");
  const compactNodes = lanes
    .map((n) => {
      const value = n === "B" && !config.second ? t("off") : "LSN " + (frame?.lsn[n] ?? 40);
      return `<span class="${frame?.to === n ? "current" : ""}">${t(n)}<br>${value}</span>`;
    })
    .join("");
  const events = frames
    .slice(0, cursor + 1)
    .map((f) => {
      const route = f.from === f.to ? t(f.from) : t(f.from) + " → " + t(f.to);
      const label = f.event === "fresh" ? "LSN 41" : f.event === "stale" ? "LSN 40" : t(f.event);
      return `<li><time>${f.time} ms</time><span>${route}</span><b>${label}</b></li>`;
    })
    .join("");
  const c1 = ch1Data.common;
  const focusTarget = ch6NextTarget();
  const guideHost = document.getElementById("ch6guide");
  if (guideHost) guideHost.innerHTML = ch6StepBannerHtml();
  const policyHost = document.getElementById("ch6policies");
  if (policyHost) {
    policyHost.innerHTML = choiceCards(
      t("policy"),
      "ch6pick",
      policies,
      config.policy,
      (p) => t(p),
      (p) => t(`${p}Info`),
      focusTarget === "policy",
    );
  }
  el("timeline").innerHTML =
    `<svg viewBox="0 0 744 380" role="img" aria-label="${t("log")}">${nodes + arrows}</svg>
     <div class="compact"><div>${compactNodes}</div><ol>${events}</ol></div>`;
  const response = frames.slice(0, cursor + 1).find((f) => f.event === "fresh" || f.event === "stale");
  el("narration").textContent = frame ? frame.time + " ms · " + t(explanations[frame.event]) : t("simStart");
  el("result").textContent = t(response?.event ?? "status");
  el("result").className = response?.event === "stale" ? "warn" : "";
  const controlsInner =
    action("back", "", cursor < 0) +
    btn("run", t(running ? "pause" : done() ? "replay" : "run"), "primary") +
    action("step", "", done()) +
    action("finish", "", done()) +
    action("reset");
  const ctrlWrap = document.getElementById("ch6controlsWrap");
  if (ctrlWrap) {
    ctrlWrap.className = focusTarget === "controls" ? "next-focus next-inline" : "";
    ctrlWrap.innerHTML =
      (focusTarget === "controls" ? `<span class="pointer-badge">${html(pair(c1.pointerRun))}</span>` : "") +
      `<div id="controls">${controlsInner}</div>`;
  } else {
    el("controls").innerHTML = controlsInner;
  }
  el("compare").innerHTML = history.length
    ? `<table><thead><tr><th>${t("policy")}</th><th>${t("stales")}</th><th>P99</th><th>${t("leader")}</th></tr></thead>
    <tbody>${history
      .map(
        ({
          config: c,
          result: r,
        }) => `<tr><td>${t(c.policy)} · ${c.lag} ms · ${c.second ? "A+B" : "A"}${c.storm ? " +300" : ""}</td>
      <td class="${r.failures ? "warn" : ""}">${r.failures}</td><td class="${r.p99 >= 100 ? "warn" : ""}">${r.p99} ms</td>
      <td class="${r.leaderPercent > 50 ? "warn" : ""}">${r.leaderPercent}%</td></tr>`,
      )
      .join("")}</tbody></table>`
    : t("trial");
  if (report) (el("measures") as HTMLDetailsElement).open = true;
  const docked6 = isDockedAt(world, 6);
  const ok = !!(report && qualifies(report) && world.witnessed && done());
  const advice = !world.witnessed
    ? "hint"
    : !report
      ? "solve"
      : report.failures
        ? "oldReads"
        : report.p99 >= 100
          ? "tooSlow"
          : report.leaderPercent > 50
            ? "overloaded"
            : config.policy === "wait"
              ? "passWait"
              : "passRoute";
  el("help").className = report ? (ok ? "callout is-ok" : "callout is-wrong") : "";
  el("help").textContent = t(advice) + (ok ? " " + t(docked6 ? "pass" : "preview") : "");
  const submitBtn = ok && !docked6 ? action("sail", "primary") : action("deploy", "primary", !ok);
  el("submit").innerHTML = focusWrap(submitBtn, focusTarget === "submit", pair(c1.pointerDeploy));
  refreshReplicationLearning();
  if (world.witnessed && !el("ch6scenarios").hasChildNodes()) refreshReplicationScenarios();
}

function refreshReplicationLearning() {
  const host = el("ch6learning");
  const reveal = shouldRevealReplicationLesson(world.witnessed, ch6TriedAlternative, ch6StudyFirst, world.deployment !== null);
  // Keep active lesson controls stable while stepping or receiving worker results.
  if (host.dataset.revealed === String(reveal)) return;
  host.dataset.revealed = String(reveal);
  const c = ch1Data.common;
  host.innerHTML = reveal
    ? renderCheckpointGroup(ch6Checkpoints, pair(c.ch6QuizTitle), pair(c.ch6QuizHint))
    : `<div class="primer"><p>${isZh()
      ? "先重现旧读，再选择另一种策略完成一次模拟。观察结果之后，解锁原理讲解和概念核验。"
      : "Witness a stale read, then finish a run with a different policy. The lesson and concept checks unlock after you observe the results."}</p>
      </div>`;
}

function refreshReplicationScenarios() {
  const host = el("ch6scenarios");
  // Optional challenges become available once a stale read has been witnessed.
  host.innerHTML = world.witnessed
    ? renderReplicationChallenges(ch6Scenario, ch6ScenarioTrials, isZh(), p => t(p))
    : "";
}

function laboratory() {
  main.innerHTML = `<section class="instrument">
    ${btn("source", t("source") + " ↗", "reference")}
    <h1>${t("topic")} <small>${isZh() ? labels.topic[0] : t("mission")}</small></h1>
    ${action("restart", "reference")} ${readButton(6, topic)}
    ${ch6TabsHtml(world, isZh())}
    <div id="ch6guide"></div>
    <p class="fine">${t("progressNote")}</p>
    ${btn("ch6StudyFirst", isZh() ? "查看原理与概念核验（可提前学习）" : "Principle & concept checks (study anytime)", "reference")}
    <div id="timeline"></div>
    <p class="feedback" id="narration" aria-live="polite"></p>
    <strong id="result" aria-live="polite"></strong><div id="ch6controlsWrap"><div id="controls"></div></div>
    <details id="measures"><summary>${t("goals")}</summary><p class="fine">${t("latency")}</p></details><div id="compare"></div>
    <details><summary>${t("model")}</summary>${t("details")}</details>
    <div id="ch6learning"></div>
    <div id="ch6scenarios"></div>
    </section><aside>
      <div id="ch6policies"></div>
      <label>${t("lag")} <output id="ms">${config.lag}</output> ms
        <input type="range" id="lag" min="20" max="300" step="10" value="${config.lag}"></label>
      <label><input id="second" type="checkbox" ${config.second ? "checked" : ""}> ${t("second")}</label>
      <label><input id="storm" type="checkbox" ${config.storm ? "checked" : ""}> ${t("storm")}</label>
      <hr><b>${t("test")}</b><p id="help"></p><div id="submit"></div></aside>`;
  timeline();
}

function render() {
  document.documentElement.lang = isZh() ? "zh-CN" : "en";
  document.title = t("title") + " · DDIA";
  navigation();
  const tourCh = harborTourChapter();
  const prefTour = view === "map" && isPrefaceTourActive();
  el("panel").className = (view === "review" || view === "expedition") ? "book" : tourCh || prefTour ? "port tour" : view;
  if (view === "book") {
    main.innerHTML = `<section class="guide">${bookInfo()}${readerTools()}<h1>${t("chapters")}</h1><p>${t("coverage")}</p>
      <input type="search" id="search" placeholder="${t("search")}" aria-label="${t("search")}">
      <div class="wb-tabs guide-filters" role="group" aria-label="${t("book")}">
        ${btn("gfilter-all", t("filterAll"), guideFilter === "all" ? "active" : "")}
        ${btn("gfilter-playable", t("filterPlayable"), guideFilter === "playable" ? "active" : "")}
        ${btn("gfilter-unmastered", t("filterUnmastered"), guideFilter === "unmastered" ? "active" : "")}
      </div>
      <div id="entries"></div></section>`;
    guide();
  } else if (view === "expedition") {
    main.innerHTML = `<div class="wb-tabs expedition-tabs">${btn("openMuseum",isZh()?"知识宝物":"Relic museum",expeditionTab==="museum"?"active":"")}${btn("openCampaign",isZh()?"海域挑战":"Regional expeditions",expeditionTab==="campaign"?"active":"")}</div>`+
      (expeditionTab==="museum"?renderMuseum(world,expeditionInspect,isZh()):renderCampaign(world,expeditionRoute,expeditionMode,expeditionShown,expeditionInspect,isZh(),expeditionForecasts));
  } else if (view === "review") {
    const chTitles: Record<number, string> = {};
    for (const ch of chapters) chTitles[ch[0]] = ch[isZh() ? 4 : 3];
    const tab = getReviewHubTab();
    const inner =
      tab === "exam"
        ? renderExamHtml(world, isZh(), readButton)
        : tab === "dashboard"
          ? renderDashboardHtml(world, isZh(), chTitles)
          : tab === "handbook"
            ? renderHandbookHtml(world, isZh(), chTitles)
            : renderReviewHtml(world, isZh(), readButton);
    main.innerHTML = renderReviewShellHtml(isZh(), inner, world.missedCheckpoints.length);
  } else if (view === "lab") {
    const activeStory = getActiveStoryChapter();
    if (activeStory && activeStory === labChapter) {
      renderHarborStoryView(activeStory);
    } else if (labChapter === 1) renderCh1Workbench();
    else if (labChapter === 2) renderCh2Workbench();
    else if (labChapter === 3) renderCh3Workbench();
    else if (labChapter === 4) renderCh4Workbench();
    else if (labChapter === 5) renderCh5Workbench();
    else if (labChapter === 7) renderCh7Workbench();
    else if (labChapter === 8) renderCh8Workbench();
    else if (labChapter === 9) renderCh9Workbench();
    else if (labChapter === 10) renderCh10Workbench();
    else if (labChapter === 11) renderCh11Workbench();
    else if (labChapter === 12) renderCh12Workbench();
    else if (labChapter === 13) renderCh13Workbench();
    else if (labChapter === 14) renderCh14Workbench();
    else if (ch6Tab !== "ryw") renderCh6ExtraWorkbench();
    else if (guided) lesson();
    else laboratory();
  } else if (prefTour) {
    renderPrefaceTourView();
  } else {
    voyage();
    renderRelicMap();
  }
  insertRelicLink();
  refreshWorld();
}

function reset() {
  clearTimeout(playTimer);
  running = false;
  requestId++;
  report = undefined;
  cursor = -1;
  frames = trace(config).frames;
}

let worker: Worker | undefined;
function receive(id: number, result: Report) {
  if (id !== requestId || !done()) return;
  report = result;
  testedChoices.add(`ch6pick-${config.policy}`);
  if (config.policy !== "near") ch6TriedAlternative = true;
  history = [
    { config: { ...config }, result },
    ...history.filter((h) => JSON.stringify(h.config) !== JSON.stringify(config)),
  ].slice(0, 4);
  if (view === "lab" && labChapter === 6 && ch6Tab === "ryw" && !guided) timeline();
}
function step() {
  clearTimeout(playTimer);
  if (done()) return;
  const frame = frames[++cursor];
  if (frame.event === "stale") {
    world.witnessed = true;
    markExplored(world, [topic]);
    persist();
  }
  if (done()) {
    running = false;
    const id = ++requestId;
    if (worker) worker.postMessage({ id, kind: "ch6", config });
    else receive(id, benchmark(config));
  }
  timeline();
  if (running)
    playTimer = window.setTimeout(() => {
      if (running && view === "lab" && labChapter === 6 && !guided) step();
    }, 2400);
}

function syncCh1FromWorld() {
  ch1Analytics = { ...(world.ch1Deployments.analytics ?? initialAnalytics) };
  ch1Cloud = { ...(world.ch1Deployments.cloud ?? initialCloud) };
  ch1Distributed = { ...(world.ch1Deployments.distributed ?? initialDistributed) };
  ch1Compliance = { ...(world.ch1Deployments.compliance ?? initialCompliance) };
  ch1AnalyticsRep = simulateAnalytics(ch1Analytics);
  ch1CloudRep = simulateCloud(ch1Cloud);
  ch1DistributedRep = simulateDistributed(ch1Distributed);
  ch1ComplianceRep = simulateCompliance(ch1Compliance, world.ch1Deployments);
  ch1TradeFairRep = runTradeFair(world.ch1Deployments);
}

function openCh1Tab(tab: WorkbenchTab) {
  selected = 1;
  labChapter = 1;
  ch1Tab = tab;
  if (tab !== "synthesis") {
    markExplored(world, missionTopics[tab]);
    persist();
  }
  if (tab === "compliance") {
    ch1ComplianceRep = simulateCompliance(ch1Compliance, world.ch1Deployments);
  }
  if (tab === "synthesis") {
    ch1TradeFairRep = runTradeFair(world.ch1Deployments);
  }
  openView("lab");
}

function openCh2Tab(tab: Ch2Tab) {
  selected = 2;
  labChapter = 2;
  setCh2Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch2MissionTopics[tab]);
    persist();
  }
  runCh2Simulation(tab, world, isZh());
  openView("lab");
}

function openCh3Tab(tab: Ch3Tab) {
  selected = 3;
  labChapter = 3;
  setCh3Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch3MissionTopics[tab]);
    persist();
  }
  runCh3Simulation(tab, world, isZh());
  openView("lab");
}

function openCh4Tab(tab: Ch4Tab) {
  selected = 4;
  labChapter = 4;
  setCh4Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch4MissionTopics[tab]);
    persist();
  }
  runCh4Simulation(tab, world, isZh());
  openView("lab");
}

function openCh5Tab(tab: Ch5Tab) {
  selected = 5;
  labChapter = 5;
  setCh5Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch5MissionTopics[tab]);
    persist();
  }
  runCh5Simulation(tab, world, isZh());
  openView("lab");
}

function openCh6Tab(tab: Ch6Tab) {
  selected = 6;
  labChapter = 6;
  setCh6Tab(tab);
  if (tab === "ryw") {
    guided = false;
    markExplored(world, [topic]);
    persist();
  } else if (tab !== "synthesis") {
    markExplored(world, ch6MissionTopics[tab]);
    persist();
    runCh6Simulation(tab, world, isZh());
  } else {
    runCh6Simulation(tab, world, isZh());
  }
  openView("lab");
}

function openCh7Tab(tab: Ch7Tab) {
  selected = 7;
  labChapter = 7;
  setCh7Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch7MissionTopics[tab]);
    persist();
  }
  runCh7Simulation(tab, world, isZh());
  openView("lab");
}

function openCh8Tab(tab: Ch8Tab) {
  selected = 8;
  labChapter = 8;
  setCh8Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch8MissionTopics[tab]);
    persist();
  }
  runCh8Simulation(tab, world, isZh());
  openView("lab");
}

function openCh9Tab(tab: Ch9Tab) {
  selected = 9;
  labChapter = 9;
  setCh9Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch9MissionTopics[tab]);
    persist();
  }
  runCh9Simulation(tab, world, isZh());
  openView("lab");
}

function openCh10Tab(tab: Ch10Tab) {
  selected = 10;
  labChapter = 10;
  setCh10Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch10MissionTopics[tab]);
    persist();
  }
  runCh10Simulation(tab, world, isZh());
  openView("lab");
}

function openCh11Tab(tab: Ch11Tab) {
  selected = 11;
  labChapter = 11;
  setCh11Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch11MissionTopics[tab]);
    persist();
  }
  runCh11Simulation(tab, world, isZh());
  openView("lab");
}

function openCh12Tab(tab: Ch12Tab) {
  selected = 12;
  labChapter = 12;
  setCh12Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch12MissionTopics[tab]);
    persist();
  }
  runCh12Simulation(tab, world, isZh());
  openView("lab");
}

function openCh13Tab(tab: Ch13Tab) {
  selected = 13;
  labChapter = 13;
  setCh13Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch13MissionTopics[tab]);
    persist();
  }
  runCh13Simulation(tab, world, isZh());
  openView("lab");
}

function openCh14Tab(tab: Ch14Tab) {
  selected = 14;
  labChapter = 14;
  setCh14Tab(tab);
  if (tab !== "synthesis") {
    markExplored(world, ch14MissionTopics[tab]);
    persist();
  }
  runCh14Simulation(tab, world, isZh());
  openView("lab");
}

function openView(next: View) {
  if (next !== "expedition") resetExpeditionProgress();
  resetRelicView();
  running = false;
  view = next;
  clearLessonPointHint();
  if (next !== "lab") exitHarborStory();
  if (next !== "map" || selected !== 0) exitPrefaceTour();
  window.scrollTo(0, 0);
  if (view === "lab") {
    if (selected >= 1 && selected <= 14) labChapter = selected as PlayableIsland;
    const activeStory = getActiveStoryChapter();
    if (activeStory && activeStory !== labChapter) exitHarborStory();
    if (labChapter === 6) {
      if (ch6Tab === "ryw") markExplored(world, [topic]);
      else if (ch6Tab !== "synthesis") markExplored(world, ch6MissionTopics[ch6Tab]);
    } else if (labChapter === 14 && ch14Tab !== "synthesis") {
      markExplored(world, ch14MissionTopics[ch14Tab]);
    } else if (labChapter === 13 && ch13Tab !== "synthesis") {
      markExplored(world, ch13MissionTopics[ch13Tab]);
    } else if (labChapter === 12 && ch12Tab !== "synthesis") {
      markExplored(world, ch12MissionTopics[ch12Tab]);
    } else if (labChapter === 11 && ch11Tab !== "synthesis") {
      markExplored(world, ch11MissionTopics[ch11Tab]);
    } else if (labChapter === 10 && ch10Tab !== "synthesis") {
      markExplored(world, ch10MissionTopics[ch10Tab]);
    } else if (labChapter === 9 && ch9Tab !== "synthesis") {
      markExplored(world, ch9MissionTopics[ch9Tab]);
    } else if (labChapter === 8 && ch8Tab !== "synthesis") {
      markExplored(world, ch8MissionTopics[ch8Tab]);
    } else if (labChapter === 7 && ch7Tab !== "synthesis") {
      markExplored(world, ch7MissionTopics[ch7Tab]);
    } else if (labChapter === 5 && ch5Tab !== "synthesis") {
      markExplored(world, ch5MissionTopics[ch5Tab]);
    } else if (labChapter === 4 && ch4Tab !== "synthesis") {
      markExplored(world, ch4MissionTopics[ch4Tab]);
    } else if (labChapter === 3 && ch3Tab !== "synthesis") {
      markExplored(world, ch3MissionTopics[ch3Tab]);
    } else if (labChapter === 2 && ch2Tab !== "synthesis") {
      markExplored(world, ch2MissionTopics[ch2Tab]);
    } else if (labChapter === 1 && ch1Tab !== "synthesis") {
      markExplored(world, missionTopics[ch1Tab]);
    }
    persist();
  }
  if (view === "port") {
    if (selected < 1 || selected > 14) selected = world.location;
    if (!isDockedAt(world, selected as PlayableIsland)) selected = world.location;
    role = "C";
  }
  render();
}

function replaceVoyage(next: typeof world) {
  resetExpeditionProgress(); expeditionTab="museum"; expeditionRoute=0; expeditionMode="charted";
  world = next;
  config = { ...(world.deployment ?? initial) };
  history = [];
  ch6StudyFirst = false;
  ch6TriedAlternative = false;
  ch6Scenario = "small";
  ch6ScenarioTrials = {};
  discoveryExplored.clear();
  studiedChoices.clear();
  testedChoices.clear();
  resetRelicView();
  chapterScenarioIds = {};
  chapterTrials = {};
  selected = world.location;
  labChapter = world.location;
  guided = true;
  stage = 0;
  role = "C";
  ch1Role = "front";
  ch1Tab = "analytics";
  ch1History = { analytics: [], cloud: [], distributed: [], compliance: [] };
  resetCh2History();
  resetCh3History();
  resetCh4History();
  resetCh5History();
  resetCh6History();
  resetCh7History();
  resetCh8History();
  resetCh9History();
  resetCh10History();
  resetCh11History();
  resetCh12History();
  resetCh13History();
  resetCh14History();
  cpFeedback = {};
  feedback = undefined;
  decision = undefined;
  syncCh1FromWorld();
  syncCh2FromWorld(world);
  syncCh3FromWorld(world);
  syncCh4FromWorld(world);
  syncCh5FromWorld(world);
  syncCh6FromWorld(world);
  syncCh7FromWorld(world);
  syncCh8FromWorld(world);
  syncCh9FromWorld(world);
  syncCh10FromWorld(world);
  syncCh11FromWorld(world);
  syncCh12FromWorld(world);
  syncCh13FromWorld(world);
  syncCh14FromWorld(world);
  resetReviewState(world);
  resetExamState();
  resetHandbookState();
  resetAllAnimLabs();
  resetReadLessons();
  resetAllHarborStories();
  reset();
  persist();
  openView("map");
}

document.addEventListener("click", (event) => {
  const button = (event.target as Element).closest("button");
  const key = button?.dataset.action;
  if (!key) return;
  if (key === "expedition" || key === "openMuseum" || key === "openCampaign") {
    if (key!=="expedition") expeditionTab=key==="openMuseum"?"museum":"campaign";
    resetExpeditionProgress(); return openView("expedition");
  }
  if (key.startsWith("expLab-")) {
    const ch=Number(key.slice("expLab-".length));
    if (!relics[ch]) return;
    expeditionTab="campaign"; expeditionRoute=routeForChapter(ch);
    resetExpeditionProgress(); return openView("expedition");
  }
  if (view==="expedition") {
    if (key.startsWith("relicInspect-") || key.startsWith("expInspect-")) {
      const ch=Number(key.split("-")[1]);
      if (!relics[ch] || !foundRelic(world.treasureLog,ch)) return;
      expeditionInspect=expeditionInspect===ch?null:ch; render();
      main.querySelector("#relic-inspection")?.scrollIntoView({block:"nearest"}); return;
    }
    if (key.startsWith("expRoute-")) {
      const id=Number(key.slice("expRoute-".length));
      if (!expeditionRoutes[id]) return;
      expeditionRoute=id; resetExpeditionProgress(); render(); return;
    }
    if (key==="expMode-charted" || key==="expMode-frontier") {
      expeditionMode=key==="expMode-charted"?"charted":"frontier";
      resetExpeditionProgress(); render(); return;
    }
    if (key==="expRestart") { resetExpeditionProgress(); render(); return; }
    if (key.startsWith("expForecast-") && expeditionTab==="campaign") {
      const leg=expeditionRoutes[expeditionRoute].chapters[expeditionShown];
      const f=key.slice("expForecast-".length);
      if (!leg || (f!=="pass"&&f!=="fail"&&f!=="missing")) return;
      if(expeditionForecasts[leg]===f) delete expeditionForecasts[leg]; else expeditionForecasts[leg]=f;
      render(); return;
    }
    if (key==="expNext" && expeditionTab==="campaign") {
      const stages=evaluateExpedition(world,expeditionRoute,expeditionMode);
      if (expeditionShown>=stages.length) return;
      expeditionShown++;
      expeditionInspect=null;
      if (expeditionShown===stages.length && recordExpedition(world,expeditionRoute,expeditionMode)) persist();
      playSfx(expeditionShown===stages.length && expeditionCleared(stages)?"correct":stages[expeditionShown-1].status==="fail"?"wrong":"arrive");
      render(); return;
    }
  }
  if (key.startsWith("relicMap-")) {
    const ch = Number(key.slice("relicMap-".length));
    if (!relics[ch]) return;
    selected = ch;
    openView("map");
    main.querySelector("#treasure-rumor")?.scrollIntoView({block:"start"});
    return;
  }
  if (key === "relicRumor") {
    main.querySelector("#treasure-rumor")?.scrollIntoView({block:"start"});
    return;
  }
  if (key.startsWith("relicClue-")) {
    const [,c,i]=key.split("-");
    const ch=Number(c);
    if (view==="map" && selected===ch && discoverClue(world.treasureLog,ch,Number(i))) {
      persist(); playSfx("click"); render();
      main.querySelector("#treasure-rumor")?.scrollIntoView({block:"nearest"});
    }
    return;
  }
  if (key.startsWith("relicOpen-")) {
    const ch=Number(key.slice("relicOpen-".length));
    if (view!=="map" || selected!==ch || treasureProgress(world.treasureLog,ch).clues!==3) return;
    resetRelicView(); activeRelic=ch;
    const next=treasureProgress(world.treasureLog,ch).solved.findIndex(i=>i<0);
    relicCase=next<0?0:next;
    playSfx("arrive"); render(); return;
  }
  if (key==="relicClose") { resetRelicView(); render(); return; }
  if (key.startsWith("relicLab-")) {
    const ch=Number(key.slice("relicLab-".length));
    if (ch===6) { exitHarborStory(); return openCh6Tab("ryw"); }
    if (isStoryChapter(ch) && chapterChallenges[ch]) return openChapterTab(ch,chapterChallenges[ch].tab);
    return;
  }
  if (activeRelic!==null && view==="map") {
    const s=treasureScenarios(activeRelic);
    if (key.startsWith("relicCase-")) {
      const i=Number(key.slice("relicCase-".length));
      if (!s[i]) return;
      relicCase=i; relicSelection=null; relicTrial=null; render(); return;
    }
    if (key.startsWith("relicPick-")) {
      const i=Number(key.slice("relicPick-".length));
      if (!s[relicCase]?.options[i]) return;
      relicSelection=i; relicTrial=null; render(); return;
    }
    if (key==="relicTest" && relicSelection!==null) {
      const alreadyFound=foundRelic(world.treasureLog,activeRelic);
      relicTrial=testRelic(world.treasureLog,activeRelic,relicCase,relicSelection);
      if (relicTrial) {
        if (relicTrial.passed) persist();
        playSfx(!alreadyFound && foundRelic(world.treasureLog,activeRelic)?"fanfare":relicTrial.passed?"correct":"wrong");
        render();
      }
      return;
    }
  }
  if (key === "discoveryControls") {
    main.querySelector("aside")?.scrollIntoView({ block: "start" });
    return;
  }
  if (key === "discoveryChallenge") {
    main.querySelector("#chapter-challenges")?.scrollIntoView({ block: "start" });
    return;
  }
  if (key === "discoveryStudy") {
    const first=currentDiscoveryIds()[0];
    if(first) studiedChoices.add(first);
    markCurrentExperiment();
    render();
    main.querySelector("#mission-learning")?.scrollIntoView({ block: "start" });
    return;
  }
  if (key.startsWith("chapterScenario-") || key.startsWith("chapterTrial-")) {
    const challenge = chapterChallenges[labChapter];
    if (view !== "lab" || challenge?.tab !== currentMissionTab()) return;
    if (key.startsWith("chapterScenario-")) {
      const id = key.slice("chapterScenario-".length);
      if (!challenge.scenarios.some(s => s.id === id)) return;
      chapterScenarioIds[labChapter] = id;
    } else {
      const s = challenge.scenarios.find(x => x.id === chapterScenarioIds[labChapter]) ?? challenge.scenarios[0];
      const option = s.options.find(o => o.id === key.slice("chapterTrial-".length));
      if (!option) return;
      (chapterTrials[`${labChapter}:${s.id}`] ??= {})[option.id] = option.run();
      markCurrentExperiment();
    }
    // Re-render because a first trial may also reveal the lesson; keep the
    // independent challenge in view even after the layout changes.
    render();
    main.querySelector("#chapter-challenges")?.scrollIntoView({ block: "nearest" });
    return;
  }
  if (/^ch(?:[1-9]|1[0-4])pick-/.test(key) && !button?.classList.contains("chosen")) {
    if (!/^ch6pick-(near|primary|wait|position)$/.test(key)) testedChoices.add(key);
    markCurrentExperiment();
  }
  if (key === "newVoyage") {
    if (confirm(t("confirmNewVoyage"))) replaceVoyage({ ...freshWorld(), language: world.language });
    return;
  }
  if (key === "dismissPreface") {
    world.prefaceSeen = true;
    selected = 1;
    persist();
    return openView("map");
  }
  if (key === "reopenPreface") {
    world.prefaceSeen = true;
    selected = 0;
    persist();
    openView("map");
    return;
  }
  if (key === "bookAccess") return picker.click();
  if (key === "removeBook") {
    void bookCache(null)
      .then(() => {
        reader = undefined;
        render();
      })
      .catch(() => {
        if (el("bookStatus")) el("bookStatus").textContent = t("storeError");
      });
    return;
  }
  if (key === "closeBook") return reading.close();
  if (key.startsWith("read-") && reader) {
    if (running) {
      running = false;
      timeline();
    }
    el("readingClose").textContent = t("close");
    releaseImages = reader(key.slice(5), el("excerpt"));
    reading.showModal();
    reading.scrollTop = 0;
    return;
  }
  if (key.startsWith("role-")) {
    role = key.slice(5) as Role;
    el("role").outerHTML = roleInfo();
    el("markers").innerHTML = harborPins(view === "lab");
    return;
  }
  if (key.startsWith("ch1role-")) {
    ch1Role = key.slice(8) as Ch1Role;
    el("ch1role").outerHTML = ch1RoleInfo();
    el("markers").innerHTML = ledgerHarborPins();
    return;
  }
  if (key.startsWith("ch2role-")) {
    setCh2Role(key.slice(8) as Ch2Role);
    el("ch2role").outerHTML = ch2RoleInfoHtml(isZh());
    el("markers").innerHTML = signalHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch3role-")) {
    setCh3Role(key.slice(8) as Ch3Role);
    el("ch3role").outerHTML = ch3RoleInfoHtml(isZh());
    el("markers").innerHTML = schemaHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch4role-")) {
    setCh4Role(key.slice(8) as Ch4Role);
    el("ch4role").outerHTML = ch4RoleInfoHtml(isZh());
    el("markers").innerHTML = indexHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch5role-")) {
    setCh5Role(key.slice(8) as Ch5Role);
    el("ch5role").outerHTML = ch5RoleInfoHtml(isZh());
    el("markers").innerHTML = codecHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch7role-")) {
    setCh7Role(key.slice(8) as Ch7Role);
    el("ch7role").outerHTML = ch7RoleInfoHtml(isZh());
    el("markers").innerHTML = shardHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch8role-")) {
    setCh8Role(key.slice(8) as Ch8Role);
    el("ch8role").outerHTML = ch8RoleInfoHtml(isZh());
    el("markers").innerHTML = isolationHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch9role-")) {
    setCh9Role(key.slice(8) as Ch9Role);
    el("ch9role").outerHTML = ch9RoleInfoHtml(isZh());
    el("markers").innerHTML = faultHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch10role-")) {
    setCh10Role(key.slice(9) as Ch10Role);
    el("ch10role").outerHTML = ch10RoleInfoHtml(isZh());
    el("markers").innerHTML = quorumHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch11role-")) {
    setCh11Role(key.slice(9) as Ch11Role);
    el("ch11role").outerHTML = ch11RoleInfoHtml(isZh());
    el("markers").innerHTML = batchHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch12role-")) {
    setCh12Role(key.slice(9) as Ch12Role);
    el("ch12role").outerHTML = ch12RoleInfoHtml(isZh());
    el("markers").innerHTML = streamHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch13role-")) {
    setCh13Role(key.slice(9) as Ch13Role);
    el("ch13role").outerHTML = ch13RoleInfoHtml(isZh());
    el("markers").innerHTML = dataflowHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("ch14role-")) {
    setCh14Role(key.slice(9) as Ch14Role);
    el("ch14role").outerHTML = ch14RoleInfoHtml(isZh());
    el("markers").innerHTML = ethicsHarborPins(world, isZh());
    return;
  }
  if (key.startsWith("gfilter-")) {
    guideFilter = key.slice(8) as GuideFilter;
    const searchEl = document.getElementById("search") as HTMLInputElement | null;
    const q = searchEl?.value ?? "";
    const host = document.querySelector(".guide-filters");
    if (host) {
      host.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b.dataset.action === key);
      });
    }
    guide(q);
    return;
  }
  if (key.startsWith("qjump-")) {
    const n = Number(key.slice(6));
    decision = undefined;
    selected = n;
    if (n === 0) {
      world.prefaceSeen = true;
      persist();
      return openView("map");
    }
    if (n <= 14 && (view === "lab" || view === "port")) {
      exitHarborStory();
      if (n === 1) return openCh1Tab(ch1Tab);
      if (n === 2) return openCh2Tab(ch2Tab);
      if (n === 3) return openCh3Tab(ch3Tab);
      if (n === 4) return openCh4Tab(ch4Tab);
      if (n === 5) return openCh5Tab(ch5Tab);
      if (n === 6) return openCh6Tab(ch6Tab);
      if (n === 7) return openCh7Tab(ch7Tab);
      if (n === 8) return openCh8Tab(ch8Tab);
      if (n === 9) return openCh9Tab(ch9Tab);
      if (n === 10) return openCh10Tab(ch10Tab);
      if (n === 11) return openCh11Tab(ch11Tab);
      if (n === 12) return openCh12Tab(ch12Tab);
      if (n === 13) return openCh13Tab(ch13Tab);
      return openCh14Tab(ch14Tab);
    }
    return openView("map");
  }
  if (key === "startPrefaceTour") {
    selected = 0;
    world.prefaceSeen = true;
    exitHarborStory();
    startPrefaceTour();
    playSfx("lesson");
    persist();
    return openView("map");
  }
  if (key.startsWith("pfRole-")) {
    if (isPrefaceTourActive()) {
      setPrefaceTourRole(key.slice(7));
      playSfx("click");
      renderPrefaceTourView();
    }
    return;
  }
  if (key === "pfPrev") {
    if (isPrefaceTourActive()) {
      prevPrefaceTourStop();
      playSfx("click");
      renderPrefaceTourView();
    }
    return;
  }
  if (key === "pfNext") {
    if (isPrefaceTourActive()) {
      const res = advancePrefaceTourAction();
      playSfx(res.completedNow ? "arrive" : "click");
      renderPrefaceTourView();
      if (matchMedia("(max-width:950px)").matches) el("panel").scrollIntoView({ block: "start" });
    }
    return;
  }
  if (key.startsWith("pfChoice-")) {
    if (isPrefaceTourActive()) {
      const res = answerPrefaceTourChoice(key.slice(9));
      if (res.completedNow) playSfx("arrive");
      else playSfx(res.outcome === "ok" ? "correct" : "wrong");
      renderPrefaceTourView();
      if (res.advanced && matchMedia("(max-width:950px)").matches) {
        el("panel").scrollIntoView({ block: "start" });
      }
    }
    return;
  }
  if (key === "pfExit") {
    exitPrefaceTour();
    selected = 0;
    playSfx("click");
    return openView("map");
  }
  if (key.startsWith("pfLaunch-")) {
    const dest = key.slice(9);
    exitPrefaceTour();
    playSfx("click");
    if (dest === "story1") {
      selected = 1;
      labChapter = 1;
      startHarborStory(1);
      return openView("lab");
    }
    if (dest === "review") {
      resetReviewState(world);
      return openView("review");
    }
    selected = 1;
    return openView(isDockedAt(world, 1) ? "port" : "map");
  }
  if (key.startsWith("startStory-")) {
    const chNum = Number(key.slice(11));
    if (isStoryChapter(chNum)) {
      selected = chNum;
      labChapter = chNum;
      startHarborStory(chNum);
      playSfx("lesson");
      return openView("lab");
    }
    return;
  }
  if (key.startsWith("hsRole-")) {
    const chNow = getActiveStoryChapter();
    if (chNow) {
      setHarborStoryRole(key.slice(7));
      playSfx("click");
      renderHarborStoryView(chNow);
    }
    return;
  }
  if (key === "hsPrev") {
    const chNow = getActiveStoryChapter();
    if (chNow) {
      prevHarborStoryStop();
      playSfx("click");
      renderHarborStoryView(chNow);
    }
    return;
  }
  if (key === "hsNext") {
    const chNow = getActiveStoryChapter();
    if (chNow) {
      const res = advanceHarborStoryAction();
      if (res.completedNow && res.exploreTopics.length) {
        markExplored(world, res.exploreTopics);
        persist();
        navigation();
        playSfx("arrive");
      } else {
        playSfx("click");
      }
      renderHarborStoryView(chNow);
      if (matchMedia("(max-width:950px)").matches) el("panel").scrollIntoView({ block: "start" });
    }
    return;
  }
  if (key.startsWith("hsChoice-")) {
    const chNow = getActiveStoryChapter();
    if (chNow) {
      const res = answerHarborStoryChoice(key.slice(9));
      if (res.completedNow && res.exploreTopics.length) {
        markExplored(world, res.exploreTopics);
        persist();
        navigation();
        playSfx("arrive");
      } else {
        playSfx(res.outcome === "ok" ? "correct" : "wrong");
      }
      renderHarborStoryView(chNow);
      if (res.advanced && matchMedia("(max-width:950px)").matches) {
        el("panel").scrollIntoView({ block: "start" });
      }
    }
    return;
  }
  if (key.startsWith("hsExit-")) {
    const chNum = Number(key.slice(7));
    if (isStoryChapter(chNum)) {
      playSfx("click");
      return openChapterTab(chNum);
    }
    return;
  }
  if (key.startsWith("hsLaunch-")) {
    const rest = key.slice(9);
    const dash = rest.indexOf("-");
    if (dash > 0) {
      const chNum = Number(rest.slice(0, dash));
      const tab = rest.slice(dash + 1);
      if (isStoryChapter(chNum)) {
        playSfx("click");
        return openChapterTab(chNum, tab);
      }
    }
    return;
  }
  if (key === "openCh1") {
    exitHarborStory();
    return openCh1Tab(ch1Tab);
  }
  if (key === "openCh2") {
    exitHarborStory();
    return openCh2Tab(ch2Tab);
  }
  if (key === "openCh3") {
    exitHarborStory();
    return openCh3Tab(ch3Tab);
  }
  if (key === "openCh4") {
    exitHarborStory();
    return openCh4Tab(ch4Tab);
  }
  if (key === "openCh5") {
    exitHarborStory();
    return openCh5Tab(ch5Tab);
  }
  if (key === "openCh6") {
    exitHarborStory();
    return openCh6Tab(ch6Tab);
  }
  if (key === "openCh7") {
    exitHarborStory();
    return openCh7Tab(ch7Tab);
  }
  if (key === "openCh8") {
    exitHarborStory();
    return openCh8Tab(ch8Tab);
  }
  if (key === "openCh9") {
    exitHarborStory();
    return openCh9Tab(ch9Tab);
  }
  if (key === "openCh10") {
    exitHarborStory();
    return openCh10Tab(ch10Tab);
  }
  if (key === "openCh11") {
    exitHarborStory();
    return openCh11Tab(ch11Tab);
  }
  if (key === "openCh12") {
    exitHarborStory();
    return openCh12Tab(ch12Tab);
  }
  if (key === "openCh13") {
    exitHarborStory();
    return openCh13Tab(ch13Tab);
  }
  if (key === "openCh14") {
    exitHarborStory();
    return openCh14Tab(ch14Tab);
  }
  if (key.startsWith("ch1tab-")) return openCh1Tab(key.slice(7) as WorkbenchTab);
  if (key.startsWith("ch1go-")) return openCh1Tab(key.slice(6) as WorkbenchTab);
  if (key.startsWith("ch2tab-")) return openCh2Tab(key.slice(7) as Ch2Tab);
  if (key.startsWith("ch2go-")) return openCh2Tab(key.slice(6) as Ch2Tab);
  if (key.startsWith("ch3tab-")) return openCh3Tab(key.slice(7) as Ch3Tab);
  if (key.startsWith("ch3go-")) return openCh3Tab(key.slice(6) as Ch3Tab);
  if (key.startsWith("ch4tab-")) return openCh4Tab(key.slice(7) as Ch4Tab);
  if (key.startsWith("ch4go-")) return openCh4Tab(key.slice(6) as Ch4Tab);
  if (key.startsWith("ch5tab-")) return openCh5Tab(key.slice(7) as Ch5Tab);
  if (key.startsWith("ch5go-")) return openCh5Tab(key.slice(6) as Ch5Tab);
  if (key.startsWith("ch6tab-")) return openCh6Tab(key.slice(7) as Ch6Tab);
  if (key.startsWith("ch6go-")) return openCh6Tab(key.slice(6) as Ch6Tab);
  if (key.startsWith("ch7tab-")) return openCh7Tab(key.slice(7) as Ch7Tab);
  if (key.startsWith("ch7go-")) return openCh7Tab(key.slice(6) as Ch7Tab);
  if (key.startsWith("ch8tab-")) return openCh8Tab(key.slice(7) as Ch8Tab);
  if (key.startsWith("ch8go-")) return openCh8Tab(key.slice(6) as Ch8Tab);
  if (key.startsWith("ch9tab-")) return openCh9Tab(key.slice(7) as Ch9Tab);
  if (key.startsWith("ch9go-")) return openCh9Tab(key.slice(6) as Ch9Tab);
  if (key.startsWith("ch10tab-")) return openCh10Tab(key.slice(8) as Ch10Tab);
  if (key.startsWith("ch10go-")) return openCh10Tab(key.slice(7) as Ch10Tab);
  if (key.startsWith("ch11tab-")) return openCh11Tab(key.slice(8) as Ch11Tab);
  if (key.startsWith("ch11go-")) return openCh11Tab(key.slice(7) as Ch11Tab);
  if (key.startsWith("ch12tab-")) return openCh12Tab(key.slice(8) as Ch12Tab);
  if (key.startsWith("ch12go-")) return openCh12Tab(key.slice(7) as Ch12Tab);
  if (key.startsWith("ch13tab-")) return openCh13Tab(key.slice(8) as Ch13Tab);
  if (key.startsWith("ch13go-")) return openCh13Tab(key.slice(7) as Ch13Tab);
  if (key.startsWith("ch14tab-")) return openCh14Tab(key.slice(8) as Ch14Tab);
  if (key.startsWith("ch14go-")) return openCh14Tab(key.slice(7) as Ch14Tab);
  if (key === "ch1source") {
    selected = 1;
    const anchor = ch1AnchorForTab(ch1Tab);
    openView("book");
    el("ch1-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch2source") {
    selected = 2;
    const anchor = ch2AnchorForTab(ch2Tab);
    openView("book");
    el("ch2-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch3source") {
    selected = 3;
    const anchor = ch3AnchorForTab(ch3Tab);
    openView("book");
    el("ch3-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch4source") {
    selected = 4;
    const anchor = ch4AnchorForTab(ch4Tab);
    openView("book");
    el("ch4-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch5source") {
    selected = 5;
    const anchor = ch5AnchorForTab(ch5Tab);
    openView("book");
    el("ch5-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch6source") {
    selected = 6;
    const anchor = ch6AnchorForTab(ch6Tab);
    openView("book");
    el("ch6-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch7source") {
    selected = 7;
    const anchor = ch7AnchorForTab(ch7Tab);
    openView("book");
    el("ch7-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch8source") {
    selected = 8;
    const anchor = ch8AnchorForTab(ch8Tab);
    openView("book");
    el("ch8-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch9source") {
    selected = 9;
    const anchor = ch9AnchorForTab(ch9Tab);
    openView("book");
    el("ch9-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch10source") {
    selected = 10;
    const anchor = ch10AnchorForTab(ch10Tab);
    openView("book");
    el("ch10-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch11source") {
    selected = 11;
    const anchor = ch11AnchorForTab(ch11Tab);
    openView("book");
    el("ch11-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch12source") {
    selected = 12;
    const anchor = ch12AnchorForTab(ch12Tab);
    openView("book");
    el("ch12-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch13source") {
    selected = 13;
    const anchor = ch13AnchorForTab(ch13Tab);
    openView("book");
    el("ch13-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch14source") {
    selected = 14;
    const anchor = ch14AnchorForTab(ch14Tab);
    openView("book");
    el("ch14-" + anchor)?.scrollIntoView({ block: "center" });
    return;
  }
  if (key === "ch1sim") {
    runCh1Simulation(ch1Tab);
    return;
  }
  if (key === "ch2sim") {
    runCh2Simulation(ch2Tab, world, isZh());
    renderCh2Workbench();
    return;
  }
  if (key === "ch3sim") {
    runCh3Simulation(ch3Tab, world, isZh());
    renderCh3Workbench();
    return;
  }
  if (key === "ch4sim") {
    runCh4Simulation(ch4Tab, world, isZh());
    renderCh4Workbench();
    return;
  }
  if (key === "ch5sim") {
    runCh5Simulation(ch5Tab, world, isZh());
    renderCh5Workbench();
    return;
  }
  if (key === "ch6sim") {
    runCh6Simulation(ch6Tab, world, isZh());
    renderCh6ExtraWorkbench();
    return;
  }
  if (key === "ch7sim") {
    runCh7Simulation(ch7Tab, world, isZh());
    renderCh7Workbench();
    return;
  }
  if (key === "ch8sim") {
    runCh8Simulation(ch8Tab, world, isZh());
    renderCh8Workbench();
    return;
  }
  if (key === "ch9sim") {
    runCh9Simulation(ch9Tab, world, isZh());
    renderCh9Workbench();
    return;
  }
  if (key === "ch10sim") {
    runCh10Simulation(ch10Tab, world, isZh());
    renderCh10Workbench();
    return;
  }
  if (key === "ch11sim") {
    runCh11Simulation(ch11Tab, world, isZh());
    renderCh11Workbench();
    return;
  }
  if (key === "ch12sim") {
    runCh12Simulation(ch12Tab, world, isZh());
    renderCh12Workbench();
    return;
  }
  if (key === "ch13sim") {
    runCh13Simulation(ch13Tab, world, isZh());
    renderCh13Workbench();
    return;
  }
  if (key === "ch14sim") {
    runCh14Simulation(ch14Tab, world, isZh());
    renderCh14Workbench();
    return;
  }
  if (key === "wbFocusNext") {
    const target = document.querySelector(".next-focus");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("flash-pulse");
      void (target as HTMLElement).offsetWidth;
      target.classList.add("flash-pulse");
    }
    return;
  }
  if (key === "toggleBgm") {
    cycleBgmLevel();
    navigation();
    return;
  }
  if (key === "toggleSfx") {
    toggleSfx();
    navigation();
    return;
  }
  if (key.startsWith("reviewPoint-")) {
    const rest = key.slice(12);
    const dash = rest.lastIndexOf("-");
    if (dash > 0) {
      const lessonKey = rest.slice(0, dash);
      const pointIdx = Number(rest.slice(dash + 1));
      playSfx("lesson");
      highlightLessonPoint(lessonKey, pointIdx);
      render();
      const target =
        document.querySelector(`#lesson-${lessonKey} [data-point-idx="${pointIdx}"]`) ??
        document.getElementById(`lesson-${lessonKey}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.remove("flash-pulse");
        void (target as HTMLElement).offsetWidth;
        target.classList.add("flash-pulse");
      }
    }
    return;
  }
  if (key.startsWith("lessonRead-")) {
    playSfx("lesson");
    clearLessonPointHint();
    markLessonRead(key.slice(11));
    render();
    document.querySelector(".checkpoints")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }
  if (key.startsWith("cp-")) {
    const [, id, choiceStr] = key.split("-");
    const choice = Number(choiceStr);
    const prevCleared = finishedChapters(world).length;
    const ok = recordCheckpoint(world, id, choice);
    cpFeedback[id] = { choice, ok };
    if (ok) {
      clearLessonPointHint(id);
      playSfx(finishedChapters(world).length > prevCleared ? "fanfare" : "correct");
    } else {
      playSfx("wrong");
      const lessonKey = cpToLessonKey.get(id);
      if (lessonKey) {
        highlightLessonPoint(lessonKey, pointIndexForCheckpoint(id), id);
      }
    }
    persist();
    navigation();
    if (view === "map") {
      voyage();
      refreshWorld();
    } else if (view === "lab" && labChapter === 1) renderCh1Workbench();
    else if (view === "lab" && labChapter === 2) renderCh2Workbench();
    else if (view === "lab" && labChapter === 3) renderCh3Workbench();
    else if (view === "lab" && labChapter === 4) renderCh4Workbench();
    else if (view === "lab" && labChapter === 5) renderCh5Workbench();
    else if (view === "lab" && labChapter === 7) renderCh7Workbench();
    else if (view === "lab" && labChapter === 8) renderCh8Workbench();
    else if (view === "lab" && labChapter === 9) renderCh9Workbench();
    else if (view === "lab" && labChapter === 10) renderCh10Workbench();
    else if (view === "lab" && labChapter === 11) renderCh11Workbench();
    else if (view === "lab" && labChapter === 12) renderCh12Workbench();
    else if (view === "lab" && labChapter === 13) renderCh13Workbench();
    else if (view === "lab" && labChapter === 14) renderCh14Workbench();
    else if (view === "lab" && labChapter === 6) {
      if (ch6Tab === "ryw") laboratory();
      else renderCh6ExtraWorkbench();
    }
    return;
  }
  if (key.startsWith("ch1pick-")) {
    const [, group, val] = key.split("-");
    if (group === "amode") ch1Analytics.mode = val as AnalyticsMode;
    else if (group === "chost") ch1Cloud.hosting = val as HostingMode;
    else if (group === "dtopo") ch1Distributed.topology = val as TopologyMode;
    else if (group === "gcol") ch1Compliance.collection = val as CollectionMode;
    else if (group === "gerasure") ch1Compliance.erasure = val as ErasureMode;
    runCh1Simulation(ch1Tab);
    return;
  }
  if (key.startsWith("ch2pick-")) {
    const [, group, val] = key.split("-");
    handleCh2Pick(group, val, world, isZh());
    renderCh2Workbench();
    return;
  }
  if (key === "ch2deploy") {
    if (deployCurrentCh2(world)) {
      playSfx("deploy");
      persist();
      return openCh2Tab(ch2Tab);
    }
    return;
  }
  if (key === "ch2certify") {
    if (certifyCurrentCh2(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh2Workbench();
    return;
  }
  if (key.startsWith("ch3pick-")) {
    const [, group, val] = key.split("-");
    handleCh3Pick(group, val, world, isZh());
    renderCh3Workbench();
    return;
  }
  if (key === "ch3deploy") {
    if (deployCurrentCh3(world)) {
      playSfx("deploy");
      persist();
      return openCh3Tab(ch3Tab);
    }
    return;
  }
  if (key === "ch3certify") {
    if (certifyCurrentCh3(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh3Workbench();
    return;
  }
  if (key.startsWith("ch4pick-")) {
    const [, group, val] = key.split("-");
    handleCh4Pick(group, val, world, isZh());
    renderCh4Workbench();
    return;
  }
  if (key === "ch4deploy") {
    if (deployCurrentCh4(world)) {
      playSfx("deploy");
      persist();
      return openCh4Tab(ch4Tab);
    }
    return;
  }
  if (key === "ch4certify") {
    if (certifyCurrentCh4(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh4Workbench();
    return;
  }
  if (key.startsWith("ch5pick-")) {
    const [, group, val] = key.split("-");
    handleCh5Pick(group, val, world, isZh());
    renderCh5Workbench();
    return;
  }
  if (key === "ch5deploy") {
    if (deployCurrentCh5(world)) {
      playSfx("deploy");
      persist();
      return openCh5Tab(ch5Tab);
    }
    return;
  }
  if (key === "ch5certify") {
    if (certifyCurrentCh5(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh5Workbench();
    return;
  }
  if (key.startsWith("ch6xpick-")) {
    const [, group, val] = key.split("-");
    handleCh6Pick(group, val, world, isZh());
    renderCh6ExtraWorkbench();
    return;
  }
  if (key === "ch6deploy") {
    if (deployCurrentCh6Extra(world)) {
      playSfx("deploy");
      persist();
      return openCh6Tab(ch6Tab);
    }
    return;
  }
  if (key === "ch6certify") {
    if (certifyCurrentCh6(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh6ExtraWorkbench();
    return;
  }
  if (key.startsWith("ch7pick-")) {
    const [, group, val] = key.split("-");
    handleCh7Pick(group, val, world, isZh());
    renderCh7Workbench();
    return;
  }
  if (key === "ch7deploy") {
    if (deployCurrentCh7(world)) {
      playSfx("deploy");
      persist();
      return openCh7Tab(ch7Tab);
    }
    return;
  }
  if (key === "ch7certify") {
    if (certifyCurrentCh7(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh7Workbench();
    return;
  }
  if (key.startsWith("ch8pick-")) {
    const [, group, val] = key.split("-");
    handleCh8Pick(group, val, world, isZh());
    renderCh8Workbench();
    return;
  }
  if (key === "ch8deploy") {
    if (deployCurrentCh8(world)) {
      playSfx("deploy");
      persist();
      return openCh8Tab(ch8Tab);
    }
    return;
  }
  if (key === "ch8certify") {
    if (certifyCurrentCh8(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh8Workbench();
    return;
  }
  if (key.startsWith("ch9pick-")) {
    const [, group, val] = key.split("-");
    handleCh9Pick(group, val, world, isZh());
    renderCh9Workbench();
    return;
  }
  if (key === "ch9deploy") {
    if (deployCurrentCh9(world)) {
      playSfx("deploy");
      persist();
      return openCh9Tab(ch9Tab);
    }
    return;
  }
  if (key === "ch9certify") {
    if (certifyCurrentCh9(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh9Workbench();
    return;
  }
  if (key.startsWith("ch10pick-")) {
    const [, group, val] = key.split("-");
    handleCh10Pick(group, val, world, isZh());
    renderCh10Workbench();
    return;
  }
  if (key === "ch10deploy") {
    if (deployCurrentCh10(world)) {
      playSfx("deploy");
      persist();
      return openCh10Tab(ch10Tab);
    }
    return;
  }
  if (key === "ch10certify") {
    if (certifyCurrentCh10(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh10Workbench();
    return;
  }
  if (key.startsWith("ch11pick-")) {
    const [, group, val] = key.split("-");
    handleCh11Pick(group, val, world, isZh());
    renderCh11Workbench();
    return;
  }
  if (key === "ch11deploy") {
    if (deployCurrentCh11(world)) {
      playSfx("deploy");
      persist();
      return openCh11Tab(ch11Tab);
    }
    return;
  }
  if (key === "ch11certify") {
    if (certifyCurrentCh11(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh11Workbench();
    return;
  }
  if (key.startsWith("ch12pick-")) {
    const [, group, val] = key.split("-");
    handleCh12Pick(group, val, world, isZh());
    renderCh12Workbench();
    return;
  }
  if (key === "ch12deploy") {
    if (deployCurrentCh12(world)) {
      playSfx("deploy");
      persist();
      return openCh12Tab(ch12Tab);
    }
    return;
  }
  if (key === "ch12certify") {
    if (certifyCurrentCh12(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh12Workbench();
    return;
  }
  if (key.startsWith("ch13pick-")) {
    const [, group, val] = key.split("-");
    handleCh13Pick(group, val, world, isZh());
    renderCh13Workbench();
    return;
  }
  if (key === "ch13deploy") {
    if (deployCurrentCh13(world)) {
      playSfx("deploy");
      persist();
      return openCh13Tab(ch13Tab);
    }
    return;
  }
  if (key === "ch13certify") {
    if (certifyCurrentCh13(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh13Workbench();
    return;
  }
  if (key.startsWith("ch14pick-")) {
    const [, group, val] = key.split("-");
    handleCh14Pick(group, val, world, isZh());
    renderCh14Workbench();
    return;
  }
  if (key === "ch14deploy") {
    if (deployCurrentCh14(world)) {
      playSfx("deploy");
      persist();
      return openCh14Tab(ch14Tab);
    }
    return;
  }
  if (key === "ch14certify") {
    if (certifyCurrentCh14(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh14Workbench();
    return;
  }
  if (key === "ch6StudyFirst") {
    ch6StudyFirst = true;
    refreshReplicationLearning();
    el("ch6learning").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (key.startsWith("ch6scenario-")) {
    const id = key.slice("ch6scenario-".length) as ReplicationScenarioId;
    if (Object.prototype.hasOwnProperty.call(replicationScenarios, id)) {
      ch6Scenario = id;
      refreshReplicationScenarios();
    }
    return;
  }
  if (key.startsWith("ch6scenarioTry-")) {
    const policy = key.slice("ch6scenarioTry-".length) as Policy;
    if (policies.includes(policy)) {
      const trial = evaluateReplicationScenario(ch6Scenario, policy);
      (ch6ScenarioTrials[ch6Scenario] ??= {})[policy] = trial.report;
      refreshReplicationScenarios();
    }
    return;
  }
  if (key.startsWith("ch6pick-")) {
    config.policy = key.slice(8) as Policy;
    reset();
    laboratory();
    return;
  }
  if (key === "ch1deploy" && ch1Tab !== "synthesis") {
    const payload =
      ch1Tab === "analytics"
        ? ({ mission: "analytics", config: ch1Analytics } as const)
        : ch1Tab === "cloud"
          ? ({ mission: "cloud", config: ch1Cloud } as const)
          : ch1Tab === "distributed"
            ? ({ mission: "distributed", config: ch1Distributed } as const)
            : ({ mission: "compliance", config: ch1Compliance } as const);
    if (deployCh1(world, payload)) {
      playSfx("deploy");
      ch1ComplianceRep = simulateCompliance(ch1Compliance, world.ch1Deployments);
      ch1TradeFairRep = runTradeFair(world.ch1Deployments);
      persist();
      const idx = missions.indexOf(ch1Tab);
      if (idx >= 0 && idx < missions.length - 1) {
        return openCh1Tab(missions[idx + 1]);
      }
      return openCh1Tab("synthesis");
    }
    return;
  }
  if (key === "ch1certify") {
    ch1TradeFairRep = runTradeFair(world.ch1Deployments);
    if (completeCh1Synthesis(world)) {
      playSfx("fanfare");
      persist();
      return openView("port");
    }
    renderCh1Workbench();
    return;
  }
  if (key === "lab6") {
    selected = 6;
    labChapter = 6;
    setCh6Tab("ryw");
    return openView("lab");
  }
  if (key === "restart" || key === "enter") {
    selected = 6;
    labChapter = 6;
    setCh6Tab("ryw");
    guided = true;
    stage = 0;
    role = "C";
    feedback = undefined;
    feedbackKind = "ok";
    lessonWrongPicks = [];
    decision = undefined;
    return openView("lab");
  }
  if (key.startsWith("decision-")) {
    decision = Number(key.slice(-1));
    recordIslandDecision(world, selected, decision);
    persist();
    voyage();
    navigation();
    refreshWorld();
    return;
  }
  if (key === "previous" && stage > 0) return progressLesson(stage - 1);
  if (key === stops[stage].next) return progressLesson(stage + 1);
  if (key === "canSee" || key === "cannotSee")
    return progressLesson(
      stage + 1,
      key === "cannotSee" ? "correct" : "misread",
      key === "cannotSee" ? "ok" : "wrong",
    );
  if (key === "pickA" || key === "pickL" || key === "pickB") {
    const node = key.slice(-1) as "A" | "B" | "L";
    if (!canServe(stops[stage].frame, node)) return progressLesson(stage, "retryA", "wrong", key);
    if (node === "L") return progressLesson(stage, "retryL", "wrong", key);
    return progressLesson(stage + 1, "correct", "ok");
  }
  if (key === "everyone") return progressLesson(stage, "notEveryone", "wrong", "everyone");
  if (key === "myself") return progressLesson(stage + 1, "correct", "ok");
  if (key === "sandbox" || key.startsWith("trial-")) {
    selected = 6;
    labChapter = 6;
    setCh6Tab("ryw");
    guided = false;
    if (key.startsWith("trial-")) {
      config = { ...initial, policy: key.slice(6) as Policy };
      history = [{ config: { ...initial }, result: benchmark(initial) }];
      reset();
    }
    openView("lab");
    return;
  }
  if (key.startsWith("revHub-")) {
    const tab = key.slice(7) as ReviewHubTab;
    setReviewHubTab(tab);
    render();
    return;
  }
  if (key.startsWith("hbPart-")) {
    setHandbookPart(key.slice(7) as HandbookPart);
    playSfx("click");
    render();
    return;
  }
  if (key === "exportHandbook") {
    const chTitles: Record<number, string> = {};
    for (const ch of chapters) chTitles[ch[0]] = ch[isZh() ? 4 : 3];
    const md = buildFullHandbookMarkdown(isZh(), chTitles);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([md], { type: "text/markdown;charset=utf-8" }));
    link.download = "sea-of-data-handbook.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  }
  if (
    key.startsWith("animPrev-") ||
    key.startsWith("animNext-") ||
    key.startsWith("animReset-") ||
    key.startsWith("animMode-")
  ) {
    let id = "";
    if (key.startsWith("animPrev-")) {
      id = key.slice(9);
      if (isAnimLab(id)) stepAnimLab(id, -1);
    } else if (key.startsWith("animNext-")) {
      id = key.slice(9);
      if (isAnimLab(id)) stepAnimLab(id, 1);
    } else if (key.startsWith("animReset-")) {
      id = key.slice(10);
      if (isAnimLab(id)) resetAnimLab(id);
    } else {
      const rest = key.slice(9);
      const sep = rest.lastIndexOf("-");
      id = rest.slice(0, sep);
      const m = Number(rest.slice(sep + 1)) === 1 ? 1 : 0;
      if (isAnimLab(id)) setAnimLabMode(id, m);
    }
    if (isAnimLab(id)) {
      playSfx("click");
      const node = document.getElementById("anim-" + id);
      if (node) node.outerHTML = renderAnimLabHtml(id, isZh());
      else render();
    }
    return;
  }
  if (key === "openDashboard") {
    setReviewHubTab("dashboard");
    return openView("review");
  }
  if (key.startsWith("dashJump-")) {
    const n = Number(key.slice(9));
    selected = n;
    if (n === 1) return openCh1Tab(ch1Tab);
    if (n === 2) return openCh2Tab(ch2Tab);
    if (n === 3) return openCh3Tab(ch3Tab);
    if (n === 4) return openCh4Tab(ch4Tab);
    if (n === 5) return openCh5Tab(ch5Tab);
    if (n === 6) return openCh6Tab(ch6Tab);
    if (n === 7) return openCh7Tab(ch7Tab);
    if (n === 8) return openCh8Tab(ch8Tab);
    if (n === 9) return openCh9Tab(ch9Tab);
    if (n === 10) return openCh10Tab(ch10Tab);
    if (n === 11) return openCh11Tab(ch11Tab);
    if (n === 12) return openCh12Tab(ch12Tab);
    if (n === 13) return openCh13Tab(ch13Tab);
    return openCh14Tab(ch14Tab);
  }
  if (key === "exportReport") {
    const chTitles: Record<number, string> = {};
    for (const ch of chapters) chTitles[ch[0]] = ch[isZh() ? 4 : 3];
    const md = buildMarkdownReport(world, isZh(), chTitles);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([md], { type: "text/markdown;charset=utf-8" }));
    link.download = "sea-of-data-report.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  }
  if (key.startsWith("examScope-")) {
    setExamScope(key.slice(10) as ExamScope);
    render();
    return;
  }
  if (key === "examNew") {
    startMockExam();
    render();
    return;
  }
  if (key.startsWith("examAns-")) {
    const [, id, choiceStr] = key.split("-");
    answerExamQuestion(id, Number(choiceStr));
    render();
    return;
  }
  if (key === "examSubmit") {
    submitMockExam();
    render();
    return;
  }
  if (key === "examSyncMistakes") {
    syncExamMistakes(world);
    persist();
    render();
    return;
  }
  if (key === "examGoMissed") {
    setReviewHubTab("cards");
    setReviewMode("missed", world);
    render();
    return;
  }
  if (key.startsWith("revMode-")) {
    setReviewMode(key.slice(8) as ReviewDeckMode, world);
    render();
    return;
  }
  if (key.startsWith("revCh-")) {
    setReviewChapter(Number(key.slice(6)), world);
    render();
    return;
  }
  if (key.startsWith("revDisp-")) {
    setReviewDisplay(key.slice(8) as ReviewDisplay);
    render();
    return;
  }
  if (key === "revShuffle") {
    rebuildDeck(world, true);
    render();
    return;
  }
  if (key === "revRestart") {
    rebuildDeck(world, false);
    render();
    return;
  }
  if (key.startsWith("revJump-")) {
    jumpToReviewCard(key.slice(8));
    render();
    return;
  }
  if (key.startsWith("revAns-")) {
    const [, id, choiceStr] = key.split("-");
    const choice = Number(choiceStr);
    answerReviewCard(world, id, choice);
    playSfx(allCheckpointAnswers[id] === choice ? "correct" : "wrong");
    persist();
    render();
    return;
  }
  if (key === "revPrev") {
    stepReviewCard(-1);
    render();
    return;
  }
  if (key === "revNext") {
    stepReviewCard(1);
    render();
    return;
  }
  if (key === "review") {
    resetReviewState(world);
    return openView("review");
  }
  if (key === "map" || key === "lab" || key === "book" || key === "port") {
    playSfx("click");
    return openView(key);
  }
  if (key.startsWith("isle-") || key.startsWith("chapter-")) {
    playSfx("click");
    decision = undefined;
    selected = Number(key.split("-")[1]);
    if (selected === 0) {
      world.prefaceSeen = true;
      persist();
    }
    return openView(key.startsWith("isle-") ? "map" : "book");
  }
  if (key === "language") {
    world.language = isZh() ? "en" : "zh";
    running = false;
  }
  if (
    key === "sail" ||
    key === "sail-1" ||
    key === "sail-2" ||
    key === "sail-3" ||
    key === "sail-4" ||
    key === "sail-5" ||
    key === "sail-7" ||
    key === "sail-8" ||
    key === "sail-9" ||
    key === "sail-10" ||
    key === "sail-11" ||
    key === "sail-12" ||
    key === "sail-13" ||
    key === "sail-14"
  ) {
    const target: PlayableIsland =
      key === "sail-1"
        ? 1
        : key === "sail-2"
          ? 2
          : key === "sail-3"
            ? 3
            : key === "sail-4"
              ? 4
              : key === "sail-5"
                ? 5
                : key === "sail-7"
                  ? 7
                  : key === "sail-8"
                    ? 8
                    : key === "sail-9"
                      ? 9
                      : key === "sail-10"
                        ? 10
                        : key === "sail-11"
                          ? 11
                          : key === "sail-12"
                            ? 12
                            : key === "sail-13"
                              ? 13
                              : key === "sail-14"
                                ? 14
                                : 6;
    selected = target;
    startVoyage(world, target);
    playSfx("sail");
    persist();
    if (view === "lab") {
      render();
      return;
    }
    return openView("map");
  }
  if (key === "home") {
    playSfx("click");
    selected = 6;
    return openView("map");
  }
  if (key === "arrive") {
    playSfx("arrive");
    selected = 6;
    return openView("port");
  }
  if (key === "arrive-1") {
    playSfx("arrive");
    selected = 1;
    return openView("port");
  }
  if (key === "arrive-2") {
    playSfx("arrive");
    selected = 2;
    return openView("port");
  }
  if (key === "arrive-3") {
    playSfx("arrive");
    selected = 3;
    return openView("port");
  }
  if (key === "arrive-4") {
    playSfx("arrive");
    selected = 4;
    return openView("port");
  }
  if (key === "arrive-5") {
    playSfx("arrive");
    selected = 5;
    return openView("port");
  }
  if (key === "arrive-7") {
    playSfx("arrive");
    selected = 7;
    return openView("port");
  }
  if (key === "arrive-8") {
    playSfx("arrive");
    selected = 8;
    return openView("port");
  }
  if (key === "arrive-9") {
    playSfx("arrive");
    selected = 9;
    return openView("port");
  }
  if (key === "arrive-10") {
    playSfx("arrive");
    selected = 10;
    return openView("port");
  }
  if (key === "arrive-11") {
    playSfx("arrive");
    selected = 11;
    return openView("port");
  }
  if (key === "arrive-12") {
    playSfx("arrive");
    selected = 12;
    return openView("port");
  }
  if (key === "arrive-13") {
    playSfx("arrive");
    selected = 13;
    return openView("port");
  }
  if (key === "arrive-14") {
    playSfx("arrive");
    selected = 14;
    return openView("port");
  }
  if (key === "source") {
    selected = 6;
    openView("book");
    el("ch6-" + topic).scrollIntoView({ block: "center" });
    return;
  }
  if (key === "reset") reset();
  if (key === "run") {
    if (done()) reset();
    running = !running;
    if (running) step();
    else timeline();
    return;
  }
  if (key === "back" && cursor >= 0) {
    cursor--;
    report = undefined;
    requestId++;
    running = false;
  }
  if (key === "step") {
    running = false;
    return step();
  }
  if (key === "finish") {
    while (!done()) step();
    return;
  }
  if (key === "deploy" && done() && report && deploy(world, config)) {
    playSfx("deploy");
    persist();
    selected = 6;
    return openCh6Tab(ch6DeployedCount(world) < 5 ? "leader_ops" : "synthesis");
  }
  const dialog = el("save") as HTMLDialogElement;
  if (key === "save") {
    if (running) {
      running = false;
      timeline();
    }
    return dialog.showModal();
  }
  if (key === "close") return dialog.close();
  if (key === "import") return el("upload").click();
  if (key === "export") {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(world)], { type: "application/json" }));
    link.download = "sea-of-data.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  }
  persist();
  render();
});

document.addEventListener("keydown", (event) => {
  if (view !== "review" || event.metaKey || event.ctrlKey || event.altKey) return;
  if (document.querySelector("dialog[open]")) return;
  const tag = (event.target as HTMLElement | null)?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  const activeId = getActiveQuizCardId();
  if (!activeId) return;
  const card = allReviewCards.find(c => c.id === activeId);
  const choice = /^[1-9]$/.test(event.key) ? Number(event.key) - 1 : -1;
  if (card && checkpointChoices(card.cp).includes(choice)) {
    event.preventDefault();
    answerReviewCard(world, activeId, choice);
    persist();
    render();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    stepReviewCard(1);
    render();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepReviewCard(-1);
    render();
  }
});

main.oninput = (event) => {
  const field = event.target as HTMLInputElement;
  if (field.id === "search") guide(field.value);
  if (field.id === "hbSearch") {
    const pos = field.selectionStart ?? field.value.length;
    setHandbookQuery(field.value);
    render();
    const next = document.getElementById("hbSearch") as HTMLInputElement | null;
    if (next) {
      next.focus();
      next.setSelectionRange(pos, pos);
    }
    return;
  }
  if (field.id === "lag") {
    el("ms").textContent = field.value;
    reset();
    timeline();
  }
};
main.onchange = (event) => {
  const field = event.target as HTMLInputElement;
  if (field.id === "search" || field.id === "hbSearch") return;
  if (/^ch(?:[1-9]|1[0-4])-/.test(field.id)) markCurrentExperiment();
  if (field.id === "hbChapter") {
    setHandbookChapter(Number(field.value));
    render();
    return;
  }
  if (field.id.startsWith("ch2-")) {
    handleCh2Input(field, world, isZh());
    renderCh2Workbench();
    return;
  }
  if (field.id.startsWith("ch3-")) {
    handleCh3Input(field, world, isZh());
    renderCh3Workbench();
    return;
  }
  if (field.id.startsWith("ch4-")) {
    handleCh4Input(field, world, isZh());
    renderCh4Workbench();
    return;
  }
  if (field.id.startsWith("ch5-")) {
    handleCh5Input(field, world, isZh());
    renderCh5Workbench();
    return;
  }
  if (field.id.startsWith("ch6-")) {
    handleCh6Input(field, world, isZh());
    renderCh6ExtraWorkbench();
    return;
  }
  if (field.id.startsWith("ch7-")) {
    handleCh7Input(field, world, isZh());
    renderCh7Workbench();
    return;
  }
  if (field.id.startsWith("ch8-")) {
    handleCh8Input(field, world, isZh());
    renderCh8Workbench();
    return;
  }
  if (field.id.startsWith("ch9-")) {
    handleCh9Input(field, world, isZh());
    renderCh9Workbench();
    return;
  }
  if (field.id.startsWith("ch10-")) {
    handleCh10Input(field, world, isZh());
    renderCh10Workbench();
    return;
  }
  if (field.id.startsWith("ch11-")) {
    handleCh11Input(field, world, isZh());
    renderCh11Workbench();
    return;
  }
  if (field.id.startsWith("ch12-")) {
    handleCh12Input(field, world, isZh());
    renderCh12Workbench();
    return;
  }
  if (field.id.startsWith("ch13-")) {
    handleCh13Input(field, world, isZh());
    renderCh13Workbench();
    return;
  }
  if (field.id.startsWith("ch14-")) {
    handleCh14Input(field, world, isZh());
    renderCh14Workbench();
    return;
  }
  if (field.id.startsWith("ch1-")) {
    if (field.id === "ch1-a-mode") ch1Analytics.mode = field.value as AnalyticsMode;
    if (field.id === "ch1-a-cache") ch1Analytics.cache = field.checked;
    if (field.id === "ch1-a-ml") ch1Analytics.mlNeed = field.checked;
    if (field.id === "ch1-c-hosting") ch1Cloud.hosting = field.value as HostingMode;
    if (field.id === "ch1-c-workload") ch1Cloud.workload = field.value as WorkloadProfile;
    if (field.id === "ch1-c-finops") ch1Cloud.finops = field.checked;
    if (field.id === "ch1-c-outage") ch1Cloud.outage = field.checked;
    if (field.id === "ch1-d-topo") ch1Distributed.topology = field.value as TopologyMode;
    if (field.id === "ch1-d-teams") ch1Distributed.teams = Number(field.value) as TeamSize;
    if (field.id === "ch1-d-tracing") ch1Distributed.tracing = field.checked;
    if (field.id === "ch1-d-fault") ch1Distributed.netFault = field.checked;
    if (field.id === "ch1-g-col") ch1Compliance.collection = field.value as CollectionMode;
    if (field.id === "ch1-g-erasure") ch1Compliance.erasure = field.value as ErasureMode;
    if (field.id === "ch1-g-ttl") ch1Compliance.retentionDays = Number(field.value) as RetentionDays;
    runCh1Simulation(ch1Tab);
    return;
  }
  if (field.id === "policy") config.policy = field.value as Policy;
  if (field.id === "lag") config.lag = Number(field.value);
  if (field.id === "storm" || field.id === "second") config[field.id] = field.checked;
  reset();
  laboratory();
};
el("upload").onchange = async (event) => {
  const field = event.target as HTMLInputElement;
  const file = field.files?.[0];
  field.value = "";
  if (!file) return;
  try {
    if (file.size > 65536) throw new Error("Oversized save");
    const next = restore(await file.text());
    if (!confirm(t("replace"))) return;
    (el("save") as HTMLDialogElement).close();
    replaceVoyage(next);
  } catch {
    alert(t("invalid"));
  }
};

async function start() {
  world = await load()
    .then((saved) => saved ?? world)
    .catch(() => {
      storageError = true;
      return world;
    });
  selected = world.location;
  labChapter = world.location;
  config = { ...(world.deployment ?? initial) };
  syncCh1FromWorld();
  syncCh2FromWorld(world);
  syncCh3FromWorld(world);
  syncCh4FromWorld(world);
  syncCh5FromWorld(world);
  syncCh6FromWorld(world);
  syncCh7FromWorld(world);
  syncCh8FromWorld(world);
  syncCh9FromWorld(world);
  syncCh10FromWorld(world);
  syncCh11FromWorld(world);
  syncCh12FromWorld(world);
  syncCh13FromWorld(world);
  syncCh14FromWorld(world);
  reset();
  if (location.protocol !== "file:" && "Worker" in window) {
    worker = new Worker("worker.js");
    worker.onmessage = (event) => {
      const data = event.data;
      if (!data.kind || data.kind === "ch6") receive(data.id, data.report);
      else applyCh1Result(data.id, data.kind, data.report);
    };
    worker.onerror = () => {
      worker?.terminate();
      worker = undefined;
      if (labChapter === 6 && done()) receive(requestId, benchmark(config));
    };
  }
  scene = await createScene(canvas);
  const cached = await bookCache().catch(() => undefined);
  if (cached) {
    try {
      reader = openBook(cached);
    } catch {
      /* An outdated edition can be replaced from the guide. */
    }
  }
  initAudio();
  render();
  if ("serviceWorker" in navigator && location.protocol !== "file:")
    navigator.serviceWorker.register("sw.js").catch(() => {
      el("storage").textContent = t("offlineError");
    });
}
void start();
