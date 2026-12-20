import type { LanguageMode } from "./types";

// All Chinese strings use ASCII-safe \uXXXX escapes so source files and bundles stay strictly ASCII.

export interface LocalizedPair {
  en: string;
  zh: string;
}

export const UI_STRINGS = {
  titlePill: { en: "3D OVER-THE-SHOULDER ACTION RPG - PHASE 1 MVP", zh: "3D \u8d8a\u80a9\u52a8\u4f5c\u5c04\u51fb RPG \u00b7 \u7b2c\u4e00\u5e55\u8bd5\u73a9\u7248" },
  titleHeading: { en: "Constantine: City of Balance", zh: "\u5eb7\u65af\u5766\u4e01\uff1a\u5e73\u8861\u4e4b\u57ce" },
  titleLead: { en: "Walk the rain-slicked neon streets of Los Angeles as occult detective John Constantine. Use your Gold Lighter Truesight, step through Water Conduits into Fiery Hell, sever demonic chains, and banish the Possessor Shade to unlock the Holy Shotgun.", zh: "\u5316\u8eab\u795e\u79d8\u5b66\u4fa6\u63a2\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01\uff0c\u6f2b\u6b65\u96e8\u591c\u9713\u8679\u6d1b\u6749\u77f6\u3002\u70b9\u4eae\u9ec4\u91d1\u6253\u706b\u673a\u7075\u89c6\uff0c\u901a\u8fc7\u6c34\u955c\u951a\u70b9\u6f5c\u5165\u72c2\u98ce\u70c8\u706b\u5730\u72f1\uff0c\u65a9\u65ad\u9644\u8eab\u9501\u94fe\uff0c\u9a71\u9010\u9634\u5f71\u6076\u9b54\u5e76\u89e3\u9501\u5723\u5341\u5b57\u9730\u5f39\u67aa\u3002" },
  titleControlsDesktop: { en: "Desktop: WASD / Arrows move, Drag or L (Pointer Lock) look, Click / Space fire, Right-Click / Shift ADS shoulder zoom (1.6x crit), F Gold Lighter scan, E Water Conduit / interact, H Constantine hint, 1 / 2 relics, V / Wheel camera preset.", zh: "\u684c\u9762\u7aef\uff1aWASD / \u65b9\u5411\u952e\u79fb\u52a8\uff0c\u9f20\u6807\u62d6\u62fd\u6216 L \u9501\u5b9a\u89c6\u89d2\uff0c\u5de6\u952e / \u7a7a\u683c\u5f00\u706b\uff0c\u53f3\u952e / Shift \u4e3e\u67aa\u7784\u51c6\uff081.6\u500d\u5f31\u70b9\u66b4\u51fb\uff09\uff0cF \u9ec4\u91d1\u6253\u706b\u673a\u7075\u89c6\uff0cE \u6c34\u76c6\u5207\u754c/\u4ea4\u4e92\uff0cH \u5eb7\u65af\u5766\u4e01\u6307\u5f15\uff0c1/2 \u5207\u5723\u7269\uff0cV / \u6eda\u8f6e\u5207\u89c6\u89d2\u3002" },
  titleControlsTouch: { en: "Touch: Left virtual joystick to walk, drag right side to look, tap right thumb buttons for Fire, ADS, Scan, Hint, and Water Conduit.", zh: "\u89e6\u5c4f\u7aef\uff1a\u5de6\u4e0b\u865a\u62df\u6447\u6746\u79fb\u52a8\uff0c\u53f3\u4fa7\u6ed1\u52a8\u8f6c\u5411\uff0c\u53f3\u4e0b\u62c7\u6307\u6309\u94ae\u63a7\u5236\u5f00\u706b\u3001\u4e3e\u67aa\u7784\u51c6\u3001\u7075\u89c6\u3001\u6307\u5f15\u4e0e\u6c34\u76c6\u5207\u754c\u3002" },
  btnContinue: { en: "Continue Case", zh: "\u7ee7\u7eed\u8c03\u67e5\u5b58\u6863" },
  btnStart: { en: "Begin Act 1 Investigation", zh: "\u5f00\u59cb\u7b2c\u4e00\u5e55\u9a71\u9b54\u8c03\u67e5" },
  prologuePill: { en: "PROLOGUE - LOS ANGELES, 02:14 AM", zh: "\u5e8f\u7ae0 \u00b7 \u6d1b\u6749\u77f6\uff0c\u51cc\u6668 02:14" },
  prologueHeading: { en: "The Balance Is Slipping", zh: "\u5e73\u8861\u6b63\u5728\u5d29\u584c" },
  prologueLead: { en: "\"Chas, keep the cab idling. Something crossed over inside the old apartment courtyard west of Beeman's Alley. Time to light the dark and send it back where it belongs.\"", zh: "\u201c\u67e5\u65af\uff0c\u51fa\u79df\u8f66\u522b\u7184\u706b\u3002\u6bd4\u66fc\u5c0f\u5df7\u897f\u8fb9\u7684\u8001\u65e7\u516c\u5bd3\u5ead\u9662\u91cc\u6709\u4e1c\u897f\u8d8a\u754c\u4e86\u3002\u662f\u65f6\u5019\u70b9\u4eae\u9ed1\u6697\uff0c\u628a\u5b83\u9001\u56de\u8be5\u53bb\u7684\u5730\u65b9\u4e86\u3002\u201d" },
  btnEnterCity: { en: "Step Into Rainy LA", zh: "\u8e0f\u5165\u96e8\u591c\u6d1b\u6749\u77f6" },
  statShield: { en: "SOUL SHIELD", zh: "\u7075\u9b42\u62a4\u76fe" },
  statAnchor: { en: "SOUL ANCHOR", zh: "\u7075\u9b42\u951a\u5b9a" },
  realmLa: { en: "RAINY LA", zh: "\u96e8\u591c\u6d1b\u6749\u77f6" },
  realmHell: { en: "FIERY HELL", zh: "\u70c8\u706b\u5730\u72f1" },
  essenceLabel: { en: "ESSENCE", zh: "\u9a71\u9b54\u7075\u7cb9" },
  relicSidearm: { en: "1: SILVER SIDEARM", zh: "1: \u9a71\u9b54\u5723\u94f6\u624b\u67aa" },
  relicShotgun: { en: "2: HOLY SHOTGUN", zh: "2: \u5723\u5341\u5b57\u9730\u5f39\u67aa" },
  btnHint: { en: "Hint (H)", zh: "\u6307\u5f15 (H)" },
  camClose: { en: "Cam: Close", zh: "\u89c6\u89d2: \u8fd1\u8ddd" },
  camNormal: { en: "Cam: Normal", zh: "\u89c6\u89d2: \u6807\u51c6" },
  camWide: { en: "Cam: Wide", zh: "\u89c6\u89d2: \u5e7f\u89d2" },
  mouseDrag: { en: "Mouse: Drag", zh: "\u9f20\u6807: \u62d6\u62fd" },
  mouseLocked: { en: "Mouse: Locked", zh: "\u9f20\u6807: \u9501\u5b9a" },
  audioOn: { en: "Audio: On", zh: "\u97f3\u6548: \u5f00" },
  audioOff: { en: "Audio: Off", zh: "\u97f3\u6548: \u5173" },
  langSwitchBtn: { en: "\u4e2d\u6587 / EN", zh: "EN / \u4e2d\u6587" },
  dialogueHint: { en: "Space / Enter / Click to continue", zh: "\u6309 \u7a7a\u683c / \u56de\u8f66 / \u70b9\u51fb \u7ee7\u7eed" },
  dialogueNext: { en: "Continue", zh: "\u7ee7\u7eed" },
  upgradePill: { en: "BEEMAN'S OCCULT CACHE - LA HUB", zh: "\u6bd4\u66fc\u7684\u795e\u79d8\u5b66\u79d8\u85cf\u53f0 \u00b7 \u6d1b\u6749\u77f6\u636e\u70b9" },
  upgradeHeading: { en: "Upgrade Relics & Wards", zh: "\u5f3a\u5316\u5723\u7269\u4e0e\u7ed3\u754c" },
  upgradeEssencePrefix: { en: "Exorcism Essence", zh: "\u5f53\u524d\u9a71\u9b54\u7075\u7cb9" },
  upgradeMax: { en: "MAX LEVEL", zh: "\u5df2\u8fbe\u6ee1\u7ea7" },
  upgradeToPrefix: { en: "Upgrade to Lv", zh: "\u5347\u7ea7\u81f3 Lv" },
  btnCloseUpgrade: { en: "Back to Alley", zh: "\u8fd4\u56de\u96e8\u591c\u5c0f\u5df7" },
  victoryPill: { en: "ACT 1 COMPLETE - EXORCISM APARTMENT", zh: "\u7b2c\u4e00\u5e55\u5b8c\u6210 \u00b7 \u9a71\u9b54\u516c\u5bd3" },
  victoryHeading: { en: "Possessor Banished!", zh: "\u9644\u8eab\u6076\u9b54\u5df2\u9a71\u9010\uff01" },
  victoryLead: { en: "The mirror seals shut with a golden crack. Detective Angela Dodson steps into the courtyard, holding her sister Isabel's case file. The Holy Shotgun is now yours.", zh: "\u955c\u9762\u5728\u4e00\u9053\u91d1\u8272\u88c2\u7eb9\u4e2d\u5f7b\u5e95\u5c01\u5370\u3002\u5b89\u5409\u62c9\u00b7\u9053\u68ee\u8b66\u63a2\u624b\u6301\u59b9\u59b9\u4f0a\u838e\u8d1d\u5c14\u7684\u5377\u5b97\u6b65\u5165\u5ead\u9662\u3002\u4f60\u5df2\u89e3\u9501\u6bd4\u66fc\u7684\u5723\u5341\u5b57\u9730\u5f39\u67aa\u3002" },
  btnFreeRoam: { en: "Free Roam & Upgrade", zh: "\u81ea\u7531\u63a2\u7d22\u4e0e\u5f3a\u5316" },
  btnReplayAct1: { en: "Replay Act 1", zh: "\u91cd\u73a9\u7b2c\u4e00\u5e55" },
  touchUse: { en: "USE", zh: "\u4ea4\u4e92" },
  touchHint: { en: "HINT", zh: "\u6307\u5f15" },
  touchScan: { en: "SCAN", zh: "\u7075\u89c6" },
  touchRelic: { en: "RELIC", zh: "\u5723\u7269" },
  touchAds: { en: "ADS", zh: "\u7784\u51c6" },
  touchFire: { en: "FIRE", zh: "\u5f00\u706b" },
  exposedTag: { en: "EXPOSED", zh: "\u5df2\u663e\u5f62" },
  upgradeFirepowerTitle: { en: "Relic Firepower", zh: "\u5723\u5668\u706b\u529b" },
  upgradeFirepowerDesc: { en: "Boosts Silver Sidearm and Holy Shotgun banishment power.", zh: "\u63d0\u5347\u9a71\u9b54\u5723\u94f6\u624b\u67aa\u4e0e\u5723\u5341\u5b57\u9730\u5f39\u67aa\u7684\u51c0\u5316\u4f24\u5bb3\u3002" },
  upgradeTruesightTitle: { en: "Truesight Reach", zh: "\u7075\u89c6\u8303\u56f4" },
  upgradeTruesightDesc: { en: "Widens Gold Lighter scan range and adds reveal stun at Lv3.", zh: "\u6269\u5927\u9ec4\u91d1\u6253\u706b\u673a\u626b\u63cf\u8303\u56f4\uff0cLv3 \u663e\u5f62\u65f6\u9644\u5e26\u7729\u6655\u3002" },
  upgradeShieldTitle: { en: "Soul Shield Ward", zh: "\u7075\u9b42\u62a4\u76fe\u7ed3\u754c" },
  upgradeShieldDesc: { en: "Increases max Soul Shield capacity and out-of-combat regen.", zh: "\u63d0\u9ad8\u7075\u9b42\u62a4\u76fe\u4e0a\u9650\uff0c\u5e76\u52a0\u5feb\u8131\u6218\u540e\u7684\u81ea\u52a8\u56de\u590d\u901f\u5ea6\u3002" },
  upgradeAnchorTitle: { en: "Soul Anchor Timer", zh: "\u7075\u9b42\u951a\u5b9a\u8ba1\u65f6" },
  upgradeAnchorDesc: { en: "Extends Hell dive duration and Hell Beacon time restoration.", zh: "\u5ef6\u957f\u5730\u72f1\u4f4d\u9762\u9a7b\u7559\u65f6\u95f4\uff0c\u5e76\u63d0\u5347\u51fb\u788e\u5730\u72f1\u4fe1\u6807\u7684\u7eed\u65f6\u3002" },
  targetAnomaly: { en: "Spectral Anomaly", zh: "\u7075\u754c\u5f02\u5e38" },
  targetChain: { en: "Possession Chain", zh: "\u9644\u8eab\u9501\u94fe" },
  targetBeacon: { en: "Hell Beacon", zh: "\u5730\u72f1\u4fe1\u6807" },
  targetPossessor: { en: "Possessor Shade", zh: "\u9644\u8eab\u9634\u5f71\u6076\u9b54" },
  targetWard: { en: "Alley Shadow Ward", zh: "\u5c0f\u5df7\u8bd5\u70bc\u6697\u5f71\u9776" },
  conduitHub: { en: "Alley Rainwater Basin", zh: "\u5c0f\u5df7\u96e8\u6c34\u76c6" },
  conduitAct1: { en: "Apartment Water Basin", zh: "\u516c\u5bd3\u6c34\u76c6" }
} as const;

export type UiKey = keyof typeof UI_STRINGS;

export function tr(lang: LanguageMode, key: UiKey): string {
  return UI_STRINGS[key][lang];
}

export function pickLang(lang: LanguageMode, pair: LocalizedPair): string {
  return lang === "zh" ? pair.zh : pair.en;
}

export const DYNAMIC_STRINGS = {
  objReachApt: { en: "Head west to the Exorcism Apartment courtyard (-44, -22).", zh: "\u5411\u897f\u524d\u5f80\u5723\u88d8\u5fb7\u9a71\u9b54\u516c\u5bd3\u5ead\u9662\uff08\u8ddf\u968f\u91d1\u8272\u8def\u6807\u4e0e\u6f02\u6d6e\u7075\u5149\uff09\u3002" },
  objScanAnomalies: { en: "Press F (Gold Lighter) to scan spectral anomalies ({done}/2).", zh: "\u6309 F \u952e\u70b9\u4eae\u9ec4\u91d1\u6253\u706b\u673a\uff0c\u626b\u63cf\u5ead\u9662\u4e2d\u7684\u7075\u754c\u5f02\u5e38\uff08{done}/2\uff09\u3002" },
  objDiveHell: { en: "Use the Apartment Water Basin (E) to cross into Fiery Hell.", zh: "\u8d70\u5230\u9ed1\u732b\u65c1\u7684\u516c\u5bd3\u6c34\u76c6\uff0c\u6309 E \u952e\u6f5c\u5165\u70c8\u706b\u5730\u72f1\u3002" },
  objSeverChains: { en: "In Fiery Hell: shatter the crimson possession chains ({done}/2).", zh: "\u5728\u70c8\u706b\u5730\u72f1\u4e2d\u51fb\u788e\u4e24\u6839\u7329\u7ea2\u9644\u8eab\u9501\u94fe\uff08{done}/2\uff09\u3002" },
  objReturnLa: { en: "Chains severed! Return to the Water Basin (E) to surface in Rainy LA.", zh: "\u9501\u94fe\u5df2\u5168\u65ad\uff01\u56de\u5230\u6c34\u76c6\u6309 E \u952e\u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6\u3002" },
  objBanishShade: { en: "Banish the weakened Possessor Shade into the courtyard mirror!", zh: "\u5c06\u5931\u53bb\u5e87\u62a4\u7684\u9644\u8eab\u6076\u9b54\u5f7b\u5e95\u9a71\u9010\u8fdb\u5ead\u9662\u955c\u9762\uff01" },
  objAct1Done: { en: "Act 1 Complete! Test the Holy Shotgun (2) or upgrade at Beeman's Cache.", zh: "\u7b2c\u4e00\u5e55\u5b8c\u6210\uff01\u6309 2 \u4f53\u9a8c\u5723\u5341\u5b57\u9730\u5f39\u67aa\uff0c\u6216\u56de\u6bd4\u66fc\u79d8\u85cf\u53f0\u5f3a\u5316\u88c5\u5907\u3002" },
  wpCourtyardLabel: { en: "ST. JUDE COURTYARD", zh: "\u5723\u88d8\u5fb7\u516c\u5bd3\u5ead\u9662" },
  wpCourtyardTag: { en: "FOLLOW GOLDEN WISPS", zh: "\u8ddf\u968f\u91d1\u8272\u5f15\u8def\u7075\u5149" },
  wpAnomalyLabel: { en: "SPECTRAL ANOMALY", zh: "\u7075\u754c\u5f02\u5e38" },
  wpAnomalyTag: { en: "PRESS [F] GOLD LIGHTER", zh: "\u6309 [F] \u9ec4\u91d1\u6253\u706b\u673a\u626b\u63cf" },
  wpBasinLabel: { en: "WATER BASIN (BLACK CAT)", zh: "\u6c34\u76c6\u951a\u70b9\uff08\u9ed1\u732b\u5904\uff09" },
  wpBasinEnterTag: { en: "PRESS [E] TO ENTER HELL", zh: "\u6309 [E] \u6f5c\u5165\u70c8\u706b\u5730\u72f1" },
  wpChainLabel: { en: "POSSESSION CHAIN", zh: "\u7329\u7ea2\u9644\u8eab\u9501\u94fe" },
  wpChainTag: { en: "AIM [RMB/SHIFT] & SHOOT", zh: "\u6309\u4f4f\u53f3\u952e/Shift\u7784\u51c6\u5c04\u51fb" },
  wpBasinReturnLabel: { en: "RETURN WATER BASIN", zh: "\u8fd4\u56de\u6c34\u76c6\u951a\u70b9" },
  wpBasinReturnTag: { en: "PRESS [E] TO SURFACE", zh: "\u6309 [E] \u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6" },
  wpShadeLabel: { en: "POSSESSOR SHADE", zh: "\u9644\u8eab\u9634\u5f71\u6076\u9b54" },
  wpShadeExposedTag: { en: "EXPOSED! SHOOT CORE", zh: "\u5df2\u663e\u5f62\uff01\u7784\u51c6\u6838\u5fc3\u5c04\u51fb" },
  wpShadeScanTag: { en: "SCAN [F] THEN SHOOT", zh: "\u5148\u6309 [F] \u663e\u5f62\u518d\u5c04\u51fb" },
  wpMirrorLabel: { en: "EXORCISM MIRROR", zh: "\u9a71\u9b54\u5c01\u5370\u955c" },
  wpMirrorTag: { en: "APPROACH", zh: "\u9760\u8fd1\u5c01\u5370\u955c" },
  wpBenchLabel: { en: "BEEMAN'S CACHE", zh: "\u6bd4\u66fc\u795e\u79d8\u5b66\u79d8\u85cf\u53f0" },
  wpBenchTag: { en: "PRESS [E] TO UPGRADE", zh: "\u6309 [E] \u5f3a\u5316\u5723\u7269" },
  step1: { en: "1. Enter St. Jude Apartment Courtyard", zh: "1. \u524d\u5f80\u5723\u88d8\u5fb7\u516c\u5bd3\u5ead\u9662" },
  step2: { en: "2. Scan Spectral Anomalies [F] ({done}/2)", zh: "2. \u9ec4\u91d1\u6253\u706b\u673a\u626b\u63cf\u5f02\u5e38 [F]\uff08{done}/2\uff09" },
  step3: { en: "3. Dive Water Basin [E] & Sever Chains ({done}/2)", zh: "3. \u6f5c\u5165\u6c34\u76c6 [E] \u5e76\u65a9\u65ad\u5730\u72f1\u9501\u94fe\uff08{done}/2\uff09" },
  step4: { en: "4. Surface [E] & Banish Possessor Shade", zh: "4. \u6d6e\u56de\u4eba\u95f4 [E] \u5e76\u9a71\u9010\u9644\u8eab\u6076\u9b54" },
  tipConduitToHell: { en: "TIP: Press [E] beside the black cat to plunge into Fiery Hell through the Water Basin.", zh: "\u63d0\u793a\uff1a\u7ad9\u5728\u9ed1\u732b\u65c1\u7684\u6c34\u76c6\u8fb9\u6309 [E] \u952e\uff0c\u5373\u53ef\u901a\u8fc7\u6c34\u955c\u4eea\u5f0f\u6f5c\u5165\u70c8\u706b\u5730\u72f1\u3002" },
  tipConduitToLa: { en: "TIP: Press [E] at the Water Basin to surface safely back into Rainy LA.", zh: "\u63d0\u793a\uff1a\u5728\u6c34\u76c6\u5904\u6309 [E] \u952e\u5373\u53ef\u5b89\u5168\u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6\u5e76\u8865\u6ee1\u7075\u9b42\u951a\u5b9a\u3002" },
  tipBench: { en: "TIP: Press [E] to open Beeman's Occult Cache and spend Essence on Relic & Ward upgrades.", zh: "\u63d0\u793a\uff1a\u6309 [E] \u6253\u5f00\u6bd4\u66fc\u79d8\u85cf\u53f0\uff0c\u6d88\u8017\u9a71\u9b54\u7075\u7cb9\u5f3a\u5316\u5723\u5668\u706b\u529b\u3001\u7075\u89c6\u3001\u62a4\u76fe\u6216\u951a\u5b9a\u65f6\u95f4\u3002" },
  tipReachApt: { en: "TIP: Follow the golden diamond waypoint & floating wisps west under the gothic archway. Press [H] anytime for a Constantine hint.", zh: "\u63d0\u793a\uff1a\u6cbf\u7740\u91d1\u8272\u83f1\u5f62\u8def\u6807\u548c\u6f02\u6d6e\u7075\u5149\u5411\u897f\u7a7f\u8fc7\u54e5\u7279\u94c1\u827a\u62f1\u95e8\u3002\u968f\u65f6\u6309 [H] \u89e6\u53d1\u5eb7\u65af\u5766\u4e01\u6253\u706b\u673a\u6307\u5f15\u3002" },
  tipScanAnomalies: { en: "TIP: Walk close to the glowing cyan anomalies and press [F] to flick your Gold Lighter and burn away the veil.", zh: "\u63d0\u793a\uff1a\u9760\u8fd1\u53d1\u5149\u7684\u9752\u8272\u7075\u754c\u5f02\u5e38\uff0c\u6309 [F] \u70b9\u4eae\u9ec4\u91d1\u6253\u706b\u673a\u5373\u53ef\u70e7\u7a7f\u5e37\u5e55\u5e76\u83b7\u5f97\u9a71\u9b54\u7075\u7cb9\u3002" },
  tipDiveHell: { en: "TIP: The rubble blocks the north alcove in LA. Find the Water Basin with the black cat and press [E] to cross into Hell!", zh: "\u63d0\u793a\uff1a\u4eba\u95f4\u7684\u74e6\u783e\u5c01\u6b7b\u4e86\u5317\u4fa7\u901a\u9053\uff01\u627e\u5230\u9ed1\u732b\u5b88\u5019\u7684\u6c34\u76c6\u6309 [E] \u5207\u5165\u70c8\u706b\u5730\u72f1\u5373\u53ef\u8e0f\u4e0a\u7075\u9b42\u6865\u3002" },
  tipInHell: { en: "TIP: Walk north across the glowing Hell Bridge! Hold [Right-Click / Shift] for 1.6x ADS shots, and shatter the gold Hell Beacon for +8s.", zh: "\u63d0\u793a\uff1a\u5411\u5317\u8e0f\u8fc7\u53d1\u5149\u7684\u5730\u72f1\u7075\u9b42\u6865\uff01\u6309\u4f4f [\u53f3\u952e / Shift] \u4e3e\u67aa\u7784\u51c6\u53ef\u89e6\u53d1 1.6 \u500d\u66b4\u51fb\uff0c\u51fb\u788e\u91d1\u8272\u5730\u72f1\u4fe1\u6807\u53ef\u7eed\u65f6 +8 \u79d2\uff01" },
  tipReturnLa: { en: "TIP: Both chains are broken! Hurry back to the Water Basin and press [E] to surface before Soul Anchor hits 0.", zh: "\u63d0\u793a\uff1a\u4e24\u6839\u9644\u8eab\u9501\u94fe\u5df2\u5168\u65ad\uff01\u5728\u7075\u9b42\u951a\u5b9a\u5f52\u96f6\u524d\u8d76\u56de\u6c34\u76c6\u6309 [E] \u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6\u3002" },
  tipBanishShade: { en: "TIP: Press [F] to expose the Possessor Shade (+40% damage), dodge purple orbs, and hold [Right-Click / Shift] for ADS crits!", zh: "\u63d0\u793a\uff1a\u5148\u6309 [F] \u7075\u89c6\u8ba9\u6076\u9b54\u663e\u5f62\uff08\u589e\u4f24 +40%\uff09\uff0c\u8eb2\u5f00\u6697\u7d2b\u80fd\u91cf\u7403\uff0c\u6309\u4f4f [\u53f3\u952e / Shift] \u4e3e\u67aa\u7784\u51c6\u6838\u5fc3\u66b4\u51fb\uff01" },
  tipFreeRoam: { en: "TIP: Press [2] to equip your new Cruciform Holy Shotgun! Visit Beeman's Cache in the alley [E] or test shots on the Alley Shadow Ward.", zh: "\u63d0\u793a\uff1a\u6309 [2] \u5207\u6362\u521a\u89e3\u9501\u7684\u5723\u5341\u5b57\u9730\u5f39\u67aa\uff01\u53ef\u53bb\u5c0f\u5df7\u6bd4\u66fc\u79d8\u85cf\u53f0 [E] \u5347\u7ea7\u88c5\u5907\uff0c\u6216\u5bf9\u7740\u6697\u5f71\u8bd5\u70bc\u9776\u5c3d\u60c5\u5f00\u706b\u3002" },
  hintToast: { en: "CONSTANTINE: \"{label}\" ({dist}m) -- {tag}", zh: "\u5eb7\u65af\u5766\u4e01\u6307\u5f15\uff1a\u201c{label}\u201d\uff08\u8ddd\u4f60 {dist}\u7c73\uff09\u2014\u2014 {tag}" },
  promptConduitToHell: { en: "Press E: Cross Into Hell ({name})", zh: "\u6309 E\uff1a\u6f5c\u5165\u70c8\u706b\u5730\u72f1\uff08{name}\uff09" },
  promptConduitToLa: { en: "Press E: Surface to Rainy LA ({name})", zh: "\u6309 E\uff1a\u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6\uff08{name}\uff09" },
  promptBench: { en: "Press E: Open Beeman's Upgrade Bench", zh: "\u6309 E\uff1a\u6253\u5f00\u6bd4\u66fc\u795e\u79d8\u5b66\u79d8\u85cf\u53f0" },
  promptChas: { en: "Press E: Talk to Chas Kramer", zh: "\u6309 E\uff1a\u4e0e\u67e5\u65af\u00b7\u514b\u83b1\u9ed8\u4ea4\u8c08" },
  promptAngela: { en: "Press E: Talk to Detective Angela Dodson", zh: "\u6309 E\uff1a\u4e0e\u5b89\u5409\u62c9\u00b7\u9053\u68ee\u8b66\u63a2\u4ea4\u8c08" },
  toastAct1Reset: { en: "Act 1 reset: scan both anomalies in the courtyard!", zh: "\u5df2\u91cd\u7f6e\u7b2c\u4e00\u5e55\uff1a\u53bb\u5ead\u9662\u626b\u63cf\u4e24\u5904\u7075\u754c\u5f02\u5e38\uff01" },
  toastFreeRoam: { en: "Free Roam active: press 2 for Holy Shotgun or visit Beeman's Cache.", zh: "\u8fdb\u5165\u81ea\u7531\u63a2\u7d22\u6a21\u5f0f\uff1a\u6309 2 \u5207\u6362\u5723\u5341\u5b57\u9730\u5f39\u67aa\uff0c\u6216\u53bb\u6bd4\u66fc\u79d8\u85cf\u53f0\u5347\u7ea7\u3002" },
  toastUpgraded: { en: "Upgraded {name} to Lv{lvl}!", zh: "\u5df2\u5c06 {name} \u5f3a\u5316\u81f3 Lv{lvl}\uff01" },
  toastInHell: { en: "Crossed into Fiery Hell. Watch your Soul Anchor!", zh: "\u5df2\u6f5c\u5165\u70c8\u706b\u5730\u72f1\uff0c\u6ce8\u610f\u7075\u9b42\u951a\u5b9a\u5012\u8ba1\u65f6\uff01" },
  toastBackLa: { en: "Surfaced in Rainy Los Angeles.", zh: "\u5df2\u5b89\u5168\u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6\u3002" },
  toastAnchorExpired: { en: "Soul Anchor expired! Pulled back to the Water Basin (-20 Shield).", zh: "\u7075\u9b42\u951a\u5b9a\u8017\u5c3d\uff01\u5df2\u88ab\u5b89\u5168\u62c9\u56de\u6c34\u76c6\uff08\u7075\u9b42\u62a4\u76fe -20\uff09\u3002" },
  toastAnomalyLeft: { en: "Spectral anomaly revealed (+15 Essence). {left} left!", zh: "\u63ed\u9732\u7075\u754c\u5f02\u5e38\uff08+15 \u9a71\u9b54\u7075\u7cb9\uff09\uff0c\u8fd8\u5269 {left} \u5904\uff01" },
  toastExposed: { en: "Truesight exposed weak points (+40% damage)!", zh: "\u9ec4\u91d1\u6253\u706b\u673a\u7075\u89c6\u5df2\u66b4\u9732\u5f31\u70b9\uff08\u4f24\u5bb3 +40%\uff09\uff01" },
  toastLighterPulse: { en: "Gold Lighter pulsed -- follow the golden trail.", zh: "\u9ec4\u91d1\u6253\u706b\u673a\u5df2\u95ea\u8000\u2014\u2014\u8bf7\u8ddf\u968f\u91d1\u8272\u7075\u5149\u524d\u884c\u3002" },
  toastWardReset: { en: "Alley Shadow Ward shattered & reformed!", zh: "\u5c0f\u5df7\u8bd5\u70bc\u6697\u5f71\u9776\u5df2\u51fb\u788e\u5e76\u91cd\u805a\uff01" },
  toastBeaconBroken: { en: "Hell Beacon shattered! +{bonus}s Soul Anchor (+15 Essence).", zh: "\u5730\u72f1\u4fe1\u6807\u5df2\u51fb\u788e\uff01\u7075\u9b42\u951a\u5b9a +{bonus}\u79d2\uff08+15 \u7075\u7cb9\uff09\u3002" },
  toastChainLeft: { en: "Possession chain severed (+20 Essence). {left} left!", zh: "\u9644\u8eab\u9501\u94fe\u5df2\u65a9\u65ad\uff08+20 \u9a71\u9b54\u7075\u7cb9\uff09\uff0c\u8fd8\u5269 {left} \u6839\uff01" },
  toastProtectiveWard: { en: "Protective Ward activated! Restored at courtyard edge.", zh: "\u62a4\u8eab\u5723\u5370\u89e6\u53d1\uff01\u5df2\u5728\u5ead\u9662\u8fb9\u7f18\u6062\u590d\u7075\u9b42\u62a4\u76fe\u3002" },
  popAnomaly: { en: "ANOMALY REVEALED +15", zh: "\u5f02\u5e38\u663e\u5f62 +15" },
  popExposed: { en: "EXPOSED +40% DMG", zh: "\u5f31\u70b9\u663e\u5f62 +40%\u4f24" },
  popCrit: { en: "CRIT {dmg}!", zh: "\u66b4\u51fb {dmg}!" },
  popWard: { en: "WARD SHATTERED!", zh: "\u8bd5\u70bc\u9776\u51fb\u788e!" },
  popAnchor: { en: "+{bonus}s ANCHOR!", zh: "+{bonus}\u79d2 \u951a\u5b9a!" },
  popChain: { en: "CHAIN SEVERED!", zh: "\u9501\u94fe\u65a9\u65ad!" },
  popBanished: { en: "BANISHED!", zh: "\u6210\u529f\u9a71\u9010!" },
  victoryStatsFmt: { en: "Act 1 Cleared | Holy Shotgun Unlocked | Essence: {essence} | Accuracy: {acc}%", zh: "\u7b2c\u4e00\u5e55\u901a\u5173 | \u5df2\u89e3\u9501\u5723\u5341\u5b57\u9730\u5f39\u67aa | \u9a71\u9b54\u7075\u7cb9: {essence} | \u547d\u4e2d\u7387: {acc}%" }
} as const;

export type DynamicKey = keyof typeof DYNAMIC_STRINGS;

export function trFmt(
  lang: LanguageMode,
  key: DynamicKey,
  vars?: Record<string, string | number>
): string {
  let text: string = DYNAMIC_STRINGS[key][lang];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.split("{" + k + "}").join(String(v));
    }
  }
  return text;
}
