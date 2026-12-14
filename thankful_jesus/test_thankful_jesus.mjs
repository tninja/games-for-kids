import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);
const api = require("../docs/thankful_jesus/app.js");

function runLoavesToCompletion(state, trackBasket = true, testPreconditions = true) {
  assert.equal(state.stageState.kind, "loaves_and_fish");
  const s = state.stageState;
  assert.equal(s.subPhase, "story_intro");
  api.applyAction(state, { type: "LOAVES_ADVANCE_INTRO" });
  assert.equal(s.subPhase, "collect_food");

  if (testPreconditions) {
    // Offering before all 5 loaves & 2 fish must fail
    api.applyAction(state, { type: "OFFER_BASKET" });
    assert.equal(s.subPhase, "collect_food", "Cannot offer basket before 5 loaves + 2 fish");

    // Collect loaf_1, then verify duplicate rejection
    api.applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: "loaf_1" });
    assert.equal(s.loavesCollected, 1);
    api.applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: "loaf_1" });
    assert.equal(s.loavesCollected, 1, "Duplicate collection of same loaf must be rejected");
  }

  for (const item of s.foodItems) {
    if (!item.collected) {
      api.applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: item.id });
    }
  }
  assert.equal(s.loavesCollected, 5);
  assert.equal(s.fishCollected, 2);
  assert.equal(s.subPhase, "offer_basket");

  api.applyAction(state, { type: "OFFER_BASKET" });
  assert.equal(s.subPhase, "give_thanks");

  const scoreBeforePrayer = s.score;
  if (state.ageMode === "explorer") {
    api.applyAction(state, { type: "PRAY_WITH_JESUS" });
  } else {
    api.applyAction(state, { type: "SKIP_PRAYER_LISTEN" });
  }
  assert.equal(s.score, scoreBeforePrayer, "Giving thanks must award zero points/stars");
  assert.equal(s.subPhase, "share_food");

  let guard = 0;
  let sawDoveOrGust = false;
  let deliveredOnce = false;
  while (s.subPhase === "share_food" && guard < 3600) {
    let pointerX = null;
    if (trackBasket && s.items.length > 0) {
      const edible = s.items
        .filter((it) => it.itemType !== "gust")
        .sort((a, b) => b.y - a.y);
      if (edible[0]) {
        pointerX = edible[0].x;
      }
    }
    if (s.doveRescueTimer > 0 || s.items.some((it) => it.itemType === "gust")) {
      sawDoveOrGust = true;
    }
    if (trackBasket && !deliveredOnce && s.basketFoodReady > 0) {
      deliveredOnce = true;
      api.applyAction(state, { type: "DELIVER_TO_FAMILY", familyId: "family_a" });
    }
    api.stepGame(state, 1 / 30, {
      primaryTap: false,
      moveDir: 0,
      pointerXNorm: pointerX,
      lanePick: null,
      harpString: null
    });
    guard += 1;
  }

  assert.equal(s.subPhase, "gather_leftovers", "Sharing must advance into gather_leftovers");
  for (const grp of s.leftoverGroups) {
    api.applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
  }
  assert.equal(s.leftoverBaskets, 12, "Must collect all 12 leftover baskets");
  assert.equal(s.subPhase, "reveal_miracle");

  api.applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
  assert.equal(s.subPhase, "reflection");
  api.applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
  assert.equal(state.phase, "stage_complete", "Stage 1 should reach stage_complete");
  return sawDoveOrGust;
}

function runRunBackToCompletion(state, collectSparkles = true) {
  assert.equal(state.stageState.kind, "run_back_to_jesus");
  const rb = state.stageState;
  let sawDoubleWall = false;
  let guard = 0;
  while (rb.subPhase === "road" && guard < 2400) {
    let lanePick = null;
    const obstacles = rb.items.filter((it) => it.itemType !== "sparkle");
    if (obstacles.length >= 2) {
      sawDoubleWall = true;
    }
    if (collectSparkles) {
      const sparkles = rb.items
        .filter((it) => it.itemType === "sparkle")
        .sort((a, b) => b.y - a.y);
      if (sparkles[0]) {
        lanePick = sparkles[0].lane;
      }
    }
    api.stepGame(state, 1 / 30, {
      primaryTap: false,
      moveDir: 0,
      pointerXNorm: null,
      lanePick,
      harpString: null
    });
    guard += 1;
  }
  assert.equal(rb.subPhase, "turn_decision");
  api.applyAction(state, { type: "RUNBACK_TURN_AROUND" });
  assert.equal(rb.subPhase, "return_walk");
  while (rb.subPhase === "return_walk") {
    api.applyAction(state, { type: "RUNBACK_STEP_FOOTPRINT" });
  }
  assert.equal(rb.subPhase, "bow_scripture");
  api.applyAction(state, { type: "RUNBACK_FINISH_BOW" });
  assert.equal(state.phase, "stage_complete", "Stage 2 should reach stage_complete");
  return sawDoubleWall;
}

function runDavidHarpToCompletion(state, playNotes = true) {
  assert.equal(state.stageState.kind, "david_harp");
  assert.equal(state.stageState.subPhase, "david_pasture");
  api.applyAction(state, { type: "HARP_BEGIN_TODAY" });
  assert.equal(state.stageState.subPhase, "page_to_today");
  api.applyAction(state, { type: "HARP_START_SONG" });
  assert.equal(state.stageState.subPhase, "play_song");

  let sawHarpSound = false;
  let guard = 0;
  while (state.phase === "stage_play" && guard < 3600) {
    let harpString = null;
    if (playNotes) {
      const ready = state.stageState.notes.find(
        (n) => !n.hit && !n.missed && n.y >= 0.72 && n.y <= 0.86
      );
      if (ready) {
        harpString = ready.stringIndex;
      }
    }
    api.stepGame(state, 1 / 30, {
      primaryTap: false,
      moveDir: 0,
      pointerXNorm: null,
      lanePick: null,
      harpString
    });
    if (state.pendingSounds.some((s) => s.startsWith("harp_"))) {
      sawHarpSound = true;
    }
    guard += 1;
  }
  assert.ok(sawHarpSound, "David's harp stage should emit pentatonic/scale harp sounds");
  assert.equal(state.phase, "stage_complete", "Stage 3 David's Harp should reach stage_complete");
}

function runVerseBuilderToCompletion(state, injectWrongTile = false, injectWrongQuiz = false) {
  assert.equal(state.stageState.kind, "verse_builder");
  let didWrongTile = false;
  let didWrongQuiz = false;
  let didDecoyTap = false;
  let guard = 0;

  while (state.phase === "stage_play" && guard < 360) {
    const vb = state.stageState;
    if (vb.subPhase === "listen_reveal") {
      api.applyAction(state, { type: "VERSE_ADVANCE_CUE" });
    } else if (vb.subPhase === "tiles") {
      const vId = vb.verseQueue[vb.verseCursor];
      const tiles = api.getVerseTiles(vId, state.ageMode);
      const expected = tiles[vb.placedTileIds.length];
      if (state.ageMode === "adventurer" && vb.decoyTileId && !didDecoyTap) {
        didDecoyTap = true;
        api.applyAction(state, { type: "TAP_VERSE_TILE", tileId: vb.decoyTileId });
        assert.equal(vb.wrongShakeWasDecoy, true, "Tapping decoy tile sets wrongShakeWasDecoy");
        api.stepGame(state, 0.05, api.EMPTY_INPUT);
      } else if (injectWrongTile && !didWrongTile && tiles.length > 1) {
        didWrongTile = true;
        const wrong = tiles.find((t) => t.id !== expected.id && !vb.placedTileIds.includes(t.id));
        api.applyAction(state, { type: "TAP_VERSE_TILE", tileId: wrong.id });
        assert.equal(vb.wrongShakeTileId, wrong.id, "Wrong tile triggers gentle shake");
        api.stepGame(state, 0.05, api.EMPTY_INPUT);
      } else {
        api.applyAction(state, { type: "TAP_VERSE_TILE", tileId: expected.id });
      }
    } else if (vb.subPhase === "quiz") {
      const qId = vb.quizQueue[vb.quizCursor];
      const q = api.QUIZ_QUESTIONS[qId];
      if (injectWrongQuiz && !didWrongQuiz) {
        didWrongQuiz = true;
        const wrongIdx = (q.correctIndex + 1) % q.choices.length;
        api.applyAction(state, { type: "ANSWER_QUIZ", choiceIndex: wrongIdx });
        assert.equal(vb.quizFeedback, "retry", "Wrong quiz choice gives gentle retry feedback");
      } else {
        api.applyAction(state, { type: "ANSWER_QUIZ", choiceIndex: q.correctIndex });
      }
    } else {
      assert.equal(vb.subPhase, "daily_life");
      api.applyAction(state, { type: "CHOOSE_DAILY_REFLECTION", choiceIndex: 0 });
    }
    guard += 1;
  }
  assert.equal(state.phase, "stage_complete", "Stage 4 should reach stage_complete");
  return didDecoyTap;
}

function testOpeningAndPrayerNeutralityAndReplay() {
  const sOpen = api.createInitialState({ ageMode: "explorer", langMode: "dual", seed: 123 });
  assert.equal(sOpen.phase, "opening");
  assert.equal(sOpen.opening.step, "waiting_gesture");
  api.applyAction(sOpen, { type: "OPEN_BIBLE" });
  assert.equal(sOpen.opening.step, "dove_landing");
  for (let i = 0; i < 250 && sOpen.phase === "opening"; i++) {
    api.stepGame(sOpen, 0.05, api.EMPTY_INPUT);
  }
  assert.equal(sOpen.phase, "title", "Opening sequence finishes cleanly into title");

  // Skip & Replay Opening
  api.applyAction(sOpen, { type: "REPLAY_OPENING" });
  assert.equal(sOpen.phase, "opening");
  api.applyAction(sOpen, { type: "SKIP_OPENING" });
  assert.equal(sOpen.phase, "title");

  // Prayer neutrality comparison: praying vs skipping yields equal score
  const sPray = api.createInitialState({ skipOpening: true, ageMode: "adventurer", seed: 55 });
  const sSkip = api.createInitialState({ skipOpening: true, ageMode: "adventurer", seed: 55 });
  api.applyAction(sPray, { type: "START_JOURNEY" });
  api.applyAction(sSkip, { type: "START_JOURNEY" });
  for (const st of [sPray, sSkip]) {
    api.applyAction(st, { type: "LOAVES_ADVANCE_INTRO" });
    for (const f of st.stageState.foodItems) {
      api.applyAction(st, { type: "COLLECT_FOOD_ITEM", itemId: f.id });
    }
    api.applyAction(st, { type: "OFFER_BASKET" });
  }
  api.applyAction(sPray, { type: "PRAY_WITH_JESUS" });
  api.applyAction(sSkip, { type: "SKIP_PRAYER_LISTEN" });
  assert.equal(sPray.stageState.score, sSkip.stageState.score, "Prayer choice never grants score bonus");

  // Replay Stage 1 without duplicate result credit
  const sRep = api.createInitialState({ skipOpening: true, ageMode: "explorer", seed: 42 });
  api.applyAction(sRep, { type: "START_JOURNEY" });
  runLoavesToCompletion(sRep, true);
  assert.equal(sRep.results.length, 1);
  assert.equal(sRep.unlockedVerses.filter((v) => v === "john_6_11").length, 1);
  api.applyAction(sRep, { type: "REPLAY_STAGE_1" });
  runLoavesToCompletion(sRep, true);
  assert.equal(sRep.results.length, 1, "Replaying Stage 1 must not duplicate stage results");
  assert.equal(sRep.unlockedVerses.filter((v) => v === "john_6_11").length, 1);
}

function testMultiplayerPassAndPlayHandoffs() {
  const mp = api.createInitialState({
    skipOpening: true,
    playMode: "pass_and_play",
    playerCount: 3,
    seed: 88
  });
  api.applyAction(mp, { type: "START_JOURNEY" });
  assert.equal(mp.phase, "pass_banner");
  assert.equal(mp.activePlayerIndex, 0);
  // Timers frozen while on pass_banner
  api.stepGame(mp, 0.08, api.EMPTY_INPUT);
  assert.equal(mp.phase, "pass_banner");
  assert.equal(mp.stageState, null);

  api.applyAction(mp, { type: "CONFIRM_PASS" });
  assert.equal(mp.phase, "stage_play");
  runLoavesToCompletion(mp, true);
  api.applyAction(mp, { type: "NEXT_STAGE" });
  assert.equal(mp.phase, "pass_banner");
  assert.equal(mp.activePlayerIndex, 1, "Pass-and-play advances activePlayerIndex to Player 2");

  api.applyAction(mp, { type: "CONFIRM_PASS" });
  api.applyAction(mp, { type: "BEGIN_STAGE" });
  runRunBackToCompletion(mp, true);
  api.applyAction(mp, { type: "NEXT_STAGE" });
  assert.equal(mp.phase, "pass_banner");
  assert.equal(mp.activePlayerIndex, 2, "Pass-and-play advances activePlayerIndex to Player 3");

  api.applyAction(mp, { type: "CONFIRM_PASS" });
  api.applyAction(mp, { type: "BEGIN_STAGE" });
  runDavidHarpToCompletion(mp, true);
  api.applyAction(mp, { type: "NEXT_STAGE" });
  assert.equal(mp.phase, "pass_banner");
  assert.equal(mp.activePlayerIndex, 0, "Pass-and-play wraps back to Player 1 for 4th stage");
}

function testExplorer67DoveHelperAndRelaxedFlow() {
  const state = api.createInitialState({
    skipOpening: true,
    ageMode: "explorer",
    langMode: "dual",
    seed: 20261125
  });

  assert.equal(state.phase, "title");
  api.applyAction(state, { type: "START_JOURNEY" });
  assert.equal(state.phase, "stage_play", "Stage 1 starts directly in stage_play story_intro");

  const sawDove = runLoavesToCompletion(state, false);
  assert.ok(sawDove, "Explorer Stage 1 Dove Helper must rescue missed items");
  assert.ok(state.unlockedVerses.includes("john_6_11"));

  api.applyAction(state, { type: "NEXT_STAGE" });
  assert.equal(state.phase, "stage_intro");
  api.applyAction(state, { type: "BEGIN_STAGE" });
  runRunBackToCompletion(state, true);
  assert.ok(state.unlockedVerses.includes("luke_17_15_16"));

  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  assert.equal(state.harpMusic, true);
  api.applyAction(state, { type: "TOGGLE_HARP_MUSIC" });
  assert.equal(state.harpMusic, false);
  api.applyAction(state, { type: "TOGGLE_HARP_MUSIC" });
  assert.equal(state.harpMusic, true);
  const testAudio = new api.JourneyAudio();
  testAudio.setHarpAccompaniment(true, false);
  assert.equal(testAudio.isHarpAccompanimentPlaying(), true);
  testAudio.setMuted(true);
  assert.equal(testAudio.isHarpAccompanimentPlaying(), false);
  testAudio.stopHarpAccompaniment();
  runDavidHarpToCompletion(state, false);
  assert.ok(state.unlockedVerses.includes("psalm_100_4"));

  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  assert.equal(state.stageState.decoyTileId, null);
  assert.equal(state.stageState.quizQueue.length, 0);
  runVerseBuilderToCompletion(state, true, false);
  assert.equal(state.results.length, 4);

  api.applyAction(state, { type: "NEXT_STAGE" });
  assert.equal(state.phase, "gospel_spread");
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  assert.equal(state.gospelSpread.slideIndex, 1);
  api.applyAction(state, { type: "GOSPEL_PREV_SLIDE" });
  assert.equal(state.gospelSpread.slideIndex, 0);
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  assert.equal(state.phase, "prayer_card");
  api.applyAction(state, {
    type: "ADD_PRAYER",
    stickerId: "jesus_love",
    leafColor: "gold",
    customMessage: "",
    authorLabel: ""
  });
  api.applyAction(state, {
    type: "ADD_PRAYER",
    stickerId: "family",
    leafColor: "crimson",
    customMessage: "Thank You Jesus for my church family and Thanksgiving dinner! This sentence exceeds fifty six chars easily.",
    authorLabel: "Grace"
  });
  assert.equal(state.prayers.length, 2);
  assert.ok(Array.from(state.prayers[1].message).length <= api.MAX_CUSTOM_NOTE_LEN);

  api.applyAction(state, { type: "FINISH_PRAYERS" });
  assert.equal(state.phase, "journey_finale");
  const promptBefore = api.getChurchPrompt(state.promptIndex).en;
  api.applyAction(state, { type: "SHUFFLE_PROMPT" });
  assert.notEqual(promptBefore, api.getChurchPrompt(state.promptIndex).en);

  api.applyAction(state, { type: "PLAY_AGAIN" });
  assert.equal(state.phase, "title", "PLAY_AGAIN returns directly to title without repeating opening");
  assert.equal(state.playCount, 1);

  api.applyAction(state, { type: "START_JOURNEY" });
  runLoavesToCompletion(state, true);
  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  runRunBackToCompletion(state, true);
  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  runDavidHarpToCompletion(state, true);
  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  assert.deepEqual(state.stageState.verseQueue, ["psalm_100_4", "thess_5_18"]);
  runVerseBuilderToCompletion(state, false, false);
}

function testAdventurer89TimeoutFallthroughAndQuizzes() {
  const state = api.createInitialState({
    skipOpening: true,
    ageMode: "adventurer",
    langMode: "en",
    seed: 777
  });

  api.applyAction(state, { type: "START_JOURNEY" });
  api.applyAction(state, { type: "LOAVES_ADVANCE_INTRO" });
  for (const f of state.stageState.foodItems) {
    api.applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: f.id });
  }
  api.applyAction(state, { type: "OFFER_BASKET" });
  api.applyAction(state, { type: "SKIP_PRAYER_LISTEN" });
  // Let Adventurer share_food timer expire without catching; verify it resolves into gather_leftovers
  let guard = 0;
  while (state.stageState.subPhase === "share_food" && guard < 1200) {
    api.stepGame(state, 1 / 30, api.EMPTY_INPUT);
    guard += 1;
  }
  assert.equal(state.stageState.subPhase, "gather_leftovers", "Timeout in share_food must proceed to gather_leftovers");
  assert.equal(state.stageState.skillTimedOut, true);
  for (const grp of state.stageState.leftoverGroups) {
    api.applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
  }
  assert.equal(state.stageState.subPhase, "reveal_miracle");
  api.applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
  api.applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
  assert.equal(state.phase, "stage_complete");

  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  const sawWall = runRunBackToCompletion(state, true);
  assert.ok(sawWall, "Adventurer Stage 2 spawns 2-lane obstacle walls");

  // M2 verification: pause during return_walk changes neither position nor score; fast vs slow return give identical score
  const sFast = api.createInitialState({ skipOpening: true, ageMode: "adventurer", seed: 303 });
  const sSlow = api.createInitialState({ skipOpening: true, ageMode: "adventurer", seed: 303 });
  for (const st of [sFast, sSlow]) {
    api.applyAction(st, { type: "START_JOURNEY" });
    runLoavesToCompletion(st, true);
    api.applyAction(st, { type: "NEXT_STAGE" });
    api.applyAction(st, { type: "BEGIN_STAGE" });
    while (st.stageState.subPhase === "road") {
      api.stepGame(st, 1 / 30, api.EMPTY_INPUT);
    }
    assert.equal(st.stageState.roadScoreFrozen, true);
  }
  const frozenScore = sSlow.stageState.score;
  api.applyAction(sSlow, { type: "RUNBACK_TURN_AROUND" });
  api.applyAction(sSlow, { type: "RUNBACK_STEP_FOOTPRINT" });
  const stepsBeforePause = sSlow.stageState.footprintsStepped;
  // Long 45-second pause during return_walk
  for (let i = 0; i < 900; i++) {
    api.stepGame(sSlow, 0.05, api.EMPTY_INPUT);
  }
  assert.equal(sSlow.stageState.footprintsStepped, stepsBeforePause, "Pause during return must not decay or auto-advance");
  assert.equal(sSlow.stageState.score, frozenScore, "Pause during return must not alter score");
  while (sSlow.stageState.subPhase === "return_walk") {
    api.applyAction(sSlow, { type: "RUNBACK_STEP_FOOTPRINT" });
  }
  api.applyAction(sSlow, { type: "RUNBACK_FINISH_BOW" });

  // Watch-only path on sFast yields identical score & stars
  api.applyAction(sFast, { type: "RUNBACK_WATCH_STORY" });
  api.applyAction(sFast, { type: "RUNBACK_FINISH_BOW" });
  assert.equal(sFast.results[1].score, sSlow.results[1].score, "Fast vs slow/watch return yields identical score");
  assert.equal(sFast.results[1].stars, sSlow.results[1].stars, "Fast vs slow/watch return yields identical stars");

  // Replay Stage 2 without duplicate credit
  api.applyAction(sFast, { type: "REPLAY_STAGE_2" });
  runRunBackToCompletion(sFast, true);
  assert.equal(sFast.results.length, 2, "Replaying Stage 2 must not duplicate result");

  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  runDavidHarpToCompletion(state, true);

  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  assert.ok(state.stageState.decoyTileId);
  assert.equal(state.stageState.quizQueue.length, 3);
  const tappedDecoy = runVerseBuilderToCompletion(state, false, true);
  assert.ok(tappedDecoy);
  assert.equal(state.results.length, 4);

  // M4 check: skipping prayer never fabricates a prayer leaf; verse-only postcard renders cleanly; direct garden grants 0 credit
  api.applyAction(state, { type: "NEXT_STAGE" });
  assert.equal(state.phase, "gospel_spread");
  api.applyAction(state, { type: "GOSPEL_COMPLETE" });
  assert.equal(state.phase, "prayer_card");
  api.applyAction(state, { type: "FINISH_PRAYERS" });
  assert.equal(state.phase, "journey_finale");
  assert.equal(state.prayers.length, 0, "Skipping prayer must keep prayers array empty (no fabrication)");

  const directGarden = api.createInitialState({ skipOpening: true, seed: 808 });
  api.applyAction(directGarden, { type: "OPEN_GARDEN_DIRECT" });
  assert.equal(directGarden.phase, "prayer_card");
  assert.equal(directGarden.directDestination, true);
  api.applyAction(directGarden, { type: "RETURN_TO_MENU" });
  assert.equal(directGarden.phase, "title");
  assert.equal(directGarden.results.length, 0, "Direct garden visit grants zero journey credit");
  assert.equal(directGarden.playCount, 0, "Direct garden return preserves playCount");
}

function testBilingualLocalizationAndAsciiSources() {
  const tsDir = path.join(__dirname, "ts");
  const files = fs.readdirSync(tsDir).filter((f) => f.endsWith(".ts") || f.endsWith(".mjs"));
  assert.ok(files.length >= 14, "Expected expanded thankful_jesus/ts modules");
  for (const f of files) {
    const content = fs.readFileSync(path.join(tsDir, f), "utf8");
    for (let i = 0; i < content.length; i++) {
      assert.ok(content.charCodeAt(i) <= 127, "Non-ASCII byte in source file " + f + " at index " + i);
    }
  }

  const cjkRe = /[\u4e00-\u9fff]/;
  for (const [key, val] of Object.entries(api.UI_TEXT)) {
    assert.ok(val.en.length > 0, "Missing en for UI_TEXT." + key);
    assert.ok(val.zh.length > 0, "Missing zh for UI_TEXT." + key);
    if (key !== "langEn") {
      assert.ok(cjkRe.test(val.zh), "Expected decoded CJK characters in UI_TEXT." + key);
    }
  }
  for (const vId of api.VERSE_ORDER) {
    const v = api.getVerseById(vId);
    assert.ok(v.text.en.length > 10 && cjkRe.test(v.text.zh));
    assert.equal(v.explorerTiles.map((t) => t.text.en).join(" "), v.text.en);
    assert.equal(v.adventurerTiles.map((t) => t.text.en).join(" "), v.text.en);
    assert.equal(v.explorerTiles.map((t) => t.text.zh).join(""), v.text.zh);
    assert.equal(v.adventurerTiles.map((t) => t.text.zh).join(""), v.text.zh);
  }
}

function testAssetStoreAndWebSpeech() {
  const store = new api.AssetStore();
  assert.ok(store.getManifestCount() >= 14);
  assert.equal(store.getReadyImage("window_table"), null);
  // Node without Image gracefully resolves to null without throwing
  store.loadImage("window_table");

  // Verify every manifest image file actually exists under docs/thankful_jesus/
  const docsRoot = path.resolve(__dirname, "..", "docs", "thankful_jesus");
  for (const item of api.IMAGE_ASSET_MANIFEST) {
    assert.ok(fs.existsSync(path.join(docsRoot, item.src)), "Missing runtime image: " + item.src);
  }

  const spoken = [];
  let cancelCount = 0;
  const mockHost = {
    synth: {
      cancel() { cancelCount += 1; },
      speak(utt) { spoken.push(utt); },
      getVoices() {
        return [
          { lang: "en-US", name: "Samantha", localService: true },
          { lang: "zh-CN", name: "Tingting", localService: true }
        ];
      },
      onvoiceschanged: null
    },
    createUtterance(text) {
      return { text, lang: "", rate: 1, pitch: 1, voice: null, onend: null, onerror: null };
    }
  };
  const speech = new api.JourneySpeech(mockHost);
  assert.equal(speech.speakLocalized({ en: "Give thanks", zh: "\u51e1\u4e8b\u8c22\u6069" }, "dual"), true);
  assert.equal(spoken[0].lang, "en-US");
  spoken[0].onend();
  assert.equal(spoken[1].lang, "zh-CN");
  speech.setMuted(true);
  assert.ok(cancelCount > 0);
}

function makeStrictCanvasCtx() {
  function assertRadius(name, val) {
    assert.ok(
      typeof val === "number" && Number.isFinite(val) && val >= 0,
      "Invalid Canvas radius in " + name + ": " + String(val)
    );
  }
  return new Proxy(
    {},
    {
      get(_t, prop) {
        if (prop === "measureText") return () => ({ width: 52 });
        if (prop === "createLinearGradient") return () => ({ addColorStop() {} });
        if (prop === "createRadialGradient")
          return (_x0, _y0, r0, _x1, _y1, r1) => {
            assertRadius("radialGradient.r0", r0);
            assertRadius("radialGradient.r1", r1);
            return { addColorStop() {} };
          };
        if (prop === "arc") return (_x, _y, r) => assertRadius("arc.r", r);
        if (prop === "ellipse")
          return (_x, _y, rx, ry) => {
            assertRadius("ellipse.rx", rx);
            assertRadius("ellipse.ry", ry);
          };
        return () => {};
      }
    }
  );
}

function testStrictCanvasRenderingAllSubphases() {
  const ctx = makeStrictCanvasCtx();
  const state = api.createInitialState({ ageMode: "adventurer", langMode: "dual", seed: 99 });

  // Opening steps
  api.renderStageCanvas(ctx, state);
  api.applyAction(state, { type: "OPEN_BIBLE" });
  api.renderStageCanvas(ctx, state);
  api.stepGame(state, 1.8, api.EMPTY_INPUT);
  api.renderStageCanvas(ctx, state);
  api.stepGame(state, 2.8, api.EMPTY_INPUT);
  api.renderStageCanvas(ctx, state);
  api.applyAction(state, { type: "SKIP_OPENING" });

  api.renderStageCanvas(ctx, state); // title
  api.applyAction(state, { type: "POKE_JESUS" });
  api.renderStageCanvas(ctx, state);

  // Render every Stage 1 subphase
  api.applyAction(state, { type: "START_JOURNEY" });
  api.renderStageCanvas(ctx, state); // story_intro
  api.applyAction(state, { type: "LOAVES_ADVANCE_INTRO" });
  api.renderStageCanvas(ctx, state); // collect_food
  for (const f of state.stageState.foodItems) {
    api.applyAction(state, { type: "COLLECT_FOOD_ITEM", itemId: f.id });
  }
  api.renderStageCanvas(ctx, state); // offer_basket
  api.applyAction(state, { type: "OFFER_BASKET" });
  api.renderStageCanvas(ctx, state); // give_thanks
  api.applyAction(state, { type: "PRAY_WITH_JESUS" });
  state.stageState.doveRescueTimer = 0.5;
  state.stageState.items.push({ id: 999, x: 0.4, y: 0.5, vy: 0.4, swayPhase: 0, itemType: "gust" });
  api.renderStageCanvas(ctx, state); // share_food
  state.stageState.subPhase = "gather_leftovers";
  api.renderStageCanvas(ctx, state);
  for (const grp of state.stageState.leftoverGroups) {
    api.applyAction(state, { type: "COLLECT_LEFTOVER", groupId: grp.id });
  }
  api.renderStageCanvas(ctx, state); // reveal_miracle
  api.applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
  api.renderStageCanvas(ctx, state); // reflection
  api.applyAction(state, { type: "ADVANCE_LOAVES_REVEAL" });
  api.renderStageCanvas(ctx, state); // stage_complete

  // Advance through Stage 2 and Stage 3, then render Stage 4 listen_reveal / daily_life and gospel_spread slides 0..2
  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  api.renderStageCanvas(ctx, state); // stage 2 intro
  runRunBackToCompletion(state, true);
  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  api.renderStageCanvas(ctx, state); // stage 3 david_pasture
  runDavidHarpToCompletion(state, true);
  api.applyAction(state, { type: "NEXT_STAGE" });
  api.applyAction(state, { type: "BEGIN_STAGE" });
  api.renderStageCanvas(ctx, state); // stage 4 listen_reveal
  while (state.stageState.subPhase === "listen_reveal") {
    api.applyAction(state, { type: "VERSE_ADVANCE_CUE" });
  }
  api.renderStageCanvas(ctx, state); // tiles
  runVerseBuilderToCompletion(state, false, false);
  api.applyAction(state, { type: "NEXT_STAGE" });
  assert.equal(state.phase, "gospel_spread");
  api.renderStageCanvas(ctx, state); // slide 0
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  api.renderStageCanvas(ctx, state); // slide 1
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  api.renderStageCanvas(ctx, state); // slide 2
  api.applyAction(state, { type: "GOSPEL_NEXT_SLIDE" });
  assert.equal(state.phase, "prayer_card");

  // Postcard canvas check with 0 prayers (verse-only keepsake) across en/zh/dual
  const origDoc = globalThis.document;
  globalThis.document = {
    createElement() {
      return { width: 0, height: 0, getContext() { return ctx; } };
    }
  };
  try {
    for (const mode of ["en", "zh", "dual"]) {
      state.langMode = mode;
      api.renderPostcardCanvas(state);
    }
  } finally {
    globalThis.document = origDoc;
  }
}

function testMusicRoomAndHymnScores() {
  assert.ok(api.HYMN_SCORES.length >= 4);
  for (const song of api.HYMN_SCORES) {
    assert.ok(song.notes.length >= 10, "Hymn score has authored notes: " + song.id);
    assert.equal(song.rightsStatus, "public_domain");
  }
  const mr = api.createInitialState({ skipOpening: true, seed: 404 });
  api.applyAction(mr, { type: "OPEN_MUSIC_ROOM" });
  assert.equal(mr.phase, "music_room");
  api.applyAction(mr, { type: "SET_MUSIC_ROOM_MODE", mode: "listen", songId: "amazing_grace" });
  api.applyAction(mr, { type: "TOGGLE_MUSIC_ROOM_PLAY" });
  assert.equal(mr.musicRoom.playing, true);

  let emittedNotes = 0;
  for (let i = 0; i < 300; i++) {
    api.stepGame(mr, 0.05, api.EMPTY_INPUT);
    emittedNotes += mr.pendingSounds.filter((s) => s.startsWith("harp_")).length;
    api.drainSounds(mr);
  }
  assert.ok(emittedNotes >= 5, "Music room listen mode emits authored hymn events");

  api.applyAction(mr, { type: "SET_MUSIC_ROOM_MODE", mode: "sing_along", songId: "doxology" });
  api.applyAction(mr, { type: "PLUCK_MUSIC_ROOM_STRING", stringIndex: 4 });
  assert.ok(api.drainSounds(mr).includes("harp_4"));

  const ctx = makeStrictCanvasCtx();
  api.renderStageCanvas(ctx, mr);

  api.applyAction(mr, { type: "RETURN_TO_MENU" });
  assert.equal(mr.phase, "title");
  assert.equal(mr.musicRoom.playing, false, "Leaving Music Room stops playback");
  assert.equal(mr.results.length, 0, "Music Room grants zero journey credit");
}

function testM5StoragePrivacyBibleAndReset() {
  const storeMap = new Map();
  storeMap.set("unrelated_game_key", "preserve_me");
  const mockStorage = {
    getItem(k) { return storeMap.has(k) ? storeMap.get(k) : null; },
    setItem(k, v) { storeMap.set(k, String(v)); },
    removeItem(k) { storeMap.delete(k); }
  };

  // Complete Stage 1, switch preferences, add identifiable personal prayer + name
  const s1 = api.createInitialState({ skipOpening: true, ageMode: "adventurer", langMode: "zh", seed: 505 });
  api.applyAction(s1, { type: "START_JOURNEY" });
  runLoavesToCompletion(s1, true);
  api.applyAction(s1, { type: "OPEN_GARDEN_DIRECT" });
  api.applyAction(s1, {
    type: "ADD_PRAYER",
    stickerId: "family",
    leafColor: "crimson",
    customMessage: "PrivateTestPrayerXylophone99",
    authorLabel: "SecretChild77"
  });
  api.applyAction(s1, { type: "RETURN_TO_MENU" });

  // Persist strictly whitelisted data
  const saved = api.extractSavedProgress(s1);
  assert.equal(api.saveProgress(saved, mockStorage), true);
  const rawStored = mockStorage.getItem(api.STORAGE_KEY);
  assert.ok(rawStored && rawStored.includes("loaves_and_fish"));
  assert.ok(rawStored.includes("john_6_11"));
  assert.equal(rawStored.includes("PrivateTestPrayerXylophone99"), false, "Personal prayer text must NEVER be persisted");
  assert.equal(rawStored.includes("SecretChild77"), false, "Personal name/label must NEVER be persisted");

  // Second session hydration + Thankful Bible tabs & strict canvas rendering
  const reloaded = api.loadSavedProgress(mockStorage);
  const s2 = api.createInitialState({ skipOpening: true, savedProgress: reloaded });
  assert.equal(s2.ageMode, "adventurer");
  assert.equal(s2.langMode, "zh");
  assert.deepEqual(s2.unlockedStories, ["loaves_and_fish"]);
  assert.ok(s2.savedVerses.includes("john_6_11"));
  assert.ok(s2.gardenDecorations.includes("family"));

  api.applyAction(s2, { type: "OPEN_THANKFUL_BIBLE" });
  assert.equal(s2.phase, "thankful_bible");
  const ctx = makeStrictCanvasCtx();
  for (const tab of ["stories", "verses", "songs", "kindness"]) {
    api.applyAction(s2, { type: "SET_THANKFUL_BIBLE_TAB", tab });
    api.renderStageCanvas(ctx, s2);
  }

  // Confirmed 2-step reset: cancel keeps progress; confirm clears only STORAGE_KEY
  api.applyAction(s2, { type: "REQUEST_PROGRESS_RESET" });
  assert.equal(s2.thankfulBible.confirmReset, true);
  api.applyAction(s2, { type: "CANCEL_PROGRESS_RESET" });
  assert.equal(s2.unlockedStories.length, 1);

  api.applyAction(s2, { type: "REQUEST_PROGRESS_RESET" });
  api.applyAction(s2, { type: "CONFIRM_PROGRESS_RESET" });
  api.resetSavedProgress(mockStorage);
  assert.equal(s2.unlockedStories.length, 0);
  assert.equal(s2.savedVerses.length, 0);
  assert.equal(mockStorage.getItem(api.STORAGE_KEY), null);
  assert.equal(mockStorage.getItem("unrelated_game_key"), "preserve_me", "Unrelated storage keys must survive reset");

  // Error recovery: corrupted JSON, wrong schemaVersion, denied storage
  mockStorage.setItem(api.STORAGE_KEY, "{corrupted_json!!!");
  const recCorrupt = api.loadSavedProgress(mockStorage);
  assert.equal(recCorrupt.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(recCorrupt.unlockedStories.length, 0);

  mockStorage.setItem(api.STORAGE_KEY, JSON.stringify({ schemaVersion: 99, unlockedStories: ["loaves_and_fish"] }));
  const recBadVer = api.loadSavedProgress(mockStorage);
  assert.equal(recBadVer.unlockedStories.length, 0, "Unknown schemaVersion recovers to clean defaults");

  const sanitizedBadIds = api.sanitizeLoadedProgress({
    schemaVersion: api.SCHEMA_VERSION,
    unlockedStories: ["loaves_and_fish", "bogus_stage"],
    gardenDecorations: ["family", "personal_injected_name"],
    bestScores: { loaves_and_fish: { stars: 99, score: -5 } }
  });
  assert.deepEqual(sanitizedBadIds.unlockedStories, ["loaves_and_fish"]);
  assert.deepEqual(sanitizedBadIds.gardenDecorations, ["family"]);
  assert.equal(sanitizedBadIds.bestScores.loaves_and_fish.stars, 3);
  assert.equal(sanitizedBadIds.bestScores.loaves_and_fish.score, 0);

  const deniedStorage = {
    getItem() { throw new Error("SecurityError"); },
    setItem() { throw new Error("QuotaExceededError"); },
    removeItem() { throw new Error("SecurityError"); }
  };
  assert.equal(api.saveProgress(saved, deniedStorage), false);
  const deniedLoad = api.loadSavedProgress(deniedStorage);
  assert.equal(deniedLoad.schemaVersion, api.SCHEMA_VERSION);
  api.resetSavedProgress(deniedStorage);
}

testOpeningAndPrayerNeutralityAndReplay();
testMultiplayerPassAndPlayHandoffs();
testExplorer67DoveHelperAndRelaxedFlow();
testAdventurer89TimeoutFallthroughAndQuizzes();
testMusicRoomAndHymnScores();
testM5StoragePrivacyBibleAndReset();
testBilingualLocalizationAndAsciiSources();
testAssetStoreAndWebSpeech();
testStrictCanvasRenderingAllSubphases();
console.log("thankful_jesus tests passed (9/9 suites)");
