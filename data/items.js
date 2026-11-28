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
       "zh": "騎車女孩"
      },
      {
       "n": 2,
       "name": "Ben",
       "answer": "pBook",
       "zh": "看書男人"
      },
      {
       "n": 3,
       "name": "Sue",
       "answer": "pDog",
       "zh": "牽狗女人"
      },
      {
       "n": 4,
       "name": "Matt",
       "answer": "pIce",
       "zh": "吃冰男孩"
      },
      {
       "n": 5,
       "name": "Anna",
       "answer": "pKite",
       "zh": "放風箏女孩"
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
       ]
      },
      {
       "n": 2,
       "q": "How many fish has Kim got?",
       "kind": "number",
       "accept": [
        "12",
        "twelve"
       ]
      },
      {
       "n": 3,
       "q": "What is the name of Kim's friend?",
       "kind": "name",
       "accept": [
        "Grace"
       ]
      },
      {
       "n": 4,
       "q": "How old is Kim's brother?",
       "kind": "number",
       "accept": [
        "15",
        "fifteen"
       ]
      },
      {
       "n": 5,
       "q": "How many books are in Kim's bag?",
       "kind": "number",
       "accept": [
        "7",
        "seven"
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
       "zh": "桌上"
      },
      {
       "n": 2,
       "ball": "b3",
       "answer": "green",
       "zh": "箱子裡"
      },
      {
       "n": 3,
       "ball": "b4",
       "answer": "yellow",
       "zh": "沙發後面"
      },
      {
       "n": 4,
       "ball": "b7",
       "answer": "orange",
       "zh": "狗嘴裡"
      },
      {
       "n": 5,
       "ball": "b5",
       "answer": "pink",
       "zh": "門旁邊"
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
       "answer": true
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
       "answer": false
      },
      {
       "n": 3,
       "pic": {
        "img": "clock"
       },
       "text": "This is a clock.",
       "answer": true
      },
      {
       "n": 4,
       "pic": {
        "img": "trousers"
       },
       "text": "This is a skirt.",
       "answer": false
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
       "answer": true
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
        "img": "bowl",
        "x": 488,
        "y": 262,
        "w": 52
       },
       {
        "img": "cake",
        "x": 535,
        "y": 246,
        "w": 60
       },
       {
        "img": "table",
        "x": 470,
        "y": 250,
        "w": 240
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
       "answer": "yes"
      },
      {
       "n": 2,
       "text": "The man is drinking milk.",
       "answer": "no"
      },
      {
       "n": 3,
       "text": "There are two cats next to the window.",
       "answer": "yes"
      },
      {
       "n": 4,
       "text": "The dog is sleeping.",
       "answer": "yes"
      },
      {
       "n": 5,
       "text": "The girl is standing.",
       "answer": "no"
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
       "answer": "goat"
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
       "answer": "snake"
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
       "answer": "frog"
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
       "answer": "tiger"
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
       "answer": "hippo"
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
       "answer": "hands"
      },
      {
       "n": 2,
       "answer": "tail"
      },
      {
       "n": 3,
       "answer": "bananas"
      },
      {
       "n": 4,
       "answer": "zoo"
      },
      {
       "n": 5,
       "answer": "friends"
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
       ]
      },
      {
       "n": 2,
       "panel": 1,
       "q": "What colour is it?",
       "pre": "",
       "accept": [
        "red"
       ]
      },
      {
       "n": 3,
       "panel": 2,
       "q": "Which animal runs with the ball?",
       "pre": "a",
       "accept": [
        "dog"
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
       ]
      },
      {
       "n": 5,
       "panel": 3,
       "q": "Is Lucy happy or sad now?",
       "pre": "",
       "accept": [
        "happy"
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
        "img": "girl2",
        "x": 470,
        "y": 250,
        "w": 190
       },
       {
        "img": "drawing",
        "x": 575,
        "y": 350,
        "w": 80
       },
       {
        "img": "boy1",
        "x": 600,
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
         "expect": "用手指"
        },
        {
         "n": 2,
         "say": "Where's the dog?",
         "expect": "用手指"
        },
        {
         "n": 3,
         "say": "Where's the cake?",
         "expect": "用手指"
        },
        {
         "n": 4,
         "say": "Put the shell under the tree.",
         "expect": "把貝殼卡放到樹下"
        },
        {
         "n": 5,
         "say": "Put the apple on the table.",
         "expect": "把蘋果卡放到桌上"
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
         "expect": "cake"
        },
        {
         "n": 7,
         "say": "What colour is the ball?",
         "expect": "red"
        },
        {
         "n": 8,
         "say": "How many children are there?",
         "expect": "two"
        },
        {
         "n": 9,
         "say": "What's the girl doing?",
         "expect": "drawing（painting 也可）"
        },
        {
         "n": 10,
         "say": "Tell me about the dog.",
         "expect": "It's brown. / It's under the tree.（說出一句就給分）"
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
         "expect": "shell"
        },
        {
         "n": 12,
         "say": "Have you got a cat?",
         "expect": "Yes, I have. / No, I haven't."
        },
        {
         "n": 13,
         "say": "What's your favourite fruit?",
         "expect": "任一水果"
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
         "expect": "數字"
        },
        {
         "n": 15,
         "say": "Who's your friend?",
         "expect": "名字"
        },
        {
         "n": 16,
         "say": "What's your favourite colour?",
         "expect": "顏色"
        },
        {
         "n": 17,
         "say": "Can you swim?",
         "expect": "Yes, I can. / No, I can't."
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
 ]
};
