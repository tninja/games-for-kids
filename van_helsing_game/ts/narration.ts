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
    title: { en: "Act I: Curse of the Valerious", zh: "\u7b2c\u4e00\u5e55\uff1a\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u7684\u8bc5\u5492" },
    lines: [
      { en: "Far to the east, beneath perpetual storm clouds, lies Transylvania -- a land where peasants bar their shutters before dusk.", zh: "\u9065\u8fdc\u7684\u4e1c\u65b9\u7fa4\u5c71\u7ec8\u5e74\u88ab\u96f7\u4e91\u7b3c\u7f69\uff0c\u90a3\u5c31\u662f\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u2014\u2014\u65e5\u843d\u4e4b\u524d\u5bb6\u5bb6\u7d27\u95ed\u95e8\u7a97\u7684\u8bc5\u5492\u4e4b\u5730\u3002" },
      { en: "For four hundred years, the noble Valerious bloodline has been denied the gates of Heaven until Count Dracula is destroyed forever.", zh: "\u6574\u6574\u56db\u767e\u5e74\u6765\uff0c\u9ad8\u8d35\u7684\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u7075\u9b42\u88ab\u62d2\u4e8e\u5929\u5802\u95e8\u5916\uff0c\u9664\u975e\u6709\u4eba\u5f7b\u5e95\u6d88\u706d\u5fb7\u53e4\u62c9\u4f2f\u7235\u3002" },
      { en: "As Van Helsing and Carl enter the moonlit village square, all three of Dracula's winged Vampire Brides -- Marishka, Aleera, and Verona -- descend from the storm clouds!", zh: "\u5f53\u8303\u6d77\u8f9b\u4e0e\u5361\u5c14\u8e0f\u5165\u6708\u8272\u4e0b\u7684\u6751\u5e84\u5e7f\u573a\uff0c\u5fb7\u53e4\u62c9\u7684\u4e09\u4f4d\u53cc\u7ffc\u5438\u8840\u9b3c\u65b0\u5a18\u2014\u2014\u739b\u4e3d\u4ec0\u5361\u3001\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u2014\u2014\u540c\u65f6\u4ece\u96f7\u4e91\u4e2d\u5c16\u5578\u4fef\u51b2\u800c\u4e0b\uff01" }
    ]
  },
  nar_act2_windmill: {
    id: "nar_act2_windmill",
    stamp: { en: "CARPATHIAN HIGHLANDS - FRANKENSTEIN WINDMILL", zh: "\u5580\u5c14\u5df4\u9621\u9ad8\u5730 \u00b7 \u5f17\u5170\u80af\u65af\u5766\u98ce\u8f66\u5b9e\u9a8c\u5ba4" },
    title: { en: "Act II: The Werewolf and the Living Miracle", zh: "\u7b2c\u4e8c\u5e55\uff1a\u72fc\u4eba\u7ef4\u5c14\u574e\u4e0e\u96f7\u7535\u5947\u8ff9" },
    lines: [
      { en: "Beyond the village ridge stands Dr. Frankenstein's storm-scarred windmill -- where lightning once breathed life into stitched flesh.", zh: "\u5728\u6751\u5e84\u5c71\u810a\u4e4b\u5916\uff0c\u77d7\u7acb\u7740\u5f17\u5170\u80af\u65af\u5766\u535a\u58eb\u9971\u7ecf\u96f7\u51fb\u7684\u98ce\u8f66\u9ad8\u5854\u2014\u2014\u6614\u65e5\u95ea\u7535\u66fe\u5728\u6b64\u8d4b\u4e88\u9020\u7269\u751f\u547d\u3002" },
      { en: "Count Dracula seeks that living vessel to awaken his lifeless brood. Already his Dwergi tinkers and Anna's cursed brother Velkan prowl the courtyard.", zh: "\u5fb7\u53e4\u62c9\u4f2f\u7235\u4f01\u56fe\u593a\u53d6\u8fd9\u5177\u751f\u547d\u5bb9\u5668\u4ee5\u5524\u9192\u6b7b\u5a74\u519b\u56e2\u3002\u4ed6\u7684\u77ee\u4eba\u6280\u5de5\u4e0e\u88ab\u72fc\u4eba\u8bc5\u5492\u7684\u5b89\u5a1c\u5144\u957f\u7ef4\u5c14\u574e\u5df2\u6f5c\u4f0f\u5728\u5ead\u9662\u4e4b\u4e2d\u3002" },
      { en: "Fight through the windmill storm, throw both dynamo switches to wake Frankenstein's Monster, and claim Carl's Sunlight Flash Bomb.", zh: "\u6740\u51fa\u98ce\u8f66\u98ce\u66b4\uff0c\u6273\u52a8\u4e24\u5904\u96f7\u7535\u53d1\u7535\u673a\u5f00\u5173\u5524\u9192\u5f17\u5170\u80af\u65af\u5766\u7684\u602a\u7269\uff0c\u5e76\u89e3\u9501\u5361\u5c14\u7684\u65e5\u708e\u95ea\u5149\u5723\u6c34\u5f39\u3002" }
    ]
  },
  nar_act3_carriage: {
    id: "nar_act3_carriage",
    stamp: { en: "MIDNIGHT GORGE - THE ROAD TO BUDAPEST", zh: "\u5348\u591c\u5ce1\u8c37 \u00b7 \u901a\u5f80\u5e03\u8fbe\u4f69\u65af\u7684\u9669\u9053" },
    title: { en: "Act III: The Midnight Carriage & Blood Curse", zh: "\u7b2c\u4e09\u5e55\uff1a\u5348\u591c\u9a6c\u8f66\u7a81\u56f4\u4e0e\u8840\u6708\u4e4b\u54ac" },
    lines: [
      { en: "Under cover of midnight fog, Van Helsing, Anna, and Carl race down the Carpathian gorge to spirit Frankenstein's Monster beyond Dracula's reach.", zh: "\u501f\u7740\u5348\u591c\u6d53\u96fe\u63a9\u62a4\uff0c\u8303\u6d77\u8f9b\u3001\u5b89\u5a1c\u4e0e\u5361\u5c14\u9a7e\u9a6d\u88c5\u7532\u9a6c\u8f66\u75be\u9a70\u8fc7\u5580\u5c14\u5df4\u9621\u5ce1\u8c37\uff0c\u62a4\u9001\u602a\u7269\u9003\u79bb\u5fb7\u53e4\u62c9\u9b54\u722a\u3002" },
      { en: "Shrieking Vampire Brood swarms erupt across the stone bridge -- and through the mist bounds Velkan, driven mad by the silver moon.", zh: "\u5c16\u5578\u7684\u5438\u8840\u9b3c\u5e7c\u8760\u7fa4\u6251\u5411\u77f3\u6865\u2014\u2014\u66f4\u81f4\u547d\u7684\u662f\uff0c\u88ab\u6ee1\u6708\u9a71\u4f7f\u53d1\u72c2\u7684\u72fc\u4eba\u7ef4\u5c14\u574e\u4ece\u8ff7\u96fe\u4e2d\u98de\u6251\u800c\u6765\u3002" },
      { en: "Hold the coach barricade and shield Anna, even if tonight's clash leaves a curse burning inside Van Helsing's own blood.", zh: "\u5b88\u4f4f\u9a6c\u8f66\u9632\u7ebf\u5e76\u62a4\u4f4f\u5b89\u5a1c\uff0c\u54ea\u6015\u4eca\u591c\u7684\u6fc0\u6218\u4f1a\u5728\u8303\u6d77\u8f9b\u7684\u8840\u8109\u4e2d\u70d9\u4e0b\u72fc\u4eba\u8bc5\u5492\u3002" }
    ]
  },
  nar_act4_portal: {
    id: "nar_act4_portal",
    stamp: { en: "VALERIOUS CASTLE - THE ICE MIRROR PORTAL", zh: "\u74e6\u52d2\u91cc\u4e4c\u65af\u53e4\u5821 \u00b7 \u51b0\u955c\u4f20\u9001\u95e8\u4e0e\u5fb7\u53e4\u62c9\u753b\u5eca" },
    title: { en: "Act IV: Through the Frozen Painting", zh: "\u7b2c\u56db\u5e55\uff1a\u7a7f\u8d8a\u51b0\u5c01\u53e4\u753b\u6f5c\u5165\u5fb7\u53e4\u62c9\u57ce\u5821" },
    lines: [
      { en: "Hidden inside a wall-sized oil painting of Castle Dracula lies an enchanted Ice Mirror -- a frozen shortcut straight into the Count's citadel.", zh: "\u85cf\u5728\u74e6\u52d2\u91cc\u4e4c\u65af\u53e4\u5821\u5de8\u5e45\u58c1\u753b\u4e2d\u7684\u51b0\u955c\u4e4b\u95e8\uff0c\u662f\u76f4\u901a\u5fb7\u53e4\u62c9\u9669\u5cfb\u57ce\u5821\u5185\u90e8\u7684\u9690\u79d8\u901a\u9053\u3002" },
      { en: "Inside the frost-rimed gallery, three crackling Lightning Hatchery Coils channel storm energy to sustain Dracula's twin Brides, Aleera and Verona.", zh: "\u5728\u5bd2\u971c\u8986\u76d6\u7684\u57ce\u5821\u957f\u5eca\u4e2d\uff0c\u4e09\u5ea7\u567c\u556a\u4f5c\u54cd\u7684\u96f7\u7535\u5b75\u5316\u7ebf\u5708\u6b63\u6e90\u6e90\u4e0d\u65ad\u4e3a\u53cc\u751f\u5438\u8840\u9b3c\u65b0\u5a18\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u63d0\u4f9b\u518d\u751f\u80fd\u91cf\u3002" },
      { en: "Shatter all three coils, bring down the Twin Brides, and claim the Silver Stake Heavy Launcher for the final ascent.", zh: "\u51fb\u788e\u5168\u90e8\u4e09\u5ea7\u96f7\u7535\u7ebf\u5708\u3001\u51fb\u6e83\u53cc\u751f\u5438\u8840\u9b3c\u65b0\u5a18\uff0c\u593a\u53d6\u94f6\u8d28\u5723\u6869\u91cd\u67aa\u8e0f\u4e0a\u6700\u7ec8\u51b3\u6218\u4e4b\u8def\u3002" }
    ]
  },
  nar_act5_spire: {
    id: "nar_act5_spire",
    stamp: { en: "CASTLE DRACULA - MOONLIT CLOCKTOWER SPIRE", zh: "\u5fb7\u53e4\u62c9\u57ce\u5821 \u00b7 \u8840\u6708\u949f\u697c\u5854\u5c16" },
    title: { en: "Act V: Silver Moon Werewolf vs. Count Dracula", zh: "\u7ec8\u5e55\uff1a\u94f6\u6708\u72fc\u4eba\u5927\u6218\u5730\u72f1\u9b54\u517d\u5fb7\u53e4\u62c9" },
    lines: [
      { en: "A crimson Blood Moon climbs above Castle Dracula's spire. Ancient lore speaks one truth: no mortal blade can end the Count -- only a werewolf can kill Dracula.", zh: "\u4e00\u8f6e\u7329\u7ea2\u8840\u6708\u5347\u4e0a\u5fb7\u53e4\u62c9\u57ce\u5821\u5854\u5c16\u3002\u53e4\u8001\u9884\u8a00\u63ed\u793a\u552f\u4e00\u771f\u76f8\uff1a\u51e1\u95f4\u5175\u5203\u65e0\u6cd5\u7ec8\u7ed3\u4f2f\u7235\u2014\u2014\u552f\u6709\u72fc\u4eba\u624d\u80fd\u5f7b\u5e95\u6740\u6b7b\u5fb7\u53e4\u62c9\u3002" },
      { en: "When Dracula unleashes his winged Hellbeast form and Immortal Shadow Aegis, press R to transform into the Silver Moon Werewolf and F to shatter his shield with the Blood Moon Howl!", zh: "\u5f53\u5fb7\u53e4\u62c9\u5316\u4f5c\u53cc\u7ffc\u5730\u72f1\u9b54\u517d\u5e76\u5c55\u5f00\u4e0d\u673d\u6697\u5f71\u62a4\u76fe\u65f6\uff0c\u6309 R \u952e\u53d8\u8eab\u94f6\u6708\u72fc\u4eba\uff0c\u6309 F \u952e\u91ca\u653e\u8840\u6708\u6012\u568e\u9707\u788e\u62a4\u76fe\uff0c\u4ee5\u94f6\u722a\u4e0e\u731b\u6251\u6495\u88c2\u5bbf\u654c\uff01" },
      { en: "Once the Count falls, race Anna and Carl to the glowing Cure Serum before the midnight clock strikes its twelfth chime!", zh: "\u51fb\u5012\u4f2f\u7235\u540e\uff0c\u5fc5\u987b\u5728\u5348\u591c\u53e4\u949f\u6572\u54cd\u7b2c\u5341\u4e8c\u58f0\u4e4b\u524d\uff0c\u51b2\u5411\u5b89\u5a1c\u4e0e\u5361\u5c14\u8eab\u65c1\u7684\u53d1\u5149\u89e3\u836f\u53f0\u6ce8\u5c04\u8840\u6e05\uff01" }
    ]
  },
  nar_epilogue: {
    id: "nar_epilogue",
    stamp: { en: "CARPATHIAN DAWN - THE CURSE IS BROKEN", zh: "\u5580\u5c14\u5df4\u9621\u7834\u6653 \u00b7 \u767e\u5e74\u8bc5\u5492\u7ec8\u7ed3" },
    title: { en: "Epilogue: Dawn Over Transylvania", zh: "\u5c3e\u58f0\uff1a\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u7684\u9ece\u660e" },
    lines: [
      { en: "Before the twelfth chime fades, the silver cure cools the beast in Van Helsing's veins as golden sunlight spills over the mountain spires.", zh: "\u5728\u7b2c\u5341\u4e8c\u58f0\u949f\u9e23\u6d88\u6563\u4e4b\u524d\uff0c\u5723\u94f6\u89e3\u836f\u5e73\u606f\u4e86\u8303\u6d77\u8f9b\u8840\u8109\u4e2d\u7684\u517d\u6027\u72c2\u6f6e\uff0c\u91d1\u8272\u7684\u6668\u5149\u503e\u6cfb\u5728\u5580\u5c14\u5df4\u9621\u7fa4\u5cf0\u4e4b\u4e0a\u3002" },
      { en: "Count Dracula turns to silver ash. Above the clearing clouds, the gates of Heaven open at last for nine generations of the Valerious bloodline.", zh: "\u5fb7\u53e4\u62c9\u4f2f\u7235\u5316\u4f5c\u94f6\u8272\u7070\u70ec\u6d88\u6563\u3002\u4e91\u5f00\u96fe\u6563\u4e4b\u9645\uff0c\u5929\u5802\u4e4b\u95e8\u7ec8\u4e8e\u4e3a\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u4e5d\u4ee3\u82f1\u9b42\u655e\u5f00\u3002" },
      { en: "The Lunar Medallion is now yours -- roam Transylvania freely, visit Carl's Secret Armory, or transform at will to replay any boss battle!", zh: "\u94f6\u6708\u5fbd\u7ae0\u73b0\u5df2\u5f52\u4f60\u6240\u6709\u2014\u2014\u53ef\u968f\u65f6\u5728\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u81ea\u7531\u63a2\u7d22\u3001\u8fd4\u56de\u68b5\u8482\u5188\u6b66\u5668\u5e93\uff0c\u6216\u968f\u65f6\u53d8\u8eab\u72fc\u4eba\u91cd\u6e29\u4efb\u610f Boss \u51b3\u6218\uff01" }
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
  ],
  anna_village_intro: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "You must be the hunter from Rome! Look to the sky -- ALL THREE of Dracula's Brides (Marishka, Aleera, and Verona) are attacking the village!", zh: "\u4f60\u5c31\u662f\u7f57\u9a6c\u6d3e\u6765\u7684\u730e\u9b54\u4eba\u5427\uff01\u5feb\u62ac\u5934\u770b\u5929\u7a7a\u2014\u2014\u5fb7\u53e4\u62c9\u7684\u4e09\u4f4d\u5438\u8840\u9b3c\u65b0\u5a18\uff08\u739b\u4e3d\u4ec0\u5361\u3001\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\uff09\u4e00\u8d77\u6740\u8fdb\u6751\u5e84\u4e86\uff01" } },
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "I will cover you with my silver bolts! Pitch up with your Gas Crossbow and shoot her out of her dive!", zh: "\u6211\u7528\u94f6\u5f29\u7bad\u4e3a\u4f60\u63a9\u62a4\uff01\u62ac\u9ad8\u67aa\u53e3\u7528\u6c14\u4f53\u8fde\u53d1\u5f29\u8fce\u51fb\u5979\u7684\u7a7a\u4e2d\u4fef\u51b2\uff01" } }
  ],
  marishka_defeated: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Marishka is ash, and Aleera and Verona fled back to Castle Dracula! My brother Velkan was tracked toward Dr. Frankenstein's old windmill beyond the north gate.", zh: "\u739b\u4e3d\u4ec0\u5361\u5316\u4f5c\u7070\u70ec\uff0c\u963f\u8389\u62c9\u548c\u7ef4\u7f57\u5a1c\u60ca\u6050\u9003\u56de\u5fb7\u53e4\u62c9\u53e4\u5821\u4e86\uff01\u6211\u54e5\u54e5\u7ef4\u5c14\u574e\u7684\u884c\u8e2a\u6307\u5411\u5317\u95e8\u5916\u7684\u5f17\u5170\u80af\u65af\u5766\u65e7\u98ce\u8f66\u9ad8\u5854\u3002" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "I set up a field workshop right here in the square, Van Helsing. Upgrade your gear anytime, or head through the North Gate to the Windmill!", zh: "\u8303\u6d77\u8f9b\uff0c\u6211\u5df2\u5728\u5e7f\u573a\u642d\u597d\u91ce\u5916\u519b\u68b0\u53f0\u3002\u968f\u65f6\u53ef\u4ee5\u627e\u6211\u5f3a\u5316\u6b66\u5668\uff0c\u6216\u8005\u76f4\u63a5\u7a7f\u8fc7\u5317\u95e8\u524d\u5f80\u98ce\u8f66\u5b9e\u9a8c\u5ba4\uff01" } }
  ],
  windmill_intro: [
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Dr. Frankenstein's dynamo hall! Dwergi tinkers and Velkan the werewolf are guarding the yard -- clear them out so we can wake the Monster!", zh: "\u8fd9\u5c31\u662f\u5f17\u5170\u80af\u65af\u5766\u7684\u96f7\u7535\u5927\u5385\uff01\u77ee\u4eba\u6280\u5de5\u4e0e\u72fc\u4eba\u7ef4\u5c14\u574e\u6b63\u5b88\u5728\u5ead\u9662\u91cc\u2014\u2014\u5148\u51fb\u8d25\u4ed6\u4eec\uff0c\u6211\u4eec\u518d\u53bb\u5524\u9192\u9020\u7269\u5de8\u4eba\uff01" } }
  ],
  monster_awakened: [
    { speaker: { en: "FRANKENSTEIN'S MONSTER", zh: "\u5f17\u5170\u80af\u65af\u5766\u7684\u602a\u7269" }, text: { en: "Why did you wake me? Dracula wants my heart to give life to his dead children... take me away before he finds me!", zh: "\u4f60\u4eec\u4e3a\u4f55\u5524\u9192\u6211\uff1f\u5fb7\u53e4\u62c9\u60f3\u7528\u6211\u7684\u751f\u547d\u4e4b\u6e90\u590d\u6d3b\u4ed6\u7684\u6b7b\u5a74\u2026\u2026\u5feb\u5e26\u6211\u79bb\u5f00\u8fd9\u91cc\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "I finished tuning the Sunlight Flash Bomb! Equip it on key [4] or toss it anytime with [F] to blast flying vampires straight to the ground!", zh: "\u6211\u521a\u8c03\u6821\u597d\u65e5\u708e\u95ea\u5149\u5723\u6c34\u5f39\uff01\u6309 [4] \u88c5\u5907\u6216\u968f\u65f6\u6309 [F] \u6295\u63b7\uff0c\u5f3a\u5149\u53ef\u77ac\u95f4\u51fb\u843d\u7a7a\u4e2d\u5438\u8840\u9b3c\u5e76\u707c\u70e7\u8760\u7fa4\uff01" } }
  ],
  carriage_intro: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Hold the armored coach! Vampire Brood swarms are diving through the gorge mist -- use Sunlight Flash [F] or Gas Crossbow to clear the skies!", zh: "\u5b88\u4f4f\u88c5\u7532\u9a6c\u8f66\uff01\u5438\u8840\u9b3c\u5e7c\u8760\u7fa4\u6b63\u7a7f\u8fc7\u5ce1\u8c37\u8ff7\u96fe\u6251\u6765\u2014\u2014\u5feb\u7528\u65e5\u708e\u95ea\u5149\u5f39 [F] \u6216\u6c14\u4f53\u8fde\u53d1\u5f29\u6e05\u626b\u5929\u7a7a\uff01" } }
  ],
  werewolf_bite_twist: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Velkan... forgive me... Van Helsing, your arm! He bit you before he fell!", zh: "\u7ef4\u5c14\u574e\u2026\u2026\u5b89\u606f\u5427\u2026\u2026\u8303\u6d77\u8f9b\uff0c\u4f60\u7684\u624b\u81c2\uff01\u4ed6\u5728\u5012\u4e0b\u524d\u54ac\u4f24\u4e86\u4f60\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "By the saints -- the werewolf curse is in your blood! Yet the scrolls say only a werewolf can kill Dracula... and Dracula keeps a cure inside his castle! Let us find the Ice Mirror Portal!", zh: "\u5929\u5450\u2014\u2014\u72fc\u4eba\u8bc5\u5492\u5df2\u4fb5\u5165\u4f60\u7684\u8840\u8109\uff01\u4f46\u53e4\u5377\u8bb0\u8f7d\u552f\u6709\u72fc\u4eba\u624d\u80fd\u6740\u6b7b\u5fb7\u53e4\u62c9\u2026\u2026\u800c\u4e14\u5fb7\u53e4\u62c9\u57ce\u5821\u91cc\u85cf\u7740\u89e3\u836f\uff01\u5feb\u7a7f\u8fc7\u5ce1\u8c37\u524d\u5f80\u51b0\u955c\u4f20\u9001\u95e8\uff01" } }
  ],
  castle_portal_intro: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "We made it through the frozen painting into Castle Dracula! Look -- those three glowing Lightning Coils are shielding and healing Aleera and Verona!", zh: "\u6211\u4eec\u7a7f\u8fc7\u51b0\u5c01\u6cb9\u753b\u95ef\u8fdb\u5fb7\u53e4\u62c9\u57ce\u5821\u4e86\uff01\u5feb\u770b\u2014\u2014\u90a3\u4e09\u5ea7\u53d1\u5149\u7684\u96f7\u7535\u7ebf\u5708\u6b63\u5728\u4e0d\u65ad\u4e3a\u53cc\u751f\u65b0\u5a18\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u56de\u590d\u751f\u547d\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Smash all three Lightning Hatchery Coils first, then use Sunlight Flash Bombs [4/F] to knock the Twin Brides out of the air!", zh: "\u5148\u51fb\u788e\u5168\u90e8\u4e09\u5ea7\u96f7\u7535\u5b75\u5316\u7ebf\u5708\uff0c\u518d\u7528\u65e5\u708e\u95ea\u5149\u5f39 [4/F] \u628a\u53cc\u751f\u65b0\u5a18\u8f70\u843d\u5730\u9762\uff01" } }
  ],
  brides_defeated: [
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Both Brides vanquished! Look by the vault -- I recovered the Silver Stake Heavy Launcher [5]! Load it up and climb to Dracula's Spire!", zh: "\u53cc\u751f\u65b0\u5a18\u5df2\u88ab\u5f7b\u5e95\u6d88\u706d\uff01\u5feb\u770b\u5bc6\u5ba4\u6b66\u5668\u67b6\u2014\u2014\u6211\u53d6\u51fa\u4e86\u94f6\u8d28\u5723\u6869\u91cd\u67aa [5]\uff01\u88c5\u5f39\u5b8c\u6bd5\uff0c\u76f4\u5954\u5fb7\u53e4\u62c9\u5854\u5c16\u51b3\u4e00\u6b7b\u6218\uff01" } }
  ],
  dracula_intro: [
    { speaker: { en: "COUNT DRACULA", zh: "\u5fb7\u53e4\u62c9\u4f2f\u7235" }, text: { en: "Gabriel... after four centuries you finally climb to my spire. Strike with your silver toys if you dare -- you cannot kill what is already immortal!", zh: "\u52a0\u767e\u5217\u2026\u2026\u56db\u767e\u5e74\u540e\u4f60\u7ec8\u4e8e\u767b\u4e0a\u4e86\u6211\u7684\u5854\u5c16\u3002\u5c3d\u7ba1\u52a8\u7528\u4f60\u7684\u5723\u94f6\u73a9\u5177\u5427\u2014\u2014\u51e1\u4eba\u7edd\u4e0d\u53ef\u80fd\u6740\u6b7b\u4e0d\u673d\u4e4b\u738b\uff01" } }
  ],
  dracula_hellbeast_shift: [
    { speaker: { en: "COUNT DRACULA (HELLBEAST)", zh: "\u5730\u72f1\u9b54\u517d\u5fb7\u53e4\u62c9" }, text: { en: "ENOUGH! Witness my true form and my Immortal Shadow Aegis -- no human weapon can pierce me now!", zh: "\u591f\u4e86\uff01\u89c1\u8bc6\u6211\u7684\u771f\u8eab\u4e0e\u4e0d\u673d\u6697\u5f71\u62a4\u76fe\u5427\u2014\u2014\u51e1\u4eba\u7684\u67aa\u70ae\u5982\u4eca\u4f11\u60f3\u4f24\u6211\u5206\u6beb\uff01" } },
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "The Crimson Blood Moon is surging! Press [R] NOW to awaken your Silver Moon Werewolf form, then press [F] for Blood Moon Howl to shatter his Aegis!", zh: "\u7329\u7ea2\u8840\u6708\u6b63\u5728\u6cb8\u817e\uff01\u7acb\u523b\u6309 [R] \u952e\u89c9\u9192\u94f6\u6708\u72fc\u4eba\u5f62\u6001\uff0c\u518d\u6309 [F] \u91ca\u653e\u8840\u6708\u6012\u568e\u9707\u788e\u4ed6\u7684\u4e0d\u673d\u62a4\u76fe\uff01" } }
  ],
  dracula_cure_race: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Dracula is down! The midnight bell has started tolling -- sprint to the glowing Cure Serum pedestal [E] before the 12th chime or the curse becomes permanent!", zh: "\u5fb7\u53e4\u62c9\u5012\u4e0b\u4e86\uff01\u5348\u591c\u53e4\u949f\u5df2\u7ecf\u6572\u54cd\u2014\u2014\u5fc5\u987b\u5728\u7b2c\u5341\u4e8c\u58f0\u949f\u9e23\u524d\u51b2\u5411\u53d1\u5149\u7684\u89e3\u836f\u53f0\u6309 [E] \u6ce8\u5c04\u8840\u6e05\uff0c\u5426\u5219\u8bc5\u5492\u5c06\u6c38\u4e16\u65e0\u6cd5\u9006\u8f6c\uff01" } }
  ]
} as const;

export type DialogueScriptId = keyof typeof DIALOGUE_SCRIPTS;
