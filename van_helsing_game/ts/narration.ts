import type { DialogueLine, NarrationBeat, NarrationId } from "./types";

// All Chinese text uses ASCII-safe \uXXXX escapes to preserve strict ASCII source & bundle compliance.

export const NARRATION_BEATS: Record<NarrationId, NarrationBeat> = {
  nar_prologue_1887: {
    id: "nar_prologue_1887",
    stamp: { en: "TRANSYLVANIA, 1887 - CASTLE FRANKENSTEIN", zh: "1887 \u5e74 \u00b7 \u5f17\u5170\u80af\u65af\u5766\u53e4\u5821" },
    title: { en: "1887 Monochrome Prologue: The Burning Windmill", zh: "1887 \u9ed1\u767d\u5e8f\u7ae0\uff1a\u71c3\u70e7\u7684\u98ce\u8f66" },
    lines: [
      { en: "One year before Paris, storm lightning breathed life into Dr. Victor Frankenstein's stitched creation -- only for Count Dracula to murder the doctor and claim the living vessel for his dead brood.", zh: "\u5df4\u9ece\u4e4b\u591c\u7684\u4e00\u5e74\u524d\uff0c\u5580\u5c14\u5df4\u9621\u7684\u96f7\u7535\u8d4b\u4e88\u4e86\u5f17\u5170\u80af\u65af\u5766\u535a\u58eb\u9020\u7269\u751f\u547d\u2014\u2014\u7136\u800c\u5fb7\u53e4\u62c9\u4f2f\u7235\u5374\u80cc\u523a\u6740\u5bb3\u4e86\u535a\u58eb\uff0c\u4f01\u56fe\u593a\u53d6\u8fd9\u5177\u751f\u547d\u5bb9\u5668\u590d\u6d3b\u6b7b\u5a74\u3002" },
      { en: "Betrayed by hunchbacked Igor and hunted by torch-bearing villagers, the gentle Monster carried his dead creator into the old hillside windmill as flames consumed the tower.", zh: "\u906d\u9a7c\u80cc\u4f0a\u6208\u5c14\u80cc\u53db\u3001\u53c8\u88ab\u9ad8\u4e3e\u706b\u628a\u7684\u66b4\u6c11\u56f4\u653b\uff0c\u5584\u826f\u7684\u602a\u7269\u62b1\u7740\u535a\u58eb\u7684\u9057\u4f53\u51b2\u8fdb\u5c71\u5761\u65e7\u98ce\u8f66\uff0c\u4e0e\u51b2\u5929\u70c8\u7130\u4e00\u540c\u5760\u5165\u5730\u7a96\u3002" },
      { en: "The world believed the Miracle of Frankenstein had perished in ash -- yet beneath the blackened stones, a heartbeat still endures.", zh: "\u4e16\u4eba\u90fd\u4ee5\u4e3a\u5f17\u5170\u80af\u65af\u5766\u7684\u5947\u8ff9\u5df2\u5316\u4e3a\u7070\u70ec\u2014\u2014\u53ef\u5728\u7126\u9ed1\u7684\u788e\u77f3\u4e4b\u4e0b\uff0c\u90a3\u9897\u96f7\u7535\u4e4b\u5fc3\u4ecd\u5728\u8df3\u52a8\u3002" }
    ]
  },
  nar_act0_paris: {
    id: "nar_act0_paris",
    stamp: { en: "PARIS, 1888 - NOTRE-DAME CATHEDRAL", zh: "1888 \u5e74 \u00b7 \u5df4\u9ece\u5723\u6bcd\u9662" },
    title: { en: "Chapter I: The Shadow on the Belfry", zh: "\u7b2c\u4e00\u7ae0\uff1a\u949f\u697c\u4e0a\u7684\u6697\u5f71" },
    lines: [
      { en: "To the fearful crowds below, Gabriel Van Helsing is branded a fugitive -- yet he alone hunts the nightmares mankind refuses to name.", zh: "\u5728\u60ca\u6050\u7684\u4e16\u4eba\u773c\u4e2d\uff0c\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b\u662f\u88ab\u901a\u7f09\u7684\u5f02\u7aef\u6740\u624b\u2014\u2014\u552f\u6709\u4ed6\u5b64\u8eab\u730e\u6740\u4eba\u7c7b\u4e0d\u6562\u76f4\u89c6\u7684\u9ed1\u591c\u9b54\u7269\u3002" },
      { en: "Tonight, thunder cracks over Paris. High among the rain-slicked gargoyles of Notre-Dame, the monstrous Mr. Hyde waits in the belfry.", zh: "\u4eca\u591c\u96f7\u96e8\u503e\u76c6\u7b3c\u7f69\u5df4\u9ece\u3002\u5728\u96e8\u6c34\u51b2\u5237\u7684\u5723\u6bcd\u9662\u77f3\u50cf\u9b3c\u9ad8\u53f0\u4e4b\u4e0a\uff0c\u72c2\u66b4\u7684\u602a\u7269\u6d77\u5fb7\u5148\u751f\u6b63\u76d8\u8e1e\u949f\u697c\u3002" },
      { en: "Silver chambered and rosary drawn, Gabriel steps onto the storm-swept parapets to end Mr. Hyde's reign of terror before dawn.", zh: "\u5723\u94f6\u4e0a\u819b\u3001\u5ff5\u73e0\u5728\u63e1\uff0c\u52a0\u767e\u5217\u8e0f\u4e0a\u72c2\u98ce\u9aa4\u96e8\u7684\u6559\u5802\u98de\u6276\u58c1\uff0c\u8a93\u5728\u7834\u6653\u4e4b\u524d\u7ec8\u7ed3\u6d77\u5fb7\u5148\u751f\u7684\u66b4\u884c\u3002" }
    ]
  },
  nar_vatican: {
    id: "nar_vatican",
    stamp: { en: "ROME, VATICAN CITY - THE SECRET ORDER", zh: "\u7f57\u9a6c \u00b7 \u68b5\u8482\u5188\u57ce \u00b7 \u79d8\u5bc6\u6559\u5ef7\u5723\u6bbf" },
    title: { en: "Chapter II: The Left Hand of God", zh: "\u7b2c\u4e8c\u7ae0\uff1a\u4e0a\u5e1d\u7684\u5de6\u624b" },
    lines: [
      { en: "Beneath the marble floor of St. Peter's Basilica lies an ancient brotherhood of every faith -- forged to hold back the darkness mankind denies.", zh: "\u5728\u5723\u5f7c\u5f97\u5927\u6559\u5802\u7684\u5b8f\u4f1f\u7a79\u9876\u4e4b\u4e0b\uff0c\u9690\u85cf\u7740\u6c47\u805a\u5404\u6559\u6d3e\u5de5\u5320\u4e0e\u9a91\u58eb\u7684\u79d8\u5bc6\u6559\u56e2\uff0c\u4e16\u4ee3\u62b5\u5fa1\u6f5c\u4f0f\u4eba\u95f4\u7684\u9ed1\u6697\u3002" },
      { en: "Haunted by amnesia and nightmares of a forgotten battle four centuries past, Gabriel kneels before Cardinal Jinette to seek penance and answers.", zh: "\u88ab\u5931\u5fc6\u4e0e\u56db\u767e\u5e74\u524d\u53e4\u6218\u573a\u7684\u6b8b\u788e\u5669\u68a6\u56f0\u6270\uff0c\u52a0\u767e\u5217\u8dea\u5728\u5fcf\u6094\u5ba4\u6728\u683c\u524d\uff0c\u5411\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\u5bfb\u6c42\u5bbd\u6055\u4e0e\u8eab\u4e16\u7ebf\u7d22\u3002" },
      { en: "Beyond the iron portcullis, Friar Carl's subterranean workshop hums with brass gears, silver bolts, and a torn parchment bearing the Valerious crest.", zh: "\u94c1\u95f8\u4e4b\u540e\uff0c\u4fee\u9053\u58eb\u5361\u5c14\u7684\u5730\u4e0b\u519b\u68b0\u5e93\u9f7f\u8f6e\u8f70\u9e23\uff0c\u4e00\u5f20\u5370\u6709\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u5fbd\u7684\u6b8b\u7f3a\u7f8a\u76ae\u5377\u6b63\u6307\u5411\u4e1c\u65b9\u3002" }
    ]
  },
  nar_act1_transylvania: {
    id: "nar_act1_transylvania",
    stamp: { en: "TRANSYLVANIA - THE CARPATHIAN MOUNTAINS", zh: "\u7279\u5170\u897f\u74e6\u5c3c\u4e9a \u00b7 \u5580\u5c14\u5df4\u9621\u5c71\u8109" },
    title: { en: "Chapter III: Curse of the Valerious", zh: "\u7b2c\u4e09\u7ae0\uff1a\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u7684\u8bc5\u5492" },
    lines: [
      { en: "For four hundred years, the noble Valerious bloodline has been barred from Heaven until Count Dracula is destroyed. Only yesterday, Prince Velkan fell into a mountain gorge saving his sister Anna from a werewolf.", zh: "\u56db\u767e\u5e74\u6765\uff0c\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u65cf\u7075\u9b42\u88ab\u62d2\u4e8e\u5929\u5802\u95e8\u5916\uff0c\u76f4\u81f3\u5fb7\u53e4\u62c9\u7070\u98de\u70df\u706d\u3002\u5c31\u5728\u6628\u65e5\uff0c\u738b\u5b50\u7ef4\u5c14\u574e\u4e3a\u6551\u59b9\u59b9\u5b89\u5a1c\u4e0e\u72fc\u4eba\u540c\u5760\u6df1\u8c37\u3002" },
      { en: "Suspicious villagers bolt their shutters against the strangers from Rome -- until dark wings blot out the Carpathian sky.", zh: "\u5fc3\u6000\u654c\u610f\u7684\u6751\u6c11\u7d27\u95ed\u95e8\u7a97\u6392\u65a5\u7f57\u9a6c\u6765\u5ba2\u2014\u2014\u76f4\u5230\u906e\u5929\u853d\u65e5\u7684\u8760\u7ffc\u6495\u88c2\u5580\u5c14\u5df4\u9621\u7684\u9634\u4e91\u3002" },
      { en: "All three of Dracula's Vampire Brides -- Marishka, Aleera, and Verona -- swoop upon the village square to end the Valerious line forever!", zh: "\u5fb7\u53e4\u62c9\u7684\u4e09\u4f4d\u5438\u8840\u9b3c\u65b0\u5a18\u2014\u2014\u739b\u4e3d\u4ec0\u5361\u3001\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u2014\u2014\u5c16\u5578\u4fef\u51b2\u800c\u4e0b\uff0c\u8a93\u8981\u65a9\u5c3d\u74e6\u52d2\u91cc\u4e4c\u65af\u6700\u540e\u8840\u8109\uff01" }
    ]
  },
  nar_act2_windmill: {
    id: "nar_act2_windmill",
    stamp: { en: "CARPATHIAN HIGHLANDS - FRANKENSTEIN WINDMILL", zh: "\u5580\u5c14\u5df4\u9621\u9ad8\u5730 \u00b7 \u5f17\u5170\u80af\u65af\u5766\u98ce\u8f66\u5e9f\u589f" },
    title: { en: "Chapter IV: The Werewolf and the Living Miracle", zh: "\u7b2c\u56db\u7ae0\uff1a\u72fc\u4eba\u7ef4\u5c14\u574e\u4e0e\u96f7\u7535\u5947\u8ff9" },
    lines: [
      { en: "Following Velkan's cursed trail beyond the ridge, Van Helsing and Carl reach the blackened ruins of Dr. Frankenstein's 1887 windmill.", zh: "\u6cbf\u7740\u7ef4\u5c14\u574e\u88ab\u8bc5\u5492\u7684\u8e2a\u8ff9\u7ffb\u8d8a\u5c71\u810a\uff0c\u8303\u6d77\u8f9b\u4e0e\u5361\u5c14\u62b5\u8fbe\u4e86 1887 \u5e74\u5927\u706b\u540e\u6b8b\u5b58\u7684\u5f17\u5170\u80af\u65af\u5766\u98ce\u8f66\u5e9f\u589f\u3002" },
      { en: "Count Dracula's Dwergi tinkers and the transformed werewolf Velkan prowl the Tesla courtyard -- searching for the living Monster whose galvanic heart alone can awaken Dracula's thousands of stillborn brood.", zh: "\u5fb7\u53e4\u62c9\u7684\u77ee\u4eba\u6280\u5de5\u4e0e\u5316\u8eab\u72fc\u4eba\u7684\u7ef4\u5c14\u574e\u6b63\u5728\u96f7\u7535\u5ead\u9662\u641c\u6355\u2014\u2014\u552f\u6709\u9020\u7269\u5de8\u4eba\u4f53\u5185\u7684\u96f7\u7535\u4e4b\u5fc3\uff0c\u80fd\u5524\u9192\u5fb7\u53e4\u62c9\u6570\u4ee5\u5343\u8ba1\u7684\u6b7b\u5a74\u3002" },
      { en: "Defying Rome's order to destroy every unnatural creature, Van Helsing resolves to protect the gentle giant from the Count's clutches.", zh: "\u8fdd\u6297\u7f57\u9a6c\u6559\u5ef7\u6d88\u706d\u4e00\u5207\u5f02\u7c7b\u7684\u5bc6\u4ee4\uff0c\u8303\u6d77\u8f9b\u51b3\u610f\u5b88\u62a4\u8fd9\u4f4d\u5584\u826f\u7684\u9020\u7269\u5de8\u4eba\u3002" }
    ]
  },
  nar_act3_carriage: {
    id: "nar_act3_carriage",
    stamp: { en: "MIDNIGHT GORGE - THE TWO-COACH DECOY TRAP", zh: "\u5348\u591c\u5ce1\u8c37 \u00b7 \u53cc\u9a6c\u8f66\u8bf1\u9975\u7a81\u56f4\u6218" },
    title: { en: "Chapter V: The Midnight Carriage & Blood Curse", zh: "\u7b2c\u4e94\u7ae0\uff1a\u5348\u591c\u9a6c\u8f66\u7a81\u56f4\u4e0e\u8840\u6708\u4e4b\u54ac" },
    lines: [
      { en: "To spirit Frankenstein's Monster toward Rome, Van Helsing springs a desperate two-coach ruse -- rigging a decoy carriage with silver stakes and nitroglycerin while Anna and Carl race down the foggy gorge.", zh: "\u4e3a\u62a4\u9001\u79d1\u5b66\u602a\u4eba\u9003\u5f80\u7f57\u9a6c\uff0c\u8303\u6d77\u8f9b\u8bbe\u4e0b\u53cc\u9a6c\u8f66\u8bf1\u9975\u5947\u8ba1\uff1a\u8bf1\u9975\u8f66\u6ee1\u8f7d\u94f6\u6869\u4e0e\u785d\u5316\u7518\u6cb9\uff0c\u771f\u8f66\u5219\u5728\u5348\u591c\u6d53\u96fe\u4e2d\u75be\u9a70\u8fc7\u5ce1\u8c37\u77f3\u6865\u3002" },
      { en: "Shrieking Vampire Brood swarms erupt across the chasm, and out of the silver fog leaps Velkan -- trapped between love for his sister and the madness of the full moon.", zh: "\u5c16\u5578\u7684\u5438\u8840\u9b3c\u5e7c\u8760\u7fa4\u6251\u5411\u77f3\u6865\uff0c\u6ee1\u6708\u9a71\u4f7f\u4e0b\u7684\u72fc\u4eba\u7ef4\u5c14\u574e\u4ece\u8ff7\u96fe\u4e2d\u8dc3\u51fa\uff0c\u5728\u5b88\u62a4\u59b9\u59b9\u4e0e\u75af\u72c2\u517d\u6027\u95f4\u75db\u82e6\u6323\u624e\u3002" },
      { en: "Tonight's clash will shatter the gorge -- and leave an irreversible werewolf curse burning inside Van Helsing's own veins.", zh: "\u4eca\u591c\u7684\u5ce1\u8c37\u6fc0\u6218\u4e0d\u4ec5\u9707\u788e\u591c\u7a7a\uff0c\u66f4\u5c06\u5728\u8303\u6d77\u8f9b\u7684\u8840\u8109\u4e2d\u70d9\u4e0b\u96be\u4ee5\u9006\u8f6c\u7684\u72fc\u4eba\u8bc5\u5492\u3002" }
    ]
  },
  nar_budapest_ball: {
    id: "nar_budapest_ball",
    stamp: { en: "BUDAPEST - DRACULA'S MASQUERADE PALACE", zh: "\u5e03\u8fbe\u4f69\u65af \u00b7 \u5fb7\u53e4\u62c9\u5047\u9762\u821e\u4f1a" },
    title: { en: "Chapter VI: Reflections in the Grand Mirror", zh: "\u7b2c\u516d\u7ae0\uff1a\u5de8\u955c\u4e2d\u7684\u65e0\u5f71\u821e\u4f1a" },
    lines: [
      { en: "At Count Dracula's opulent masquerade in Budapest, hypnotized Anna waltzes beneath glittering crystal chandeliers -- until Van Helsing gazes into the colossal gilded ballroom mirror.", zh: "\u5728\u5fb7\u53e4\u62c9\u4e8e\u5e03\u8fbe\u4f69\u65af\u4e3e\u529e\u7684\u5962\u534e\u5047\u9762\u821e\u4f1a\u4e0a\uff0c\u88ab\u50ac\u7720\u7684\u5b89\u5a1c\u5728\u6c34\u6676\u540a\u706f\u4e0b\u7fe9\u7fe9\u8d77\u821e\u2014\u2014\u76f4\u5230\u8303\u6d77\u8f9b\u671b\u5411\u821e\u5385\u5de8\u955c\u3002" },
      { en: "In the vast glass, Anna dances completely alone: not a single aristocratic guest casts a reflection. Every smiling masker is a creature of the night!", zh: "\u5de8\u955c\u4e4b\u4e2d\uff0c\u5b89\u5a1c\u7adf\u5728\u72ec\u81ea\u8d77\u821e\u2014\u2014\u6ee1\u573a\u534e\u670d\u8d35\u65cf\u65e0\u4e00\u5012\u5f71\uff0c\u6bcf\u4e00\u5f20\u9762\u5177\u4e4b\u4e0b\u90fd\u662f\u9ed1\u591c\u5438\u8840\u9b3c\uff01" },
      { en: "Swinging down from the skylight as Carl detonates his compressed Sunlight Flash Bomb, Van Helsing snatches Anna from the jaws of the court and races back to Valerious Castle.", zh: "\u5361\u5c14\u5f15\u7206\u6d53\u7f29\u65e5\u708e\u95ea\u5149\u5f39\u7167\u5f7b\u821e\u5385\uff0c\u8303\u6d77\u8f9b\u8361\u7ef3\u7a81\u56f4\u6551\u51fa\u5b89\u5a1c\uff0c\u8fde\u591c\u5954\u56de\u74e6\u52d2\u91cc\u4e4c\u65af\u53e4\u5821\u5bfb\u627e\u51b0\u955c\u5bc6\u9053\u3002" }
    ]
  },
  nar_act4_portal: {
    id: "nar_act4_portal",
    stamp: { en: "VALERIOUS CASTLE - THE ICE MIRROR PORTAL", zh: "\u74e6\u52d2\u91cc\u4e4c\u65af\u53e4\u5821 \u00b7 \u51b0\u955c\u4f20\u9001\u95e8\u4e0e\u5fb7\u53e4\u62c9\u753b\u5eca" },
    title: { en: "Chapter VII: Through the Frozen Painting", zh: "\u7b2c\u4e03\u7ae0\uff1a\u7a7f\u8d8a\u51b0\u5c01\u53e4\u753b\u6f5c\u5165\u5fb7\u53e4\u62c9\u57ce\u5821" },
    lines: [
      { en: "Fitting the Vatican's torn scroll onto the Valerious castle mural, Carl deciphers the ancient Latin cipher -- revealing that Dracula fears werewolves enough to hoard a silver cure inside his citadel.", zh: "\u5c06\u68b5\u8482\u5188\u6b8b\u5377\u62fc\u5408\u81f3\u74e6\u52d2\u91cc\u4e4c\u65af\u58c1\u753b\uff0c\u5361\u5c14\u7834\u8bd1\u4e86\u62c9\u4e01\u5bc6\u6587\uff1a\u5fb7\u53e4\u62c9\u60e7\u6015\u72fc\u4eba\u5230\u751a\u81f3\u5728\u57ce\u5821\u5185\u79d8\u85cf\u4e86\u5723\u94f6\u89e3\u836f\u3002" },
      { en: "The wall-sized oil painting shatters into a swirling Ice Mirror Portal. Beyond lies Castle Dracula's frost-rimed hatchery, where three crackling Lightning Coils sustain Aleera and Verona.", zh: "\u5de8\u5e45\u53e4\u5821\u6cb9\u753b\u88c2\u5f00\u4e3a\u65cb\u6da1\u51b0\u955c\u4e4b\u95e8\u3002\u95e8\u540e\u662f\u5bd2\u971c\u5bc6\u5e03\u7684\u5b75\u5316\u957f\u5eca\uff0c\u4e09\u5ea7\u96f7\u7535\u7ebf\u5708\u6b63\u4e3a\u53cc\u751f\u65b0\u5a18\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u63d0\u4f9b\u4e0d\u6b7b\u518d\u751f\u3002" },
      { en: "Shatter the hatchery coils, vanquish the Twin Brides, and claim the Heavy Silver Stake Launcher for the ascent to the Blood Moon spire.", zh: "\u6467\u6bc1\u5b75\u5316\u7ebf\u5708\u3001\u65a9\u706d\u53cc\u751f\u65b0\u5a18\uff0c\u593a\u53d6\u94f6\u8d28\u5723\u6869\u91cd\u67aa\u767b\u4e0a\u8840\u6708\u5854\u5c16\u3002" }
    ]
  },
  nar_act5_spire: {
    id: "nar_act5_spire",
    stamp: { en: "CASTLE DRACULA - MOONLIT CLOCKTOWER SPIRE", zh: "\u5fb7\u53e4\u62c9\u57ce\u5821 \u00b7 \u8840\u6708\u949f\u697c\u5854\u5c16" },
    title: { en: "Chapter VIII: Archangel's Reckoning", zh: "\u7b2c\u516b\u7ae0\uff1a\u5927\u5929\u4f7f\u7684\u5bbf\u547d\u51b3\u6218" },
    lines: [
      { en: "A crimson Blood Moon crowns Castle Dracula's spire. Waiting beside the midnight clocktower is Vladislaus Dragulia -- wearing the very signet ring stolen from Gabriel's finger four centuries ago.", zh: "\u4e00\u8f6e\u7329\u7ea2\u8840\u6708\u9ad8\u60ac\u5fb7\u53e4\u62c9\u5854\u5c16\u3002\u7b49\u5019\u5728\u5348\u591c\u53e4\u949f\u4e0b\u7684\u5f17\u62c9\u5fb7\u4f2f\u7235\uff0c\u6307\u95f4\u6b63\u6234\u7740\u56db\u767e\u5e74\u524d\u4ece\u52a0\u767e\u5217\u624b\u4e2d\u593a\u8d70\u7684\u5723\u6212\u3002" },
      { en: "Ancient lore speaks one truth: no mortal weapon can end the immortal king -- only the howl and silver fangs of a werewolf can pierce his shadow.", zh: "\u53e4\u8001\u9884\u8a00\u63ed\u793a\u552f\u4e00\u771f\u76f8\uff1a\u51e1\u95f4\u5175\u5203\u65e0\u6cd5\u7ec8\u7ed3\u4e0d\u673d\u4e4b\u738b\u2014\u2014\u552f\u6709\u72fc\u4eba\u7684\u6012\u568e\u4e0e\u94f6\u722a\u65b9\u80fd\u6495\u88c2\u4ed6\u7684\u6697\u5f71\u3002" },
      { en: "Once the Count falls, Van Helsing must reach Anna and Carl's silver cure before midnight's twelfth chime seals the beast forever.", zh: "\u4f2f\u7235\u9668\u843d\u4e4b\u65f6\uff0c\u8303\u6d77\u8f9b\u5fc5\u987b\u5728\u5348\u591c\u7b2c\u5341\u4e8c\u58f0\u949f\u9e23\u843d\u4e0b\u524d\u6ce8\u5c04\u5723\u94f6\u89e3\u836f\uff0c\u5426\u5219\u5c06\u6c38\u4e16\u6ca6\u4e3a\u91ce\u517d\u3002" }
    ]
  },
  nar_epilogue: {
    id: "nar_epilogue",
    stamp: { en: "CARPATHIAN DAWN - CANON FILM ENDING", zh: "\u5580\u5c14\u5df4\u9621\u7834\u6653 \u00b7 \u7535\u5f71\u539f\u7248\u51c4\u7f8e\u7ed3\u5c40" },
    title: { en: "Epilogue: Gates of Heaven Open", zh: "\u5c3e\u58f0\uff1a\u5929\u5802\u4e4b\u95e8\u4e3a\u5979\u655e\u5f00" },
    lines: [
      { en: "Before the twelfth chime fades, Anna plunges the silver cure into the raging beast's heart -- sacrificing herself so Gabriel can return to humanity as Count Dracula crumbles to silver ash.", zh: "\u5728\u7b2c\u5341\u4e8c\u58f0\u949f\u9e23\u6d88\u6563\u524d\uff0c\u5b89\u5a1c\u594b\u4e0d\u987e\u8eab\u5c06\u5723\u94f6\u89e3\u836f\u523a\u5165\u72c2\u66b4\u72fc\u4eba\u5fc3\u810f\u2014\u2014\u5979\u4ee5\u751f\u547d\u6362\u56de\u4e86\u52a0\u767e\u5217\u7684\u4eba\u6027\uff0c\u800c\u5fb7\u53e4\u62c9\u5316\u4f5c\u94f6\u7070\u98d8\u6563\u3002" },
      { en: "At dawn beside the cliffside pyre, golden clouds part over Transylvania: Anna smiles down from Heaven reunited at last with Velkan and nine redeemed generations of the Valerious bloodline.", zh: "\u9ece\u660e\u7684\u60ac\u5d16\u7bdd\u706b\u65c1\uff0c\u91d1\u8272\u4e91\u5c42\u5728\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u4e0a\u7a7a\u655e\u5f00\uff1a\u5b89\u5a1c\u5728\u5929\u5802\u6668\u5149\u4e2d\u4e0e\u7ef4\u5c14\u574e\u53ca\u74e6\u52d2\u91cc\u4e4c\u65af\u4e5d\u4ee3\u5148\u7956\u5fae\u7b11\u91cd\u805a\u3002" },
      { en: "Some mysteries remain unwritten: gather all three Sacred Relics across the campaign to unlock the Sacred Redemption True Ending!", zh: "\u547d\u8fd0\u5c1a\u6709\u6539\u5199\u7684\u53ef\u80fd\uff1a\u96c6\u9f50\u6218\u5f79\u4e2d\u7684\u4e09\u4ef6\u5723\u7269\uff0c\u5373\u53ef\u5728\u7ec8\u5c40\u89e3\u9501\u300a\u5723\u5149\u6551\u8d4e\u771f\u7ed3\u5c40\u300b\uff01" }
    ]
  },
  nar_epilogue_redemption: {
    id: "nar_epilogue_redemption",
    stamp: { en: "CARPATHIAN DAWN - SACRED REDEMPTION TRUE ENDING", zh: "\u5580\u5c14\u5df4\u9621\u7834\u6653 \u00b7 \u5723\u5149\u6551\u8d4e\u771f\u7ed3\u5c40" },
    title: { en: "True Epilogue: The Archangel's Mercy", zh: "\u771f\u5c3e\u58f0\uff1a\u5927\u5929\u4f7f\u7684\u6148\u60b2" },
    lines: [
      { en: "At the brink of the twelfth chime, the three Sacred Relics blaze with Archangel Gabriel's ancient light -- staying the werewolf's silver claw inches from Anna's heart as the serum cools Gabriel's veins!", zh: "\u7b2c\u5341\u4e8c\u58f0\u949f\u9e23\u54cd\u8d77\u7684\u751f\u6b7b\u4e00\u77ac\uff0c\u4e09\u4ef6\u5723\u7269\u7efd\u653e\u51fa\u5927\u5929\u4f7f\u52a0\u767e\u5217\u7684\u53e4\u8001\u5723\u5149\u2014\u2014\u94f6\u72fc\u5229\u722a\u5728\u8ddd\u5b89\u5a1c\u5fc3\u810f\u5bf8\u8bb8\u5904\u9aa4\u7136\u505c\u4f4f\uff0c\u89e3\u836f\u987a\u5229\u5e73\u606f\u4e86\u517d\u6027\uff01" },
      { en: "Count Dracula turns to silver ash and nine generations of Valerious ancestors ascend into radiant clouds -- while Anna Valerious lives to witness the first free sunrise over Transylvania.", zh: "\u5fb7\u53e4\u62c9\u5316\u4f5c\u94f6\u7070\u6d88\u6563\uff0c\u74e6\u52d2\u91cc\u4e4c\u65af\u4e5d\u4ee3\u5148\u7956\u7684\u82f1\u9b42\u6c90\u6d74\u6668\u5149\u5347\u5165\u5929\u5802\u2014\u2014\u800c\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af\u5b89\u7136\u751f\u8fd8\uff0c\u4eb2\u773c\u89c1\u8bc1\u4e86\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u56db\u767e\u5e74\u6765\u7b2c\u4e00\u7f15\u81ea\u7531\u671d\u9633\u3002" },
      { en: "Together with Friar Carl and the redeemed Monster, Gabriel and Anna ride on into legend bearing the Lunar Medallion.", zh: "\u4e0e\u4fee\u9053\u58eb\u5361\u5c14\u548c\u83b7\u5f97\u81ea\u7531\u7684\u9020\u7269\u5de8\u4eba\u5e76\u80a9\uff0c\u52a0\u767e\u5217\u4e0e\u5b89\u5a1c\u643a\u94f6\u6708\u5fbd\u7ae0\u7ee7\u7eed\u9a70\u9a8b\u5411\u4f20\u5947\u8fdc\u65b9\u3002" }
    ]
  }
};

export const CONFESSION_LINES: readonly DialogueLine[] = [
  { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Bless me, Father, for I have sinned. Paris calls me a murderer again... Hyde fell from Notre-Dame before I could save Dr. Jekyll inside the beast.", zh: "\u795e\u7236\uff0c\u8bf7\u5bbd\u6055\u6211\u7684\u7f6a\u8fc7\u3002\u5df4\u9ece\u7684\u62a5\u7eb8\u518d\u6b21\u79f0\u6211\u4e3a\u51f6\u624b\u2026\u2026\u5728\u5723\u6bcd\u9662\u949f\u697c\u4e0a\uff0c\u6211\u6ca1\u80fd\u6551\u56de\u6d77\u5fb7\u4f53\u5185\u65e0\u8f9c\u7684\u6770\u57fa\u5c14\u535a\u58eb\u3002" } },
  { speaker: { en: "CARDINAL JINETTE (CONFESSIONAL)", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\uff08\u5fcf\u6094\u5ba4\u5185\uff09" }, text: { en: "The newspapers do not walk where you walk, Gabriel. You struck down an evil that would have torn Paris apart.", zh: "\u62a5\u793e\u4e0e\u6c11\u4f17\u4ece\u672a\u8e0f\u8db3\u4f60\u6240\u9762\u5bf9\u7684\u6df1\u6e0a\uff0c\u52a0\u767e\u5217\u3002\u4f60\u963b\u6b62\u4e86\u4e00\u573a\u8db3\u4ee5\u6495\u88c2\u6574\u5ea7\u5df4\u9ece\u7684\u707e\u7978\u3002" } },
  { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Every hunt leaves more shadows and fewer memories. I still see flashes of burning Roman banners... I do not know who I was before I collapsed on your church steps.", zh: "\u6bcf\u4e00\u6b21\u730e\u9b54\u90fd\u7559\u4e0b\u66f4\u6df1\u7684\u9634\u5f71\uff0c\u6211\u68a6\u91cc\u603b\u95ea\u8fc7\u71c3\u70e7\u7684\u53e4\u7f57\u9a6c\u6218\u65d7\u2026\u2026\u6211\u81f3\u4eca\u4ecd\u4e0d\u77e5\u9053\u5012\u5728\u6559\u5802\u53f0\u9636\u524d\uff0c\u6211\u7a76\u7adf\u662f\u8c01\u3002" } },
  { speaker: { en: "CARDINAL JINETTE (CONFESSIONAL)", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279\uff08\u5fcf\u6094\u5ba4\u5185\uff09" }, text: { en: "Your penance is service, my son -- and perhaps the truth of your forgotten name waits in the Carpathians. Meet me at the Sanctuary Altar.", zh: "\u4f60\u7684\u8d4e\u7f6a\u4fbf\u662f\u5b88\u62a4\u82cd\u751f\uff0c\u5b69\u5b50\u2014\u2014\u6216\u8bb8\u4f60\u9057\u5fd8\u7684\u771f\u540d\u771f\u76f8\uff0c\u6b63\u7b49\u5f85\u5728\u5580\u5c14\u5df4\u9621\u7fa4\u5c71\u4e4b\u4e2d\u3002\u6765\u5317\u4fa7\u796d\u575b\u89c1\u6211\u5427\u3002" } }
];

export const MISSION_LINES: readonly DialogueLine[] = [
  { speaker: { en: "CARDINAL JINETTE", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279" }, text: { en: "Take this torn parchment bearing the Valerious seal, Gabriel. Velkan and Anna are the final heirs of a bloodline cursed by Count Dracula four centuries ago.", zh: "\u63a5\u4e0b\u8fd9\u534a\u5f20\u5370\u6709\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u5fbd\u7684\u6b8b\u5377\u5427\uff0c\u52a0\u767e\u5217\u3002\u7ef4\u5c14\u574e\u4e0e\u5b89\u5a1c\u662f\u56db\u767e\u5e74\u524d\u906d\u5fb7\u53e4\u62c9\u8bc5\u5492\u7684\u6700\u540e\u8840\u8109\u3002" } },
  { speaker: { en: "CARDINAL JINETTE", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279" }, text: { en: "If they fall before Dracula is destroyed, nine generations of their line will be barred from Heaven forever. Guard this Torn Scroll -- its missing half lies in Transylvania.", zh: "\u82e5\u4ed6\u4eec\u5728\u6d88\u706d\u5fb7\u53e4\u62c9\u524d\u9668\u843d\uff0c\u5bb6\u65cf\u4e5d\u4ee3\u7075\u9b42\u5c06\u6c38\u4e16\u65e0\u7f18\u5929\u5802\u3002\u59a5\u5584\u4fdd\u7ba1\u8fd9\u4ef6\u5723\u7269\u6b8b\u5377\u2014\u2014\u5b83\u7684\u53e6\u4e00\u534a\u85cf\u5728\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\u3002" } },
  { speaker: { en: "CARDINAL JINETTE", zh: "\u7ea2\u8863\u4e3b\u6559\u5409\u5185\u7279" }, text: { en: "I have unsealed the iron archway behind you. Go down to Friar Carl's subterranean armory, outfit yourself, and take Carl as your guide -- though he is not yet a monk, only a friar!", zh: "\u6211\u5df2\u5f00\u542f\u4f60\u8eab\u540e\u7684\u94c1\u827a\u62f1\u95e8\u3002\u53bb\u5730\u4e0b\u5361\u5c14\u7684\u79d8\u5bc6\u6b66\u5668\u5e93\u6311\u9009\u88c5\u5907\uff0c\u5e26\u4ed6\u4e00\u540c\u542f\u7a0b\u5427\u2014\u2014\u8bb0\u4f4f\uff0c\u4ed6\u53ef\u53ea\u662f\u4fee\u9053\u58eb\uff0c\u8fd8\u4e0d\u662f\u6b63\u5f0f\u50e7\u4fa3\uff01" } }
];

export const DIALOGUE_SCRIPTS = {
  paris_intro: [
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Dr. Jekyll, step out of the shadow -- Rome only wants the monster inside you restrained before the gendarmes arrive!", zh: "\u6770\u57fa\u5c14\u535a\u58eb\uff0c\u4ece\u9634\u5f71\u91cc\u8d70\u51fa\u6765\u5427\u2014\u2014\u5728\u5df4\u9ece\u5baa\u5175\u5305\u56f4\u8fd9\u91cc\u4e4b\u524d\uff0c\u7f57\u9a6c\u53ea\u60f3\u5236\u670d\u4f60\u4f53\u5185\u7684\u6076\u517d\uff01" } },
    { speaker: { en: "MR. HYDE", zh: "\u6d77\u5fb7\u5148\u751f" }, text: { en: "Jekyll is dead weight, Van Helsing! Tonight Notre-Dame's bronze bells toll for YOU!", zh: "\u6770\u57fa\u5c14\u65e9\u5c31\u662f\u4e2a\u7d2f\u8d58\u4e86\uff0c\u8303\u6d77\u8f9b\uff01\u4eca\u591c\u5723\u6bcd\u9662\u7684\u9752\u94dc\u4e27\u949f\u4e3a\u4f60\u800c\u9e23\uff01" } }
  ],
  hyde_defeated: [
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Forgive me, Doctor... the potion only leaves him in death. Time to slip past the Paris crowds and report back to Rome.", zh: "\u5bbd\u6055\u6211\uff0c\u535a\u58eb\u2026\u2026\u836f\u5242\u76f4\u5230\u6b7b\u4ea1\u624d\u653e\u8fc7\u4e86\u4f60\u3002\u8be5\u8d81\u591c\u8272\u8d76\u56de\u7f57\u9a6c\u5411\u5409\u5185\u7279\u4e3b\u6559\u590d\u547d\u4e86\u3002" } }
  ],
  carl_welcome: [
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Welcome back, Van Helsing! Step up to the brass racks -- I forged a rapid-fire Gas-Propelled Crossbow loaded with steel, holy-water, and Greek-fire drums!", zh: "\u6b22\u8fce\u56de\u6765\uff0c\u8303\u6d77\u8f9b\uff01\u5feb\u6765\u770b\u770b\u6211\u7684\u65b0\u53d1\u660e\u2014\u2014\u5168\u81ea\u52a8\u6c14\u4f53\u8fde\u53d1\u5f29\uff0c\u8fd8\u914d\u5907\u4e86\u7cbe\u94a2\u3001\u5723\u6c34\u4e0e\u5e0c\u814a\u706b\u4e09\u79cd\u5f39\u9f13\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Pick your arsenal, invest your Hunter Essence into steampunk upgrades, and calibrate your sights on the Stone Gargoyle before we ride east!", zh: "\u6311\u597d\u4f60\u7684\u519b\u68b0\u3001\u5f3a\u5316\u84b8\u6c7d\u673a\u68b0\u5c5e\u6027\uff0c\u518d\u5bf9\u5357\u7aef\u77f3\u50cf\u9b3c\u6821\u51c6\u51e0\u7bad\uff0c\u6211\u4eec\u5c31\u542f\u7a0b\u5954\u8d74\u7279\u5170\u897f\u74e6\u5c3c\u4e9a\uff01" } }
  ],
  anna_village_intro: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Stand aside, stranger from Rome! Dracula's three Brides -- Marishka, Aleera, and Verona -- have descended upon our village!", zh: "\u7f57\u9a6c\u6765\u7684\u5916\u4e61\u4eba\uff0c\u522b\u6321\u8def\uff01\u5fb7\u53e4\u62c9\u7684\u4e09\u4f4d\u5438\u8840\u9b3c\u65b0\u5a18\u2014\u2014\u739b\u4e3d\u4ec0\u5361\u3001\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u2014\u2014\u5168\u90e8\u6740\u8fdb\u6751\u5e84\u4e86\uff01" } },
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "My family swore to hunt Dracula's bloodline to the last breath -- signal me for a silver snare and clip their wings when they dive!", zh: "\u6211\u7684\u5bb6\u65cf\u7acb\u8a93\u4e0e\u5fb7\u53e4\u62c9\u8840\u8109\u4e0d\u6b7b\u4e0d\u4f11\u2014\u2014\u968f\u65f6\u547c\u5524\u6211\u7528\u94f6\u7d22\u62c9\u4f4f\u5979\u4eec\uff0c\u8d81\u4fef\u51b2\u65f6\u6298\u65ad\u5979\u4eec\u7684\u53cc\u7ffc\uff01" } }
  ],
  marishka_defeated: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Marishka is silver ash, and her sisters have fled toward Castle Dracula! Take this Valerious Crest Shard -- you have earned my trust. My brother Velkan was sighted near Frankenstein's burnt windmill.", zh: "\u739b\u4e3d\u4ec0\u5361\u5316\u4f5c\u94f6\u7070\uff0c\u53e6\u4e24\u4f4d\u65b0\u5a18\u9003\u56de\u53e4\u5821\u4e86\uff01\u6536\u4e0b\u8fd9\u679a\u74e6\u52d2\u91cc\u4e4c\u65af\u5bb6\u5fbd\u788e\u7247\u2014\u2014\u4f60\u8d62\u5f97\u4e86\u6211\u7684\u4fe1\u4efb\u3002\u6709\u4eba\u5728\u5f17\u5170\u80af\u65af\u5766\u98ce\u8f66\u5e9f\u589f\u9644\u8fd1\u89c1\u5230\u4e86\u6211\u54e5\u54e5\u7ef4\u5c14\u574e\u3002" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "I have set up a field workshop right here in the square. Resupply whenever you wish, then let us take the north trail to Frankenstein's Windmill!", zh: "\u6211\u5df2\u5728\u5e7f\u573a\u642d\u597d\u91ce\u5916\u519b\u68b0\u53f0\u3002\u968f\u65f6\u53ef\u4ee5\u627e\u6211\u5f3a\u5316\u88c5\u5907\uff0c\u7136\u540e\u7a7f\u8fc7\u5317\u95e8\u524d\u5f80\u98ce\u8f66\u5e9f\u589f\uff01" } }
  ],
  windmill_intro: [
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Good heavens -- Frankenstein's galvanic dynamos are still humming! Dwergi tinkers and cursed Velkan guard the yard; call on my alchemical traps if they swarm us!", zh: "\u5929\u5450\u2014\u2014\u5f17\u5170\u80af\u65af\u5766\u7684\u96f7\u7535\u53d1\u7535\u673a\u7adf\u8fd8\u5728\u8f70\u9e23\uff01\u77ee\u4eba\u6280\u5de5\u4e0e\u72fc\u4eba\u7ef4\u5c14\u574e\u5c31\u5728\u5ead\u9662\u91cc\uff0c\u88ab\u56f4\u653b\u65f6\u5c3d\u7ba1\u558a\u6211\u4e22\u70bc\u91d1\u9677\u9631\uff01" } }
  ],
  monster_awakened: [
    { speaker: { en: "FRANKENSTEIN'S MONSTER", zh: "\u5f17\u5170\u80af\u65af\u5766\u7684\u602a\u7269" }, text: { en: "Why do you spare me, hunter? Dracula murdered my father Victor and covets my heart to wake his dead children... take this Blessed Rosarium my creator left behind, and lead me away!", zh: "\u730e\u9b54\u4eba\uff0c\u4f60\u4e3a\u4f55\u4e0d\u6740\u6211\uff1f\u5fb7\u53e4\u62c9\u6740\u4e86\u6211\u7684\u7236\u4eb2\u7ef4\u514b\u591a\uff0c\u8fd8\u60f3\u593a\u6211\u5fc3\u810f\u590d\u6d3b\u4ed6\u7684\u6b7b\u5a74\u2026\u2026\u6536\u4e0b\u535a\u58eb\u9057\u7559\u7684\u795d\u5723\u5ff5\u73e0\uff0c\u5e26\u6211\u9003\u79bb\u8fd9\u91cc\u5427\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Wait until Dracula's brood tastes my compressed Carpathian sunlight phials -- pure bottled dawn!", zh: "\u7b49\u5fb7\u53e4\u62c9\u7684\u722a\u7259\u5c1d\u5230\u6211\u6d53\u7f29\u7684\u65e5\u708e\u5723\u6c34\u74f6\u5c31\u77e5\u9053\u5389\u5bb3\u4e86\u2014\u2014\u8fd9\u53ef\u662f\u88c5\u5728\u7409\u7483\u91cc\u7684\u7834\u6653\u70c8\u9633\uff01" } }
  ],
  carriage_intro: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "The decoy coach drew Verona toward the timber bridge, but Dracula's shrieking brood swarms are closing on us -- hold the armored coach through the gorge mist!", zh: "\u8bf1\u9975\u9a6c\u8f66\u5df2\u6210\u529f\u5c06\u7ef4\u7f57\u5a1c\u5f15\u5411\u6728\u6865\uff0c\u4f46\u5fb7\u53e4\u62c9\u7684\u5438\u8840\u9b3c\u5e7c\u8760\u7fa4\u6b63\u903c\u8fd1\u6211\u4eec\u2014\u2014\u5b88\u4f4f\u88c5\u7532\u9a6c\u8f66\u51b2\u51fa\u5ce1\u8c37\u8ff7\u96fe\uff01" } }
  ],
  werewolf_bite_twist: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Velkan... forgive me, brother... Gabriel, your arm! He sank his fangs into you before he fell!", zh: "\u7ef4\u5c14\u574e\u2026\u2026\u5b89\u606f\u5427\uff0c\u54e5\u54e5\u2026\u2026\u52a0\u767e\u5217\uff0c\u4f60\u7684\u624b\u81c2\uff01\u4ed6\u5728\u5012\u4e0b\u524d\u54ac\u4f24\u4e86\u4f60\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Merciful saints -- the werewolf curse is in your blood! Yet the Valerious scrolls foretold that ONLY a werewolf can slay Dracula, and the Count hoards a cure inside his citadel!", zh: "\u5723\u5f92\u5728\u4e0a\u2014\u2014\u72fc\u4eba\u8bc5\u5492\u5df2\u4fb5\u5165\u4f60\u7684\u8840\u8109\uff01\u53ef\u74e6\u52d2\u91cc\u4e4c\u65af\u53e4\u5377\u660e\u8a00\uff0c\u552f\u6709\u72fc\u4eba\u80fd\u6740\u6b7b\u5fb7\u53e4\u62c9\uff0c\u800c\u4f2f\u7235\u57ce\u5821\u91cc\u5c31\u85cf\u7740\u89e3\u836f\uff01" } }
  ],
  castle_portal_intro: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "First that nightmare mirror ball in Budapest, and now through my ancestors' frozen painting straight into Castle Dracula! Look -- those three crackling Lightning Coils are healing Aleera and Verona!", zh: "\u5148\u662f\u5e03\u8fbe\u4f69\u65af\u90a3\u573a\u65e0\u5f71\u5de8\u955c\u821e\u4f1a\uff0c\u5982\u4eca\u53c8\u7a7f\u8d8a\u5148\u7956\u51b0\u5c01\u6cb9\u753b\u76f4\u6363\u5fb7\u53e4\u62c9\u57ce\u5821\uff01\u5feb\u770b\u2014\u2014\u90a3\u4e09\u5ea7\u96f7\u7535\u7ebf\u5708\u6b63\u4e3a\u963f\u8389\u62c9\u4e0e\u7ef4\u7f57\u5a1c\u7eed\u547d\uff01" } },
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Shatter all three Lightning Hatchery Coils or seal their regeneration with holy water, then knock the Twin Brides straight out of the frozen sky!", zh: "\u5148\u51fb\u788e\u4e09\u5ea7\u96f7\u7535\u5b75\u5316\u7ebf\u5708\u6216\u7528\u5723\u6c34\u5c01\u5370\u5979\u4eec\u7684\u518d\u751f\uff0c\u518d\u628a\u53cc\u751f\u65b0\u5a18\u4ece\u5bd2\u7a7a\u4e2d\u8f70\u843d\uff01" } }
  ],
  brides_defeated: [
    { speaker: { en: "FRIAR CARL", zh: "\u4fee\u9053\u58eb\u5361\u5c14" }, text: { en: "Both Brides are ash! Look beside the vault -- I recovered the Order's Heavy Silver Stake Launcher! Now let us climb to Dracula's spire before midnight strikes!", zh: "\u53cc\u751f\u65b0\u5a18\u5df2\u5316\u4e3a\u7070\u70ec\uff01\u5feb\u770b\u5bc6\u5ba4\u65c1\u2014\u2014\u6211\u627e\u56de\u4e86\u6559\u56e2\u7684\u94f6\u8d28\u5723\u6869\u91cd\u67aa\uff01\u8d81\u5348\u591c\u672a\u81f3\uff0c\u76f4\u5954\u5fb7\u53e4\u62c9\u5854\u5c16\uff01" } }
  ],
  dracula_intro: [
    { speaker: { en: "COUNT DRACULA", zh: "\u5fb7\u53e4\u62c9\u4f2f\u7235" }, text: { en: "Gabriel... the Left Hand of God returns after four centuries. Do you still not remember the night you slew me in 1462 -- or the ring upon my finger that once belonged to you?", zh: "\u52a0\u767e\u5217\u2026\u2026\u4e0a\u5e1d\u7684\u5de6\u624b\uff0c\u56db\u767e\u5e74\u540e\u4f60\u7ec8\u4e8e\u56de\u6765\u4e86\u3002\u4f60\u8fd8\u4e0d\u8bb0\u5f97 1462 \u5e74\u4f60\u4eb2\u624b\u65a9\u6740\u6211\u7684\u90a3\u4e00\u591c\u2014\u2014\u4ee5\u53ca\u6211\u6307\u95f4\u8fd9\u679a\u66fe\u5c5e\u4e8e\u4f60\u7684\u5723\u6212\u5417\uff1f" } },
    { speaker: { en: "GABRIEL VAN HELSING", zh: "\u52a0\u767e\u5217\u00b7\u8303\u6d77\u8f9b" }, text: { en: "Some things are better left forgotten, Dracula. Whatever I was, tonight I am the end of your reign!", zh: "\u6709\u4e9b\u8fc7\u5f80\u5b81\u53ef\u6c38\u8fdc\u5c18\u5c01\uff0c\u5fb7\u53e4\u62c9\u3002\u65e0\u8bba\u6211\u66fe\u662f\u8c01\uff0c\u4eca\u591c\u6211\u90fd\u662f\u4f60\u9ed1\u6697\u7edf\u6cbb\u7684\u7ec8\u7ed3\u8005\uff01" } }
  ],
  dracula_hellbeast_shift: [
    { speaker: { en: "COUNT DRACULA (HELLBEAST)", zh: "\u5730\u72f1\u9b54\u517d\u5fb7\u53e4\u62c9" }, text: { en: "ENOUGH! Witness my true form and my Immortal Shadow Aegis -- no human weapon can pierce me now!", zh: "\u591f\u4e86\uff01\u89c1\u8bc6\u6211\u7684\u771f\u8eab\u4e0e\u4e0d\u673d\u6697\u5f71\u62a4\u76fe\u5427\u2014\u2014\u51e1\u4eba\u7684\u67aa\u70ae\u5982\u4eca\u4f11\u60f3\u4f24\u6211\u5206\u6beb\uff01" } },
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Gabriel, the Blood Moon has cleared the storm clouds! Unleash the beast in your veins -- only a werewolf's howl can tear his shadow shield apart!", zh: "\u52a0\u767e\u5217\uff0c\u7329\u7ea2\u8840\u6708\u5df2\u7a7f\u7834\u96f7\u4e91\uff01\u91ca\u653e\u4f60\u8840\u8109\u4e2d\u7684\u94f6\u72fc\u4e4b\u529b\u5427\u2014\u2014\u552f\u6709\u72fc\u4eba\u7684\u6012\u568e\u80fd\u9707\u788e\u4ed6\u7684\u4e0d\u673d\u62a4\u76fe\uff01" } }
  ],
  dracula_cure_race: [
    { speaker: { en: "ANNA VALERIOUS", zh: "\u5b89\u5a1c\u00b7\u74e6\u52d2\u91cc\u4e4c\u65af" }, text: { en: "Dracula is falling! The midnight bell has started tolling -- Gabriel, fight the beast and reach the silver cure before the twelfth chime!", zh: "\u5fb7\u53e4\u62c9\u5012\u4e0b\u4e86\uff01\u5348\u591c\u53e4\u949f\u5df2\u7ecf\u6572\u54cd\u2014\u2014\u52a0\u767e\u5217\uff0c\u538b\u5236\u517d\u6027\uff0c\u5728\u7b2c\u5341\u4e8c\u58f0\u949f\u9e23\u524d\u51b2\u5230\u5723\u94f6\u89e3\u836f\u53f0\uff01" } }
  ]
} as const;

export type DialogueScriptId = keyof typeof DIALOGUE_SCRIPTS;
