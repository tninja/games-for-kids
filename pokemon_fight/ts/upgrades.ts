import type { HeroId } from "./data";

export interface Upgrade {
  id: string;
  hero?: HeroId;
  name: string;
  description: string;
  symbol: string;
  category: "attack" | "defense" | "utility";
}

export const UPGRADES: readonly Upgrade[] = [
  { id: "steel-wide", category: "attack", hero: "steelix", name: "Wide sweep", description: "A wider wave catches more challengers.", symbol: "\u25D4" },
  { id: "steel-double", category: "attack", hero: "steelix", name: "Double tail", description: "A second golden wave follows the first.", symbol: "\u224B" },
  { id: "steel-armor", category: "defense", hero: "steelix", name: "Rock armor", description: "Three extra hearts and a fresh heal.", symbol: "\u2B21" },
  { id: "ghost-twins", category: "attack", hero: "duskull", name: "Twin spirits", description: "Send out an extra tracking ghost flame.", symbol: "\u2637" },
  { id: "ghost-haunt", category: "attack", hero: "duskull", name: "Long haunt", description: "Ghost flames linger and slow for longer.", symbol: "\u25CE" },
  { id: "ghost-guard", category: "defense", hero: "duskull", name: "Cozy shield", description: "Your automatic spirit shield lasts longer.", symbol: "\u2661" },
  { id: "water-fan", category: "attack", hero: "greninja", name: "Three ways", description: "Each water star becomes a three-way fan.", symbol: "\u2733" },
  { id: "water-return", category: "attack", hero: "greninja", name: "Come back", description: "Water stars return for another hit.", symbol: "\u21BA" },
  { id: "water-pierce", category: "attack", hero: "greninja", name: "Star stream", description: "Water stars pierce through more targets.", symbol: "\u2727" },
  { id: "fire-twins", category: "attack", hero: "darmanitan", name: "Double fire", description: "Lob a second fireball beside the first.", symbol: "\u2668" },
  { id: "fire-long", category: "attack", hero: "darmanitan", name: "Lasting glow", description: "Flame patches stay warm for longer.", symbol: "\u2600" },
  { id: "fire-big", category: "attack", hero: "darmanitan", name: "Big bloom", description: "Bigger bursts catch nearby challengers.", symbol: "\u2739" },
  { id: "gust-fan", category: "attack", hero: "salamence", name: "Sky fan", description: "Three wind blades sweep a wider path.", symbol: "\u224B" },
  { id: "gust-pierce", category: "attack", hero: "salamence", name: "Dragon stream", description: "Wind blades pierce four challengers.", symbol: "\u27A4" },
  { id: "gust-guard", category: "defense", hero: "salamence", name: "Wing shelter", description: "Your roar grants a longer protective shield.", symbol: "\u2B21" },
  { id: "psy-wide", category: "attack", hero: "espathra", name: "Spiral bloom", description: "Psychic splashes reach a much wider circle.", symbol: "\u25CE" },
  { id: "psy-twins", category: "attack", hero: "espathra", name: "Twin eyes", description: "A second psychic spiral follows the first.", symbol: "\u2637" },
  { id: "psy-mend", category: "defense", hero: "espathra", name: "Kind eyes", description: "Spiral drain restores one more heart.", symbol: "\u2661" },
  { id: "meteor-twins", category: "attack", hero: "metagross", name: "Double mash", description: "A second meteor fist follows the first.", symbol: "\u2715" },
  { id: "meteor-burst", category: "attack", hero: "metagross", name: "Meteor bloom", description: "Wider bursts keep rival shields broken longer.", symbol: "\u2737" },
  { id: "meteor-armor", category: "defense", hero: "metagross", name: "Heavy armor", description: "Three extra hearts and a fresh heal.", symbol: "\u2B21" },
  { id: "bubble-fan", category: "attack", hero: "araquanid", name: "Bubble parade", description: "Five bubbles spread out across the path.", symbol: "\u25CB" },
  { id: "bubble-sticky", category: "attack", hero: "araquanid", name: "Sticky bubbles", description: "Challengers stay slowed for longer.", symbol: "\u2248" },
  { id: "bubble-guard", category: "defense", hero: "araquanid", name: "Cozy bubbles", description: "Your automatic bubble shelter lasts longer.", symbol: "\u2661" },
  { id: "swift-feet", category: "utility", name: "Happy feet", description: "Move a little faster around the arena.", symbol: "\u2248" },
  { id: "big-heart", category: "defense", name: "Big heart", description: "Three extra hearts and a fresh heal.", symbol: "\u2665" },
  { id: "quick-charge", category: "utility", name: "Star power", description: "Charge your automatic special faster.", symbol: "\u26A1" }
];

export const BUDDY_ATTACK_PRIORITY: Record<HeroId, readonly string[]> = {
  steelix: ["steel-double", "steel-wide"],
  duskull: ["ghost-twins", "ghost-haunt"],
  greninja: ["water-fan", "water-return", "water-pierce"],
  darmanitan: ["fire-twins", "fire-big", "fire-long"],
  salamence: ["gust-fan", "gust-pierce"],
  espathra: ["psy-twins", "psy-wide"],
  metagross: ["meteor-twins", "meteor-burst"],
  araquanid: ["bubble-fan", "bubble-sticky"]
};

export interface Combo {
  id: "steel-ring" | "ghost-orbit" | "meteor-echo" | "bubble-web";
  hero: HeroId;
  requires: readonly string[];
  name: string;
  description: string;
}

export const COMBOS: readonly Combo[] = [
  { id: "steel-ring", hero: "steelix", requires: ["steel-wide", "steel-double"], name: "Golden ring",
    description: "Two full-circle tail waves sweep around you." },
  { id: "ghost-orbit", hero: "duskull", requires: ["ghost-twins", "ghost-haunt"], name: "Spirit guardians",
    description: "Three orbiting spirits haunt nearby challengers and catch enemy shots." },
  { id: "meteor-echo", hero: "metagross", requires: ["meteor-twins", "meteor-burst"], name: "Meteor echoes",
    description: "Meteor hits leave a delayed star burst that cracks nearby shields again." },
  { id: "bubble-web", hero: "araquanid", requires: ["bubble-fan", "bubble-sticky"], name: "Bubble web",
    description: "Bubble hits leave little webs that keep slowing and tickling nearby challengers." }
];

export function comboFor(hero: HeroId, upgrades: readonly string[]): Combo | undefined {
  return COMBOS.find(combo => combo.hero === hero && combo.requires.every(id => upgrades.includes(id)));
}
