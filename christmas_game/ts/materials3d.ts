import * as T from "three";
import { createSnowBumpTexture, snowSky } from "./textures3d";
import type { SkyTheme } from "./types";
import type { Quality } from "./quality3d";

// A small, shared reflection map keeps the warm horizon on the brass even
// when the reflected cottages are outside the camera view.
function winterSky(): T.DataTexture {
  const bytes = new Uint8Array(128*64*4);
  for (let y=0; y<64; y++) for (let x=0; x<128; x++) {
    const lit = y > 27 && y < 35 && x%17 < 4;
    const rgb = lit ? [255,186,73] : y<29 ? [159,194,236] : [34,58,107];
    bytes.set([...rgb,255],(y*128+x)*4);
  }
  const map = new T.DataTexture(bytes,128,64);
  map.mapping = T.EquirectangularReflectionMapping;
  map.needsUpdate = true;
  return map;
}

function fractures(): T.Texture | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const wash = ctx.createLinearGradient(0,0,60,256);
  wash.addColorStop(0,"#fcffff");
  wash.addColorStop(1,"#599dda");
  ctx.fillStyle = wash;
  ctx.fillRect(0,0,256,256);
  ctx.strokeStyle = "rgba(235,255,255,.65)";
  for (let i=0;i<8;i++) {
    let x = (i*73)%256;
    ctx.beginPath();
    ctx.moveTo(x,0);
    for (let j=1;j<7;j++) {
      x += Math.sin(j*14+i*7)*26;
      ctx.lineTo(x,j*29);
      if (j===3) {
        ctx.lineTo(x-17,118);
        ctx.moveTo(x,87);
      }
    }
    ctx.stroke();
  }
  return new T.CanvasTexture(c);
}

export class WinterMaterials {
  readonly sky = winterSky();
  readonly cracks = fractures();
  private readonly grain = createSnowBumpTexture();
  readonly snow = new T.MeshStandardMaterial({color:0xf0f7ff,bumpScale:0.032,roughness:0.93});
  readonly plaza = new T.MeshStandardMaterial({color:0xffffff,bumpScale:0.022,roughness:0.55});
  private readonly skies = new Map<T.Texture,T.Texture>();
  private dome: T.Texture | null = null;
  private theme: SkyTheme = "starlight";

  setSky(dome: T.Texture | null, theme: SkyTheme, yaw: number): void {
    this.dome = dome;
    this.theme = theme;
    this.snow.envMapRotation.y = this.plaza.envMapRotation.y = yaw;
    this.updateSnow();
  }

  private updateSnow(): void {
    const low = this.quality==="low";
    const high = (this.quality ?? "high")==="high";
    let sky: T.Texture = this.sky;
    if (high && this.dome) {
      const cached = this.skies.get(this.dome);
      sky = cached ?? snowSky(this.dome) ?? this.sky;
      if (!cached && sky!==this.sky) this.skies.set(this.dome,sky);
    }
    const exposure = this.theme==="sunny_day" ? 0.36 : this.theme==="starlight" ? 0.94 : 1.14;
    this.snow.envMapIntensity = high ? exposure : 0.24;
    this.plaza.envMapIntensity = this.snow.envMapIntensity*0.78;
    this.snow.roughnessMap = low ? null : this.grain;
    this.snow.bumpMap = high ? this.grain : null;
    this.plaza.bumpMap = high ? this.plaza.map : null;
    this.plaza.roughness = low ? 0.85 : 0.55;
    for (const mat of [this.snow,this.plaza]) {
      mat.envMap = low ? null : sky;
      mat.needsUpdate = true;
    }
  }

  readonly crystal = new T.MeshPhysicalMaterial({
    color: 0x88eaff, map: this.cracks, bumpMap: this.cracks, bumpScale: 0.035,
    emissive: 0x106794, emissiveIntensity: 0.55, roughness: 0.16,
    flatShading: true, thickness: 0.4, ior: 1.31
  });
  readonly ribbons = new T.MeshStandardMaterial({color: 0xffc249, roughness: 0.25, metalness: 0.46});
  readonly gold = new T.MeshStandardMaterial({color: 0xffd277, roughness: 0.2, metalness: 0.7});
  private reflective = [this.gold, this.ribbons, this.crystal] as T.MeshStandardMaterial[];
  private quality: Quality | null = null;
  reflect(mat: T.MeshStandardMaterial): void {
    this.reflective.push(mat);
    mat.envMap = this.quality === "low" ? null : this.sky;
  }
  update(level: Quality, nearIce: boolean): void {
    if (this.quality !== level) {
      for (const mat of this.reflective) {
        mat.envMap = level === "low" ? null : this.sky;
        mat.needsUpdate = true;
      }
      this.quality = level;
      this.updateSnow();
    }
    const transmission = level === "high" && nearIce ? 0.38 : 0;
    if (this.crystal.transmission !== transmission) {
      this.crystal.transmission = transmission;
      this.crystal.needsUpdate = true;
    }
  }
  collect(assets: Set<T.Material | T.BufferGeometry | T.Texture>): void {
    if (this.cracks) assets.add(this.cracks);
    assets.add(this.sky);
    assets.add(this.grain);
    for (const sky of this.skies.values()) assets.add(sky);
    for (const mat of this.reflective) assets.add(mat);
  }
}
