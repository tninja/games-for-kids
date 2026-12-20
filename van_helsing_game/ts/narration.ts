import type { DialogueLine, NarrationBeat, NarrationId } from "./types";

// All Chinese text is encoded as ASCII-safe \uXXXX escapes to preserve strict ASCII source & bundle compliance.

export const NARRATION_BEATS: Record<NarrationId, NarrationBeat> = {
  nar_act0_paris: {
    id: "nar_act0_paris",
    stamp: { en: "PARIS, 1888 - NOTRE-DAME CATHEDRAL", zh: "1888 \u5e74 \u00b7 \u5df4\u9ece\u5723\u6bcd\u9662" },
    title: { en: "Prologue: The Shadow on the Belfry", zh: "\u5e8f\u5e55\uff1a\u949f\u697c\u4e0a\u7684\u6697\u5f71" },
    lines: [
      { en: "To the fearful crowds below, Gabriel Van Helsing is branded a fugitive -- yet he alone hunts the nightmares mankind refuses to name.", zh: "\u5728\u60ca\u6050\u7684\u4e16\u4eba\u773c\u4e2d\uff0c\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b\u662f\u88ab\u901a\u7f09\u7684\u5f02\u7aef\u6740\u624b\u2014\u2014\u552f\u6709\u4ed6\u5b64\u8eab\u730e\u6740\u4eba\u7c7b\u4e0d\u6562\u76f4\u89c6\u7684\u9ed1\u591c\u9b54\u7269\u3002" },
      { en: "Tonight, thunder cracks over Paris. High among the rain-slicked gargoyles of Notre-Dame, the monstrous Mr. Hyde waits in the belfry.", zh: "\u4eca\u591c\u96f7\u96e8\u503e\u76c6\u7b3c\u7f69\u5df4\u9ece\u3002\u5728\u96e8\u6c34\u51b2\u5237\u7684\u5723\u6bcd\u9662\u77f3\u50cf\u9b3c\u9ad8\u53f0\u4e4b\u4e0a\uff0c\u72c2\u66b4\u7684\u602a\u7269\u6d77\u5fb7\u5148\u751f\u6b63\u76d8\u8e1e\u949f\u697c\u3002" },
      { en: "Draw your twin silver revolvers, test both First-Person and Over-the-Shoulder views (V), and bring the storm to an end.", zh: "\u62d4\u51fa\u53cc\u94f6\u5de6\u8f6e\u624b\u67aa\uff0c\u968f\u65f6\u6309 V \u4f53\u9a8c\u7b2c\u4e00\u4eba\u79f0\u4e0e\u7b2c\u4e09\u4eba\u79f0\u53cc\u89c6\u89d2\u5207\u6362\uff0c\u7ec8\u7ed3\u8fd9\u573a\u5df4\u9ece\u98ce\u66b4\u3002" }
    ]
  },
  nar_vatican: {
    id: "nar_vatican",
    stamp: { en: "ROME, VATICAN CITY - THE SECRET ORDER", zh: "\u7f57\u9a6c \u00b7 \u68b5\u8482\u5188\u57ce \u00b7 \u79d8\u5bc6\u6559\u5ef7\u5723\u6bbf" },
    title: { en: "Interlude: Confession & The Secret Armory", zh: "\u5723\u6bbf\u95f4\u7ae0\uff1a\u5fcf\u6094\u5ba4\u4e0e\u5730\u4e0b\u79d8\u5bc6\u6b66\u5668\u5e93" },
    lines: [
      { en: "Beneath the marble floor of St. Peter's Basilica lies an ancient brotherhood -- knights of every creed forged to hold back the darkness.", zh: "\u5728\u5723\u5f7c\u5f97\u5927\u6559\u5802\u7684\u5b8f\u4f1f\u7a79\u9876\u4e4b\u4e0b\uff0c\u9690\u85cf\u7740\u4e00\u4e2a\u53e4\u8001\u7684\u79d8\u5bc6\u6559\u56e2\u2014\u2014\u5386\u4ee3\u730e\u9b54\u4eba\u5728\u6b64\u5ba3\u8a93\u62b5\u5fa1\u9ed1\u6697\u3002" },
      { en: "Haunted by fragments of a forgotten past, Van Helsing kneels in the confessional booth before Cardinal Jinette to seek absolution and a new calling.", zh: "\u88ab\u5931\u5fc6\u8fc7\u5f80\u56f0\u6270\u7684\u8303\u6d77\u8f9b\u6b65\u5165\u70db\u5f71\u6447\u66f3\u7684\u5fcf\u6094\u5ba4\uff0c\u51c6\u5907\u5411\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\u544a\u89e3\uff0c\u5e76\u9886\u53d7\u524d\u5f80\u672a\u77e5\u4e4b\u5883\u7684\u5bc6\u4ee4\u3002" },
      { en: "Beyond the nave's iron archway, Friar Carl's subterranean armory glows with silver, steam, and newly forged inventions.", zh: "\u800c\u5728\u5927\u6bbf\u94c1\u827a\u62f1\u95e8\u4e4b\u540e\uff0c\u4fee\u9053\u58eb\u5361\u5c14\u7684\u5730\u4e0b\u79d8\u5bc6\u6b66\u5668\u5e93\u6b63\u95ea\u70c1\u7740\u5723\u94f6\u3001\u84b8\u6c7d\u4e0e\u5d2d\u65b0\u53d1\u660e\u7684\u5149\u8292\u3002" }
    ]
  },
  nar_act1_transylvania: {
    id: "nar_act1_transylvania",
    stamp: { en: "TRANSYLVANIA - THE CARPATHIAN MOUNTAINS", zh: "\u7279\u5170\u897f\u74e6\u5c3c\u4e9a \u00b7 \u5580\u5c14\u5df4\u9621\u5c71\u8109" },
    title: { en: "Chapter I Preview: Curse of the Valerious", zh: "\u7b2c\u4e00\u7ae0\u9884\u544a\uff1a\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u7684\u8bc5\u5492" },
    lines: [
      { en: "Far to the east, beneath perpetual storm clouds, lies Transylvania -- a land where peasants bar their shutters before dusk.", zh: "\u9065\u8fdc\u7684\u4e1c\u65b9\u7fa4\u5c71\u7ec8\u5e74\u88ab\u96f7\u4e91\u7b3c\u7f69\uff0c\u90a3\u5c31\u662f\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u2014\u2014\u65e5\u843d\u4e4b\u524d\u5bb6\u5bb6\u7d27\u95ed\u95e8\u7a97\u7684\u8bc5\u5492\u4e4b\u5730\u3002" },
      { en: "For four hundred years, the noble Valerious bloodline has been denied the gates of Heaven until Count Dracula is destroyed forever.", zh: "\u6574\u6574\u56db\u767e\u5e74\u6765\uff0c\u9ad8\u8d35\u7684\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u7075\u9b42\u88ab\u62d2\u4e8e\u5929\u5802\u95e8\u5916\uff0c\u9664\u975e\u6709\u4eba\u5f7b\u5e95\u6d88\u706d\u5fb7\u53e4\u62c9\u4f2f\u7235\u3002" },
      { en: "With Carl's Automatic Gas Crossbow locked and loaded, Van Helsing rides into the mist where Vampire Brides and the Blood Moon await.", zh: "\u968f\u7740\u5361\u5c14\u7684\u5168\u81ea\u52a8\u6c14\u4f53\u8fde\u53d1\u5f29\u4e0a\u819b\u5c31\u7eea\uff0c\u8303\u6d77\u8f9b\u7b56\u9a6c\u9a76\u5165\u6d53\u96fe\u2014\u2014\u5438\u8840\u9b3c\u65b0\u5a18\u4e0e\u8840\u6708\u7ec8\u6218\u6b63\u5728\u524d\u65b9\u7b49\u5f85\u3002" }
    ]
  }
};

export const CONFESSION_LINES: readonly DialogueLine[] = [
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Bless me, Father, for I have sinned. Paris calls me a murderer again... Hyde fell from Notre-Dame before I could save the man inside the beast.", zh: "\u795e\u7236\uff0c\u8bf7\u5bbd\u6055\u6211\u7684\u7f6a\u8fc7\u3002\u5df4\u9ece\u7684\u62a5\u7eb8\u518d\u6b21\u79f0\u6211\u4e3a\u51f6\u624b\u2026\u2026\u5728\u5723\u6bcd\u9662\u949f\u697c\u4e0a\uff0c\u6211\u6ca1\u80fd\u6551\u56de\u6d77\u5fb7\u4f53\u5185\u90a3\u4e2a\u65e0\u8f9c\u7684\u4eba\u7c7b\u3002" } },
    { speaker: { en: "CARDINAL JINETTE (CONFESSIONAL)", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\uff08\u5fcf\u6094\u5ba4\u5185\uff09" }, text: { en: "The newspapers do not walk where you walk, Gabriel. You struck down an evil that would have torn Paris apart.", zh: "\u62a5\u793e\u4e0e\u6c11\u4f17\u4ece\u672a\u8e0f\u8db3\u4f60\u6240\u9762\u5bf9\u7684\u6df1\u6e0a\uff0c\u52a0\u767e\u5217\u3002\u4f60\u963b\u6b62\u4e86\u4e00\u573a\u8db3\u4ee5\u6495\u88c2\u6574\u5ea7\u5df4\u9ece\u7684\u707e\u7978\u3002" } },
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Every hunt leaves more shadows and fewer memories. I still do not know who I was before the church steps in Rome.", zh: "\u6bcf\u4e00\u6b21\u730e\u9b54\u90fd\u7559\u4e0b\u66f4\u6df1\u7684\u9634\u5f71\uff0c\u5374\u627e\u4e0d\u56de\u4e00\u70b9\u8bb0\u5fc6\u3002\u6211\u81f3\u4eca\u4ecd\u4e0d\u77e5\u9053\u5728\u5012\u5728\u7f57\u9a6c\u6559\u5802\u53f0\u9636\u524d\uff0c\u6211\u7a76\u7adf\u662f\u8c01\u3002" } },
    { speaker: { en: "CARDINAL JINETTE (CONFESSIONAL)", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\uff08\u5fcf\u6094\u5ba4\u5185\uff09" }, text: { en: "Your penance is service, my son -- and perhaps your answers wait where I must send you next. Meet me at the Sanctuary Altar.", zh: "\u4f60\u7684\u8d4e\u7f6a\u4fbf\u662f\u5b88\u62a4\u82cd\u751f\uff0c\u5b69\u5b50\u2014\u2014\u6216\u8bb8\u4f60\u82e6\u5bfb\u7684\u8eab\u4e16\u7b54\u6848\uff0c\u6b63\u85cf\u5728\u6211\u8981\u6d3e\u4f60\u524d\u5f80\u7684\u56fd\u5ea6\u3002\u6765\u5317\u4fa7\u796d\u575b\u89c1\u6211\u5427\u3002" } }
  ];

export const MISSION_LINES: readonly DialogueLine[] = [
    { speaker: { en: "CARDINAL JINETTE", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279" }, text: { en: "Take this sealed scroll, Van Helsing. The last heirs of the Valerious family -- Velkan and Anna -- face extinction in Transylvania.", zh: "\u63a5\u4e0b\u8fd9\u4efd\u706b\u6f06\u5bc6\u4ee4\u5427\uff0c\u8303\u6d77\u8f9b\u3002\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u6700\u540e\u7684\u8840\u8109\u2014\u2014\u7ef4\u5c14\u574e\u4e0e\u5b89\u5a1c\u2014\u2014\u6b63\u5728\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u9762\u4e34\u706d\u9876\u4e4b\u707e\u3002" } },
    { speaker: { en: "CARDINAL JINETTE", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279" }, text: { en: "If they fall before destroying Count Dracula, nine generations of their line will never enter Heaven. You are their final hope.", zh: "\u82e5\u4ed6\u4eec\u5728\u6d88\u706d\u5fb7\u53e4\u62c9\u4f2f\u7235\u4e4b\u524d\u9668\u843d\uff0c\u5bb6\u65cf\u4e5d\u4ee3\u4eba\u7684\u7075\u9b42\u90fd\u5c06\u6c38\u4e16\u65e0\u7f18\u5929\u5802\u3002\u4f60\u662f\u4ed6\u4eec\u6700\u540e\u7684\u5e0c\u671b\u3002" } },
    { speaker: { en: "CARDINAL JINETTE", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279" }, text: { en: "I have unsealed the iron archway behind you. Go down to Friar Carl's Secret Armory, select your weapons, and take Carl with you to Transylvania.", zh: "\u6211\u5df2\u5f00\u542f\u4f60\u8eab\u540e\u7684\u94c1\u827a\u62f1\u95e8\u3002\u53bb\u5730\u4e0b\u627e\u4fee\u9053\u58eb\u5361\u5c14\uff0c\u5728\u79d8\u5bc6\u6b66\u5668\u5e93\u6311\u9009\u4f60\u7684\u88c5\u5907\uff0c\u5e76\u5e26\u5361\u5c14\u4e00\u540c\u542f\u7a0b\u3002" } }
  ];

export const DIALOGUE_SCRIPTS = {
  paris_intro: [
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "There he is -- Mr. Hyde perched above the belfry! Look up to shoot the bronze bell if you want to stagger him, and press V anytime to switch 1P or 3P view.", zh: "\u627e\u5230\u4ed6\u4e86\u2014\u2014\u6d77\u5fb7\u5148\u751f\u5c31\u5728\u949f\u697c\u4e0a\u65b9\uff01\u62ac\u5934\u5c04\u54cd\u9752\u94dc\u5de8\u949f\u53ef\u4ee5\u5c06\u4ed6\u9707\u6655\uff0c\u968f\u65f6\u6309 V \u952e\u53ef\u5207\u6362\u7b2c\u4e00\u4eba\u79f0\u4e0e\u7b2c\u4e09\u4eba\u79f0\u89c6\u89d2\u3002" } }
  ],
  hyde_defeated: [
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "It is over, Hyde. I will take these Tojo Spinning Blades back to Rome... Cardinal Jinette is waiting in the Vatican Sanctuary.", zh: "\u7ed3\u675f\u4e86\uff0c\u6d77\u5fb7\u3002\u6536\u597d\u8fd9\u526f\u952f\u9f7f\u56de\u65cb\u5203\uff0c\u8be5\u56de\u7f57\u9a6c\u5411\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\u590d\u547d\u5e76\u5fcf\u6094\u4e86\u3002" } }
  ],
  carl_welcome: [
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Welcome back, Van Helsing! Step up to the racks -- I forged a brand-new Automatic Gas-Propelled Crossbow just for Transylvania!", zh: "\u6b22\u8fce\u56de\u6765\uff0c\u8303\u6d77\u8f9b\uff01\u5feb\u5230\u6b66\u5668\u67b6\u524d\u770b\u770b\u2014\u2014\u6211\u521a\u4e3a\u4f60\u6253\u9020\u4e86\u4e00\u628a\u4e13\u4e3a\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u8bbe\u8ba1\u7684\u5168\u81ea\u52a8\u6c14\u4f53\u8fde\u53d1\u5f29\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Choose your Primary and Secondary slots, spend your Hunter Essence on upgrades, and test a few shots on the Stone Gargoyle at the far end of the hall.", zh: "\u4f60\u53ef\u4ee5\u81ea\u7531\u5206\u914d\u4e3b\u526f\u6b66\u5668\u69fd\u3001\u7528\u730e\u9b54\u7cbe\u534e\u5f3a\u5316\u88c5\u5907\uff0c\u518d\u53bb\u5927\u5385\u5357\u7aef\u7684\u77f3\u50cf\u9b3c\u6807\u9776\u8bd5\u5c04\u51e0\u53d1\u627e\u627e\u624b\u611f\uff01" } }
  ]
} as const;

export type DialogueScriptId = keyof typeof DIALOGUE_SCRIPTS;
