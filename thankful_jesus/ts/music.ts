import { JourneyAudio } from "./audio";
import { getHymnScore } from "./songs";
import { GameState } from "./types";

export interface MusicPlan {
  musicId: string | null;
  musicGain: number;
  ambienceId: string | null;
  harpLoop: boolean;
  harpFast: boolean;
}

export function resolveMusicPlan(state: GameState): MusicPlan {
  if (state.muted) {
    return { musicId: null, musicGain: 0, ambienceId: null, harpLoop: false, harpFast: false };
  }
  if (state.phase === "opening") {
    return {
      musicId: state.opening.step === "waiting_gesture" ? null : "opening_jesus_loves_me",
      musicGain: 0.9,
      ambienceId: null,
      harpLoop: false,
      harpFast: false
    };
  }
  if (state.phase === "title" || state.phase === "pass_banner" || state.phase === "thankful_bible") {
    return {
      musicId: "morning_galilee",
      musicGain: 0.78,
      ambienceId: "ambience_galilee",
      harpLoop: false,
      harpFast: false
    };
  }
  if (state.phase === "music_room") {
    if (state.musicRoom.playing && (state.musicRoom.mode === "sing_along" || state.musicRoom.mode === "listen")) {
      const song = getHymnScore(state.musicRoom.songId);
      return {
        musicId: song.backingTrackId,
        musicGain: 0.72,
        ambienceId: null,
        harpLoop: false,
        harpFast: false
      };
    }
    return {
      musicId: null,
      musicGain: 0,
      ambienceId: null,
      harpLoop: false,
      harpFast: false
    };
  }
  if (state.phase === "gospel_spread") {
    return {
      musicId: "he_is_risen",
      musicGain: 0.88,
      ambienceId: null,
      harpLoop: false,
      harpFast: false
    };
  }
  if (state.phase === "prayer_card") {
    return {
      musicId: "garden_of_prayer",
      musicGain: 0.72,
      ambienceId: "ambience_garden",
      harpLoop: false,
      harpFast: false
    };
  }
  if (state.phase === "journey_finale") {
    return {
      musicId: "thank_you_jesus_finale",
      musicGain: 0.9,
      ambienceId: "ambience_garden",
      harpLoop: false,
      harpFast: false
    };
  }

  if (state.stageState?.kind === "loaves_and_fish") {
    const sub = state.stageState.subPhase;
    if (sub === "give_thanks") {
      return {
        musicId: "morning_galilee",
        musicGain: 0.35,
        ambienceId: "ambience_galilee",
        harpLoop: false,
        harpFast: false
      };
    }
    if (sub === "share_food" || sub === "gather_leftovers") {
      return {
        musicId: "five_loaves_sharing",
        musicGain: 0.88,
        ambienceId: "ambience_galilee",
        harpLoop: false,
        harpFast: false
      };
    }
    return {
      musicId: "morning_galilee",
      musicGain: 0.85,
      ambienceId: "ambience_galilee",
      harpLoop: false,
      harpFast: false
    };
  }

  if (state.stageState?.kind === "run_back_to_jesus") {
    const sub = state.stageState.subPhase;
    const thin = sub === "bow_scripture";
    return {
      musicId: "thankful_heart_return",
      musicGain: thin ? 0.36 : 0.82,
      ambienceId: "ambience_galilee",
      harpLoop: false,
      harpFast: false
    };
  }

  if (state.stageState?.kind === "david_harp") {
    if (state.phase === "stage_play" && state.stageState.subPhase === "play_song") {
      const song = getHymnScore(state.stageState.songId);
      return {
        musicId: state.harpMusic ? song.backingTrackId : null,
        musicGain: state.harpMusic ? 0.62 : 0,
        ambienceId: null,
        harpLoop: false,
        harpFast: state.ageMode === "adventurer"
      };
    }
    return {
      musicId: "david_little_harp",
      musicGain: 0.8,
      ambienceId: null,
      harpLoop: false,
      harpFast: false
    };
  }

  return {
    musicId: "words_of_light",
    musicGain: 0.82,
    ambienceId: null,
    harpLoop: false,
    harpFast: false
  };
}

export function syncSceneMusic(audio: JourneyAudio, state: GameState, visible: boolean): void {
  audio.setHiddenPaused(!visible);
  if (!visible || state.muted) {
    audio.stopHarpAccompaniment();
    audio.stopMusic();
    audio.stopAmbience();
    return;
  }
  const plan = resolveMusicPlan(state);
  if (plan.harpLoop) {
    audio.stopMusic();
    audio.stopAmbience();
    audio.setHarpAccompaniment(true, plan.harpFast);
    return;
  }
  audio.stopHarpAccompaniment();
  if (plan.musicId) {
    audio.playMusicCue(plan.musicId, true, plan.musicGain);
  } else {
    audio.stopMusic();
  }
  if (plan.ambienceId) {
    audio.playAmbienceCue(plan.ambienceId);
  } else {
    audio.stopAmbience();
  }
}
