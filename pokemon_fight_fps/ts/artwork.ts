import { ART, HEROES, type ArtId } from "../../pokemon_fight/ts/data";

// Reuse the real cropped card artwork from docs/pokemon_fight/assets without duplicating ~23MB of JPEG photos.
export class FpsArtwork {
  readonly pictures = new Map<ArtId, HTMLCanvasElement>();
  readonly failed: ArtId[] = [];
  loaded = 0;

  constructor(readonly basePath = "../pokemon_fight/assets/") {}

  async load(onProgress: () => void): Promise<void> {
    const ids = [
      ...HEROES.map(item => item.id),
      ...(Object.keys(ART) as ArtId[]).filter(id => !HEROES.some(item => item.id === id))
    ];
    for (const id of ids) {
      try {
        this.pictures.set(id, await this.read(id));
      } catch {
        this.failed.push(id);
      }
      this.loaded++;
      onProgress();
    }
  }

  private read(id: ArtId): Promise<HTMLCanvasElement> {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const timeout = window.setTimeout(() => finish(new Error("Card image timed out")), 18000);
      const finish = (error?: Error, result?: HTMLCanvasElement): void => {
        clearTimeout(timeout);
        image.onload = null;
        image.onerror = null;
        image.src = "";
        if (error) reject(error);
        else resolve(result!);
      };
      image.onload = () => {
        try {
          const spec = ART[id];
          const upright = document.createElement("canvas");
          upright.width = 1024;
          upright.height = 1365;
          const context = upright.getContext("2d")!;
          context.translate(512, 682.5);
          if (spec.turn) {
            context.rotate(-Math.PI / 2);
            context.drawImage(image, -682.5, -512, 1365, 1024);
          } else {
            context.drawImage(image, -512, -682.5, 1024, 1365);
          }
          const cropped = document.createElement("canvas");
          cropped.width = 384;
          cropped.height = 256;
          const [x, y, w, h] = spec.crop;
          cropped.getContext("2d")!.drawImage(upright, x * 1024, y * 1365, w * 1024, h * 1365, 0, 0, 384, 256);
          upright.width = upright.height = 1;
          finish(undefined, cropped);
        } catch (error) {
          finish(error instanceof Error ? error : new Error("Card art unavailable"));
        }
      };
      image.onerror = () => finish(new Error("Card art unavailable"));
      image.src = this.basePath + ART[id].file;
    });
  }

  paint(context: CanvasRenderingContext2D, id: ArtId, x: number, y: number, width: number, height: number): void {
    const picture = this.pictures.get(id);
    if (picture) {
      context.drawImage(picture, x, y, width, height);
    } else {
      const spec = HEROES.find(item => item.id === id);
      context.fillStyle = spec?.color ?? "#c2d7b2";
      context.fillRect(x, y, width, height);
      context.fillStyle = "#182840";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = "bold " + Math.floor(height * 0.34) + "px system-ui";
      context.fillText(id.slice(0, 2).toUpperCase(), x + width / 2, y + height / 2);
    }
  }

  // Render a crisp framed Pokemon card standee canvas for 3D billboard textures.
  buildCardTextureCanvas(
    id: ArtId,
    role: "hero" | "buddy" | "enemy" | "boss" | "goal",
    label: string,
    accent: string
  ): HTMLCanvasElement {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 420;
    const ctx = canvas.getContext("2d")!;

    const frame = role === "boss" ? "#ffd56a" : role === "buddy" ? "#7ff2c2" : role === "goal" ? "#a9f5ff" : accent;
    const bg = role === "boss" ? "#3b1b26" : role === "buddy" ? "#163b36" : "#18283c";

    const round = (x: number, y: number, w: number, h: number, r: number): void => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    // Outer card shell
    round(8, 8, 304, 404, 24);
    ctx.fillStyle = frame;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Inner dark card body
    round(20, 20, 280, 380, 16);
    ctx.fillStyle = bg;
    ctx.fill();

    // Top banner
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = "900 24px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label.toUpperCase().slice(0, 15), 34, 48);

    const badgeText = role === "boss" ? "BOSS" : role === "buddy" ? "BUDDY" : role === "goal" ? "FRIEND" : "FOE";
    round(218, 32, 70, 30, 12);
    ctx.fillStyle = frame;
    ctx.fill();
    ctx.fillStyle = "#102030";
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(badgeText, 253, 47);

    // Artwork window
    ctx.save();
    round(30, 74, 260, 212, 12);
    ctx.clip();
    this.paint(ctx, id, 30, 74, 260, 212);
    // Subtle foil sheen diagonal
    const sheen = ctx.createLinearGradient(30, 74, 290, 286);
    sheen.addColorStop(0, "rgba(255,255,255,0.18)");
    sheen.addColorStop(0.45, "rgba(255,255,255,0)");
    sheen.addColorStop(0.55, "rgba(255,255,255,0.14)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(30, 74, 260, 212);
    ctx.restore();

    round(30, 74, 260, 212, 12);
    ctx.lineWidth = 4;
    ctx.strokeStyle = frame;
    ctx.stroke();

    // Bottom flavor plate
    round(32, 302, 256, 82, 12);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.fillStyle = frame;
    ctx.fillRect(46, 322, 120, 8);
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.fillRect(46, 342, 210, 6);
    ctx.fillRect(46, 358, 165, 6);

    return canvas;
  }
}
