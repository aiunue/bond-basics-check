export default {
  "art": {
    "machine": "press",
    "symbols": [
      "#",
      "↥",
      "⇥",
      "±",
      "⚑",
      "✎",
      "▤"
    ]
  },
  "manifest": {
    "id": "hold-the-run",
    "title": "债券入门判断",
    "version": "0.1.0",
    "pipeline": 2,
    "entry": "game/index.html",
    "genre": "Courtroom reaction",
    "workflow": "timing-arcade",
    "template": "courtroom-reaction",
    "engine": "realtime",
    "domain": "债券基础概念认知练习（素材：小宇宙一期播客的 shownotes 提纲，仅入门层）",
    "knowledgeGoal": "区分债券基础概念：债权凭证、信用评级与违约风险、利率与价格大致反向、到期本金与中途市价、风险信号需分开判断；成立的说法放行，冲突的拦下。",
    "minutes": 2,
    "platforms": [
      "desktop",
      "phone"
    ],
    "orientation": "any",
    "viewport": {
      "width": 1280,
      "height": 800
    },
    "catalogue": {
      "setting": "hold-the-run",
      "era": "contemporary",
      "coreVerb": "stop-contradiction",
      "layout": "dispatch-desk",
      "paletteFamily": "ink-and-paper"
    },
    "look": {
      "dimension": "2.5d",
      "style": "ink-wash",
      "palette": [
        "#e3d0a6",
        "#f5e6c5",
        "#2e3532",
        "#9e3b2b",
        "#ffffff",
        "#9e3b2b",
        "#50654c",
        "#798d7a",
        "#353d35",
        "#d9c296"
      ],
      "stylisation": "Dry ink strokes on fibrous paper.",
      "camera": "Across the study desk, with the claim line and the common-sense record to either side.",
      "conceit": "固收自习室"
    },
    "art": {
      "line": "code"
    },
    "style": {
      "pack": "ink-and-paper"
    },
    "i18n": {
      "default": "zh-CN",
      "locales": [
        "zh-CN",
        "en"
      ],
      "dir": "game/i18n",
      "viewports": {
        "phone": {
          "width": 390,
          "height": 844,
          "dpr": 3
        }
      }
    },
    "onboarding": {
      "firstAction": "wait"
    },
    "firstlook": {
      "zh-CN": {
        "about": [
          "债券入门判断",
          "固收自习室",
          "对照常识底单，逐条核对债券说法。"
        ],
        "goal": [
          "让信任值达到 49。与常识一致的说法放行，冲突的及时拦下。"
        ],
        "firstAction": [
          "开始判断",
          "点击「开始判断」。"
        ],
        "confirmed": [
          "已收到第一项。",
          "陈述中"
        ],
        "nextAction": [
          "听完陈述",
          "点击「听完陈述」。"
        ]
      },
      "en": {
        "about": [
          "Bond Basics Check",
          "Fixed-Income Study Corner",
          "Compare each bond claim with the common-sense record."
        ],
        "goal": [
          "Reach 49 trust. Pass matching claims; block contradictions."
        ],
        "firstAction": [
          "Start check",
          "Start the check."
        ],
        "confirmed": [
          "The first field came through.",
          "On the line"
        ],
        "nextAction": [
          "Hear rest",
          "Hear the rest of the claim."
        ]
      }
    },
    "playtest": {
      "maxSteps": 120
    },
    "anim": {
      "cases": [
        {
          "id": "clear-opening",
          "seed": 1,
          "prefix": [
            "pass"
          ],
          "action": "pass"
        },
        {
          "id": "block-mismatch",
          "seed": 1,
          "prefix": [
            "pass",
            "pass",
            "pass"
          ],
          "action": "leading"
        }
      ]
    },
    "inputWitness": {
      "version": 2,
      "cases": [
        {
          "id": "clear-opening-click",
          "seed": 1,
          "events": [
            {
              "kind": "click",
              "target": "[data-ga-action=\"wait\"]"
            },
            {
              "kind": "click",
              "target": "[data-ga-action=\"pass\"]"
            },
            {
              "kind": "click",
              "target": "[data-ga-action=\"pass\"]"
            }
          ],
          "expect": {
            "source": "state",
            "path": [
              "jury"
            ],
            "equals": 21
          }
        },
        {
          "id": "clear-opening-key",
          "seed": 1,
          "events": [
            {
              "kind": "key",
              "key": "Space"
            },
            {
              "kind": "key",
              "key": "Enter"
            },
            {
              "kind": "key",
              "key": "Enter"
            }
          ],
          "expect": {
            "source": "state",
            "path": [
              "jury"
            ],
            "equals": 21
          }
        }
      ]
    },
    "baselines": {
      "informed": "agents/informed.mjs"
    },
    "env": {
      "version": 1,
      "observationSpace": {
        "type": "object",
        "properties": {
          "taskId": {
            "enum": [
              "market-run",
              "festival-run"
            ]
          },
          "act": {
            "enum": [
              "opening",
              "rush",
              "closing",
              "end"
            ]
          },
          "examination": {
            "enum": [
              "direct",
              "cross",
              "none"
            ]
          },
          "phase": {
            "enum": [
              "ask",
              "decide",
              "armedWait",
              "end"
            ]
          },
          "question": {
            "type": "string"
          },
          "checks": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "enum": [
                    "leading",
                    "hearsay",
                    "relevance",
                    "speculation",
                    "character",
                    "expert",
                    "authentication"
                  ]
                },
                "test": {
                  "enum": [
                    "exact",
                    "within",
                    "minimum",
                    "maximum"
                  ]
                },
                "expected": {
                  "type": "string"
                },
                "tolerance": {
                  "type": "integer"
                }
              }
            },
            "maxItems": 3
          },
          "claims": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "enum": [
                    "leading",
                    "hearsay",
                    "relevance",
                    "speculation",
                    "character",
                    "expert",
                    "authentication"
                  ]
                },
                "value": {
                  "type": "string"
                }
              }
            },
            "maxItems": 3
          },
          "actionMask": {
            "type": "array",
            "items": {
              "type": "boolean"
            },
            "maxItems": 10,
            "minItems": 10
          },
          "practice": {
            "type": "boolean"
          },
          "secondsLeft": {
            "type": "number",
            "minimum": 0,
            "maximum": 5
          },
          "jury": {
            "type": "integer"
          },
          "patience": {
            "type": "integer"
          },
          "record": {
            "enum": [
              "none",
              "full",
              "crop"
            ]
          }
        }
      },
      "actionSpace": {
        "arm": {},
        "wait": {},
        "pass": {},
        "leading": {},
        "hearsay": {},
        "relevance": {},
        "speculation": {},
        "character": {},
        "expert": {},
        "authentication": {}
      },
      "seats": {
        "mode": "turn",
        "ids": [
          "player"
        ]
      },
      "tasks": {
        "scenarios": [
          "market-run",
          "festival-run"
        ],
        "difficulties": [
          0,
          1,
          2
        ],
        "defaultDifficulty": 1,
        "splits": {
          "train": {
            "from": 1000,
            "to": 1999
          },
          "heldout": {
            "from": 400000,
            "to": 499999
          },
          "showcase": {
            "from": 700000,
            "to": 709999
          }
        }
      },
      "capabilities": [
        {
          "id": "timely-contradiction-intervention",
          "description": "Compare incoming statements with a signed record, intervene on the right ground in time, and let matching statements stand.",
          "eval": {
            "split": "heldout",
            "difficulties": [
              0,
              1,
              2
            ],
            "metrics": [
              "clearance",
              "trust",
              "archived record"
            ]
          },
          "leakCheck": "Reverse unrevealed future packets and alter private RNG while preserving the signed sheet, current radio prefix and available actions."
        }
      ]
    }
  },
  "identity": {
    "id": "hold-the-run",
    "version": "0.1.0",
    "digest": "9a2879094782bcf15b46be24db47cbdce08537a87433e2a9d03dd11a4a70ccf5"
  },
  "tutorial": {
    "version": 1,
    "goal": "goal",
    "steps": [
      {
        "action": "wait",
        "prompt": "first",
        "confirm": "confirm"
      },
      {
        "action": "pass",
        "prompt": "next",
        "confirm": "approved"
      }
    ]
  },
  "keys": {
    "1": "leading",
    "2": "hearsay",
    "3": "relevance",
    "4": "speculation",
    "5": "character",
    "6": "expert",
    "7": "authentication"
  }
}
