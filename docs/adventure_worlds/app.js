import { forks } from "./forks.js";
import { sceneArt, storyOutcomeArt, rpgVisuals } from "./art.js";
import { worlds, normalClues, chapterRewards, storyDialogue, readingReasons, storyTransitions } from "./content.js";
import { KEY, fresh, restore, complete, tokens, progressKey, heroLevel, heroRank, routeKey, shuffleChoices, solveBanner, awardChineseStar, countStars, chapterSteps, nextSceneLabel } from "./engine.js";
import { createRpgState, mountRpgStage } from "./rpg.js";
const root = document.querySelector("#game");
let save = fresh();
try {
    save = restore(localStorage.getItem(KEY));
}
catch { /* private browsing */ }
let world;
let index = 0, helped = false, usedEnglish = false, firstTry = true, solved = false, english = false, earnedStar = false, feedback = "", points = 0, levelBefore = 1, audioStatus = "", attempt = 0;
let playStyle = "rpg";
let rpgState = null;
let cleanupRpg = null;
let replaying = false;
let replayRoutes = {};
let choiceOrder = [0, 1, 2];
const revealed = new Set();
function el(tag, text = "", cls = "") {
    const e = document.createElement(tag);
    e.textContent = text;
    e.className = cls;
    return e;
}
function persist() { try {
    localStorage.setItem(KEY, JSON.stringify(save));
}
catch { /* game continues in memory */ } }
function btn(label, fn, cls = "") {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.className = cls;
    b.onclick = fn;
    return b;
}
function speak(line, slow = false) {
    helped = true;
    const status = document.querySelector("#audio-status");
    const report = (message) => { if (status && status.isConnected) {
        audioStatus = message;
        status.textContent = message;
    } };
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        report("Audio unavailable. Use pinyin or English.");
        return;
    }
    const u = new SpeechSynthesisUtterance(tokens(line).map(t => t.zh).join(""));
    u.lang = "zh-CN";
    u.rate = slow ? 0.55 : 0.85;
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.toLowerCase().startsWith("zh-cn")) ?? voices.find(v => v.lang.toLowerCase().startsWith("zh"));
    if (voice)
        u.voice = voice;
    else if (voices.length) {
        report("No Mandarin voice found. Enable a Chinese voice on your device or use pinyin.");
        return;
    }
    u.onerror = event => { if (event.error !== "canceled" && event.error !== "interrupted")
        report("Audio unavailable. Use pinyin or English."); };
    u.onend = () => report("");
    speechSynthesis.cancel();
    report(slow ? "Reading slowly…" : "Listening…");
    speechSynthesis.speak(u);
}
function reading(line, interactive = true) {
    const box = el("span", "", "reading");
    box.lang = "zh-Hans";
    for (const { zh, py } of tokens(line)) {
        if (!py) {
            box.append(el("span", zh, "punct"));
            continue;
        }
        const r = document.createElement("ruby");
        r.append(document.createTextNode(zh));
        const rt = document.createElement("rt");
        rt.textContent = py;
        const show = save.mode === "all" || revealed.has(zh) || (save.mode === "adaptive" && (save.words[zh] ?? 0) < 2);
        rt.classList.toggle("hidden-pinyin", !show);
        r.append(rt);
        if (interactive) {
            const b = btn("", () => { helped = true; revealed.add(zh); rt.classList.remove("hidden-pinyin"); speak(zh + "|" + py, true); }, "word");
            b.setAttribute("aria-label", zh + " – hear word and show pinyin");
            b.append(r);
            box.append(b);
        }
        else
            box.append(r);
    }
    return box;
}
function resetScene() {
    if (cleanupRpg) {
        cleanupRpg();
        cleanupRpg = null;
    }
    rpgState = null;
    choiceOrder = shuffleChoices([0, 1, 2]);
    helped = false;
    usedEnglish = false;
    firstTry = true;
    solved = false;
    english = false;
    earnedStar = false;
    feedback = "";
    points = 0;
    levelBefore = heroLevel(save.xp);
    audioStatus = "";
    attempt = 0;
    revealed.clear();
    if ("speechSynthesis" in window)
        speechSynthesis.cancel();
}
function open(w, replay = false) {
    world = w;
    replaying = replay;
    replayRoutes = {};
    index = replay ? 0 : Math.min(save.progress[progressKey(w.id, save.difficulty)] ?? 0, w.scenes.length);
    resetScene();
    render();
}
function modeControl() {
    const wrap = el("label", "Pinyin / 拼音 ", "setting");
    const select = document.createElement("select");
    for (const [value, label] of [["all", "Always show"], ["tap", "Tap words"], ["adaptive", "Learning mode"]]) {
        const opt = document.createElement("option");
        opt.value = value;
        opt.textContent = label;
        select.append(opt);
    }
    select.value = save.mode;
    select.onchange = () => { if (world && !solved)
        helped = true; save.mode = select.value; persist(); render(); };
    wrap.append(select);
    return wrap;
}
function difficultyControl() {
    const wrap = el("label", "Difficulty / 难度 ", "setting");
    const select = document.createElement("select");
    for (const [value, label] of [["easy", "Easy · 简单"], ["normal", "Normal · 普通"]]) {
        const opt = document.createElement("option");
        opt.value = value;
        opt.textContent = label;
        select.append(opt);
    }
    select.value = save.difficulty;
    select.onchange = () => { save.difficulty = select.value; persist(); render(); };
    wrap.append(select);
    return wrap;
}
function heroCard() {
    const level = heroLevel(save.xp);
    const boosted = solved && points > 0;
    const hero = el("section", "", boosted ? "hero hero-boost" : "hero");
    const details = el("div", "", "hero-details");
    const header = el("div", "", "hero-head");
    header.append(el("strong", "Level " + level + " · " + heroRank(level)));
    if (boosted)
        header.append(el("span", "+" + points + " XP", "xp-chip"));
    details.append(header, el("span", (save.xp % 100) + " / 100 XP to next level", "progress"));
    const meter = document.createElement("progress");
    meter.max = 100;
    meter.value = save.xp % 100;
    meter.setAttribute("aria-label", "XP towards next level");
    details.append(meter);
    hero.append(el("div", "🧭", "hero-icon"), details);
    return hero;
}
function resolveChoice(w, line, outcome, correct) {
    if (solved)
        return;
    attempt++;
    feedback = outcome;
    if (correct) {
        solved = true;
        levelBefore = heroLevel(save.xp);
        const pk = progressKey(w.id, save.difficulty);
        points = complete(save, pk, index, line, helped, firstTry);
        earnedStar = awardChineseStar(save, pk, index, usedEnglish, firstTry);
        persist();
    }
    else {
        firstTry = false;
    }
    render();
}
function inventoryBelt(w) {
    const count = Math.min(save.progress[progressKey(w.id, save.difficulty)] ?? 0, w.scenes.length);
    const unlocked = Math.floor(count / 4);
    const belt = el("section", "", "panel rpg-inventory");
    belt.append(el("div", "🎒 RPG INVENTORY · 随身宝物", "eyebrow"));
    const slots = el("div", "", "inventory-slots");
    chapterRewards[w.id].forEach((item, i) => {
        const slot = el("div", i < unlocked ? item : "❓ Chapter " + (i + 1) + " Treasure", i < unlocked ? "inv-slot unlocked" : "inv-slot");
        slots.append(slot);
    });
    belt.append(slots);
    return belt;
}
function render() {
    if (cleanupRpg) {
        cleanupRpg();
        cleanupRpg = null;
    }
    root.replaceChildren();
    const bar = el("div", "", "bar");
    const totalStars = countStars(save);
    const styleBtn = btn(playStyle === "rpg" ? "📖 Classic mode" : "🎮 RPG mode", () => { playStyle = playStyle === "rpg" ? "classic" : "rpg"; render(); }, "secondary");
    bar.append(btn("← Worlds", () => { world = undefined; resetScene(); render(); }, "secondary"), el("strong", "✦ " + save.xp + " XP · ⭐ " + totalStars), styleBtn, modeControl());
    root.append(bar, heroCard());
    if (!world) {
        root.append(difficultyControl());
        const intro = el("section", "", "intro");
        intro.append(el("div", "✧ PLAYABLE CHINESE STORY RPG ✧", "eyebrow"), el("h1", "Adventure Worlds"), el("h2", "中文奇幻之旅"), el("p", "Fly and explore live 2D story maps, talk to scouts to unlock Chinese clues, collect vocabulary stardust, and use what you read to break traps and earn ⭐ Chinese Master Stars!"));
        root.append(intro);
        const grid = el("div", "", "worlds");
        for (const w of worlds) {
            const pk = progressKey(w.id, save.difficulty);
            const count = Math.min(save.progress[pk] ?? 0, w.scenes.length);
            const stars = countStars(save, pk);
            const card = btn("", () => open(w), "world");
            card.style.setProperty("--accent", w.color);
            card.append(sceneArt(w.id, 0, w.scenes[0][1]), el("strong", w.title), el("span", w.zh, "zh"), el("span", w.subtitle), el("span", count + " / " + w.scenes.length + " scenes • ⭐ " + stars + "/" + w.scenes.length, "progress"));
            grid.append(card);
        }
        root.append(grid);
        const journal = el("section", "", "panel");
        journal.append(el("h2", "My treasure journal · 宝物"), el("p", "Treasure collection & ⭐ Chinese Master Stars (earned by solving scenes on the first try without English help). Easy and Normal have separate progress."));
        const rewards = worlds.flatMap(w => chapterRewards[w.id].slice(0, Math.floor(Math.min(w.scenes.length, save.progress[progressKey(w.id, save.difficulty)] ?? 0) / 4)));
        journal.append(el("p", rewards.length ? rewards.join("  •  ") : "Your collection is waiting!"));
        const words = Object.entries(save.words).filter(([, n]) => n >= 2).map(([word]) => word);
        journal.append(el("h3", "Reading practice · 阅读练习"), el("p", words.length ? "Words seen in at least two unassisted first-try Tap words scenes (not a mastery test): " + words.join("、") : "Pinyin is on by default. Try Tap words mode when ready; Learning mode hides only words practiced twice without help."));
        const routeNotes = worlds.flatMap(w => Object.entries(forks[w.id]).flatMap(([at, f]) => { const choice = save.routes[routeKey(progressKey(w.id, save.difficulty), Number(at))]; return choice === undefined ? [] : [w.title + ": " + f.paths[choice].title]; }));
        if (routeNotes.length)
            journal.append(el("h3", "My route journal · 路线"), el("p", routeNotes.join(" • ")));
        root.append(journal);
        return;
    }
    const w = world;
    const title = el("section", "", "chapter");
    title.style.setProperty("--accent", w.color);
    title.append(el("span", w.icon, "chapter-icon"), el("div", w.title + " · " + w.zh + " · " + (save.difficulty === "easy" ? "Easy" : "Normal"), "eyebrow"));
    if (index >= w.scenes.length) {
        title.append(el("h1", "Adventure complete!"), el("div", w.trophy, "world-icon"), el("h2", chapterRewards[w.id][2]), el("p", "Replay the story and try the other routes, or chase all 12 ⭐ Chinese Master Stars!"));
        root.append(title, inventoryBelt(w), btn("Replay & choose new routes", () => open(w, true)), btn("Choose another world", () => { world = undefined; resetScene(); render(); }, "secondary"));
        return;
    }
    const key = progressKey(w.id, save.difficulty);
    const routes = replaying ? replayRoutes : save.routes;
    const fork = forks[w.id]?.[index];
    const rk = routeKey(key, index);
    if (fork && routes[rk] === undefined) {
        title.append(el("h1", "Choose your route · 选择路线"), sceneArt(w.id, index, w.scenes[index][1]), el("p", "Both routes are real adventures. Neither is wrong; each has its own story and Chinese challenge."));
        root.append(title);
        const choices = el("section", "", "fork-grid");
        fork.paths.forEach((path, i) => {
            const card = el("div", "", "panel fork-option");
            const go = btn("", () => { routes[rk] = i; if (!replaying)
                persist(); resetScene(); render(); window.scrollTo(0, 0); }, "action");
            go.append(reading(path.label, false));
            card.append(el("p", path.title), go, btn("🔊 Listen", () => speak(path.label, true), "word-help"));
            choices.append(card);
        });
        root.append(choices);
        const status = el("p", "", "translation");
        status.id = "audio-status";
        status.setAttribute("role", "status");
        root.append(status);
        return;
    }
    const alternate = fork && routes[rk] === 1;
    const [name, icon, story, easyLine, easyTranslation, easyOptions] = alternate ? fork.alternate : w.scenes[index];
    const [line, translation] = save.difficulty === "normal" ? (alternate ? fork.normal : normalClues[w.id][index]) : [easyLine, easyTranslation];
    const options = easyOptions;
    const reason = readingReasons[w.id + ":" + index + (alternate ? ":alt" : "")];
    const dialogue = alternate ? fork.dialogue : storyDialogue[w.id][index];
    const previous = forks[w.id]?.[index - 1];
    const previousRoute = routes[routeKey(key, index - 1)];
    title.append(el("span", "CHAPTER " + (Math.floor(index / 4) + 1) + " / 3 · SCENE " + (index + 1) + " / " + w.scenes.length, "progress"));
    const trailTitles = w.scenes.map((s, i) => routes[routeKey(key, i)] === 1 && forks[w.id]?.[i] ? forks[w.id][i].alternate[0] : s[0]);
    const trailBar = el("ol", "", "chapter-trail");
    for (const step of chapterSteps(trailTitles, index)) {
        const marker = step.state === "done" ? "✓ " : step.state === "current" ? "★ " : step.number + ". ";
        trailBar.append(el("li", marker + step.title, "trail-step is-" + step.state));
    }
    title.append(trailBar);
    if (playStyle === "classic")
        title.append(sceneArt(w.id, index, icon, alternate ? 1 : 0));
    title.append(el("h1", name));
    const bridge = previous && previousRoute !== undefined ? previous.follow[previousRoute] : storyTransitions[w.id]?.[index];
    if (bridge)
        title.append(el("p", "🔗 " + bridge, "route-memory"));
    title.append(el("p", story));
    title.append(el("p", dialogue, "dialogue"));
    root.append(title);
    if (playStyle === "rpg") {
        if (!rpgState || rpgState.world !== w.id || rpgState.index !== index) {
            rpgState = createRpgState(w.id, index, line, options, choiceOrder);
        }
        const activeState = rpgState;
        const mounted = mountRpgStage(activeState, rpgVisuals(w.id, index, alternate ? 1 : 0), {
            variant: alternate ? 1 : 0,
            showEnglish: english,
            showPinyin: save.mode === "all",
            onUnlockClue: () => {
                if (!activeState.clueUnlocked)
                    activeState.clueUnlocked = true;
                render();
            },
            onSpeakClue: () => speak(line),
            onZoneAction: (zone, result) => {
                resolveChoice(w, line, zone.outcome, result === "correct");
            },
            onLockedAttempt: () => {
                /* Handled in-place by the RPG map's LOCKED! bounce and comic toast. */
            },
            onSpeak: (text) => speak(text, true),
            onEnterPortal: () => { index++; resetScene(); render(); window.scrollTo(0, 0); }
        });
        cleanupRpg = mounted.destroy;
        root.append(mounted.element);
    }
    const clueLocked = playStyle === "rpg" && rpgState && !rpgState.clueUnlocked && !solved;
    const clue = el("section", "", "panel clue");
    if (clueLocked && rpgState) {
        const lockedState = rpgState;
        clue.append(el("div", "📜 SCOUT INTEL LOCKED · 寻找情报", "eyebrow"), el("p", "Fly or tap over to the glowing Scout (📜) in the RPG world above to unlock the Chinese clue and unseal the 3 portals!"), btn("🧭 Fly to Scout →", () => { lockedState.target = { x: lockedState.npc.x, y: lockedState.npc.y }; }, "secondary"));
    }
    else {
        clue.append(el("div", "中文线索 · Chinese clue", "eyebrow"), reading(line));
        const tools = el("div", "", "tools");
        tools.append(btn("🔊 Read aloud", () => speak(line), "secondary"), btn("🐢 Slow reading", () => speak(line, true), "secondary"), btn(english ? "Hide English" : "English help", () => { english = !english; if (english)
            usedEnglish = true; helped = true; render(); }, "secondary"));
        clue.append(tools, el("p", "Tap any Chinese word to hear it & see pinyin. Solve without English help on your 1st try for a ⭐ Chinese Master Star!", "translation"));
        const status = el("p", audioStatus, "translation");
        status.id = "audio-status";
        status.setAttribute("role", "status");
        clue.append(status);
        if (english)
            clue.append(el("p", translation, "translation"));
    }
    root.append(clue);
    if (playStyle === "classic") {
        const actions = el("section", "", "actions");
        actions.append(el("h2", "Read the whole clue. What will you do?"));
        const ordered = choiceOrder.map(i => options[i]);
        for (const [label, meaning, outcome, correct] of ordered) {
            const row = el("div", "", "choice");
            const b = btn("", () => resolveChoice(w, line, outcome, correct), "action");
            b.append(reading(label, false));
            b.disabled = solved;
            row.append(b);
            row.append(btn("🔊 Listen to choice", () => speak(label, true), "word-help"));
            if (english)
                row.append(el("p", meaning, "translation"));
            if (save.mode !== "all") {
                row.append(btn("Show pinyin", () => { helped = true; for (const t of tokens(label))
                    revealed.add(t.zh); render(); }, "word-help"));
            }
            actions.append(row);
        }
        root.append(actions);
    }
    if (feedback) {
        const result = el("section", "", "panel result");
        result.setAttribute("role", "status");
        const stage = storyOutcomeArt(w.id, index, w.scenes.length, solved, alternate ? 1 : 0, points);
        stage.dataset.attempt = String(attempt);
        const banner = solveBanner(firstTry, helped);
        result.append(stage, el("h2", solved ? banner.title : "💥 Plot twist!"));
        if (solved && banner.badge)
            result.append(el("span", banner.badge, "sharp-badge"));
        if (solved && earnedStar)
            result.append(el("span", "⭐ Chinese Master Star earned!", "star-badge"));
        result.append(el("p", feedback));
        if (solved) {
            result.append(el("p", "Why it works: " + reason, "reading-reason"), el("p", points ? "+" + points + " XP · Quest complete!" : "Replay complete — no extra XP.", "progress"));
            if (heroLevel(save.xp) > levelBefore)
                result.append(el("h2", "🎉 Level up! Level " + heroLevel(save.xp), "level-up"));
            if ((index + 1) % 4 === 0)
                result.append(el("h2", "🎁 Chapter treasure: " + chapterRewards[w.id][Math.floor(index / 4)], "level-up"));
            const nextBtnText = nextSceneLabel(w.scenes.length, index, w.scenes[index + 1]?.[0], Boolean(forks[w.id]?.[index + 1]));
            result.append(btn(nextBtnText, () => { index++; resetScene(); render(); window.scrollTo(0, 0); }));
            if ((index + 1) % 4 === 0 && index + 1 < w.scenes.length)
                result.append(btn("Save & take a break", () => { world = undefined; resetScene(); render(); }, "secondary"));
        }
        else
            result.append(el("p", "Check the Chinese clue and fly to another portal!", "translation"));
        if (playStyle === "classic") {
            const actionsNode = root.querySelector(".actions");
            if (actionsNode)
                root.insertBefore(result, actionsNode);
            else
                root.append(result);
            result.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        else {
            root.append(result);
            if (solved)
                result.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }
    if (playStyle === "rpg")
        root.append(inventoryBelt(w));
}
render();
