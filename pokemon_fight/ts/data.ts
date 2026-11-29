export type HeroId = "steelix" | "duskull" | "greninja" | "darmanitan" | "salamence" | "espathra" | "metagross" | "araquanid";
export type ArtId = HeroId | "machamp" | "machoke" | "spewpa" | "appletun";
export interface Point { x: number; y: number }
export interface Rect extends Point { w: number; h: number }
export interface ArtSpec { file: string; turn: boolean; crop: [number, number, number, number] }
export interface HeroSpec {
  id: HeroId; name: string; title: string; description: string; color: string;
  hp: number; speed: number; damage: number; interval: number; range: number;
  special: string;
  attack: "metal" | "ghost" | "water" | "fire" | "gust" | "psychic" | "meteor" | "bubble";
}

export const WIDTH = 1000;
export const HEIGHT = 620;
export const RADIUS = 18;
export const COVER: Rect[] = [
  { x: 270, y: 242, w: 112, h: 62 },
  { x: 618, y: 316, w: 112, h: 62 }
];
export const HEROES: HeroSpec[] = [
  { id: "steelix", name: "Radiant Steelix", title: "Sweep the whole crowd", description: "Golden tail waves sweep a fan and push challengers back.", color: "#ffd56a", hp: 10, speed: 188, damage: 20, interval: 0.8, range: 265, attack: "metal", special: "Golden tail sweep" },
  { id: "duskull", name: "Duskull", title: "Let the spirits chase", description: "Tracking ghost flames slip past cover, haunt and slow.", color: "#c6a0ff", hp: 8, speed: 201, damage: 10, interval: 0.65, range: 300, attack: "ghost", special: "Spirit shield" },
  { id: "greninja", name: "Greninja", title: "Line them up", description: "Three quick water stars pierce through a line of targets.", color: "#71dbff", hp: 8, speed: 226, damage: 7, interval: 0.85, range: 320, attack: "water", special: "Water star burst" },
  { id: "darmanitan", name: "Darmanitan", title: "Lead them into the fire", description: "Lob fireballs over cover and leave glowing flame patches.", color: "#ff9c78", hp: 9, speed: 198, damage: 19, interval: 1.1, range: 300, attack: "fire", special: "Firework bloom" },
  { id: "salamence", name: "Salamence", title: "Ride the sky blades", description: "Twin wind blades pierce a line and push challengers away.", color: "#86e7c8", hp: 10, speed: 214, damage: 13, interval: 0.9, range: 340, attack: "gust", special: "Intimidating roar" },
  { id: "espathra", name: "Espathra", title: "Let the spiral shine", description: "Psychic spirals pass through cover, daze and splash nearby targets.", color: "#f2b7ff", hp: 9, speed: 208, damage: 20, interval: 0.9, range: 330, attack: "psychic", special: "Spiral drain" },
  { id: "metagross", name: "Metagross", title: "Crack their shields", description: "Heavy meteor fists break shields and burst through nearby challengers.", color: "#b5c9ff", hp: 12, speed: 180, damage: 28, interval: 1, range: 300, attack: "meteor", special: "Meteor guard" },
  { id: "araquanid", name: "Araquanid", title: "Catch them in bubbles", description: "Gently seeking bubbles slow challengers so you can lead the battle.", color: "#8fe9ed", hp: 10, speed: 200, damage: 8, interval: 0.9, range: 330, attack: "bubble", special: "Bubble shelter" }
];
export const ART: Record<ArtId, ArtSpec> = {
  steelix: { file: "IMG_0713.jpeg", turn: false, crop: [0.286, 0.262, 0.583, 0.273] },
  duskull: { file: "IMG_0714.jpeg", turn: true, crop: [0.192, 0.187, 0.558, 0.265] },
  greninja: { file: "IMG_0712.jpeg", turn: false, crop: [0.199, 0.215, 0.614, 0.269] },
  darmanitan: { file: "IMG_0718.jpeg", turn: true, crop: [0.206, 0.215, 0.587, 0.273] },
  machamp: { file: "IMG_0717.jpeg", turn: true, crop: [0.16, 0.224, 0.558, 0.265] },
  machoke: { file: "IMG_0719.jpeg", turn: true, crop: [0.158, 0.285, 0.575, 0.258] },
  salamence: { file: "2nd/IMG_0733.jpeg", turn: false, crop: [0.245, 0.335, 0.500, 0.215] },
  espathra: { file: "2nd/IMG_0736.jpeg", turn: false, crop: [0.308, 0.326, 0.420, 0.177] },
  appletun: { file: "2nd/IMG_0732.jpeg", turn: false, crop: [0.262, 0.188, 0.498, 0.207] },
  metagross: { file: "2nd/IMG_0737.jpeg", turn: false, crop: [0.249, 0.287, 0.560, 0.232] },
  araquanid: { file: "2nd/IMG_0738.jpeg", turn: false, crop: [0.320, 0.300, 0.550, 0.250] },
  spewpa: { file: "IMG_0715.jpeg", turn: true, crop: [0.303, 0.309, 0.536, 0.249] }
};
export const hero = (id: HeroId): HeroSpec => HEROES.find(item => item.id === id)!;

export const ENEMY_ATTACKS: Partial<Record<ArtId, { kind: "acid" | "meteor" | "bubble"; interval: number }>> = {
  appletun: { kind: "acid", interval: 1.6 },
  metagross: { kind: "meteor", interval: 1.8 },
  araquanid: { kind: "bubble", interval: 1.6 }
};
