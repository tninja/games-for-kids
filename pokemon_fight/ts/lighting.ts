import type { ArenaGame, ElementKind, Impact } from "./game";
import { HEROES, hero, type Point } from "./data";

const colors = new Map<ElementKind, string>(HEROES.map(spec => [spec.attack, spec.color]));
interface Flare extends Impact { created: number }

// Small reusable light sprites keep gradients out of the projectile loop.
export class ArenaLighting {
  private sprites = new Map<string, HTMLCanvasElement>();
  private flares: Flare[] = [];
  private light?: Point;

  reset(): void { this.flares = []; this.light = undefined; }
  private illuminate(ctx: CanvasRenderingContext2D, p: Point, radius: number, color: string, alpha: number): void {
    let tile = this.sprites.get(color);
    if (!tile) {
      tile = document.createElement("canvas");
      tile.width = tile.height = 96;
      const paint = tile.getContext("2d")!;
      const glow = paint.createRadialGradient(48, 48, 0, 48, 48, 48);
      glow.addColorStop(0, color); glow.addColorStop(0.42, color + "77"); glow.addColorStop(1, color + "00");
      paint.fillStyle = glow; paint.fillRect(0, 0, 96, 96);
      this.sprites.set(color, tile);
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(tile, p.x - radius, p.y - radius, radius * 2, radius * 2);
  }

  draw(ctx: CanvasRenderingContext2D, game: ArenaGame, time: number, detail: number, still: boolean): void {
    const player = game.player, color = hero(game.options.character).color;
    const full = detail > 0.5 && !still;
    this.light = full && (game.evolution.active || game.featuredSpecial) ? game.featuredSpecial ?? player : undefined;
    ctx.save(); ctx.globalCompositeOperation = "screen";
    if (game.evolution.active > 0 || player.energy >= 85 || player.crystalPower) {
      this.illuminate(ctx, player, game.evolution.active ? 157 : 92, color, full ? 0.39 + 0.09 * Math.sin(time * 5) : 0.25);
    }
    if (full) {
      for (const star of game.evolution.stars) this.illuminate(ctx, star, 55, "#ffd6fa", 0.34);
      for (const lamp of game.lanterns) if (lamp.light > 0) this.illuminate(ctx, lamp, 180, "#c3ecff", 0.35);
      for (const cast of game.specialCasts) {
        this.illuminate(ctx, cast, cast.radius, hero(cast.hero).color, 0.55 * cast.life / cast.duration);
      }
      let remaining = Math.round(12 * detail);
      for (const shot of game.shots) {
        if (!shot.ally || !shot.kind || shot.kind === "pellet") continue;
        this.illuminate(ctx, shot, shot.ultimate ? 115 : 56, colors.get(shot.kind)!, shot.ultimate ? 0.64 : 0.22);
        if (--remaining === 0) break;
      }
    }
    if (this.flares.length) this.flares = this.flares.filter(hit => time - hit.created < 0.22);
    for (const hit of game.impacts) {
      if (this.flares.length >= 12) break;
      this.flares.push({ ...hit, created: time });
    }
    for (const hit of this.flares) {
      const p = (time - hit.created) / 0.22;
      const radius = hit.result === "defeat" || hit.result === "break" ? 88 : 50;
      const light = hit.result === "block" ? "#c5ecff" : colors.get(hit.element)!;
      this.illuminate(ctx, hit, radius, light, (still ? 0.34 : 0.85) * (1 - p));
      if (!full) continue;
      ctx.save(); ctx.translate(hit.x, hit.y); ctx.rotate(-0.42);
      ctx.strokeStyle = "#fffce7"; ctx.lineWidth = 3 * (1 - p);
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath(); ctx.moveTo(radius * (0.15 + p * 0.5), 0);
        ctx.lineTo(radius * (0.56 + p * 0.3), 0); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  shadow(ctx: CanvasRenderingContext2D, point: Point, width: number): void {
    let offset = 0;
    if (this.light) {
      const d = Math.hypot(point.x - this.light.x, point.y - this.light.y);
      offset = (point.x - this.light.x) * Math.max(0, 1 - d / 330) * 0.15;
    }
    ctx.fillStyle = "#0d25284d";
    ctx.beginPath(); ctx.ellipse(point.x + offset, point.y + 3, width * 0.41 + Math.abs(offset), 12, 0, 0, Math.PI * 2); ctx.fill();
  }
}
