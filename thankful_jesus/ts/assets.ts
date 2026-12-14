export type AssetGroup = "opening" | "menu" | "stage1" | "stage2" | "stage3" | "stage4" | "garden";

export interface ImageAssetEntry {
  id: string;
  src: string;
  group: AssetGroup;
  width: number;
  height: number;
  bytesApprox: number;
  origin: "generated_master" | "derived_from_approved_study";
}

export interface AudioAssetEntry {
  id: string;
  src: string;
  group: AssetGroup;
  kind: "music" | "instrument" | "ambience" | "sfx";
  origin: "original_synthesized_audio" | "public_domain_hymn_arrangement";
}

export const IMAGE_ASSET_MANIFEST: ImageAssetEntry[] = [
  { id: "window_table", src: "assets/backgrounds/window-table.webp", group: "opening", width: 1152, height: 864, bytesApprox: 138000, origin: "generated_master" },
  { id: "galilee_sky", src: "assets/backgrounds/galilee-sky.webp", group: "menu", width: 1280, height: 853, bytesApprox: 205000, origin: "generated_master" },
  { id: "far_shore", src: "assets/backgrounds/far-shore.png", group: "menu", width: 1280, height: 853, bytesApprox: 360000, origin: "generated_master" },
  { id: "jesus_idle", src: "assets/characters/jesus-idle.png", group: "menu", width: 683, height: 1024, bytesApprox: 460000, origin: "generated_master" },
  { id: "jesus_blink", src: "assets/characters/jesus-blink.png", group: "stage1", width: 683, height: 1024, bytesApprox: 460000, origin: "derived_from_approved_study" },
  { id: "jesus_smile", src: "assets/characters/jesus-smile.png", group: "stage1", width: 683, height: 1024, bytesApprox: 460000, origin: "derived_from_approved_study" },
  { id: "boy_idle", src: "assets/characters/boy-idle.png", group: "menu", width: 683, height: 1024, bytesApprox: 410000, origin: "generated_master" },
  { id: "dove_perch", src: "assets/animals/dove-perch.png", group: "opening", width: 640, height: 640, bytesApprox: 230000, origin: "generated_master" },
  { id: "dove_land", src: "assets/animals/dove-land.png", group: "opening", width: 640, height: 640, bytesApprox: 230000, origin: "derived_from_approved_study" },
  { id: "dove_glide", src: "assets/animals/dove-glide.png", group: "stage1", width: 640, height: 640, bytesApprox: 230000, origin: "derived_from_approved_study" },
  { id: "dove_downstroke", src: "assets/animals/dove-downstroke.png", group: "stage1", width: 640, height: 640, bytesApprox: 230000, origin: "derived_from_approved_study" },
  { id: "dove_guide", src: "assets/animals/dove-guide.png", group: "stage1", width: 640, height: 640, bytesApprox: 230000, origin: "derived_from_approved_study" },
  { id: "basket_empty", src: "assets/objects/basket-empty.png", group: "stage1", width: 768, height: 576, bytesApprox: 410000, origin: "generated_master" },
  { id: "basket_front", src: "assets/objects/basket-front.png", group: "stage1", width: 768, height: 576, bytesApprox: 340000, origin: "derived_from_approved_study" }
];

export const AUDIO_ASSET_MANIFEST: AudioAssetEntry[] = [
  { id: "opening_jesus_loves_me", src: "assets/music/opening_jesus_loves_me.mp3", group: "opening", kind: "music", origin: "public_domain_hymn_arrangement" },
  { id: "morning_galilee", src: "assets/music/morning_galilee.mp3", group: "menu", kind: "music", origin: "original_synthesized_audio" },
  { id: "five_loaves_sharing", src: "assets/music/five_loaves_sharing.mp3", group: "stage1", kind: "music", origin: "original_synthesized_audio" },
  { id: "thankful_heart_return", src: "assets/music/thankful_heart_return.mp3", group: "stage2", kind: "music", origin: "original_synthesized_audio" },
  { id: "david_little_harp", src: "assets/music/david_little_harp.mp3", group: "stage3", kind: "music", origin: "original_synthesized_audio" },
  { id: "words_of_light", src: "assets/music/words_of_light.mp3", group: "stage4", kind: "music", origin: "original_synthesized_audio" },
  { id: "he_is_risen", src: "assets/music/he_is_risen.mp3", group: "garden", kind: "music", origin: "original_synthesized_audio" },
  { id: "garden_of_prayer", src: "assets/music/garden_of_prayer.mp3", group: "garden", kind: "music", origin: "original_synthesized_audio" },
  { id: "thank_you_jesus_finale", src: "assets/music/thank_you_jesus_finale.mp3", group: "garden", kind: "music", origin: "original_synthesized_audio" },
  { id: "hymn_jesus_loves_me_backing", src: "assets/music/hymn_jesus_loves_me_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
  { id: "hymn_amazing_grace_backing", src: "assets/music/hymn_amazing_grace_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
  { id: "hymn_doxology_backing", src: "assets/music/hymn_doxology_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
  { id: "hymn_what_a_friend_backing", src: "assets/music/hymn_what_a_friend_backing.mp3", group: "stage3", kind: "music", origin: "public_domain_hymn_arrangement" },
  { id: "harp_c4", src: "assets/instruments/harp_c4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_d4", src: "assets/instruments/harp_d4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_e4", src: "assets/instruments/harp_e4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_f4", src: "assets/instruments/harp_f4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_g4", src: "assets/instruments/harp_g4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_a4", src: "assets/instruments/harp_a4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_b4", src: "assets/instruments/harp_b4.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "harp_c5", src: "assets/instruments/harp_c5.mp3", group: "stage3", kind: "instrument", origin: "original_synthesized_audio" },
  { id: "ambience_galilee", src: "assets/sounds/ambience_galilee.mp3", group: "stage1", kind: "ambience", origin: "original_synthesized_audio" },
  { id: "ambience_garden", src: "assets/sounds/ambience_garden.mp3", group: "garden", kind: "ambience", origin: "original_synthesized_audio" },
  { id: "sfx_page_turn", src: "assets/sounds/sfx_page_turn.mp3", group: "opening", kind: "sfx", origin: "original_synthesized_audio" },
  { id: "sfx_dove_wings", src: "assets/sounds/sfx_dove_wings.mp3", group: "opening", kind: "sfx", origin: "original_synthesized_audio" },
  { id: "sfx_ui_tap", src: "assets/sounds/sfx_ui_tap.mp3", group: "opening", kind: "sfx", origin: "original_synthesized_audio" },
  { id: "sfx_food_collect", src: "assets/sounds/sfx_food_collect.mp3", group: "stage1", kind: "sfx", origin: "original_synthesized_audio" },
  { id: "sfx_food_deliver", src: "assets/sounds/sfx_food_deliver.mp3", group: "stage1", kind: "sfx", origin: "original_synthesized_audio" },
  { id: "sfx_footstep", src: "assets/sounds/sfx_footstep.mp3", group: "stage2", kind: "sfx", origin: "original_synthesized_audio" },
  { id: "sfx_leaf_open", src: "assets/sounds/sfx_leaf_open.mp3", group: "garden", kind: "sfx", origin: "original_synthesized_audio" }
];

export type ImageLoadStatus = "idle" | "loading" | "ready" | "error";

export interface LoadedImageRecord {
  entry: ImageAssetEntry;
  status: ImageLoadStatus;
  image: HTMLImageElement | null;
  decodedBytes: number;
  promise: Promise<HTMLImageElement | null> | null;
}

export class AssetStore {
  private records = new Map<string, LoadedImageRecord>();
  private progressListeners: ((loaded: number, total: number) => void)[] = [];

  constructor() {
    for (let i = 0; i < IMAGE_ASSET_MANIFEST.length; i++) {
      const entry = IMAGE_ASSET_MANIFEST[i];
      this.records.set(entry.id, {
        entry,
        status: "idle",
        image: null,
        decodedBytes: 0,
        promise: null
      });
    }
  }

  public onProgress(cb: (loaded: number, total: number) => void): void {
    this.progressListeners.push(cb);
  }

  private emitProgress(): void {
    let loaded = 0;
    let total = 0;
    this.records.forEach((rec) => {
      total += 1;
      if (rec.status === "ready" || rec.status === "error") {
        loaded += 1;
      }
    });
    for (let i = 0; i < this.progressListeners.length; i++) {
      this.progressListeners[i](loaded, total);
    }
  }

  public getReadyImage(id: string): HTMLImageElement | null {
    const rec = this.records.get(id);
    if (!rec || rec.status !== "ready" || !rec.image) {
      return null;
    }
    return rec.image;
  }

  public getStatus(id: string): ImageLoadStatus {
    const rec = this.records.get(id);
    return rec ? rec.status : "error";
  }

  public getDecodedMemoryBytes(): number {
    let total = 0;
    this.records.forEach((rec) => {
      total += rec.decodedBytes;
    });
    return total;
  }

  public getManifestCount(): number {
    return this.records.size;
  }

  public loadImage(id: string): Promise<HTMLImageElement | null> {
    const rec = this.records.get(id);
    if (!rec) {
      return Promise.resolve(null);
    }
    if (rec.status === "ready") {
      return Promise.resolve(rec.image);
    }
    if (rec.promise) {
      return rec.promise;
    }
    if (typeof Image === "undefined") {
      rec.status = "error";
      this.emitProgress();
      return Promise.resolve(null);
    }

    rec.status = "loading";
    rec.promise = new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const finish = (): void => {
          rec.status = "ready";
          rec.image = img;
          const nw = img.naturalWidth || rec.entry.width;
          const nh = img.naturalHeight || rec.entry.height;
          rec.decodedBytes = nw * nh * 4;
          rec.promise = null;
          this.emitProgress();
          resolve(img);
        };
        if (typeof img.decode === "function") {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
      };
      img.onerror = () => {
        rec.status = "error";
        rec.image = null;
        rec.decodedBytes = 0;
        rec.promise = null;
        this.emitProgress();
        resolve(null);
      };
      img.src = rec.entry.src;
    });
    return rec.promise;
  }

  public preloadGroup(group: AssetGroup): Promise<void> {
    const tasks: Promise<HTMLImageElement | null>[] = [];
    this.records.forEach((rec) => {
      if (rec.entry.group === group) {
        tasks.push(this.loadImage(rec.entry.id));
      }
    });
    return Promise.all(tasks).then(() => undefined);
  }

  public releaseUnusedGroups(keepGroups: AssetGroup[]): void {
    this.records.forEach((rec) => {
      if (keepGroups.indexOf(rec.entry.group) < 0 && rec.status === "ready") {
        rec.status = "idle";
        rec.image = null;
        rec.decodedBytes = 0;
        rec.promise = null;
      }
    });
  }
}

export const sharedAssetStore = new AssetStore();
