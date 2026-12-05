// Starters 練習 App 的題目資料（模擬考、之後的練習關卡都放這裡）。
// ⚠️ 這個檔案的內容必須是「合法 JSON」（key 要加雙引號、不能有註解、不能有結尾逗號），
//    因為 tools/make_audio.py 會直接讀它來產生聽力音檔。改完可以跑 python3 tools/make_audio.py --check 驗證。
// 欄位說明見 README.md。
window.STARTERS_DATA = {
 "version": 1,
 "colours": {
  "black": "#222222",
  "blue": "#2E6FDE",
  "brown": "#8B5A2B",
  "green": "#2E9E44",
  "grey": "#9E9E9E",
  "pink": "#FF8FC2",
  "purple": "#8E44AD",
  "red": "#E53935",
  "orange": "#FF8C1A",
  "white": "#FFFFFF",
  "yellow": "#FFE033"
 },
 "modules": [
  {
   "id": "letters",
   "zh": "字母名稱聽寫"
  },
  {
   "id": "numbers",
   "zh": "數字 1–20"
  },
  {
   "id": "L1",
   "zh": "聽力 P1 名字連線"
  },
  {
   "id": "L2",
   "zh": "聽力 P2 寫名字／數字"
  },
  {
   "id": "L3",
   "zh": "聽力 P3 聽對話選圖"
  },
  {
   "id": "L4",
   "zh": "聽力 P4 塗顏色"
  },
  {
   "id": "RW1",
   "zh": "讀寫 P1 打勾打叉"
  },
  {
   "id": "RW2",
   "zh": "讀寫 P2 yes / no"
  },
  {
   "id": "RW3",
   "zh": "讀寫 P3 排字母"
  },
  {
   "id": "RW4",
   "zh": "讀寫 P4 短文填空"
  },
  {
   "id": "RW5",
   "zh": "讀寫 P5 看圖故事"
  },
  {
   "id": "speak",
   "zh": "口說問答"
  }
 ],
 "sets": [
  {
   "id": "mockA",
   "title": "模擬考 A（初步檢測）",
   "kind": "mock",
   "papers": {
    "L": {
     "zh": "聽力",
     "en": "Listening",
     "max": 20
    },
    "RW": {
     "zh": "讀寫",
     "en": "Reading & Writing",
     "max": 25,
     "minutes": 20
    },
    "S": {
     "zh": "口說",
     "en": "Speaking",
     "max": 34
    }
   },
   "shields": {
    "L": [
     6,
     10,
     14,
     17
    ],
    "RW": [
     7,
     12,
     17,
     21
    ],
    "S": [
     9,
     16,
     23,
     29
    ]
   },
   "parts": [
    {
     "id": "L1",
     "paper": "L",
     "type": "nameLine",
     "title": "聽力 Part 1",
     "zh": "聽一聽，把名字和圖裡的人連起來。",
     "en": "Listen and draw lines. There is one example.",
     "scene": {
      "w": 800,
      "h": 480,
      "bg": "park",
      "objects": [
       {
        "img": "ride_bike",
        "x": 50,
        "y": 105,
        "w": 160,
        "target": "pBike"
       },
       {
        "img": "walk_dog",
        "x": 320,
        "y": 105,
        "w": 165,
        "target": "pDog"
       },
       {
        "shape": "line",
        "x1": 705,
        "y1": 178,
        "x2": 722,
        "y2": 80,
        "stroke": "#555",
        "sw": 2
       },
       {
        "img": "kite",
        "x": 690,
        "y": 10,
        "w": 80
       },
       {
        "img": "girl1",
        "x": 600,
        "y": 110,
        "w": 170,
        "target": "pKite"
       },
       {
        "img": "boy1",
        "x": 10,
        "y": 290,
        "w": 175,
        "target": "pTom"
       },
       {
        "shape": "ball",
        "cx": 150,
        "cy": 456,
        "r": 16,
        "fill": "#ffffff",
        "pattern": "soccer"
       },
       {
        "img": "boy3",
        "x": 200,
        "y": 290,
        "w": 175,
        "target": "pPhoto"
       },
       {
        "img": "camera",
        "x": 298,
        "y": 350,
        "w": 48
       },
       {
        "img": "man_sit",
        "x": 395,
        "y": 290,
        "w": 175,
        "target": "pBook"
       },
       {
        "img": "book",
        "x": 470,
        "y": 345,
        "w": 55
       },
       {
        "img": "boy2",
        "x": 610,
        "y": 290,
        "w": 175,
        "target": "pIce"
       },
       {
        "img": "ice_cream",
        "x": 690,
        "y": 345,
        "w": 45
       }
      ]
     },
     "names": {
      "top": [
       "Sue",
       "Tom",
       "Anna",
       "Dan"
      ],
      "bottom": [
       "Lucy",
       "Matt",
       "Ben"
      ]
     },
     "example": {
      "name": "Tom",
      "answer": "pTom"
     },
     "items": [
      {
       "n": 1,
       "name": "Lucy",
       "answer": "pBike",
       "zh": "騎車女孩",
       "tags": [
        "name",
        "action"
       ]
      },
      {
       "n": 2,
       "name": "Ben",
       "answer": "pBook",
       "zh": "看書男人",
       "tags": [
        "name",
        "action"
       ]
      },
      {
       "n": 3,
       "name": "Sue",
       "answer": "pDog",
       "zh": "牽狗女人",
       "tags": [
        "name",
        "action"
       ]
      },
      {
       "n": 4,
       "name": "Matt",
       "answer": "pIce",
       "zh": "吃冰男孩",
       "tags": [
        "name",
        "action"
       ]
      },
      {
       "n": 5,
       "name": "Anna",
       "answer": "pKite",
       "zh": "放風箏女孩",
       "tags": [
        "name",
        "action"
       ]
      }
     ],
     "audio": {
      "intro": "Part 1. Look at the picture. Listen and look. There is one example.",
      "gap": 3,
      "afterExample": "Can you see the line? This is an example. Now you listen and draw lines.",
      "segs": [
       {
        "id": "ex",
        "lines": [
         [
          "adult",
          "Look at the boy with the ball."
         ],
         [
          "boy",
          "He's kicking it. That's Tom."
         ],
         [
          "adult",
          "Yes, that's right."
         ]
        ]
       },
       {
        "id": "1",
        "lines": [
         [
          "adult",
          "Who's the girl on the bike?"
         ],
         [
          "boy",
          "Her name's Lucy. She's got a red bike."
         ]
        ]
       },
       {
        "id": "2",
        "lines": [
         [
          "adult",
          "And the man on the chair? He's reading a book."
         ],
         [
          "boy",
          "That's Ben. He loves books."
         ]
        ]
       },
       {
        "id": "3",
        "lines": [
         [
          "adult",
          "Can you see the woman with the dog?"
         ],
         [
          "boy",
          "Yes. That's Sue. Her dog is very small."
         ]
        ]
       },
       {
        "id": "4",
        "lines": [
         [
          "adult",
          "Who's eating an ice cream?"
         ],
         [
          "boy",
          "That boy. His name's Matt."
         ]
        ]
       },
       {
        "id": "5",
        "lines": [
         [
          "adult",
          "And the girl with the kite?"
         ],
         [
          "boy",
          "That's Anna. She's my friend."
         ]
        ]
       }
      ]
     }
    },
    {
     "id": "L2",
     "paper": "L",
     "type": "writeAnswer",
     "title": "聽力 Part 2",
     "zh": "聽一聽，寫下名字或數字。",
     "en": "Read the question. Listen and write a name or a number. There is one example.",
     "example": {
      "q": "How old is Kim?",
      "a": "8"
     },
     "items": [
      {
       "n": 1,
       "q": "What is the name of Kim's dog?",
       "kind": "name",
       "accept": [
        "Sam"
       ],
       "tags": [
        "name",
        "letter"
       ]
      },
      {
       "n": 2,
       "q": "How many fish has Kim got?",
       "kind": "number",
       "accept": [
        "12",
        "twelve"
       ],
       "tags": [
        "number"
       ]
      },
      {
       "n": 3,
       "q": "What is the name of Kim's friend?",
       "kind": "name",
       "accept": [
        "Grace"
       ],
       "tags": [
        "name",
        "letter"
       ]
      },
      {
       "n": 4,
       "q": "How old is Kim's brother?",
       "kind": "number",
       "accept": [
        "15",
        "fifteen"
       ],
       "tags": [
        "number"
       ]
      },
      {
       "n": 5,
       "q": "How many books are in Kim's bag?",
       "kind": "number",
       "accept": [
        "7",
        "seven"
       ],
       "tags": [
        "number"
       ]
      }
     ],
     "audio": {
      "intro": "Part 2. Read the question. Listen and write a name or a number. There is one example.",
      "gap": 5,
      "afterExample": "Can you see the answer? Now you listen and write.",
      "segs": [
       {
        "id": "ex",
        "lines": [
         [
          "adult",
          "Hello. What's your name?"
         ],
         [
          "kim",
          "I'm Kim."
         ],
         [
          "adult",
          "How old are you, Kim?"
         ],
         [
          "kim",
          "I'm eight."
         ]
        ]
       },
       {
        "id": "1",
        "say": "One.",
        "lines": [
         [
          "adult",
          "Have you got a pet?"
         ],
         [
          "kim",
          "Yes, I've got a dog. His name's Sam."
         ],
         [
          "adult",
          "How do you spell that?"
         ],
         [
          "kim",
          "S-A-M.",
          "S. A. M."
         ]
        ]
       },
       {
        "id": "2",
        "say": "Two.",
        "lines": [
         [
          "adult",
          "Have you got a fish?"
         ],
         [
          "kim",
          "Yes! I've got twelve fish."
         ],
         [
          "adult",
          "Twelve?"
         ],
         [
          "kim",
          "Yes, twelve."
         ]
        ]
       },
       {
        "id": "3",
        "say": "Three.",
        "lines": [
         [
          "adult",
          "Who's your friend?"
         ],
         [
          "kim",
          "Her name's Grace."
         ],
         [
          "adult",
          "How do you spell Grace?"
         ],
         [
          "kim",
          "G-R-A-C-E.",
          "G. R. A. C. E."
         ]
        ]
       },
       {
        "id": "4",
        "say": "Four.",
        "lines": [
         [
          "adult",
          "Have you got a brother?"
         ],
         [
          "kim",
          "Yes. He's fifteen."
         ],
         [
          "adult",
          "Fifteen? Wow!"
         ]
        ]
       },
       {
        "id": "5",
        "say": "Five.",
        "lines": [
         [
          "adult",
          "What's in your bag?"
         ],
         [
          "kim",
          "Books! I've got seven books in my bag."
         ]
        ]
       }
      ]
     }
    },
    {
     "id": "L3",
     "paper": "L",
     "type": "pick3",
     "title": "聽力 Part 3",
     "zh": "聽一聽，選出對的圖（A、B 或 C）。",
     "en": "Listen and tick the box. There is one example.",
     "example": {
      "q": "What is Alex eating?",
      "opts": [
       {
        "img": "burger"
       },
       {
        "img": "sausage"
       },
       {
        "img": "apple"
       }
      ],
      "answer": "B"
     },
     "items": [
      {
       "n": 1,
       "q": "Where is Bill's cat?",
       "opts": [
        {
         "scene": {
          "w": 200,
          "h": 200,
          "objects": [
           {
            "img": "bed",
            "x": 10,
            "y": 40,
            "w": 180
           },
           {
            "img": "cat",
            "x": 58,
            "y": 22,
            "w": 90
           }
          ]
         }
        },
        {
         "scene": {
          "w": 200,
          "h": 200,
          "objects": [
           {
            "img": "chair",
            "x": 20,
            "y": 0,
            "w": 180
           },
           {
            "img": "cat",
            "x": 58,
            "y": 112,
            "w": 85
           }
          ]
         }
        },
        {
         "scene": {
          "w": 200,
          "h": 200,
          "objects": [
           {
            "shape": "openbox",
            "x": 40,
            "y": 100,
            "w": 105,
            "h": 85,
            "part": "back"
           },
           {
            "img": "cat",
            "x": 48,
            "y": 44,
            "w": 110
           },
           {
            "shape": "openbox",
            "x": 40,
            "y": 100,
            "w": 105,
            "h": 85,
            "part": "front"
           }
          ]
         }
        }
       ],
       "answer": "C",
       "zh": [
        "床上",
        "椅子下",
        "箱子裡"
       ],
       "tags": [
        "prep",
        "trap"
       ]
      },
      {
       "n": 2,
       "q": "What is May's favourite toy?",
       "opts": [
        {
         "img": "robot"
        },
        {
         "img": "doll"
        },
        {
         "img": "kite"
        }
       ],
       "answer": "A",
       "zh": [
        "機器人",
        "娃娃",
        "風箏"
       ],
       "tags": [
        "vocab",
        "trap"
       ]
      },
      {
       "n": 3,
       "q": "What is Nick's mum doing?",
       "opts": [
        {
         "img": "sing"
        },
        {
         "img": "paint"
        },
        {
         "img": "watch_tv"
        }
       ],
       "answer": "B",
       "zh": [
        "唱歌",
        "畫畫",
        "看電視"
       ],
       "tags": [
        "action",
        "trap"
       ]
      },
      {
       "n": 4,
       "q": "Which is Pat's bag?",
       "opts": [
        {
         "scene": {
          "w": 200,
          "h": 200,
          "objects": [
           {
            "shape": "bag",
            "x": 100,
            "y": 105,
            "s": 1.6,
            "fill": "#E53935"
           }
          ]
         }
        },
        {
         "scene": {
          "w": 200,
          "h": 200,
          "objects": [
           {
            "shape": "bag",
            "x": 100,
            "y": 125,
            "s": 0.85,
            "fill": "#1E3FA8"
           }
          ]
         }
        },
        {
         "scene": {
          "w": 200,
          "h": 200,
          "objects": [
           {
            "shape": "bag",
            "x": 100,
            "y": 125,
            "s": 0.85,
            "fill": "#E53935"
           }
          ]
         }
        }
       ],
       "answer": "C",
       "zh": [
        "大紅包",
        "小藍包",
        "小紅包"
       ],
       "tags": [
        "colour",
        "trap"
       ]
      },
      {
       "n": 5,
       "q": "What can Eva do?",
       "opts": [
        {
         "img": "swim"
        },
        {
         "img": "ride_bike"
        },
        {
         "img": "guitar"
        }
       ],
       "answer": "C",
       "zh": [
        "游泳",
        "騎腳踏車",
        "彈吉他"
       ],
       "tags": [
        "action",
        "trap"
       ]
      }
     ],
     "audio": {
      "intro": "Part 3. Look at the pictures. Listen and look. There is one example.",
      "gap": 3,
      "afterExample": "Can you see the tick? Now you listen and tick the box.",
      "segs": [
       {
        "id": "ex",
        "say": "What is Alex eating?",
        "lines": [
         [
          "adult",
          "What are you eating, Alex? Is that a burger?"
         ],
         [
          "boy",
          "No, it's a sausage. I love sausages!"
         ]
        ]
       },
       {
        "id": "1",
        "say": "One. Where is Bill's cat?",
        "lines": [
         [
          "adult",
          "Where's your cat, Bill? Is he on your bed?"
         ],
         [
          "boy",
          "No. Look! He's in the box."
         ]
        ]
       },
       {
        "id": "2",
        "say": "Two. What is May's favourite toy?",
        "lines": [
         [
          "girl",
          "This is my favourite toy."
         ],
         [
          "adult",
          "Is it a doll, May?"
         ],
         [
          "girl",
          "No, it's my robot. It can walk!"
         ]
        ]
       },
       {
        "id": "3",
        "say": "Three. What is Nick's mum doing?",
        "lines": [
         [
          "adult",
          "Is your mum watching TV, Nick?"
         ],
         [
          "boy",
          "No, she isn't. She's painting a picture of our garden."
         ]
        ]
       },
       {
        "id": "4",
        "say": "Four. Which is Pat's bag?",
        "lines": [
         [
          "adult",
          "Is this your bag, Pat? The big red one?"
         ],
         [
          "boy",
          "No, my bag is small. It's red too."
         ]
        ]
       },
       {
        "id": "5",
        "say": "Five. What can Eva do?",
        "lines": [
         [
          "adult",
          "Can you swim, Eva?"
         ],
         [
          "girl",
          "No, I can't. And I can't ride a bike. But I can play the guitar!"
         ]
        ]
       }
      ]
     },
     "zhPrint": "聽一聽，在對的圖下面的格子打 ✓。"
    },
    {
     "id": "L4",
     "paper": "L",
     "type": "colour",
     "title": "聽力 Part 4",
     "zh": "聽一聽，幫球塗上對的顏色。",
     "en": "Listen and colour. There is one example.",
     "scene": {
      "w": 800,
      "h": 480,
      "bg": "room",
      "objects": [
       {
        "img": "door",
        "x": -20,
        "y": 85,
        "w": 250
       },
       {
        "shape": "ball",
        "id": "b5",
        "cx": 185,
        "cy": 318,
        "r": 18
       },
       {
        "shape": "ball",
        "id": "b4",
        "cx": 330,
        "cy": 192,
        "r": 18
       },
       {
        "img": "sofa",
        "x": 215,
        "y": 128,
        "w": 260
       },
       {
        "shape": "rect",
        "x": 535,
        "y": 245,
        "w": 150,
        "h": 80,
        "fill": "#A0703C",
        "stroke": "#5c3d1e"
       },
       {
        "img": "tv",
        "x": 520,
        "y": 95,
        "w": 180
       },
       {
        "shape": "ball",
        "id": "b6",
        "cx": 625,
        "cy": 346,
        "r": 18
       },
       {
        "img": "chair",
        "x": 15,
        "y": 290,
        "w": 180
       },
       {
        "shape": "ball",
        "id": "b1",
        "cx": 105,
        "cy": 452,
        "r": 15
       },
       {
        "img": "table",
        "x": 225,
        "y": 300,
        "w": 200
       },
       {
        "shape": "ball",
        "id": "b2",
        "cx": 325,
        "cy": 318,
        "r": 17
       },
       {
        "shape": "openbox",
        "x": 455,
        "y": 362,
        "w": 100,
        "h": 90,
        "part": "back"
       },
       {
        "shape": "ball",
        "id": "b3",
        "cx": 520,
        "cy": 354,
        "r": 18
       },
       {
        "shape": "openbox",
        "x": 455,
        "y": 362,
        "w": 100,
        "h": 90,
        "part": "front"
       },
       {
        "img": "dog",
        "x": 590,
        "y": 300,
        "w": 200
       },
       {
        "shape": "ball",
        "id": "b7",
        "cx": 779,
        "cy": 372,
        "r": 13
       }
      ]
     },
     "example": {
      "ball": "b1",
      "answer": "blue"
     },
     "items": [
      {
       "n": 1,
       "ball": "b2",
       "answer": "red",
       "zh": "桌上",
       "tags": [
        "colour",
        "prep"
       ]
      },
      {
       "n": 2,
       "ball": "b3",
       "answer": "green",
       "zh": "箱子裡",
       "tags": [
        "colour",
        "prep"
       ]
      },
      {
       "n": 3,
       "ball": "b4",
       "answer": "yellow",
       "zh": "沙發後面",
       "tags": [
        "colour",
        "prep"
       ]
      },
      {
       "n": 4,
       "ball": "b7",
       "answer": "orange",
       "zh": "狗嘴裡",
       "tags": [
        "colour",
        "prep"
       ]
      },
      {
       "n": 5,
       "ball": "b5",
       "answer": "pink",
       "zh": "門旁邊",
       "tags": [
        "colour",
        "prep"
       ]
      }
     ],
     "spare": [
      "b6"
     ],
     "audio": {
      "intro": "Part 4. Look at the picture. Listen and look. There is one example.",
      "gap": 5,
      "afterExample": "Can you see the blue ball? This is an example. Now you listen and colour.",
      "segs": [
       {
        "id": "ex",
        "lines": [
         [
          "adult",
          "Look at the ball under the chair."
         ],
         [
          "boy",
          "Can I colour it blue?"
         ],
         [
          "adult",
          "Yes, blue. Good."
         ]
        ]
       },
       {
        "id": "1",
        "lines": [
         [
          "adult",
          "Now find the ball on the table. Colour it red."
         ],
         [
          "boy",
          "Red. OK."
         ]
        ]
       },
       {
        "id": "2",
        "lines": [
         [
          "boy",
          "There's a ball in the box."
         ],
         [
          "adult",
          "Yes. Colour that one green."
         ]
        ]
       },
       {
        "id": "3",
        "lines": [
         [
          "adult",
          "Can you see the ball behind the sofa?"
         ],
         [
          "boy",
          "Yes, I can."
         ],
         [
          "adult",
          "Colour it yellow, please."
         ]
        ]
       },
       {
        "id": "4",
        "lines": [
         [
          "boy",
          "What about the ball in the dog's mouth?"
         ],
         [
          "adult",
          "Make it orange."
         ],
         [
          "boy",
          "OK. An orange ball!"
         ]
        ]
       },
       {
        "id": "5",
        "lines": [
         [
          "adult",
          "And now the ball next to the door. Colour it pink."
         ],
         [
          "boy",
          "Pink? I love pink!"
         ]
        ]
       }
      ]
     },
     "zhPrint": "聽一聽，用蠟筆幫球塗上對的顏色。"
    },
    {
     "id": "RW1",
     "paper": "RW",
     "type": "tickCross",
     "title": "讀寫 Part 1",
     "zh": "看圖讀句子：對的按 ✓，錯的按 ✗。",
     "en": "Look and read. Put a tick or a cross. There are two examples.",
     "examples": [
      {
       "pic": {
        "img": "crocodile"
       },
       "text": "This is a crocodile.",
       "answer": true
      },
      {
       "pic": {
        "img": "socks"
       },
       "text": "These are shoes.",
       "answer": false
      }
     ],
     "items": [
      {
       "n": 1,
       "pic": {
        "img": "giraffe"
       },
       "text": "This is a giraffe.",
       "answer": true,
       "tags": [
        "vocab"
       ]
      },
      {
       "n": 2,
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "pear",
           "x": 5,
           "y": 30,
           "w": 95
          },
          {
           "img": "pear",
           "x": 55,
           "y": 65,
           "w": 95
          },
          {
           "img": "pear",
           "x": 105,
           "y": 30,
           "w": 95
          }
         ]
        }
       },
       "text": "These are apples.",
       "answer": false,
       "tags": [
        "plural"
       ]
      },
      {
       "n": 3,
       "pic": {
        "img": "clock"
       },
       "text": "This is a clock.",
       "answer": true,
       "tags": [
        "vocab"
       ]
      },
      {
       "n": 4,
       "pic": {
        "img": "trousers"
       },
       "text": "This is a skirt.",
       "answer": false,
       "tags": [
        "vocab"
       ]
      },
      {
       "n": 5,
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "pencil",
           "x": 10,
           "y": 15,
           "w": 150
          },
          {
           "img": "pencil",
           "x": 45,
           "y": 40,
           "w": 150
          }
         ]
        }
       },
       "text": "These are pencils.",
       "answer": true,
       "tags": [
        "plural"
       ]
      }
     ],
     "zhPrint": "看圖讀句子：對的打 ✓，錯的打 ✗。"
    },
    {
     "id": "RW2",
     "paper": "RW",
     "type": "yesNo",
     "title": "讀寫 Part 2",
     "zh": "看大圖讀句子：對的選 yes，錯的選 no。",
     "en": "Look and read. Write yes or no.",
     "scene": {
      "w": 800,
      "h": 480,
      "bg": "kitchen",
      "objects": [
       {
        "img": "fridge",
        "x": -40,
        "y": 120,
        "w": 220
       },
       {
        "shape": "rect",
        "x": 160,
        "y": 200,
        "w": 300,
        "h": 130,
        "fill": "#D9C7A7",
        "stroke": "#8a7556"
       },
       {
        "shape": "rect",
        "x": 155,
        "y": 190,
        "w": 310,
        "h": 14,
        "fill": "#B89B6E",
        "stroke": "#8a7556"
       },
       {
        "img": "window",
        "x": 215,
        "y": 10,
        "w": 170
       },
       {
        "img": "cat",
        "x": 135,
        "y": 125,
        "w": 90
       },
       {
        "img": "cat",
        "x": 380,
        "y": 125,
        "w": 90
       },
       {
        "shape": "sleepdog",
        "x": 25,
        "y": 392,
        "s": 1
       },
       {
        "img": "woman",
        "x": 420,
        "y": 125,
        "w": 230
       },
       {
        "img": "cake",
        "x": 530,
        "y": 226,
        "w": 80
       },
       {
        "img": "table",
        "x": 470,
        "y": 250,
        "w": 240
       },
       {
        "shape": "mixbowl",
        "x": 500,
        "y": 262,
        "s": 0.75
       },
       {
        "img": "egg",
        "x": 610,
        "y": 262,
        "w": 36
       },
       {
        "img": "egg",
        "x": 642,
        "y": 262,
        "w": 36
       },
       {
        "img": "egg",
        "x": 674,
        "y": 262,
        "w": 36
       },
       {
        "img": "man",
        "x": 150,
        "y": 185,
        "w": 220
       },
       {
        "img": "juice",
        "x": 272,
        "y": 205,
        "w": 42
       },
       {
        "img": "girl_sit",
        "x": 620,
        "y": 250,
        "w": 190,
        "flip": true
       },
       {
        "img": "banana",
        "x": 650,
        "y": 300,
        "w": 45
       }
      ]
     },
     "examples": [
      {
       "text": "The girl is eating a banana.",
       "answer": "yes"
      },
      {
       "text": "There are four eggs on the table.",
       "answer": "no"
      }
     ],
     "items": [
      {
       "n": 1,
       "text": "The woman is making a cake.",
       "answer": "yes",
       "tags": [
        "action"
       ]
      },
      {
       "n": 2,
       "text": "The man is drinking milk.",
       "answer": "no",
       "tags": [
        "action"
       ]
      },
      {
       "n": 3,
       "text": "There are two cats next to the window.",
       "answer": "yes",
       "tags": [
        "number",
        "prep"
       ]
      },
      {
       "n": 4,
       "text": "The dog is sleeping.",
       "answer": "yes",
       "tags": [
        "action"
       ]
      },
      {
       "n": 5,
       "text": "The girl is standing.",
       "answer": "no",
       "tags": [
        "action"
       ]
      }
     ],
     "zhPrint": "看大圖讀句子：對的寫 yes，錯的寫 no。"
    },
    {
     "id": "RW3",
     "paper": "RW",
     "type": "letters",
     "title": "讀寫 Part 3",
     "zh": "看圖，用給的字母拼出單字。",
     "en": "Look at the pictures. Look at the letters. Write the words.",
     "example": {
      "pic": {
       "img": "cat"
      },
      "letters": [
       "t",
       "a",
       "c"
      ],
      "answer": "cat"
     },
     "items": [
      {
       "n": 1,
       "pic": {
        "img": "goat"
       },
       "letters": [
        "o",
        "t",
        "g",
        "a"
       ],
       "answer": "goat",
       "tags": []
      },
      {
       "n": 2,
       "pic": {
        "img": "snake"
       },
       "letters": [
        "k",
        "e",
        "s",
        "a",
        "n"
       ],
       "answer": "snake",
       "tags": []
      },
      {
       "n": 3,
       "pic": {
        "img": "frog"
       },
       "letters": [
        "g",
        "r",
        "o",
        "f"
       ],
       "answer": "frog",
       "tags": []
      },
      {
       "n": 4,
       "pic": {
        "img": "tiger"
       },
       "letters": [
        "g",
        "i",
        "e",
        "r",
        "t"
       ],
       "answer": "tiger",
       "tags": []
      },
      {
       "n": 5,
       "pic": {
        "img": "hippo"
       },
       "letters": [
        "o",
        "p",
        "i",
        "h",
        "p"
       ],
       "answer": "hippo",
       "tags": []
      }
     ],
     "zhPrint": "看圖，用給的字母拼出單字，寫在線上。"
    },
    {
     "id": "RW4",
     "paper": "RW",
     "type": "cloze",
     "title": "讀寫 Part 4",
     "zh": "讀短文，從框框裡選字填進空格（要拼對）。",
     "en": "Read this. Choose a word from the box. Write the correct word next to numbers 1–5. There is one example.",
     "heading": "Monkeys",
     "box": [
      {
       "w": "tree",
       "pic": {
        "img": "tree"
       }
      },
      {
       "w": "hands",
       "pic": {
        "img": "hands"
       }
      },
      {
       "w": "sea",
       "pic": {
        "img": "sea"
       }
      },
      {
       "w": "tail",
       "pic": {
        "img": "tail"
       }
      },
      {
       "w": "bananas",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "banana",
           "x": 20,
           "y": 40,
           "w": 120
          },
          {
           "img": "banana",
           "x": 60,
           "y": 60,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "chair",
       "pic": {
        "img": "chair"
       }
      },
      {
       "w": "zoo",
       "pic": {
        "img": "zoo"
       }
      },
      {
       "w": "bread",
       "pic": {
        "img": "bread"
       }
      },
      {
       "w": "friends",
       "pic": {
        "img": "friends"
       }
      }
     ],
     "text": [
      "I am a monkey. I live in a big {ex}.",
      "I have got two long arms and two {1}. I can hold things with them.",
      "I have got a long {2} too.",
      "I love eating {3}. They are yellow!",
      "Some people see me in the {4}.",
      "I like jumping and playing with my {5}."
     ],
     "example": {
      "answer": "tree"
     },
     "items": [
      {
       "n": 1,
       "answer": "hands",
       "tags": [
        "plural"
       ]
      },
      {
       "n": 2,
       "answer": "tail",
       "tags": []
      },
      {
       "n": 3,
       "answer": "bananas",
       "tags": [
        "plural"
       ]
      },
      {
       "n": 4,
       "answer": "zoo",
       "tags": []
      },
      {
       "n": 5,
       "answer": "friends",
       "tags": [
        "plural"
       ]
      }
     ],
     "zhPrint": "讀短文，從框框裡選字抄到空格上（要拼對）。"
    },
    {
     "id": "RW5",
     "paper": "RW",
     "type": "story",
     "title": "讀寫 Part 5",
     "zh": "看三張圖，每題寫一個英文字回答。",
     "en": "Look at the pictures and read the questions. Write one-word answers.",
     "panels": [
      {
       "w": 400,
       "h": 300,
       "bg": "beach",
       "objects": [
        {
         "img": "man",
         "x": 20,
         "y": 40,
         "w": 230
        },
        {
         "img": "girl1",
         "x": 160,
         "y": 100,
         "w": 190
        },
        {
         "shape": "ball",
         "cx": 300,
         "cy": 205,
         "r": 20,
         "fill": "#E53935"
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "beach",
       "objects": [
        {
         "img": "girl1",
         "x": 10,
         "y": 100,
         "w": 190
        },
        {
         "img": "dog",
         "x": 170,
         "y": 120,
         "w": 210
        },
        {
         "shape": "ball",
         "cx": 363,
         "cy": 172,
         "r": 16,
         "fill": "#E53935"
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "beach",
       "objects": [
        {
         "img": "girl1",
         "x": 50,
         "y": 80,
         "w": 210
        },
        {
         "img": "dog",
         "x": 200,
         "y": 140,
         "w": 170,
         "flip": true
        },
        {
         "shape": "ball",
         "cx": 180,
         "cy": 272,
         "r": 16,
         "fill": "#E53935"
        }
       ]
      }
     ],
     "example": {
      "panel": 1,
      "q": "Where are Lucy and her dad?",
      "pre": "at the",
      "a": "beach"
     },
     "items": [
      {
       "n": 1,
       "panel": 1,
       "q": "What has Lucy got?",
       "pre": "a",
       "accept": [
        "ball"
       ],
       "tags": [
        "wh"
       ]
      },
      {
       "n": 2,
       "panel": 1,
       "q": "What colour is it?",
       "pre": "",
       "accept": [
        "red"
       ],
       "tags": [
        "wh",
        "colour"
       ]
      },
      {
       "n": 3,
       "panel": 2,
       "q": "Which animal runs with the ball?",
       "pre": "a",
       "accept": [
        "dog"
       ],
       "tags": [
        "wh"
       ]
      },
      {
       "n": 4,
       "panel": 3,
       "q": "Where does the dog put the ball?",
       "pre": "next to Lucy's",
       "accept": [
        "feet",
        "foot"
       ],
       "tags": [
        "wh",
        "plural"
       ]
      },
      {
       "n": 5,
       "panel": 3,
       "q": "Is Lucy happy or sad now?",
       "pre": "",
       "accept": [
        "happy"
       ],
       "tags": [
        "wh"
       ]
      }
     ]
    },
    {
     "id": "S",
     "paper": "S",
     "type": "speaking",
     "title": "口說 Speaking",
     "zh": "老師當考官，一題一題問，按分數。",
     "en": "",
     "scene": {
      "w": 800,
      "h": 480,
      "bg": "garden",
      "objects": [
       {
        "img": "tree",
        "x": 0,
        "y": 20,
        "w": 320
       },
       {
        "img": "dog",
        "x": 85,
        "y": 190,
        "w": 150
       },
       {
        "img": "table",
        "x": 330,
        "y": 190,
        "w": 210
       },
       {
        "img": "cake",
        "x": 398,
        "y": 172,
        "w": 78
       },
       {
        "img": "girl_draw",
        "x": 440,
        "y": 232,
        "w": 205
       },
       {
        "img": "boy1",
        "x": 625,
        "y": 245,
        "w": 180
       },
       {
        "shape": "ball",
        "cx": 762,
        "cy": 400,
        "r": 17,
        "fill": "#E53935"
       },
       {
        "shape": "line",
        "x1": 722,
        "y1": 412,
        "x2": 738,
        "y2": 408,
        "stroke": "#555",
        "sw": 3
       },
       {
        "shape": "line",
        "x1": 720,
        "y1": 398,
        "x2": 736,
        "y2": 392,
        "stroke": "#555",
        "sw": 3
       },
       {
        "shape": "line",
        "x1": 724,
        "y1": 426,
        "x2": 740,
        "y2": 424,
        "stroke": "#555",
        "sw": 3
       }
      ]
     },
     "cards": [
      {
       "w": "shell",
       "pic": {
        "img": "shell"
       }
      },
      {
       "w": "apple",
       "pic": {
        "img": "apple"
       }
      },
      {
       "w": "hat",
       "pic": {
        "img": "hat"
       }
      },
      {
       "w": "cat",
       "pic": {
        "img": "cat"
       }
      }
     ],
     "sections": [
      {
       "id": "S0",
       "title": "開場（不計分）",
       "lines": [
        {
         "say": "Hello. What's your name?",
         "expect": "說出名字",
         "scored": false
        }
       ]
      },
      {
       "id": "S1",
       "title": "Part 1 指圖・放小卡",
       "lines": [
        {
         "n": 1,
         "say": "Where's the tree?",
         "expect": "用手指",
         "tags": [
          "prep"
         ]
        },
        {
         "n": 2,
         "say": "Where's the dog?",
         "expect": "用手指",
         "tags": [
          "prep"
         ]
        },
        {
         "n": 3,
         "say": "Where's the cake?",
         "expect": "用手指",
         "tags": [
          "prep"
         ]
        },
        {
         "n": 4,
         "say": "Put the shell under the tree.",
         "expect": "把貝殼卡放到樹下",
         "tags": [
          "prep"
         ]
        },
        {
         "n": 5,
         "say": "Put the apple on the table.",
         "expect": "把蘋果卡放到桌上",
         "tags": [
          "prep"
         ]
        }
       ]
      },
      {
       "id": "S2",
       "title": "Part 2 問大圖",
       "lines": [
        {
         "n": 6,
         "say": "What's this? (指蛋糕)",
         "expect": "cake",
         "tags": [
          "vocab"
         ]
        },
        {
         "n": 7,
         "say": "What colour is the ball?",
         "expect": "red",
         "tags": [
          "colour"
         ]
        },
        {
         "n": 8,
         "say": "How many children are there?",
         "expect": "two",
         "tags": [
          "number"
         ]
        },
        {
         "n": 9,
         "say": "What's the girl doing?",
         "expect": "drawing（painting 也可）",
         "tags": [
          "action"
         ]
        },
        {
         "n": 10,
         "say": "Tell me about the dog.",
         "expect": "It's brown. / It's under the tree.（說出一句就給分）",
         "tags": [
          "wh"
         ]
        }
       ]
      },
      {
       "id": "S3",
       "title": "Part 3 小卡",
       "lines": [
        {
         "n": 11,
         "say": "What's this? (拿貝殼卡)",
         "expect": "shell",
         "tags": [
          "vocab"
         ]
        },
        {
         "n": 12,
         "say": "Have you got a cat?",
         "expect": "Yes, I have. / No, I haven't.",
         "tags": [
          "wh"
         ]
        },
        {
         "n": 13,
         "say": "What's your favourite fruit?",
         "expect": "任一水果",
         "tags": [
          "wh"
         ]
        }
       ]
      },
      {
       "id": "S4",
       "title": "Part 4 個人問題",
       "lines": [
        {
         "n": 14,
         "say": "How old are you?",
         "expect": "數字",
         "tags": [
          "number"
         ]
        },
        {
         "n": 15,
         "say": "Who's your friend?",
         "expect": "名字",
         "tags": [
          "name",
          "wh"
         ]
        },
        {
         "n": 16,
         "say": "What's your favourite colour?",
         "expect": "顏色",
         "tags": [
          "colour"
         ]
        },
        {
         "n": 17,
         "say": "Can you swim?",
         "expect": "Yes, I can. / No, I can't.",
         "tags": [
          "wh"
         ]
        }
       ]
      },
      {
       "id": "S5",
       "title": "結束（不計分）",
       "lines": [
        {
         "say": "Thank you. Goodbye.",
         "expect": "Goodbye.（觀察會不會回）",
         "scored": false
        }
       ]
      }
     ]
    }
   ]
  }
 ],
 "practice": {
  "RW3": {
   "title": "拼字練功",
   "sub": "讀寫 Part 3：聽聲音 → 拼出單字",
   "levels": [
    {
     "n": 1,
     "zh": "音塊拼",
     "desc": "聽單字，把「音塊」照順序排好"
    },
    {
     "n": 2,
     "zh": "字母拼",
     "desc": "一個一個字母拼，可以按 🔊 聽（會記成提示）"
    },
    {
     "n": 3,
     "zh": "考試模式",
     "desc": "跟考卷一樣：看圖排字母，沒有聲音"
    }
   ],
   "patterns": {
    "oa": {
     "label": "oa",
     "hint": "oa 兩個字母黏在一起，只唸一個音「歐」：g-oa-t、b-oa-t"
    },
    "ee": {
     "label": "ee",
     "hint": "ee 兩個 e 黏在一起，唸長長的「衣」：sh-ee-p、f-ee-t"
    },
    "ea": {
     "label": "ea",
     "hint": "ea 黏在一起，常常唸長長的「衣」（s-ea、m-ea-t）；bread 的 ea 唸短短的「ㄝ」"
    },
    "ai": {
     "label": "ai",
     "hint": "ai 黏在一起，唸「ㄟ」：t-r-ai-n"
    },
    "oo": {
     "label": "oo",
     "hint": "oo 黏在一起，只唸一個音：b-oo-k"
    },
    "ou": {
     "label": "ou",
     "hint": "ou 黏在一起，唸「ㄠ」：m-ou-th"
    },
    "oe": {
     "label": "oe",
     "hint": "shoe 的 oe 黏在一起，唸「烏」：sh-oe"
    },
    "air": {
     "label": "air",
     "hint": "air 三個字母一起唸，像英文的 air：ch-air"
    },
    "a_e": {
     "label": "a_e（字尾 e 不發音）",
     "hint": "字尾的 e 不發音，但它讓前面的 a 唸成「ㄟ」：c-a-k-e、p-l-a-n-e"
    },
    "i_e": {
     "label": "i_e（字尾 e 不發音）",
     "hint": "字尾的 e 不發音，但它讓前面的 i 唸成「愛」：k-i-t-e、b-i-k-e"
    },
    "o_e": {
     "label": "o_e（字尾 e 不發音）",
     "hint": "字尾的 e 不發音，但它讓前面的 o 唸成「歐」：n-o-s-e、ph-o-n-e"
    },
    "sh": {
     "label": "sh",
     "hint": "s＋h 黏在一起，唸「噓」的音：sh-ee-p、f-i-sh"
    },
    "ch": {
     "label": "ch",
     "hint": "c＋h 黏在一起，唸「ㄑ」的音：ch-i-p-s"
    },
    "th": {
     "label": "th",
     "hint": "t＋h 黏在一起，舌頭輕輕咬住：b-a-th、m-ou-th"
    },
    "ph": {
     "label": "ph",
     "hint": "p＋h 黏在一起，唸「ㄈ」：ph-o-n-e"
    },
    "ck": {
     "label": "ck",
     "hint": "短短的母音後面，「ㄎ」的音常常寫成 ck：d-u-ck、s-o-ck"
    },
    "er": {
     "label": "er",
     "hint": "er 黏在一起，放在字尾唸輕輕的「ㄦ」：t-i-g-er"
    },
    "ir": {
     "label": "ir",
     "hint": "ir 也唸「ㄦ」：b-ir-d、sh-ir-t"
    },
    "ur": {
     "label": "ur",
     "hint": "ur 也唸「ㄦ」：b-ur-g-er"
    },
    "ar": {
     "label": "ar",
     "hint": "ar 黏在一起，唸「阿～」：c-ar、p-ar-k"
    },
    "or": {
     "label": "or",
     "hint": "or 黏在一起，唸「歐～」：h-or-s-e（最後的 e 不發音）"
    },
    "pp": {
     "label": "pp（雙字母）",
     "hint": "兩個 p 只唸一次，但要寫兩個：h-i-pp-o、a-pp-le"
    },
    "ll": {
     "label": "ll（雙字母）",
     "hint": "兩個 l 只唸一次，但要寫兩個：b-a-ll、d-o-ll"
    },
    "ss": {
     "label": "ss（雙字母）",
     "hint": "兩個 s 只唸一次，但要寫兩個：d-r-e-ss"
    },
    "gg": {
     "label": "gg（雙字母）",
     "hint": "兩個 g 只唸一次，但要寫兩個：e-gg"
    },
    "le": {
     "label": "le",
     "hint": "字尾的 le 輕輕唸「ㄛ」：a-pp-le"
    },
    "ow": {
     "label": "ow",
     "hint": "ow 黏在一起，唸「ㄠ」：c-ow"
    },
    "fr": {
     "label": "fr",
     "hint": "f 和 r 兩個音要連著唸，兩個字母都要寫：f-r-o-g"
    },
    "sn": {
     "label": "sn",
     "hint": "s 和 n 兩個音要連著唸，兩個字母都要寫：s-n-a-k-e"
    },
    "gr": {
     "label": "gr",
     "hint": "g 和 r 兩個音要連著唸，兩個字母都要寫：g-r-a-p-e"
    },
    "br": {
     "label": "br",
     "hint": "b 和 r 兩個音要連著唸，兩個字母都要寫：b-r-ea-d、ze-b-r-a"
    },
    "cl": {
     "label": "cl",
     "hint": "c 和 l 兩個音要連著唸，兩個字母都要寫：c-l-o-ck"
    },
    "sk": {
     "label": "sk",
     "hint": "s 和 k 兩個音要連著唸，兩個字母都要寫：s-k-ir-t、d-e-s-k"
    },
    "sp": {
     "label": "sp",
     "hint": "s 和 p 兩個音要連著唸，兩個字母都要寫：s-p-i-d-er"
    },
    "dr": {
     "label": "dr",
     "hint": "d 和 r 兩個音要連著唸，兩個字母都要寫：d-r-e-ss"
    },
    "tr": {
     "label": "tr",
     "hint": "t 和 r 兩個音要連著唸，兩個字母都要寫：t-r-ee、t-r-ai-n"
    },
    "pl": {
     "label": "pl",
     "hint": "p 和 l 兩個音要連著唸，兩個字母都要寫：p-l-a-n-e"
    },
    "short": {
     "label": "短母音",
     "hint": "照聲音一個一個拼，母音唸短短的：l-a-m-p、p-e-n"
    },
    "other": {
     "label": "其他字母順序",
     "hint": "照聲音的順序拼：先聽第一個音，再聽下一個，一個一個排"
    }
   },
   "sets": [
    {
     "id": "animals1",
     "zh": "動物 1",
     "words": [
      {
       "w": "goat",
       "g": [
        "g",
        "oa",
        "t"
       ],
       "pat": [
        "oa"
       ],
       "pic": {
        "img": "goat"
       },
       "audio": "audio/words/goat.mp3"
      },
      {
       "w": "snake",
       "g": [
        "s",
        "n",
        "a",
        "k",
        "_e"
       ],
       "pat": [
        "sn",
        "a_e"
       ],
       "pic": {
        "img": "snake"
       },
       "audio": "audio/words/snake.mp3"
      },
      {
       "w": "frog",
       "g": [
        "f",
        "r",
        "o",
        "g"
       ],
       "pat": [
        "fr"
       ],
       "pic": {
        "img": "frog"
       },
       "audio": "audio/words/frog.mp3"
      },
      {
       "w": "tiger",
       "g": [
        "t",
        "i",
        "g",
        "er"
       ],
       "pat": [
        "er"
       ],
       "pic": {
        "img": "tiger"
       },
       "audio": "audio/words/tiger.mp3"
      },
      {
       "w": "hippo",
       "g": [
        "h",
        "i",
        "pp",
        "o"
       ],
       "pat": [
        "pp"
       ],
       "pic": {
        "img": "hippo"
       },
       "audio": "audio/words/hippo.mp3"
      }
     ]
    },
    {
     "id": "animals2",
     "zh": "動物 2",
     "words": [
      {
       "w": "sheep",
       "g": [
        "sh",
        "ee",
        "p"
       ],
       "pat": [
        "sh",
        "ee"
       ],
       "pic": {
        "img": "sheep"
       },
       "audio": "audio/words/sheep.mp3"
      },
      {
       "w": "duck",
       "g": [
        "d",
        "u",
        "ck"
       ],
       "pat": [
        "ck"
       ],
       "pic": {
        "img": "duck"
       },
       "audio": "audio/words/duck.mp3"
      },
      {
       "w": "fish",
       "g": [
        "f",
        "i",
        "sh"
       ],
       "pat": [
        "sh"
       ],
       "pic": {
        "img": "fish"
       },
       "audio": "audio/words/fish.mp3"
      },
      {
       "w": "horse",
       "g": [
        "h",
        "or",
        "s",
        "_e"
       ],
       "pat": [
        "or"
       ],
       "pic": {
        "img": "horse"
       },
       "audio": "audio/words/horse.mp3"
      },
      {
       "w": "bird",
       "g": [
        "b",
        "ir",
        "d"
       ],
       "pat": [
        "ir"
       ],
       "pic": {
        "img": "bird"
       },
       "audio": "audio/words/bird.mp3"
      }
     ]
    },
    {
     "id": "animals3",
     "zh": "動物 3",
     "words": [
      {
       "w": "bee",
       "g": [
        "b",
        "ee"
       ],
       "pat": [
        "ee"
       ],
       "pic": {
        "img": "bee"
       },
       "audio": "audio/words/bee.mp3"
      },
      {
       "w": "chicken",
       "g": [
        "ch",
        "i",
        "ck",
        "e",
        "n"
       ],
       "pat": [
        "ch",
        "ck"
       ],
       "pic": {
        "img": "chicken"
       },
       "audio": "audio/words/chicken.mp3"
      },
      {
       "w": "spider",
       "g": [
        "s",
        "p",
        "i",
        "d",
        "er"
       ],
       "pat": [
        "sp",
        "er"
       ],
       "pic": {
        "img": "spider"
       },
       "audio": "audio/words/spider.mp3"
      },
      {
       "w": "cow",
       "g": [
        "c",
        "ow"
       ],
       "pat": [
        "ow"
       ],
       "pic": {
        "img": "cow"
       },
       "audio": "audio/words/cow.mp3"
      },
      {
       "w": "zebra",
       "g": [
        "z",
        "e",
        "b",
        "r",
        "a"
       ],
       "pat": [
        "br"
       ],
       "pic": {
        "img": "zebra"
       },
       "audio": "audio/words/zebra.mp3"
      }
     ]
    },
    {
     "id": "food1",
     "zh": "食物 1",
     "words": [
      {
       "w": "cake",
       "g": [
        "c",
        "a",
        "k",
        "_e"
       ],
       "pat": [
        "a_e"
       ],
       "pic": {
        "img": "cake"
       },
       "audio": "audio/words/cake.mp3"
      },
      {
       "w": "bread",
       "g": [
        "b",
        "r",
        "ea",
        "d"
       ],
       "pat": [
        "br",
        "ea"
       ],
       "pic": {
        "img": "bread"
       },
       "audio": "audio/words/bread.mp3"
      },
      {
       "w": "meat",
       "g": [
        "m",
        "ea",
        "t"
       ],
       "pat": [
        "ea"
       ],
       "pic": {
        "img": "meat"
       },
       "audio": "audio/words/meat.mp3"
      },
      {
       "w": "rice",
       "g": [
        "r",
        "i",
        "c",
        "_e"
       ],
       "pat": [
        "i_e"
       ],
       "pic": {
        "img": "rice"
       },
       "audio": "audio/words/rice.mp3"
      },
      {
       "w": "burger",
       "g": [
        "b",
        "ur",
        "g",
        "er"
       ],
       "pat": [
        "ur",
        "er"
       ],
       "pic": {
        "img": "burger"
       },
       "audio": "audio/words/burger.mp3"
      }
     ]
    },
    {
     "id": "food2",
     "zh": "食物 2",
     "words": [
      {
       "w": "grape",
       "g": [
        "g",
        "r",
        "a",
        "p",
        "_e"
       ],
       "pat": [
        "gr",
        "a_e"
       ],
       "pic": {
        "img": "grape"
       },
       "audio": "audio/words/grape.mp3"
      },
      {
       "w": "apple",
       "g": [
        "a",
        "pp",
        "le"
       ],
       "pat": [
        "pp",
        "le"
       ],
       "pic": {
        "img": "apple"
       },
       "audio": "audio/words/apple.mp3"
      },
      {
       "w": "egg",
       "g": [
        "e",
        "gg"
       ],
       "pat": [
        "gg"
       ],
       "pic": {
        "img": "egg"
       },
       "audio": "audio/words/egg.mp3"
      },
      {
       "w": "chips",
       "g": [
        "ch",
        "i",
        "p",
        "s"
       ],
       "pat": [
        "ch"
       ],
       "pic": {
        "img": "chips"
       },
       "audio": "audio/words/chips.mp3"
      },
      {
       "w": "milk",
       "g": [
        "m",
        "i",
        "l",
        "k"
       ],
       "pat": [
        "short"
       ],
       "pic": {
        "img": "milk"
       },
       "audio": "audio/words/milk.mp3"
      }
     ]
    },
    {
     "id": "clothes",
     "zh": "衣服",
     "words": [
      {
       "w": "sock",
       "g": [
        "s",
        "o",
        "ck"
       ],
       "pat": [
        "ck"
       ],
       "pic": {
        "img": "sock"
       },
       "audio": "audio/words/sock.mp3"
      },
      {
       "w": "shoe",
       "g": [
        "sh",
        "oe"
       ],
       "pat": [
        "sh",
        "oe"
       ],
       "pic": {
        "img": "shoe"
       },
       "audio": "audio/words/shoe.mp3"
      },
      {
       "w": "shirt",
       "g": [
        "sh",
        "ir",
        "t"
       ],
       "pat": [
        "sh",
        "ir"
       ],
       "pic": {
        "img": "shirt"
       },
       "audio": "audio/words/shirt.mp3"
      },
      {
       "w": "skirt",
       "g": [
        "s",
        "k",
        "ir",
        "t"
       ],
       "pat": [
        "sk",
        "ir"
       ],
       "pic": {
        "img": "skirt"
       },
       "audio": "audio/words/skirt.mp3"
      },
      {
       "w": "dress",
       "g": [
        "d",
        "r",
        "e",
        "ss"
       ],
       "pat": [
        "dr",
        "ss"
       ],
       "pic": {
        "img": "dress"
       },
       "audio": "audio/words/dress.mp3"
      }
     ]
    },
    {
     "id": "body",
     "zh": "身體",
     "words": [
      {
       "w": "nose",
       "g": [
        "n",
        "o",
        "s",
        "_e"
       ],
       "pat": [
        "o_e"
       ],
       "pic": {
        "img": "nose"
       },
       "audio": "audio/words/nose.mp3"
      },
      {
       "w": "face",
       "g": [
        "f",
        "a",
        "c",
        "_e"
       ],
       "pat": [
        "a_e"
       ],
       "pic": {
        "img": "face"
       },
       "audio": "audio/words/face.mp3"
      },
      {
       "w": "arm",
       "g": [
        "ar",
        "m"
       ],
       "pat": [
        "ar"
       ],
       "pic": {
        "img": "arm"
       },
       "audio": "audio/words/arm.mp3"
      },
      {
       "w": "feet",
       "g": [
        "f",
        "ee",
        "t"
       ],
       "pat": [
        "ee"
       ],
       "pic": {
        "img": "feet"
       },
       "audio": "audio/words/feet.mp3"
      },
      {
       "w": "mouth",
       "g": [
        "m",
        "ou",
        "th"
       ],
       "pat": [
        "ou",
        "th"
       ],
       "pic": {
        "img": "mouth"
       },
       "audio": "audio/words/mouth.mp3"
      }
     ]
    },
    {
     "id": "home",
     "zh": "家裡",
     "words": [
      {
       "w": "clock",
       "g": [
        "c",
        "l",
        "o",
        "ck"
       ],
       "pat": [
        "cl",
        "ck"
       ],
       "pic": {
        "img": "clock"
       },
       "audio": "audio/words/clock.mp3"
      },
      {
       "w": "bath",
       "g": [
        "b",
        "a",
        "th"
       ],
       "pat": [
        "th"
       ],
       "pic": {
        "img": "bath"
       },
       "audio": "audio/words/bath.mp3"
      },
      {
       "w": "lamp",
       "g": [
        "l",
        "a",
        "m",
        "p"
       ],
       "pat": [
        "short"
       ],
       "pic": {
        "img": "lamp"
       },
       "audio": "audio/words/lamp.mp3"
      },
      {
       "w": "phone",
       "g": [
        "ph",
        "o",
        "n",
        "_e"
       ],
       "pat": [
        "ph",
        "o_e"
       ],
       "pic": {
        "img": "phone"
       },
       "audio": "audio/words/phone.mp3"
      },
      {
       "w": "chair",
       "g": [
        "ch",
        "air"
       ],
       "pat": [
        "ch",
        "air"
       ],
       "pic": {
        "img": "chair"
       },
       "audio": "audio/words/chair.mp3"
      }
     ]
    },
    {
     "id": "school",
     "zh": "學校",
     "words": [
      {
       "w": "book",
       "g": [
        "b",
        "oo",
        "k"
       ],
       "pat": [
        "oo"
       ],
       "pic": {
        "img": "book"
       },
       "audio": "audio/words/book.mp3"
      },
      {
       "w": "desk",
       "g": [
        "d",
        "e",
        "s",
        "k"
       ],
       "pat": [
        "sk"
       ],
       "pic": {
        "img": "desk"
       },
       "audio": "audio/words/desk.mp3"
      },
      {
       "w": "ruler",
       "g": [
        "r",
        "u",
        "l",
        "er"
       ],
       "pat": [
        "er"
       ],
       "pic": {
        "img": "ruler"
       },
       "audio": "audio/words/ruler.mp3"
      },
      {
       "w": "paper",
       "g": [
        "p",
        "a",
        "p",
        "er"
       ],
       "pat": [
        "er"
       ],
       "pic": {
        "img": "paper"
       },
       "audio": "audio/words/paper.mp3"
      },
      {
       "w": "pen",
       "g": [
        "p",
        "e",
        "n"
       ],
       "pat": [
        "short"
       ],
       "pic": {
        "img": "pen"
       },
       "audio": "audio/words/pen.mp3"
      }
     ]
    },
    {
     "id": "toys",
     "zh": "玩具",
     "words": [
      {
       "w": "kite",
       "g": [
        "k",
        "i",
        "t",
        "_e"
       ],
       "pat": [
        "i_e"
       ],
       "pic": {
        "img": "kite"
       },
       "audio": "audio/words/kite.mp3"
      },
      {
       "w": "ball",
       "g": [
        "b",
        "a",
        "ll"
       ],
       "pat": [
        "ll"
       ],
       "pic": {
        "img": "ball"
       },
       "audio": "audio/words/ball.mp3"
      },
      {
       "w": "doll",
       "g": [
        "d",
        "o",
        "ll"
       ],
       "pat": [
        "ll"
       ],
       "pic": {
        "img": "doll"
       },
       "audio": "audio/words/doll.mp3"
      },
      {
       "w": "train",
       "g": [
        "t",
        "r",
        "ai",
        "n"
       ],
       "pat": [
        "tr",
        "ai"
       ],
       "pic": {
        "img": "train"
       },
       "audio": "audio/words/train.mp3"
      },
      {
       "w": "boat",
       "g": [
        "b",
        "oa",
        "t"
       ],
       "pat": [
        "oa"
       ],
       "pic": {
        "img": "boat"
       },
       "audio": "audio/words/boat.mp3"
      }
     ]
    },
    {
     "id": "outdoors",
     "zh": "戶外",
     "words": [
      {
       "w": "tree",
       "g": [
        "t",
        "r",
        "ee"
       ],
       "pat": [
        "tr",
        "ee"
       ],
       "pic": {
        "img": "tree"
       },
       "audio": "audio/words/tree.mp3"
      },
      {
       "w": "sea",
       "g": [
        "s",
        "ea"
       ],
       "pat": [
        "ea"
       ],
       "pic": {
        "img": "sea"
       },
       "audio": "audio/words/sea.mp3"
      },
      {
       "w": "shell",
       "g": [
        "sh",
        "e",
        "ll"
       ],
       "pat": [
        "sh",
        "ll"
       ],
       "pic": {
        "img": "shell"
       },
       "audio": "audio/words/shell.mp3"
      },
      {
       "w": "park",
       "g": [
        "p",
        "ar",
        "k"
       ],
       "pat": [
        "ar"
       ],
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "bg": "park",
         "objects": [
          {
           "img": "tree",
           "x": 100,
           "y": 40,
           "w": 110
          }
         ]
        }
       },
       "audio": "audio/words/park.mp3"
      },
      {
       "w": "sand",
       "g": [
        "s",
        "a",
        "n",
        "d"
       ],
       "pat": [
        "short"
       ],
       "pic": {
        "img": "sand"
       },
       "audio": "audio/words/sand.mp3"
      }
     ]
    },
    {
     "id": "transport",
     "zh": "交通工具",
     "words": [
      {
       "w": "bike",
       "g": [
        "b",
        "i",
        "k",
        "_e"
       ],
       "pat": [
        "i_e"
       ],
       "pic": {
        "img": "bike"
       },
       "audio": "audio/words/bike.mp3"
      },
      {
       "w": "car",
       "g": [
        "c",
        "ar"
       ],
       "pat": [
        "ar"
       ],
       "pic": {
        "img": "car"
       },
       "audio": "audio/words/car.mp3"
      },
      {
       "w": "ship",
       "g": [
        "sh",
        "i",
        "p"
       ],
       "pat": [
        "sh"
       ],
       "pic": {
        "img": "ship"
       },
       "audio": "audio/words/ship.mp3"
      },
      {
       "w": "plane",
       "g": [
        "p",
        "l",
        "a",
        "n",
        "_e"
       ],
       "pat": [
        "pl",
        "a_e"
       ],
       "pic": {
        "img": "plane"
       },
       "audio": "audio/words/plane.mp3"
      },
      {
       "w": "truck",
       "g": [
        "t",
        "r",
        "u",
        "ck"
       ],
       "pat": [
        "tr",
        "ck"
       ],
       "pic": {
        "img": "truck"
       },
       "audio": "audio/words/truck.mp3"
      }
     ]
    }
   ]
  },
  "RW4": {
   "title": "讀句填空",
   "sub": "讀寫 Part 4：讀懂句子，選字填空",
   "levels": [
    {
     "n": 0,
     "zh": "一句一句讀",
     "desc": "一次一句，三選一，可以聽句子"
    },
    {
     "n": 1,
     "zh": "引導全文",
     "desc": "整篇短文，點空格會提示要看哪裡"
    },
    {
     "n": 2,
     "zh": "考試模式",
     "desc": "跟考卷一樣：沒有聲音、沒有提示，要拼對"
    }
   ],
   "cues": {
    "plural": {
     "zh": "單數還是複數",
     "short": "看 two、are、lots of → 複數"
    },
    "single": {
     "zh": "a / an → 一個",
     "short": "前面有 a → 單數"
    },
    "meaning": {
     "zh": "看句子意思",
     "short": "讀前後的字，想想在講什麼"
    }
   },
   "texts": [
    {
     "id": "ducks",
     "heading": "Ducks",
     "pic": {
      "img": "duck"
     },
     "box": [
      {
       "w": "park",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "bg": "park",
         "objects": [
          {
           "img": "tree",
           "x": 100,
           "y": 40,
           "w": 110
          }
         ]
        }
       }
      },
      {
       "w": "legs",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "legs",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "legs",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "water",
       "pic": {
        "img": "water"
       }
      },
      {
       "w": "bread",
       "pic": {
        "img": "bread"
       }
      },
      {
       "w": "house",
       "pic": {
        "img": "house"
       }
      },
      {
       "w": "friends",
       "pic": {
        "img": "friends"
       }
      },
      {
       "w": "cars",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "car",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "car",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "pens",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "pen",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "pen",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      }
     ],
     "example": {
      "answer": "park"
     },
     "sents": [
      {
       "s": "I am a duck. I live in the {ex}.",
       "zh": "我是一隻鴨子。我住在公園裡。",
       "audio": "audio/practice/RW4/ducks_0.mp3"
      },
      {
       "s": "I have got two short {1}. I can walk on them.",
       "zh": "我有兩個短短的＿＿。我可以用它們走路。",
       "audio": "audio/practice/RW4/ducks_1.mp3"
      },
      {
       "s": "I can swim in the {2}.",
       "zh": "我會在＿＿裡游泳。",
       "audio": "audio/practice/RW4/ducks_2.mp3"
      },
      {
       "s": "Children give me {3}. I love eating it!",
       "zh": "小朋友會給我＿＿。我很愛吃它！",
       "audio": "audio/practice/RW4/ducks_3.mp3"
      },
      {
       "s": "At night, I sleep in a small {4}.",
       "zh": "晚上，我睡在一個小小的＿＿裡。",
       "audio": "audio/practice/RW4/ducks_4.mp3"
      },
      {
       "s": "My {5} are ducks too!",
       "zh": "我的＿＿也都是鴨子！",
       "audio": "audio/practice/RW4/ducks_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "legs",
       "cue": "plural",
       "hint": "前面有 two（兩個）→ 要選複數；walk on them（用它們走路）→ 身體的哪個部分？",
       "opts": [
        "legs",
        "water",
        "house"
       ]
      },
      {
       "n": 2,
       "answer": "water",
       "cue": "meaning",
       "hint": "swim in（在…裡游泳）→ 要選可以游泳的地方",
       "opts": [
        "water",
        "bread",
        "legs"
       ]
      },
      {
       "n": 3,
       "answer": "bread",
       "cue": "meaning",
       "hint": "I love eating it（我很愛吃它）→ 要選吃的東西",
       "opts": [
        "bread",
        "cars",
        "friends"
       ]
      },
      {
       "n": 4,
       "answer": "house",
       "cue": "single",
       "hint": "前面有 a small（一個小小的）→ 要選單數",
       "opts": [
        "house",
        "friends",
        "pens"
       ]
      },
      {
       "n": 5,
       "answer": "friends",
       "cue": "plural",
       "hint": "後面是 are（是，好幾個）→ 要選複數",
       "opts": [
        "friends",
        "house",
        "cars"
       ]
      }
     ]
    },
    {
     "id": "cats",
     "heading": "Cats",
     "pic": {
      "img": "cat"
     },
     "box": [
      {
       "w": "house",
       "pic": {
        "img": "house"
       }
      },
      {
       "w": "legs",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "legs",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "legs",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "eyes",
       "pic": {
        "img": "eyes"
       }
      },
      {
       "w": "sofa",
       "pic": {
        "img": "sofa"
       }
      },
      {
       "w": "milk",
       "pic": {
        "img": "milk"
       }
      },
      {
       "w": "ball",
       "pic": {
        "img": "ball"
       }
      },
      {
       "w": "ears",
       "pic": {
        "img": "ears"
       }
      },
      {
       "w": "bread",
       "pic": {
        "img": "bread"
       }
      }
     ],
     "example": {
      "answer": "house"
     },
     "sents": [
      {
       "s": "I am a cat. I live in a {ex} with my family.",
       "zh": "我是一隻貓。我和家人住在一間房子裡。",
       "audio": "audio/practice/RW4/cats_0.mp3"
      },
      {
       "s": "I have got four {1} and a long tail.",
       "zh": "我有四個＿＿和一條長尾巴。",
       "audio": "audio/practice/RW4/cats_1.mp3"
      },
      {
       "s": "I have got two green {2}.",
       "zh": "我有兩個綠色的＿＿。",
       "audio": "audio/practice/RW4/cats_2.mp3"
      },
      {
       "s": "I like sleeping on the {3}.",
       "zh": "我喜歡睡在＿＿上。",
       "audio": "audio/practice/RW4/cats_3.mp3"
      },
      {
       "s": "I like drinking {4}.",
       "zh": "我喜歡喝＿＿。",
       "audio": "audio/practice/RW4/cats_4.mp3"
      },
      {
       "s": "I play with a small {5}.",
       "zh": "我會玩一個小小的＿＿。",
       "audio": "audio/practice/RW4/cats_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "legs",
       "cue": "plural",
       "hint": "前面有 four（四個）→ 要選複數",
       "opts": [
        "legs",
        "sofa",
        "milk"
       ]
      },
      {
       "n": 2,
       "answer": "eyes",
       "cue": "meaning",
       "hint": "two green（兩個綠色的）→ 貓身上什麼是綠色的？",
       "opts": [
        "eyes",
        "ears",
        "ball"
       ]
      },
      {
       "n": 3,
       "answer": "sofa",
       "cue": "meaning",
       "hint": "sleeping on（睡在…上面）→ 要選可以躺的東西",
       "opts": [
        "sofa",
        "milk",
        "ears"
       ]
      },
      {
       "n": 4,
       "answer": "milk",
       "cue": "meaning",
       "hint": "drinking（喝）→ 要選可以喝的東西",
       "opts": [
        "milk",
        "ball",
        "sofa"
       ]
      },
      {
       "n": 5,
       "answer": "ball",
       "cue": "single",
       "hint": "前面有 a small（一個小小的）→ 要選單數",
       "opts": [
        "ball",
        "eyes",
        "ears"
       ]
      }
     ]
    },
    {
     "id": "fish",
     "heading": "Fish",
     "pic": {
      "img": "fish"
     },
     "box": [
      {
       "w": "sea",
       "pic": {
        "img": "sea"
       }
      },
      {
       "w": "tail",
       "pic": {
        "img": "tail"
       }
      },
      {
       "w": "eyes",
       "pic": {
        "img": "eyes"
       }
      },
      {
       "w": "boat",
       "pic": {
        "img": "boat"
       }
      },
      {
       "w": "photos",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "photo",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "photo",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "sand",
       "pic": {
        "img": "sand"
       }
      },
      {
       "w": "hands",
       "pic": {
        "img": "hands"
       }
      },
      {
       "w": "tree",
       "pic": {
        "img": "tree"
       }
      }
     ],
     "example": {
      "answer": "sea"
     },
     "sents": [
      {
       "s": "I am a fish. I live in the {ex}.",
       "zh": "我是一條魚。我住在大海裡。",
       "audio": "audio/practice/RW4/fish_0.mp3"
      },
      {
       "s": "I am orange and I have got a long {1}.",
       "zh": "我是橘色的，我有一個長長的＿＿。",
       "audio": "audio/practice/RW4/fish_1.mp3"
      },
      {
       "s": "I can see with my two big {2}.",
       "zh": "我用兩個大大的＿＿看東西。",
       "audio": "audio/practice/RW4/fish_2.mp3"
      },
      {
       "s": "I swim under a {3}. There are people on it!",
       "zh": "我在一個＿＿下面游泳。上面有人喔！",
       "audio": "audio/practice/RW4/fish_3.mp3"
      },
      {
       "s": "Children look at me and take {4}.",
       "zh": "小朋友看著我，還會拍＿＿。",
       "audio": "audio/practice/RW4/fish_4.mp3"
      },
      {
       "s": "At night, I sleep on the {5}.",
       "zh": "晚上，我睡在＿＿上。",
       "audio": "audio/practice/RW4/fish_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "tail",
       "cue": "single",
       "hint": "前面有 a long（一個長長的）→ 要選單數",
       "opts": [
        "tail",
        "eyes",
        "photos"
       ]
      },
      {
       "n": 2,
       "answer": "eyes",
       "cue": "plural",
       "hint": "前面有 two（兩個）→ 要選複數",
       "opts": [
        "eyes",
        "tail",
        "boat"
       ]
      },
      {
       "n": 3,
       "answer": "boat",
       "cue": "meaning",
       "hint": "There are people on it（上面有人）→ 要選人可以坐的東西",
       "opts": [
        "boat",
        "tree",
        "sand"
       ]
      },
      {
       "n": 4,
       "answer": "photos",
       "cue": "meaning",
       "hint": "take ＋ photos ＝ 拍照",
       "opts": [
        "photos",
        "hands",
        "sand"
       ]
      },
      {
       "n": 5,
       "answer": "sand",
       "cue": "meaning",
       "hint": "魚住在海裡，晚上睡在海底的什麼上面？",
       "opts": [
        "sand",
        "tail",
        "photos"
       ]
      }
     ]
    },
    {
     "id": "bedroom",
     "heading": "My bedroom",
     "pic": {
      "img": "bed"
     },
     "box": [
      {
       "w": "bed",
       "pic": {
        "img": "bed"
       }
      },
      {
       "w": "picture",
       "pic": {
        "img": "picture"
       }
      },
      {
       "w": "books",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "book_closed",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "book_closed",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "chair",
       "pic": {
        "img": "chair"
       }
      },
      {
       "w": "toy",
       "pic": {
        "img": "toy"
       }
      },
      {
       "w": "cupboard",
       "pic": {
        "img": "cupboard"
       }
      },
      {
       "w": "kitchen",
       "pic": {
        "img": "kitchen"
       }
      },
      {
       "w": "shoes",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "shoe",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "shoe",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      }
     ],
     "example": {
      "answer": "bed"
     },
     "sents": [
      {
       "s": "This is my bedroom. I have got a big {ex}.",
       "zh": "這是我的房間。我有一張大大的床。",
       "audio": "audio/practice/RW4/bedroom_0.mp3"
      },
      {
       "s": "I have got a {1} of a horse on the wall.",
       "zh": "我的牆上有一個馬的＿＿。",
       "audio": "audio/practice/RW4/bedroom_1.mp3"
      },
      {
       "s": "I read the two {2} on my desk.",
       "zh": "我讀書桌上的那兩個＿＿。",
       "audio": "audio/practice/RW4/bedroom_2.mp3"
      },
      {
       "s": "I sit on a {3} at my desk.",
       "zh": "我坐在書桌前的＿＿上。",
       "audio": "audio/practice/RW4/bedroom_3.mp3"
      },
      {
       "s": "My favourite {4} is a robot.",
       "zh": "我最喜歡的＿＿是一個機器人。",
       "audio": "audio/practice/RW4/bedroom_4.mp3"
      },
      {
       "s": "My clothes are in the {5}.",
       "zh": "我的衣服放在＿＿裡。",
       "audio": "audio/practice/RW4/bedroom_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "picture",
       "cue": "single",
       "hint": "a … of a horse on the wall（牆上一個…，是馬）→ 單數、可以掛在牆上的東西",
       "opts": [
        "picture",
        "books",
        "shoes"
       ]
      },
      {
       "n": 2,
       "answer": "books",
       "cue": "plural",
       "hint": "I read the two（我讀那兩個）→ 複數、可以讀的東西",
       "opts": [
        "books",
        "chair",
        "picture"
       ]
      },
      {
       "n": 3,
       "answer": "chair",
       "cue": "meaning",
       "hint": "sit on（坐在…上）→ 要選可以坐的東西",
       "opts": [
        "chair",
        "kitchen",
        "books"
       ]
      },
      {
       "n": 4,
       "answer": "toy",
       "cue": "meaning",
       "hint": "is a robot（是一個機器人）→ 機器人是一種什麼？",
       "opts": [
        "toy",
        "cupboard",
        "shoes"
       ]
      },
      {
       "n": 5,
       "answer": "cupboard",
       "cue": "meaning",
       "hint": "clothes（衣服）會收在哪裡？",
       "opts": [
        "cupboard",
        "kitchen",
        "toy"
       ]
      }
     ]
    },
    {
     "id": "classroom",
     "heading": "Our classroom",
     "pic": {
      "img": "teacher"
     },
     "box": [
      {
       "w": "teacher",
       "pic": {
        "img": "teacher"
       }
      },
      {
       "w": "children",
       "pic": {
        "img": "children"
       }
      },
      {
       "w": "pens",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "pen",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "pen",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "board",
       "pic": {
        "img": "board"
       }
      },
      {
       "w": "window",
       "pic": {
        "img": "window"
       }
      },
      {
       "w": "playground",
       "pic": {
        "img": "playground"
       }
      },
      {
       "w": "bath",
       "pic": {
        "img": "bath"
       }
      },
      {
       "w": "apples",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "apple",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "apple",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      }
     ],
     "example": {
      "answer": "teacher"
     },
     "sents": [
      {
       "s": "This is our classroom. Our {ex} is very nice.",
       "zh": "這是我們的教室。我們的老師人很好。",
       "audio": "audio/practice/RW4/classroom_0.mp3"
      },
      {
       "s": "There are twenty {1} in our class. We are friends!",
       "zh": "我們班上有二十個＿＿。我們都是朋友！",
       "audio": "audio/practice/RW4/classroom_1.mp3"
      },
      {
       "s": "We write with {2} and we draw with crayons.",
       "zh": "我們用＿＿寫字，用蠟筆畫畫。",
       "audio": "audio/practice/RW4/classroom_2.mp3"
      },
      {
       "s": "There is a big {3} on the wall. Our teacher writes on it.",
       "zh": "牆上有一個大大的＿＿。老師在上面寫字。",
       "audio": "audio/practice/RW4/classroom_3.mp3"
      },
      {
       "s": "My friend sits next to the {4}. She looks at the trees.",
       "zh": "我的朋友坐在＿＿旁邊。她看著那些樹。",
       "audio": "audio/practice/RW4/classroom_4.mp3"
      },
      {
       "s": "We run and play in the {5}.",
       "zh": "我們在＿＿跑來跑去、玩遊戲。",
       "audio": "audio/practice/RW4/classroom_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "children",
       "cue": "plural",
       "hint": "There are twenty … We are friends（有二十個…我們是朋友）→ 複數、是人；children 是很多個小孩",
       "opts": [
        "children",
        "board",
        "window"
       ]
      },
      {
       "n": 2,
       "answer": "pens",
       "cue": "meaning",
       "hint": "write with（用…寫字）→ 要選寫字的工具",
       "opts": [
        "pens",
        "apples",
        "children"
       ]
      },
      {
       "n": 3,
       "answer": "board",
       "cue": "meaning",
       "hint": "Our teacher writes on it（老師在上面寫字）→ 可以寫字的東西",
       "opts": [
        "board",
        "pens",
        "window"
       ]
      },
      {
       "n": 4,
       "answer": "window",
       "cue": "meaning",
       "hint": "looks at the trees（看那些樹）→ 坐在哪裡看得到外面的樹？",
       "opts": [
        "window",
        "bath",
        "pens"
       ]
      },
      {
       "n": 5,
       "answer": "playground",
       "cue": "meaning",
       "hint": "run and play（跑、玩）→ 要選玩的地方",
       "opts": [
        "playground",
        "board",
        "bath"
       ]
      }
     ]
    },
    {
     "id": "beach",
     "heading": "At the beach",
     "pic": {
      "img": "sea"
     },
     "box": [
      {
       "w": "family",
       "pic": {
        "img": "family"
       }
      },
      {
       "w": "sea",
       "pic": {
        "img": "sea"
       }
      },
      {
       "w": "ball",
       "pic": {
        "img": "ball"
       }
      },
      {
       "w": "shells",
       "pic": {
        "img": "shell"
       }
      },
      {
       "w": "book",
       "pic": {
        "img": "book"
       }
      },
      {
       "w": "chips",
       "pic": {
        "img": "chips"
       }
      },
      {
       "w": "bed",
       "pic": {
        "img": "bed"
       }
      },
      {
       "w": "legs",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "legs",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "legs",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      }
     ],
     "example": {
      "answer": "family"
     },
     "sents": [
      {
       "s": "I love the beach. I go there with my {ex}.",
       "zh": "我愛海邊。我和家人一起去。",
       "audio": "audio/practice/RW4/beach_0.mp3"
      },
      {
       "s": "We swim in the {1}.",
       "zh": "我們在＿＿裡游泳。",
       "audio": "audio/practice/RW4/beach_1.mp3"
      },
      {
       "s": "My brother and I play with a red {2}.",
       "zh": "我和哥哥玩一個紅色的＿＿。",
       "audio": "audio/practice/RW4/beach_2.mp3"
      },
      {
       "s": "We find small {3} on the sand.",
       "zh": "我們在沙灘上找到小小的＿＿。",
       "audio": "audio/practice/RW4/beach_3.mp3"
      },
      {
       "s": "Mum reads a {4} under a tree.",
       "zh": "媽媽在樹下讀一個＿＿。",
       "audio": "audio/practice/RW4/beach_4.mp3"
      },
      {
       "s": "We eat {5} and drink lemonade.",
       "zh": "我們吃＿＿，喝檸檬汽水。",
       "audio": "audio/practice/RW4/beach_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "sea",
       "cue": "meaning",
       "hint": "swim in（在…裡游泳）→ 要選可以游泳的地方",
       "opts": [
        "sea",
        "ball",
        "bed"
       ]
      },
      {
       "n": 2,
       "answer": "ball",
       "cue": "single",
       "hint": "前面有 a red（一個紅色的）→ 要選單數",
       "opts": [
        "ball",
        "shells",
        "chips"
       ]
      },
      {
       "n": 3,
       "answer": "shells",
       "cue": "plural",
       "hint": "small 前面沒有 a → 找到好幾個，要選複數（字尾有 s）",
       "opts": [
        "shells",
        "ball",
        "book"
       ]
      },
      {
       "n": 4,
       "answer": "book",
       "cue": "single",
       "hint": "reads a（讀一個）→ 要選單數、可以讀的東西",
       "opts": [
        "book",
        "legs",
        "shells"
       ]
      },
      {
       "n": 5,
       "answer": "chips",
       "cue": "meaning",
       "hint": "eat（吃）→ 要選吃的東西",
       "opts": [
        "chips",
        "sea",
        "bed"
       ]
      }
     ]
    },
    {
     "id": "horses",
     "heading": "Horses",
     "pic": {
      "img": "horse"
     },
     "box": [
      {
       "w": "garden",
       "pic": {
        "img": "garden"
       }
      },
      {
       "w": "legs",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "legs",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "legs",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "face",
       "pic": {
        "img": "face"
       }
      },
      {
       "w": "hat",
       "pic": {
        "img": "hat"
       }
      },
      {
       "w": "carrots",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "carrot",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "carrot",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "water",
       "pic": {
        "img": "water"
       }
      },
      {
       "w": "shirt",
       "pic": {
        "img": "shirt"
       }
      },
      {
       "w": "cars",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "car",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "car",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      }
     ],
     "example": {
      "answer": "garden"
     },
     "sents": [
      {
       "s": "I am a horse. I live in a big {ex}.",
       "zh": "我是一匹馬。我住在一個大大的花園裡。",
       "audio": "audio/practice/RW4/horses_0.mp3"
      },
      {
       "s": "I have got four long {1}.",
       "zh": "我有四個長長的＿＿。",
       "audio": "audio/practice/RW4/horses_1.mp3"
      },
      {
       "s": "I have got a long {2} and big eyes.",
       "zh": "我有一個長長的＿＿和大大的眼睛。",
       "audio": "audio/practice/RW4/horses_2.mp3"
      },
      {
       "s": "Children can ride me. They wear a {3} on their head.",
       "zh": "小朋友可以騎我。他們頭上會戴一個＿＿。",
       "audio": "audio/practice/RW4/horses_3.mp3"
      },
      {
       "s": "I love eating {4} and apples.",
       "zh": "我很愛吃＿＿和蘋果。",
       "audio": "audio/practice/RW4/horses_4.mp3"
      },
      {
       "s": "I drink lots of {5}.",
       "zh": "我會喝很多＿＿。",
       "audio": "audio/practice/RW4/horses_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "legs",
       "cue": "plural",
       "hint": "前面有 four（四個）→ 要選複數",
       "opts": [
        "legs",
        "face",
        "water"
       ]
      },
      {
       "n": 2,
       "answer": "face",
       "cue": "single",
       "hint": "前面有 a long（一個長長的）→ 要選單數",
       "opts": [
        "face",
        "carrots",
        "cars"
       ]
      },
      {
       "n": 3,
       "answer": "hat",
       "cue": "single",
       "hint": "wear a … on their head（頭上戴一個）→ 要選單數、戴在頭上的東西",
       "opts": [
        "hat",
        "legs",
        "carrots"
       ]
      },
      {
       "n": 4,
       "answer": "carrots",
       "cue": "meaning",
       "hint": "eating … and apples（吃…和蘋果）→ 要選吃的東西",
       "opts": [
        "carrots",
        "cars",
        "shirt"
       ]
      },
      {
       "n": 5,
       "answer": "water",
       "cue": "meaning",
       "hint": "drink（喝）→ 要選可以喝的東西",
       "opts": [
        "water",
        "hat",
        "face"
       ]
      }
     ]
    },
    {
     "id": "birthday",
     "heading": "My birthday",
     "pic": {
      "img": "birthday"
     },
     "box": [
      {
       "w": "birthday",
       "pic": {
        "img": "birthday"
       }
      },
      {
       "w": "house",
       "pic": {
        "img": "house"
       }
      },
      {
       "w": "cake",
       "pic": {
        "img": "cake"
       }
      },
      {
       "w": "balloons",
       "pic": {
        "scene": {
         "w": 200,
         "h": 200,
         "objects": [
          {
           "img": "balloon",
           "x": 0,
           "y": 30,
           "w": 120
          },
          {
           "img": "balloon",
           "x": 75,
           "y": 55,
           "w": 120
          }
         ]
        }
       }
      },
      {
       "w": "box",
       "pic": {
        "img": "box"
       }
      },
      {
       "w": "games",
       "pic": {
        "img": "games"
       }
      },
      {
       "w": "socks",
       "pic": {
        "img": "socks"
       }
      },
      {
       "w": "lemon",
       "pic": {
        "img": "lemon"
       }
      }
     ],
     "example": {
      "answer": "birthday"
     },
     "sents": [
      {
       "s": "Today is my {ex}! I am nine.",
       "zh": "今天是我的生日！我九歲了。",
       "audio": "audio/practice/RW4/birthday_0.mp3"
      },
      {
       "s": "My friends come to my {1}.",
       "zh": "我的朋友們來到我的＿＿。",
       "audio": "audio/practice/RW4/birthday_1.mp3"
      },
      {
       "s": "Mum makes a big chocolate {2}. We eat it!",
       "zh": "媽媽做了一個大大的巧克力＿＿。我們把它吃掉！",
       "audio": "audio/practice/RW4/birthday_2.mp3"
      },
      {
       "s": "There are lots of {3} in the garden. They can fly!",
       "zh": "花園裡有好多＿＿。它們會飛！",
       "audio": "audio/practice/RW4/birthday_3.mp3"
      },
      {
       "s": "Grandma gives me a big {4}. There is a new bike in it!",
       "zh": "奶奶給我一個大大的＿＿。裡面有一台新腳踏車！",
       "audio": "audio/practice/RW4/birthday_4.mp3"
      },
      {
       "s": "We play {5} and sing songs.",
       "zh": "我們玩＿＿，還一起唱歌。",
       "audio": "audio/practice/RW4/birthday_5.mp3"
      }
     ],
     "items": [
      {
       "n": 1,
       "answer": "house",
       "cue": "meaning",
       "hint": "come to my（來到我的）→ 要選一個地方",
       "opts": [
        "house",
        "cake",
        "games"
       ]
      },
      {
       "n": 2,
       "answer": "cake",
       "cue": "single",
       "hint": "a big chocolate … We eat it（一個大大的巧克力…吃掉）→ 單數、可以吃的東西",
       "opts": [
        "cake",
        "balloons",
        "socks"
       ]
      },
      {
       "n": 3,
       "answer": "balloons",
       "cue": "plural",
       "hint": "There are lots of … They can fly（有很多…會飛）→ 複數、會飛的東西",
       "opts": [
        "balloons",
        "cake",
        "box"
       ]
      },
      {
       "n": 4,
       "answer": "box",
       "cue": "single",
       "hint": "gives me a big … a bike in it（一個大大的…裡面有腳踏車）→ 單數、可以裝東西",
       "opts": [
        "box",
        "socks",
        "games"
       ]
      },
      {
       "n": 5,
       "answer": "games",
       "cue": "meaning",
       "hint": "play … and sing songs（玩…和唱歌）→ 要選可以玩的東西",
       "opts": [
        "games",
        "lemon",
        "house"
       ]
      }
     ]
    }
   ]
  },
  "RW5": {
   "title": "看圖回答",
   "sub": "讀寫 Part 5：看懂問句，寫一個字回答",
   "levels": [
    {
     "n": 1,
     "zh": "問句類型",
     "desc": "先選「要回答什麼」，再寫答案"
    },
    {
     "n": 2,
     "zh": "圖片故事",
     "desc": "跟考卷一樣：看三張圖，回答 5 題"
    }
   ],
   "kinds": {
    "colour": {
     "zh": "顏色",
     "rule": "What colour …? → 回答一個顏色，例如 red"
    },
    "number": {
     "zh": "數字",
     "rule": "How many …? → 回答一個數字，例如 three"
    },
    "name": {
     "zh": "人（誰）",
     "rule": "Who …? → 回答一個人，例如 Tom、dad"
    },
    "place": {
     "zh": "地方",
     "rule": "Where …? → 回答一個地方，例如 park、box"
    },
    "thing": {
     "zh": "東西",
     "rule": "What has … got? / What is on …? → 回答一個東西，例如 kite"
    },
    "action": {
     "zh": "在做什麼",
     "rule": "What is … doing? → 回答一個 -ing 的動作，例如 swimming"
    },
    "choice": {
     "zh": "A 或 B 選一個",
     "rule": "… A or B? → 從 or 前後的兩個字選一個抄下來，不能回答 yes / no！"
    },
    "yesno": {
     "zh": "yes 或 no",
     "rule": "Is …? / Has …?（句子裡沒有 or）→ 回答 yes 或 no"
    }
   },
   "drill": [
    {
     "id": "A1",
     "zh": "第 1 組",
     "items": [
      {
       "q": "Is the boy happy or sad?",
       "kind": "choice",
       "pic": {
        "img": "happy_boy"
       },
       "pre": "",
       "accept": [
        "happy"
       ],
       "n": 1
      },
      {
       "q": "What colour is the kite?",
       "kind": "colour",
       "pic": {
        "img": "kite"
       },
       "pre": "",
       "accept": [
        "red"
       ],
       "n": 2
      },
      {
       "q": "How many apples are there?",
       "kind": "number",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "img": "apple",
           "x": 20,
           "y": 90,
           "w": 120
          },
          {
           "img": "apple",
           "x": 140,
           "y": 90,
           "w": 120
          },
          {
           "img": "apple",
           "x": 260,
           "y": 90,
           "w": 120
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "three",
        "3"
       ],
       "n": 3
      },
      {
       "q": "Where is the cat?",
       "kind": "place",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "room",
         "objects": [
          {
           "shape": "openbox",
           "part": "back",
           "x": 120,
           "y": 180,
           "w": 150,
           "h": 90
          },
          {
           "img": "cat",
           "x": 135,
           "y": 105,
           "w": 140
          },
          {
           "shape": "openbox",
           "part": "front",
           "x": 120,
           "y": 180,
           "w": 150,
           "h": 90
          }
         ]
        }
       },
       "pre": "in the",
       "accept": [
        "box"
       ],
       "n": 4
      },
      {
       "q": "What is the girl doing?",
       "kind": "action",
       "pic": {
        "img": "sing"
       },
       "pre": "She is",
       "accept": [
        "singing"
       ],
       "n": 5
      },
      {
       "q": "Has the boy got a ball?",
       "kind": "yesno",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "boy2",
           "x": 90,
           "y": 60,
           "w": 230
          },
          {
           "shape": "ball",
           "cx": 275,
           "cy": 235,
           "r": 26,
           "fill": "#2E6FDE"
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "yes"
       ],
       "n": 6
      },
      {
       "q": "Who has got a kite?",
       "kind": "name",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "shape": "line",
           "x1": 172,
           "y1": 196,
           "x2": 88,
           "y2": 82,
           "stroke": "#333",
           "sw": 2
          },
          {
           "img": "kite",
           "x": 30,
           "y": 0,
           "w": 100
          },
          {
           "img": "boy2",
           "x": 10,
           "y": 70,
           "w": 210
          },
          {
           "img": "girl1",
           "x": 210,
           "y": 70,
           "w": 210
          },
          {
           "shape": "label",
           "x": 115,
           "y": 282,
           "text": "Tom"
          },
          {
           "shape": "label",
           "x": 315,
           "y": 282,
           "text": "Sue"
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "Tom"
       ],
       "n": 7
      },
      {
       "q": "What has the girl got?",
       "kind": "thing",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "img": "girl1",
           "x": 40,
           "y": 30,
           "w": 260
          },
          {
           "img": "book",
           "x": 210,
           "y": 140,
           "w": 110
          }
         ]
        }
       },
       "pre": "a",
       "accept": [
        "book"
       ],
       "n": 8
      },
      {
       "q": "Is the man sitting or standing?",
       "kind": "choice",
       "pic": {
        "img": "man_sit"
       },
       "pre": "",
       "accept": [
        "sitting"
       ],
       "n": 9
      }
     ]
    },
    {
     "id": "A2",
     "zh": "第 2 組",
     "items": [
      {
       "q": "Is the girl happy or sad?",
       "kind": "choice",
       "pic": {
        "img": "sad_girl"
       },
       "pre": "",
       "accept": [
        "sad"
       ],
       "n": 1
      },
      {
       "q": "What colour is the bag?",
       "kind": "colour",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "shape": "bag",
           "x": 200,
           "y": 170,
           "s": 2,
           "fill": "#8E44AD"
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "purple"
       ],
       "n": 2
      },
      {
       "q": "How many cats are there?",
       "kind": "number",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "img": "cat",
           "x": 10,
           "y": 70,
           "w": 180
          },
          {
           "img": "cat",
           "x": 210,
           "y": 70,
           "w": 180
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "two",
        "2"
       ],
       "n": 3
      },
      {
       "q": "Where is the ball?",
       "kind": "place",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "room",
         "objects": [
          {
           "img": "chair",
           "x": 110,
           "y": 40,
           "w": 230
          },
          {
           "shape": "ball",
           "cx": 226,
           "cy": 240,
           "r": 22,
           "fill": "#E53935"
          }
         ]
        }
       },
       "pre": "under the",
       "accept": [
        "chair"
       ],
       "n": 4
      },
      {
       "q": "What is the boy doing?",
       "kind": "action",
       "pic": {
        "img": "swim"
       },
       "pre": "He is",
       "accept": [
        "swimming"
       ],
       "n": 5
      },
      {
       "q": "Is the man swimming?",
       "kind": "yesno",
       "pic": {
        "img": "man"
       },
       "pre": "",
       "accept": [
        "no"
       ],
       "n": 6
      },
      {
       "q": "Who is sitting?",
       "kind": "name",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "man_sit",
           "x": 0,
           "y": 60,
           "w": 220
          },
          {
           "img": "boy3",
           "x": 200,
           "y": 60,
           "w": 220
          },
          {
           "shape": "label",
           "x": 110,
           "y": 282,
           "text": "Ben"
          },
          {
           "shape": "label",
           "x": 310,
           "y": 282,
           "text": "Dan"
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "Ben"
       ],
       "n": 7
      },
      {
       "q": "What is on the table?",
       "kind": "thing",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "img": "table",
           "x": 60,
           "y": 90,
           "w": 280
          },
          {
           "img": "cake",
           "x": 140,
           "y": 30,
           "w": 120
          }
         ]
        }
       },
       "pre": "a",
       "accept": [
        "cake"
       ],
       "n": 8
      },
      {
       "q": "Is it a cat or a dog?",
       "kind": "choice",
       "pic": {
        "img": "dog"
       },
       "pre": "",
       "accept": [
        "dog"
       ],
       "n": 9
      }
     ]
    },
    {
     "id": "A3",
     "zh": "第 3 組",
     "items": [
      {
       "q": "Is the snake long or short?",
       "kind": "choice",
       "pic": {
        "img": "snake"
       },
       "pre": "",
       "accept": [
        "long"
       ],
       "n": 1
      },
      {
       "q": "What colour is the frog?",
       "kind": "colour",
       "pic": {
        "img": "frog"
       },
       "pre": "",
       "accept": [
        "green"
       ],
       "n": 2
      },
      {
       "q": "How many books are there?",
       "kind": "number",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "img": "book",
           "x": 10,
           "y": 40,
           "w": 110
          },
          {
           "img": "book",
           "x": 140,
           "y": 40,
           "w": 110
          },
          {
           "img": "book",
           "x": 270,
           "y": 40,
           "w": 110
          },
          {
           "img": "book",
           "x": 140,
           "y": 160,
           "w": 110
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "four",
        "4"
       ],
       "n": 3
      },
      {
       "q": "Where are the children?",
       "kind": "place",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "boy1",
           "x": 60,
           "y": 80,
           "w": 200
          },
          {
           "img": "girl1",
           "x": 170,
           "y": 80,
           "w": 200
          }
         ]
        }
       },
       "pre": "in the",
       "accept": [
        "park"
       ],
       "n": 4
      },
      {
       "q": "What is the child doing?",
       "kind": "action",
       "pic": {
        "img": "ride_bike"
       },
       "pre": "",
       "accept": [
        "riding"
       ],
       "n": 5
      },
      {
       "q": "Is the girl singing?",
       "kind": "yesno",
       "pic": {
        "img": "sing"
       },
       "pre": "",
       "accept": [
        "yes"
       ],
       "n": 6
      },
      {
       "q": "Who has got a dog?",
       "kind": "name",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "walk_dog",
           "x": -10,
           "y": 60,
           "w": 230
          },
          {
           "img": "girl2",
           "x": 210,
           "y": 60,
           "w": 210
          },
          {
           "shape": "label",
           "x": 100,
           "y": 282,
           "text": "Ann"
          },
          {
           "shape": "label",
           "x": 315,
           "y": 282,
           "text": "May"
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "Ann"
       ],
       "n": 7
      },
      {
       "q": "What is under the tree?",
       "kind": "thing",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "tree",
           "x": 60,
           "y": -10,
           "w": 290
          },
          {
           "img": "dog",
           "x": 140,
           "y": 175,
           "w": 120
          }
         ]
        }
       },
       "pre": "a",
       "accept": [
        "dog"
       ],
       "n": 8
      },
      {
       "q": "Is the man old or young?",
       "kind": "choice",
       "pic": {
        "img": "grandfather"
       },
       "pre": "",
       "accept": [
        "old"
       ],
       "n": 9
      }
     ]
    },
    {
     "id": "A4",
     "zh": "第 4 組",
     "items": [
      {
       "q": "Is the dog sleeping or eating?",
       "kind": "choice",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "shape": "sleepdog",
           "x": 90,
           "y": 120,
           "s": 1.3
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "sleeping"
       ],
       "n": 1
      },
      {
       "q": "What colour is the ball?",
       "kind": "colour",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "plain",
         "objects": [
          {
           "shape": "ball",
           "cx": 200,
           "cy": 150,
           "r": 90,
           "fill": "#FF8C1A"
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "orange"
       ],
       "n": 2
      },
      {
       "q": "How many birds are there?",
       "kind": "number",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "garden",
         "objects": [
          {
           "img": "bird",
           "x": 20,
           "y": 160,
           "w": 80
          },
          {
           "img": "bird",
           "x": 100,
           "y": 190,
           "w": 80
          },
          {
           "img": "bird",
           "x": 180,
           "y": 150,
           "w": 80
          },
          {
           "img": "bird",
           "x": 260,
           "y": 190,
           "w": 80
          },
          {
           "img": "bird",
           "x": 310,
           "y": 120,
           "w": 80
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "five",
        "5"
       ],
       "n": 3
      },
      {
       "q": "Where is the man?",
       "kind": "place",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "beach",
         "objects": [
          {
           "img": "man",
           "x": 100,
           "y": 50,
           "w": 230
          }
         ]
        }
       },
       "pre": "at the",
       "accept": [
        "beach"
       ],
       "n": 4
      },
      {
       "q": "What is the woman doing?",
       "kind": "action",
       "pic": {
        "img": "walk_dog"
       },
       "pre": "She is",
       "accept": [
        "walking"
       ],
       "n": 5
      },
      {
       "q": "Has the girl got a kite?",
       "kind": "yesno",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "girl1",
           "x": 90,
           "y": 50,
           "w": 240
          }
         ]
        }
       },
       "pre": "",
       "accept": [
        "no"
       ],
       "n": 6
      },
      {
       "q": "What is the girl doing?",
       "kind": "action",
       "pic": {
        "img": "read_girl"
       },
       "pre": "She is",
       "accept": [
        "reading"
       ],
       "n": 7
      },
      {
       "q": "What has the boy got?",
       "kind": "thing",
       "pic": {
        "scene": {
         "w": 400,
         "h": 300,
         "bg": "park",
         "objects": [
          {
           "img": "boy2",
           "x": 60,
           "y": 70,
           "w": 220
          },
          {
           "img": "kite",
           "x": 230,
           "y": 10,
           "w": 110
          }
         ]
        }
       },
       "pre": "a",
       "accept": [
        "kite"
       ],
       "n": 8
      },
      {
       "q": "Is the kite red or green?",
       "kind": "choice",
       "pic": {
        "img": "kite"
       },
       "pre": "",
       "accept": [
        "red"
       ],
       "n": 9
      }
     ]
    }
   ],
   "stories": [
    {
     "id": "B1",
     "title": "Ben's kite",
     "panels": [
      {
       "w": 400,
       "h": 300,
       "bg": "park",
       "objects": [
        {
         "img": "man",
         "x": 10,
         "y": 40,
         "w": 230
        },
        {
         "shape": "line",
         "x1": 300,
         "y1": 210,
         "x2": 312,
         "y2": 60,
         "stroke": "#333",
         "sw": 2
        },
        {
         "img": "boy2",
         "x": 170,
         "y": 95,
         "w": 190
        },
        {
         "img": "kite",
         "x": 262,
         "y": 0,
         "w": 110
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "park",
       "objects": [
        {
         "img": "tree",
         "x": 140,
         "y": -20,
         "w": 290
        },
        {
         "img": "kite",
         "x": 230,
         "y": 30,
         "w": 80
        },
        {
         "img": "boy2",
         "x": 0,
         "y": 95,
         "w": 190
        },
        {
         "img": "sad_boy_face",
         "x": 53,
         "y": 86,
         "w": 84
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "park",
       "objects": [
        {
         "img": "man",
         "x": 10,
         "y": 40,
         "w": 230
        },
        {
         "img": "kite",
         "x": 150,
         "y": 60,
         "w": 90
        },
        {
         "img": "happy_boy",
         "x": 185,
         "y": 110,
         "w": 190
        }
       ]
      }
     ],
     "example": {
      "panel": 1,
      "q": "Where are Ben and his dad?",
      "pre": "in the",
      "a": "park"
     },
     "items": [
      {
       "n": 1,
       "panel": 1,
       "q": "What has Ben got?",
       "pre": "a",
       "accept": [
        "kite"
       ],
       "kind": "thing"
      },
      {
       "n": 2,
       "panel": 1,
       "q": "What colour is the kite?",
       "pre": "",
       "accept": [
        "red"
       ],
       "kind": "colour"
      },
      {
       "n": 3,
       "panel": 2,
       "q": "Where is the kite now?",
       "pre": "in the",
       "accept": [
        "tree"
       ],
       "kind": "place"
      },
      {
       "n": 4,
       "panel": 3,
       "q": "Who gets the kite?",
       "pre": "Ben's",
       "accept": [
        "dad"
       ],
       "kind": "name"
      },
      {
       "n": 5,
       "panel": 3,
       "q": "Is Ben happy or sad now?",
       "pre": "",
       "accept": [
        "happy"
       ],
       "kind": "choice"
      }
     ]
    },
    {
     "id": "B2",
     "title": "Anna's cat",
     "panels": [
      {
       "w": 400,
       "h": 300,
       "bg": "room",
       "objects": [
        {
         "img": "sofa",
         "x": 150,
         "y": 120,
         "w": 240
        },
        {
         "img": "cat",
         "x": 205,
         "y": 128,
         "w": 120
        },
        {
         "img": "girl1",
         "x": 0,
         "y": 100,
         "w": 180
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "room",
       "objects": [
        {
         "img": "cat_walk",
         "x": 20,
         "y": 105,
         "w": 190
        },
        {
         "shape": "ball",
         "cx": 222,
         "cy": 262,
         "r": 18,
         "fill": "#E53935"
        },
        {
         "shape": "line",
         "x1": 248,
         "y1": 250,
         "x2": 266,
         "y2": 244,
         "stroke": "#555",
         "sw": 3
        },
        {
         "shape": "line",
         "x1": 248,
         "y1": 264,
         "x2": 268,
         "y2": 264,
         "stroke": "#555",
         "sw": 3
        },
        {
         "shape": "ball",
         "cx": 300,
         "cy": 262,
         "r": 18,
         "fill": "#FFE033"
        },
        {
         "shape": "ball",
         "cx": 350,
         "cy": 250,
         "r": 18,
         "fill": "#2E6FDE"
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "kitchen",
       "objects": [
        {
         "img": "girl1",
         "x": 10,
         "y": 90,
         "w": 190
        },
        {
         "img": "cat",
         "x": 190,
         "y": 175,
         "w": 140
        },
        {
         "img": "milk",
         "x": 320,
         "y": 195,
         "w": 70
        }
       ]
      }
     ],
     "example": {
      "panel": 1,
      "q": "What is Anna's pet?",
      "pre": "a",
      "a": "cat"
     },
     "items": [
      {
       "n": 1,
       "panel": 1,
       "q": "Where is the cat sleeping?",
       "pre": "on the",
       "accept": [
        "sofa"
       ],
       "kind": "place"
      },
      {
       "n": 2,
       "panel": 2,
       "q": "How many balls are there?",
       "pre": "",
       "accept": [
        "three",
        "3"
       ],
       "kind": "number"
      },
      {
       "n": 3,
       "panel": 2,
       "q": "What is the cat doing?",
       "pre": "It is",
       "accept": [
        "playing",
        "walking"
       ],
       "kind": "action"
      },
      {
       "n": 4,
       "panel": 3,
       "q": "Where are Anna and the cat now?",
       "pre": "in the",
       "accept": [
        "kitchen"
       ],
       "kind": "place"
      },
      {
       "n": 5,
       "panel": 3,
       "q": "What is the cat drinking?",
       "pre": "",
       "accept": [
        "milk"
       ],
       "kind": "thing"
      }
     ]
    },
    {
     "id": "B3",
     "title": "Sam at the beach",
     "panels": [
      {
       "w": 400,
       "h": 300,
       "bg": "beach",
       "objects": [
        {
         "img": "woman",
         "x": 0,
         "y": 50,
         "w": 230
        },
        {
         "img": "boy1",
         "x": 160,
         "y": 95,
         "w": 190
        },
        {
         "shape": "bag",
         "x": 340,
         "y": 245,
         "s": 0.8,
         "fill": "#8E44AD"
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "beach",
       "objects": [
        {
         "shape": "rect",
         "x": 0,
         "y": 100,
         "w": 400,
         "h": 200,
         "fill": "#5DADE2"
        },
        {
         "img": "boy1",
         "x": 115,
         "y": 75,
         "w": 170
        },
        {
         "shape": "rect",
         "x": 0,
         "y": 150,
         "w": 400,
         "h": 150,
         "fill": "#4C9BD6"
        },
        {
         "shape": "line",
         "x1": 110,
         "y1": 151,
         "x2": 290,
         "y2": 151,
         "stroke": "#FFFFFF",
         "sw": 4
        },
        {
         "shape": "line",
         "x1": 128,
         "y1": 138,
         "x2": 112,
         "y2": 126,
         "stroke": "#FFFFFF",
         "sw": 3
        },
        {
         "shape": "line",
         "x1": 272,
         "y1": 138,
         "x2": 288,
         "y2": 126,
         "stroke": "#FFFFFF",
         "sw": 3
        },
        {
         "shape": "line",
         "x1": 20,
         "y1": 200,
         "x2": 90,
         "y2": 200,
         "stroke": "#FFFFFF",
         "sw": 3
        },
        {
         "shape": "line",
         "x1": 310,
         "y1": 205,
         "x2": 380,
         "y2": 205,
         "stroke": "#FFFFFF",
         "sw": 3
        },
        {
         "img": "fish",
         "x": 40,
         "y": 215,
         "w": 90
        },
        {
         "img": "fish",
         "x": 260,
         "y": 225,
         "w": 90
        }
       ]
      },
      {
       "w": 400,
       "h": 300,
       "bg": "beach",
       "objects": [
        {
         "img": "woman",
         "x": 0,
         "y": 50,
         "w": 230
        },
        {
         "img": "ice_cream",
         "x": 150,
         "y": 120,
         "w": 70
        },
        {
         "img": "boy1",
         "x": 190,
         "y": 95,
         "w": 190
        },
        {
         "img": "ice_cream",
         "x": 300,
         "y": 140,
         "w": 60
        }
       ]
      }
     ],
     "example": {
      "panel": 1,
      "q": "Where are Sam and his mum?",
      "pre": "at the",
      "a": "beach"
     },
     "items": [
      {
       "n": 1,
       "panel": 1,
       "q": "What colour is Mum's bag?",
       "pre": "",
       "accept": [
        "purple"
       ],
       "kind": "colour"
      },
      {
       "n": 2,
       "panel": 2,
       "q": "What is Sam doing?",
       "pre": "He is",
       "accept": [
        "swimming"
       ],
       "kind": "action"
      },
      {
       "n": 3,
       "panel": 2,
       "q": "How many fish can you see?",
       "pre": "",
       "accept": [
        "two",
        "2"
       ],
       "kind": "number"
      },
      {
       "n": 4,
       "panel": 3,
       "q": "What are Sam and his mum eating?",
       "pre": "",
       "accept": [
        "ice cream",
        "ice creams"
       ],
       "kind": "thing"
      },
      {
       "n": 5,
       "panel": 3,
       "q": "Is Sam happy or sad?",
       "pre": "",
       "accept": [
        "happy"
       ],
       "kind": "choice"
      }
     ]
    }
   ]
  }
 },
 "advice": {
  "note": "建議規則（04_分數區間建議_文字稿.md，太一 2026-11-29 確認「照建議」）。改話術或區間只改這裡。盾牌是估算，劍橋沒有公布換算。 超前（noRed）：只要有一個 Part 是紅色就降成穩定，避免聽力口說滿分把讀寫的大洞蓋掉。",
  "partColour": {
   "redMax": 2,
   "yellowMax": 3,
   "spRed": 50,
   "spGreen": 80
  },
  "bands": [
   {
    "id": "ahead",
    "min": 13,
    "label": "超前",
    "colour": "green",
    "read": "已經接近滿分，剩下的是細節。",
    "strategy": "每週一份官方題目，只修錯題；口說練「多講一句」。",
    "books": "官方 Pre A1 Starters 4 為主，做完再加 Starters 3。",
    "pace": "W2–W6 可以縮短題型教學，多出來的時間做完整模擬；考完可接著準備 Movers。",
    "parent": "今天做了模擬考，孩子的基礎很好，大部分題型都已經會了。接下來會用官方題目練細節，目標是拿到最高分。",
    "noRed": true
   },
   {
    "id": "steady",
    "min": 10,
    "label": "穩定",
    "colour": "blue",
    "read": "大部分題型會了，有幾個弱點。",
    "strategy": "弱點題型優先練，其餘維持手感。",
    "books": "Mini Trainer 只做弱點 Part 的講解頁，加上官方 Starters 4。",
    "pace": "照原本 8 週，但把紅色的 Part 提前到最近兩堂。",
    "parent": "孩子大部分題型都會，{weak}這幾個地方需要加強，接下來幾週會先針對這些練。"
   },
   {
    "id": "build",
    "min": 7,
    "label": "需加強",
    "colour": "yellow",
    "read": "題型還不熟，部分單字也不夠。",
    "strategy": "照原規劃一週兩個題型，單字缺口同步補。",
    "books": "Mini Trainer 整本照順序（第一份帶著做、第二份當 W6 小模擬），官方 Starters 4 留到 W7。",
    "pace": "照原本 8 週。",
    "parent": "這是孩子剛開始接觸劍橋的題型，有一些題型還不熟，這很正常。接下來會一週教兩種題型，在家每天用 App 練 10 分鐘，會穩定進步。"
   },
   {
    "id": "base",
    "min": 0,
    "label": "基礎不足",
    "colour": "red",
    "read": "單字量、字母、數字還沒到位，題型還談不上。",
    "strategy": "前 3 週先打底：字母名稱、數字 1–20、Starters 核心單字；題型從最簡單的開始（讀寫 P1、P3，聽力 P3）。",
    "books": "Fun for Starters（第 4 版）挑主題單元，加上官方免費 Wordlist Picture Book 練看圖說字；Mini Trainer 從 W4 開始。",
    "pace": "目標改成「每卷至少 2–3 盾、上考場不怕」，要先跟家長溝通期待。",
    "parent": "這次模擬看得出孩子的單字和字母還需要先打底。劍橋兒童英檢沒有及格不及格，每個孩子都會拿到證書；我們前三週先把基礎補起來，再練題型，目標是讓他上考場不緊張、拿出真實程度。"
   }
  ],
  "paperRules": {
   "gap": "{paper}比另外兩卷低 2 盾以上：{paper}每堂課固定多給 15 分鐘。",
   "spLow": "口說只有 {n} 盾：優先處理。W2 起每堂都練 10 分鐘問答，先背「自我介紹固定稿」。",
   "rwLow": "讀寫比聽力低 2 盾以上：通常是拼字問題，看下面「錯題病根」的「拼字」。",
   "lLow": "聽力比讀寫低 2 盾以上：通常是字母名稱、數字、人名聽不出來，看下面「錯題病根」的「字母」「數字」。"
  },
  "parts": {
   "L1": {
    "short": "聽名字找人",
    "red": "人名 20 個先會「聽得出來」；動作詞（kick、ride、read、eat、fly a kite）配圖。",
    "yellow": "上課先「說出圖上每個人在做什麼」，再聽；練抓「with the…／on the…」這種描述。",
    "green": "做官方題維持。"
   },
   "L2": {
    "short": "聽拼字和數字",
    "red": "字母名稱一個一個重練（特別是 G/J、A/E/I、Y、W、double）；數字 1–20 聽寫。",
    "yellow": "每堂開頭 3 分鐘「老師拼、學生寫」快問快答；練「How do you spell…?」。",
    "green": "檢查大寫小寫有沒有寫清楚（不扣分，但要看得懂）。"
   },
   "L3": {
    "short": "聽對話選圖",
    "red": "先確認三張圖的單字都會說；教「先看圖、預測會聽到什麼」。",
    "yellow": "練陷阱：先說不會／不是，最後才說答案（No, I can't… But I can…）。",
    "green": "維持。"
   },
   "L4": {
    "short": "聽指令塗色",
    "red": "顏色 11 個＋介系詞 7 個（in/on/under/next to/in front of/behind/between）用實物擺放練。",
    "yellow": "練 in front of ↔ behind 這組最常錯的；練「有一個不用塗」。",
    "green": "維持。"
   },
   "RW1": {
    "short": "看圖判斷對錯",
    "red": "單複數概念（a cat ↔ cats）；看圖說「This is a…」。",
    "yellow": "練「名稱對了但單複數錯」的陷阱。",
    "green": "維持。"
   },
   "RW2": {
    "short": "看圖寫 yes/no",
    "red": "句子拆成「誰＋在做什麼＋在哪裡」三塊，逐塊比對圖。",
    "yellow": "練數量、顏色、動作這三種常見錯法；提醒寫 yes/no，不是打勾打叉。",
    "green": "維持。"
   },
   "RW3": {
    "short": "拼字",
    "red": "單字拼寫回到單字大冒險拼字磚和練習關卡「拼字練功」；先數格子數。",
    "yellow": "練「先看格子數＋第一個字母」策略。",
    "green": "維持。"
   },
   "RW4": {
    "short": "讀短文填空",
    "red": "先教「這題是抄，答案都在框裡」；讀懂空格前後的字。練習關卡「讀句填空」從第 0 層開始。",
    "yellow": "練用單複數、a/an 判斷該選哪個字；抄完逐字母對一次。",
    "green": "維持。"
   },
   "RW5": {
    "short": "看圖故事回答問題",
    "red": "疑問詞 who/what/where/how many/what colour 先教會；練「只寫一個字」。練習關卡「看圖回答」先做問句類型。",
    "yellow": "練看圖找答案、不要寫整句；拼字要對。",
    "green": "維持。"
   },
   "S1": {
    "short": "指圖和擺放",
    "red": "介系詞動作化（拿實物放 on/under/next to）；Where's the…? 用手指。",
    "yellow": "練不熟的介系詞組合。",
    "green": "維持。"
   },
   "S2": {
    "short": "看圖回答",
    "red": "What's this? / What colour? / How many? 一個字回答；What's he doing? 用 V-ing。",
    "yellow": "練「Tell me about…」至少說兩句（It's red. It's on the table.）。",
    "green": "練多說一點、加形容詞。"
   },
   "S3": {
    "short": "小卡問答",
    "red": "Have you got…? → Yes, I have. / No, I haven't. 句型練熟。",
    "yellow": "練 favourite 問題要有固定答案。",
    "green": "維持。"
   },
   "S4": {
    "short": "回答關於自己的問題",
    "red": "自我介紹固定稿：年齡、家人、朋友名字、最喜歡的顏色／動物／食物／運動、會不會游泳。",
    "yellow": "練聽懂問題的變化（Who's your friend? ↔ What's your friend's name?）。",
    "green": "維持。"
   }
  },
  "obs": {
   "silence": "沉默超過 5 秒 {n} 次：教 \"Sorry, I don't understand.\" / \"Pardon?\"，每堂演練。",
   "quiet": "太小聲：練「大聲回答」遊戲。"
  },
  "tagMin": 2,
  "tags": {
   "letter": {
    "zh": "字母",
    "means": "字母名稱聽寫",
    "practice": "每堂開頭老師拼、學生寫；G/J、A/E/I、Y 特別練。"
   },
   "number": {
    "zh": "數字",
    "means": "數字 1–20",
    "practice": "數字聽寫、How many…? 數圖上東西。"
   },
   "name": {
    "zh": "人名",
    "means": "官方人名",
    "practice": "人名配對、拼人名。"
   },
   "colour": {
    "zh": "顏色",
    "means": "11 個顏色",
    "practice": "塗色、What colour…? 問答。"
   },
   "prep": {
    "zh": "介系詞",
    "means": "in/on/under/next to/in front of/behind/between",
    "practice": "拿實物擺放、Where's the…? 用手指。"
   },
   "action": {
    "zh": "動作",
    "means": "現在進行式 V-ing",
    "practice": "看圖說「He's riding…」。"
   },
   "plural": {
    "zh": "單複數",
    "means": "a/an、-s、不規則（feet、mice）",
    "practice": "This is a… / These are… 打勾叉。"
   },
   "spell": {
    "zh": "拼字",
    "means": "意思對了，字母拼錯",
    "practice": "練習關卡「拼字練功」＋單字大冒險拼字磚。"
   },
   "vocab": {
    "zh": "單字量",
    "means": "不認識這個字",
    "practice": "把字排進單字大冒險。"
   },
   "wh": {
    "zh": "疑問詞與句型",
    "means": "who/what/where/how many、Have you got…?、Can you…?",
    "practice": "練習關卡「看圖回答」的問句類型。"
   },
   "trap": {
    "zh": "陷阱",
    "means": "先否定後肯定、多一個干擾",
    "practice": "聽完整句再選，不要聽到第一個字就選。"
   }
  },
  "books": [
   {
    "name": "Pre A1 Starters 4（官方，三份全真題）",
    "use": "W7 全真模擬＋W8 錯題回補；超前程度可以提早用。",
    "have": true
   },
   {
    "name": "Pre A1 Starters 3（官方，同為 2018 新格式）",
    "use": "超前程度做完 Starters 4 之後。",
    "have": true
   },
   {
    "name": "Wordlist Picture Book（官方免費）",
    "use": "每堂口說暖身、看圖說字。",
    "have": true
   },
   {
    "name": "Pre A1 Starters Mini Trainer",
    "use": "W2–W6 題型教學主教材；穩定、需加強程度首選。",
    "have": false
   },
   {
    "name": "Fun for Starters（第 4 版）",
    "use": "基礎不足時挑主題單元；考完想接 Movers 也能繼續。",
    "have": false
   },
   {
    "name": "Storyfun for Starters（第 2 版）",
    "use": "選用；孩子覺得考題無聊時穿插。",
    "have": false
   }
  ]
 }
};
