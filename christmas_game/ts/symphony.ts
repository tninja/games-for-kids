import type { ChristmasFpsSimulation } from "./game";
import type { SongId } from "./music3d";
import type { ZoneId } from "./types";

export const CAROL_BPM = 138;
export const BEAT = 60 / CAROL_BPM;
export const FINALE_LENGTH = 25 * BEAT;
export const CUE_LEAD = 1.1;

export function fade(value: number, start: number, end: number): number {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

const region: Record<ZoneId, SongId> = {
  plaza: "we_wish", jingle_square: "rudolph", cheese_cabin: "frosty",
  ice_cavern: "sakura_bells", santas_workshop: "santa_claus",
  minecraft_park: "voxel_snow", seattle_sonic: "sonic_dash",
  foster_city: "jingle_bells", church_cupertino: "silent_night",
  john_painting_house: "frosty", mt_grinch: "we_wish"
};

export const CHORDS = 1;
export const BASS = 2;
export const SLEIGH = 4;
export const ALL_PARTS = CHORDS | BASS | SLEIGH;

export function regionalScore(sim: ChristmasFpsSimulation): { song: SongId; parts: number } {
  const zone = sim.currentZone;
  if (sim.phase === "parade") return { song: "we_wish", parts: ALL_PARTS };
  if (sim.phase === "sleigh_flight" || sim.phase === "sleigh_tour" || sim.isSkating) {
    return { song: "jingle_bells", parts: ALL_PARTS };
  }
  if (zone === "plaza") {
    const ornaments = sim.ornamentsCollected;
    const parts = (ornaments.has("ornament_bell") ? SLEIGH : 0) |
      (ornaments.has("ornament_ribbon") ? CHORDS : 0) |
      (ornaments.has("ornament_star") ? BASS : 0);
    return { song: "we_wish", parts };
  }
  if (zone === "jingle_square") {
    return sim.questAStage === "complete" ? { song: "hippo_song", parts: ALL_PARTS }
      : { song: "rudolph", parts: CHORDS };
  }
  if (zone === "church_cupertino") return { song: "silent_night", parts: CHORDS };
  if (zone === "santas_workshop" && sim.countDone("sleigh_latch") === 0) {
    return { song: "santa_claus", parts: CHORDS | BASS };
  }
  if (zone === "foster_city" && !sim.soccerMatchActive) return { song: "jingle_bells", parts: BASS };
  return { song: region[zone], parts: ALL_PARTS };
}
