import { EasterSource, LangMode, LocalizedText, StageId, StickerPreset } from "./types";

// All Chinese text uses ASCII-safe \uXXXX escapes so code files and bundles stay strictly ASCII.

export const UI_TEXT = {
  gameTitle: {
    en: "Thankful Journey with Jesus",
    zh: "\u8ddf\u968f\u8036\u7a23\u7684\u611f\u6069\u4e4b\u65c5"
  },
  gameSubtitle: {
    en: "A Little Adventure of Faith, Hope & Love",
    zh: "\u4fe1\u5fc3\u3001\u76fc\u671b\u4e0e\u7231\u7684\u5c0f\u5c0f\u5192\u9669"
  },
  backGames: {
    en: "Games",
    zh: "\u8fd4\u56de\u6e38\u620f"
  },
  backMenuBtn: {
    en: "Main Menu",
    zh: "\u8fd4\u56de\u4e3b\u83dc\u5355"
  },
  langEn: { en: "EN", zh: "EN" },
  langZh: { en: "ZH", zh: "\u4e2d\u6587" },
  langDual: { en: "Dual", zh: "\u53cc\u8bed" },
  sfxOn: {
    en: "Sound: On",
    zh: "\u58f0\u97f3:\u5f00"
  },
  sfxOff: {
    en: "Muted",
    zh: "\u9759\u97f3"
  },
  autoReadOn: {
    en: "Auto-Read: On",
    zh: "\u81ea\u52a8\u6717\u8bfb:\u5f00"
  },
  autoReadOff: {
    en: "Tap to Read",
    zh: "\u6717\u8bfb:\u624b\u52a8"
  },
  reducedMotionOn: {
    en: "Reduced Motion: On",
    zh: "\u51cf\u5c11\u52a8\u753b:\u5f00"
  },
  reducedMotionOff: {
    en: "Motion: Full",
    zh: "\u52a8\u753b:\u5b8c\u6574"
  },
  listenBtn: {
    en: "Listen",
    zh: "\u542c\u4e00\u542c\u6717\u8bfb"
  },
  continueBtn: {
    en: "Continue",
    zh: "\u7ee7\u7eed"
  },
  listenVerseBtn: {
    en: "Read Bible Verse",
    zh: "\u6717\u8bfb\u5723\u7ecf\u91d1\u53e5"
  },
  listenPrayerBtn: {
    en: "Read Verse & Prayers",
    zh: "\u6717\u8bfb\u91d1\u53e5\u4e0e\u7977\u544a"
  },
  openBibleBtn: {
    en: "Open the Bible",
    zh: "\u6253\u5f00\u5723\u7ecf"
  },
  skipOpeningBtn: {
    en: "Skip",
    zh: "\u8df3\u8fc7"
  },
  replayOpeningBtn: {
    en: "Replay Opening",
    zh: "\u91cd\u64ad\u5f00\u573a"
  },
  openingInvite: {
    en: "Morning light shines on the table. Tap to open the Bible!",
    zh: "\u6e05\u6668\u7684\u9633\u5149\u7167\u5728\u684c\u4e0a\uff0c\u70b9\u51fb\u6253\u5f00\u5723\u7ecf\u5427\uff01"
  },
  openingNarration: {
    en: "Come with me on a thankful journey. Let us discover how much Jesus loves us and learn to thank Him.",
    zh: "\u6765\u548c\u6211\u4e00\u8d77\u8e0f\u4e0a\u611f\u6069\u4e4b\u65c5\u5427\u3002\u8ba9\u6211\u4eec\u4e00\u8d77\u53d1\u73b0\u8036\u7a23\u6709\u591a\u7231\u6211\u4eec\uff0c\u5b66\u4f1a\u5411\u4ed6\u8bf4\u8c22\u8c22\u3002"
  },
  explorerLabel: {
    en: "Explorer (6-7)",
    zh: "\u5c0f\u5c0f\u63a2\u7d22\u5bb6 (6-7\u5c81)"
  },
  adventurerLabel: {
    en: "Adventurer (8-9)",
    zh: "\u5723\u7ecf\u5c0f\u52c7\u58eb (8-9\u5c81)"
  },
  soloLabel: {
    en: "1P Solo",
    zh: "1\u4eba\u6e38\u73a9"
  },
  pass2Label: {
    en: "2P Pass",
    zh: "2\u4eba\u8f6e\u6d41"
  },
  pass3Label: {
    en: "3P Pass",
    zh: "3\u4eba\u8f6e\u6d41"
  },
  pass4Label: {
    en: "4P Pass",
    zh: "4\u4eba\u8f6e\u6d41"
  },
  startJourney: {
    en: "Start Thankful Journey",
    zh: "\u5f00\u59cb\u611f\u6069\u4e4b\u65c5"
  },
  musicRoomBtn: {
    en: "Praise Music Room",
    zh: "\u8d5e\u7f8e\u97f3\u4e50\u5ba4"
  },
  gardenDirectBtn: {
    en: "Garden of Prayer",
    zh: "\u7977\u544a\u82b1\u56ed"
  },
  thankfulBibleBtn: {
    en: "My Thankful Bible",
    zh: "\u6211\u7684\u611f\u6069\u5723\u7ecf"
  },
  readyBtn: {
    en: "I'm Ready!",
    zh: "\u6211\u51c6\u5907\u597d\u5566\uff01"
  },
  beginStageBtn: {
    en: "Play This Stage!",
    zh: "\u5f00\u59cb\u8fd9\u4e00\u5173\uff01"
  },
  nextStageBtn: {
    en: "Next Stage!",
    zh: "\u4e0b\u4e00\u5173\uff01"
  },
  goPrayerBtn: {
    en: "Make Thank-You Card!",
    zh: "\u5199\u7ed9\u8036\u7a23\u7684\u611f\u6069\u5361\uff01"
  },
  friendPrefix: {
    en: "Friend",
    zh: "\u5c0f\u670b\u53cb"
  },
  passTitlePrefix: {
    en: "Pass the device to",
    zh: "\u8bf7\u628a\u8bbe\u5907\u4f20\u7ed9"
  },
  s1IntroNarration: {
    en: "A large crowd had followed Jesus. The people needed something to eat. A boy had five small barley loaves and two little fish.",
    zh: "\u5f88\u591a\u4eba\u8ddf\u7740\u8036\u7a23\uff0c\u5927\u5bb6\u90fd\u997f\u4e86\u3002\u6709\u4e00\u4e2a\u5c0f\u7537\u5b69\u5e26\u6765\u4e86\u4e94\u4e2a\u5927\u9ea6\u997c\u548c\u4e24\u6761\u5c0f\u9c7c\u3002"
  },
  s1FindHint: {
    en: "Find 5 barley loaves and 2 small fish for the basket!",
    zh: "\u627e\u51fa 5 \u4e2a\u5927\u9ea6\u997c\u548c 2 \u6761\u5c0f\u9c7c\u653e\u8fdb\u7bee\u5b50\u91cc\uff01"
  },
  s1BreadUnit: {
    en: "Bread",
    zh: "\u5927\u9ea6\u997c"
  },
  s1FishUnit: {
    en: "Fish",
    zh: "\u5c0f\u9c7c"
  },
  s1OfferBtn: {
    en: "Offer Basket to Jesus",
    zh: "\u628a\u7bee\u5b50\u9012\u7ed9\u8036\u7a23"
  },
  s1OfferHint: {
    en: "All 5 loaves and 2 fish are in the basket! Bring it to Jesus.",
    zh: "\u4e94\u997c\u4e8c\u9c7c\u90fd\u6536\u9f50\u5566\uff01\u628a\u7bee\u5b50\u9012\u7ed9\u8036\u7a23\u5427\u3002"
  },
  s1ThanksNarration: {
    en: "Jesus took the bread and gave thanks to God.",
    zh: "\u8036\u7a23\u62ff\u8d77\u997c\u6765\uff0c\u5411\u795e\u795d\u8c22\u3002"
  },
  s1PrayerFood: {
    en: "Dear God, thank You for the food You give us. Help us share with others. Amen.",
    zh: "\u4eb2\u7231\u7684\u795e\uff0c\u8c22\u8c22\u4f60\u8d50\u7ed9\u6211\u4eec\u98df\u7269\u3002\u5e2e\u52a9\u6211\u4eec\u4e50\u610f\u4e0e\u4eba\u5206\u4eab\u3002\u963f\u4eec\u3002"
  },
  s1PrayBtn: {
    en: "Give Thanks with Jesus",
    zh: "\u4e0e\u8036\u7a23\u4e00\u8d77\u795d\u8c22"
  },
  s1SkipPrayBtn: {
    en: "Listen & Watch",
    zh: "\u5b89\u9759\u89c2\u770b\u5e76\u7ee7\u7eed"
  },
  s1SlideHint: {
    en: "Catch food and tap a family to share!",
    zh: "\u63a5\u4f4f\u98df\u7269\u5e76\u70b9\u51fb\u5bb6\u5ead\u5206\u4eab\u7ed9\u5927\u5bb6\uff01"
  },
  s1DeliverBtn: {
    en: "Share with Family",
    zh: "\u5206\u7ed9\u5bb6\u5ead"
  },
  s1GatherHint: {
    en: "Gather the leftover pieces into 12 baskets!",
    zh: "\u628a\u5269\u4e0b\u7684\u96f6\u788e\u6536\u62fe\u8fdb 12 \u4e2a\u7bee\u5b50\uff01"
  },
  s1GatherBtn: {
    en: "Gather Baskets",
    zh: "\u6536\u62fe\u7bee\u5b50"
  },
  s1BasketsUnit: {
    en: "Baskets",
    zh: "\u7bee\u5b50"
  },
  s1RevealNarration: {
    en: "Everyone had enough to eat. The disciples gathered twelve baskets of pieces that were left over. Jesus had provided more than enough!",
    zh: "\u5927\u5bb6\u90fd\u5403\u9971\u4e86\uff01\u95e8\u5f92\u628a\u5269\u4e0b\u7684\u96f6\u788e\u6536\u62fe\u8d77\u6765\uff0c\u88c5\u6ee1\u4e86\u5341\u4e8c\u4e2a\u7bee\u5b50\u3002\u8036\u7a23\u7684\u4f9b\u5e94\u4e30\u76db\u6709\u4f59\uff01"
  },
  s1ShareTodayQ: {
    en: "Who could you share something with today?",
    zh: "\u4eca\u5929\u4f60\u53ef\u4ee5\u548c\u8c01\u5206\u4eab\u4e00\u4efd\u5584\u610f\u5462\uff1f"
  },
  s1ReplayStageBtn: {
    en: "Replay Story",
    zh: "\u518d\u770b\u4e00\u904d\u6545\u4e8b"
  },
  s1HudUnit: {
    en: "Shared",
    zh: "\u4efd\u5206\u4eab"
  },
  s2RoadNarration: {
    en: "Ten people called out to Jesus. Jesus sent them to show themselves to the priests, and as they went, they were healed!",
    zh: "\u5341\u4e2a\u4eba\u5411\u8036\u7a23\u547c\u6c42\u3002\u8036\u7a23\u8ba9\u4ed6\u4eec\u53bb\u7ed9\u796d\u53f8\u67e5\u770b\uff0c\u4ed6\u4eec\u53bb\u7684\u65f6\u5019\u5c31\u6d01\u51c0\u4e86\uff01"
  },
  s2TurnPrompt: {
    en: "One traveler saw he was healed! Will you turn back toward Jesus?",
    zh: "\u5176\u4e2d\u4e00\u4f4d\u65c5\u4eba\u53d1\u73b0\u81ea\u5df1\u5f97\u533b\u6cbb\u4e86\uff01\u8981\u8f6c\u8eab\u56de\u5230\u8036\u7a23\u8eab\u8fb9\u5417\uff1f"
  },
  s2TurnBtn: {
    en: "Turn Back Toward Jesus",
    zh: "\u8f6c\u8eab\u8d70\u5411\u8036\u7a23"
  },
  s2WatchBtn: {
    en: "Watch the Story",
    zh: "\u89c2\u770b\u6545\u4e8b\u7ed3\u5c40"
  },
  s2ReplayBtn: {
    en: "Replay Story",
    zh: "\u91cd\u770b\u8fd9\u4e2a\u6545\u4e8b"
  },
  s2HealedNote: {
    en: "As they went along the road, all ten were healed!",
    zh: "\u4ed6\u4eec\u5728\u8def\u4e0a\u8d70\u7684\u65f6\u5019\uff0c\u5341\u4e2a\u4eba\u90fd\u5f97\u4e86\u6d01\u51c0\uff01"
  },
  s2FootprintPrompt: {
    en: "Follow each footprint back to Jesus at your own pace.",
    zh: "\u6cbf\u7740\u811a\u5370\uff0c\u4e0d\u6025\u4e0d\u5f90\u5730\u8d70\u56de\u8036\u7a23\u9762\u524d\u3002"
  },
  s2FootprintBtn: {
    en: "Step Footprint",
    zh: "\u8d70\u4e00\u6b65\u811a\u5370"
  },
  s2BowPrompt: {
    en: "He bowed at Jesus' feet and gave thanks. Who helped you today? How could you thank them?",
    zh: "\u4ed6\u4fef\u4f0f\u5728\u8036\u7a23\u811a\u524d\u611f\u8c22\u4ed6\u3002\u4eca\u5929\u8c01\u5e2e\u52a9\u4e86\u4f60\uff1f\u4f60\u53ef\u4ee5\u600e\u6837\u8c22\u8c22\u4ed6\u4eec\uff1f"
  },
  s2LaneLeft: {
    en: "Left",
    zh: "\u5de6\u8def"
  },
  s2LaneMid: {
    en: "Middle",
    zh: "\u4e2d\u8def"
  },
  s2LaneRight: {
    en: "Right",
    zh: "\u53f3\u8def"
  },
  s2HudRoad: {
    en: "Journey",
    zh: "\u8def\u7a0b"
  },
  s2HudTurn: {
    en: "Steps",
    zh: "\u811a\u5370"
  },
  s3PastureNote: {
    en: "Long ago, young David played his harp under the evening sky to praise God.",
    zh: "\u5f88\u4e45\u4ee5\u524d\uff0c\u5c11\u5e74\u5927\u536b\u5728\u508d\u665a\u7684\u8349\u573a\u4e0a\u5f39\u594f\u7ad6\u7434\u8d5e\u7f8e\u795e\u3002"
  },
  s3TurnTodayBtn: {
    en: "Turn Page to Worship Today",
    zh: "\u7ffb\u9875\uff1a\u4eca\u5929\u4e00\u8d77\u8d5e\u7f8e\u8036\u7a23"
  },
  s3Hint: {
    en: "Tap tiles in order to build the verse (tapping reads aloud!)",
    zh: "\u6309\u987a\u5e8f\u8f7b\u70b9\u8bcd\u5757\u62fc\u51fa\u7ecf\u6587\uff08\u70b9\u51fb\u53ef\u542c\u8bfb\u97f3\uff09"
  },
  s3QuizKicker: {
    en: "Bible Story Question",
    zh: "\u5723\u7ecf\u5c0f\u601d\u8003"
  },
  s3QuizRetry: {
    en: "Good try! Think about the Gospel story and try again!",
    zh: "\u518d\u60f3\u60f3\u770b\uff0c\u4f60\u53ef\u4ee5\u7684\uff01"
  },
  s3QuizCorrect: {
    en: "Awesome answer!",
    zh: "\u7b54\u5bf9\u5566\uff01\u771f\u68d2\uff01"
  },
  s4ListenPrompt: {
    en: "Listen to each phrase and watch the living picture unfold.",
    zh: "\u542c\u4e00\u542c\u6bcf\u4e00\u53e5\u7ecf\u6587\uff0c\u770b\u56fe\u753b\u4e00\u5e45\u5e45\u5c55\u5f00\u3002"
  },
  s4NextCueBtn: {
    en: "Reveal Next Phrase",
    zh: "\u5c55\u5f00\u4e0b\u4e00\u53e5"
  },
  s4DailyTitle: {
    en: "Everyday Thanksgiving",
    zh: "\u751f\u6d3b\u4e2d\u7684\u611f\u6069"
  },
  s4HardDayPrompt: {
    en: "Even on a hard or sad day, it is okay to tell Jesus how you feel and ask for help.",
    zh: "\u5373\u4f7f\u5728\u96be\u8fc7\u6216\u4e0d\u5f00\u5fc3\u7684\u65e5\u5b50\uff0c\u4e5f\u53ef\u4ee5\u544a\u8bc9\u8036\u7a23\u4f60\u7684\u611f\u53d7\u5e76\u5411\u4ed6\u6c42\u52a9\u3002"
  },
  gospelTitle: {
    en: "The Greatest Gift",
    zh: "\u6700\u5b9d\u8d35\u7684\u793c\u7269"
  },
  gospelSlide1: {
    en: "Jesus loves us and welcomes every child with open arms.",
    zh: "\u8036\u7a23\u7231\u6211\u4eec\uff0c\u5f20\u5f00\u53cc\u81c2\u6b22\u8fce\u6bcf\u4e00\u4e2a\u5b69\u5b50\u3002"
  },
  gospelSlide2: {
    en: "He died for our sins on the cross and rose again in bright morning light.",
    zh: "\u4ed6\u5728\u5341\u5b57\u67b6\u4e0a\u4e3a\u6211\u4eec\u7684\u7f6a\u820d\u547d\uff0c\u5e76\u5728\u6e05\u6668\u7684\u66d9\u5149\u4e2d\u590d\u6d3b\u3002"
  },
  gospelSlide3: {
    en: "Through His love we can be forgiven and come to God. What a precious gift to thank God for!",
    zh: "\u501f\u7740\u4ed6\u7684\u7231\uff0c\u6211\u4eec\u5f97\u4ee5\u88ab\u8d66\u514d\u5e76\u6765\u5230\u795e\u9762\u524d\u3002\u8fd9\u662f\u591a\u4e48\u5b9d\u8d35\u7684\u793c\u7269\uff01"
  },
  gospelNote: {
    en: "Narrator summary (based on John 3:16, 1 Cor 15:3-4, Eph 2:8-9)",
    zh: "\u6545\u4e8b\u6982\u62ec\uff08\u53c2\u8003\u7ea6\u7ff0\u798f\u97f3 3:16\u3001\u6797\u524d 15:3-4\u3001\u4ee5\u5f17\u6240\u4e66 2:8-9\uff09"
  },
  stageCompletePrefix: {
    en: "Wonderful! Verse Unlocked:",
    zh: "\u592a\u68d2\u5566\uff01\u89e3\u9501\u7ecf\u6587\uff1a"
  },
  starsEarned: {
    en: "Stars",
    zh: "\u83b7\u5f97\u661f\u661f"
  },
  prayerHeader: {
    en: "Garden of Prayer: Hang a Leaf or Rest Quietly",
    zh: "\u7977\u544a\u82b1\u56ed\uff1a\u6302\u4e0a\u611f\u6069\u53f6\u5b50\u6216\u5b89\u9759\u9ed8\u7977"
  },
  gardenListenBtn: {
    en: "Listen to Sample Prayer",
    zh: "\u542c\u793a\u8303\u7977\u544a"
  },
  gardenQuietBtn: {
    en: "Pray Quietly",
    zh: "\u5b89\u9759\u9ed8\u7977"
  },
  gardenSamplePrayer: {
    en: "Dear Lord Jesus, thank You for loving me. Thank You for dying for me and rising again. Thank You for my family, my friends and the food I eat. Please help me be thankful and love the people around me. In Jesus' name, amen.",
    zh: "\u4eb2\u7231\u7684\u4e3b\u8036\u7a23\uff0c\u8c22\u8c22\u4f60\u7231\u6211\uff0c\u8c22\u8c22\u4f60\u4e3a\u6211\u820d\u547d\u5e76\u590d\u6d3b\u3002\u8c22\u8c22\u4f60\u8d50\u7ed9\u6211\u5bb6\u4eba\u3001\u670b\u53cb\u548c\u6bcf\u65e5\u996e\u98df\u3002\u6c42\u4f60\u5e2e\u52a9\u6211\u5e38\u5b58\u611f\u6069\uff0c\u7231\u8eab\u8fb9\u7684\u4eba\u3002\u5949\u8036\u7a23\u7684\u540d\uff0c\u963f\u4eec\u3002"
  },
  gardenSkipBtn: {
    en: "Skip Prayer & Continue",
    zh: "\u8df3\u8fc7\u7977\u544a\u5e76\u7ee7\u7eed"
  },
  prayerNamePh: {
    en: "Name (optional, never saved)",
    zh: "\u540d\u5b57\uff08\u53ef\u9009\uff0c\u4e0d\u4f1a\u4fdd\u5b58\uff09"
  },
  prayerNotePh: {
    en: "Write your own thank-you prayer (optional)...",
    zh: "\u5199\u4e0b\u4f60\u81ea\u5df1\u7684\u611f\u6069\u7977\u544a\uff08\u53ef\u9009\uff09..."
  },
  hangPrayerBtn: {
    en: "Hang Prayer Leaf!",
    zh: "\u6302\u4e0a\u611f\u6069\u53f6\u5b50\uff01"
  },
  finishJourneyBtn: {
    en: "Continue to Keepsake",
    zh: "\u524d\u5f80\u7eaa\u5ff5\u5361"
  },
  finaleKicker: {
    en: "Who will you thank today?",
    zh: "\u4eca\u5929\u4f60\u60f3\u611f\u8c22\u8c01\u5462\uff1f"
  },
  newPromptBtn: {
    en: "New Question",
    zh: "\u6362\u4e00\u4e2a\u5206\u4eab\u63d0\u95ee"
  },
  saveCardBtn: {
    en: "Save / Share Bilingual Card PNG",
    zh: "\u4fdd\u5b58/\u5206\u4eab\u53cc\u8bed\u611f\u6069\u7eaa\u5ff5\u5361 PNG"
  },
  playAgainBtn: {
    en: "Play Again!",
    zh: "\u518d\u73a9\u4e00\u6b21\uff01"
  },
  modalClose: {
    en: "Close",
    zh: "\u5173\u95ed"
  },
  modalShare: {
    en: "Share / Save PNG",
    zh: "\u5206\u4eab / \u4fdd\u5b58\u56fe\u7247"
  },
  modalTipIos: {
    en: "Tip: On iPhone, press and hold the image to Save to Photos.",
    zh: "\u63d0\u793a\uff1a\u5728 iPhone \u4e0a\u4e5f\u53ef\u957f\u6309\u56fe\u7247\u9009\u62e9\u4fdd\u5b58\u5230\u76f8\u518c\u3002"
  },
  modalShared: {
    en: "Opened native Share Sheet!",
    zh: "\u5df2\u6253\u5f00\u7cfb\u7edf\u5206\u4eab\u9762\u677f\uff01"
  },
  modalDownloaded: {
    en: "Downloaded your bilingual Thank-You Card PNG!",
    zh: "\u5df2\u4e0b\u8f7d\u53cc\u8bed\u611f\u6069\u7eaa\u5ff5\u5361 PNG\uff01"
  },
  pcTitle: {
    en: "Thankful Journey with Jesus",
    zh: "\u8ddf\u968f\u8036\u7a23\u7684\u611f\u6069\u4e4b\u65c5"
  },
  pcSubtitle: {
    en: "A Little Adventure of Faith, Hope & Love",
    zh: "\u4fe1\u5fc3\u3001\u76fc\u671b\u4e0e\u7231\u7684\u5c0f\u5c0f\u5192\u9669"
  },
  pcPrayerSection: {
    en: "Thank-You Prayers",
    zh: "\u611f\u6069\u7977\u544a"
  },
  pcVerseOnlySection: {
    en: "Scripture Keepsake",
    zh: "\u5723\u7ecf\u91d1\u53e5\u7eaa\u5ff5"
  },
  pcFooter: {
    en: "Give thanks in Christ Jesus - games-for-kids",
    zh: "\u5728\u57fa\u7763\u8036\u7a23\u91cc\u51e1\u4e8b\u8c22\u6069"
  },
  s1TapPrayCanvas: {
    en: "Give thanks with Jesus or listen quietly.",
    zh: "\u53ef\u4e0e\u8036\u7a23\u4e00\u8d77\u795d\u8c22\uff0c\u6216\u5b89\u9759\u8046\u542c\u3002"
  },
  popAmen: {
    en: "Amen! Thank You!",
    zh: "\u963f\u4eec\uff01\u795d\u8c22\uff01"
  },
  popShared: {
    en: "+1 Shared!",
    zh: "+1 \u5206\u4eab\u7ed9\u670b\u53cb\uff01"
  },
  popFamilyFed: {
    en: "Family Served!",
    zh: "\u5bb6\u5ead\u5403\u9971\u5566\uff01"
  },
  popLeftover: {
    en: "+Baskets Gathered!",
    zh: "\u6536\u62fe\u597d\u7bee\u5b50\u5566\uff01"
  },
  popBlessing: {
    en: "+1 Blessing!",
    zh: "+1 \u6069\u5178\u5206\u4eab\uff01"
  },
  popGrace: {
    en: "Healed & Thankful!",
    zh: "\u5f97\u533b\u6cbb\u5e76\u611f\u6069\uff01"
  },
  popOops: {
    en: "Watch the road!",
    zh: "\u5c0f\u5fc3\u8def\u9762\u54e6\uff01"
  },
  popTurnBack: {
    en: "Turning back to Jesus!",
    zh: "\u8f6c\u8eab\u8d70\u5411\u8036\u7a23\uff01"
  },
  popThankJesus: {
    en: "Thank You Jesus!",
    zh: "\u8c22\u8c22\u8036\u7a23\uff01"
  },
  easterHint: {
    en: "Tip: Tap Jesus, the child, or the Olive Tree!",
    zh: "\u5c0f\u5f69\u86cb\uff1a\u70b9\u4e00\u70b9\u753b\u9762\u91cc\u7684\u8036\u7a23\u3001\u5b69\u7ae5\u6216\u6a44\u6984\u6811\uff01"
  },
  readTreeBtn: {
    en: "Read All Tree Prayers",
    zh: "\u6717\u8bfb\u611f\u6069\u6811\u4e0a\u7684\u7977\u544a"
  },
  sHarpHint: {
    en: "Pluck each harp string in time with the praise song!",
    zh: "\u8ddf\u7740\u8d5e\u7f8e\u65cb\u5f8b\u8f7b\u62e8\u53d1\u5149\u7684\u7434\u5f26\uff01"
  },
  sHarpHudUnit: {
    en: "Praise Notes",
    zh: "\u4e32\u97f3\u7b26"
  },
  popPraise: {
    en: "+1 Praise Song!",
    zh: "+1 \u8d5e\u7f8e\u4e4b\u6b4c\uff01"
  },
  popHarmony: {
    en: "+1 Joyful Harmony!",
    zh: "+1 \u548c\u8c10\u611f\u6069\uff01"
  },
  explorerDesc: {
    en: "Relaxed (6-7): Gentle guidance, dove helper, 4 guided harp keys, no timer.",
    zh: "\u8f7b\u677e\u6a21\u5f0f (6-7\u5c81)\uff1a\u767d\u9e3d\u5e2e\u624b\u63d0\u793a\u30014\u952e\u7ad6\u7434\u7b49\u5019\u5f15\u5bfc\u3001\u65e0\u5012\u8ba1\u65f6\u3002"
  },
  adventurerDesc: {
    en: "Challenge (8-9): Skill timers, 2-lane obstacles, 8-note harp, decoy tiles & quizzes.",
    zh: "\u6311\u6218\u6a21\u5f0f (8-9\u5c81)\uff1a\u6280\u5de7\u8ba1\u65f6\u3001\u53cc\u9053\u969c\u788d\u30018\u97f3\u7ad6\u7434\u3001\u5e72\u6270\u8bcd\u5757\u4e0e\u5723\u7ecf\u95ee\u7b54\u3002"
  },
  popDoveHelp: {
    en: "Dove Helped!",
    zh: "\u767d\u9e3d\u5e2e\u624b\u63a5\u4f4f\u5566\uff01"
  },
  popWindGust: {
    en: "Wind Gust! Dodge!",
    zh: "\u6d77\u98ce\u5439\u6765\u843d\u53f6\uff0c\u5feb\u8eb2\u5f00\uff01"
  },
  s3DecoyHint: {
    en: "Oops! That's an extra decoy word!",
    zh: "\u54ce\u5440\uff0c\u8fd9\u662f\u591a\u51fa\u6765\u7684\u5e72\u6270\u8bcd\u5757\u54e6\uff01"
  },
  harpMusicOn: {
    en: "Praise Beat: On",
    zh: "\u4f34\u594f\u97f3\u5f8b: \u5f00"
  },
  harpMusicOff: {
    en: "Praise Beat: Off",
    zh: "\u4f34\u594f\u97f3\u5f8b: \u5173"
  },
  musicModeLearn: { en: "Learn", zh: "\u5b66\u5f39" },
  musicModeFree: { en: "Free Play", zh: "\u81ea\u7531\u5f39" },
  musicModeListen: { en: "Listen", zh: "\u542c\u793a\u8303" },
  musicModeSing: { en: "Sing Along", zh: "\u4f34\u594f\u8ddf\u5531" },
  resetProgressBtn: {
    en: "Reset Saved Progress",
    zh: "\u6e05\u9664\u672c\u5730\u6536\u85cf\u8fdb\u5ea6"
  },
  resetConfirmBtn: {
    en: "Confirm Reset",
    zh: "\u786e\u8ba4\u6e05\u9664"
  },
  resetCancelBtn: {
    en: "Keep Progress",
    zh: "\u4fdd\u7559\u8fdb\u5ea6"
  },
  bibleTitle: {
    en: "My Thankful Bible",
    zh: "\u6211\u7684\u611f\u6069\u5723\u7ecf"
  },
  bibleTabStories: {
    en: "Stories",
    zh: "\u6545\u4e8b"
  },
  bibleTabVerses: {
    en: "Verses",
    zh: "\u7ecf\u6587"
  },
  bibleTabSongs: {
    en: "Songs",
    zh: "\u8d5e\u7f8e\u8bd7"
  },
  bibleTabKindness: {
    en: "Kindness",
    zh: "\u884c\u5584\u6e05\u5355"
  },
  bibleLockedBadge: {
    en: "Locked",
    zh: "\u5f85\u89e3\u9501"
  },
  bibleLockedHint: {
    en: "Complete story chapters to unlock your keepsake collection!",
    zh: "\u5b8c\u6210\u6545\u4e8b\u65c5\u7a0b\u5373\u53ef\u89e3\u9501\u6536\u85cf\uff01"
  },
  bibleBestLabel: {
    en: "Best",
    zh: "\u6700\u4f73"
  },
  biblePlayInMusicRoom: {
    en: "Play in Music Room",
    zh: "\u5728\u97f3\u4e50\u5ba4\u5f39\u594f"
  },
  biblePrivacyNote: {
    en: "Saved locally: unlocked stories, verses, songs & settings only (never names or personal prayers).",
    zh: "\u4ec5\u5728\u672c\u5730\u4fdd\u5b58\u6545\u4e8b\u3001\u7ecf\u6587\u3001\u8bd7\u6b4c\u4e0e\u8bbe\u7f6e\uff08\u7edd\u4e0d\u4fdd\u5b58\u59d3\u540d\u6216\u79c1\u4eba\u7977\u544a\uff09\u3002"
  },
  bibleResetPrompt: {
    en: "Clear your saved stories, verses, songs, and preferences on this device?",
    zh: "\u786e\u5b9a\u8981\u6e05\u9664\u672c\u8bbe\u5907\u4e0a\u5df2\u4fdd\u5b58\u7684\u6536\u96c6\u4e0e\u504f\u597d\u8bbe\u7f6e\u5417\uff1f"
  }
} as const;

export const JESUS_EASTER_LINES: LocalizedText[] = [
  {
    en: "Jesus loves you and watches over you every day!",
    zh: "\u8036\u7a23\u597d\u7231\u4f60\uff0c\u5929\u5929\u770b\u987e\u4f60\uff01"
  },
  {
    en: "Praise our Father with a joyful, thankful heart!",
    zh: "\u7528\u559c\u4e50\u611f\u6069\u7684\u5fc3\uff0c\u8d5e\u7f8e\u5929\u7236\u5427\uff01"
  },
  {
    en: "Give thanks in all things! Jesus is always with you!",
    zh: "\u51e1\u4e8b\u8c22\u6069\uff0c\u8036\u7a23\u4e00\u76f4\u4e0e\u4f60\u540c\u5728\uff01"
  },
  {
    en: "Jesus sees every loving gift you share!",
    zh: "\u4f60\u5206\u4eab\u7684\u6bcf\u4e00\u4efd\u7231\uff0c\u8036\u7a23\u90fd\u770b\u89c1\u5566\uff01"
  }
];

export const TREE_EASTER_LINES: LocalizedText[] = [
  {
    en: "Rustling leaves! Count Jesus' wonderful blessings!",
    zh: "\u6a44\u6984\u53f6\u6447\u5440\u6447\uff0c\u6570\u7b97\u8036\u7a23\u6ee1\u6ee1\u7684\u6069\u5178\uff01"
  },
  {
    en: "Look! Our Gratitude Olive Tree is shining bright!",
    zh: "\u54c7\uff01\u611f\u6069\u6811\u53c8\u95ea\u95ea\u53d1\u5149\u5566\uff01"
  },
  {
    en: "Thank You God for blue skies, Galilee water, and olive trees!",
    zh: "\u8c22\u8c22\u795e\u521b\u9020\u84dd\u5929\u3001\u6e56\u6c34\u548c\u6a44\u6984\u6811\uff01"
  }
];

export const FRIEND_EASTER_LINES: LocalizedText[] = [
  {
    en: "Yay! Let's run and say thank you to Jesus together!",
    zh: "\u8036\uff01\u4e00\u8d77\u53bb\u5411\u8036\u7a23\u8bf4\u8c22\u8c22\uff01"
  },
  {
    en: "Hallelujah! What a joyful Thanksgiving Day!",
    zh: "\u54c8\u5229\u8def\u4e9a\uff01\u4eca\u5929\u771f\u662f\u611f\u6069\u7684\u4e00\u5929\uff01"
  }
];

export function getEasterLine(source: EasterSource, index: number): LocalizedText | null {
  if (source === "jesus") {
    return JESUS_EASTER_LINES[index % JESUS_EASTER_LINES.length];
  }
  if (source === "tree") {
    return TREE_EASTER_LINES[index % TREE_EASTER_LINES.length];
  }
  if (source === "friend") {
    return FRIEND_EASTER_LINES[index % FRIEND_EASTER_LINES.length];
  }
  return null;
}

export type UiTextKey = keyof typeof UI_TEXT;

export const STAGE_TEXT: Record<
  StageId,
  { title: LocalizedText; shortTitle: LocalizedText; story: LocalizedText }
> = {
  loaves_and_fish: {
    title: {
      en: "God's Provision: Loaves & Fish",
      zh: "\u4e94\u997c\u4e8c\u9c7c\uff1a\u795e\u7684\u4f9b\u5e94"
    },
    shortTitle: {
      en: "Loaves & Fish",
      zh: "\u4e94\u997c\u4e8c\u9c7c"
    },
    story: {
      en: "By the Sea of Galilee, a boy brings five barley loaves and two little fish. Gather the food, offer the basket to Jesus, share with families, and count twelve baskets!",
      zh: "\u5728\u52a0\u5229\u5229\u6e56\u8fb9\uff0c\u4e00\u4e2a\u5b69\u7ae5\u5e26\u6765\u4e94\u4e2a\u5927\u9ea6\u997c\u548c\u4e24\u6761\u5c0f\u9c7c\u3002\u627e\u51fa\u98df\u7269\u9012\u7ed9\u8036\u7a23\uff0c\u5206\u7ed9\u5927\u5bb6\uff0c\u518d\u6570\u4e00\u6570\u5341\u4e8c\u4e2a\u7bee\u5b50\uff01"
    }
  },
  run_back_to_jesus: {
    title: {
      en: "Returning to Thank Jesus",
      zh: "\u8f6c\u8eab\u56de\u5230\u8036\u7a23\u9762\u524d"
    },
    shortTitle: {
      en: "Return & Thank",
      zh: "\u56de\u5934\u611f\u6069"
    },
    story: {
      en: "Ten people called out and were healed along the road. One traveler turned back, praising God, and knelt at Jesus' feet to thank Him!",
      zh: "\u5341\u4e2a\u4eba\u5411\u8036\u7a23\u547c\u6c42\u5e76\u5728\u8def\u4e0a\u5f97\u4e86\u533b\u6cbb\u3002\u5176\u4e2d\u4e00\u4eba\u8f6c\u8eab\u56de\u6765\u8d5e\u7f8e\u795e\uff0c\u4fef\u4f0f\u5728\u8036\u7a23\u811a\u524d\u611f\u8c22\u4ed6\uff01"
    }
  },
  david_harp: {
    title: {
      en: "David's Thankful Harp",
      zh: "\u5927\u536b\u7684\u611f\u6069\u7ad6\u7434"
    },
    shortTitle: {
      en: "Thankful Harp",
      zh: "\u611f\u6069\u7ad6\u7434"
    },
    story: {
      en: "David praised God with his harp under the sunset sky. Today we can enter God's gates with thanksgiving and play a hymn of praise to Jesus!",
      zh: "\u5927\u536b\u5728\u65e5\u843d\u65f6\u5f39\u594f\u7ad6\u7434\u8d5e\u7f8e\u795e\u3002\u4eca\u5929\u6211\u4eec\u4e5f\u5e26\u7740\u611f\u8c22\u8fdb\u5165\u795e\u7684\u95e8\uff0c\u5411\u8036\u7a23\u594f\u54cd\u8d5e\u7f8e\u8bd7\u6b4c\uff01"
    }
  },
  verse_builder: {
    title: {
      en: "Treasure God's Word",
      zh: "\u73cd\u85cf\u795e\u7684\u8bdd\u8bed"
    },
    shortTitle: {
      en: "God's Word",
      zh: "\u73cd\u85cf\u5723\u8a00"
    },
    story: {
      en: "Listen to God's promises, picture each phrase, piece together the Scripture, and think about how to give thanks in everyday life!",
      zh: "\u8046\u542c\u795e\u7684\u5e94\u8bb8\uff0c\u770b\u56fe\u7406\u89e3\u7ecf\u6587\uff0c\u62fc\u51fa\u611f\u6069\u91d1\u53e5\uff0c\u5e76\u60f3\u60f3\u65e5\u5e38\u751f\u6d3b\u4e2d\u600e\u6837\u8c22\u6069\uff01"
    }
  }
};

export const DAILY_LIFE_SCENARIOS: { title: LocalizedText; prompt: LocalizedText; isHardDay?: boolean }[] = [
  {
    title: { en: "Shared Toy", zh: "\u5206\u4eab\u73a9\u5177" },
    prompt: {
      en: "A friend shares a favorite toy with you. How can you say thank you and share back?",
      zh: "\u597d\u670b\u53cb\u628a\u5fc3\u7231\u7684\u73a9\u5177\u5206\u7ed9\u4f60\u73a9\u3002\u4f60\u53ef\u4ee5\u600e\u6837\u9053\u8c22\u5e76\u4e0e\u4ed6\u5206\u4eab\u5462\uff1f"
    }
  },
  {
    title: { en: "Family Dinner", zh: "\u5bb6\u5ead\u665a\u9910" },
    prompt: {
      en: "Before eating warm food at home, we can thank God and the people who cooked it.",
      zh: "\u5728\u5bb6\u5403\u70ed\u4e4e\u4e4e\u7684\u996d\u83dc\u524d\uff0c\u6211\u4eec\u53ef\u4ee5\u611f\u8c22\u795e\uff0c\u4e5f\u8c22\u8c22\u505a\u996d\u7684\u5bb6\u4eba\u3002"
    }
  },
  {
    title: { en: "Classroom Help", zh: "\u8bfe\u5802\u5e2e\u52a9" },
    prompt: {
      en: "Someone helps pick up your dropped pencils at school. Who can you thank or help today?",
      zh: "\u5728\u5b66\u6821\u6709\u4eba\u5e2e\u4f60\u6361\u8d77\u6389\u5730\u4e0a\u7684\u94c5\u7b14\u3002\u4eca\u5929\u4f60\u60f3\u611f\u8c22\u6216\u5e2e\u52a9\u8c01\uff1f"
    }
  },
  {
    title: { en: "A Difficult Day", zh: "\u96be\u8fc7\u7684\u4e00\u5929" },
    prompt: {
      en: "It is okay to feel sad on a hard day. What would you like to tell Jesus, or ask Him for?",
      zh: "\u9047\u5230\u96be\u8fc7\u7684\u4e8b\u53ef\u4ee5\u4f24\u5fc3\u3002\u4f60\u60f3\u5411\u8036\u7a23\u503e\u8bc9\u4ec0\u4e48\uff0c\u6216\u8bf7\u4ed6\u5e2e\u52a9\u4ec0\u4e48\uff1f"
    },
    isHardDay: true
  }
];

export const STICKER_PRESETS: StickerPreset[] = [
  {
    id: "jesus_love",
    label: { en: "Jesus' Love", zh: "\u8036\u7a23\u7684\u7231" },
    caption: {
      en: "Thank You Jesus for loving me!",
      zh: "\u8c22\u8c22\u8036\u7a23\u8fd9\u4e48\u7231\u6211\uff01"
    },
    accent: "#BD674A"
  },
  {
    id: "bible",
    label: { en: "Bible", zh: "\u5723\u7ecf\u8bdd\u8bed" },
    caption: {
      en: "Thank You God for the Bible!",
      zh: "\u8c22\u8c22\u795e\u8d50\u7ed9\u6211\u4eec\u5723\u7ecf\uff01"
    },
    accent: "#8E5A3C"
  },
  {
    id: "family",
    label: { en: "Family", zh: "\u6211\u7684\u5bb6\u4eba" },
    caption: {
      en: "Thank You Jesus for my family!",
      zh: "\u8c22\u8c22\u8036\u7a23\u8d50\u7ed9\u6211\u6e29\u6696\u7684\u5bb6\u4eba\uff01"
    },
    accent: "#C64B3B"
  },
  {
    id: "church",
    label: { en: "Church", zh: "\u6559\u4f1a\u670b\u53cb" },
    caption: {
      en: "Thank You for our church friends!",
      zh: "\u8c22\u8c22\u4e3b\u65e5\u5b66\u8001\u5e08\u548c\u6559\u4f1a\u597d\u670b\u53cb\uff01"
    },
    accent: "#5A95B8"
  },
  {
    id: "food",
    label: { en: "Food", zh: "\u6bcf\u65e5\u996e\u98df" },
    caption: {
      en: "Thank You Jesus for our daily food!",
      zh: "\u8c22\u8c22\u8036\u7a23\u8d50\u7ed9\u6211\u4eec\u7f8e\u5473\u7684\u98df\u7269\uff01"
    },
    accent: "#E5A93B"
  },
  {
    id: "healing",
    label: { en: "Care", zh: "\u770b\u987e\u533b\u6cbb" },
    caption: {
      en: "Thank You Jesus for helping and healing us!",
      zh: "\u8c22\u8c22\u8036\u7a23\u770b\u987e\u5e76\u533b\u6cbb\u6211\u4eec\uff01"
    },
    accent: "#78965B"
  },
  {
    id: "creation",
    label: { en: "World", zh: "\u5947\u5999\u4e16\u754c" },
    caption: {
      en: "Thank You God for Your wonderful world!",
      zh: "\u8c22\u8c22\u795e\u521b\u9020\u7f8e\u4e3d\u7684\u79cb\u53f6\u4e0e\u4e16\u754c\uff01"
    },
    accent: "#5D8A5A"
  },
  {
    id: "joy",
    label: { en: "Love Others", zh: "\u7231\u8eab\u8fb9\u7684\u4eba" },
    caption: {
      en: "Jesus, help me love and thank the people around me!",
      zh: "\u4e3b\u8036\u7a23\uff0c\u5e2e\u52a9\u6211\u53bb\u7231\u5e76\u611f\u8c22\u8eab\u8fb9\u7684\u4eba\uff01"
    },
    accent: "#D98A2B"
  }
];

export const CHURCH_PROMPTS: LocalizedText[] = [
  {
    en: "Turn to a friend or parent and share one way Jesus helped or blessed you this week!",
    zh: "\u8f6c\u5411\u8eab\u8fb9\u4e00\u4f4d\u670b\u53cb\u6216\u5bb6\u4eba\uff0c\u5206\u4eab\u4e00\u4ef6\u8fd9\u5468\u8036\u7a23\u5e2e\u52a9\u4f60\u6216\u795d\u798f\u4f60\u7684\u4e8b\uff01"
  },
  {
    en: "If you were by the Sea of Galilee today, what gift would you love to share with Jesus?",
    zh: "\u5982\u679c\u4eca\u5929\u4f60\u5728\u52a0\u5229\u5229\u6e56\u8fb9\uff0c\u4f60\u6700\u60f3\u628a\u4ec0\u4e48\u793c\u7269\u732e\u7ed9\u8036\u7a23\uff1f"
  },
  {
    en: "Say 1 Thessalonians 5:18 together out loud: Give thanks in all circumstances!",
    zh: "\u5927\u58f0\u4e00\u8d77\u80cc\u4e00\u904d\uff1a\u51e1\u4e8b\u8c22\u6069\uff1b\u56e0\u4e3a\u8fd9\u662f\u795e\u5728\u57fa\u7763\u8036\u7a23\u91cc\u5411\u4f60\u4eec\u6240\u5b9a\u7684\u65e8\u610f\uff01"
  },
  {
    en: "Just like the thankful man in Luke 17, who is one person you can thank today?",
    zh: "\u60f3\u60f3\u8def\u52a0\u798f\u97f317\u7ae0\u90a3\u4f4d\u56de\u5934\u8c22\u8c22\u8036\u7a23\u7684\u65c5\u4eba\uff0c\u4eca\u5929\u4f60\u60f3\u5411\u8c01\u8bf4\u4e00\u58f0\u8c22\u8c22\uff1f"
  },
  {
    en: "Who will you thank today? Share a quiet prayer or a kind note with someone at home.",
    zh: "\u4eca\u5929\u4f60\u60f3\u611f\u8c22\u8c01\uff1f\u53ef\u4ee5\u4e3a\u5bb6\u4eba\u505a\u4e00\u4e2a\u5c0f\u7977\u544a\u6216\u9001\u4e00\u4efd\u6e29\u6696\u7684\u8c22\u610f\u3002"
  }
];

export const KINDNESS_IDEAS: LocalizedText[] = [
  {
    en: "Draw a small thank-you picture for someone who cooked your meal.",
    zh: "\u4e3a\u7ed9\u4f60\u505a\u996d\u7684\u4eba\u753b\u4e00\u5f20\u5c0f\u5c0f\u7684\u611f\u8c22\u5361\u3002"
  },
  {
    en: "Share a snack, book, or turn at play with a brother, sister, or friend.",
    zh: "\u548c\u5144\u5f1f\u59d0\u59b9\u6216\u670b\u53cb\u5206\u4eab\u4e00\u4efd\u70b9\u5fc3\u3001\u4e00\u672c\u4e66\u6216\u4e00\u6b21\u6e38\u620f\u673a\u4f1a\u3002"
  },
  {
    en: "Say thank you out loud to a parent, teacher, or church helper today.",
    zh: "\u4eca\u5929\u5927\u58f0\u5411\u7238\u7238\u5988\u5988\u3001\u8001\u5e08\u6216\u6559\u4f1a\u540c\u5de5\u8bf4\u4e00\u58f0\u8c22\u8c22\u3002"
  },
  {
    en: "Help tidy up toys or chairs without waiting to be asked.",
    zh: "\u4e3b\u52a8\u5e2e\u5fd9\u6536\u62fe\u73a9\u5177\u6216\u6446\u6574\u9f50\u6905\u5b50\u3002"
  }
];

export function formatLocalized(
  text: LocalizedText,
  langMode: LangMode,
  separator = " / "
): string {
  if (langMode === "en") {
    return text.en;
  }
  if (langMode === "zh") {
    return text.zh;
  }
  return text.en + separator + text.zh;
}

export function formatPrimary(text: LocalizedText, langMode: LangMode): string {
  return langMode === "zh" ? text.zh : text.en;
}

export function formatSecondary(text: LocalizedText, langMode: LangMode): string | null {
  return langMode === "dual" ? text.zh : null;
}

export function ui(key: UiTextKey, langMode: LangMode, separator = " / "): string {
  return formatLocalized(UI_TEXT[key], langMode, separator);
}
