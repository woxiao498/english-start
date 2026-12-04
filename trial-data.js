const trialLessons = [
  {
    "id": "first-hello",
    "number": "第一课",
    "title": "和新同学打个招呼",
    "scene": "实训课换了搭档，你们第一次见面。",
    "goal": "用一句英语说自己的名字。",
    "example": {
      "english": "Hi, I’m Lin.",
      "parts": [
        "Hi, ",
        "I’m ",
        "Lin."
      ],
      "meanings": [
        {
          "english": "Hi",
          "chinese": "你好"
        },
        {
          "english": "I’m Lin",
          "chinese": "我是 Lin"
        }
      ],
      "chinese": "你好，我是 Lin。",
      "teaching": [
        "Hi 先打招呼；I’m 后面接说话人自己的名字，不是对方的名字。换了人，前面不动，只换最后的名字。"
      ],
      "extraExample": {
        "title": "换个人说，看看哪儿变了",
        "lines": [
          [
            "Hi, I’m Lin.",
            "Lin 在自我介绍。"
          ],
          [
            "Hi, I’m Jia.",
            "换成 Jia 在说，名字才跟着换。"
          ]
        ]
      }
    },
    "build": {
      "prompt": "现在轮到你。假设你叫 Lin，点卡片拼出「你好，我是 Lin」。",
      "tiles": [
        {
          "id": "name",
          "text": "Lin",
          "hint": "人名放在 I’m 后面。准备好后，把 Lin 接上。"
        },
        {
          "id": "hi",
          "text": "Hi",
          "hint": "Hi 是打招呼，放在句子开头。"
        },
        {
          "id": "im",
          "text": "I’m",
          "hint": "I’m 是「我是」。先说 Hi，再点 I’m。"
        }
      ],
      "order": [
        "hi",
        "im",
        "name"
      ]
    },
    "transfer": {
      "english": "Hi, I’m Chen.",
      "prompt": "这次换了个人。对方在说什么？",
      "options": [
        {
          "id": "other",
          "label": "你好，我是 Lin。",
          "hint": "前半句没变，但这次 I’m 后面是 Chen，不是 Lin。"
        },
        {
          "id": "self",
          "label": "你好，我是 Chen。"
        },
        {
          "id": "question",
          "label": "你好，你叫什么名字？",
          "hint": "这句没有在问名字。I’m 是「我是」，对方是在说自己是谁。"
        }
      ],
      "answer": "self",
      "success": "认对了！这次说话的人叫 Chen。"
    },
    "letters": [
      {
        "upper": "H",
        "lower": "h",
        "speech": "aitch"
      },
      {
        "upper": "I",
        "lower": "i",
        "speech": "eye"
      },
      {
        "upper": "M",
        "lower": "m",
        "speech": "em"
      },
      {
        "upper": "L",
        "lower": "l",
        "speech": "ell"
      },
      {
        "upper": "N",
        "lower": "n",
        "speech": "en"
      }
    ],
    "done": {
      "title": "你可以用英语介绍自己了",
      "subtitle": "见到新搭档时，先打招呼，再说自己的名字。",
      "english": "Hi, I’m …",
      "practice": "把最后换成自己的名字。在心里默读就行，想说也可以。"
    }
  },
  {
    "id": "ask-name",
    "number": "第二课",
    "title": "问对方名字",
    "scene": "你刚说完自己的名字，新搭档还没介绍自己。",
    "goal": "用一句英语问对方叫什么。",
    "stepLabels": [
      "先看一句",
      "拼一句",
      "选一句"
    ],
    "example": {
      "english": "What’s your name?",
      "chinese": "你叫什么名字？",
      "meanings": [
        {
          "english": "your name",
          "chinese": "你的名字"
        },
        {
          "english": "What’s",
          "chinese": "这里用来问「是什么」"
        }
      ],
      "teaching": [
        "先用 What’s 开口问，再接 your name（你的名字）。your 说的是对方的，不是自己的。自己回答时，用 I’m 加自己的名字。"
      ],
      "extraExample": {
        "title": "哪句是问，哪句是答？",
        "lines": [
          [
            "What’s your name?",
            "说话的人在问对方叫什么。"
          ],
          [
            "I’m Tao.",
            "Tao 在回答，用的是自己的名字。"
          ]
        ]
      }
    },
    "build": {
      "prompt": "点卡片拼出「你叫什么名字？」。",
      "tiles": [
        {
          "id": "name",
          "text": "name",
          "hint": "name 是「名字」。先用 What’s 来提问。"
        },
        {
          "id": "whats",
          "text": "What’s"
        },
        {
          "id": "your",
          "text": "your",
          "hint": "先点 What’s，再说「你的名字」your name。"
        }
      ],
      "order": [
        "whats",
        "your",
        "name"
      ],
      "hints": {
        "1": "your name 是「你的名字」。先点 your，再点 name。"
      }
    },
    "transfer": {
      "title": "选一句来问名字",
      "prompt": "新搭档还没说名字。选一句英语来问他。",
      "options": [
        {
          "id": "ask",
          "label": "What’s your name?"
        },
        {
          "id": "intro",
          "label": "Hi, I’m Lin.",
          "hint": "这句是在介绍自己。要问对方，可以找含有 your name（你的名字）的句子。"
        },
        {
          "id": "meet",
          "label": "Nice to meet you.",
          "hint": "这句是「很高兴认识你」，没有问名字。"
        }
      ],
      "answer": "ask",
      "success": "问对了！对方可以回答：I’m Chen.（我是 Chen。）",
      "englishOptions": true
    },
    "done": {
      "title": "你会问对方的名字了",
      "subtitle": "说完自己的名字，再问对方叫什么。",
      "english": "What’s your name?",
      "practice": "想象新搭档就坐在旁边，在心里问一句就行。"
    }
  },
  {
    "id": "first-conversation",
    "number": "第三课",
    "title": "聊完第一段对话",
    "scene": "这次新搭档先开口。你叫 Lin，对方叫 Chen。",
    "goal": "接上两句，跟新搭档聊完一小段。",
    "stepLabels": [
      "看对话",
      "接一句",
      "换个场景"
    ],
    "example": {
      "title": "先看一段对话",
      "english": "Hi, I’m Chen. What’s your name? Hi, I’m Lin. Nice to meet you. Nice to meet you, too.",
      "dialogue": [
        {
          "speaker": "搭档 · Chen",
          "english": "Hi, I’m Chen. What’s your name?",
          "chinese": "你好，我是 Chen。你叫什么名字？"
        },
        {
          "speaker": "你 · Lin",
          "english": "Hi, I’m Lin.",
          "chinese": "你好，我是 Lin。",
          "yours": true
        },
        {
          "speaker": "搭档 · Chen",
          "english": "Nice to meet you.",
          "chinese": "很高兴认识你。"
        },
        {
          "speaker": "你 · Lin",
          "english": "Nice to meet you, too.",
          "chinese": "我也很高兴认识你。",
          "yours": true
        }
      ],
      "teaching": [
        "先看对方在说什么：问名字，就说自己的名字，不用把问题原样问回去。",
        "刚交换过名字，对方说「很高兴认识你」，就不用再报名字。用同一句回应，句尾加 too（也）。"
      ],
      "next": "试着接一句"
    },
    "build": {
      "title": "接上第一句",
      "prompt": "搭档问你的名字。你叫 Lin，该怎么答？",
      "english": "Hi, I’m Chen. What’s your name?",
      "options": [
        {
          "id": "ask",
          "label": "What’s your name?",
          "hint": "这是在反问对方的名字。现在对方想知道你的名字。"
        },
        {
          "id": "chen",
          "label": "Hi, I’m Chen.",
          "hint": "Chen 是对方。你叫 Lin，把自己的名字放在 I’m 后面。"
        },
        {
          "id": "lin",
          "label": "Hi, I’m Lin."
        }
      ],
      "answer": "lin",
      "success": "接上了！你告诉了搭档自己的名字。",
      "englishOptions": true,
      "next": "换个场景"
    },
    "transfer": {
      "title": "对方说「很高兴认识你」",
      "prompt": "另一位同学已经知道你的名字。他这样说，你怎么回？",
      "english": "Nice to meet you.",
      "options": [
        {
          "id": "too",
          "label": "Nice to meet you, too."
        },
        {
          "id": "ask",
          "label": "What’s your name?",
          "hint": "这句是在问名字。对方是在说「很高兴认识你」。"
        },
        {
          "id": "intro",
          "label": "Hi, I’m Lin.",
          "hint": "不用再介绍一遍。想说「我也很高兴认识你」，找句尾有 too（也）的那句。"
        }
      ],
      "answer": "too",
      "success": "接对了。句尾的 too 表示「也」。",
      "englishOptions": true
    },
    "done": {
      "title": "你聊完了第一段英语对话",
      "subtitle": "打招呼、说名字、问名字，再礼貌回一句。现在可以把两个人的名字换一换。",
      "english": "Nice to meet you, too.",
      "practice": "可以在心里分角色读一遍。想开口的话，也可以找人一起说。",
      "audio": "Nice to meet you, too."
    }
  },
  {
    "id": "notice-time",
    "number": "第四课",
    "title": "看懂通知里的时间",
    "scene": "学校贴了一张英文通知。",
    "goal": "先不用读懂每个词，只找活动星期几、几点开始。",
    "stepLabels": [
      "先看讲解",
      "跟着找时间",
      "自己试一次"
    ],
    "example": {
      "title": "先学怎么找时间",
      "english": "The meeting starts at 4 p.m. on Friday.",
      "chinese": "会议星期五下午四点开始。",
      "meanings": [
        {
          "english": "meeting",
          "chinese": "会议"
        },
        {
          "english": "starts at",
          "chinese": "在几点开始：后面跟时刻"
        },
        {
          "english": "a.m. / p.m.",
          "chinese": "上午／下午或晚上：4 p.m. 是下午四点，9 a.m. 是上午九点"
        },
        {
          "english": "on Monday / on Friday",
          "chinese": "在星期一／在星期五"
        }
      ],
      "teaching": [
        "先找 starts at，后面的数字告诉你几点。别漏看 a.m.（上午）和 p.m.（下午／晚上）。",
        "再找 on 后面的星期。这里只用到 Friday（星期五）和 Monday（星期一），不用先背整张星期表。",
        "有时通知给两个时间。问活动开始，就先认 starts，再读它后面的时间；Doors open 说的是开门。"
      ],
      "extraExample": {
        "title": "同一张通知，开门和开始不是一回事",
        "lines": [
          [
            "Doors open at 8:20 a.m. on Friday.",
            "星期五上午 8:20 开门。"
          ],
          [
            "The meeting starts at 8:40 a.m. on Friday.",
            "星期五上午 8:40 才开始。问开始，就看有 starts 的那行，不看哪个时间排在前面。"
          ]
        ]
      },
      "next": "跟着找一次"
    },
    "build": {
      "title": "跟着找时间",
      "prompt": "先找几点，再找星期几。下面带你读一遍。",
      "dialogueLines": [
        "The meeting starts at 9 a.m. on Monday."
      ],
      "guide": "圈住 starts at 后面的 9 a.m.：上午九点。再看 on Monday：星期一。合起来就是星期一上午九点。",
      "options": [
        {
          "id": "am",
          "label": "星期一上午九点"
        },
        {
          "id": "pm",
          "label": "星期一下午九点",
          "hint": "这里写的是 a.m.，不是 p.m.，所以是上午。"
        }
      ],
      "answer": "am",
      "success": "找到了：星期一上午九点。",
      "next": "下一步：自己找时间",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "title": "自己找一次",
      "prompt": "这次通知里有两个时间。只选活动几点开始、星期几。",
      "dialogueLines": [
        "Doors open at 2:30 p.m. on Monday.",
        "The club activity starts at 3 p.m. on Monday."
      ],
      "glossary": [
        [
          "club activity",
          "社团活动"
        ],
        [
          "Doors open",
          "开门；这里指活动开始前可以进场"
        ]
      ],
      "options": [
        {
          "id": "monday",
          "label": "星期一下午三点"
        },
        {
          "id": "friday",
          "label": "星期五下午三点",
          "hint": "几点找对了。再看 on 后面：Monday 是星期一。"
        },
        {
          "id": "doors",
          "label": "星期一下午两点半",
          "hint": "2:30 是开门时间；活动开始要找 starts at 后面的 3 p.m.。"
        }
      ],
      "answer": "monday",
      "success": "3 p.m. 是活动开始；2:30 p.m. 只是开门；on Monday 是星期一。"
    },
    "done": {
      "title": "你找到了通知里的时间",
      "subtitle": "下一次碰到英文通知，可以先找开始时间和星期，不用从头逐词翻译。",
      "english": "starts at 3 p.m. on Monday",
      "practice": "先看 starts at 后面几点，再看 on 后面星期几。",
      "audio": "The club activity starts at 3 p.m. on Monday."
    }
  },
  {
    "id": "notice-place",
    "number": "第五课",
    "title": "看懂通知里的地点",
    "scene": "知道几点之后，还要知道去哪儿。",
    "goal": "先学找集合地点，不用读懂整张通知。",
    "stepLabels": [
      "先看讲解",
      "跟着找地点",
      "自己试一次"
    ],
    "example": {
      "title": "找 Meet in 后面的地方",
      "english": "Meet in Room 203.",
      "chinese": "在 203 室集合。",
      "meanings": [
        {
          "english": "Meet in",
          "chinese": "在……集合"
        },
        {
          "english": "Room 203",
          "chinese": "203 室"
        },
        {
          "english": "school library",
          "chinese": "学校图书馆"
        },
        {
          "english": "classroom",
          "chinese": "教室"
        },
        {
          "english": "computer lab",
          "chinese": "计算机教室；机房"
        }
      ],
      "teaching": [
        "把 meet in 当成一组记。Meet in the school library 是在学校图书馆集合；Meet in the classroom 是在教室集合。换了地方，前面的 meet in 不变。",
        "前一课的 starts at 后面找时刻；这里的 Meet in 后面找地点。地点可以写房间号，也可以写名字，比如 computer lab。"
      ],
      "next": "跟着找一次"
    },
    "build": {
      "title": "跟着找地点",
      "prompt": "只看地点这一行。",
      "dialogueLines": [
        "Meet in the library."
      ],
      "guide": "先认 Meet in（在……集合），再看后面的 the library（图书馆）。合起来：在图书馆集合。",
      "options": [
        {
          "id": "room",
          "label": "203 室",
          "hint": "这句没有 Room 或房间号。"
        },
        {
          "id": "library",
          "label": "图书馆"
        }
      ],
      "answer": "library",
      "success": "这次 Meet in 后面写的是图书馆。",
      "next": "下一步：自己找地点",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "title": "自己找一次",
      "prompt": "这次通知没有写房间号。去哪儿集合？",
      "dialogueLines": [
        "The meeting starts at 4 p.m.",
        "Meet in the computer lab."
      ],
      "glossary": [
        [
          "meeting",
          "会议"
        ]
      ],
      "options": [
        {
          "id": "library",
          "label": "图书馆",
          "hint": "图书馆是 library。再认一下 computer lab。"
        },
        {
          "id": "classroom",
          "label": "普通教室",
          "hint": "这里是 computer lab，不是 classroom。"
        },
        {
          "id": "lab",
          "label": "机房"
        }
      ],
      "answer": "lab",
      "success": "Meet in 后是 the computer lab（机房）；4 p.m. 是开始时间。"
    },
    "done": {
      "title": "你找到了集合地点",
      "subtitle": "时间和地点可以分开找。",
      "english": "Meet in the computer lab.",
      "practice": "遇到不同的校园地点，还是可以先找 Meet in。",
      "audio": "Meet in the computer lab."
    }
  },
  {
    "id": "notice-bring",
    "number": "第六课",
    "title": "看懂通知说要带什么",
    "scene": "有的东西要自己带，有的学校会借。",
    "goal": "分清是哪一边负责准备。",
    "stepLabels": [
      "先看讲解",
      "跟着找物品",
      "自己试一次"
    ],
    "example": {
      "title": "别只盯着物品名",
      "english": "Bring a notebook. The school will lend you a pen.",
      "chinese": "带一本笔记本。学校会借你一支笔。",
      "meanings": [
        {
          "english": "bring",
          "chinese": "带上"
        },
        {
          "english": "lend you",
          "chinese": "借给你"
        },
        {
          "english": "pen",
          "chinese": "笔"
        },
        {
          "english": "pencil",
          "chinese": "铅笔"
        },
        {
          "english": "notebook",
          "chinese": "笔记本"
        }
      ],
      "teaching": [
        "先把动作和物品一起读。Bring a notebook 是带笔记本；换一个物品，Bring a pencil 就是带铅笔。",
        "lend you a pen 是借给你一支笔。笔会由学校借给你，不是另一件要自己带的东西。"
      ],
      "next": "跟着找一次"
    },
    "build": {
      "title": "跟着找要带的东西",
      "prompt": "找 Bring，不是找第一个出现的物品。",
      "dialogueLines": [
        "The school will lend you a notebook.",
        "Bring a pencil."
      ],
      "guide": "第一句是学校借笔记本。第二句才有 Bring，后面是 a pencil：你要带一支铅笔。",
      "options": [
        {
          "id": "notebook",
          "label": "笔记本",
          "hint": "笔记本是在 lend you 后面，是借给你的。"
        },
        {
          "id": "pencil",
          "label": "铅笔"
        }
      ],
      "answer": "pencil",
      "success": "你要带的是铅笔。",
      "next": "下一步：自己找物品",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "title": "自己找一次",
      "prompt": "这次要自己带什么？",
      "dialogueLines": [
        "Bring a pen.",
        "The school will lend you a pencil."
      ],
      "glossary": [
        [
          "pen",
          "笔"
        ],
        [
          "pencil",
          "铅笔"
        ]
      ],
      "options": [
        {
          "id": "pencil",
          "label": "铅笔",
          "hint": "铅笔放在 lend you 后面，是学校借给你的。"
        },
        {
          "id": "pen",
          "label": "笔"
        },
        {
          "id": "both",
          "label": "笔和铅笔",
          "hint": "没有要求两样都带。只看 Bring 后面的东西。"
        }
      ],
      "answer": "pen",
      "success": "Bring a pen：自己带一支笔。"
    },
    "done": {
      "title": "你分清了要带和会借的东西",
      "subtitle": "看到物品名时，先看前面的动作。",
      "english": "Bring a pen.",
      "practice": "Bring 是自己带；lend you 是借给你。",
      "audio": "Bring a pen."
    }
  },
  {
    "id": "notice-whole",
    "number": "第七课",
    "title": "读完一张校园通知",
    "scene": "把前三课学到的线索放回一张短通知。",
    "goal": "从不同的行里分别找时间、地点、物品。",
    "stepLabels": [
      "先看讲解",
      "跟着整理",
      "自己试一次"
    ],
    "example": {
      "title": "一张通知，分三行来读",
      "english": "The meeting starts at 9 a.m. on Monday. Meet in Room 105. Bring a notebook.",
      "chinese": "会议星期一上午九点开始。在 105 室集合。带一本笔记本。",
      "dialogue": [
        {
          "speaker": "时间 · starts at / on",
          "english": "The meeting starts at 9 a.m. on Monday.",
          "chinese": "星期一上午九点开始。"
        },
        {
          "speaker": "地点 · Meet in",
          "english": "Meet in Room 105.",
          "chinese": "在 105 室集合。"
        },
        {
          "speaker": "自带物品 · Bring",
          "english": "Bring a notebook.",
          "chinese": "带一本笔记本。"
        }
      ],
      "teaching": [
        "把前三课的短语拿回来用：starts at 后找几点，Meet in 后找地点，Bring 后找要带的东西。",
        "这张通知的物品换成 notebook 也不用学新规则。先想自己需要哪条信息，再找对应短语。三条信息不一定按同样的顺序出现。"
      ],
      "next": "跟着整理一次"
    },
    "build": {
      "title": "跟着整理一张通知",
      "prompt": "这次地点写在最前面。找齐三条信息。",
      "dialogueLines": [
        "Meet in the library.",
        "The meeting starts at 3 p.m. on Friday.",
        "Bring a pencil."
      ],
      "guide": "Meet in → 图书馆；starts at 3 p.m. on Friday → 星期五下午三点；Bring → 铅笔。",
      "options": [
        {
          "id": "correct",
          "label": "星期五下午三点 · 图书馆 · 带铅笔"
        },
        {
          "id": "am",
          "label": "星期五上午三点 · 图书馆 · 带铅笔",
          "hint": "p.m. 表示这里是下午，再核对时间。"
        }
      ],
      "answer": "correct",
      "success": "三条信息都对上了。",
      "next": "下一步：自己读通知",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "title": "自己读一张新通知",
      "prompt": "选一组和通知完全对得上的信息。",
      "dialogueLines": [
        "Bring a pen. The school will lend you a notebook.",
        "The meeting starts at 4 p.m. on Monday.",
        "Meet in Room 203."
      ],
      "glossary": [
        [
          "pen",
          "笔"
        ],
        [
          "notebook",
          "笔记本"
        ],
        [
          "meeting",
          "会议"
        ]
      ],
      "options": [
        {
          "id": "borrow",
          "label": "星期一下午四点 · 203 室 · 带笔记本",
          "hint": "时间和地点对了。笔记本是学校 lend you（借给你）的。"
        },
        {
          "id": "correct",
          "label": "星期一下午四点 · 203 室 · 带笔"
        },
        {
          "id": "place",
          "label": "星期一下午四点 · 图书馆 · 带笔",
          "hint": "再核对 Meet in 后面的地点。这次有房间号。"
        },
        {
          "id": "time",
          "label": "星期一上午四点 · 203 室 · 带笔",
          "hint": "地点和物品对了。时间写的是 p.m.，这里是下午四点。"
        }
      ],
      "answer": "correct",
      "success": "你找齐了：星期一下午四点，在 203 室，自己带笔。"
    },
    "done": {
      "title": "你读完了一张校园通知",
      "subtitle": "不用逐词翻译，也能从通知里找到要用的信息。",
      "english": "starts at · Meet in · Bring",
      "practice": "这三个线索分别帮你找时间、地点、要带的东西。",
      "audio": "The meeting starts at four p.m. Meet in Room 203. Bring a pen."
    }
  },
  {
    "id": "sentence-core",
    "number": "第八课",
    "title": "读一句：谁做了什么",
    "scene": "先看一个短例子。",
    "goal": "从短句里找做事的人和做的事。",
    "stepLabels": [
      "先看讲解",
      "跟着做",
      "自己试一次"
    ],
    "example": {
      "english": "Mei reads a book.",
      "chinese": "Mei 读一本书。",
      "teaching": [
        "先找是谁，再找动作。Mei 是做事的人，reads 是动作，a book 是读的东西。与其逐个词猜，不如按这三块一起看。动作也可以换：reads a book 是读书，borrows a book 是借书。"
      ],
      "next": "跟着做一次",
      "meanings": [
        {
          "english": "Mei",
          "chinese": "人名"
        },
        {
          "english": "reads",
          "chinese": "读"
        },
        {
          "english": "a book",
          "chinese": "一本书"
        },
        {
          "english": "writes a note",
          "chinese": "写便条"
        },
        {
          "english": "borrows a book",
          "chinese": "借一本书"
        },
        {
          "english": "school library",
          "chinese": "学校图书馆"
        }
      ]
    },
    "build": {
      "dialogueLines": [
        "Bo reads a book."
      ],
      "options": [
        {
          "id": "0",
          "label": "Bo 读书"
        },
        {
          "id": "1",
          "label": "书在读 Bo",
          "hint": "book 是读的对象；做事的人是开头的 Bo。"
        }
      ],
      "answer": "0",
      "linesLanguage": "en",
      "title": "跟着看线索",
      "prompt": "先看下面的拆解，再选一项。",
      "guide": "先看到人名 Bo，再看到 reads a book，所以读书的人是 Bo。",
      "success": "对上了。",
      "next": "下一步：自己试一次",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "dialogueLines": [
        "Mei borrows a book from the school library."
      ],
      "options": [
        {
          "id": "0",
          "label": "Mei 在图书馆读书",
          "hint": "borrows 是借，不是 reads（读）。"
        },
        {
          "id": "1",
          "label": "Mei 从学校图书馆借书"
        },
        {
          "id": "2",
          "label": "Bo 从学校图书馆借书",
          "hint": "这次句子开头的人名是 Mei。"
        }
      ],
      "answer": "1",
      "linesLanguage": "en",
      "glossary": [
        [
          "from",
          "从……"
        ]
      ],
      "title": "自己试一次",
      "prompt": "是谁做了什么？",
      "success": "先找人（Mei），再找动作和对象（borrows a book），最后读书从哪里来（from the school library）。"
    },
    "done": {
      "title": "这一小课学完了",
      "subtitle": "从短句里找做事的人和做的事。",
      "english": "Mei reads a book.",
      "practice": "先找人（Mei），再找动作和对象（borrows a book），最后读书从哪里来（from the school library）。"
    }
  },
  {
    "id": "be-state",
    "number": "第九课",
    "title": "读一句：描述一个状态",
    "scene": "先看一个短例子。",
    "goal": "分清谁怎么样，不把 is 或 are 硬译成「是」。",
    "stepLabels": [
      "先看讲解",
      "跟着做",
      "自己试一次"
    ],
    "example": {
      "english": "The room is quiet.",
      "chinese": "这个房间很安静。",
      "teaching": [
        "is 和 are 能把前面的人或东西和后面的状态连起来。这里 room 是一个房间，配 is；doors 是多扇门，配 are。"
      ],
      "next": "跟着做一次",
      "meanings": [
        {
          "english": "the room",
          "chinese": "这个房间"
        },
        {
          "english": "quiet",
          "chinese": "安静的"
        },
        {
          "english": "open",
          "chinese": "这里表示开放；开着的"
        },
        {
          "english": "closed",
          "chinese": "这里表示不开放；关着的"
        },
        {
          "english": "the doors",
          "chinese": "这些门"
        },
        {
          "english": "computer lab",
          "chinese": "计算机教室；机房"
        },
        {
          "english": "school library",
          "chinese": "学校图书馆"
        },
        {
          "english": "classroom",
          "chinese": "教室"
        }
      ]
    },
    "build": {
      "dialogueLines": [
        "The room is open."
      ],
      "options": [
        {
          "id": "0",
          "label": "房间开着"
        },
        {
          "id": "1",
          "label": "房间很安静",
          "hint": "quiet 才是安静；这一句用的是 open。"
        }
      ],
      "answer": "0",
      "linesLanguage": "en",
      "title": "跟着看线索",
      "prompt": "先看下面的拆解，再选一项。",
      "guide": "room 是房间，open 是开着。is 把房间和它的状态连起来。",
      "success": "对上了。",
      "next": "下一步：自己试一次",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "dialogueLines": [
        "The doors are open.",
        "The computer lab is closed."
      ],
      "options": [
        {
          "id": "0",
          "label": "机房开放",
          "hint": "open 描述的是门。机房那句用了 closed。"
        },
        {
          "id": "1",
          "label": "机房不开放"
        },
        {
          "id": "2",
          "label": "机房很安静",
          "hint": "机房那句用的是 closed，不是 quiet。"
        }
      ],
      "answer": "1",
      "linesLanguage": "en",
      "title": "自己试一次",
      "prompt": "机房现在是什么状态？",
      "success": "先找题目问的对象，再读同一句里 is / are 后面的状态。不要把门的状态套到机房。"
    },
    "done": {
      "title": "这一小课学完了",
      "subtitle": "分清谁怎么样，不把 is 或 are 硬译成「是」。",
      "english": "The room is quiet.",
      "practice": "先找题目问的对象，再读同一句里 is / are 后面的状态。不要把门的状态套到机房。"
    }
  },
  {
    "id": "time-verbs",
    "number": "第十课",
    "title": "看时间，分清平时和过去",
    "scene": "先看一个短例子。",
    "goal": "用时间词读懂动作发生在平时还是过去。",
    "stepLabels": [
      "先看讲解",
      "跟着做",
      "自己试一次"
    ],
    "example": {
      "english": "I play basketball every day. I played basketball yesterday.",
      "chinese": "我每天打篮球。我昨天打了篮球。",
      "teaching": [
        "every day 常说习惯；yesterday 明确在过去。play 变成 played 是这类动词的一种过去式变化，不是所有动词都加 -ed。"
      ],
      "next": "跟着做一次",
      "meanings": [
        {
          "english": "play basketball",
          "chinese": "打篮球"
        },
        {
          "english": "every day",
          "chinese": "每天"
        },
        {
          "english": "yesterday",
          "chinese": "昨天"
        },
        {
          "english": "after class",
          "chinese": "下课后"
        },
        {
          "english": "study / studied",
          "chinese": "学习／学习了"
        },
        {
          "english": "classroom",
          "chinese": "教室"
        },
        {
          "english": "school library",
          "chinese": "学校图书馆"
        }
      ]
    },
    "build": {
      "dialogueLines": [
        "I played basketball yesterday."
      ],
      "options": [
        {
          "id": "0",
          "label": "昨天打了篮球"
        },
        {
          "id": "1",
          "label": "每天都打篮球",
          "hint": "这一句是 yesterday，不是 every day。"
        }
      ],
      "answer": "0",
      "linesLanguage": "en",
      "title": "跟着看线索",
      "prompt": "先看下面的拆解，再选一项。",
      "guide": "先看到 yesterday，再核对 played。两处都指向过去。",
      "success": "对上了。",
      "next": "下一步：自己试一次",
      "backLabel": "回看讲解"
    },
    "transfer": {
      "dialogueLines": [
        "I study in the classroom every day.",
        "Yesterday, I studied in the school library."
      ],
      "options": [
        {
          "id": "0",
          "label": "在教室",
          "hint": "教室跟着 every day，是平时的地点。"
        },
        {
          "id": "1",
          "label": "在学校图书馆"
        }
      ],
      "answer": "1",
      "linesLanguage": "en",
      "title": "自己试一次",
      "prompt": "说话的人昨天在哪里学习？",
      "success": "先按题目找 Yesterday，再从同一句读出地点。every day 说平时，不能拿那句回答昨天的事。"
    },
    "done": {
      "title": "这一小课学完了",
      "subtitle": "用时间词读懂动作发生在平时还是过去。",
      "english": "I play basketball every day. I played basketball yesterday.",
      "practice": "先按题目找 Yesterday，再从同一句读出地点。every day 说平时，不能拿那句回答昨天的事。"
    }
  }
];
