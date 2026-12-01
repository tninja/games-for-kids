export const worlds = [
    {
        "id": "dragon",
        "title": "Dragon Kingdom",
        "zh": "龙族世界",
        "icon": "🐉",
        "color": "#934c58",
        "subtitle": "The stolen moon lantern",
        "reward": "Moon Dragon Egg",
        "trophy": "🥚",
        "scenes": [
            [
                "Breakfast disaster",
                "🍎",
                "A talking dragon egg rolls into the kitchen. Spicy whispers, ‘Please don't let me cook. Last time I set water on fire.’ The egg speaks:",
                "我|wǒ/饿|è/了|le/，|/不|bù/渴|kě/。|/不|bù/吃鱼|chī yú/。|",
                "I'm hungry, not thirsty. I don't eat fish.",
                [
                    [
                        "给|gěi/它|tā/苹果|píng guǒ",
                        "Give it an apple",
                        "The egg burps a tiny rainbow. ‘Excellent service!’",
                        true
                    ],
                    [
                        "给|gěi/它|tā/鱼|yú",
                        "Give it fish",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/它|tā/水|shuǐ",
                        "Give it water",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The wobbly bridge",
                "🌉",
                "The egg hatches into a tiny dragon named Noodle. At a bridge, Noodle points to a hiding place.",
                "钥匙|yào shi/不在|bú zài/右边|yòu biān/，|/也|yě/不在|bú zài/水里|shuǐ lǐ/。|",
                "The key is not on the right or in the water.",
                [
                    [
                        "走|zǒu/另一边|lìng yì biān",
                        "Go to the other side",
                        "You find a silver key under a leaf.",
                        true
                    ],
                    [
                        "去|qù/右边|yòu biān",
                        "Go right",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "去|qù/水里|shuǐ lǐ",
                        "Go into the water",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Two doors",
                "🏰",
                "Your key opens the castle courtyard. Two colorful doors stand before you. A sign says:",
                "红门|hóng mén/后面|hòu miàn/有|yǒu/火|huǒ/。|/蓝门|lán mén/没有|méi yǒu/火|huǒ/。|",
                "There is fire behind the red door. There is no fire behind the blue door.",
                [
                    [
                        "关|guān/红门|hóng mén/，|/开|kāi/蓝门|lán mén",
                        "Keep red closed, open blue",
                        "You find a map to a lost moon egg.",
                        true
                    ],
                    [
                        "关|guān/蓝门|lán mén/，|/开|kāi/红门|hóng mén",
                        "Keep blue closed, open red",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "红门|hóng mén/蓝门|lán mén/都|dōu/开|kāi",
                        "Open both red and blue",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The moon egg",
                "🌙",
                "A sleepy dragon guards the moon egg. The queen leaves instructions. The guard is holding an empty cup.",
                "小龙|xiǎo lóng/喝水|hē shuǐ/以后|yǐ hòu/才|cái/给|gěi/我们|wǒ men/蛋|dàn/。|",
                "Only after drinking will the dragon give us the egg.",
                [
                    [
                        "先|xiān/给水|gěi shuǐ/再|zài/拿蛋|ná dàn",
                        "Give water, then take the egg",
                        "You give it water and then take the egg. The queen awards you a Moon Dragon Egg!",
                        true
                    ],
                    [
                        "先|xiān/拿蛋|ná dàn/再|zài/给水|gěi shuǐ",
                        "Take the egg, then give water",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "拿蛋|ná dàn/，|/不给水|bù gěi shuǐ",
                        "Take the egg without giving water",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The singing egg",
                "🎵",
                "At midnight the egg sings so loudly that the castle windows dance. A message appears: the moon lantern has vanished! Noodle follows a glowing feather to two paths.",
                "大路|dà lù/有人|yǒu rén/挡着|dǎng zhe/。|/小路|xiǎo lù/没人|méi rén/。|",
                "People block the main road. Nobody is on the small path.",
                [
                    [
                        "不走|bù zǒu/大路|dà lù/，|/走|zǒu/小路|xiǎo lù",
                        "Avoid the main road; take the small path",
                        "The feather glows and leads toward the mountain.",
                        true
                    ],
                    [
                        "不走|bù zǒu/小路|xiǎo lù/，|/走|zǒu/大路|dà lù",
                        "Avoid the small path; take the main road",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "两条|liǎng tiáo/路|lù/都|dōu/不走|bù zǒu",
                        "Take neither path",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The cold ice dragon",
                "🧣",
                "An ice dragon shivers under seven blankets. ‘I am a dragon, not a refrigerator!’ She saw the thief fly past.",
                "我|wǒ/很|hěn/冷|lěng/。|/我|wǒ/想|xiǎng/喝|hē/暖暖|nuǎn nuǎn/的|de/东西|dōng xi/。|",
                "I'm cold. I want a warm drink.",
                [
                    [
                        "给|gěi/她|tā/热水|rè shuǐ",
                        "Give her hot water",
                        "She warms up and reveals a secret tunnel.",
                        true
                    ],
                    [
                        "给|gěi/她|tā/冷茶|lěng chá",
                        "Give her cold tea",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/她|tā/冰水|bīng shuǐ",
                        "Give her ice water",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Three tunnels",
                "🪶",
                "The feather floats above three tunnels. A talking sign whispers a direction. Noodle puts on a very small detective hat.",
                "左边|zuǒ biān/走|zǒu/不通|bù tōng/。|/右边|yòu biān/也|yě/走|zǒu/不通|bù tōng/。|",
                "The left path is blocked. The right is blocked too.",
                [
                    [
                        "走|zǒu/中间|zhōng jiān",
                        "Take the middle",
                        "A passage opens into a cloud palace.",
                        true
                    ],
                    [
                        "走|zǒu/左边|zuǒ biān",
                        "Take the left",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "走|zǒu/右边|yòu biān",
                        "Take the right",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Dragon in a jar",
                "☁️",
                "A tiny cloud dragon is trapped in a jar. ‘I have never met a dragon in a pickle jar,’ says Noodle.",
                "瓶子|píng zi/里|lǐ/有|yǒu/小龙|xiǎo lóng/。|/它|tā/出不来|chū bu lái/。|",
                "A little dragon is in the jar. It can't get out.",
                [
                    [
                        "拿掉|ná diào/瓶盖|píng gài",
                        "Remove the lid",
                        "The freed dragon gives you a cloud compass pointing to a secret library.",
                        true
                    ],
                    [
                        "把|bǎ/瓶盖|píng gài/关紧|guān jǐn",
                        "Tighten the lid",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "把|bǎ/瓶子|píng zi/摇一摇|yáo yi yáo",
                        "Shake the jar",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Upside-down library",
                "📚",
                "The librarian reads books upside down. Noodle tries and falls off a chair. Only a red book and a blue book are on the table. A magic map is hidden in one of them.",
                "地图|dì tú/不在|bú zài/红书|hóng shū/里|lǐ/，|/也|yě/不在|bú zài/桌下|zhuō xià/。|",
                "The map is not in the red book or under the table.",
                [
                    [
                        "翻开|fān kāi/另一本|lìng yì běn/书|shū",
                        "Open the other book",
                        "The map unfolds into a paper staircase to a tower.",
                        true
                    ],
                    [
                        "再|zài/看|kàn/红书|hóng shū",
                        "Read the red book again",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "看|kàn/桌下|zhuō xià",
                        "Look under the table",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Tower of shadows",
                "🗼",
                "A shadow dragon guards a dark tower. It will help if you light the working lamp. Something inside the tower is crying.",
                "右边|yòu biān/的|de/灯|dēng/坏|huài/了|le/。|/左边|zuǒ biān/的|de/灯|dēng/没坏|méi huài/。|",
                "The right lamp is broken; the left lamp isn't.",
                [
                    [
                        "开|kāi/左灯|zuǒ dēng/，|/不开|bù kāi/右灯|yòu dēng",
                        "Light left, not right",
                        "A frightened baby bird appears holding the missing lantern.",
                        true
                    ],
                    [
                        "开|kāi/右灯|yòu dēng/，|/不开|bù kāi/左灯|zuǒ dēng",
                        "Light right, not left",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "左灯|zuǒ dēng/右灯|yòu dēng/都|dōu/不开|bù kāi",
                        "Light neither lamp",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The little thief",
                "🐦",
                "A small bird is holding the missing lantern. Noodle wonders why it took it. The bird explains in Chinese.",
                "小鸟|xiǎo niǎo/的|de/家|jiā/太|tài/黑|hēi/了|le/。|",
                "The bird's home is too dark.",
                [
                    [
                        "给|gěi/它|tā/一盏|yì zhǎn/小灯|xiǎo dēng",
                        "Give it a small lamp",
                        "You make a glowing nest light. The bird returns the lantern.",
                        true
                    ],
                    [
                        "把|bǎ/它|tā/的|de/家|jiā/弄得|nòng de/更黑|gèng hēi",
                        "Make its home darker",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/它|tā/钱|qián",
                        "Give it money",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Moon festival",
                "🏮",
                "The queen invites everyone to a festival. Noodle has baked a cake shaped like a potato. One last task will bring back the moonlight.",
                "月亮|yuè liang/不亮|bú liàng/。|/要|yào/先|xiān/修好|xiū hǎo/月亮|yuè liang/才|cái/能|néng/庆祝|qìng zhù/。|",
                "The moon is dark. We must fix it before celebrating.",
                [
                    [
                        "先|xiān/把|bǎ/灯|dēng/带上|dài shàng/塔|tǎ/，|/再|zài/吃蛋糕|chī dàn gāo",
                        "Take the lamp up the tower before eating cake",
                        "Moonlight returns! You become Guardian of the Moon.",
                        true
                    ],
                    [
                        "先|xiān/吃蛋糕|chī dàn gāo/，|/再|zài/把|bǎ/灯|dēng/带上|dài shàng/塔|tǎ",
                        "Eat cake before taking the lamp up the tower",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "把|bǎ/灯|dēng/留在|liú zài/桌上|zhuō shàng",
                        "Leave the lamp on the table",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ]
        ]
    },
    {
        "id": "mystery",
        "title": "Monster Mystery",
        "zh": "怪兽小镇",
        "icon": "👾",
        "color": "#7853a7",
        "subtitle": "The runaway school bell",
        "reward": "Monster Detective Notebook",
        "trophy": "📓",
        "scenes": [
            [
                "The empty lunch boxes",
                "🎒",
                "Everyone's lunch is missing! Detective Pip finds a note from the lunch lady.",
                "桌子|zhuō zi/上面|shàng miàn/很|hěn/安静|ān jìng/。|/下面|xià miàn/有|yǒu/声音|shēng yīn/。|",
                "It is quiet on the table; there's a sound underneath.",
                [
                    [
                        "弯腰|wān yāo/看看|kàn kan",
                        "Bend down and look",
                        "You find crumbs and a purple footprint.",
                        true
                    ],
                    [
                        "站起来|zhàn qǐ lai/看|kàn/桌面|zhuō miàn",
                        "Stand up and look at the tabletop",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "去|qù/门后|mén hòu/看看|kàn kan",
                        "Look behind the door",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The sock suspect",
                "🧦",
                "A walking sock pile blocks the hall. Pip opens the monster notebook.",
                "袜子|wà zi/让|ràng/它|tā/变大|biàn dà/。|/水|shuǐ/让|ràng/它|tā/跑开|pǎo kāi/。|",
                "Socks make it bigger. Water makes it run away.",
                [
                    [
                        "拿走|ná zǒu/袜子|wà zi/，|/给|gěi/水|shuǐ",
                        "Take away socks and offer water",
                        "It squeaks and runs away. A trail leads to the gym!",
                        true
                    ],
                    [
                        "拿走|ná zǒu/水|shuǐ/，|/给|gěi/袜子|wà zi",
                        "Take away water and offer socks",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "水|shuǐ/和|hé/袜子|wà zi/都|dōu/拿走|ná zǒu",
                        "Take away both water and socks",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Two lockers",
                "🔎",
                "Two lockers stand in the gym. One makes suspicious chewing noises. A note says:",
                "大门|dà mén/后面|hòu miàn/没有|méi yǒu/声音|shēng yīn/。|/小门|xiǎo mén/有|yǒu/。|",
                "There is no sound behind the big door. There is behind the small door.",
                [
                    [
                        "开|kāi/有|yǒu/声音|shēng yīn/的|de/门|mén",
                        "Open the door with the sound",
                        "You find a lunch monster with a gigantic sandwich!",
                        true
                    ],
                    [
                        "关|guān/有|yǒu/声音|shēng yīn/的|de/门|mén",
                        "Close the door with the sound",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "开|kāi/没有|méi yǒu/声音|shēng yīn/的|de/门|mén",
                        "Open the quiet door",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A lunch treaty",
                "🥪",
                "The monster is just hungry. The lunch lady offers a deal.",
                "怪兽|guài shòu/要|yào/还|huán/东西|dōng xi/以后|yǐ hòu/才能|cái néng/吃|chī/苹果|píng guǒ/。|",
                "The monster may eat an apple only after returning the things.",
                [
                    [
                        "先|xiān/还午饭|huán wǔ fàn/再|zài/吃苹果|chī píng guǒ",
                        "Return lunch, then eat an apple",
                        "The monster returns the lunches, gets its apple, and you earn a detective notebook.",
                        true
                    ],
                    [
                        "先|xiān/吃苹果|chī píng guǒ/再|zài/还午饭|huán wǔ fàn",
                        "Eat the apple, then return lunch",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "吃苹果|chī píng guǒ/，|/不还|bù huán/午饭|wǔ fàn",
                        "Eat the apple without returning lunch",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A new case",
                "📓",
                "Your notebook writes by itself: THE SCHOOL BELL IS MISSING. Pip suspects the math teacher because she likes homework. A crumb-covered note points to a room.",
                "教室|jiào shì/没有|méi yǒu/脚印|jiǎo yìn/。|/厨房|chú fáng/有|yǒu/。|",
                "There are no footprints in the classroom. There are some in the kitchen.",
                [
                    [
                        "去|qù/做饭|zuò fàn/的|de/房间|fáng jiān",
                        "Go to the room where food is cooked",
                        "Crumbs lead to a talking refrigerator.",
                        true
                    ],
                    [
                        "去|qù/教室|jiào shì",
                        "Go to the classroom",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "去|qù/操场|cāo chǎng",
                        "Go to the playground",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Talking fridge",
                "🧊",
                "The fridge promises a clue if you fill its empty shelf. It complains that somebody stole its breakfast.",
                "我|wǒ/想|xiǎng/喝|hē/白色|bái sè/的|de/东西|dōng xi/。|",
                "I want to drink something white.",
                [
                    [
                        "给|gěi/它|tā/牛奶|niú nǎi",
                        "Give it milk",
                        "The fridge saw the bell roll away on two feet.",
                        true
                    ],
                    [
                        "给|gěi/它|tā/果汁|guǒ zhī",
                        "Give it juice",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/它|tā/袜子|wà zi",
                        "Give it socks",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Triangle footprints",
                "👣",
                "Three doors have a circle, triangle and square on them. Pip measures a strange footprint with a banana. The notebook gives you its shape.",
                "脚印|jiǎo yìn/不是|bú shì/圆形|yuán xíng/，|/也|yě/不是|bú shì/方形|fāng xíng/。|",
                "The footprint is neither round nor square.",
                [
                    [
                        "找|zhǎo/三角形|sān jiǎo xíng/门|mén",
                        "Find the triangle door",
                        "You discover a monster clubhouse.",
                        true
                    ],
                    [
                        "找|zhǎo/圆形|yuán xíng/门|mén",
                        "Find the round door",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "找|zhǎo/方形|fāng xíng/门|mén",
                        "Find the square door",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The sneeze monster",
                "🤧",
                "A sneeze monster guards a box. Each sneeze sends Pip's hat flying. It asks for help.",
                "它|tā/的|de/鼻子|bí zi/不舒服|bù shū fu/。|/它|tā/要|yào/擦|cā/鼻子|bí zi/。|",
                "Its nose feels uncomfortable. It needs to wipe its nose.",
                [
                    [
                        "给|gěi/它|tā/纸巾|zhǐ jīn",
                        "Give it a tissue",
                        "It gives you a magnifying glass and a key to a secret elevator.",
                        true
                    ],
                    [
                        "给|gěi/它|tā/胡椒|hú jiāo",
                        "Give it pepper",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/它|tā/袜子|wà zi",
                        "Give it socks",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Underground party",
                "🍜",
                "Below the school, monsters are setting up a concert. The bell is hiding near a table.",
                "桌下|zhuō xià/只有|zhǐ yǒu/蜘蛛|zhī zhū/。|/铃|líng/和|hé/盘子|pán zi/在一起|zài yì qǐ/。|",
                "Only a spider is under the table. The bell is with the plates.",
                [
                    [
                        "看看|kàn kan/桌面|zhuō miàn",
                        "Check the tabletop",
                        "A bell with tiny feet waves hello.",
                        true
                    ],
                    [
                        "看看|kàn kan/桌下|zhuō xià",
                        "Check under the table",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "看看|kàn kan/门后|mén hòu",
                        "Check behind the door",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The bell's secret",
                "🔔",
                "The bell has run away from school. Pip finally gets a chance to ask why. The bell explains in Chinese.",
                "我|wǒ/想|xiǎng/让|ràng/大家|dà jiā/听|tīng/我的|wǒ de/歌|gē/。|",
                "I want everyone to hear my song.",
                [
                    [
                        "请|qǐng/它|tā/上台|shàng tái/唱歌|chàng gē",
                        "Invite it on stage to sing",
                        "The bell sings beautifully. Even Pip stops talking.",
                        true
                    ],
                    [
                        "请|qǐng/它|tā/回去|huí qu/响铃|xiǎng líng",
                        "Send it back to ring the bell",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "不让|bú ràng/大家|dà jiā/听|tīng/它|tā",
                        "Don't let anyone hear it",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A messy party",
                "🎈",
                "The party is almost over. The cake monster has eaten all the plates. The bell makes an offer in Chinese.",
                "桌上|zhuō shàng/有|yǒu/垃圾|lā jī/。|/校长|xiào zhǎng/快|kuài/来|lái/了|le/。|",
                "There is trash on the table. The principal is coming soon.",
                [
                    [
                        "先|xiān/收拾|shōu shi/再|zài/回家|huí jiā",
                        "Clean up, then go home",
                        "Everyone helps; the cake monster returns the plates, washed.",
                        true
                    ],
                    [
                        "先|xiān/回家|huí jiā/再|zài/收拾|shōu shi",
                        "Go home, then clean up",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "把|bǎ/垃圾|lā jī/留在|liú zài/桌上|zhuō shàng",
                        "Leave the trash on the table",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The Friday concert",
                "🎤",
                "The principal loves the monster band and invites it to play every Friday. The bell finishes its first official song.",
                "铃|líng/唱完|chàng wán/了|le/。|/大家|dà jiā/想|xiǎng/用|yòng/双手|shuāng shǒu/说|shuō/谢谢|xiè xie/。|",
                "The bell finished singing. Everyone wants to say thanks with both hands.",
                [
                    [
                        "鼓掌|gǔ zhǎng",
                        "Clap",
                        "The principal stamps your notebook: Master Monster Detective!",
                        true
                    ],
                    [
                        "捂住|wǔ zhù/耳朵|ěr duo",
                        "Cover your ears",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "把|bǎ/手|shǒu/放下|fàng xià",
                        "Put your hands down",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ]
        ]
    },
    {
        "id": "creatures",
        "title": "Creature Trainers",
        "zh": "精灵大陆",
        "icon": "⚡",
        "color": "#227e72",
        "subtitle": "The Mountain League",
        "reward": "Thunder Fox Companion",
        "trophy": "🦊",
        "scenes": [
            [
                "The first companion",
                "🌿",
                "Three little creatures hide in the meadow. The trainer tells you which fox is electric.",
                "它|tā/有|yǒu/四条腿|sì tiáo tuǐ/。|/尾巴|wěi ba/像|xiàng/太阳|tài yáng/。|",
                "It has four legs. Its tail looks like the sun.",
                [
                    [
                        "找|zhǎo/黄色|huáng sè/狐狸|hú li",
                        "Find the yellow fox",
                        "A yellow fox jumps into your bag and sparks happily.",
                        true
                    ],
                    [
                        "找|zhǎo/黄色|huáng sè/小鸟|xiǎo niǎo",
                        "Find the yellow bird",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "找|zhǎo/蓝色|lán sè/狐狸|hú li",
                        "Find the blue fox",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Practice battle",
                "💧",
                "Thunder Fox meets a friendly water creature for a practice match. The trainer gives a clue.",
                "它|tā/喜欢|xǐ huan/水|shuǐ/，|/怕|pà/闪电|shǎn diàn/。|",
                "It likes water and fears lightning.",
                [
                    [
                        "不用|bú yòng/水|shuǐ/，|/用|yòng/闪电|shǎn diàn",
                        "Skip water; use lightning",
                        "A harmless practice spark wins the round.",
                        true
                    ],
                    [
                        "不用|bú yòng/闪电|shǎn diàn/，|/用|yòng/水|shuǐ",
                        "Skip lightning; use water",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "水|shuǐ/和|hé/闪电|shǎn diàn/都|dōu/不用|bú yòng",
                        "Use neither water nor lightning",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A tired teammate",
                "💚",
                "The healer examines Thunder Fox after the match, then gives you a note in Chinese.",
                "小狐狸|xiǎo hú li/眼睛|yǎn jing/都|dōu/睁不开|zhēng bu kāi/了|le/。|",
                "The fox can barely open its eyes.",
                [
                    [
                        "让|ràng/它|tā/睡一会儿|shuì yí huìr",
                        "Let it sleep for a while",
                        "It snores tiny sparks and wakes up refreshed.",
                        true
                    ],
                    [
                        "让|ràng/它|tā/继续|jì xù/跑|pǎo",
                        "Make it keep running",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "让|ràng/它|tā/再|zài/打一场|dǎ yì chǎng",
                        "Make it play another match",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Friendship trial",
                "🏅",
                "A little bird is stuck behind a gate. Thunder Fox can open it, but the trainer gives two instructions.",
                "小鸟|xiǎo niǎo/在|zài/门边|mén biān/。|/开门|kāi mén/会|huì/伤到|shāng dào/它|tā/。|",
                "The bird is beside the gate. Opening it will hurt the bird.",
                [
                    [
                        "先|xiān/移开|yí kāi/小鸟|xiǎo niǎo/再|zài/开门|kāi mén",
                        "Move the bird away, then open the gate",
                        "You shield the bird, then open the gate. Thunder Fox joins your team!",
                        true
                    ],
                    [
                        "先|xiān/开门|kāi mén/再|zài/移开|yí kāi/小鸟|xiǎo niǎo",
                        "Open the gate, then move the bird away",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "开门|kāi mén/时|shí/让|ràng/小鸟|xiǎo niǎo/留在|liú zài/门边|mén biān",
                        "Leave the bird beside the gate while opening",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A missing spark",
                "⚡",
                "Thunder Fox's tail stops glowing. The Mountain League's power crystal is missing! You set out before the tournament.",
                "水晶|shuǐ jīng/在|zài/高高|gāo gāo/的|de/地方|dì fang/，|/那里|nà lǐ/没有|méi yǒu/海|hǎi/。|",
                "The crystal is high up, where there is no sea.",
                [
                    [
                        "去|qù/山上|shān shàng",
                        "Go up the mountain",
                        "You meet a moss turtle who knows the way.",
                        true
                    ],
                    [
                        "去|qù/海边|hǎi biān",
                        "Go to the beach",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "去|qù/商店|shāng diàn",
                        "Go to the shop",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Hungry turtle",
                "🐢",
                "Moss Turtle will not move until lunch. Its belly sounds like a tiny drum.",
                "我|wǒ/要|yào/吃|chī/叶子|yè zi/，|/不要|bú yào/肉|ròu/。|",
                "I want to eat leaves, not meat.",
                [
                    [
                        "给|gěi/它|tā/青菜|qīng cài",
                        "Give it vegetables",
                        "Moss Turtle joins your team.",
                        true
                    ],
                    [
                        "给|gěi/它|tā/肉|ròu",
                        "Give it meat",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/它|tā/石头|shí tou",
                        "Give it rocks",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Rock challenge",
                "🪨",
                "A rock creature challenges you to a friendly match before opening the cave. Moss Turtle knows its weakness.",
                "火|huǒ/让|ràng/它|tā/暖和|nuǎn huo/。|/水|shuǐ/让|ràng/它|tā/变弱|biàn ruò/。|",
                "Fire warms it. Water weakens it.",
                [
                    [
                        "用|yòng/水|shuǐ/，|/不用|bú yòng/火|huǒ",
                        "Use water, not fire",
                        "Moss Turtle wins the practice match and the cave opens.",
                        true
                    ],
                    [
                        "用|yòng/火|huǒ/，|/不用|bú yòng/水|shuǐ",
                        "Use fire, not water",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "水|shuǐ/和|hé/火|huǒ/都|dōu/不用|bú yòng",
                        "Use neither water nor fire",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Crystal cave",
                "💎",
                "Crystals float over a pool. Thunder Fox's tail points at one, but its light is too weak to see clearly.",
                "水晶|shuǐ jīng/和|hé/树叶|shù yè/一样|yí yàng/颜色|yán sè/。|",
                "The crystal is the same color as leaves.",
                [
                    [
                        "拿|ná/绿色|lǜ sè/水晶|shuǐ jīng",
                        "Take the green crystal",
                        "Thunder Fox learns Spark Shield, and the team heads to the league.",
                        true
                    ],
                    [
                        "拿|ná/蓝色|lán sè/水晶|shuǐ jīng",
                        "Take the blue crystal",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "拿|ná/红色|hóng sè/水晶|shuǐ jīng",
                        "Take the red crystal",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Tournament sign-up",
                "🏟️",
                "The referee is a tiny bird with an enormous whistle. Thunder Fox cannot wait for the first match.",
                "名单|míng dān/上|shàng/没有|méi yǒu/你的|nǐ de/名字|míng zi/。|",
                "Your name isn't on the list.",
                [
                    [
                        "先|xiān/写|xiě/队名|duì míng/再|zài/比赛|bǐ sài",
                        "Write the team name, then compete",
                        "You receive a league badge and enter the arena.",
                        true
                    ],
                    [
                        "先|xiān/比赛|bǐ sài/再|zài/写|xiě/队名|duì míng",
                        "Compete, then write the team name",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "不写|bù xiě/队名|duì míng/就|jiù/比赛|bǐ sài",
                        "Compete without writing the team name",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The first round",
                "🛡️",
                "The first round begins. Your opponent makes a move. The trainer tells you what is happening.",
                "对手|duì shǒu/的|de/攻击|gōng jī/很|hěn/强|qiáng/。|/先|xiān/不能|bù néng/受伤|shòu shāng/。|",
                "The opponent's attack is strong. First, don't get hurt.",
                [
                    [
                        "先|xiān/用|yòng/盾牌|dùn pái/再|zài/进攻|jìn gōng",
                        "Use the shield, then attack",
                        "Spark Shield holds, and Thunder Fox wins the round.",
                        true
                    ],
                    [
                        "先|xiān/进攻|jìn gōng/再|zài/用|yòng/盾牌|dùn pái",
                        "Attack, then use the shield",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "不用|bú yòng/盾牌|dùn pái/就|jiù/进攻|jìn gōng",
                        "Attack without the shield",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The final challenger",
                "🐉",
                "A baby dragon's wings are tangled in a ribbon. The referee pauses the match. It looks embarrassed.",
                "小龙|xiǎo lóng/的|de/翅膀|chì bǎng/不能|bù néng/动|dòng/。|",
                "The little dragon's wings can't move.",
                [
                    [
                        "先|xiān/解开|jiě kāi/再|zài/比赛|bǐ sài",
                        "Untie it, then compete",
                        "You free its wings and have a fair final match.",
                        true
                    ],
                    [
                        "先|xiān/比赛|bǐ sài/再|zài/解开|jiě kāi",
                        "Compete, then untie it",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "不|bù/解开|jiě kāi/就|jiù/比赛|bǐ sài",
                        "Compete without untying it",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Friendship champions",
                "🏆",
                "Both teams shake paws after the match. Moss Turtle has fallen asleep inside the trophy. The referee makes an announcement in Chinese.",
                "比赛|bǐ sài/结束|jié shù/了|le/。|/朋友|péng you/都|dōu/在|zài/等|děng/你|nǐ/。|",
                "The match is over. Your friends are waiting for you.",
                [
                    [
                        "和|hé/朋友|péng you/一起|yì qǐ/庆祝|qìng zhù",
                        "Celebrate together with everyone",
                        "Thunder Fox evolves into radiant Storm Fox!",
                        true
                    ],
                    [
                        "不|bù/和|hé/朋友|péng you/一起|yì qǐ/庆祝|qìng zhù",
                        "Don't celebrate together with friends",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "让|ràng/朋友|péng you/先|xiān/回家|huí jiā/，|/自己|zì jǐ/庆祝|qìng zhù",
                        "Send friends home and celebrate alone",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ]
        ]
    },
    {
        "id": "soccer",
        "title": "Road to Glory",
        "zh": "足球冠军之路",
        "icon": "⚽",
        "color": "#287451",
        "subtitle": "The Mountain Youth League",
        "reward": "Teamwork Cup",
        "trophy": "🏆",
        "scenes": [
            [
                "The kickoff",
                "🏟️",
                "You're playing left back in the cup final. The coach calls from the sideline.",
                "另一个|lìng yí ge/后卫|hòu wèi/在|zài/前面|qián miàn/。|/后面|hòu miàn/没人|méi rén/。|",
                "The other defender is up front. Nobody is behind.",
                [
                    [
                        "队友|duì yǒu/在前|zài qián/，|/我|wǒ/在后|zài hòu",
                        "Teammate up front; I stay back",
                        "You intercept a counterattack. Your team cheers!",
                        true
                    ],
                    [
                        "队友|duì yǒu/在后|zài hòu/，|/我|wǒ/在前|zài qián",
                        "Teammate stays back; I go forward",
                        "Your teammate has already moved forward; don't assume he will cover for you.",
                        false
                    ],
                    [
                        "队友|duì yǒu/和|hé/我|wǒ/都|dōu/在前|zài qián",
                        "Teammate and I both go forward",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The pressing opponent",
                "⚽",
                "You win the ball in a tense moment. Your coach describes the players' positions in Chinese.",
                "前面|qián miàn/和|hé/左边|zuǒ biān/有|yǒu/对手|duì shǒu/。|/右边|yòu biān/有|yǒu/队友|duì yǒu/。|",
                "Opponents are in front and left. A teammate is on the right.",
                [
                    [
                        "不|bù/向前|xiàng qián/带球|dài qiú/，|/向右|xiàng yòu/传球|chuán qiú",
                        "Don't dribble forward; pass right",
                        "Your pass breaks the press!",
                        true
                    ],
                    [
                        "不|bù/向右|xiàng yòu/传球|chuán qiú/，|/向前|xiàng qián/带球|dài qiú",
                        "Don't pass right; dribble forward",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "向左|xiàng zuǒ/传球|chuán qiú/再|zài/向前|xiàng qián/跑|pǎo",
                        "Pass left then run forward",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A sudden counterattack",
                "🛡️",
                "Your team is defending. The coach notices something and calls to you.",
                "队友|duì yǒu/在|zài/边上|biān shàng/。|/对手|duì shǒu/向|xiàng/球门|qiú mén/跑|pǎo/。|",
                "Your teammate is on the wing. An opponent is running toward goal.",
                [
                    [
                        "先|xiān/回到|huí dào/中间|zhōng jiān/再|zài/帮|bāng/队友|duì yǒu",
                        "Recover to the middle, then support your teammate",
                        "You cover the striker and support your teammate.",
                        true
                    ],
                    [
                        "先|xiān/去|qù/边上|biān shàng/再|zài/回到|huí dào/中间|zhōng jiān",
                        "Go to the wing first, then recover centrally",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "和|hé/队友|duì yǒu/都|dōu/留在|liú zài/边上|biān shàng",
                        "Both stay on the wing",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The winning move",
                "🥅",
                "It is 1–1. You have the ball near goal. The coach sees an opportunity and calls to you.",
                "你|nǐ/前面|qián miàn/有人|yǒu rén/。|/队友|duì yǒu/前面|qián miàn/没人|méi rén/。|",
                "Someone is in front of you. No one is in front of your teammate.",
                [
                    [
                        "传给|chuán gěi/队友|duì yǒu/让|ràng/他|tā/射门|shè mén",
                        "Pass so your teammate can shoot",
                        "Your teammate scores! You win the Teamwork Cup.",
                        true
                    ],
                    [
                        "让|ràng/队友|duì yǒu/等|děng/你|nǐ/自己|zì jǐ/射门|shè mén",
                        "Make your teammate wait while you shoot",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "等|děng/队友|duì yǒu/前面|qián miàn/有人|yǒu rén/再|zài/传球|chuán qiú",
                        "Wait until someone is in front of your teammate before passing",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A new league",
                "✉️",
                "Your team is invited to the Mountain Youth League. The mascot packs twelve bananas and no shoes. At practice, the coach calls:",
                "比赛|bǐ sài/还|hái/没|méi/开始|kāi shǐ/。|/身体|shēn tǐ/还|hái/没|méi/准备好|zhǔn bèi hǎo/。|",
                "The match hasn't started. Your body isn't ready yet.",
                [
                    [
                        "先|xiān/热身|rè shēn/再|zài/踢球|tī qiú",
                        "Warm up, then play",
                        "You lead the warm-up and earn the captain's trust.",
                        true
                    ],
                    [
                        "先|xiān/踢球|tī qiú/再|zài/热身|rè shēn",
                        "Play, then warm up",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "不|bù/热身|rè shēn/就|jiù/踢球|tī qiú",
                        "Play without warming up",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Fast winger",
                "🏃",
                "A fast winger runs at you. You are the left back, with your goal behind you. The coach calls from the sideline.",
                "对手|duì shǒu/跑|pǎo/得|de/快|kuài/。|/你|nǐ/身后|shēn hòu/是|shì/球门|qiú mén/。|",
                "The opponent is fast. The goal is behind you.",
                [
                    [
                        "慢慢|màn màn/后退|hòu tuì/，|/等|děng/机会|jī huì",
                        "Back off carefully and wait for a chance",
                        "You stay balanced and delay the winger.",
                        true
                    ],
                    [
                        "马上|mǎ shàng/冲|chōng/上去|shàng qu/抢球|qiǎng qiú",
                        "Rush in to tackle immediately",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "转身|zhuǎn shēn/跑开|pǎo kāi",
                        "Turn and run away",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Keeper's pass",
                "🧤",
                "Your keeper has the ball. An opponent is marking you closely. The keeper looks your way.",
                "对手|duì shǒu/离|lí/你|nǐ/很|hěn/近|jìn/。|",
                "The opponent is very close to you.",
                [
                    [
                        "离开|lí kāi/对手|duì shǒu/去|qù/空地|kòng dì",
                        "Move away from the opponent into space",
                        "The keeper passes safely to you; you break the press.",
                        true
                    ],
                    [
                        "向|xiàng/对手|duì shǒu/靠近|kào jìn",
                        "Move closer to the opponent",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "站在|zhàn zài/对手|duì shǒu/旁边|páng biān/不动|bú dòng",
                        "Stay beside the opponent",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A teammate's mistake",
                "🤝",
                "A pass goes out of bounds. Your teammate looks at the coach, who explains the situation.",
                "队友|duì yǒu/没|méi/接住|jiē zhù/球|qiú/。|/他|tā/很|hěn/难过|nán guò/。|",
                "Your teammate missed the ball and feels sad.",
                [
                    [
                        "说|shuō/没关系|méi guān xi/，|/再|zài/试一次|shì yí cì",
                        "Say it's okay, try again",
                        "He smiles and plays a great pass. You earn the captain's armband.",
                        true
                    ],
                    [
                        "说|shuō/都|dōu/是|shì/你的|nǐ de/错|cuò",
                        "Say it's all your fault",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "不|bù/再|zài/传球|chuán qiú/给|gěi/他|tā",
                        "Stop passing to him",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Corner kick",
                "🚩",
                "In the semifinal, the opponent takes a corner. Your coach points toward your penalty area.",
                "高个子|gāo gè zi/对手|duì shǒu/在|zài/球门|qiú mén/前|qián/等|děng/球|qiú/。|",
                "The tall opponent is waiting for the ball in front of goal.",
                [
                    [
                        "留在|liú zài/中间|zhōng jiān/看住|kān zhù/他|tā",
                        "Stay central and mark him",
                        "You intercept the cross and start a counterattack.",
                        true
                    ],
                    [
                        "跑去|pǎo qù/角旗|jiǎo qí/不|bù/看|kàn/他|tā",
                        "Run to the corner flag and ignore him",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "只|zhǐ/看|kàn/球|qiú/不|bù/看|kàn/人|rén",
                        "Watch only the ball, not players",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "Rain game",
                "🌧️",
                "The final begins in heavy rain. You receive the ball and hear the coach shout.",
                "地上|dì shàng/很|hěn/滑|huá/。|/近处|jìn chù/的|de/队友|duì yǒu/没人|méi rén/防守|fáng shǒu/。|",
                "The ground is slippery; the nearby teammate is unmarked.",
                [
                    [
                        "给|gěi/近处|jìn chù/的|de/队友|duì yǒu/传球|chuán qiú",
                        "Pass to the nearby teammate",
                        "Your teammate receives the ball cleanly and starts an attack.",
                        true
                    ],
                    [
                        "不给|bù gěi/近处|jìn chù/的|de/队友|duì yǒu/传球|chuán qiú",
                        "Don't pass to the nearby teammate",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "给|gěi/远处|yuǎn chù/的|de/队友|duì yǒu/传球|chuán qiú",
                        "Pass to the distant teammate",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "A sudden change",
                "⏱️",
                "The score is tied. The crowd suddenly gasps. Your coach calls to you.",
                "我们|wǒ men/丢球|diū qiú/了|le/。|/对手|duì shǒu/向|xiàng/球门|qiú mén/跑|pǎo/。|",
                "We lost the ball. The opponent is running toward goal.",
                [
                    [
                        "跑回|pǎo huí/自己|zì jǐ/的|de/球门|qiú mén/前|qián",
                        "Run back in front of our goal",
                        "You cut off the passing lane and win possession.",
                        true
                    ],
                    [
                        "跑向|pǎo xiàng/对方|duì fāng/的|de/球门|qiú mén",
                        "Run toward the opponent's goal",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "停下来|tíng xià lái/看|kàn/比赛|bǐ sài",
                        "Stop and watch the match",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ],
            [
                "The final decision",
                "🥅",
                "You have the ball in the last minute. The crowd goes quiet. The coach describes the situation in Chinese.",
                "两个人|liǎng ge rén/挡住|dǎng zhù/你|nǐ/。|/队友|duì yǒu/前面|qián miàn/没人|méi rén/。|",
                "Two people block you. No one is in front of your teammate.",
                [
                    [
                        "传给|chuán gěi/队友|duì yǒu/让|ràng/他|tā/射门|shè mén",
                        "Pass so your teammate can shoot",
                        "GOAL! Your team wins the league. The mascot finally finds its shoes.",
                        true
                    ],
                    [
                        "不给|bù gěi/队友|duì yǒu/球|qiú/，|/自己|zì jǐ/射门|shè mén",
                        "Don't pass; shoot yourself",
                        "That choice doesn't fit the whole clue. Try comparing the actions or conditions.",
                        false
                    ],
                    [
                        "等|děng/对手|duì shǒu/过来|guò lai/再|zài/传球|chuán qiú",
                        "Wait for opponents to arrive, then pass",
                        "That would not solve the problem. Read the clue again, or listen to it.",
                        false
                    ]
                ]
            ]
        ]
    },
    {
        "id": "flames_of_hope",
        "title": "The Flames of Hope",
        "zh": "希望之焰",
        "icon": "🔥",
        "color": "#b3542d",
        "subtitle": "Luna's quest across Pantala",
        "reward": "Flames of Hope Tapestry",
        "trophy": "🔥",
        "scenes": [
            [
                "The ten-dragon secret",
                "✨",
                "Luna, Qibli, Moon, Sundew, Cricket, and the stealth team wear magic IceWing wristbands to stay invisible on the ocean crossing to Pantala. Lynx warns that the magic has a hidden flaw!",
                "云|yún/太|tài/冷|lěng/，|/水下|shuǐ xià/会|huì/失灵|shī líng/。|",
                "The clouds are too cold, and underwater it fails.",
                [
                    [
                        "贴着|tiē zhe/海面|hǎi miàn/低飞|dī fēi",
                        "Skim low above the waves",
                        "Bullfrog leads a wave-skimming formation. Invisible and dry, the ten-dragon stealth team glides over the sea—until a misty island suddenly rises out of the waves ahead!",
                        true
                    ],
                    [
                        "飞|fēi/进|jìn/高空|gāo kōng/云里|yún lǐ",
                        "Fly high inside the clouds",
                        "Up in the freezing clouds, the wristbands start glowing like ten flying lanterns! Lynx yells, 'Too cold—drop down!'",
                        false
                    ],
                    [
                        "潜|qián/到|dào/水下|shuǐ xià/游泳|yóu yǒng",
                        "Dive underwater and swim",
                        "Tsunami splashes in happily—and immediately reappears in plain sight, soaking wet. Qibli mutters, 'Waterproof? Apparently not.'",
                        false
                    ]
                ]
            ],
            [
                "Who takes the first watch?",
                "🌊",
                "Halfway across the sea, Luna discovers Wren—a human who speaks Dragon—riding with her gentle dragon Sky! Ahead lies a mysterious island, and the team must pick ONE stealth scout.",
                "岛上|dǎo shàng/没有|méi yǒu/水|shuǐ/，|/草木|cǎo mù/很|hěn/干|gān/，|/敌人|dí rén/眼神|yǎn shén/很|hěn/好|hǎo/。|",
                "There is no water on the island, the plants are dry, and enemies have sharp eyes.",
                [
                    [
                        "派|pài/会|huì/变色|biàn sè/的|de/龙|lóng",
                        "Send the color-changing dragon",
                        "Pineapple turns leaf-green, scouts the island safely, and signals all clear! With the storm island behind them, Pantala's distant cliffs finally rise through the twilight mist!",
                        true
                    ],
                    [
                        "派|pài/会|huì/喷火|pēn huǒ/的|de/龙|lóng",
                        "Send the fire-breathing dragon",
                        "One tiny spark nearly turns the dry grass into a giant bonfire! Sundew stomps it out, glaring: 'Who brings fire to a dry jungle island?!'",
                        false
                    ],
                    [
                        "派|pài/会|huì/游泳|yóu yǒng/的|de/龙|lóng",
                        "Send the ocean-swimming dragon",
                        "Tsunami dives forward, ready for action—and bonks straight onto a dry rocky beach with zero rivers. 'Fine, my territory ends at the sand.'",
                        false
                    ]
                ]
            ],
            [
                "The HiveWing patrol clock",
                "🌿",
                "Pantala rises through the mist! Moonwatcher and Cricket track mind-controlled HiveWing patrols circling the Poison Jungle. Choose the exact time window to slip inside.",
                "白天|bái tiān/有|yǒu/太阳|tài yáng/，|/容易|róng yì/看到|kàn dào/影子|yǐng zi/。|/凌晨|líng chén/守卫|shǒu wèi/刚|gāng/换班|huàn bān/，|/最|zuì/警觉|jǐng jué/。|",
                "Daytime sun reveals shadows. At dawn the guards just changed shifts and are most alert.",
                [
                    [
                        "半夜|bàn yè/时|shí/过去|guò qu",
                        "Cross at midnight",
                        "Under the dark midnight sky, ten silent shadows slip past the drowsy HiveWing patrols—straight to a rusted iron tunnel gate Sundew knows beneath the jungle!",
                        true
                    ],
                    [
                        "天亮|tiān liàng/时|shí/过去|guò qu",
                        "Cross at sunrise",
                        "Freshly swapped HiveWing patrols nearly spot Moon's wingtip! Cricket yanks everyone behind a fern: 'Never sneak in right after shift change!'",
                        false
                    ],
                    [
                        "中午|zhōng wǔ/时|shí/过去|guò qu",
                        "Cross at noon",
                        "The wristbands hide your scales—but not ten giant dragon shadows gliding across bright noon grass! Qibli winces: 'Shadows don't wear wristbands.'",
                        false
                    ]
                ]
            ],
            [
                "Three kinds of flamesilk",
                "🕯️",
                "Sundew guides the team to a sealed underground tunnel. As a flamesilk dragon, Luna can spin cool glowing silk, scorching fire-silk, or ordinary sticky silk—but only one solves this obstacle!",
                "铁门|tiě mén/锁死|suǒ sǐ/了|le/，|/只能|zhǐ néng/把|bǎ/铁锁|tiě suǒ/融化|róng huà/。|",
                "The iron door is locked shut; the only way is to melt the iron lock.",
                [
                    [
                        "吐|tǔ/滚烫|gǔn tàng/的|de/火丝|huǒ sī",
                        "Spin scorching fire-silk",
                        "SZZZT! Blazing orange flamesilk melts straight through the rusted iron lock! Pushing the gate open reveals warm torchlight deep below—and earns Chapter 1's treasure: Stealth Wristband!",
                        true
                    ],
                    [
                        "吐|tǔ/不烫|bú tàng/的|de/亮丝|liàng sī",
                        "Spin cool glowing silk",
                        "Now everyone can see the rusted lock in brilliant high definition! Sundew folds her wings: 'Gorgeous lighting, Luna. Still locked.'",
                        false
                    ],
                    [
                        "吐|tǔ/普通|pǔ tōng/的|de/黏丝|nián sī",
                        "Spin ordinary sticky silk",
                        "Your sticky silk glues Qibli's talon to the doorknob instead. 'Great,' Qibli sighs, 'guess I live at this door forever now.'",
                        false
                    ]
                ]
            ],
            [
                "Axolotl's riddle of trust",
                "🗣️",
                "Deep underground, the stealth team meets a hidden village of Pantalan humans! A curious scholar named Axolotl tests whether these dragons are truly clever allies. Wren translates the secret clue.",
                "地下|dì xià/不缺|bù quē/吃的|chī de/，|/也|yě/不|bù/用|yòng/钱|qián/，|/这里|zhè lǐ/一直|yì zhí/很|hěn/黑|hēi/。|",
                "Underground has plenty to eat and nobody uses money; it is always dark down here.",
                [
                    [
                        "送|sòng/发光|fā guāng/的|de/丝灯|sī dēng",
                        "Offer a glowing silk lantern",
                        "Axolotl gasps in delight as Luna's silk lantern lights the whole cavern! Trust earned, Axolotl maps a hidden tunnel down into the misty Abyss—where a tiny voice suddenly cries for help!",
                        true
                    ],
                    [
                        "送|sòng/闪亮|shǎn liàng/的|de/金币|jīn bì",
                        "Offer a shiny gold coin",
                        "Axolotl taps the gold coin and shrugs: 'Pretty rock? Nobody runs a gift shop down here.' Wren whispers, 'Try something they actually need!'",
                        false
                    ],
                    [
                        "送|sòng/新鲜|xīn xiān/的|de/水果|shuǐ guǒ",
                        "Offer fresh fruit",
                        "Pineapple proudly presents a mango—right beside twelve barns stacked with underground fruit! Axolotl chuckles: 'We're already drowning in snacks.'",
                        false
                    ]
                ]
            ],
            [
                "Is Dusky real or a trick?",
                "🦋",
                "Separated from the team inside the misty Abyss, Luna meets a tiny SilkWing named Dusky. Wait—could the Othermind be controlling him? Luna checks which test actually works in this cave.",
                "洞|dòng/里|lǐ/雾|wù/太|tài/浓|nóng/看不清|kàn bu qīng/，|/脚下|jiǎo xià/全是|quán shì/软泥|ruǎn ní/没|méi/动静|dòng jìng/。|",
                "The cave fog is too thick to see clearly, and the floor is soft mud with no sound.",
                [
                    [
                        "问|wèn/他|tā/童年|tóng nián/的|de/小事|xiǎo shì",
                        "Ask him about a childhood memory",
                        "Dusky laughs nervously and describes his favorite honey-drop candy—definitely his own mind! Taking Luna's talon, he points ahead to a wall of glowing purple vines blocking the cavern!",
                        true
                    ],
                    [
                        "看|kàn/他|tā/眼睛|yǎn jing/的|de/颜色|yán sè",
                        "Check the color of his eyes",
                        "You squint through the thick Abyss fog—and stare intently at a glowing cave mushroom instead. Dusky giggles: 'Uh, I'm over here!'",
                        false
                    ],
                    [
                        "听|tīng/他|tā/走路|zǒu lù/的|de/声音|shēng yīn",
                        "Listen to the sound of his footsteps",
                        "Total silence! The squishy mud swallows every step. Dusky waves both talons: 'Are you interviewing the mud? It's not very talkative.'",
                        false
                    ]
                ]
            ],
            [
                "The Breath of Evil spore trap",
                "🌱",
                "Dark vines of the Breath of Evil choke the cavern ahead, ready to puff mind-controlling purple smoke! Luna and Dusky weigh three daring ways past them.",
                "藤蔓|téng màn/一|yí/碰|pèng/热气|rè qì/就|jiù/喷|pēn/毒烟|dú yān/，|/踩|cǎi/到|dào/石头|shí tou/也|yě/会|huì/惊动|jīng dòng/它|tā/。|",
                "The vines spray toxic smoke the moment they feel heat, and stepping on stones alerts them too.",
                [
                    [
                        "屏住|bǐng zhù/呼吸|hū xī/无声|wú shēng/滑翔|huá xiáng",
                        "Hold your breath and glide silently",
                        "Wings wide and totally silent, Luna and Dusky glide high over the sleeping vines—straight into a shimmering silver mist that pulls their minds into the Mindspace!",
                        true
                    ],
                    [
                        "用|yòng/火焰丝|huǒ yàn sī/猛烧|měng shāo/藤蔓|téng màn",
                        "Blast the vines with flamesilk",
                        "POOF! The sudden heat sets off a massive purple sneeze-cloud! Luna pulls Dusky back coughing: 'Never roast spore-pods from up close!'",
                        false
                    ],
                    [
                        "沿着|yán zhe/石壁|shí bì/快跑|kuài pǎo",
                        "Sprint fast along the stone wall",
                        "Tap-tap-tap! Tiny wall vibrations wake ten grumpy vines that snap like jump ropes! Dusky squeaks: 'They have REALLY good ears!'",
                        false
                    ]
                ]
            ],
            [
                "Cottonmouth's three-door mind trick",
                "💭",
                "Pulled into the Mindspace, Luna and Dusky confront the ancient villain Cottonmouth and a fierce young dragon named Lizard. Cottonmouth smirks beside three memory doors—can you beat his mind game?",
                "坏人|huài rén/总|zǒng/说|shuō/反话|fǎn huà/。|/他|tā/说|shuō/金门|jīn mén/绿门|lǜ mén/对|duì/，|/银门|yín mén/错|cuò/。|",
                "The villain always says the opposite of the truth. He says gold and green are right, and silver is wrong.",
                [
                    [
                        "推开|tuī kāi/银色|yín sè/的|de/门|mén",
                        "Open the silver door",
                        "AHA! Flipping Cottonmouth's lie swings open the silver door into Lizard's deepest memory vault! Cottonmouth sputters in fury, and you earn Chapter 2's treasure: Glowsilk Spool!",
                        true
                    ],
                    [
                        "推开|tuī kāi/金色|jīn sè/的|de/门|mén",
                        "Open the gold door",
                        "A booming illusion of Cottonmouth's three-hour bragging speech blasts out! Lizard groans: 'Ugh, you actually fell for his shiny gold bait?!'",
                        false
                    ],
                    [
                        "推开|tuī kāi/绿色|lǜ sè/的|de/门|mén",
                        "Open the green door",
                        "Nothing inside except a maze of spooky fake vines! Dusky tugs your wing: 'Remember—whatever Cottonmouth says, flip it backwards!'",
                        false
                    ]
                ]
            ],
            [
                "The memory cipher for a true name",
                "✨",
                "Inside Lizard's memory vault, three glowing crystal words float above her. She refuses to keep Cottonmouth's cruel nickname and gives Luna a riddle to pick the name that fits her heart.",
                "她|tā/不想|bù xiǎng/统治|tǒng zhì/别人|bié rén/，|/也|yě/不爱|bú ài/风暴|fēng bào/，|/只|zhǐ/想|xiǎng/挣脱|zhèng tuō/锁链|suǒ liàn/。|",
                "She doesn't want to rule others or chase storms—she only wants to break free of chains.",
                [
                    [
                        "选|xuǎn/自由|zì yóu/当|dāng/名字|míng zi",
                        "Choose 'Freedom' as her name",
                        "Golden light bursts across the Mindspace! 'Freedom,' she whispers with a real smile—cracking Cottonmouth's chains and revealing the giant Breath of Evil vine heart right ahead!",
                        true
                    ],
                    [
                        "选|xuǎn/雷电|léi diàn/当|dāng/名字|míng zi",
                        "Choose 'Thunder' as her name",
                        "Lizard wrinkles her snout: 'Thunder? Way too noisy and stormy. I've had enough chaos for five thousand years!'",
                        false
                    ],
                    [
                        "选|xuǎn/王冠|wáng guān/当|dāng/名字|míng zi",
                        "Choose 'Crown' as her name",
                        "Lizard rolls her eyes: 'A crown? No thanks! I've seen how bossy Cottonmouth and queens act. I don't want to rule anybody.'",
                        false
                    ]
                ]
            ],
            [
                "Severing the vine's weak point",
                "🔥",
                "In the Abyss heart, the giant Breath of Evil vine towers in three glowing layers: top purple flowers, middle yellow knot, and bottom black bark. Freedom points out the one true weak spot!",
                "烧花|shāo huā/会|huì/飘|piāo/花粉|huā fěn/，|/黑皮|hēi pí/太|tài/硬|yìng/。|/能量|néng liàng/从|cóng/腰部|yāo bù/流|liú/过去|guò qu/。|",
                "Burning the flowers scatters pollen, and the black bark is too hard. Energy flows through the waist.",
                [
                    [
                        "先|xiān/切|qiē/中间|zhōng jiān/的|de/黄结|huáng jié",
                        "Cut the yellow knot in the middle first",
                        "CRACK! Luna's blazing flamesilk slices cleanly through the central knot! Cottonmouth's ancient spell shatters—and as Luna snaps awake in the real Abyss, one last black root pulses in the mud!",
                        true
                    ],
                    [
                        "先|xiān/烧|shāo/顶部|dǐng bù/的|de/紫花|zǐ huā",
                        "Burn the purple flowers at the top first",
                        "ACHOO! Purple pollen explodes like dandelion fluff everywhere! Freedom shields her eyes: 'Don't toast the flowers—go for the center!'",
                        false
                    ],
                    [
                        "先|xiān/剥|bāo/底部|dǐ bù/的|de/黑皮|hēi pí",
                        "Peel the black bark at the bottom first",
                        "Your claws bounce right off the iron-hard bark with a metallic DING! Cottonmouth laughs: 'Ha! Good luck scratching five-thousand-year armor!'",
                        false
                    ]
                ]
            ],
            [
                "The final root puzzle",
                "🌅",
                "Freedom says a gentle goodbye and finds peace at last. Back in the real Abyss, one last pulsing root hides beneath damp mud and boulders—and the cavern floor is shaking!",
                "泥土|ní tǔ/挡住|dǎng zhù/了|le/火焰|huǒ yàn/，|/石头|shí tou/也|yě/压|yā/不住|bú zhù/它|tā/生长|shēng zhǎng/。|",
                "The soil blocks flames, and rocks cannot stop it from growing.",
                [
                    [
                        "先|xiān/挖|wā/出来|chū lai/再|zài/烧|shāo",
                        "Dig it out first, then burn it",
                        "Luna and Dusky haul the whole root clear and burn it to sparkling ash! Across Pantala, every dragon wakes up free—and sunlight pours in as Swordtail and the stealth team rush to celebrate!",
                        true
                    ],
                    [
                        "先|xiān/烧|shāo/泥土|ní tǔ/再|zài/挖|wā",
                        "Burn the soil first, then dig",
                        "HISS! The damp cavern mud snuffs out your sparks into a puddle of warm clay! Dusky pokes it: 'Well, we accidentally baked a giant mud pie.'",
                        false
                    ],
                    [
                        "用|yòng/大石|dà shí/压住|yā zhù/树根|shù gēn",
                        "Pin the root down under giant boulders",
                        "Rumble—CRACK! The creepy root shoves a boulder aside like a pebble! Luna grabs Dusky's talon: 'No burying it—we have to pull it out!'",
                        false
                    ]
                ]
            ],
            [
                "Weaving the tapestry of hope",
                "🎨",
                "Sunlight floods Pantala! Luna reunites with Swordtail, Blue, Cricket, Sundew, Wren, Sky, and Qibli. To honor Freedom, Luna weaves a giant silk tapestry—which centerpiece completes her vision?",
                "战争|zhàn zhēng/过去|guò qu/了|le/，|/没有|méi yǒu/新|xīn/女王|nǚ wáng/，|/大家|dà jiā/要|yào/一起|yì qǐ/合作|hé zuò/。|",
                "The war is over, there is no single ruler, and everyone wants to work together.",
                [
                    [
                        "织|zhī/龙|lóng/和|hé/人|rén/并肩|bìng jiān/的|de/画面|huà miàn",
                        "Weave dragons and humans standing side by side",
                        "Golden threads shimmer across the tapestry—showing dragons, humans, and Freedom's bright spirit together! Pyrrhia and Pantala cheer for the Flames of Hope!",
                        true
                    ],
                    [
                        "织|zhī/宝剑|bǎo jiàn/和|hé/盾牌|dùn pái/的|de/画面|huà miàn",
                        "Weave a gleaming sword and shield",
                        "Swordtail tilts his head: 'Wait—we just ENDED a war! Why put giant weapons right in the middle? Let's weave what we actually fought for!'",
                        false
                    ],
                    [
                        "织|zhī/金色|jīn sè/王冠|wáng guān/的|de/画面|huà miàn",
                        "Weave a single dragon's golden crown",
                        "Wren laughs from Sky's shoulder: 'A crown? Freedom just escaped one bossy ruler—she'd definitely chuck a pebble at a crown!'",
                        false
                    ]
                ]
            ]
        ]
    }
];
export const normalClues = {
    "dragon": [
        [
            "龙蛋|lóng dàn/想|xiǎng/吃|chī/水果|shuǐ guǒ/，|/它|tā/不|bù/喝水|hē shuǐ/，|/也|yě/不|bù/吃鱼|chī yú/。|",
            "The egg wants fruit. It doesn't want water or fish."
        ],
        [
            "桥|qiáo/只有|zhǐ yǒu/左边|zuǒ biān/和|hé/右边|yòu biān/两条|liǎng tiáo/路|lù/。|/右边|yòu biān/和|hé/水里|shuǐ lǐ/都|dōu/没有|méi yǒu/钥匙|yào shi/。|",
            "The bridge has a left and a right path. The key is neither on the right nor in the water."
        ],
        [
            "我们|wǒ men/只|zhǐ/能|néng/开|kāi/一扇|yí shàn/门|mén/。|/红门|hóng mén/后面|hòu miàn/很|hěn/危险|wēi xiǎn/，|/蓝门|lán mén/后面|hòu miàn/可以|kě yǐ/安全|ān quán/通过|tōng guò/。|",
            "We can open only one door. The red one is dangerous; the blue one is safe."
        ],
        [
            "小龙|xiǎo lóng/说|shuō/：|/我|wǒ/还|hái/没|méi/喝水|hē shuǐ/，|/等|děng/我|wǒ/喝完|hē wán/，|/你们|nǐ men/才能|cái néng/拿|ná/龙蛋|lóng dàn/。|",
            "The dragon says it hasn't drunk yet; only when it finishes can you take the egg."
        ],
        [
            "大路|dà lù/的|de/守卫|shǒu wèi/不让|bú ràng/我们|wǒ men/过去|guò qu/，|/旁边|páng biān/还有|hái yǒu/一条|yì tiáo/没人|méi rén/看守|kān shǒu/的|de/小路|xiǎo lù/。|",
            "Guards won't let us pass on the main road. There is an unguarded small path beside it."
        ],
        [
            "她|tā/刚|gāng/从|cóng/雪山|xuě shān/回来|huí lai/，|/手|shǒu/都|dōu/冻|dòng/了|le/。|/她|tā/需要|xū yào/喝|hē/点|diǎn/能|néng/让|ràng/身体|shēn tǐ/变暖|biàn nuǎn/的|de/东西|dōng xi/。|",
            "She just returned from snowy mountains; her hands are frozen. She needs a drink that warms her body."
        ],
        [
            "三个|sān ge/洞口|dòng kǒu/中|zhōng/，|/左边|zuǒ biān/和|hé/右边|yòu biān/都|dōu/被|bèi/石头|shí tou/堵住|dǔ zhù/了|le/，|/只有|zhǐ yǒu/一个|yí ge/能|néng/过去|guò qu/。|",
            "Of the three tunnels, the left and right are blocked by rocks. Only one is passable."
        ],
        [
            "小龙|xiǎo lóng/被|bèi/关|guān/在|zài/瓶子|píng zi/里|lǐ/，|/瓶子|píng zi/没有|méi yǒu/坏|huài/，|/只|zhǐ/需要|xū yào/让|ràng/它|tā/出来|chū lai/。|",
            "The little dragon is trapped in an intact jar; it just needs to get out."
        ],
        [
            "桌上|zhuō shàng/只有|zhǐ yǒu/红书|hóng shū/和|hé/蓝书|lán shū/。|/地图|dì tú/不在|bú zài/红书|hóng shū/里|lǐ/，|/也|yě/不在|bú zài/桌下|zhuō xià/。|",
            "There are only a red and blue book on the table. The map isn't in the red book or under the table."
        ],
        [
            "两盏|liǎng zhǎn/灯|dēng/中|zhōng/，|/右边|yòu biān/的|de/没有|méi yǒu/油|yóu/，|/左边|zuǒ biān/的|de/还有|hái yǒu/油|yóu/，|/我们|wǒ men/需要|xū yào/光|guāng/。|",
            "Of the two lamps, the right has no oil and the left still has oil. We need light."
        ],
        [
            "小鸟|xiǎo niǎo/拿|ná/灯|dēng/不是|bú shì/为了|wèi le/卖钱|mài qián/，|/是|shì/因为|yīn wèi/晚上|wǎn shang/看不见|kàn bu jiàn/自己|zì jǐ/的|de/家|jiā/。|",
            "It didn't take the lantern to sell it; at night it cannot see its home."
        ],
        [
            "只有|zhǐ yǒu/塔顶|tǎ dǐng/的|de/灯|dēng/能|néng/让|ràng/月亮|yuè liang/变亮|biàn liàng/。|/月亮|yuè liang/变亮|biàn liàng/以后|yǐ hòu/才能|cái néng/吃蛋糕|chī dàn gāo/。|",
            "Only the lamp on the tower can brighten the moon. We can eat cake only after the moon is bright."
        ]
    ],
    "mystery": [
        [
            "门|mén/后面|hòu miàn/和|hé/桌子|zhuō zi/上面|shàng miàn/都|dōu/很|hěn/安静|ān jìng/，|/只有|zhǐ yǒu/桌下|zhuō xià/传来|chuán lái/吃东西|chī dōng xi/的|de/声音|shēng yīn/。|",
            "Behind the door and on the table are quiet; chewing sounds come only from beneath the table."
        ],
        [
            "怪兽|guài shòu/吃|chī/的|de/袜子|wà zi/越多|yuè duō/，|/身体|shēn tǐ/越大|yuè dà/，|/可是|kě shì/一|yí/看到|kàn dào/水|shuǐ/就|jiù/会|huì/逃跑|táo pǎo/。|",
            "The more socks it eats, the bigger it gets. But it runs away as soon as it sees water."
        ],
        [
            "两个|liǎng ge/柜子|guì zi/里|lǐ/，|/大|dà/的|de/只有|zhǐ yǒu/球|qiú/，|/小|xiǎo/的|de/传来|chuán lái/吃东西|chī dōng xi/的|de/声音|shēng yīn/。|",
            "Of the two lockers, the big one contains balls; chewing comes from the small one."
        ],
        [
            "大家|dà jiā/的|de/午饭|wǔ fàn/都|dōu/被|bèi/拿走|ná zǒu/了|le/。|/如果|rú guǒ/怪兽|guài shòu/想|xiǎng/吃|chī/苹果|píng guǒ/，|/它|tā/必须|bì xū/先|xiān/把|bǎ/东西|dōng xi/还给|huán gěi/大家|dà jiā/。|",
            "Everyone's lunches were taken. If the monster wants an apple, it must first return everyone's things."
        ],
        [
            "操场|cāo chǎng/和|hé/教室|jiào shì/没有|méi yǒu/新|xīn/脚印|jiǎo yìn/，|/只有|zhǐ yǒu/做饭|zuò fàn/的|de/地方|dì fang/有|yǒu/奇怪|qí guài/的|de/脚印|jiǎo yìn/。|",
            "There are no new footprints in the playground or classroom. Only the place where food is cooked has strange tracks."
        ],
        [
            "冰箱|bīng xiāng/不想|bù xiǎng/喝|hē/果汁|guǒ zhī/，|/它|tā/想|xiǎng/喝|hē/一种|yì zhǒng/白色|bái sè/的|de/饮料|yǐn liào/，|/是|shì/牛|niú/给|gěi/我们|wǒ men/的|de/。|",
            "The fridge doesn't want juice; it wants a white drink that cows give us."
        ],
        [
            "脚印|jiǎo yìn/不像|bú xiàng/圆形|yuán xíng/，|/也|yě/不像|bú xiàng/方形|fāng xíng/。|/我们|wǒ men/要|yào/找|zhǎo/三个|sān ge/门|mén/中|zhōng/剩下|shèng xià/的|de/那个|nà ge/。|",
            "The footprint is neither round nor square. Find the remaining one of the three doors."
        ],
        [
            "它|tā/闻|wén/了|le/胡椒|hú jiāo/就|jiù/一直|yì zhí/打喷嚏|dǎ pēn tì/，|/现在|xiàn zài/要|yào/用|yòng/干净|gān jìng/的|de/东西|dōng xi/擦|cā/鼻子|bí zi/。|",
            "After smelling pepper it keeps sneezing; now it needs something clean to wipe its nose."
        ],
        [
            "门后|mén hòu/是|shì/扫把|sào bǎ/，|/桌下|zhuō xià/只有|zhǐ yǒu/蜘蛛|zhī zhū/。|/铃|líng/在|zài/放|fàng/盘子|pán zi/的|de/地方|dì fang/。|",
            "A broom is behind the door, only a spider is underneath. The bell is where the plates are kept."
        ],
        [
            "我|wǒ/不想|bù xiǎng/再|zài/每天|měi tiān/发出|fā chū/同样|tóng yàng/的|de/铃声|líng shēng/，|/我|wǒ/希望|xī wàng/大家|dà jiā/听到|tīng dào/我|wǒ/自己|zì jǐ/写|xiě/的|de/歌|gē/。|",
            "I don't want the same bell sound every day; I hope everyone hears the song I wrote."
        ],
        [
            "校长|xiào zhǎng/来|lái/以前|yǐ qián/，|/桌面|zhuō miàn/必须|bì xū/干净|gān jìng/，|/可是|kě shì/现在|xiàn zài/还有|hái yǒu/很多|hěn duō/垃圾|lā jī/。|",
            "Before the principal arrives, the tabletop must be clean, but there is still lots of trash."
        ],
        [
            "表演|biǎo yǎn/结束|jié shù/以后|yǐ hòu/，|/大家|dà jiā/想|xiǎng/用|yòng/两只|liǎng zhī/手|shǒu/发出|fā chū/声音|shēng yīn/来|lái/表示|biǎo shì/喜欢|xǐ huan/。|",
            "After the performance, everyone wants to make a sound with both hands to show appreciation."
        ]
    ],
    "creatures": [
        [
            "会|huì/发|fā/闪电|shǎn diàn/的|de/动物|dòng wù/不是|bú shì/鸟|niǎo/，|/它|tā/有|yǒu/四条腿|sì tiáo tuǐ/，|/尾巴|wěi ba/是|shì/金色|jīn sè/的|de/。|",
            "The lightning creature isn't a bird; it has four legs and a golden tail."
        ],
        [
            "对手|duì shǒu/碰到|pèng dào/水|shuǐ/会|huì/变强|biàn qiáng/，|/碰到|pèng dào/闪电|shǎn diàn/却|què/会|huì/变弱|biàn ruò/。|",
            "The opponent gets stronger with water but weaker with lightning."
        ],
        [
            "它|tā/刚|gāng/打完|dǎ wán/比赛|bǐ sài/，|/现在|xiàn zài/很|hěn/累|lèi/，|/再|zài/跑|pǎo/就|jiù/会|huì/更累|gèng lèi/。|",
            "It just finished a match, is very tired, and running again will make it more tired."
        ],
        [
            "如果|rú guǒ/小鸟|xiǎo niǎo/还|hái/站在|zhàn zài/门边|mén biān/，|/打开|dǎ kāi/门|mén/就|jiù/可能|kě néng/伤到|shāng dào/它|tā/。|/要|yào/等|děng/它|tā/安全|ān quán/。|",
            "Opening the gate could hurt the bird if it is still beside it. Wait until it is safe."
        ],
        [
            "水晶|shuǐ jīng/所在|suǒ zài/的|de/地方|dì fang/比|bǐ/村子|cūn zi/高|gāo/很多|hěn duō/，|/有|yǒu/石头|shí tou/和|hé/雪|xuě/，|/没有|méi yǒu/沙滩|shā tān/。|",
            "The crystal is much higher than the village, with rocks and snow but no beach."
        ],
        [
            "乌龟|wū guī/只|zhǐ/吃|chī/从|cóng/地里|dì lǐ/长|zhǎng/出来|chū lai/的|de/绿色|lǜ sè/食物|shí wù/，|/不|bù/吃|chī/动物|dòng wù/的|de/肉|ròu/。|",
            "The turtle only eats green food grown in the ground, not animal meat."
        ],
        [
            "石头|shí tou/怪|guài/遇到|yù dào/火|huǒ/不会|bú huì/受伤|shòu shāng/，|/反而|fǎn ér/很|hěn/舒服|shū fu/，|/可是|kě shì/遇到|yù dào/水|shuǐ/就|jiù/会|huì/失去|shī qù/力量|lì liàng/。|",
            "Fire doesn't hurt the rock creature; it feels comfortable. Water makes it lose strength."
        ],
        [
            "要|yào/找|zhǎo/的|de/水晶|shuǐ jīng/不是|bú shì/天空|tiān kōng/的|de/颜色|yán sè/，|/也|yě/不是|bú shì/火|huǒ/的|de/颜色|yán sè/，|/而是|ér shì/春天|chūn tiān/树叶|shù yè/的|de/颜色|yán sè/。|",
            "The crystal isn't the color of the sky or fire, but spring leaves."
        ],
        [
            "只有|zhǐ yǒu/名单|míng dān/上|shàng/有|yǒu/名字|míng zi/的|de/队伍|duì wu/才能|cái néng/进入|jìn rù/赛场|sài chǎng/。|/你的|nǐ de/队名|duì míng/还|hái/没|méi/写上|xiě shàng/。|",
            "Only teams on the list can enter the arena. Your team name isn't written yet."
        ],
        [
            "对手|duì shǒu/已经|yǐ jīng/准备|zhǔn bèi/攻击|gōng jī/，|/如果|rú guǒ/现在|xiàn zài/直接|zhí jiē/进攻|jìn gōng/，|/我们|wǒ men/会|huì/受伤|shòu shāng/。|",
            "The opponent is ready to attack. If we attack directly now, we will get hurt."
        ],
        [
            "小龙|xiǎo lóng/的|de/翅膀|chì bǎng/被|bèi/绑住|bǎng zhù/了|le/，|/如果|rú guǒ/现在|xiàn zài/比赛|bǐ sài/，|/对|duì/它|tā/不|bù/公平|gōng píng/。|",
            "Its wings are tied. Competing now would be unfair to it."
        ],
        [
            "虽然|suī rán/比赛|bǐ sài/结束|jié shù/了|le/，|/朋友们|péng you men/没有|méi yǒu/离开|lí kāi/。|/他们|tā men/想|xiǎng/和|hé/你|nǐ/一起|yì qǐ/，|/不想|bù xiǎng/自己|zì jǐ/回家|huí jiā/。|",
            "Although the match is over, your friends have not left. They want to stay with you, not go home alone."
        ]
    ],
    "soccer": [
        [
            "另一个|lìng yí ge/后卫|hòu wèi/已经|yǐ jīng/向前|xiàng qián/进攻|jìn gōng/，|/如果|rú guǒ/你|nǐ/也|yě/上去|shàng qu/，|/球门|qiú mén/前|qián/就|jiù/没有|méi yǒu/后卫|hòu wèi/。|",
            "The other defender has gone forward. If you go too, no defender will remain in front of goal."
        ],
        [
            "前面|qián miàn/的|de/对手|duì shǒu/挡住|dǎng zhù/了|le/你|nǐ/，|/左边|zuǒ biān/也|yě/有人|yǒu rén/防守|fáng shǒu/，|/只有|zhǐ yǒu/右边|yòu biān/的|de/队友|duì yǒu/是|shì/空着|kòng zhe/的|de/。|",
            "An opponent blocks you in front, left is marked too, and only your right teammate is open."
        ],
        [
            "队友|duì yǒu/正在|zhèng zài/边路|biān lù/防守|fáng shǒu/，|/另一名|lìng yì míng/对手|duì shǒu/却|què/跑向|pǎo xiàng/我们|wǒ men/的|de/球门|qiú mén/，|/中间|zhōng jiān/没有|méi yǒu/人|rén/保护|bǎo hù/。|",
            "Your teammate is defending the wing, but another attacker runs toward our goal and nobody covers the middle."
        ],
        [
            "你|nǐ/的|de/射门|shè mén/路线|lù xiàn/被|bèi/挡住|dǎng zhù/了|le/，|/可是|kě shì/旁边|páng biān/的|de/队友|duì yǒu/可以|kě yǐ/直接|zhí jiē/面对|miàn duì/球门|qiú mén/。|",
            "Your shooting lane is blocked, but the nearby teammate has a clear view of goal."
        ],
        [
            "队员|duì yuán/刚|gāng/到|dào/球场|qiú chǎng/，|/身体|shēn tǐ/还|hái/很|hěn/冷|lěng/，|/直接|zhí jiē/比赛|bǐ sài/容易|róng yì/受伤|shòu shāng/。|",
            "The players just arrived, their bodies are still cold, and playing immediately could lead to injury."
        ],
        [
            "你|nǐ/是|shì/最后|zuì hòu/一个|yí ge/后卫|hòu wèi/，|/对手|duì shǒu/速度|sù dù/快|kuài/，|/太早|tài zǎo/抢球|qiǎng qiú/会|huì/被|bèi/过|guò/。|",
            "You're the last defender; the opponent is fast, and tackling too soon could let them beat you."
        ],
        [
            "守门员|shǒu mén yuán/想|xiǎng/传球|chuán qiú/给|gěi/你|nǐ/，|/但是|dàn shì/对手|duì shǒu/离|lí/你|nǐ/太|tài/近|jìn/，|/没有|méi yǒu/安全|ān quán/的|de/路线|lù xiàn/。|",
            "The keeper wants to pass to you, but the opponent is too close and there is no safe lane."
        ],
        [
            "队友|duì yǒu/失误|shī wù/后|hòu/很|hěn/难过|nán guò/，|/如果|rú guǒ/你|nǐ/对|duì/他|tā/发脾气|fā pí qi/，|/他|tā/可能|kě néng/会|huì/更|gèng/紧张|jǐn zhāng/。|",
            "Your teammate is upset after a mistake. If you lose your temper at him, he may become more nervous."
        ],
        [
            "角球|jiǎo qiú/马上|mǎ shàng/要|yào/踢出|tī chū/，|/对手|duì shǒu/最高|zuì gāo/的|de/球员|qiú yuán/站在|zhàn zài/球门|qiú mén/正前方|zhèng qián fāng/，|/还|hái/没人|méi rén/防守|fáng shǒu/。|",
            "A corner is about to be taken. The tallest opponent is right in front of goal and unmarked."
        ],
        [
            "雨后|yǔ hòu/地上|dì shàng/很|hěn/滑|huá/，|/近处|jìn chù/的|de/队友|duì yǒu/没有|méi yǒu/对手|duì shǒu/，|/远处|yuǎn chù/却|què/有|yǒu/很多|hěn duō/人|rén/。|",
            "After rain the ground is slippery. The nearby teammate is open, while far away is crowded."
        ],
        [
            "我们|wǒ men/刚|gāng/丢球|diū qiú/，|/对手|duì shǒu/正在|zhèng zài/向|xiàng/我们的|wǒ men de/球门|qiú mén/跑|pǎo/，|/守门员|shǒu mén yuán/一个人|yí ge rén/面对|miàn duì/进攻|jìn gōng/。|",
            "We just lost the ball. The opponent runs toward our goal, and our keeper faces the attack alone."
        ],
        [
            "两个|liǎng ge/后卫|hòu wèi/挡住|dǎng zhù/你的|nǐ de/射门|shè mén/路线|lù xiàn/，|/可是|kě shì/队友|duì yǒu/在|zài/空位|kòng wèi/上|shàng/，|/而且|ér qiě/离|lí/球门|qiú mén/很近|hěn jìn/。|",
            "Two defenders block your shot. Your teammate is open and close to goal."
        ]
    ],
    "flames_of_hope": [
        [
            "冰雪|bīng xuě/手环|shǒu huán/在|zài/高空|gāo kōng/的|de/冷云|lěng yún/里|lǐ/会|huì/发亮|fā liàng/，|/进了|jìn le/水下|shuǐ xià/也|yě/会|huì/失灵|shī líng/。|",
            "The IceWing wristbands glow in the freezing high clouds and fail underwater."
        ],
        [
            "这座|zhè zuò/海岛|hǎi dǎo/没有|méi yǒu/河|hé/，|/不能|bù néng/藏|cáng/在|zài/水里|shuǐ lǐ/；|/干草|gān cǎo/一|yí/碰|pèng/火花|huǒ huā/就|jiù/会|huì/烧|shāo/起来|qǐ lai/，|/只能|zhǐ néng/靠|kào/伪装|wěi zhuāng/靠近|kào jìn/。|",
            "This island has no river to hide in water; dry grass catches fire from a single spark, so you must rely on camouflage."
        ],
        [
            "太阳|tài yáng/升起|shēng qǐ/以后|yǐ hòu/，|/空中|kōng zhōng/的|de/影子|yǐng zi/会|huì/暴露|bào lù/位置|wèi zhi/；|/每天|měi tiān/清晨|qīng chén/换班|huàn bān/时|shí/，|/蜂翼龙|fēng yì lóng/守卫|shǒu wèi/查|chá/得|de/最|zuì/严|yán/。|",
            "Once the sun rises, shadows in the air reveal our position; at early morning shift change, HiveWing guards patrol most strictly."
        ],
        [
            "洞口|dòng kǒu/的|de/铁锁|tiě suǒ/锈死|xiù sǐ/了|le/，|/里面|lǐ miàn/虽然|suī rán/暗|àn/，|/但|dàn/照亮|zhào liàng/和|hé/粘住|zhān zhù/都|dōu/打不开|dǎ bu kāi/门|mén/，|/必须|bì xū/靠|kào/高温|gāo wēn/熔断|róng duàn/它|tā/。|",
            "The cave's iron lock is rusted solid; lighting it up or sticking to it won't open the door—only high heat can melt through it."
        ],
        [
            "地下|dì xià/村子|cūn zi/种|zhòng/满|mǎn/了|le/食物|shí wù/，|/也|yě/从不|cóng bù/用|yòng/金属|jīn shǔ/买|mǎi/东西|dōng xi/，|/他们|tā men/最|zuì/缺|quē/能|néng/照亮|zhào liàng/山洞|shān dòng/的|de/宝贝|bǎo bèi/。|",
            "The underground village grows plenty of food and never buys things with metal; what they lack most is something to light the caverns."
        ],
        [
            "浓雾|nóng wù/挡住|dǎng zhù/了|le/视线|shì xiàn/，|/根本|gēn běn/看不清|kàn bu qīng/脸|liǎn/；|/地上|dì shàng/的|de/软泥|ruǎn ní/也|yě/盖住|gài zhù/了|le/脚步|jiǎo bù/，|/只能|zhǐ néng/靠|kào/交谈|jiāo tán/判断|pàn duàn/。|",
            "Thick fog blocks your sight so you cannot see his face, and soft mud muffles footsteps—only talking can tell."
        ],
        [
            "这|zhè/片|piàn/藤蔓|téng màn/遇到|yù dào/高温|gāo wēn/会|huì/立刻|lì kè/爆出|bào chū/更多|gèng duō/烟雾|yān wù/，|/地面|dì miàn/和|hé/石壁|shí bì/的|de/震动|zhèn dòng/也|yě/会|huì/唤醒|huàn xǐng/它们|tā men/，|/只能|zhǐ néng/不|bù/出声|chū shēng/飘|piāo/过去|guò qu/。|",
            "These vines burst with extra smoke at high heat, and vibrations on the floor or stone wall wake them—you can only drift past silently."
        ],
        [
            "杜斯基|dù sī jī/提醒|tí xǐng/你|nǐ/：|/这个|zhè ge/坏人|huài rén/每句话|měi jù huà/都|dōu/是|shì/反着|fǎn zhe/说|shuō/的|de/。|/坏人|huài rén/笑着|xiào zhe/说|shuō/：|/金门|jīn mén/和|hé/绿门|lǜ mén/里|lǐ/藏着|cáng zhe/真相|zhēn xiàng/，|/千万|qiān wàn/别|bié/选|xuǎn/银门|yín mén/。|",
            "Dusky reminds you: this villain says the exact opposite every time. The villain grins: 'Gold and green hold the truth—whatever you do, don't pick silver!'"
        ],
        [
            "她|tā/说|shuō/：|/我|wǒ/不要|bú yào/做|zuò/女王|nǚ wáng/，|/也|yě/不想|bù xiǎng/像|xiàng/暴风雨|bào fēng yǔ/一样|yí yàng/吓人|xià rén/，|/我|wǒ/只|zhǐ/想|xiǎng/永远|yǒng yuǎn/不再|bú zài/被|bèi/关住|guān zhù/。|",
            "She says: 'I don't want to be a queen, and I don't want to be scary like a storm—I only want to never be locked up again.'"
        ],
        [
            "顶部|dǐng bù/的|de/花|huā/一|yì/烧|shāo/就|jiù/会|huì/散出|sàn chū/迷雾|mí wù/，|/底部|dǐ bù/的|de/黑皮|hēi pí/像|xiàng/铁|tiě/一样|yí yàng/硬|yìng/，|/只有|zhǐ yǒu/切断|qiē duàn/中间|zhōng jiān/输送|shū sòng/力量|lì liàng/的|de/核心|hé xīn/才|cái/有效|yǒu xiào/。|",
            "Burning the top flowers releases mist, and the bottom black bark is hard as iron; only cutting the central core that carries its power works."
        ],
        [
            "厚厚|hòu hòu/的|de/湿泥土|shī ní tǔ/会|huì/熄灭|xī miè/火焰|huǒ yàn/，|/就算|jiù suàn/搬|bān/大石|dà shí/压住|yā zhù/，|/树根|shù gēn/也|yě/会|huì/顶破|dǐng pò/石头|shí tou/长|zhǎng/出来|chū lai/。|",
            "Thick damp soil puts out fire, and even if you pile boulders on top, the root will crack right through the stone and grow back."
        ],
        [
            "这|zhè/幅|fú/挂毯|guà tǎn/不是|bú shì/为了|wèi le/炫耀|xuàn yào/武器|wǔ qì/，|/也|yě/不是|bú shì/赞美|zàn měi/某|mǒu/一位|yí wèi/统治者|tǒng zhì zhě/，|/而是|ér shì/纪念|jì niàn/两|liǎng/族|zú/终于|zhōng yú/互相|hù xiāng/理解|lǐ jiě/、|/成为|chéng wéi/伙伴|huǒ bàn/。|",
            "This tapestry isn't for showing off weapons or praising one ruler—it honors two peoples finally understanding each other and becoming partners."
        ]
    ]
};
export const chapterRewards = {
    "dragon": [
        "🥚 Moon Egg",
        "🧭 Cloud Compass",
        "🌙 Moon Guardian"
    ],
    "mystery": [
        "📓 Detective Notebook",
        "🔎 Magnifying Glass",
        "🎤 Master Detective"
    ],
    "creatures": [
        "🦊 Thunder Fox",
        "🐢 Moss Turtle",
        "⚡ Storm Fox"
    ],
    "soccer": [
        "🏆 Teamwork Cup",
        "🎽 Captain's Armband",
        "🥇 Mountain League Champion"
    ],
    "flames_of_hope": [
        "✨ Stealth Wristband",
        "🧵 Glowsilk Spool",
        "🔥 Flames of Hope"
    ]
};
export const storyDialogue = {
    "dragon": [
        "Noodle: “An egg that orders breakfast? Is it going to ask for room service?” Spicy: “Don't give it my menu!”",
        "Noodle: “I can fly across, but my wings are currently on lunch break.”",
        "Noodle: “If there's a dragon behind a door, knock first. If there's a chicken, definitely knock.”",
        "Noodle: “I brought a cup! Unfortunately it is my swimming pool.”",
        "Noodle: “Maybe the guards are allergic to dragons. Or to singing eggs.”",
        "Ice dragon: “My official job title is Frozen. It is not supposed to be my personality.”",
        "Noodle: “Three tunnels, one brain. I hope the brain is yours.”",
        "Cloud dragon: “Please don't put me in the fridge. I'm not leftover soup!”",
        "Librarian: “I once read a whole book upside down. It was a book about bats.”",
        "Shadow dragon: “I'm the guardian of darkness. My electricity bill is surprisingly low.”",
        "Noodle: “I have never met a bird who wanted to borrow a whole moon.”",
        "Queen: “The moon needs its light back.” Noodle: “And the cake needs its mouth back. Mine.”"
    ],
    "mystery": [
        "Pip: “My sandwich has been kidnapped! It didn't even leave a goodbye note.”",
        "Pip: “I found the monster's weakness. Or maybe it's just never done laundry.”",
        "Pip: “A locker eating lunch is bad. A locker eating my homework is an excellent invention.”",
        "Lunch monster: “I was just testing the sandwiches for quality. All thirty-seven of them.”",
        "Pip: “A missing bell means no homework, right?” Principal: “Nice try.”",
        "Fridge: “I'm a refrigerator. Why is my breakfast missing? I have ONE job.”",
        "Pip: “My banana ruler says the footprint is approximately one banana long.”",
        "Monster: “ACHOO!” Pip: “There goes my hat. Again.”",
        "Pip: “The spider asked me for a dinner reservation. I don't think we can afford eight seats.”",
        "Pip: “Do you have a secret?” Bell: “Yes! It is a very LOUD secret.”",
        "Cake monster: “I ate the plates because they're round like cookies.” Pip: “That is not a defense.”",
        "Bell: “Thank you, thank you! My next song is called No More Monday Mornings.”"
    ],
    "creatures": [
        "Bird: “Can I join your team?” Trainer: “Let's read the clue first.”",
        "Thunder Fox: “Can I practice my lightning on a toaster?” Trainer: “Absolutely not.”",
        "Fox: “I am ready for my very important medical appointment.”",
        "Bird: “I would like to be rescued with all my feathers, please.”",
        "Fox: “My tail is out of battery.” Trainer: “Your tail is not a remote control.”",
        "Turtle: “I'm a very fast turtle.” Fox: “How fast?” Turtle: “Lunch first.”",
        "Rock creature: “I am rock solid!” Turtle: “That's your only joke, isn't it?”",
        "Fox: “I hope the crystal isn't spicy.” Turtle: “Please stop eating important quest items.”",
        "Referee: “Next team!” Fox: “Can our team name be The Extremely Handsome Foxes?”",
        "Fox: “Do you think they serve sandwiches at halftime?” Turtle: “Focus!”",
        "Dragon: “I can explain the ribbon.” Fox: “Were you wrapping yourself as a birthday present?”",
        "Turtle: “This trophy is surprisingly comfortable.” Fox: “You cannot live in our award.”"
    ],
    "soccer": [
        "Mascot: “I volunteer!” Coach: “You are a banana in a costume.”",
        "Mascot: “I can see an opening!” Coach: “That's the snack bar.”",
        "Keeper: “Hello? Anybody back here?” Mascot: “I brought oranges!”",
        "Coach: “The ball moves faster than you.” Mascot: “Not faster than me at snack time.”",
        "Mascot: “I stretched my peel.” Coach: “Very impressive. Now watch the team.”",
        "Winger: “Bet you can't catch me!” Coach: “We don't need a race; we need good defending.”",
        "Keeper: “Can you get free?” Mascot: “Free tickets? Where?”",
        "Teammate: “Sorry!” Mascot: “I once dropped an entire bowl of oranges. We all make mistakes.”",
        "Keeper: “That striker is tall.” Mascot: “I'm tall too, if I stand on six oranges.”",
        "Mascot: “I packed a raincoat.” Coach: “For yourself?” Mascot: “For my banana.”",
        "Keeper: “Not another one!” Mascot: “I would help, but my shoes are still missing.”",
        "Coach: “Make the team stronger, not just yourself.” Mascot: “Does that mean we share the oranges?”"
    ],
    "flames_of_hope": [
        "Qibli: “Ten secret dragons, one giant ocean, and zero backup plans. My favorite!” Sundew: “My backup plan is yelling at you.”",
        "Wren: “Sky is a great scout—unless he sees a snail.” Sky: “Wait, are there island snails?!”",
        "Cricket: “I timed their flights for three weeks! Watch the gaps.” Moon: “And watch our shadows—Queen Wasp's eyes are everywhere.”",
        "Sundew: “Wait—you can actually melt solid iron with your wrists?” Luna: “Flamesilk isn't just for pretty lanterns!”",
        "Wren: “Axolotl wants to know if you're smart, not scary.” Sky: “Can I trade a snail? Everyone loves snails.”",
        "Dusky: “Wait—you're testing if I'm mind-controlled? Ask me anything! Even my worst weaving project!” Luna: “Smart kid. Stay close.”",
        "Dusky: “If we breathe that smoke, we'll turn into creepy zombies!” Luna: “Deep breath, wings flat—no flapping!”",
        "Lizard: “Wait—you didn't fall for his stupid trap? Nobody ever outsmarts him!” Cottonmouth: “STOP HELPING THEM!”",
        "Luna: “What do you wish for more than anything?” Lizard: “Not power, not storms—just breaking every chain.”",
        "Freedom: “Hit the spot where his power actually flows, Luna! You only get one clean shot!” Luna: “Flamesilk ready—here goes!”",
        "Dusky: “We can't leave even a fingernail of this plant alive!” Luna: “Not on my watch. Help me pull!”",
        "Swordtail: “I missed you so much! Promise you'll weave me looking extra heroic?” Luna: “You, Wren, Sky, Dusky—and Freedom, in the brightest gold.”"
    ]
};
export const readingReasons = {
    "dragon:0": "The egg is hungry, not thirsty, and doesn't eat fish. An apple is food and fruit.",
    "dragon:1": "Not right and not in the water means the remaining place is the left side.",
    "dragon:2": "Both doors are mentioned, but only the blue door is safe.",
    "dragon:3": "以后 and 才 tell you the water must come before the egg.",
    "dragon:4": "The main road is blocked; the unguarded path lets you continue.",
    "dragon:5": "She wants warmth; hot water fits, cold tea and ice water do not.",
    "dragon:6": "也 and 都 say both outer tunnels are blocked. The middle remains.",
    "dragon:7": "The dragon needs a way out, not a tighter lid or a shaking jar.",
    "dragon:8": "The red book has no map, so search the other book.",
    "dragon:9": "Only the left lamp works. Both options mention the same lamps, but the actions differ.",
    "dragon:10": "It needs light at home, not money or more darkness.",
    "dragon:11": "The goal is to restore moonlight, so go to the tower before celebrating.",
    "dragon:4:alt": "One passenger only; the dragon can fly.",
    "dragon:8:alt": "The map is near the moon, not the sun.",
    "mystery:0": "The sound is below the table, so bend down to investigate.",
    "mystery:1": "Water makes it flee; socks make it bigger. The order of the two objects matters.",
    "mystery:2": "The sound is the clue to the hiding place, so investigate the noisy door.",
    "mystery:3": "The condition must be met before the reward.",
    "mystery:4": "Follow the tracks, not the places without them.",
    "mystery:5": "Milk is the white drink; socks aren't a drink.",
    "mystery:6": "The clue rules out round and square. Only the triangle is left.",
    "mystery:7": "A tissue helps its nose; pepper makes sneezing worse.",
    "mystery:8": "The plates and bell are together; the other two places have different objects.",
    "mystery:9": "It wants an audience for its own song, not its usual bell duty.",
    "mystery:10": "The tables need to be clean before the principal arrives.",
    "mystery:11": "Clapping uses both hands to show appreciation.",
    "mystery:4:alt": "A capped container for drinking is a water bottle.",
    "mystery:8:alt": "A cat meows and catches mice.",
    "creatures:0": "Both color and animal shape matter: a yellow four-legged creature.",
    "creatures:1": "Water helps the opponent; lightning weakens it.",
    "creatures:2": "It needs recovery rather than more exercise.",
    "creatures:3": "Safety must come first, before opening the gate.",
    "creatures:4": "High ground, rocks and no sea point to the mountain.",
    "creatures:5": "Leafy vegetables fit its diet; meat and rocks do not.",
    "creatures:6": "Water is the weakness, while fire helps.",
    "creatures:7": "Spring leaves are green, not sky-blue or fire-red.",
    "creatures:8": "Registration is required before the match.",
    "creatures:9": "Protect first so the attack doesn't hurt you.",
    "creatures:10": "Free the dragon before a fair match.",
    "creatures:11": "They want to share the celebration together.",
    "creatures:4:alt": "Wait safely until the boat arrives.",
    "creatures:8:alt": "The sound came from below, so bend down.",
    "soccer:0": "One defender must stay back to cover the goal.",
    "soccer:1": "The free teammate is on the right, not in the blocked directions.",
    "soccer:2": "Cover the central danger first; your teammate is already on the wing.",
    "soccer:3": "The teammate has the clear chance, so pass for their shot.",
    "soccer:4": "Prepare your body before playing.",
    "soccer:5": "Delay the fast attacker, stay between them and goal, and wait for a tackle opportunity.",
    "soccer:6": "Create a passing lane by moving away from your marker.",
    "soccer:7": "Encouragement helps him recover confidence.",
    "soccer:8": "The tall unmarked player in front of goal is the danger.",
    "soccer:9": "A short pass to the open player is safer on slippery ground.",
    "soccer:10": "Our goal is threatened, so recover toward it.",
    "soccer:11": "The teammate has a better chance than you; pass now.",
    "soccer:4:alt": "He already has a ball but needs proper shoes.",
    "soccer:8:alt": "Cover the unseen runner behind your teammate.",
    "flames_of_hope:0": "The wristbands glow in cold high clouds and fail underwater, so skimming low above the waves is the only safe stealth altitude.",
    "flames_of_hope:1": "No rivers rule out swimming, dry grass makes fire dangerous, and sharp-eyed enemies mean camouflage (changing color) wins.",
    "flames_of_hope:2": "Daytime sunlight exposes shadows (ruling out noon and sunrise), and dawn shift change is the strictest patrol, leaving midnight.",
    "flames_of_hope:3": "The rusted iron lock can only be opened by melting it with high heat, so scorching fire-silk is needed instead of light or sticky silk.",
    "flames_of_hope:4": "The village already has food and doesn't use money, but lives in darkness—so a glowing silk lantern is what they truly value.",
    "flames_of_hope:5": "Thick fog blocks checking his eyes and soft mud muffles footsteps, so asking about a personal memory is the only reliable test.",
    "flames_of_hope:6": "Heat triggers toxic smoke and touching stone wakes the vines, so gliding silently while holding your breath avoids both traps.",
    "flames_of_hope:7": "Cottonmouth always says the opposite of the truth: when he claims gold and green are right and silver is wrong, silver is true.",
    "flames_of_hope:8": "She doesn't want to rule (Crown) or be stormy (Thunder); wanting to break free of chains matches 'Freedom' (自由).",
    "flames_of_hope:9": "Burning top flowers scatters pollen and bottom bark is iron-hard, so cutting the energy-carrying middle knot is the weak point.",
    "flames_of_hope:10": "Damp soil puts out fire and boulders can't stop the root from growing back, so you must dig it out before burning it.",
    "flames_of_hope:11": "The tapestry isn't about weapons or one ruler—it celebrates dragons and humans standing side by side as partners in peace.",
    "flames_of_hope:4:alt": "Among one, two, and three knots, the safe route has more than one but is not the most—so two knots.",
    "flames_of_hope:8:alt": "One long beam means retreat and three rapid sparks mean danger/ambush, leaving two short sparks as the regroup signal."
};
export const storyTransitions = {
    "flames_of_hope": [
        "Leaving Pyrrhia behind, Luna and the stealth team launch a daring mission to free Pantala.",
        "Skimming low above the waves kept every wristband invisible—until a mysterious storm island looms right across your flight path.",
        "Pineapple's camouflaged scout cleared the island crossing, bringing the stealth team at last to Pantala's misty coast.",
        "Having slipped past the midnight HiveWing patrols into the Poison Jungle, Sundew leads you to a rusted iron tunnel gate.",
        "Stepping through the iron gate your scorching flamesilk just melted open, warm torchlight beckons deep underground.",
        "Descending into the shadowy Abyss from the tunnels above, Luna gets separated in the mist—and hears a tiny SilkWing crying out.",
        "With Dusky's memory check passed, the two of you hurry deeper into the Abyss—straight into a wall of twisting purple vines.",
        "Having glided silently past the Breath of Evil spores, a sudden silver flash pulls Luna and Dusky into Cottonmouth's Mindspace.",
        "Through the silver door you opened by flipping Cottonmouth's lie, Lizard's hidden memory vault glows brightly ahead.",
        "With Freedom standing beside Luna and the chains cracking, the giant Breath of Evil vine heart rises in the center of the Abyss.",
        "Cottonmouth's Mindspace shatters, snapping Luna awake in the real Abyss—just as one last dark root twitches beneath the mud.",
        "With the final Breath of Evil root burned to ash, Pantala awakens in golden sunlight as Swordtail, Wren, Sky, and the whole team gather around Luna's loom."
    ]
};
