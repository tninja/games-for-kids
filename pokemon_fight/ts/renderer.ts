import { HEIGHT, WIDTH, hero, type ArtId, type Point } from "./data";
import { type Actor, type ArenaGame, type Enemy, type Shot } from "./game";
import { Artwork } from "./artwork";
import { arenaView, type ArenaView } from "./view";
import { MOONLIGHT_RADIUS, MOONLIGHT_SECONDS } from "./woodland";
import { clamp } from "./physics";
import { ArenaLighting } from "./lighting";
import { evolutionField, evolutionScene } from "./evolution-effects";
import { landscape } from "./environment";
import { BattleParticles, EffectsQuality } from "./particles";
import { CardMotion, foil } from "./card-animation";
import { drawSpecialMove } from "./special-effects";

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number): void {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}
function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number): void {
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2);
}
function star(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, points = 4): void {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / points;
    const r = i % 2 ? radius * 0.38 : radius;
    if (i === 0) ctx.moveTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
    else ctx.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
  }
  ctx.closePath();
}

export class ArenaRenderer {
  private ctx: CanvasRenderingContext2D;
  private cssWidth = 1000;
  private cssHeight = 620;
  private dpr = 1;
  private camera: { x: number; y: number } | undefined;
  private previousTime = 0;
  private previousFrame = 0;
  private scene?: ArenaGame;
  private practice = false;
  private lighting = new ArenaLighting();
  private particles = new BattleParticles();
  private motion = new CardMotion();
  private quality = new EffectsQuality();
  private portraitScale = 1;
  readonly reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  constructor(readonly canvas: HTMLCanvasElement, readonly art: Artwork) {
    this.ctx = canvas.getContext("2d")!;
  }
  resize(): void {
    const bounds = this.canvas.getBoundingClientRect();
    this.cssWidth = Math.max(1, bounds.width);
    this.cssHeight = Math.max(1, bounds.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.quality.budget.dpr);
    this.canvas.width = Math.round(this.cssWidth * this.dpr);
    this.canvas.height = Math.round(this.cssHeight * this.dpr);
    this.camera = undefined;
  }
  draw(game: ArenaGame, frameTime: number): void {
    const practice = game.stage === "PRACTICE";
    const active = game.phase === "playing" || game.phase === "practice";
    const time = practice ? game.practiceTime : game.elapsed;
    if (game !== this.scene || this.practice !== practice) {
      this.scene = game; this.practice = practice;
      this.previousTime = time; this.previousFrame = 0;
      this.lighting.reset(); this.particles.reset(); this.motion = new CardMotion(); this.camera = undefined;
    }
    const interval = active && this.previousFrame ? frameTime - this.previousFrame : 0;
    if (this.quality.sample(interval)) {
      const camera = this.camera;
      this.resize();
      this.camera = camera;
    }
    this.previousFrame = active ? frameTime : 0;
    if (!this.reducedMotion) this.particles.update(Math.max(0, time - this.previousTime), game.shots, game.impacts, this.quality.budget);
    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
    ctx.fillStyle = game.level.colors.edge; ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);
    const closeup = window.matchMedia("(pointer: coarse)").matches || this.cssWidth < 700;
    const target = game.enemies.find(enemy => enemy.id === game.targetId && enemy.hp > 0);
    const view = arenaView(this.cssWidth, this.cssHeight, game.player, target, closeup);
    if (view.closeup && this.camera && !this.reducedMotion) {
      const blend = 1 - Math.exp(-Math.min(0.1, Math.max(0, time - this.previousTime)) * 10);
      view.x = this.camera.x + (view.x - this.camera.x) * blend;
      view.y = this.camera.y + (view.y - this.camera.y) * blend;
    }
    this.previousTime = time; this.camera = { x: view.x, y: view.y };
    this.portraitScale = view.closeup ? 1.2 : 1;
    ctx.save();
    ctx.translate(this.cssWidth / 2, this.cssHeight / 2);
    ctx.scale(view.scale, view.scale);
    ctx.translate(-view.x, -view.y);
    this.field(time, game);
    if (game.stage !== "PRACTICE") { this.goals(game, time); this.crystalPillars(game, time); this.moonLanterns(game); this.adventureTricks(game); }
    this.comboFields(game);
    for (const flame of game.flames) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, flame.life) * 0.8;
      ctx.fillStyle = "#ffab4e32"; ctx.strokeStyle = "#b8f2d2"; ctx.lineWidth = 2;
      circle(ctx, flame.x, flame.y, flame.radius); ctx.fill();
      ctx.setLineDash([5, 10]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#b8f2d2"; star(ctx, flame.x, flame.y, 11); ctx.fill();
      for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3 + flame.id;
        const radius = flame.radius * (i % 2 ? 0.56 : 0.2);
        this.flame(flame.x + Math.cos(angle) * radius, flame.y + Math.sin(angle) * radius, 9 + (this.reducedMotion ? 0 : Math.sin(time * 8 + i) * 2), "#ffad55");
      }
      ctx.restore();
    }
    this.lighting.draw(ctx, game, time, this.quality.budget.density, this.reducedMotion);
    evolutionField(ctx, game, this.reducedMotion);
    this.specialMoves(game);
    this.particles.draw(ctx);
    for (const enemy of game.enemies) {
      if ((enemy.windup ?? 0) <= 0) continue;
      const end = game.chargeEnd(enemy);
      const angle = Math.atan2(end.y - enemy.y, end.x - enemy.x);
      ctx.save(); ctx.translate(enemy.x, enemy.y); ctx.rotate(angle);
      const length = Math.hypot(end.x - enemy.x, end.y - enemy.y);
      ctx.fillStyle = "#ffad4a33"; ctx.strokeStyle = "#ffe0a4"; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
      rounded(ctx, 0, -20, Math.max(12, length), 40, 8); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    for (const hazard of game.hazards) {
      const progress = 1 - Math.max(0, hazard.wait) / hazard.duration;
      ctx.save();
      ctx.fillStyle = hazard.payload === "acid" ? hazard.fired ? "#a9ba4b88" : "#b4ce4d44" : hazard.payload === "meteor" ? "#acb8ff55" : hazard.fired ? "#fff0bd99" : "#ff675e44";
      ctx.strokeStyle = hazard.payload === "acid" ? "#ffb080" : hazard.fired ? "#fff1b4" : "#ffe0c6";
      ctx.lineWidth = hazard.fired ? 6 : 3;
      ctx.setLineDash(hazard.fired ? [] : [11, 7]);
      if (hazard.kind === "circle") {
        circle(ctx, hazard.x, hazard.y, hazard.radius); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]); circle(ctx, hazard.x, hazard.y, hazard.radius * progress); ctx.stroke();
        if (hazard.payload === "acid") {
          ctx.strokeStyle = "#f1f5a4"; ctx.lineWidth = 2;
          for (let i = 0; i < 3; i++) { circle(ctx, hazard.x - 22 + i * 22, hazard.y + (i % 2 ? 15 : -10), 7 + i * 2); ctx.stroke(); }
        }
      } else {
        const angle = Math.atan2(hazard.end.y - hazard.y, hazard.end.x - hazard.x);
        const length = Math.hypot(hazard.end.x - hazard.x, hazard.end.y - hazard.y);
        ctx.translate(hazard.x, hazard.y); ctx.rotate(angle);
        rounded(ctx, 0, -hazard.radius, length, hazard.radius * 2, 10); ctx.fill(); ctx.stroke();
        ctx.globalAlpha = 0.65; ctx.fillStyle = "#ffb896";
        ctx.fillRect(0, -hazard.radius + 5, length * progress, 7);
      }
      ctx.restore();
    }
    for (const item of game.pickups) {
      ctx.save();
      ctx.translate(item.x, item.y + (this.reducedMotion ? 0 : Math.sin(time * 3 + item.id) * 3));
      ctx.shadowColor = item.kind === "health" ? "#b3ffce" : "#ffe49a";
      ctx.shadowBlur = this.quality.budget.dpr === 1 ? 0 : 12; ctx.fillStyle = item.kind === "health" ? "#c4ffcb" : "#ffe49a";
      if (item.kind === "health") {
        rounded(ctx, -7, -13, 14, 26, 3); ctx.fill(); rounded(ctx, -13, -7, 26, 14, 3); ctx.fill();
      } else if (item.kind === "crystal") {
        ctx.strokeStyle = "#9beaff"; ctx.lineWidth = 4;
        circle(ctx, 0, 0, 26); ctx.stroke();
        ctx.fillStyle = "#9beaff44"; circle(ctx, 0, 0, 21); ctx.fill();
        ctx.fillStyle = "#fff0a8"; star(ctx, 0, 0, 21, 6); ctx.fill();
        ctx.shadowBlur = 0; ctx.fillStyle = "#fff9df"; ctx.font = "bold 16px system-ui"; ctx.textAlign = "center";
        ctx.fillText("POWER", 0, -35);
      } else { star(ctx, 0, 0, 14); ctx.fill(); }
      ctx.restore();
    }
    if (game.stage === "PRACTICE") {
      ctx.save();
      ctx.strokeStyle = "#fff2b2"; ctx.lineWidth = 3; ctx.setLineDash([9, 7]);
      circle(ctx, 365, 485, 40); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ffe49a"; star(ctx, 365, 485, 20); ctx.fill();
      ctx.restore();
    }
    const actors: (Actor | Enemy)[] = [game.player, ...(game.buddy ? [game.buddy] : []), ...game.enemies];
    actors.sort((a, b) => a.y - b.y);
    for (const actor of actors) {
      this.actor(actor, actor === game.player ? "player" : actor === game.buddy ? "buddy" : "enemy", time, actor.id === game.targetId, game.comboForActor(actor)?.name,
        actor === game.player ? game.upgradesTaken.length : actor === game.buddy ? game.buddyUpgrades.length : 0);
    }
    this.friendlySpirits(game);
    this.fireflySwarms(game, time);
    for (const shot of game.shots) {
      if (this.cardShot(shot)) continue;
      ctx.save();
      if (shot.kind === "metal") {
        const radius = Math.max(2, Math.hypot(shot.x - shot.from!.x, shot.y - shot.from!.y));
        const angle = Math.atan2(shot.vy, shot.vx);
        const spread = shot.spread ?? 0.58;
        ctx.translate(shot.from!.x, shot.from!.y); ctx.rotate(angle);
        ctx.strokeStyle = "#ffe6a3"; ctx.fillStyle = "#ffd56a60"; ctx.lineWidth = shot.charged ? 8 : 5; ctx.shadowColor = "#ffd56a"; ctx.shadowBlur = this.quality.budget.dpr === 1 ? 0 : 12;
        ctx.beginPath(); ctx.arc(0, 0, radius, -spread, spread); ctx.arc(0, 0, Math.max(1, radius - 24), spread, -spread, true); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, radius, -spread, spread); ctx.stroke();
        if (spread >= Math.PI) {
          ctx.fillStyle = "#fff4b5";
          for (let i = 0; i < 8; i++) { const angle = i * Math.PI / 4; star(ctx, Math.cos(angle) * radius, Math.sin(angle) * radius, 7); ctx.fill(); }
        }
        ctx.restore(); continue;
      }
      if (shot.kind === "fire") {
        const progress = Math.min(1, (shot.age ?? 0) / shot.duration!);
        const lift = Math.sin(progress * Math.PI) * 85;
        ctx.strokeStyle = "#b8f2d299"; ctx.lineWidth = 2; ctx.setLineDash([5, 7]);
        circle(ctx, shot.to!.x, shot.to!.y, shot.splash * 0.65); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#132c3144"; ctx.beginPath(); ctx.ellipse(shot.x, shot.y + 2, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.shadowColor = "#ff9c50"; ctx.shadowBlur = this.quality.budget.dpr === 1 ? 0 : 18;
        this.flame(shot.x, shot.y - lift, shot.charged ? 30 : 19, "#ff934d");
        ctx.restore(); continue;
      }
      if (shot.kind === "ghost") {
        for (let i = 2; i > 0; i--) {
          ctx.globalAlpha = 0.25 / i;
          circle(ctx, shot.x - shot.vx * i * 0.065, shot.y - shot.vy * i * 0.065 + Math.sin((shot.age ?? 0) * 14 + i) * 5, 9 - i * 2);
          ctx.fillStyle = shot.ally ? "#c6a0ff" : "#ff9abb"; ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.shadowColor = "#c6a0ff"; ctx.shadowBlur = this.quality.budget.dpr === 1 ? 0 : 15;
        this.flame(shot.x, shot.y, shot.ultimate ? 28 : shot.charged ? 20 : 15, shot.ally ? "#bda0ff" : "#ff8faf");
        ctx.fillStyle = "#273044"; circle(ctx, shot.x - 3, shot.y, 1.7); ctx.fill(); circle(ctx, shot.x + 3, shot.y, 1.7); ctx.fill();
        ctx.restore(); continue;
      }
      if (shot.kind === "water") {
        ctx.strokeStyle = "#71dbff55"; ctx.lineWidth = 4; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(shot.x - shot.vx * 0.03, shot.y - shot.vy * 0.03); ctx.lineTo(shot.x, shot.y); ctx.stroke();
        ctx.translate(shot.x, shot.y); ctx.rotate((this.reducedMotion ? 0 : time * 15) * (shot.returning ? -1 : 1));
        ctx.fillStyle = shot.ally ? "#75dcff" : "#ff8c9f"; ctx.strokeStyle = shot.ally ? "#e5ffff" : "#ffe5d6"; ctx.lineWidth = 2;
        star(ctx, 0, 0, shot.ultimate ? 37 : shot.charged ? 18 : 13); ctx.fill(); ctx.stroke(); circle(ctx, 0, 0, 3); ctx.stroke();
        ctx.restore(); continue;
      }
      ctx.lineWidth = shot.radius * 1.3; ctx.lineCap = "round"; ctx.strokeStyle = shot.color + "88";
      ctx.beginPath(); ctx.moveTo(shot.x - shot.vx * 0.035, shot.y - shot.vy * 0.035); ctx.lineTo(shot.x, shot.y); ctx.stroke();
      ctx.fillStyle = shot.color; ctx.shadowColor = shot.color; ctx.shadowBlur = 10;
      circle(ctx, shot.x, shot.y, shot.radius); ctx.fill();
      ctx.strokeStyle = "#fff9df"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    }
    for (const effect of game.effects) {
      const progress = 1 - effect.life / effect.duration;
      ctx.save(); ctx.globalAlpha = (1 - progress) * 0.8; ctx.strokeStyle = effect.color; ctx.fillStyle = effect.color;
      ctx.lineWidth = effect.kind === "ring" ? 9 * (1 - progress) + 2 : 3;
      if (effect.kind === "fire") {
        for (let i = 0; i < 10; i++) {
          const angle = i * Math.PI / 5;
          this.flame(effect.x + Math.cos(angle) * effect.radius * progress, effect.y + Math.sin(angle) * effect.radius * progress, 16 * (1 - progress) + 3, "#ffac55");
        }
        ctx.restore(); continue;
      }
      if (effect.kind === "haunt") {
        for (let i = 0; i < 3; i++) {
          const angle = i * Math.PI * 2 / 3 + progress * 3;
          this.flame(effect.x + Math.cos(angle) * effect.radius * progress, effect.y + Math.sin(angle) * effect.radius * progress, 12, "#c6a0ff");
        }
        ctx.restore(); continue;
      }
      if (effect.kind === "shatter") {
        const split = this.reducedMotion ? 0.45 : progress;
        ctx.translate(effect.x, effect.y - 24 - 18 * split);
        ctx.strokeStyle = "#214260"; ctx.lineWidth = 2.5;
        for (const side of [-1, 1]) {
          ctx.save(); ctx.scale(side, 1); ctx.translate(3 + 20 * split, 0); ctx.rotate(0.5 * split);
          ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(16, -12); ctx.lineTo(15, 5);
          ctx.lineTo(0, 19); ctx.lineTo(5, 3); ctx.lineTo(-2, -1); ctx.lineTo(4, -9);
          ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        }
        ctx.restore(); continue;
      }
      if (effect.kind === "block") {
        ctx.translate(effect.x, effect.y - 22); ctx.rotate(-0.2 + progress * 0.3);
        ctx.beginPath(); ctx.moveTo(-15, -17); ctx.lineTo(15, -17); ctx.lineTo(15, 4); ctx.lineTo(0, 19); ctx.lineTo(-15, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore(); continue;
      }
      circle(ctx, effect.x, effect.y, effect.radius * (0.25 + progress * 0.75)); ctx.stroke();
      if (!this.reducedMotion) {
        for (let i = 0; i < 8; i++) {
          const angle = i * Math.PI / 4 + progress;
          star(ctx, effect.x + Math.cos(angle) * effect.radius * progress, effect.y + Math.sin(angle) * effect.radius * progress, 7 * (1 - progress)); ctx.fill();
        }
      }
      ctx.restore();
    }
    if (game.phase === "won") {
      for (let i = 0; i < 30; i++) {
        ctx.fillStyle = ["#ffe49a", "#a4f4d0", "#c6a0ff", "#ff9c78"][i % 4];
        star(ctx, 40 + i * 33 % 920, 30 + (i * 83 + (this.reducedMotion ? 0 : frameTime * 30)) % 550, 6 + i % 5); ctx.fill();
      }
    }
    ctx.restore();
    if (view.closeup) { this.indicators(game, view); this.goalIndicator(game, view); }
    if (game.evolution.intro > 0) evolutionScene(ctx, game, this.art, this.cssWidth, this.cssHeight, this.reducedMotion);
    else this.specialBanner(game);
  }
  private specialMoves(game: ArenaGame): void {
    for (const cast of game.specialCasts) drawSpecialMove(this.ctx, cast, this.reducedMotion);
  }
  private specialBanner(game: ArenaGame): void {
    const cast = game.featuredSpecial;
    if (!cast) return;
    const ctx = this.ctx, spec = hero(cast.hero);
    const width = Math.min(400, this.cssWidth - 20), height = this.cssHeight < 300 ? 54 : 64;
    const left = (this.cssWidth - width) / 2, top = 10;
    ctx.save(); ctx.globalAlpha = Math.min(1, cast.life / 0.3);
    ctx.fillStyle = "#18343af2"; ctx.strokeStyle = spec.color; ctx.lineWidth = 2;
    rounded(ctx, left, top, width, height, 12); ctx.fill(); ctx.stroke();
    ctx.save(); rounded(ctx, left + 7, top + 7, 64, height - 14, 8); ctx.clip();
    this.art.paint(ctx, cast.hero, left + 7, top + 7, 64, height - 14); ctx.restore();
    ctx.textAlign = "left"; ctx.fillStyle = spec.color;
    ctx.font = "bold 11px system-ui";
    ctx.fillText((cast.companion ? "BUDDY SPECIAL / " : "SPECIAL / ") + spec.name, left + 82, top + 21, width - 94);
    ctx.fillStyle = "#fff6db"; ctx.font = "bold " + (width < 330 ? 17 : 20) + "px system-ui";
    ctx.fillText(spec.special, left + 82, top + (height < 60 ? 42 : 47), width - 94);
    ctx.restore();
  }
  private flame(x: number, y: number, size: number, color: string): void {
    const ctx = this.ctx;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, -size); ctx.bezierCurveTo(size * 0.25, -size * 0.2, size, -size * 0.1, size * 0.65, size * 0.55);
    ctx.bezierCurveTo(size * 0.3, size, -size * 0.8, size * 0.8, -size * 0.65, size * 0.1);
    ctx.bezierCurveTo(-size * 0.5, -size * 0.4, -size * 0.1, -size * 0.3, 0, -size); ctx.fill();
    ctx.fillStyle = "#fff3d1"; circle(ctx, 0, size * 0.25, size * 0.3); ctx.fill(); ctx.restore();
  }
  private indicators(game: ArenaGame, view: ArenaView): void {
    const ctx = this.ctx;
    const targets = [game.boss, game.enemies.find(enemy => enemy.id === game.targetId), game.buddy,
      ...game.enemies.slice().sort((a, b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))];
    const seen = new Set<number>();
    let count = 0;
    for (const target of targets) {
      if (!target || seen.has(target.id) || target.hp <= 0) continue;
      seen.add(target.id);
      const x = this.cssWidth / 2 + (target.x - view.x) * view.scale;
      const y = this.cssHeight / 2 + (target.y - view.y) * view.scale;
      const baseWidth = target === game.boss ? 130 : target === game.buddy ? target.art === "steelix" ? 108 : 92 : 67;
      const portraitHalfWidth = baseWidth * this.portraitScale * view.scale / 2;
      const portraitHeight = (baseWidth * this.portraitScale * 0.66 + 16) * view.scale;
      if (x >= portraitHalfWidth && x <= this.cssWidth - portraitHalfWidth && y - portraitHeight >= 0 && y <= this.cssHeight - 28) continue;
      if (count++ >= 3) break;
      const px = clamp(x, 36, this.cssWidth - 36);
      const py = clamp(y - portraitHeight < 0 ? 32 : y, 32, Math.max(32, this.cssHeight - 35));
      ctx.save();
      rounded(ctx, px - 23, py - 17, 46, 34, 7); ctx.clip(); this.art.paint(ctx, target.art, px - 23, py - 17, 46, 34); ctx.restore();
      ctx.save(); ctx.strokeStyle = target === game.buddy ? "#b8f2d2" : "#ffe49a"; ctx.lineWidth = 2;
      rounded(ctx, px - 23, py - 17, 46, 34, 7); ctx.stroke();
      ctx.translate(px, py); ctx.rotate(Math.atan2(y - py, x - px));
      ctx.fillStyle = target === game.buddy ? "#b8f2d2" : "#ffe49a";
      ctx.beginPath(); ctx.moveTo(31, 0); ctx.lineTo(24, -5); ctx.lineTo(24, 5); ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
  private moonLanterns(game: ArenaGame): void {
    const ctx = this.ctx;
    const focus = game.woodlandFocus;
    for (const lantern of game.lanterns) {
      ctx.save(); ctx.translate(lantern.x, lantern.y);
      if (lantern.light > 0) {
        ctx.fillStyle = "#c6e9ff24"; ctx.strokeStyle = "#b8f2d2"; ctx.lineWidth = 3;
        circle(ctx, 0, 0, MOONLIGHT_RADIUS); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#fff1a8"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, MOONLIGHT_RADIUS + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lantern.light / MOONLIGHT_SECONDS); ctx.stroke();
      }
      ctx.fillStyle = "#233b4a"; ctx.strokeStyle = lantern.light > 0 ? "#fff1a8" : "#c6a0ff"; ctx.lineWidth = 3;
      circle(ctx, 0, 0, 39); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#a99acb"; rounded(ctx, -8, -35, 16, 41, 4); ctx.fill();
      ctx.fillStyle = lantern.light > 0 ? "#fff1a8" : "#7185a5";
      circle(ctx, 0, -46, 23); ctx.fill();
      ctx.fillStyle = "#34465d"; circle(ctx, 11, -52, 19); ctx.fill();
      for (let i = 0; i < 2; i++) {
        ctx.fillStyle = lantern.light > 0 || i < lantern.charge ? "#fff1a8" : "#617087";
        star(ctx, -12 + i * 24, 15, 8); ctx.fill();
      }
      if (lantern === focus || lantern.light > 0) {
        ctx.fillStyle = "#19313cee"; rounded(ctx, -90, 47, 180, 27, 8); ctx.fill();
        ctx.fillStyle = "#fff1a8"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "center";
        ctx.fillText(lantern.light > 0 ? "LEAD THEM HERE" : lantern.charge ? "ONE MORE FIREFLY" : "BRING 2 FIREFLIES", 0, 66);
      }
      ctx.restore();
    }
  }
  private fireflySwarms(game: ArenaGame, time: number): void {
    const ctx = this.ctx;
    for (const swarm of game.fireflies) {
      if (swarm.rest > 0) continue;
      ctx.save(); ctx.translate(swarm.x, swarm.y - 12);
      ctx.shadowColor = "#fff1a8"; ctx.shadowBlur = 9;
      for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 0.4 + (this.reducedMotion ? 0 : time * 2);
        ctx.fillStyle = "#fff4ba"; circle(ctx, Math.cos(angle) * 14, Math.sin(angle) * 9, 3.5); ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!swarm.following) {
        ctx.strokeStyle = "#fff1a888"; ctx.lineWidth = 2;
        circle(ctx, 0, 0, 24); ctx.stroke();
      }
      ctx.restore();
    }
  }
  private friendlySpirits(game: ArenaGame): void {
    const ctx = this.ctx;
    for (const actor of [game.player, ...(game.buddy ? [game.buddy] : [])]) {
      for (const spirit of game.spiritPositions(actor)) {
        ctx.save(); ctx.strokeStyle = "#c6a0ff55"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(actor.x, actor.y); ctx.lineTo(spirit.x, spirit.y); ctx.stroke();
        this.flame(spirit.x, spirit.y, 18, "#c6a0ff");
        ctx.fillStyle = "#273044"; circle(ctx, spirit.x - 4, spirit.y, 2); ctx.fill(); circle(ctx, spirit.x + 4, spirit.y, 2); ctx.fill();
        ctx.restore();
      }
    }
  }
  private adventureTricks(game: ArenaGame): void {
    const spec = game.trickSpec;
    if (!spec) return;
    const ctx = this.ctx;
    for (const trick of game.tricks) {
      const ready = trick.cooldown <= 0;
      ctx.save(); ctx.translate(trick.x, trick.y);
      if (trick.active > 0) {
        ctx.fillStyle = spec.color + "20"; ctx.strokeStyle = spec.color; ctx.lineWidth = 2;
        circle(ctx, 0, 0, spec.range); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#19313dee"; ctx.strokeStyle = ready || trick.active > 0 ? spec.color : "#70858b"; ctx.lineWidth = ready ? 4 : 2;
      circle(ctx, 0, 0, 43); ctx.fill(); ctx.stroke();
      if (!ready) {
        ctx.strokeStyle = spec.color; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - trick.cooldown / spec.cooldown)); ctx.stroke();
      }
      ctx.globalAlpha = ready || trick.active > 0 ? 1 : 0.55;
      ctx.strokeStyle = spec.color; ctx.fillStyle = spec.color; ctx.lineWidth = 5;
      if (trick.kind === "berries") {
        rounded(ctx, -24, -5, 48, 27, 6); ctx.stroke();
        for (const x of [-13, 0, 13]) { circle(ctx, x, -10 + (x ? 0 : -8), 10); ctx.fill(); }
      } else if (trick.kind === "magnet") {
        ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI); ctx.lineTo(-21, -20); ctx.moveTo(21, 0); ctx.lineTo(21, -20); ctx.stroke();
        ctx.fillStyle = "#fff1a8"; ctx.fillRect(-25, -25, 9, 10); ctx.fillRect(16, -25, 9, 10);
      } else if (trick.kind === "spring") {
        for (const [x, y, r] of [[-15, 9, 10], [14, 4, 12], [0, -17, 14]]) { circle(ctx, x, y, r); ctx.stroke(); }
      } else if (trick.kind === "vent") {
        for (const y of [-14, 0, 14]) { ctx.beginPath(); ctx.moveTo(-25, y); ctx.bezierCurveTo(-7, y - 15, 7, y + 15, 25, y); ctx.stroke(); }
      } else {
        ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(25, 0); ctx.lineTo(0, 29); ctx.lineTo(-25, 0); ctx.closePath(); ctx.stroke();
        star(ctx, 0, 0, 15); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#19313dee"; rounded(ctx, -85, 56, 170, 38, 7); ctx.fill();
      ctx.fillStyle = spec.color; ctx.textAlign = "center"; ctx.font = "bold 14px system-ui";
      ctx.fillText(spec.name.toUpperCase(), 0, 71);
      ctx.font = "12px system-ui";
      ctx.fillText(ready ? trick.occupied ? "STEP OFF + RETURN" : "WALK HERE" : trick.active > 0 ? "ACTIVE" : Math.ceil(trick.cooldown) + "s TO REFILL", 0, 87);
      ctx.restore();
    }
  }
  private comboFields(game: ArenaGame): void {
    const ctx = this.ctx;
    for (const field of game.comboFields) {
      const echo = field.kind === "meteor-echo";
      ctx.save(); ctx.translate(field.x, field.y);
      ctx.globalAlpha = Math.min(1, field.life / 0.4);
      ctx.fillStyle = echo ? "#bacbff22" : "#9bf0ed22"; ctx.strokeStyle = echo ? "#bacbff" : "#9bf0ed"; ctx.lineWidth = 2;
      circle(ctx, 0, 0, field.radius); ctx.fill(); ctx.stroke();
      if (echo) {
        star(ctx, 0, 0, 22 + 30 * (1 - Math.max(0, field.wait) / 0.45), 4); ctx.stroke();
      } else {
        for (let i = 0; i < 6; i++) {
          const angle = i * Math.PI / 3;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(angle) * field.radius, Math.sin(angle) * field.radius); ctx.stroke();
        }
        circle(ctx, 0, 0, field.radius / 2); ctx.stroke();
        for (const x of [-23, 23]) { circle(ctx, x, -13, 10); ctx.stroke(); }
      }
      ctx.restore();
    }
  }
  private cardShot(shot: Shot): boolean {
    if (shot.kind !== "gust" && shot.kind !== "psychic" && shot.kind !== "bubble" && shot.kind !== "meteor") return false;
    const ctx = this.ctx;
    ctx.save();
    if (shot.kind === "gust") {
      ctx.translate(shot.x, shot.y); ctx.rotate(Math.atan2(shot.vy, shot.vx));
      const size = shot.charged ? 35 : 27;
      ctx.fillStyle = shot.ally ? "#86e7c85c" : "#ff9c7866"; ctx.strokeStyle = shot.ally ? "#caffef" : "#ffd4bc"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -size); ctx.quadraticCurveTo(size, 0, 0, size);
      ctx.quadraticCurveTo(size * 0.35, 0, 0, -size); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = shot.ally ? "#86e7c899" : "#ff9c7899"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-22, -12); ctx.lineTo(-5, -12); ctx.moveTo(-28, 0); ctx.lineTo(-6, 0); ctx.stroke();
    } else if (shot.kind === "meteor") {
      ctx.translate(shot.x, shot.y); ctx.rotate(Math.PI / 4 + (this.reducedMotion ? 0 : (shot.age ?? 0) * 5));
      ctx.fillStyle = "#a9c4ff"; ctx.strokeStyle = "#f2f4ff"; ctx.lineWidth = 2;
      rounded(ctx, -23, -6, 46, 12, 4); ctx.fill(); ctx.stroke();
      rounded(ctx, -6, -23, 12, 46, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff0ad"; star(ctx, 0, 0, shot.charged ? 13 : 9); ctx.fill();
    } else if (shot.kind === "psychic") {
      ctx.translate(shot.x, shot.y); ctx.rotate(this.reducedMotion ? 0 : (shot.age ?? 0) * 8);
      ctx.strokeStyle = shot.ally ? "#f2b7ff" : "#ff8b9f"; ctx.lineWidth = shot.charged ? 6 : 4;
      ctx.beginPath(); ctx.moveTo(-19, 0); ctx.bezierCurveTo(-19, -25, 24, -25, 24, 0);
      ctx.bezierCurveTo(24, 25, -12, 25, -12, 0); ctx.bezierCurveTo(-12, -13, 11, -13, 11, 0); ctx.stroke();
      ctx.fillStyle = "#fff2ff"; star(ctx, 0, 0, 8); ctx.fill();
    } else {
      ctx.fillStyle = shot.ally ? "#9ceadd44" : "#72d9ee44"; ctx.strokeStyle = shot.ally ? "#c7ffe5" : "#9cecff"; ctx.lineWidth = 2;
      circle(ctx, shot.x, shot.y, shot.radius + 3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fff5ff"; ctx.beginPath(); ctx.arc(shot.x - 3, shot.y - 3, 6, Math.PI, Math.PI * 1.6); ctx.stroke();
      if (shot.ally) { ctx.fillStyle = "#fff1a8"; star(ctx, shot.x, shot.y + 2, 5); ctx.fill(); }
    }
    ctx.restore();
    return true;
  }
  private crystalPillars(game: ArenaGame, time: number): void {
    const ctx = this.ctx;
    const focus = game.crystalFocus;
    for (const pillar of game.crystals) {
      ctx.save(); ctx.translate(pillar.x, pillar.y);
      if (pillar.broken) {
        ctx.fillStyle = "#9beaff55";
        for (let i = 0; i < 5; i++) {
          const angle = i * Math.PI * 0.4;
          star(ctx, Math.cos(angle) * 23, Math.sin(angle) * 13, 5); ctx.fill();
        }
        ctx.restore(); continue;
      }
      const selected = pillar === focus;
      const ready = selected && game.crystalPrimed(pillar);
      ctx.fillStyle = "#173d4655";
      ctx.beginPath(); ctx.ellipse(0, 10, 33, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = ready ? "#b8f2d2" : selected ? "#ffe49a" : "#9beaff"; ctx.lineWidth = selected ? 4 : 2;
      if (selected && !this.reducedMotion) ctx.globalAlpha = 0.75 + Math.sin(time * 4) * 0.2;
      circle(ctx, 0, 0, 34); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = "#87d9ed";
      ctx.beginPath(); ctx.moveTo(0, -87); ctx.lineTo(26, -25); ctx.lineTo(17, 13); ctx.lineTo(-17, 13); ctx.lineTo(-26, -25); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d9ffff";
      ctx.beginPath(); ctx.moveTo(0, -87); ctx.lineTo(0, 9); ctx.lineTo(-17, 13); ctx.lineTo(-26, -25); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#456f99"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-22, -22); ctx.lineTo(0, -9); ctx.lineTo(23, -24); ctx.moveTo(0, -9); ctx.lineTo(0, 11); ctx.stroke();
      if (selected) {
        ctx.fillStyle = "#ffe49a"; star(ctx, 0, -103, 10); ctx.fill();
        ctx.fillStyle = "#14323aee"; rounded(ctx, -76, 37, 152, 28, 9); ctx.fill();
        ctx.fillStyle = "#fff0af"; ctx.font = "bold 16px system-ui"; ctx.textAlign = "center";
        ctx.fillText(ready ? "STEP ASIDE!" : game.bossArrived ? "LURE THE CRACKS" : "LURE + DODGE", 0, 57);
      }
      ctx.restore();
    }
  }
  private goals(game: ArenaGame, time: number): void {
    const ctx = this.ctx;
    const kind = game.level.goal.kind;
    for (const node of game.goalNodes) {
      if (node.done && kind === "collect") continue;
      ctx.save(); ctx.translate(node.x, node.y);
      ctx.strokeStyle = node.done ? "#b8f2d2" : game.level.colors.accent;
      ctx.fillStyle = node.done ? "#b8f2d222" : "#132c3144"; ctx.lineWidth = 2;
      circle(ctx, 0, 0, 36); ctx.fill(); ctx.stroke();
      if (kind === "rescue") {
        ctx.save(); rounded(ctx, -36, -60, 72, 48, 10); ctx.clip(); this.art.paint(ctx, node.art, -36, -60, 72, 48); ctx.restore();
        ctx.strokeStyle = "#b8f2d2"; rounded(ctx, -36, -60, 72, 48, 10); ctx.stroke();
        ctx.fillStyle = "#b8f2d2"; ctx.font = "bold 23px system-ui"; ctx.textAlign = "center"; ctx.fillText(node.done ? "\u2713" : "\u2661", 0, -69);
      } else if (kind === "collect" && game.level.theme === "orchard") {
        ctx.fillStyle = "#ffd479"; circle(ctx, -7, -13, 13); ctx.fill(); circle(ctx, 7, -13, 13); ctx.fill();
        ctx.strokeStyle = "#69553c"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(3, -36); ctx.stroke();
        ctx.fillStyle = "#b8e08e"; ctx.beginPath(); ctx.ellipse(9, -32, 10, 5, -0.5, 0, Math.PI * 2); ctx.fill();
      } else if (kind === "collect") {
        ctx.fillStyle = "#9beaff"; ctx.strokeStyle = "#e7ffff";
        ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(18, -6); ctx.lineTo(0, 12); ctx.lineTo(-18, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(0, 12); ctx.stroke();
      } else if (kind === "lantern") {
        ctx.fillStyle = "#d8b98e"; rounded(ctx, -17, -45, 34, 43, 6); ctx.fill();
        ctx.fillStyle = "#442f41"; rounded(ctx, -12, -38, 24, 31, 3); ctx.fill();
        if (node.done) this.flame(0, -23, 15, "#ffd56a");
        else { ctx.fillStyle = "#c1b7a2"; star(ctx, 0, -23, 9); ctx.fill(); }
      } else {
        ctx.fillStyle = "#cee9e6"; rounded(ctx, -14, -43, 28, 40, 5); ctx.fill();
        ctx.fillStyle = node.done ? "#fff1a6" : "#78b7c8"; star(ctx, 0, -49, 21, 5); ctx.fill();
        if (node.done) { ctx.globalAlpha = 0.18; ctx.fillStyle = "#fff1a6"; ctx.fillRect(-25, -125, 50, 125); ctx.globalAlpha = 1; }
      }
      if (node.progress > 0 && !node.done) {
        ctx.strokeStyle = "#fff4b0"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, 42, -Math.PI / 2, -Math.PI / 2 + node.progress * Math.PI * 2); ctx.stroke();
      } else if (!node.done && !this.reducedMotion) {
        ctx.globalAlpha = 0.3 + Math.sin(time * 3) * 0.12; ctx.strokeStyle = game.level.colors.accent;
        circle(ctx, 0, 0, 43); ctx.stroke();
      }
      ctx.restore();
    }
  }
  private goalIndicator(game: ArenaGame, view: ArenaView): void {
    if (game.stage === "PRACTICE") return;
    const orb = game.pickups.filter(item => item.kind === "crystal").sort((a, b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))[0];
    const woodland = game.fireflies.some(swarm => swarm.following) || game.lanterns.some(lantern => lantern.charge > 0) ? game.woodlandFocus : undefined;
    const target: Point | undefined = orb ?? woodland ?? game.goalNodes.filter(node => !node.done).sort((a, b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))[0] ?? game.crystalFocus ?? game.woodlandFocus ?? game.trickFocus;
    if (!target) return;
    const x = this.cssWidth / 2 + (target.x - view.x) * view.scale;
    const y = this.cssHeight / 2 + (target.y - view.y) * view.scale;
    if (x >= 35 && x <= this.cssWidth - 35 && y >= 60 && y <= this.cssHeight - 35) return;
    const px = clamp(x, 36, this.cssWidth - 36), py = clamp(y, 60, this.cssHeight - 35);
    const ctx = this.ctx;
    ctx.save(); ctx.fillStyle = "#193b40"; ctx.strokeStyle = orb || woodland ? "#ffe49a" : "#b8f2d2"; ctx.lineWidth = 2;
    circle(ctx, px, py, 19); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b8f2d2"; ctx.font = "bold 24px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(orb ? "\u2736" : woodland ? "\u263D" : target === game.trickFocus ? game.trickSpec!.symbol : game.level.goal.kind === "rescue" ? "\u2661" : game.level.goal.kind === "collect" ? "\u25C6" : "\u2736", px, py);
    ctx.translate(px, py); ctx.rotate(Math.atan2(y - py, x - px));
    ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(23, -5); ctx.lineTo(23, 5); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  private scenery(game: ArenaGame, time: number): void {
    const ctx = this.ctx;
    ctx.save();
    if (game.level.theme === "woods") {
      ctx.fillStyle = "#bddbff0a";
      ctx.beginPath(); ctx.moveTo(380, 25); ctx.lineTo(600, 25); ctx.lineTo(740, 590); ctx.lineTo(200, 590); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ead8ff";
      for (let i = 0; i < 12; i++) { circle(ctx, 70 + i * 77 % 880, 70 + (i * 113 + (this.reducedMotion ? 0 : time * 6)) % 470, 2); ctx.fill(); }
    } else if (game.level.theme === "orchard") {
      for (const [x, y] of [[75, 75], [925, 75], [75, 550], [925, 550]]) {
        ctx.fillStyle = "#355c3b"; circle(ctx, x, y, 26); ctx.fill();
        ctx.fillStyle = "#f5b76b"; circle(ctx, x - 9, y - 4, 6); ctx.fill(); circle(ctx, x + 10, y + 9, 6); ctx.fill();
      }
    } else if (game.level.theme === "foundry") {
      ctx.strokeStyle = "#b5c9ff44"; ctx.lineWidth = 6;
      for (const y of [115, 505]) { ctx.beginPath(); ctx.moveTo(80, y); ctx.lineTo(920, y); ctx.stroke(); }
      ctx.fillStyle = "#dce7ff";
      for (const x of [75, 925]) { star(ctx, x, 310, 24, 6); ctx.fill(); }
    } else if (game.level.theme === "marsh") {
      ctx.fillStyle = "#8fe9ed16"; ctx.strokeStyle = "#9bf0ed44"; ctx.lineWidth = 2;
      for (const [x, y] of [[100, 285], [900, 285], [500, 560]]) { ctx.beginPath(); ctx.ellipse(x, y, 65, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.strokeStyle = "#a1d3a0";
      for (const x of [60, 88, 912, 940]) { ctx.beginPath(); ctx.moveTo(x, 510); ctx.lineTo(x + 8, 455); ctx.stroke(); }
    } else if (game.level.theme === "cliffs") {
      ctx.strokeStyle = "#d7fff033"; ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const y = 70 + i * 95, x = 70 + (i % 2) * 710;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 50, y - 20, x + 110, y); ctx.stroke();
      }
    } else if (game.level.theme === "aurora") {
      ctx.fillStyle = "#f2b7ff";
      for (let i = 0; i < 14; i++) {
        const x = 55 + i * 137 % 890, y = i % 2 ? 65 : 560;
        star(ctx, x, y, 5 + (i % 3)); ctx.fill();
      }
      ctx.strokeStyle = "#abd8f233"; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.moveTo(60, 100); ctx.bezierCurveTo(320, 40, 640, 140, 940, 75); ctx.stroke();
    } else if (game.level.theme === "quarry") {
      ctx.strokeStyle = "#353b3e44"; ctx.lineWidth = 3;
      for (let i = 0; i < 7; i++) { const x = 100 + i * 125, y = 100 + i * 67 % 430; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 15, y + 20); ctx.lineTo(x + 4, y + 38); ctx.stroke(); }
    } else if (game.level.theme === "ember") {
      ctx.strokeStyle = "#ffb17199"; ctx.lineWidth = 5;
      rounded(ctx, 16, 16, WIDTH - 32, HEIGHT - 32, 30); ctx.stroke();
      for (const [x, y] of [[55, 60], [945, 60], [55, 560], [945, 560]]) this.flame(x, y, 18, "#ffc484");
    } else if (game.level.theme === "sky") {
      ctx.fillStyle = "#efffff22";
      for (let i = 0; i < 9; i++) {
        const x = 30 + i * 119 % 940, y = i % 2 ? 27 : 590;
        ctx.beginPath(); ctx.ellipse(x, y, 55, 21, 0, 0, Math.PI * 2); ctx.fill();
        circle(ctx, x - 20, y - 14, 25); ctx.fill(); circle(ctx, x + 12, y - 17, 20); ctx.fill();
      }
    }
    ctx.restore();
  }
  private field(time: number, game: ArenaGame): void {
    const ctx = this.ctx;
    const palette = game.level.colors;
    ctx.fillStyle = palette.edge; rounded(ctx, 8, 8, WIDTH - 16, HEIGHT - 16, 35); ctx.fill();
    ctx.fillStyle = palette.ground; rounded(ctx, 22, 22, WIDTH - 44, HEIGHT - 44, 26); ctx.fill();
    for (let row = 0; row < 10; row++) for (let col = 0; col < 16; col++) {
      ctx.fillStyle = (row + col) % 2 ? "#ffffff04" : "#102c2408";
      ctx.fillRect(24 + col * 60, 25 + row * 57, 60, 57);
    }
    ctx.strokeStyle = palette.line + "44"; ctx.lineWidth = 2;
    rounded(ctx, 55, 55, WIDTH - 110, HEIGHT - 110, 24); ctx.stroke();
    circle(ctx, 500, 310, 115); ctx.stroke();
    circle(ctx, 500, 310, 94); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(386, 310); ctx.lineTo(614, 310); ctx.stroke();
    ctx.fillStyle = palette.ground; circle(ctx, 500, 310, 27); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d9e7a52b"; star(ctx, 500, 310, 15); ctx.fill();
    landscape(ctx, game.level.theme, this.reducedMotion ? 0 : time, this.quality.budget.density);
    for (const [x, y] of [[65, 38], [920, 36], [62, 570], [930, 572]]) {
      ctx.fillStyle = "#244b3d"; circle(ctx, x, y, 28); ctx.fill();
      ctx.fillStyle = palette.leaf; circle(ctx, x - 8, y - 8, 19); ctx.fill(); circle(ctx, x + 11, y - 1, 16); ctx.fill();
      ctx.fillStyle = "#ffd479"; circle(ctx, x + 3, y - 12, 3); ctx.fill();
    }
    for (const rect of game.obstacles) {
      if (game.crystals.some(pillar => pillar.rect === rect)) continue;
      ctx.fillStyle = "#142c3144"; rounded(ctx, rect.x + 6, rect.y + 9, rect.w, rect.h, 13); ctx.fill();
      ctx.fillStyle = "#78988a"; rounded(ctx, rect.x, rect.y - 8, rect.w, rect.h + 8, 12); ctx.fill();
      ctx.fillStyle = palette.stone; rounded(ctx, rect.x + 3, rect.y - 9, rect.w - 6, rect.h - 5, 10); ctx.fill();
      ctx.strokeStyle = "#dbe1b2"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#8ca586";
      for (let i = 0; i < 3; i++) { rounded(ctx, rect.x + 12 + i * 30, rect.y + 3, 25, 22, 5); ctx.fill(); }
      ctx.fillStyle = "#c2db9c"; circle(ctx, rect.x + 12, rect.y + rect.h - 3, 9); ctx.fill();
      if (game.level.theme === "woods" || game.level.theme === "orchard") {
        ctx.fillStyle = "#243842"; rounded(ctx, rect.x + rect.w * 0.42, rect.y - 8, rect.w * 0.16, rect.h, 5); ctx.fill();
        ctx.fillStyle = palette.leaf;
        circle(ctx, rect.x + rect.w * 0.32, rect.y + 10, rect.w * 0.38); ctx.fill();
        circle(ctx, rect.x + rect.w * 0.65, rect.y + 2, rect.w * 0.4); ctx.fill();
      } else if (game.level.theme === "quarry") {
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i % 2 ? "#b4e8e5" : "#7faec0";
          ctx.beginPath(); ctx.moveTo(rect.x + 15 + i * 22, rect.y + rect.h - 10); ctx.lineTo(rect.x + 27 + i * 22, rect.y - 25 - i * 5); ctx.lineTo(rect.x + 43 + i * 22, rect.y + rect.h - 10); ctx.closePath(); ctx.fill();
        }
      } else if (game.level.theme === "ember") {
        ctx.fillStyle = "#734b4c"; rounded(ctx, rect.x + 10, rect.y + 2, rect.w - 20, rect.h - 22, 6); ctx.fill();
        ctx.strokeStyle = "#ffc488"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rect.x + 15, rect.y + 12); ctx.lineTo(rect.x + rect.w / 2, rect.y + 26); ctx.lineTo(rect.x + rect.w - 15, rect.y + 9); ctx.stroke();
      } else if (game.level.theme === "sky" || game.level.theme === "foundry" || game.level.theme === "aurora") {
        ctx.fillStyle = "#d6e9df"; rounded(ctx, rect.x + 10, rect.y - 25, rect.w - 20, 22, 5); ctx.fill();
        ctx.fillStyle = "#71c8e7"; ctx.fillRect(rect.x + rect.w / 2 - 10, rect.y - 22, 20, 42);
      }
    }
    this.scenery(game, time);
    if (!this.reducedMotion) {
      ctx.fillStyle = "#f2eaaa88";
      for (let i = 0; i < 8; i++) { circle(ctx, (i * 137 + time * 7) % 940 + 30, 50 + (i * 79) % 520, 1.6); ctx.fill(); }
    }
  }
  private actor(actor: Actor | Enemy, role: "player" | "buddy" | "enemy", time: number, targeted: boolean, combo: string | undefined, upgrades: number): void {
    const ctx = this.ctx;
    const boss = role === "enemy" && (actor as Enemy).kind === "boss";
    const enemy = role === "enemy" ? actor as Enemy : undefined;
    const color = role === "enemy" ? enemy?.kind === "guard" ? "#b7edff" : enemy?.kind === "charger" ? "#ffc072" : "#ffb496" : hero(actor.art as "steelix").color;
    const width = (boss ? 130 : role === "enemy" ? 67 : actor.art === "steelix" ? 108 : 92) * this.portraitScale;
    const height = width * 0.66;
    const bob = this.reducedMotion || actor.hp <= 0 ? 0 : Math.sin(time * 4 + actor.id) * 2;
    ctx.save();
    if (actor.hp <= 0) ctx.globalAlpha = 0.4;
    this.lighting.shadow(ctx, actor, width);
    ctx.strokeStyle = role === "buddy" ? "#e5fbff" : color; ctx.lineWidth = role === "enemy" ? 2 : 3;
    if (role === "buddy") ctx.setLineDash([5, 4]);
    circle(ctx, actor.x, actor.y, actor.radius + 3); ctx.stroke(); ctx.setLineDash([]);
    if (targeted) {
      ctx.strokeStyle = "#fff6b1"; ctx.lineWidth = 3; ctx.setLineDash([9, 5]);
      circle(ctx, actor.x, actor.y, actor.radius + 10); ctx.stroke(); ctx.setLineDash([]);
    }
    const top = actor.y - height - 16 + bob;
    if ((actor.crystalPower ?? 0) > 0) {
      ctx.strokeStyle = color; ctx.lineWidth = 5;
      circle(ctx, actor.x, actor.y, actor.radius + 13); ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 0.4 + (this.reducedMotion ? 0 : time * 2);
        ctx.fillStyle = color; star(ctx, actor.x + Math.cos(angle) * (width * 0.6), top + height / 2 + Math.sin(angle) * height * 0.65, 7); ctx.fill();
      }
    }
    if ((enemy?.stun ?? 0) > 0) {
      ctx.fillStyle = "#fff2a8";
      for (let i = 0; i < 3; i++) {
        const angle = i * Math.PI * 2 / 3 + (this.reducedMotion ? 0 : time * 3);
        star(ctx, actor.x + Math.cos(angle) * 25, top - 17 + Math.sin(angle) * 6, 7); ctx.fill();
      }
    }
    ctx.save();
    if (!this.reducedMotion && actor.hp > 0) this.motion.apply(ctx, actor, time, top + height / 2);
    const charged = !enemy && actor.energy >= 85;
    if (charged && this.quality.budget.dpr > 1) {
      ctx.shadowColor = color;
      ctx.shadowBlur = this.reducedMotion ? 10 : 14 + Math.sin(time * 6) * 5;
      ctx.fillStyle = color; rounded(ctx, actor.x - width / 2, top, width, height, 12); ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.save();
    rounded(ctx, actor.x - width / 2, top, width, height, 12); ctx.clip();
    this.art.paint(ctx, actor.art, actor.x - width / 2, top, width, height);
    if (!enemy && !this.reducedMotion && actor.hp > 0 && this.quality.budget.dpr > 1) {
      foil(ctx, actor.x - width / 2, top, width, height, time + (role === "buddy" ? 1.8 : 0));
    }
    if (actor.hurt > 0 && (this.reducedMotion || Math.floor(actor.hurt * 16) % 2)) { ctx.fillStyle = "#fff4e66b"; ctx.fillRect(actor.x - width / 2, top, width, height); }
    ctx.restore();
    ctx.strokeStyle = color; ctx.lineWidth = role === "player" ? 4 : 2;
    rounded(ctx, actor.x - width / 2, top, width, height, 12); ctx.stroke();
    if (upgrades || charged) {
      ctx.strokeStyle = charged ? "#fffed7" : upgrades === 2 ? "#ffdc69" : "#e3f2ff";
      ctx.lineWidth = 2;
      if (combo) {
        const sheen = ctx.createLinearGradient(actor.x - width / 2, top, actor.x + width / 2, top + height);
        sheen.addColorStop(0, "#64fff2"); sheen.addColorStop(0.35, "#ffdc69");
        sheen.addColorStop(0.65, "#ff94dd"); sheen.addColorStop(1, "#c2a2ff");
        ctx.strokeStyle = sheen;
      }
      rounded(ctx, actor.x - width / 2 + 3, top + 3, width - 6, height - 6, 9); ctx.stroke();
    }
    ctx.restore();
    if (enemy?.kind === "guard") {
      ctx.strokeStyle = (enemy.guardBroken ?? 0) > 0 ? "#b7edff55" : "#b7edff";
      ctx.lineWidth = 9;
      if ((enemy.guardBroken ?? 0) > 0) ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.arc(enemy.x, enemy.y, enemy.radius + 14, (enemy.facing ?? 0) - 1.3, (enemy.facing ?? 0) + 1.3); ctx.stroke(); ctx.setLineDash([]);
    }
    if ((enemy?.haunt ?? 0) > 0) {
      ctx.strokeStyle = "#c6a0ff"; ctx.lineWidth = 3; ctx.setLineDash([4, 5]);
      circle(ctx, actor.x, actor.y, actor.radius + 8); ctx.stroke(); ctx.setLineDash([]);
      this.flame(actor.x + actor.radius + 8, actor.y - 20, 9, "#c6a0ff");
    }
    if ((actor.slow ?? 0) > 0) {
      ctx.strokeStyle = "#9cecff"; ctx.lineWidth = 3;
      circle(ctx, actor.x, actor.y, actor.radius + 12); ctx.stroke();
      circle(ctx, actor.x + 23, actor.y - 20, 8); ctx.stroke();
    }
    if (actor.shield > 0) {
      ctx.fillStyle = actor.art === "duskull" ? "#c6a0ff28" : "#fff1b425";
      ctx.strokeStyle = color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(actor.x, top + height / 2, width * 0.64, height * 0.72, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (combo) {
      ctx.strokeStyle = color; ctx.lineWidth = 2; circle(ctx, actor.x, actor.y, actor.radius + 17); ctx.stroke();
      ctx.fillStyle = "#fff1a8"; star(ctx, actor.x + width / 2 - 3, top - 6, 8); ctx.fill();
    }
    if (role === "player") {
      ctx.fillStyle = "#fff5c3"; star(ctx, actor.x, top - 12, 9); ctx.fill();
    } else if (role === "buddy") {
      ctx.fillStyle = "#c7f8e0"; circle(ctx, actor.x, top - 9, 5); ctx.fill();
      if (actor.hp <= 0) {
        ctx.strokeStyle = "#a4f4d0"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(actor.x, actor.y, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * actor.revive / 1.5); ctx.stroke();
      }
    }
    if (!boss && role !== "player" && actor.hp > 0 && actor.hp < actor.maxHp) {
      ctx.fillStyle = "#182c39"; rounded(ctx, actor.x - 24, top - 10, 48, 5, 2); ctx.fill();
      ctx.fillStyle = role === "buddy" ? "#a4f4d0" : "#ffb496";
      rounded(ctx, actor.x - 24, top - 10, 48 * actor.hp / actor.maxHp, 5, 2); ctx.fill();
    }
    ctx.restore();
  }
  portrait(canvas: HTMLCanvasElement, id: ArtId): void {
    const ctx = canvas.getContext("2d")!;
    this.art.paint(ctx, id, 0, 0, canvas.width, canvas.height);
  }
}
