import type { DialogueLine, LanguageMode } from "./types";

// Bilingual dialogue script using ASCII-safe \uXXXX escapes.

interface LocalizedDialogueLine {
  speaker: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const ACT1_DIALOGUES_I18N: Record<string, LocalizedDialogueLine[]> = {
  hub_intro: [
    {
      speaker: { en: "CHAS KRAMER", zh: "\u67e5\u65af\u00b7\u514b\u83b1\u9ed8" },
      text: { en: "John, the streetlamps west of Beeman's Alley keep flickering out. Something is crawling through the mirror in the old courtyard.", zh: "\u7ea6\u7ff0\uff0c\u6bd4\u66fc\u5c0f\u5df7\u897f\u8fb9\u7684\u8def\u706f\u4e00\u76f4\u5728\u95ea\u706d\u3002\u8001\u65e7\u5ead\u9662\u7684\u955c\u5b50\u91cc\u6709\u4e1c\u897f\u6b63\u5728\u722c\u51fa\u6765\u3002" }
    },
    {
      speaker: { en: "JOHN CONSTANTINE", zh: "\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01" },
      text: { en: "Stay by the cab, Chas. I will sweep the courtyard with my lighter, dive the Water Basin if I have to, and send it straight back down.", zh: "\u5b88\u5728\u51fa\u79df\u8f66\u65c1\uff0c\u67e5\u65af\u3002\u6211\u53bb\u5ead\u9662\u7528\u6253\u706b\u673a\u626b\u4e00\u904d\uff0c\u5fc5\u8981\u65f6\u5c31\u6f5c\u5165\u6c34\u76c6\u4e0b\u5730\u72f1\uff0c\u628a\u5b83\u76f4\u63a5\u9001\u56de\u6df1\u6e0a\u3002" }
    }
  ],
  apartment_arrived: [
    {
      speaker: { en: "JOHN CONSTANTINE", zh: "\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01" },
      text: { en: "Cold air, cracked glass, and a black cat staring at a basin of rainwater. Press F to pulse Truesight and uncover the two spectral anomalies.", zh: "\u523a\u9aa8\u5bd2\u6c14\u3001\u88c2\u5f00\u7684\u955c\u9762\uff0c\u8fd8\u6709\u4e00\u53ea\u76ef\u7740\u96e8\u6c34\u76c6\u7684\u9ed1\u732b\u3002\u6309 F \u952e\u89e6\u53d1\u9ec4\u91d1\u6253\u706b\u673a\u7075\u89c6\uff0c\u63ed\u9732\u4e24\u5904\u7075\u754c\u5f02\u5e38\u3002" }
    }
  ],
  anomalies_cleared: [
    {
      speaker: { en: "JOHN CONSTANTINE", zh: "\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01" },
      text: { en: "A Possessor Shade is tethered from the other side. Step up to the Apartment Water Basin and press E to cross into Hell and sever its two crimson chains.", zh: "\u4e00\u53ea\u9644\u8eab\u6076\u9b54\u88ab\u5bf9\u5cb8\u7684\u9501\u94fe\u951a\u5b9a\u5728\u4eba\u95f4\u3002\u8d70\u5230\u9ed1\u732b\u65c1\u7684\u516c\u5bd3\u6c34\u76c6\uff0c\u6309 E \u952e\u6f5c\u5165\u70c8\u706b\u5730\u72f1\uff0c\u65a9\u65ad\u5b83\u7684\u4e24\u6839\u7329\u7ea2\u9501\u94fe\u3002" }
    }
  ],
  first_hell_dive: [
    {
      speaker: { en: "JOHN CONSTANTINE", zh: "\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01" },
      text: { en: "Welcome to Los Angeles on the flip side. Watch your Soul Anchor timer, shatter the two crimson chains, and pop any Hell Beacon if you need more time.", zh: "\u6b22\u8fce\u6765\u5230\u6d1b\u6749\u77f6\u7684\u53e6\u4e00\u9762\u3002\u76ef\u7d27\u7075\u9b42\u951a\u5b9a\u5012\u8ba1\u65f6\uff0c\u51fb\u788e\u4e24\u6839\u7329\u7ea2\u9501\u94fe\uff1b\u65f6\u95f4\u4e0d\u591f\u5c31\u6253\u788e\u91d1\u8272\u5730\u72f1\u4fe1\u6807\u7eed\u65f6\u3002" }
    }
  ],
  chains_severed: [
    {
      speaker: { en: "JOHN CONSTANTINE", zh: "\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01" },
      text: { en: "Both chains snapped! Return to the Water Basin and press E to surface in Rainy LA, then banish the Possessor Shade into the courtyard mirror.", zh: "\u4e24\u6839\u9501\u94fe\u90fd\u65ad\u4e86\uff01\u5feb\u56de\u5230\u6c34\u76c6\u6309 E \u952e\u6d6e\u56de\u96e8\u591c\u6d1b\u6749\u77f6\uff0c\u628a\u5931\u53bb\u5e87\u62a4\u7684\u9644\u8eab\u6076\u9b54\u5f7b\u5e95\u9a71\u9010\u8fdb\u5ead\u9662\u955c\u9762\u3002" }
    }
  ],
  act1_victory: [
    {
      speaker: { en: "DETECTIVE ANGELA DODSON", zh: "\u5b89\u5409\u62c9\u00b7\u9053\u68ee\u8b66\u63a2" },
      text: { en: "Hold it! Did you just trap whatever that was inside a mirror? My twin sister Isabel died on a hospital roof last night, and nobody believes it wasn't an accident.", zh: "\u7ad9\u4f4f\uff01\u4f60\u521a\u624d\u628a\u90a3\u4e2a\u602a\u7269\u5c01\u5370\u8fdb\u955c\u5b50\u91cc\u4e86\uff1f\u6211\u7684\u53cc\u80de\u80ce\u59b9\u59b9\u4f0a\u838e\u8d1d\u5c14\u6628\u665a\u4ece\u533b\u9662\u5929\u53f0\u5760\u843d\uff0c\u53ef\u6ca1\u4eba\u76f8\u4fe1\u90a3\u4e0d\u662f\u610f\u5916\u3002" }
    },
    {
      speaker: { en: "JOHN CONSTANTINE", zh: "\u7ea6\u7ff0\u00b7\u5eb7\u65af\u5766\u4e01" },
      text: { en: "Then your sister saw what lives behind the veil, Detective. Take a breath -- I just unlocked Beeman's Holy Shotgun. Come back to the alley when you are ready to dig deeper.", zh: "\u90a3\u8bf4\u660e\u4f60\u59b9\u59b9\u770b\u89c1\u4e86\u5e37\u5e55\u80cc\u540e\u7684\u4e1c\u897f\uff0c\u8b66\u63a2\u3002\u6df1\u547c\u5438\u2014\u2014\u6211\u521a\u62ff\u5230\u6bd4\u66fc\u7684\u5723\u5341\u5b57\u9730\u5f39\u67aa\uff0c\u51c6\u5907\u597d\u6df1\u6316\u771f\u76f8\u5c31\u56de\u5c0f\u5df7\u627e\u6211\u3002" }
    }
  ],
  chas_chat: [
    {
      speaker: { en: "CHAS KRAMER", zh: "\u67e5\u65af\u00b7\u514b\u83b1\u9ed8" },
      text: { en: "Beeman left his occult workbench open under the yellow neon sign. Spend your Exorcism Essence there anytime to strengthen your relics or Soul Anchor.", zh: "\u6bd4\u66fc\u5728\u9ec4\u8272\u9713\u8679\u62db\u724c\u4e0b\u7559\u4e86\u4ed6\u7684\u795e\u79d8\u5b66\u79d8\u85cf\u53f0\u3002\u968f\u65f6\u53ef\u4ee5\u7528\u9a71\u9b54\u7075\u7cb9\u5f3a\u5316\u4f60\u7684\u5723\u7269\u706b\u529b\u6216\u5730\u72f1\u951a\u5b9a\u65f6\u95f4\u3002" }
    }
  ],
  angela_chat: [
    {
      speaker: { en: "DETECTIVE ANGELA DODSON", zh: "\u5b89\u5409\u62c9\u00b7\u9053\u68ee\u8b66\u63a2" },
      text: { en: "Isabel's case points toward Papa Midnite's club east of here. Test out that Holy Shotgun on the alley wards or upgrade at Beeman's bench before Act 2.", zh: "\u4f0a\u838e\u8d1d\u5c14\u7684\u7ebf\u7d22\u6307\u5411\u4e1c\u8fb9\u7684\u5348\u591c\u8001\u7239\u4ff1\u4e50\u90e8\u3002\u8fdb\u5165\u7b2c\u4e8c\u5e55\u524d\uff0c\u4f60\u53ef\u4ee5\u5148\u7528\u5723\u5341\u5b57\u9730\u5f39\u67aa\u8bd5\u8bd5\u5c0f\u5df7\u6697\u5f71\u9776\uff0c\u6216\u5728\u6bd4\u66fc\u79d8\u85cf\u53f0\u5f3a\u5316\u88c5\u5907\u3002" }
    }
  ]
};

export function getAct1Dialogue(id: string, lang: LanguageMode): DialogueLine[] {
  const list = ACT1_DIALOGUES_I18N[id] || [];
  return list.map((item) => ({
    speaker: item.speaker[lang],
    text: item.text[lang]
  }));
}
