import * as T from "three";
import type { SkyTheme } from "./types";
import type { Quality } from "./quality3d";
import { fade } from "./symphony";

export const SKY_YAW = 0.62;

interface Lantern {
  position: T.Vector3;
  halo: T.Sprite;
  pool: T.MeshBasicMaterial;
  distance: number;
}

// A single moving shadow camera covers the action. Two reusable, unshadowed
// lights bring the nearest lanterns onto animated coats and uneven snow.
export class VillageLighting {
  readonly key = new T.DirectionalLight(0xbad8ff,1.25);
  readonly lamps: Lantern[] = [];
  readonly local = [new T.PointLight(0xffb55c,0,10),new T.PointLight(0xffb55c,0,10)];
  private readonly focus = new T.Vector3();
  private readonly direction = new T.Vector3();
  private readonly across = new T.Vector3();
  private readonly up = new T.Vector3();
  private readonly forward = new T.Vector3();
  private daylight = false;

  constructor(scene: T.Scene) {
    this.key.castShadow = true;
    const shadow = this.key.shadow;
    shadow.bias = -0.00016;
    shadow.normalBias = 0.027;
    shadow.camera.near = 1;
    shadow.camera.far = 142;
    scene.add(this.key,this.key.target,...this.local);
  }

  setSky(theme: SkyTheme): void {
    this.daylight = theme==="sunny_day";
    // Match the solar and lunar discs painted on the inside of SphereGeometry.
    const phi = Math.PI*2*(this.daylight ? 380/512 : 240/1024);
    const theta = Math.PI*(this.daylight ? 74/256 : 128/512);
    this.direction.set(-Math.cos(phi)*Math.sin(theta),Math.cos(theta),Math.sin(phi)*Math.sin(theta))
      .applyAxisAngle(T.Object3D.DEFAULT_UP,SKY_YAW);
    this.across.crossVectors(T.Object3D.DEFAULT_UP,this.direction).normalize();
    this.up.crossVectors(this.direction,this.across);
    this.key.shadow.intensity = this.daylight ? 0.86 : theme==="starlight" ? 0.71 : 0.53;
    this.key.position.copy(this.key.target.position).addScaledVector(this.direction,72);
  }

  setQuality(resolution: number): void {
    const shadow = this.key.shadow;
    this.key.castShadow = resolution>0;
    if (shadow.map && (!resolution || shadow.mapSize.x!==resolution)) {
      shadow.dispose();
      shadow.map = null;
    }
    if (!resolution) return;
    shadow.mapSize.set(resolution,resolution);
    shadow.radius = resolution>=2048 ? 2.1 : 1.3;
    // A little over 3 cm per texel on high, with room for both players.
    const radius = resolution>=2048 ? 34 : 28;
    const camera = shadow.camera;
    camera.left = camera.bottom = -radius;
    camera.right = camera.top = radius;
    camera.updateProjectionMatrix();
  }

  private trackShadows(): void {
    const {camera,mapSize} = this.key.shadow;
    const step = (camera.right-camera.left)/mapSize.x;
    const target = this.key.target.position.copy(this.focus);
    // Snap in the light's own image plane. A tiny camera motion must not
    // sweep shadow samples across the snow as the player walks.
    for (const axis of [this.across,this.up]) {
      const component = target.dot(axis);
      target.addScaledVector(axis,Math.round(component/step)*step-component);
    }
    this.key.position.copy(target).addScaledVector(this.direction,72);
  }

  register(lantern: T.Mesh, halo: T.Sprite, pool: T.MeshBasicMaterial): void {
    this.lamps.push({position:lantern.getWorldPosition(new T.Vector3()),halo,pool,distance:0});
  }

  update(camera: T.Camera, hero: T.Group, partner: T.Group, together: boolean,
         portrait: boolean, power: number, quality: Quality): void {
    const focus = this.focus;
    if (hero.visible) {
      focus.copy(hero.position);
      if (together && partner.visible) focus.lerp(partner.position,0.5);
    } else {
      focus.copy(camera.position).addScaledVector(camera.getWorldDirection(this.forward),13);
      focus.y = 0;
    }
    if (this.key.castShadow) this.trackShadows();

    const weight = (this.daylight ? 0.26 : 1)*(0.24+0.76*power);
    for (const lamp of this.lamps) {
      lamp.halo.material.opacity = 0.78*weight;
      lamp.pool.opacity = (quality==="low" ? 0.62 : 0.32)*weight;
      lamp.distance = Math.hypot(focus.x-lamp.position.x,focus.z-lamp.position.z);
    }
    for (const light of this.local) {
      light.visible = quality!=="low";
      light.intensity = 0;
    }
    if (quality==="low") return;
    this.lamps.sort((a,b)=>a.distance-b.distance);
    const slots = portrait ? 1 : 2;
    const cutoff = Math.min(16,this.lamps[slots]?.distance ?? 16);
    for (let i=0;i<slots && i<this.lamps.length;i++) {
      const lamp = this.lamps[i];
      const light = this.local[i];
      light.position.copy(lamp.position);
      light.color.setHex(0xffb55c);
      // At a change of nearest lamps the outgoing and incoming lights are
      // both dark. The permanent sprite and ground pool remain visible.
      light.intensity = 16*weight*fade(cutoff-lamp.distance,0,3.5);
    }
    if (portrait) {
      const fill = this.local[1];
      fill.color.setHex(0xffdfb8);
      fill.position.copy(camera.position).sub(focus).normalize().multiplyScalar(3.2).add(focus);
      fill.position.y = focus.y+3.05;
      fill.intensity = this.daylight ? 3 : 7.5;
    }
  }
}
