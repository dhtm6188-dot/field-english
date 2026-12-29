// Shared by the panorama picker and the conversation directory.
const dialogueTopics = [
  {
    "key": "problems",
    "en": "Everyday problems",
    "zh": "生活小麻烦",
    "ids": [
      "wrong-order",
      "missing-package",
      "double-charge",
      "clogged-toilet",
      "no-heat",
      "short-haircut",
      "lost-bag",
      "canceled-flight",
      "price-check",
      "noisy-neighbor"
    ],
    "sources": {
      "wrong-order": "fastfood",
      "missing-package": "entryway",
      "double-charge": "bank",
      "clogged-toilet": "bathroom",
      "no-heat": "living",
      "short-haircut": "salon",
      "lost-bag": "airport",
      "canceled-flight": "airport",
      "price-check": "market",
      "noisy-neighbor": "homes"
    }
  },
  {
    "key": "social",
    "zh": "美国生活中的人情世故",
    "en": "Everyday social skills in the US",
    "ids": [
      "first-meeting",
      "coffee-chat",
      "join-in",
      "compliment",
      "wrap-up",
      "make-plans",
      "rain-check",
      "running-late",
      "potluck",
      "split-check",
      "pay-back",
      "ask-favor",
      "say-no",
      "roommate-rules",
      "private-question",
      "push-back",
      "share-credit",
      "my-bad",
      "bad-news",
      "follow-up"
    ],
    "sources": {
      "first-meeting": "backyard",
      "coffee-chat": "cafe",
      "join-in": "campus",
      "compliment": "clothing",
      "wrap-up": "conference",
      "make-plans": "park",
      "rain-check": "pub",
      "running-late": "cinema",
      "potluck": "familymeal",
      "split-check": "diner",
      "pay-back": "bistro",
      "ask-favor": "moving",
      "say-no": "reception",
      "roommate-rules": "dorm",
      "private-question": "salon",
      "push-back": "meeting",
      "share-credit": "classroom",
      "my-bad": "living",
      "bad-news": "balcony",
      "follow-up": "office"
    },
    "sections": [
      {
        "zh": "初识与寒暄",
        "en": "Small talk",
        "ids": [
          "first-meeting",
          "coffee-chat",
          "join-in",
          "compliment",
          "wrap-up"
        ]
      },
      {
        "zh": "邀约与聚餐",
        "en": "Making plans",
        "ids": [
          "make-plans",
          "rain-check",
          "running-late",
          "potluck",
          "split-check"
        ]
      },
      {
        "zh": "帮忙与边界",
        "en": "Setting boundaries",
        "ids": [
          "pay-back",
          "ask-favor",
          "say-no",
          "roommate-rules",
          "private-question"
        ]
      },
      {
        "zh": "分歧与修复",
        "en": "Difficult conversations",
        "ids": [
          "push-back",
          "share-credit",
          "my-bad",
          "bad-news",
          "follow-up"
        ]
      }
    ]
  },
  {
    "key": "subtext",
    "zh": "美国生活中的潜台词",
    "en": "Reading between the lines",
    "ids": [
      "movie-plans",
      "second-helping",
      "lobby-hello",
      "coffee-sometime",
      "cold-room",
      "late-host",
      "gift-fit",
      "interesting-idea",
      "perfect-timing",
      "group-talk",
      "dinner-invite",
      "one-more"
    ],
    "sources": {
      "movie-plans": "cinema",
      "second-helping": "diner",
      "lobby-hello": "reception",
      "coffee-sometime": "conference",
      "cold-room": "dorm",
      "late-host": "backyard",
      "gift-fit": "clothing",
      "interesting-idea": "meeting",
      "perfect-timing": "park",
      "group-talk": "classroom",
      "dinner-invite": "familymeal",
      "one-more": "campus"
    },
    "sections": [
      {
        "zh": "委婉拒绝",
        "en": "Soft refusals",
        "ids": [
          "movie-plans",
          "second-helping"
        ]
      },
      {
        "zh": "客套寒暄",
        "en": "Small talk",
        "ids": [
          "lobby-hello",
          "coffee-sometime"
        ]
      },
      {
        "zh": "言外暗示",
        "en": "Hints",
        "ids": [
          "cold-room",
          "late-host"
        ]
      },
      {
        "zh": "不满与顾虑",
        "en": "Reservations",
        "ids": [
          "gift-fit",
          "interesting-idea"
        ]
      },
      {
        "zh": "玩笑与反话",
        "en": "Irony",
        "ids": [
          "perfect-timing",
          "group-talk"
        ]
      },
      {
        "zh": "真实邀请",
        "en": "Invitations",
        "ids": [
          "dinner-invite",
          "one-more"
        ]
      }
    ]
  },
  {
    "key": "food",
    "zh": "餐饮与美食",
    "en": "Food & drink",
    "ids": [
      "diner",
      "chinese",
      "bistro",
      "fastfood",
      "pizza",
      "bakery",
      "dessert",
      "cafe",
      "pub",
      "buffet",
      "kitchenpro",
      "familymeal"
    ]
  },
  {
    "key": "shopping",
    "zh": "购物与消费",
    "en": "Shopping",
    "ids": [
      "mall",
      "clothing",
      "shoes",
      "furniture",
      "hardware",
      "electronics",
      "convenience",
      "market",
      "farmers",
      "salon",
      "laundromat"
    ]
  },
  {
    "key": "travel",
    "zh": "交通出行",
    "en": "Travel",
    "ids": [
      "street",
      "airport",
      "subway",
      "station",
      "hotel",
      "fuel",
      "parking"
    ]
  },
  {
    "key": "errands",
    "zh": "社区办事",
    "en": "Errands",
    "ids": [
      "immigration",
      "dmv",
      "police",
      "cityhall",
      "community",
      "realty",
      "moving",
      "rental",
      "parcels",
      "publiclibrary",
      "homes",
      "bank",
      "post"
    ]
  },
  {
    "key": "health",
    "zh": "医疗与健康",
    "en": "Health & care",
    "ids": [
      "hospital",
      "clinic",
      "emergency",
      "ward",
      "dental",
      "vision",
      "checkup",
      "imaging",
      "pharmacy",
      "rehab",
      "baby",
      "vet"
    ]
  },
  {
    "key": "academic",
    "zh": "校园与学术",
    "en": "Campus & research",
    "ids": [
      "campus",
      "classroom",
      "library",
      "dorm",
      "dininghall",
      "professor",
      "lab",
      "conference",
      "defense",
      "bookstore",
      "stadium"
    ]
  },
  {
    "key": "work",
    "zh": "职业与工作",
    "en": "Workplaces",
    "ids": [
      "reception",
      "office",
      "meeting",
      "interview",
      "factory",
      "construction",
      "mechanic",
      "warehouse",
      "studio",
      "farm",
      "firehouse"
    ]
  },
  {
    "key": "home",
    "zh": "家庭生活",
    "en": "At home",
    "ids": [
      "entryway",
      "living",
      "bedroom",
      "kitchen",
      "bathroom",
      "laundry",
      "kids",
      "study",
      "balcony",
      "garage",
      "backyard"
    ]
  },
  {
    "key": "daily",
    "zh": "运动与休闲",
    "en": "Leisure",
    "ids": [
      "beach",
      "camping",
      "trail",
      "ski",
      "pool",
      "gym",
      "park",
      "cinema",
      "museum",
      "zoo",
      "fair",
      "concert"
    ]
  }
];
