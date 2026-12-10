/* FULL CART: 50 authored deterministic levels. Generated offline by tools/generate-50-levels.mjs.
 * Static UMD; works under file:// without fetch, modules, RNG or generation at runtime.
 * Known winning paths replay every drop with Engine.run(state, 3000); not global optima. */
(function(root,factory){ if(typeof module==='object'&&module.exports){module.exports=factory();}else{root.LEVELS=factory();} })(typeof self!=='undefined'?self:this,function(){'use strict';return [
  {
    "id": 1,
    "name": "第一单",
    "crate": {
      "w": 600,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 1,
        "x": 200,
        "y": 599
      },
      {
        "tier": 2,
        "x": 250,
        "y": 594
      },
      {
        "tier": 1,
        "x": 400,
        "y": 599
      },
      {
        "tier": 2,
        "x": 455,
        "y": 594
      }
    ],
    "queue": [
      1,
      1,
      2,
      1,
      2,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      1,
      1,
      2,
      1,
      2,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      1,
      1,
      2,
      1,
      2,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      1,
      1,
      2,
      1,
      2,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      1,
      1
    ],
    "orders": [
      {
        "tier": 3,
        "n": 1
      }
    ],
    "drops": 5,
    "solution": [
      {
        "x": 196
      }
    ],
    "solutions": [
      [
        {
          "x": 196
        }
      ],
      [
        {
          "x": 428
        }
      ]
    ],
    "par": {
      "three": 5,
      "two": 3
    },
    "chapter": 1,
    "difficulty": "轻松",
    "difficultyRank": 1,
    "theme": "街角开张",
    "beat": 1,
    "structure": "开阔双链教学",
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.78,
      "observedRandomRate": 0.95,
      "budgetCandidates": [
        2,
        5,
        9,
        16
      ],
      "optimumClaim": false
    }
  },
  {
    "id": 2,
    "name": "连单",
    "crate": {
      "w": 640,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 1,
        "x": 170,
        "y": 599
      },
      {
        "tier": 1,
        "x": 228,
        "y": 599
      },
      {
        "tier": 1,
        "x": 420,
        "y": 599
      },
      {
        "tier": 1,
        "x": 478,
        "y": 599
      },
      {
        "tier": 2,
        "x": 300,
        "y": 594
      },
      {
        "tier": 2,
        "x": 372,
        "y": 594
      }
    ],
    "queue": [
      1,
      1,
      2,
      2,
      1,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      2,
      3,
      1,
      1,
      2,
      2,
      1,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      2,
      3,
      1,
      1,
      2,
      2,
      1,
      1,
      3,
      1,
      2,
      1,
      2,
      1,
      2,
      3,
      1,
      1,
      2,
      2,
      1,
      1,
      3,
      1
    ],
    "orders": [
      {
        "tier": 4,
        "n": 1
      },
      {
        "tier": 3,
        "n": 1
      }
    ],
    "drops": 12,
    "solution": [
      {
        "x": 317
      },
      {
        "x": 251
      },
      {
        "x": 388
      },
      {
        "x": 412
      }
    ],
    "solutions": [
      [
        {
          "x": 317
        },
        {
          "x": 251
        },
        {
          "x": 388
        },
        {
          "x": 412
        }
      ],
      [
        {
          "x": 404
        },
        {
          "x": 236
        },
        {
          "x": 226
        },
        {
          "x": 267
        }
      ]
    ],
    "par": {
      "three": 10,
      "two": 8
    },
    "chapter": 1,
    "difficulty": "标准",
    "difficultyRank": 3,
    "theme": "街角开张",
    "beat": 2,
    "structure": "双订单接力教学",
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.5,
      "observedRandomRate": 0.575,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    }
  },
  {
    "id": 3,
    "name": "堆太高",
    "crate": {
      "w": 460,
      "h": 620,
      "baffles": [
        {
          "x1": 48,
          "y1": 303,
          "x2": 112,
          "y2": 303
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 21,
        "y": 599
      },
      {
        "tier": 2,
        "x": 324.61,
        "y": 594
      },
      {
        "tier": 4,
        "x": 84.22,
        "y": 581
      },
      {
        "tier": 1,
        "x": 194.47,
        "y": 599
      },
      {
        "tier": 2,
        "x": 147.8,
        "y": 594
      },
      {
        "tier": 3,
        "x": 267.83,
        "y": 588
      },
      {
        "tier": 2,
        "x": 26,
        "y": 552.98
      },
      {
        "tier": 1,
        "x": 324.78,
        "y": 547.21
      },
      {
        "tier": 2,
        "x": 218.54,
        "y": 558.8
      },
      {
        "tier": 6,
        "x": 150.25,
        "y": 510.03
      },
      {
        "tier": 5,
        "x": 48,
        "y": 482.46
      },
      {
        "tier": 6,
        "x": 402,
        "y": 562
      },
      {
        "tier": 3,
        "x": 428,
        "y": 475.76
      },
      {
        "tier": 3,
        "x": 108.33,
        "y": 430.36
      },
      {
        "tier": 5,
        "x": 346.57,
        "y": 471.8
      },
      {
        "tier": 4,
        "x": 272.66,
        "y": 517.72
      },
      {
        "tier": 5,
        "x": 231.04,
        "y": 441.38
      },
      {
        "tier": 3,
        "x": 302.39,
        "y": 405.17
      },
      {
        "tier": 4,
        "x": 163.81,
        "y": 386.15
      },
      {
        "tier": 2,
        "x": 255.27,
        "y": 371.46
      },
      {
        "tier": 3,
        "x": 211.43,
        "y": 333.49
      },
      {
        "tier": 1,
        "x": 80,
        "y": 282
      }
    ],
    "queue": [
      1,
      1,
      2,
      1,
      4,
      2,
      1,
      2,
      6,
      5,
      3,
      4,
      2,
      5,
      6,
      4,
      3,
      5,
      1,
      1,
      2,
      1,
      4,
      2,
      1,
      2,
      6,
      5,
      3,
      4,
      2,
      5,
      6,
      4,
      3,
      5,
      1,
      1,
      2,
      1,
      4,
      2,
      1,
      2,
      6,
      5,
      3,
      4,
      2,
      5
    ],
    "orders": [
      {
        "tier": 2,
        "n": 2
      },
      {
        "tier": 3,
        "n": 1
      }
    ],
    "drops": 6,
    "solution": [
      {
        "x": 80
      },
      {
        "x": 198
      },
      {
        "x": 292
      },
      {
        "x": 39
      }
    ],
    "solutions": [
      [
        {
          "x": 80
        },
        {
          "x": 198
        },
        {
          "x": 292
        },
        {
          "x": 39
        }
      ],
      [
        {
          "x": 198
        },
        {
          "x": 80
        },
        {
          "x": 292
        },
        {
          "x": 39
        }
      ]
    ],
    "par": {
      "three": 4,
      "two": 2
    },
    "chapter": 1,
    "difficulty": "挑战",
    "difficultyRank": 5,
    "theme": "街角开张",
    "beat": 3,
    "structure": "高堆避险教学",
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.25,
      "observedRandomRate": 0.225,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    }
  },
  {
    "id": 4,
    "name": "再合一级",
    "crate": {
      "w": 520,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 6,
        "x": 324.14,
        "y": 562
      },
      {
        "tier": 1,
        "x": 253.28,
        "y": 599
      },
      {
        "tier": 5,
        "x": 48,
        "y": 572
      },
      {
        "tier": 6,
        "x": 153.5,
        "y": 562
      },
      {
        "tier": 1,
        "x": 407.46,
        "y": 547.73
      },
      {
        "tier": 2,
        "x": 401.51,
        "y": 594
      },
      {
        "tier": 4,
        "x": 85.06,
        "y": 493.33
      },
      {
        "tier": 1,
        "x": 21,
        "y": 508.51
      },
      {
        "tier": 5,
        "x": 238.82,
        "y": 499.15
      },
      {
        "tier": 4,
        "x": 481,
        "y": 485.44
      },
      {
        "tier": 5,
        "x": 472,
        "y": 571.99
      },
      {
        "tier": 2,
        "x": 148.22,
        "y": 478.23
      },
      {
        "tier": 1,
        "x": 287.71,
        "y": 450.47
      },
      {
        "tier": 3,
        "x": 32,
        "y": 446.2
      },
      {
        "tier": 4,
        "x": 345.26,
        "y": 467.33
      },
      {
        "tier": 4,
        "x": 189.14,
        "y": 427.72
      },
      {
        "tier": 3,
        "x": 410.71,
        "y": 494.85
      }
    ],
    "queue": [
      2,
      3,
      1,
      2,
      3,
      1,
      4,
      2,
      3,
      2,
      4,
      1,
      3,
      2,
      4,
      3,
      5,
      2,
      4,
      3,
      2,
      3,
      1,
      2,
      3,
      1,
      4,
      2,
      3,
      2,
      4,
      1,
      3,
      2,
      4,
      3,
      5,
      2,
      4,
      3,
      2,
      3,
      1,
      2,
      3,
      1,
      4,
      2,
      3,
      2
    ],
    "orders": [
      {
        "tier": 5,
        "n": 1
      },
      {
        "tier": 4,
        "n": 2
      }
    ],
    "drops": 10,
    "solution": [
      {
        "x": 176
      },
      {
        "x": 137
      },
      {
        "x": 45
      },
      {
        "x": 49
      }
    ],
    "solutions": [
      [
        {
          "x": 176
        },
        {
          "x": 137
        },
        {
          "x": 45
        },
        {
          "x": 49
        }
      ],
      [
        {
          "x": 82
        },
        {
          "x": 121
        },
        {
          "x": 41
        },
        {
          "x": 46
        }
      ]
    ],
    "par": {
      "three": 8,
      "two": 6
    },
    "chapter": 1,
    "difficulty": "喘息",
    "difficultyRank": 2,
    "theme": "街角开张",
    "beat": 4,
    "structure": "高阶取舍教学",
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.75,
      "observedRandomRate": 0.925,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    }
  },
  {
    "id": 5,
    "name": "整箱出货",
    "crate": {
      "w": 600,
      "h": 620,
      "baffles": [
        {
          "x1": 200,
          "y1": 0,
          "x2": 200,
          "y2": 300
        },
        {
          "x1": 400,
          "y1": 0,
          "x2": 400,
          "y2": 300
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 579,
        "y": 599
      },
      {
        "tier": 1,
        "x": 379.57,
        "y": 599
      },
      {
        "tier": 6,
        "x": 449.26,
        "y": 562
      },
      {
        "tier": 1,
        "x": 223.3,
        "y": 599
      },
      {
        "tier": 4,
        "x": 39,
        "y": 580.97
      },
      {
        "tier": 4,
        "x": 280.31,
        "y": 581
      },
      {
        "tier": 2,
        "x": 102.51,
        "y": 594
      },
      {
        "tier": 1,
        "x": 89.65,
        "y": 548.86
      },
      {
        "tier": 5,
        "x": 551.99,
        "y": 535.85
      },
      {
        "tier": 2,
        "x": 302.75,
        "y": 519.96
      },
      {
        "tier": 3,
        "x": 347.2,
        "y": 557.22
      },
      {
        "tier": 4,
        "x": 490.58,
        "y": 474.23
      },
      {
        "tier": 4,
        "x": 166.17,
        "y": 580.92
      },
      {
        "tier": 1,
        "x": 383.35,
        "y": 518.45
      }
    ],
    "queue": [
      1,
      2,
      3,
      1,
      2,
      4,
      3,
      2,
      4,
      3,
      4,
      2,
      1,
      3,
      2,
      1,
      4,
      2,
      3,
      1,
      4,
      2,
      1,
      2,
      3,
      1,
      2,
      4,
      3,
      2,
      4,
      3,
      4,
      2,
      1,
      3,
      2,
      1,
      4,
      2,
      3,
      1,
      4,
      2,
      1,
      2,
      3,
      1,
      2,
      4
    ],
    "orders": [
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "drops": 13,
    "solution": [
      {
        "x": 99
      },
      {
        "x": 300
      },
      {
        "x": 252
      },
      {
        "x": 149
      },
      {
        "x": 102
      },
      {
        "x": 441
      }
    ],
    "solutions": [
      [
        {
          "x": 99
        },
        {
          "x": 300
        },
        {
          "x": 252
        },
        {
          "x": 149
        },
        {
          "x": 102
        },
        {
          "x": 441
        }
      ],
      [
        {
          "x": 127
        },
        {
          "x": 334
        },
        {
          "x": 267
        },
        {
          "x": 127
        },
        {
          "x": 130
        },
        {
          "x": 462
        }
      ]
    ],
    "par": {
      "three": 10,
      "two": 8
    },
    "chapter": 1,
    "difficulty": "收官",
    "difficultyRank": 4,
    "theme": "街角开张",
    "beat": 5,
    "structure": "三舱收官教学",
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.36,
      "observedRandomRate": 0.325,
      "budgetCandidates": [
        4,
        7,
        11,
        13
      ],
      "optimumClaim": false
    }
  },
  {
    "name": "并肩发车·6",
    "crate": {
      "w": 550,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 1,
        "x": 112,
        "y": 599
      },
      {
        "tier": 2,
        "x": 163,
        "y": 594
      },
      {
        "tier": 1,
        "x": 438,
        "y": 599
      },
      {
        "tier": 2,
        "x": 387,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 2
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "drops": 9,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 128
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 422
      }
    ],
    "id": 6,
    "chapter": 1,
    "difficulty": "轻松",
    "difficultyRank": 1,
    "theme": "街角开张",
    "beat": 6,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 128
        },
        {
          "x": 422
        }
      ],
      [
        {
          "x": 422
        },
        {
          "x": 128
        }
      ]
    ],
    "solution": [
      {
        "x": 128
      },
      {
        "x": 422
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.78,
      "observedRandomRate": 0.675,
      "budgetCandidates": [
        2,
        5,
        9,
        16
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5300717,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "分巷配对·7",
    "crate": {
      "w": 569,
      "h": 620,
      "baffles": [
        {
          "x1": 284.5,
          "y1": 0,
          "x2": 284.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 167.75,
        "y": 599
      },
      {
        "tier": 2,
        "x": 116.75,
        "y": 594
      },
      {
        "tier": 1,
        "x": 401.25,
        "y": 599
      },
      {
        "tier": 2,
        "x": 452.25,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 2
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "drops": 9,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双巷分流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 151.75
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 417.25
      }
    ],
    "id": 7,
    "chapter": 1,
    "difficulty": "标准",
    "difficultyRank": 3,
    "theme": "街角开张",
    "beat": 7,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 151.75
        },
        {
          "x": 417.25
        }
      ],
      [
        {
          "x": 417.25
        },
        {
          "x": 151.75
        }
      ]
    ],
    "solution": [
      {
        "x": 151.75
      },
      {
        "x": 417.25
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.5,
      "observedRandomRate": 0.5,
      "budgetCandidates": [
        2,
        5,
        9,
        11
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5301726,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "接力装箱·8",
    "crate": {
      "w": 616,
      "h": 620,
      "baffles": [
        {
          "x1": 205.33,
          "y1": 0,
          "x2": 205.33,
          "y2": 620
        },
        {
          "x1": 410.67,
          "y1": 0,
          "x2": 410.67,
          "y2": 620
        },
        {
          "x1": 461.83,
          "y1": 465,
          "x2": 461.83,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 77.17,
        "y": 599
      },
      {
        "tier": 2,
        "x": 128.17,
        "y": 594
      },
      {
        "tier": 1,
        "x": 333.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 282.5,
        "y": 594
      },
      {
        "tier": 2,
        "x": 539.83,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 3
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "drops": 11,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "三站接力",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 93.17
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 317.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 486.83
      }
    ],
    "id": 8,
    "chapter": 1,
    "difficulty": "挑战",
    "difficultyRank": 5,
    "theme": "街角开张",
    "beat": 8,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 93.17
        },
        {
          "x": 317.5
        },
        {
          "x": 486.83
        },
        {
          "x": 486.83
        }
      ],
      [
        {
          "x": 317.5
        },
        {
          "x": 93.17
        },
        {
          "x": 486.83
        },
        {
          "x": 486.83
        }
      ]
    ],
    "solution": [
      {
        "x": 93.17
      },
      {
        "x": 317.5
      },
      {
        "x": 486.83
      },
      {
        "x": 486.83
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.25,
      "observedRandomRate": 0.325,
      "budgetCandidates": [
        4,
        7,
        11,
        13
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5302735,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·9",
    "crate": {
      "w": 635,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 205.67,
          "y2": 470
        },
        {
          "x1": 217.67,
          "y1": 535,
          "x2": 417.33,
          "y2": 535
        },
        {
          "x1": 429.33,
          "y1": 470,
          "x2": 629,
          "y2": 470
        },
        {
          "x1": 580.67,
          "y1": 315,
          "x2": 580.67,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 131.33,
        "y": 449
      },
      {
        "tier": 2,
        "x": 80.33,
        "y": 444
      },
      {
        "tier": 1,
        "x": 292,
        "y": 514
      },
      {
        "tier": 2,
        "x": 343,
        "y": 509
      },
      {
        "tier": 2,
        "x": 502.67,
        "y": 444
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 3
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "drops": 18,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 115.33
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 308
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 555.67
      }
    ],
    "id": 9,
    "chapter": 1,
    "difficulty": "喘息",
    "difficultyRank": 2,
    "theme": "街角开张",
    "beat": 9,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 115.33
        },
        {
          "x": 308
        },
        {
          "x": 555.67
        },
        {
          "x": 555.67
        }
      ],
      [
        {
          "x": 308
        },
        {
          "x": 115.33
        },
        {
          "x": 555.67
        },
        {
          "x": 555.67
        }
      ]
    ],
    "solution": [
      {
        "x": 115.33
      },
      {
        "x": 308
      },
      {
        "x": 555.67
      },
      {
        "x": 555.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.75,
      "observedRandomRate": 0.925,
      "budgetCandidates": [
        4,
        7,
        11,
        18
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5303744,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·10",
    "crate": {
      "w": 654,
      "h": 620,
      "baffles": [
        {
          "x1": 208,
          "y1": 205,
          "x2": 161.5,
          "y2": 310
        },
        {
          "x1": 228,
          "y1": 205,
          "x2": 274.5,
          "y2": 310
        },
        {
          "x1": 644,
          "y1": 205,
          "x2": 607,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 83.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 134.5,
        "y": 594
      },
      {
        "tier": 1,
        "x": 352.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 301.5,
        "y": 594
      },
      {
        "tier": 2,
        "x": 545,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 3
      }
    ],
    "queue": [
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1,
      2,
      1,
      1
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 99.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 336.5
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 2,
        "target": 3,
        "aim": 545
      }
    ],
    "id": 10,
    "chapter": 1,
    "difficulty": "收官",
    "difficultyRank": 4,
    "theme": "街角开张",
    "beat": 10,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 99.5
        },
        {
          "x": 336.5
        },
        {
          "x": 545
        }
      ],
      [
        {
          "x": 336.5
        },
        {
          "x": 99.5
        },
        {
          "x": 545
        }
      ]
    ],
    "solution": [
      {
        "x": 99.5
      },
      {
        "x": 336.5
      },
      {
        "x": 545
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.36,
      "observedRandomRate": 0.15,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5304753,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "果架连锁·11",
    "crate": {
      "w": 573,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 185,
          "y2": 470
        },
        {
          "x1": 191,
          "y1": 0,
          "x2": 191,
          "y2": 620
        },
        {
          "x1": 197,
          "y1": 535,
          "x2": 376,
          "y2": 535
        },
        {
          "x1": 382,
          "y1": 0,
          "x2": 382,
          "y2": 620
        },
        {
          "x1": 388,
          "y1": 470,
          "x2": 567,
          "y2": 470
        },
        {
          "x1": 529,
          "y1": 315,
          "x2": 529,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 121,
        "y": 449
      },
      {
        "tier": 2,
        "x": 70,
        "y": 444
      },
      {
        "tier": 1,
        "x": 261,
        "y": 514
      },
      {
        "tier": 2,
        "x": 312,
        "y": 509
      },
      {
        "tier": 2,
        "x": 451,
        "y": 444
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 3
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1
    ],
    "drops": 19,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "双层果架",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 105
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 277
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 504
      }
    ],
    "id": 11,
    "chapter": 2,
    "difficulty": "轻松",
    "difficultyRank": 6,
    "theme": "双巷市集",
    "beat": 1,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 105
        },
        {
          "x": 277
        },
        {
          "x": 504
        },
        {
          "x": 504
        },
        {
          "x": 105
        },
        {
          "x": 105
        }
      ],
      [
        {
          "x": 277
        },
        {
          "x": 105
        },
        {
          "x": 504
        },
        {
          "x": 504
        },
        {
          "x": 105
        },
        {
          "x": 105
        }
      ]
    ],
    "solution": [
      {
        "x": 105
      },
      {
        "x": 277
      },
      {
        "x": 504
      },
      {
        "x": 504
      },
      {
        "x": 105
      },
      {
        "x": 105
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.68,
      "observedRandomRate": 0.475,
      "budgetCandidates": [
        5,
        8,
        12,
        19
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5305762,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "并肩发车·12",
    "crate": {
      "w": 564,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 1,
        "x": 115.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 166.5,
        "y": 594
      },
      {
        "tier": 1,
        "x": 448.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 397.5,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1
    ],
    "drops": 12,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 131.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 432.5
      }
    ],
    "id": 12,
    "chapter": 2,
    "difficulty": "标准",
    "difficultyRank": 8,
    "theme": "双巷市集",
    "beat": 2,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 131.5
        },
        {
          "x": 432.5
        },
        {
          "x": 131.5
        },
        {
          "x": 131.5
        }
      ],
      [
        {
          "x": 432.5
        },
        {
          "x": 131.5
        },
        {
          "x": 131.5
        },
        {
          "x": 131.5
        }
      ]
    ],
    "solution": [
      {
        "x": 131.5
      },
      {
        "x": 432.5
      },
      {
        "x": 131.5
      },
      {
        "x": 131.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.38,
      "observedRandomRate": 0.45,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5306771,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "分巷配对·13",
    "crate": {
      "w": 611,
      "h": 620,
      "baffles": [
        {
          "x1": 153.33,
          "y1": 465,
          "x2": 153.33,
          "y2": 620
        },
        {
          "x1": 203.67,
          "y1": 0,
          "x2": 203.67,
          "y2": 620
        },
        {
          "x1": 254,
          "y1": 465,
          "x2": 254,
          "y2": 620
        },
        {
          "x1": 407.33,
          "y1": 0,
          "x2": 407.33,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 75.33,
        "y": 594
      },
      {
        "tier": 2,
        "x": 332,
        "y": 594
      },
      {
        "tier": 2,
        "x": 509.17,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 4
      },
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      2
    ],
    "drops": 18,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双巷分流",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 128.33
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 279
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 2,
        "target": 3,
        "aim": 509.17
      }
    ],
    "id": 13,
    "chapter": 2,
    "difficulty": "挑战",
    "difficultyRank": 10,
    "theme": "双巷市集",
    "beat": 3,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 128.33
        },
        {
          "x": 128.33
        },
        {
          "x": 279
        },
        {
          "x": 279
        },
        {
          "x": 509.17
        },
        {
          "x": 128.33
        },
        {
          "x": 128.33
        },
        {
          "x": 279
        },
        {
          "x": 279
        },
        {
          "x": 509.17
        },
        {
          "x": 509.17
        },
        {
          "x": 128.33
        },
        {
          "x": 128.33
        }
      ],
      [
        {
          "x": 279
        },
        {
          "x": 279
        },
        {
          "x": 128.33
        },
        {
          "x": 128.33
        },
        {
          "x": 509.17
        },
        {
          "x": 128.33
        },
        {
          "x": 128.33
        },
        {
          "x": 279
        },
        {
          "x": 279
        },
        {
          "x": 509.17
        },
        {
          "x": 509.17
        },
        {
          "x": 128.33
        },
        {
          "x": 128.33
        }
      ]
    ],
    "solution": [
      {
        "x": 128.33
      },
      {
        "x": 128.33
      },
      {
        "x": 279
      },
      {
        "x": 279
      },
      {
        "x": 509.17
      },
      {
        "x": 128.33
      },
      {
        "x": 128.33
      },
      {
        "x": 279
      },
      {
        "x": 279
      },
      {
        "x": 509.17
      },
      {
        "x": 509.17
      },
      {
        "x": 128.33
      },
      {
        "x": 128.33
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.17,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        11,
        14,
        18,
        20
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5307780,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "接力装箱·14",
    "crate": {
      "w": 630,
      "h": 620,
      "baffles": [
        {
          "x1": 210,
          "y1": 0,
          "x2": 210,
          "y2": 620
        },
        {
          "x1": 420,
          "y1": 0,
          "x2": 420,
          "y2": 620
        },
        {
          "x1": 473.5,
          "y1": 465,
          "x2": 473.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 79.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 130.5,
        "y": 594
      },
      {
        "tier": 1,
        "x": 340.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 289.5,
        "y": 594
      },
      {
        "tier": 2,
        "x": 551.5,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 3
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1
    ],
    "drops": 19,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "三站接力",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 95.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 324.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 498.5
      }
    ],
    "id": 14,
    "chapter": 2,
    "difficulty": "喘息",
    "difficultyRank": 7,
    "theme": "双巷市集",
    "beat": 4,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 95.5
        },
        {
          "x": 324.5
        },
        {
          "x": 498.5
        },
        {
          "x": 498.5
        },
        {
          "x": 95.5
        },
        {
          "x": 95.5
        }
      ],
      [
        {
          "x": 324.5
        },
        {
          "x": 95.5
        },
        {
          "x": 498.5
        },
        {
          "x": 498.5
        },
        {
          "x": 95.5
        },
        {
          "x": 95.5
        }
      ]
    ],
    "solution": [
      {
        "x": 95.5
      },
      {
        "x": 324.5
      },
      {
        "x": 498.5
      },
      {
        "x": 498.5
      },
      {
        "x": 95.5
      },
      {
        "x": 95.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.65,
      "observedRandomRate": 0.375,
      "budgetCandidates": [
        5,
        8,
        12,
        19
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5308789,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·15",
    "crate": {
      "w": 649,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 210.33,
          "y2": 470
        },
        {
          "x1": 159.67,
          "y1": 315,
          "x2": 159.67,
          "y2": 470
        },
        {
          "x1": 222.33,
          "y1": 535,
          "x2": 426.67,
          "y2": 535
        },
        {
          "x1": 273,
          "y1": 380,
          "x2": 273,
          "y2": 535
        },
        {
          "x1": 438.67,
          "y1": 470,
          "x2": 643,
          "y2": 470
        },
        {
          "x1": 592.33,
          "y1": 315,
          "x2": 592.33,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 81.67,
        "y": 444
      },
      {
        "tier": 2,
        "x": 351,
        "y": 509
      },
      {
        "tier": 2,
        "x": 514.33,
        "y": 444
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 4
      },
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2
    ],
    "drops": 21,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 134.67
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 298
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 567.33
      }
    ],
    "id": 15,
    "chapter": 2,
    "difficulty": "收官",
    "difficultyRank": 9,
    "theme": "双巷市集",
    "beat": 5,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 134.67
        },
        {
          "x": 134.67
        },
        {
          "x": 298
        },
        {
          "x": 298
        },
        {
          "x": 567.33
        },
        {
          "x": 567.33
        },
        {
          "x": 134.67
        },
        {
          "x": 134.67
        },
        {
          "x": 298
        },
        {
          "x": 298
        },
        {
          "x": 567.33
        },
        {
          "x": 567.33
        },
        {
          "x": 134.67
        },
        {
          "x": 134.67
        }
      ],
      [
        {
          "x": 298
        },
        {
          "x": 298
        },
        {
          "x": 134.67
        },
        {
          "x": 134.67
        },
        {
          "x": 567.33
        },
        {
          "x": 567.33
        },
        {
          "x": 134.67
        },
        {
          "x": 134.67
        },
        {
          "x": 298
        },
        {
          "x": 298
        },
        {
          "x": 567.33
        },
        {
          "x": 567.33
        },
        {
          "x": 134.67
        },
        {
          "x": 134.67
        }
      ]
    ],
    "solution": [
      {
        "x": 134.67
      },
      {
        "x": 134.67
      },
      {
        "x": 298
      },
      {
        "x": 298
      },
      {
        "x": 567.33
      },
      {
        "x": 567.33
      },
      {
        "x": 134.67
      },
      {
        "x": 134.67
      },
      {
        "x": 298
      },
      {
        "x": 298
      },
      {
        "x": 567.33
      },
      {
        "x": 567.33
      },
      {
        "x": 134.67
      },
      {
        "x": 134.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.26,
      "observedRandomRate": 0.225,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5309798,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·16",
    "crate": {
      "w": 540,
      "h": 620,
      "baffles": [
        {
          "x1": 260,
          "y1": 205,
          "x2": 187.5,
          "y2": 310
        },
        {
          "x1": 280,
          "y1": 205,
          "x2": 352.5,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 109.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 160.5,
        "y": 594
      },
      {
        "tier": 1,
        "x": 430.5,
        "y": 599
      },
      {
        "tier": 2,
        "x": 379.5,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1,
      3,
      3,
      1,
      1
    ],
    "drops": 17,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 125.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 414.5
      }
    ],
    "id": 16,
    "chapter": 2,
    "difficulty": "轻松",
    "difficultyRank": 6,
    "theme": "双巷市集",
    "beat": 6,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 125.5
        },
        {
          "x": 414.5
        },
        {
          "x": 125.5
        },
        {
          "x": 125.5
        }
      ],
      [
        {
          "x": 414.5
        },
        {
          "x": 125.5
        },
        {
          "x": 125.5
        },
        {
          "x": 125.5
        }
      ]
    ],
    "solution": [
      {
        "x": 125.5
      },
      {
        "x": 414.5
      },
      {
        "x": 125.5
      },
      {
        "x": 125.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.68,
      "observedRandomRate": 0.85,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5310807,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "四格协作·17",
    "crate": {
      "w": 615,
      "h": 620,
      "baffles": [
        {
          "x1": 153.75,
          "y1": 0,
          "x2": 153.75,
          "y2": 620
        },
        {
          "x1": 307.5,
          "y1": 0,
          "x2": 307.5,
          "y2": 620
        },
        {
          "x1": 435.88,
          "y1": 465,
          "x2": 435.88,
          "y2": 620
        },
        {
          "x1": 461.25,
          "y1": 0,
          "x2": 461.25,
          "y2": 620
        },
        {
          "x1": 486.63,
          "y1": 465,
          "x2": 486.63,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 102.38,
        "y": 599
      },
      {
        "tier": 2,
        "x": 51.38,
        "y": 594
      },
      {
        "tier": 1,
        "x": 205.13,
        "y": 599
      },
      {
        "tier": 2,
        "x": 256.13,
        "y": 594
      },
      {
        "tier": 2,
        "x": 357.88,
        "y": 594
      },
      {
        "tier": 2,
        "x": 564.63,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 4
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      3,
      3,
      1,
      1
    ],
    "drops": 16,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "四格配货",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 86.38
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 221.13
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 410.88
      },
      {
        "station": 4,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 511.63
      }
    ],
    "id": 17,
    "chapter": 2,
    "difficulty": "标准",
    "difficultyRank": 8,
    "theme": "双巷市集",
    "beat": 7,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 86.38
        },
        {
          "x": 221.13
        },
        {
          "x": 410.88
        },
        {
          "x": 410.88
        },
        {
          "x": 511.63
        },
        {
          "x": 511.63
        },
        {
          "x": 86.38
        },
        {
          "x": 86.38
        }
      ],
      [
        {
          "x": 221.13
        },
        {
          "x": 86.38
        },
        {
          "x": 410.88
        },
        {
          "x": 410.88
        },
        {
          "x": 511.63
        },
        {
          "x": 511.63
        },
        {
          "x": 86.38
        },
        {
          "x": 86.38
        }
      ]
    ],
    "solution": [
      {
        "x": 86.38
      },
      {
        "x": 221.13
      },
      {
        "x": 410.88
      },
      {
        "x": 410.88
      },
      {
        "x": 511.63
      },
      {
        "x": 511.63
      },
      {
        "x": 86.38
      },
      {
        "x": 86.38
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.38,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        7,
        10,
        14,
        16
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5311816,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "门廊调度·18",
    "crate": {
      "w": 606,
      "h": 620,
      "baffles": [
        {
          "x1": 49.5,
          "y1": 465,
          "x2": 49.5,
          "y2": 620
        },
        {
          "x1": 202,
          "y1": 235,
          "x2": 202,
          "y2": 620
        },
        {
          "x1": 354.5,
          "y1": 465,
          "x2": 354.5,
          "y2": 620
        },
        {
          "x1": 404,
          "y1": 280,
          "x2": 404,
          "y2": 620
        },
        {
          "x1": 453.5,
          "y1": 465,
          "x2": 453.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 127.5,
        "y": 594
      },
      {
        "tier": 2,
        "x": 276.5,
        "y": 594
      },
      {
        "tier": 2,
        "x": 531.5,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 4
      },
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2
    ],
    "drops": 19,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "偏置门廊",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 74.5
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 329.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 478.5
      }
    ],
    "id": 18,
    "chapter": 2,
    "difficulty": "挑战",
    "difficultyRank": 10,
    "theme": "双巷市集",
    "beat": 8,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 74.5
        },
        {
          "x": 74.5
        },
        {
          "x": 329.5
        },
        {
          "x": 329.5
        },
        {
          "x": 478.5
        },
        {
          "x": 478.5
        },
        {
          "x": 74.5
        },
        {
          "x": 74.5
        },
        {
          "x": 329.5
        },
        {
          "x": 329.5
        },
        {
          "x": 478.5
        },
        {
          "x": 478.5
        },
        {
          "x": 74.5
        },
        {
          "x": 74.5
        }
      ],
      [
        {
          "x": 329.5
        },
        {
          "x": 329.5
        },
        {
          "x": 74.5
        },
        {
          "x": 74.5
        },
        {
          "x": 478.5
        },
        {
          "x": 478.5
        },
        {
          "x": 74.5
        },
        {
          "x": 74.5
        },
        {
          "x": 329.5
        },
        {
          "x": 329.5
        },
        {
          "x": 478.5
        },
        {
          "x": 478.5
        },
        {
          "x": 74.5
        },
        {
          "x": 74.5
        }
      ]
    ],
    "solution": [
      {
        "x": 74.5
      },
      {
        "x": 74.5
      },
      {
        "x": 329.5
      },
      {
        "x": 329.5
      },
      {
        "x": 478.5
      },
      {
        "x": 478.5
      },
      {
        "x": 74.5
      },
      {
        "x": 74.5
      },
      {
        "x": 329.5
      },
      {
        "x": 329.5
      },
      {
        "x": 478.5
      },
      {
        "x": 478.5
      },
      {
        "x": 74.5
      },
      {
        "x": 74.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.17,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5312825,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "果架连锁·19",
    "crate": {
      "w": 625,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 202.33,
          "y2": 470
        },
        {
          "x1": 208.33,
          "y1": 0,
          "x2": 208.33,
          "y2": 620
        },
        {
          "x1": 214.33,
          "y1": 535,
          "x2": 410.67,
          "y2": 535
        },
        {
          "x1": 416.67,
          "y1": 0,
          "x2": 416.67,
          "y2": 620
        },
        {
          "x1": 422.67,
          "y1": 470,
          "x2": 619,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 1,
        "x": 129.67,
        "y": 449
      },
      {
        "tier": 2,
        "x": 78.67,
        "y": 444
      },
      {
        "tier": 1,
        "x": 287,
        "y": 514
      },
      {
        "tier": 2,
        "x": 338,
        "y": 509
      },
      {
        "tier": 2,
        "x": 520.83,
        "y": 444
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 3
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      1,
      1,
      2,
      3,
      3
    ],
    "drops": 18,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "双层果架",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 113.67
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 1,
        "target": 3,
        "aim": 303
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 2,
        "target": 3,
        "aim": 520.83
      }
    ],
    "id": 19,
    "chapter": 2,
    "difficulty": "喘息",
    "difficultyRank": 7,
    "theme": "双巷市集",
    "beat": 9,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 113.67
        },
        {
          "x": 303
        },
        {
          "x": 520.83
        },
        {
          "x": 113.67
        },
        {
          "x": 113.67
        }
      ],
      [
        {
          "x": 303
        },
        {
          "x": 113.67
        },
        {
          "x": 520.83
        },
        {
          "x": 113.67
        },
        {
          "x": 113.67
        }
      ]
    ],
    "solution": [
      {
        "x": 113.67
      },
      {
        "x": 303
      },
      {
        "x": 520.83
      },
      {
        "x": 113.67
      },
      {
        "x": 113.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.65,
      "observedRandomRate": 0.6,
      "budgetCandidates": [
        4,
        7,
        11,
        18
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5313834,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "并肩发车·20",
    "crate": {
      "w": 644,
      "h": 620,
      "baffles": [
        {
          "x1": 55.83,
          "y1": 465,
          "x2": 55.83,
          "y2": 620
        },
        {
          "x1": 373.5,
          "y1": 465,
          "x2": 373.5,
          "y2": 620
        },
        {
          "x1": 485.17,
          "y1": 465,
          "x2": 485.17,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 133.83,
        "y": 594
      },
      {
        "tier": 2,
        "x": 295.5,
        "y": 594
      },
      {
        "tier": 2,
        "x": 563.17,
        "y": 594
      }
    ],
    "orders": [
      {
        "tier": 3,
        "n": 4
      },
      {
        "tier": 3,
        "n": 2
      },
      {
        "tier": 4,
        "n": 1
      }
    ],
    "queue": [
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2
    ],
    "drops": 21,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 80.83
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 348.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 1,
        "target": 3,
        "aim": 510.17
      }
    ],
    "id": 20,
    "chapter": 2,
    "difficulty": "收官",
    "difficultyRank": 9,
    "theme": "双巷市集",
    "beat": 10,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 80.83
        },
        {
          "x": 80.83
        },
        {
          "x": 348.5
        },
        {
          "x": 348.5
        },
        {
          "x": 510.17
        },
        {
          "x": 510.17
        },
        {
          "x": 80.83
        },
        {
          "x": 80.83
        },
        {
          "x": 348.5
        },
        {
          "x": 348.5
        },
        {
          "x": 510.17
        },
        {
          "x": 510.17
        },
        {
          "x": 80.83
        },
        {
          "x": 80.83
        }
      ],
      [
        {
          "x": 348.5
        },
        {
          "x": 348.5
        },
        {
          "x": 80.83
        },
        {
          "x": 80.83
        },
        {
          "x": 510.17
        },
        {
          "x": 510.17
        },
        {
          "x": 80.83
        },
        {
          "x": 80.83
        },
        {
          "x": 348.5
        },
        {
          "x": 348.5
        },
        {
          "x": 510.17
        },
        {
          "x": 510.17
        },
        {
          "x": 80.83
        },
        {
          "x": 80.83
        }
      ]
    ],
    "solution": [
      {
        "x": 80.83
      },
      {
        "x": 80.83
      },
      {
        "x": 348.5
      },
      {
        "x": 348.5
      },
      {
        "x": 510.17
      },
      {
        "x": 510.17
      },
      {
        "x": 80.83
      },
      {
        "x": 80.83
      },
      {
        "x": 348.5
      },
      {
        "x": 348.5
      },
      {
        "x": 510.17
      },
      {
        "x": 510.17
      },
      {
        "x": 80.83
      },
      {
        "x": 80.83
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.26,
      "observedRandomRate": 0.275,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5314843,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·21",
    "crate": {
      "w": 663,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 215,
          "y2": 470
        },
        {
          "x1": 227,
          "y1": 535,
          "x2": 436,
          "y2": 535
        },
        {
          "x1": 448,
          "y1": 470,
          "x2": 657,
          "y2": 470
        },
        {
          "x1": 614.5,
          "y1": 315,
          "x2": 614.5,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 141.5,
        "y": 444
      },
      {
        "tier": 3,
        "x": 79.5,
        "y": 438
      },
      {
        "tier": 2,
        "x": 300.5,
        "y": 509
      },
      {
        "tier": 3,
        "x": 362.5,
        "y": 503
      },
      {
        "tier": 3,
        "x": 520.5,
        "y": 438
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 3
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 19,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 125.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 316.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 584.5
      }
    ],
    "id": 21,
    "chapter": 3,
    "difficulty": "轻松",
    "difficultyRank": 11,
    "theme": "高台果仓",
    "beat": 1,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 125.5
        },
        {
          "x": 316.5
        },
        {
          "x": 584.5
        },
        {
          "x": 584.5
        },
        {
          "x": 125.5
        },
        {
          "x": 125.5
        }
      ],
      [
        {
          "x": 316.5
        },
        {
          "x": 125.5
        },
        {
          "x": 584.5
        },
        {
          "x": 584.5
        },
        {
          "x": 125.5
        },
        {
          "x": 125.5
        }
      ]
    ],
    "solution": [
      {
        "x": 125.5
      },
      {
        "x": 316.5
      },
      {
        "x": 584.5
      },
      {
        "x": 584.5
      },
      {
        "x": 125.5
      },
      {
        "x": 125.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.56,
      "observedRandomRate": 0.85,
      "budgetCandidates": [
        5,
        8,
        12,
        19
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5315852,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·22",
    "crate": {
      "w": 554,
      "h": 620,
      "baffles": [
        {
          "x1": 267,
          "y1": 205,
          "x2": 185.5,
          "y2": 310
        },
        {
          "x1": 287,
          "y1": 205,
          "x2": 368.5,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 107.5,
        "y": 594
      },
      {
        "tier": 3,
        "x": 169.5,
        "y": 588
      },
      {
        "tier": 2,
        "x": 446.5,
        "y": 594
      },
      {
        "tier": 3,
        "x": 384.5,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 123.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 430.5
      }
    ],
    "id": 22,
    "chapter": 3,
    "difficulty": "标准",
    "difficultyRank": 13,
    "theme": "高台果仓",
    "beat": 2,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 123.5
        },
        {
          "x": 430.5
        },
        {
          "x": 123.5
        },
        {
          "x": 123.5
        }
      ],
      [
        {
          "x": 430.5
        },
        {
          "x": 123.5
        },
        {
          "x": 123.5
        },
        {
          "x": 123.5
        }
      ]
    ],
    "solution": [
      {
        "x": 123.5
      },
      {
        "x": 430.5
      },
      {
        "x": 123.5
      },
      {
        "x": 123.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.28,
      "observedRandomRate": 0.25,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5316861,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "四格协作·23",
    "crate": {
      "w": 629,
      "h": 620,
      "baffles": [
        {
          "x1": 140.63,
          "y1": 465,
          "x2": 140.63,
          "y2": 620
        },
        {
          "x1": 157.25,
          "y1": 0,
          "x2": 157.25,
          "y2": 620
        },
        {
          "x1": 173.88,
          "y1": 465,
          "x2": 173.88,
          "y2": 620
        },
        {
          "x1": 314.5,
          "y1": 0,
          "x2": 314.5,
          "y2": 620
        },
        {
          "x1": 455.13,
          "y1": 465,
          "x2": 455.13,
          "y2": 620
        },
        {
          "x1": 471.75,
          "y1": 0,
          "x2": 471.75,
          "y2": 620
        },
        {
          "x1": 488.38,
          "y1": 465,
          "x2": 488.38,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 46.63,
        "y": 588
      },
      {
        "tier": 3,
        "x": 267.88,
        "y": 588
      },
      {
        "tier": 3,
        "x": 361.13,
        "y": 588
      },
      {
        "tier": 3,
        "x": 582.38,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3
    ],
    "drops": 16,
    "par": {
      "three": 1,
      "two": 0
    },
    "structure": "四格配货",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 110.63
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 203.88
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 425.13
      },
      {
        "station": 4,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 518.38
      }
    ],
    "id": 23,
    "chapter": 3,
    "difficulty": "挑战",
    "difficultyRank": 15,
    "theme": "高台果仓",
    "beat": 3,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 110.63
        },
        {
          "x": 110.63
        },
        {
          "x": 203.88
        },
        {
          "x": 203.88
        },
        {
          "x": 425.13
        },
        {
          "x": 425.13
        },
        {
          "x": 518.38
        },
        {
          "x": 518.38
        },
        {
          "x": 110.63
        },
        {
          "x": 110.63
        },
        {
          "x": 203.88
        },
        {
          "x": 203.88
        },
        {
          "x": 425.13
        },
        {
          "x": 425.13
        },
        {
          "x": 518.38
        },
        {
          "x": 518.38
        },
        {
          "x": 110.63
        },
        {
          "x": 110.63
        }
      ],
      [
        {
          "x": 203.88
        },
        {
          "x": 203.88
        },
        {
          "x": 110.63
        },
        {
          "x": 110.63
        },
        {
          "x": 425.13
        },
        {
          "x": 425.13
        },
        {
          "x": 518.38
        },
        {
          "x": 518.38
        },
        {
          "x": 110.63
        },
        {
          "x": 110.63
        },
        {
          "x": 203.88
        },
        {
          "x": 203.88
        },
        {
          "x": 425.13
        },
        {
          "x": 425.13
        },
        {
          "x": 518.38
        },
        {
          "x": 518.38
        },
        {
          "x": 110.63
        },
        {
          "x": 110.63
        }
      ]
    ],
    "solution": [
      {
        "x": 110.63
      },
      {
        "x": 110.63
      },
      {
        "x": 203.88
      },
      {
        "x": 203.88
      },
      {
        "x": 425.13
      },
      {
        "x": 425.13
      },
      {
        "x": 518.38
      },
      {
        "x": 518.38
      },
      {
        "x": 110.63
      },
      {
        "x": 110.63
      },
      {
        "x": 203.88
      },
      {
        "x": 203.88
      },
      {
        "x": 425.13
      },
      {
        "x": 425.13
      },
      {
        "x": 518.38
      },
      {
        "x": 518.38
      },
      {
        "x": 110.63
      },
      {
        "x": 110.63
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.12,
      "observedRandomRate": 0,
      "budgetCandidates": [
        16,
        19,
        23,
        25
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5317870,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "门廊调度·24",
    "crate": {
      "w": 592,
      "h": 620,
      "baffles": [
        {
          "x1": 296,
          "y1": 235,
          "x2": 296,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 117,
        "y": 594
      },
      {
        "tier": 3,
        "x": 179,
        "y": 588
      },
      {
        "tier": 2,
        "x": 475,
        "y": 594
      },
      {
        "tier": 3,
        "x": 413,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 10,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "偏置门廊",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 133
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 459
      }
    ],
    "id": 24,
    "chapter": 3,
    "difficulty": "喘息",
    "difficultyRank": 12,
    "theme": "高台果仓",
    "beat": 4,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 133
        },
        {
          "x": 459
        },
        {
          "x": 133
        },
        {
          "x": 133
        }
      ],
      [
        {
          "x": 459
        },
        {
          "x": 133
        },
        {
          "x": 133
        },
        {
          "x": 133
        }
      ]
    ],
    "solution": [
      {
        "x": 133
      },
      {
        "x": 459
      },
      {
        "x": 133
      },
      {
        "x": 133
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.55,
      "observedRandomRate": 0.45,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5318879,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "果架连锁·25",
    "crate": {
      "w": 639,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 207,
          "y2": 470
        },
        {
          "x1": 168.5,
          "y1": 315,
          "x2": 168.5,
          "y2": 470
        },
        {
          "x1": 213,
          "y1": 0,
          "x2": 213,
          "y2": 620
        },
        {
          "x1": 219,
          "y1": 535,
          "x2": 420,
          "y2": 535
        },
        {
          "x1": 257.5,
          "y1": 380,
          "x2": 257.5,
          "y2": 535
        },
        {
          "x1": 426,
          "y1": 0,
          "x2": 426,
          "y2": 620
        },
        {
          "x1": 432,
          "y1": 470,
          "x2": 633,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 74.5,
        "y": 438
      },
      {
        "tier": 3,
        "x": 351.5,
        "y": 503
      },
      {
        "tier": 3,
        "x": 532.5,
        "y": 438
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3
    ],
    "drops": 20,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "双层果架",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 138.5
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 287.5
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 3,
        "target": 4,
        "aim": 532.5
      }
    ],
    "id": 25,
    "chapter": 3,
    "difficulty": "收官",
    "difficultyRank": 14,
    "theme": "高台果仓",
    "beat": 5,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 138.5
        },
        {
          "x": 138.5
        },
        {
          "x": 287.5
        },
        {
          "x": 287.5
        },
        {
          "x": 532.5
        },
        {
          "x": 138.5
        },
        {
          "x": 138.5
        },
        {
          "x": 287.5
        },
        {
          "x": 287.5
        },
        {
          "x": 532.5
        },
        {
          "x": 532.5
        },
        {
          "x": 138.5
        },
        {
          "x": 138.5
        }
      ],
      [
        {
          "x": 287.5
        },
        {
          "x": 287.5
        },
        {
          "x": 138.5
        },
        {
          "x": 138.5
        },
        {
          "x": 532.5
        },
        {
          "x": 138.5
        },
        {
          "x": 138.5
        },
        {
          "x": 287.5
        },
        {
          "x": 287.5
        },
        {
          "x": 532.5
        },
        {
          "x": 532.5
        },
        {
          "x": 138.5
        },
        {
          "x": 138.5
        }
      ]
    ],
    "solution": [
      {
        "x": 138.5
      },
      {
        "x": 138.5
      },
      {
        "x": 287.5
      },
      {
        "x": 287.5
      },
      {
        "x": 532.5
      },
      {
        "x": 138.5
      },
      {
        "x": 138.5
      },
      {
        "x": 287.5
      },
      {
        "x": 287.5
      },
      {
        "x": 532.5
      },
      {
        "x": 532.5
      },
      {
        "x": 138.5
      },
      {
        "x": 138.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.18,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        11,
        14,
        18,
        20
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5319888,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "并肩发车·26",
    "crate": {
      "w": 630,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 2,
        "x": 126.5,
        "y": 594
      },
      {
        "tier": 3,
        "x": 188.5,
        "y": 588
      },
      {
        "tier": 2,
        "x": 503.5,
        "y": 594
      },
      {
        "tier": 3,
        "x": 441.5,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 10,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 142.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 487.5
      }
    ],
    "id": 26,
    "chapter": 3,
    "difficulty": "轻松",
    "difficultyRank": 11,
    "theme": "高台果仓",
    "beat": 6,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 142.5
        },
        {
          "x": 487.5
        },
        {
          "x": 142.5
        },
        {
          "x": 142.5
        }
      ],
      [
        {
          "x": 487.5
        },
        {
          "x": 142.5
        },
        {
          "x": 142.5
        },
        {
          "x": 142.5
        }
      ]
    ],
    "solution": [
      {
        "x": 142.5
      },
      {
        "x": 487.5
      },
      {
        "x": 142.5
      },
      {
        "x": 142.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.56,
      "observedRandomRate": 0.35,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5320897,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "分巷配对·27",
    "crate": {
      "w": 549,
      "h": 620,
      "baffles": [
        {
          "x1": 274.5,
          "y1": 0,
          "x2": 274.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 168.25,
        "y": 594
      },
      {
        "tier": 3,
        "x": 106.25,
        "y": 588
      },
      {
        "tier": 2,
        "x": 380.75,
        "y": 594
      },
      {
        "tier": 3,
        "x": 442.75,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 10,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双巷分流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 152.25
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 396.75
      }
    ],
    "id": 27,
    "chapter": 3,
    "difficulty": "标准",
    "difficultyRank": 13,
    "theme": "高台果仓",
    "beat": 7,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 152.25
        },
        {
          "x": 396.75
        },
        {
          "x": 152.25
        },
        {
          "x": 152.25
        }
      ],
      [
        {
          "x": 396.75
        },
        {
          "x": 152.25
        },
        {
          "x": 152.25
        },
        {
          "x": 152.25
        }
      ]
    ],
    "solution": [
      {
        "x": 152.25
      },
      {
        "x": 396.75
      },
      {
        "x": 152.25
      },
      {
        "x": 152.25
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.28,
      "observedRandomRate": 0.3,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5321906,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "接力装箱·28",
    "crate": {
      "w": 596,
      "h": 620,
      "baffles": [
        {
          "x1": 37.33,
          "y1": 465,
          "x2": 37.33,
          "y2": 620
        },
        {
          "x1": 198.67,
          "y1": 0,
          "x2": 198.67,
          "y2": 620
        },
        {
          "x1": 360,
          "y1": 465,
          "x2": 360,
          "y2": 620
        },
        {
          "x1": 397.33,
          "y1": 0,
          "x2": 397.33,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 131.33,
        "y": 588
      },
      {
        "tier": 3,
        "x": 266,
        "y": 588
      },
      {
        "tier": 3,
        "x": 496.67,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3
    ],
    "drops": 20,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "三站接力",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 67.33
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 330
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 3,
        "target": 4,
        "aim": 496.67
      }
    ],
    "id": 28,
    "chapter": 3,
    "difficulty": "挑战",
    "difficultyRank": 15,
    "theme": "高台果仓",
    "beat": 8,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 67.33
        },
        {
          "x": 67.33
        },
        {
          "x": 330
        },
        {
          "x": 330
        },
        {
          "x": 496.67
        },
        {
          "x": 67.33
        },
        {
          "x": 67.33
        },
        {
          "x": 330
        },
        {
          "x": 330
        },
        {
          "x": 496.67
        },
        {
          "x": 496.67
        },
        {
          "x": 67.33
        },
        {
          "x": 67.33
        }
      ],
      [
        {
          "x": 330
        },
        {
          "x": 330
        },
        {
          "x": 67.33
        },
        {
          "x": 67.33
        },
        {
          "x": 496.67
        },
        {
          "x": 67.33
        },
        {
          "x": 67.33
        },
        {
          "x": 330
        },
        {
          "x": 330
        },
        {
          "x": 496.67
        },
        {
          "x": 496.67
        },
        {
          "x": 67.33
        },
        {
          "x": 67.33
        }
      ]
    ],
    "solution": [
      {
        "x": 67.33
      },
      {
        "x": 67.33
      },
      {
        "x": 330
      },
      {
        "x": 330
      },
      {
        "x": 496.67
      },
      {
        "x": 67.33
      },
      {
        "x": 67.33
      },
      {
        "x": 330
      },
      {
        "x": 330
      },
      {
        "x": 496.67
      },
      {
        "x": 496.67
      },
      {
        "x": 67.33
      },
      {
        "x": 67.33
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.12,
      "observedRandomRate": 0.05,
      "budgetCandidates": [
        11,
        14,
        18,
        20
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5322915,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·29",
    "crate": {
      "w": 615,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 199,
          "y2": 470
        },
        {
          "x1": 211,
          "y1": 535,
          "x2": 404,
          "y2": 535
        },
        {
          "x1": 416,
          "y1": 470,
          "x2": 609,
          "y2": 470
        },
        {
          "x1": 574.5,
          "y1": 315,
          "x2": 574.5,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 133.5,
        "y": 444
      },
      {
        "tier": 3,
        "x": 71.5,
        "y": 438
      },
      {
        "tier": 2,
        "x": 276.5,
        "y": 509
      },
      {
        "tier": 3,
        "x": 338.5,
        "y": 503
      },
      {
        "tier": 3,
        "x": 480.5,
        "y": 438
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 3
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 12,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 117.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 292.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 544.5
      }
    ],
    "id": 29,
    "chapter": 3,
    "difficulty": "喘息",
    "difficultyRank": 12,
    "theme": "高台果仓",
    "beat": 9,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 117.5
        },
        {
          "x": 292.5
        },
        {
          "x": 544.5
        },
        {
          "x": 544.5
        },
        {
          "x": 117.5
        },
        {
          "x": 117.5
        }
      ],
      [
        {
          "x": 292.5
        },
        {
          "x": 117.5
        },
        {
          "x": 544.5
        },
        {
          "x": 544.5
        },
        {
          "x": 117.5
        },
        {
          "x": 117.5
        }
      ]
    ],
    "solution": [
      {
        "x": 117.5
      },
      {
        "x": 292.5
      },
      {
        "x": 544.5
      },
      {
        "x": 544.5
      },
      {
        "x": 117.5
      },
      {
        "x": 117.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.55,
      "observedRandomRate": 0.475,
      "budgetCandidates": [
        5,
        8,
        12,
        19
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5323924,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·30",
    "crate": {
      "w": 634,
      "h": 620,
      "baffles": [
        {
          "x1": 43.67,
          "y1": 465,
          "x2": 43.67,
          "y2": 620
        },
        {
          "x1": 201.33,
          "y1": 205,
          "x2": 135.67,
          "y2": 310
        },
        {
          "x1": 379,
          "y1": 465,
          "x2": 379,
          "y2": 620
        },
        {
          "x1": 221.33,
          "y1": 205,
          "x2": 287,
          "y2": 310
        },
        {
          "x1": 466.33,
          "y1": 465,
          "x2": 466.33,
          "y2": 620
        },
        {
          "x1": 624,
          "y1": 205,
          "x2": 558.33,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 137.67,
        "y": 588
      },
      {
        "tier": 3,
        "x": 285,
        "y": 588
      },
      {
        "tier": 3,
        "x": 560.33,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3
    ],
    "drops": 19,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 73.67
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 349
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 496.33
      }
    ],
    "id": 30,
    "chapter": 3,
    "difficulty": "收官",
    "difficultyRank": 14,
    "theme": "高台果仓",
    "beat": 10,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 73.67
        },
        {
          "x": 73.67
        },
        {
          "x": 349
        },
        {
          "x": 349
        },
        {
          "x": 496.33
        },
        {
          "x": 496.33
        },
        {
          "x": 73.67
        },
        {
          "x": 73.67
        },
        {
          "x": 349
        },
        {
          "x": 349
        },
        {
          "x": 496.33
        },
        {
          "x": 496.33
        },
        {
          "x": 73.67
        },
        {
          "x": 73.67
        }
      ],
      [
        {
          "x": 349
        },
        {
          "x": 349
        },
        {
          "x": 73.67
        },
        {
          "x": 73.67
        },
        {
          "x": 496.33
        },
        {
          "x": 496.33
        },
        {
          "x": 73.67
        },
        {
          "x": 73.67
        },
        {
          "x": 349
        },
        {
          "x": 349
        },
        {
          "x": 496.33
        },
        {
          "x": 496.33
        },
        {
          "x": 73.67
        },
        {
          "x": 73.67
        }
      ]
    ],
    "solution": [
      {
        "x": 73.67
      },
      {
        "x": 73.67
      },
      {
        "x": 349
      },
      {
        "x": 349
      },
      {
        "x": 496.33
      },
      {
        "x": 496.33
      },
      {
        "x": 73.67
      },
      {
        "x": 73.67
      },
      {
        "x": 349
      },
      {
        "x": 349
      },
      {
        "x": 496.33
      },
      {
        "x": 496.33
      },
      {
        "x": 73.67
      },
      {
        "x": 73.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.18,
      "observedRandomRate": 0.2,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5324933,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "果架连锁·31",
    "crate": {
      "w": 653,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 211.67,
          "y2": 470
        },
        {
          "x1": 217.67,
          "y1": 0,
          "x2": 217.67,
          "y2": 620
        },
        {
          "x1": 223.67,
          "y1": 535,
          "x2": 429.33,
          "y2": 535
        },
        {
          "x1": 435.33,
          "y1": 0,
          "x2": 435.33,
          "y2": 620
        },
        {
          "x1": 441.33,
          "y1": 470,
          "x2": 647,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 139.83,
        "y": 444
      },
      {
        "tier": 3,
        "x": 77.83,
        "y": 438
      },
      {
        "tier": 2,
        "x": 295.5,
        "y": 509
      },
      {
        "tier": 3,
        "x": 357.5,
        "y": 503
      },
      {
        "tier": 3,
        "x": 544.17,
        "y": 438
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 3
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4
    ],
    "drops": 11,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双层果架",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 123.83
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 311.5
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 3,
        "target": 4,
        "aim": 544.17
      }
    ],
    "id": 31,
    "chapter": 4,
    "difficulty": "轻松",
    "difficultyRank": 16,
    "theme": "曲径商港",
    "beat": 1,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 123.83
        },
        {
          "x": 311.5
        },
        {
          "x": 544.17
        },
        {
          "x": 123.83
        },
        {
          "x": 123.83
        }
      ],
      [
        {
          "x": 311.5
        },
        {
          "x": 123.83
        },
        {
          "x": 544.17
        },
        {
          "x": 123.83
        },
        {
          "x": 123.83
        }
      ]
    ],
    "solution": [
      {
        "x": 123.83
      },
      {
        "x": 311.5
      },
      {
        "x": 544.17
      },
      {
        "x": 123.83
      },
      {
        "x": 123.83
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.46,
      "observedRandomRate": 0.2,
      "budgetCandidates": [
        4,
        7,
        11,
        18
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5325942,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "并肩发车·32",
    "crate": {
      "w": 544,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 2,
        "x": 105,
        "y": 594
      },
      {
        "tier": 3,
        "x": 167,
        "y": 588
      },
      {
        "tier": 2,
        "x": 439,
        "y": 594
      },
      {
        "tier": 3,
        "x": 377,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 121
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 423
      }
    ],
    "id": 32,
    "chapter": 4,
    "difficulty": "标准",
    "difficultyRank": 18,
    "theme": "曲径商港",
    "beat": 2,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 121
        },
        {
          "x": 423
        },
        {
          "x": 121
        },
        {
          "x": 121
        }
      ],
      [
        {
          "x": 423
        },
        {
          "x": 121
        },
        {
          "x": 121
        },
        {
          "x": 121
        }
      ]
    ],
    "solution": [
      {
        "x": 121
      },
      {
        "x": 423
      },
      {
        "x": 121
      },
      {
        "x": 121
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.2,
      "observedRandomRate": 0.15,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5326951,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "分巷配对·33",
    "crate": {
      "w": 591,
      "h": 620,
      "baffles": [
        {
          "x1": 160.5,
          "y1": 465,
          "x2": 160.5,
          "y2": 620
        },
        {
          "x1": 197,
          "y1": 0,
          "x2": 197,
          "y2": 620
        },
        {
          "x1": 233.5,
          "y1": 465,
          "x2": 233.5,
          "y2": 620
        },
        {
          "x1": 394,
          "y1": 0,
          "x2": 394,
          "y2": 620
        },
        {
          "x1": 554.5,
          "y1": 465,
          "x2": 554.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 66.5,
        "y": 588
      },
      {
        "tier": 3,
        "x": 327.5,
        "y": 588
      },
      {
        "tier": 3,
        "x": 460.5,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3
    ],
    "drops": 19,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双巷分流",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 130.5
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 263.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 524.5
      }
    ],
    "id": 33,
    "chapter": 4,
    "difficulty": "挑战",
    "difficultyRank": 20,
    "theme": "曲径商港",
    "beat": 3,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 130.5
        },
        {
          "x": 130.5
        },
        {
          "x": 263.5
        },
        {
          "x": 263.5
        },
        {
          "x": 524.5
        },
        {
          "x": 524.5
        },
        {
          "x": 130.5
        },
        {
          "x": 130.5
        },
        {
          "x": 263.5
        },
        {
          "x": 263.5
        },
        {
          "x": 524.5
        },
        {
          "x": 524.5
        },
        {
          "x": 130.5
        },
        {
          "x": 130.5
        }
      ],
      [
        {
          "x": 263.5
        },
        {
          "x": 263.5
        },
        {
          "x": 130.5
        },
        {
          "x": 130.5
        },
        {
          "x": 524.5
        },
        {
          "x": 524.5
        },
        {
          "x": 130.5
        },
        {
          "x": 130.5
        },
        {
          "x": 263.5
        },
        {
          "x": 263.5
        },
        {
          "x": 524.5
        },
        {
          "x": 524.5
        },
        {
          "x": 130.5
        },
        {
          "x": 130.5
        }
      ]
    ],
    "solution": [
      {
        "x": 130.5
      },
      {
        "x": 130.5
      },
      {
        "x": 263.5
      },
      {
        "x": 263.5
      },
      {
        "x": 524.5
      },
      {
        "x": 524.5
      },
      {
        "x": 130.5
      },
      {
        "x": 130.5
      },
      {
        "x": 263.5
      },
      {
        "x": 263.5
      },
      {
        "x": 524.5
      },
      {
        "x": 524.5
      },
      {
        "x": 130.5
      },
      {
        "x": 130.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.08,
      "observedRandomRate": 0.125,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5327960,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "接力装箱·34",
    "crate": {
      "w": 610,
      "h": 620,
      "baffles": [
        {
          "x1": 203.33,
          "y1": 0,
          "x2": 203.33,
          "y2": 620
        },
        {
          "x1": 406.67,
          "y1": 0,
          "x2": 406.67,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 70.67,
        "y": 594
      },
      {
        "tier": 3,
        "x": 132.67,
        "y": 588
      },
      {
        "tier": 2,
        "x": 336,
        "y": 594
      },
      {
        "tier": 3,
        "x": 274,
        "y": 588
      },
      {
        "tier": 3,
        "x": 508.33,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 3
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4,
      2,
      2,
      3,
      4,
      4
    ],
    "drops": 18,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "三站接力",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 86.67
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 320
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 3,
        "target": 4,
        "aim": 508.33
      }
    ],
    "id": 34,
    "chapter": 4,
    "difficulty": "喘息",
    "difficultyRank": 17,
    "theme": "曲径商港",
    "beat": 4,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 86.67
        },
        {
          "x": 320
        },
        {
          "x": 508.33
        },
        {
          "x": 86.67
        },
        {
          "x": 86.67
        }
      ],
      [
        {
          "x": 320
        },
        {
          "x": 86.67
        },
        {
          "x": 508.33
        },
        {
          "x": 86.67
        },
        {
          "x": 86.67
        }
      ]
    ],
    "solution": [
      {
        "x": 86.67
      },
      {
        "x": 320
      },
      {
        "x": 508.33
      },
      {
        "x": 86.67
      },
      {
        "x": 86.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.45,
      "observedRandomRate": 0.225,
      "budgetCandidates": [
        4,
        7,
        11,
        18
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5328969,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·35",
    "crate": {
      "w": 629,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 203.67,
          "y2": 470
        },
        {
          "x1": 166.83,
          "y1": 315,
          "x2": 166.83,
          "y2": 470
        },
        {
          "x1": 215.67,
          "y1": 535,
          "x2": 413.33,
          "y2": 535
        },
        {
          "x1": 252.5,
          "y1": 380,
          "x2": 252.5,
          "y2": 535
        },
        {
          "x1": 425.33,
          "y1": 470,
          "x2": 623,
          "y2": 470
        },
        {
          "x1": 586.17,
          "y1": 315,
          "x2": 586.17,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 72.83,
        "y": 438
      },
      {
        "tier": 3,
        "x": 346.5,
        "y": 503
      },
      {
        "tier": 3,
        "x": 492.17,
        "y": 438
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3
    ],
    "drops": 19,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 136.83
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 282.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 556.17
      }
    ],
    "id": 35,
    "chapter": 4,
    "difficulty": "收官",
    "difficultyRank": 19,
    "theme": "曲径商港",
    "beat": 5,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 136.83
        },
        {
          "x": 136.83
        },
        {
          "x": 282.5
        },
        {
          "x": 282.5
        },
        {
          "x": 556.17
        },
        {
          "x": 556.17
        },
        {
          "x": 136.83
        },
        {
          "x": 136.83
        },
        {
          "x": 282.5
        },
        {
          "x": 282.5
        },
        {
          "x": 556.17
        },
        {
          "x": 556.17
        },
        {
          "x": 136.83
        },
        {
          "x": 136.83
        }
      ],
      [
        {
          "x": 282.5
        },
        {
          "x": 282.5
        },
        {
          "x": 136.83
        },
        {
          "x": 136.83
        },
        {
          "x": 556.17
        },
        {
          "x": 556.17
        },
        {
          "x": 136.83
        },
        {
          "x": 136.83
        },
        {
          "x": 282.5
        },
        {
          "x": 282.5
        },
        {
          "x": 556.17
        },
        {
          "x": 556.17
        },
        {
          "x": 136.83
        },
        {
          "x": 136.83
        }
      ]
    ],
    "solution": [
      {
        "x": 136.83
      },
      {
        "x": 136.83
      },
      {
        "x": 282.5
      },
      {
        "x": 282.5
      },
      {
        "x": 556.17
      },
      {
        "x": 556.17
      },
      {
        "x": 136.83
      },
      {
        "x": 136.83
      },
      {
        "x": 282.5
      },
      {
        "x": 282.5
      },
      {
        "x": 556.17
      },
      {
        "x": 556.17
      },
      {
        "x": 136.83
      },
      {
        "x": 136.83
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.13,
      "observedRandomRate": 0.125,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5329978,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·36",
    "crate": {
      "w": 620,
      "h": 620,
      "baffles": [
        {
          "x1": 300,
          "y1": 205,
          "x2": 202,
          "y2": 310
        },
        {
          "x1": 320,
          "y1": 205,
          "x2": 418,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 124,
        "y": 594
      },
      {
        "tier": 3,
        "x": 186,
        "y": 588
      },
      {
        "tier": 2,
        "x": 496,
        "y": 594
      },
      {
        "tier": 3,
        "x": 434,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 10,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 140
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 480
      }
    ],
    "id": 36,
    "chapter": 4,
    "difficulty": "轻松",
    "difficultyRank": 16,
    "theme": "曲径商港",
    "beat": 6,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 140
        },
        {
          "x": 480
        },
        {
          "x": 140
        },
        {
          "x": 140
        }
      ],
      [
        {
          "x": 480
        },
        {
          "x": 140
        },
        {
          "x": 140
        },
        {
          "x": 140
        }
      ]
    ],
    "solution": [
      {
        "x": 140
      },
      {
        "x": 480
      },
      {
        "x": 140
      },
      {
        "x": 140
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.46,
      "observedRandomRate": 0.6,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5330987,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "四格协作·37",
    "crate": {
      "w": 595,
      "h": 620,
      "baffles": [
        {
          "x1": 148.75,
          "y1": 0,
          "x2": 148.75,
          "y2": 620
        },
        {
          "x1": 297.5,
          "y1": 0,
          "x2": 297.5,
          "y2": 620
        },
        {
          "x1": 446.25,
          "y1": 0,
          "x2": 446.25,
          "y2": 620
        },
        {
          "x1": 458.63,
          "y1": 465,
          "x2": 458.63,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 105.38,
        "y": 594
      },
      {
        "tier": 3,
        "x": 43.38,
        "y": 588
      },
      {
        "tier": 2,
        "x": 192.13,
        "y": 594
      },
      {
        "tier": 3,
        "x": 254.13,
        "y": 588
      },
      {
        "tier": 3,
        "x": 371.88,
        "y": 588
      },
      {
        "tier": 3,
        "x": 552.63,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2,
      2,
      3,
      2,
      2,
      4,
      4,
      2
    ],
    "drops": 15,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "四格配货",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 89.38
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 208.13
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 3,
        "target": 4,
        "aim": 371.88
      },
      {
        "station": 4,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 488.63
      }
    ],
    "id": 37,
    "chapter": 4,
    "difficulty": "标准",
    "difficultyRank": 18,
    "theme": "曲径商港",
    "beat": 7,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 89.38
        },
        {
          "x": 208.13
        },
        {
          "x": 371.88
        },
        {
          "x": 488.63
        },
        {
          "x": 488.63
        },
        {
          "x": 89.38
        },
        {
          "x": 89.38
        }
      ],
      [
        {
          "x": 208.13
        },
        {
          "x": 89.38
        },
        {
          "x": 371.88
        },
        {
          "x": 488.63
        },
        {
          "x": 488.63
        },
        {
          "x": 89.38
        },
        {
          "x": 89.38
        }
      ]
    ],
    "solution": [
      {
        "x": 89.38
      },
      {
        "x": 208.13
      },
      {
        "x": 371.88
      },
      {
        "x": 488.63
      },
      {
        "x": 488.63
      },
      {
        "x": 89.38
      },
      {
        "x": 89.38
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.2,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        6,
        9,
        13,
        15
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5331996,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "门廊调度·38",
    "crate": {
      "w": 586,
      "h": 620,
      "baffles": [
        {
          "x1": 35.67,
          "y1": 465,
          "x2": 35.67,
          "y2": 620
        },
        {
          "x1": 195.33,
          "y1": 325,
          "x2": 195.33,
          "y2": 620
        },
        {
          "x1": 355,
          "y1": 465,
          "x2": 355,
          "y2": 620
        },
        {
          "x1": 390.67,
          "y1": 235,
          "x2": 390.67,
          "y2": 620
        },
        {
          "x1": 426.33,
          "y1": 465,
          "x2": 426.33,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 129.67,
        "y": 588
      },
      {
        "tier": 3,
        "x": 261,
        "y": 588
      },
      {
        "tier": 3,
        "x": 520.33,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      2,
      2,
      3,
      3
    ],
    "drops": 12,
    "par": {
      "three": 1,
      "two": 0
    },
    "structure": "偏置门廊",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 65.67
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 325
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 456.33
      }
    ],
    "id": 38,
    "chapter": 4,
    "difficulty": "挑战",
    "difficultyRank": 20,
    "theme": "曲径商港",
    "beat": 8,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 65.67
        },
        {
          "x": 65.67
        },
        {
          "x": 325
        },
        {
          "x": 325
        },
        {
          "x": 456.33
        },
        {
          "x": 456.33
        },
        {
          "x": 65.67
        },
        {
          "x": 65.67
        },
        {
          "x": 325
        },
        {
          "x": 325
        },
        {
          "x": 456.33
        },
        {
          "x": 456.33
        },
        {
          "x": 65.67
        },
        {
          "x": 65.67
        }
      ],
      [
        {
          "x": 325
        },
        {
          "x": 325
        },
        {
          "x": 65.67
        },
        {
          "x": 65.67
        },
        {
          "x": 456.33
        },
        {
          "x": 456.33
        },
        {
          "x": 65.67
        },
        {
          "x": 65.67
        },
        {
          "x": 325
        },
        {
          "x": 325
        },
        {
          "x": 456.33
        },
        {
          "x": 456.33
        },
        {
          "x": 65.67
        },
        {
          "x": 65.67
        }
      ]
    ],
    "solution": [
      {
        "x": 65.67
      },
      {
        "x": 65.67
      },
      {
        "x": 325
      },
      {
        "x": 325
      },
      {
        "x": 456.33
      },
      {
        "x": 456.33
      },
      {
        "x": 65.67
      },
      {
        "x": 65.67
      },
      {
        "x": 325
      },
      {
        "x": 325
      },
      {
        "x": 456.33
      },
      {
        "x": 456.33
      },
      {
        "x": 65.67
      },
      {
        "x": 65.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.08,
      "observedRandomRate": 0.025,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5333005,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "果架连锁·39",
    "crate": {
      "w": 605,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 195.67,
          "y2": 470
        },
        {
          "x1": 201.67,
          "y1": 0,
          "x2": 201.67,
          "y2": 620
        },
        {
          "x1": 207.67,
          "y1": 535,
          "x2": 397.33,
          "y2": 535
        },
        {
          "x1": 403.33,
          "y1": 0,
          "x2": 403.33,
          "y2": 620
        },
        {
          "x1": 409.33,
          "y1": 470,
          "x2": 599,
          "y2": 470
        },
        {
          "x1": 566.17,
          "y1": 315,
          "x2": 566.17,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 2,
        "x": 131.83,
        "y": 444
      },
      {
        "tier": 3,
        "x": 69.83,
        "y": 438
      },
      {
        "tier": 2,
        "x": 271.5,
        "y": 509
      },
      {
        "tier": 3,
        "x": 333.5,
        "y": 503
      },
      {
        "tier": 3,
        "x": 472.17,
        "y": 438
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 3
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2,
      2,
      2,
      4,
      4,
      2,
      2
    ],
    "drops": 19,
    "par": {
      "three": 15,
      "two": 13
    },
    "structure": "双层果架",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 115.83
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 2,
        "target": 4,
        "aim": 287.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 536.17
      }
    ],
    "id": 39,
    "chapter": 4,
    "difficulty": "喘息",
    "difficultyRank": 17,
    "theme": "曲径商港",
    "beat": 9,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 115.83
        },
        {
          "x": 287.5
        },
        {
          "x": 536.17
        },
        {
          "x": 536.17
        },
        {
          "x": 115.83
        },
        {
          "x": 115.83
        }
      ],
      [
        {
          "x": 287.5
        },
        {
          "x": 115.83
        },
        {
          "x": 536.17
        },
        {
          "x": 536.17
        },
        {
          "x": 115.83
        },
        {
          "x": 115.83
        }
      ]
    ],
    "solution": [
      {
        "x": 115.83
      },
      {
        "x": 287.5
      },
      {
        "x": 536.17
      },
      {
        "x": 536.17
      },
      {
        "x": 115.83
      },
      {
        "x": 115.83
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.45,
      "observedRandomRate": 0.25,
      "budgetCandidates": [
        5,
        8,
        12,
        19
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5334014,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "并肩发车·40",
    "crate": {
      "w": 624,
      "h": 620,
      "baffles": [
        {
          "x1": 42,
          "y1": 465,
          "x2": 42,
          "y2": 620
        },
        {
          "x1": 374,
          "y1": 465,
          "x2": 374,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 136,
        "y": 588
      },
      {
        "tier": 3,
        "x": 280,
        "y": 588
      },
      {
        "tier": 3,
        "x": 520,
        "y": 588
      }
    ],
    "orders": [
      {
        "tier": 4,
        "n": 4
      },
      {
        "tier": 4,
        "n": 2
      },
      {
        "tier": 5,
        "n": 1
      }
    ],
    "queue": [
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3
    ],
    "drops": 14,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 72
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 2,
        "target": 4,
        "aim": 344
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 3,
        "target": 4,
        "aim": 520
      }
    ],
    "id": 40,
    "chapter": 4,
    "difficulty": "收官",
    "difficultyRank": 19,
    "theme": "曲径商港",
    "beat": 10,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 72
        },
        {
          "x": 72
        },
        {
          "x": 344
        },
        {
          "x": 344
        },
        {
          "x": 520
        },
        {
          "x": 72
        },
        {
          "x": 72
        },
        {
          "x": 344
        },
        {
          "x": 344
        },
        {
          "x": 520
        },
        {
          "x": 520
        },
        {
          "x": 72
        },
        {
          "x": 72
        }
      ],
      [
        {
          "x": 344
        },
        {
          "x": 344
        },
        {
          "x": 72
        },
        {
          "x": 72
        },
        {
          "x": 520
        },
        {
          "x": 72
        },
        {
          "x": 72
        },
        {
          "x": 344
        },
        {
          "x": 344
        },
        {
          "x": 520
        },
        {
          "x": 520
        },
        {
          "x": 72
        },
        {
          "x": 72
        }
      ]
    ],
    "solution": [
      {
        "x": 72
      },
      {
        "x": 72
      },
      {
        "x": 344
      },
      {
        "x": 344
      },
      {
        "x": 520
      },
      {
        "x": 72
      },
      {
        "x": 72
      },
      {
        "x": 344
      },
      {
        "x": 344
      },
      {
        "x": 520
      },
      {
        "x": 520
      },
      {
        "x": 72
      },
      {
        "x": 72
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.13,
      "observedRandomRate": 0.05,
      "budgetCandidates": [
        11,
        14,
        18,
        20
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5335023,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·41",
    "crate": {
      "w": 643,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 208.33,
          "y2": 470
        },
        {
          "x1": 220.33,
          "y1": 535,
          "x2": 422.67,
          "y2": 535
        },
        {
          "x1": 434.67,
          "y1": 470,
          "x2": 637,
          "y2": 470
        },
        {
          "x1": 610.33,
          "y1": 315,
          "x2": 610.33,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 144.67,
        "y": 438
      },
      {
        "tier": 4,
        "x": 69.67,
        "y": 431
      },
      {
        "tier": 3,
        "x": 284,
        "y": 503
      },
      {
        "tier": 4,
        "x": 359,
        "y": 496
      },
      {
        "tier": 4,
        "x": 497.33,
        "y": 431
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 3
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3,
      3,
      3,
      5,
      5,
      3,
      3
    ],
    "drops": 12,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 128.67
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 300
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 574.33
      }
    ],
    "id": 41,
    "chapter": 5,
    "difficulty": "轻松",
    "difficultyRank": 21,
    "theme": "满单庆典",
    "beat": 1,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 128.67
        },
        {
          "x": 300
        },
        {
          "x": 574.33
        },
        {
          "x": 574.33
        },
        {
          "x": 128.67
        },
        {
          "x": 128.67
        }
      ],
      [
        {
          "x": 300
        },
        {
          "x": 128.67
        },
        {
          "x": 574.33
        },
        {
          "x": 574.33
        },
        {
          "x": 128.67
        },
        {
          "x": 128.67
        }
      ]
    ],
    "solution": [
      {
        "x": 128.67
      },
      {
        "x": 300
      },
      {
        "x": 574.33
      },
      {
        "x": 574.33
      },
      {
        "x": 128.67
      },
      {
        "x": 128.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.36,
      "observedRandomRate": 0.425,
      "budgetCandidates": [
        5,
        8,
        12,
        19
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5336032,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·42",
    "crate": {
      "w": 634,
      "h": 620,
      "baffles": [
        {
          "x1": 307,
          "y1": 205,
          "x2": 199,
          "y2": 310
        },
        {
          "x1": 327,
          "y1": 205,
          "x2": 435,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 121,
        "y": 588
      },
      {
        "tier": 4,
        "x": 196,
        "y": 581
      },
      {
        "tier": 3,
        "x": 513,
        "y": 588
      },
      {
        "tier": 4,
        "x": 438,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 137
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 497
      }
    ],
    "id": 42,
    "chapter": 5,
    "difficulty": "标准",
    "difficultyRank": 23,
    "theme": "满单庆典",
    "beat": 2,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 137
        },
        {
          "x": 497
        },
        {
          "x": 137
        },
        {
          "x": 137
        }
      ],
      [
        {
          "x": 497
        },
        {
          "x": 137
        },
        {
          "x": 137
        },
        {
          "x": 137
        }
      ]
    ],
    "solution": [
      {
        "x": 137
      },
      {
        "x": 497
      },
      {
        "x": 137
      },
      {
        "x": 137
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.14,
      "observedRandomRate": 0.25,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5337041,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "四格协作·43",
    "crate": {
      "w": 656,
      "h": 620,
      "baffles": [
        {
          "x1": 156.5,
          "y1": 465,
          "x2": 156.5,
          "y2": 620
        },
        {
          "x1": 164,
          "y1": 0,
          "x2": 164,
          "y2": 620
        },
        {
          "x1": 171.5,
          "y1": 465,
          "x2": 171.5,
          "y2": 620
        },
        {
          "x1": 328,
          "y1": 0,
          "x2": 328,
          "y2": 620
        },
        {
          "x1": 492,
          "y1": 0,
          "x2": 492,
          "y2": 620
        },
        {
          "x1": 499.5,
          "y1": 465,
          "x2": 499.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 4,
        "x": 43.5,
        "y": 581
      },
      {
        "tier": 4,
        "x": 284.5,
        "y": 581
      },
      {
        "tier": 4,
        "x": 410,
        "y": 581
      },
      {
        "tier": 4,
        "x": 612.5,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 4
      },
      {
        "tier": 5,
        "n": 4
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      3,
      3,
      4,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      4,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      4,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      4,
      5
    ],
    "drops": 15,
    "par": {
      "three": 1,
      "two": 0
    },
    "structure": "四格配货",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 120.5
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 207.5
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 4,
        "target": 5,
        "aim": 410
      },
      {
        "station": 4,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 535.5
      }
    ],
    "id": 43,
    "chapter": 5,
    "difficulty": "挑战",
    "difficultyRank": 25,
    "theme": "满单庆典",
    "beat": 3,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 120.5
        },
        {
          "x": 120.5
        },
        {
          "x": 207.5
        },
        {
          "x": 207.5
        },
        {
          "x": 410
        },
        {
          "x": 535.5
        },
        {
          "x": 535.5
        },
        {
          "x": 120.5
        },
        {
          "x": 120.5
        },
        {
          "x": 207.5
        },
        {
          "x": 207.5
        },
        {
          "x": 410
        },
        {
          "x": 410
        },
        {
          "x": 535.5
        },
        {
          "x": 535.5
        },
        {
          "x": 120.5
        },
        {
          "x": 120.5
        }
      ],
      [
        {
          "x": 207.5
        },
        {
          "x": 207.5
        },
        {
          "x": 120.5
        },
        {
          "x": 120.5
        },
        {
          "x": 410
        },
        {
          "x": 535.5
        },
        {
          "x": 535.5
        },
        {
          "x": 120.5
        },
        {
          "x": 120.5
        },
        {
          "x": 207.5
        },
        {
          "x": 207.5
        },
        {
          "x": 410
        },
        {
          "x": 410
        },
        {
          "x": 535.5
        },
        {
          "x": 535.5
        },
        {
          "x": 120.5
        },
        {
          "x": 120.5
        }
      ]
    ],
    "solution": [
      {
        "x": 120.5
      },
      {
        "x": 120.5
      },
      {
        "x": 207.5
      },
      {
        "x": 207.5
      },
      {
        "x": 410
      },
      {
        "x": 535.5
      },
      {
        "x": 535.5
      },
      {
        "x": 120.5
      },
      {
        "x": 120.5
      },
      {
        "x": 207.5
      },
      {
        "x": 207.5
      },
      {
        "x": 410
      },
      {
        "x": 410
      },
      {
        "x": 535.5
      },
      {
        "x": 535.5
      },
      {
        "x": 120.5
      },
      {
        "x": 120.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.05,
      "observedRandomRate": 0,
      "budgetCandidates": [
        15,
        18,
        22,
        24
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5338050,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "门廊调度·44",
    "crate": {
      "w": 572,
      "h": 620,
      "baffles": [
        {
          "x1": 286,
          "y1": 325,
          "x2": 286,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 105.5,
        "y": 588
      },
      {
        "tier": 4,
        "x": 180.5,
        "y": 581
      },
      {
        "tier": 3,
        "x": 466.5,
        "y": 588
      },
      {
        "tier": 4,
        "x": 391.5,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "偏置门廊",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 121.5
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 450.5
      }
    ],
    "id": 44,
    "chapter": 5,
    "difficulty": "喘息",
    "difficultyRank": 22,
    "theme": "满单庆典",
    "beat": 4,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 121.5
        },
        {
          "x": 450.5
        },
        {
          "x": 121.5
        },
        {
          "x": 121.5
        }
      ],
      [
        {
          "x": 450.5
        },
        {
          "x": 121.5
        },
        {
          "x": 121.5
        },
        {
          "x": 121.5
        }
      ]
    ],
    "solution": [
      {
        "x": 121.5
      },
      {
        "x": 450.5
      },
      {
        "x": 121.5
      },
      {
        "x": 121.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.35,
      "observedRandomRate": 0.175,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5339059,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "果架连锁·45",
    "crate": {
      "w": 619,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 200.33,
          "y2": 470
        },
        {
          "x1": 177.67,
          "y1": 315,
          "x2": 177.67,
          "y2": 470
        },
        {
          "x1": 206.33,
          "y1": 0,
          "x2": 206.33,
          "y2": 620
        },
        {
          "x1": 212.33,
          "y1": 535,
          "x2": 406.67,
          "y2": 535
        },
        {
          "x1": 235,
          "y1": 380,
          "x2": 235,
          "y2": 535
        },
        {
          "x1": 412.67,
          "y1": 0,
          "x2": 412.67,
          "y2": 620
        },
        {
          "x1": 418.67,
          "y1": 470,
          "x2": 613,
          "y2": 470
        },
        {
          "x1": 590.33,
          "y1": 315,
          "x2": 590.33,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 4,
        "x": 64.67,
        "y": 431
      },
      {
        "tier": 4,
        "x": 348,
        "y": 496
      },
      {
        "tier": 4,
        "x": 477.33,
        "y": 431
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 4
      },
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4
    ],
    "drops": 19,
    "par": {
      "three": 8,
      "two": 6
    },
    "structure": "双层果架",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 141.67
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 271
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 554.33
      }
    ],
    "id": 45,
    "chapter": 5,
    "difficulty": "收官",
    "difficultyRank": 24,
    "theme": "满单庆典",
    "beat": 5,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 141.67
        },
        {
          "x": 141.67
        },
        {
          "x": 271
        },
        {
          "x": 271
        },
        {
          "x": 554.33
        },
        {
          "x": 554.33
        },
        {
          "x": 141.67
        },
        {
          "x": 141.67
        },
        {
          "x": 271
        },
        {
          "x": 271
        },
        {
          "x": 554.33
        },
        {
          "x": 554.33
        },
        {
          "x": 141.67
        },
        {
          "x": 141.67
        }
      ],
      [
        {
          "x": 271
        },
        {
          "x": 271
        },
        {
          "x": 141.67
        },
        {
          "x": 141.67
        },
        {
          "x": 554.33
        },
        {
          "x": 554.33
        },
        {
          "x": 141.67
        },
        {
          "x": 141.67
        },
        {
          "x": 271
        },
        {
          "x": 271
        },
        {
          "x": 554.33
        },
        {
          "x": 554.33
        },
        {
          "x": 141.67
        },
        {
          "x": 141.67
        }
      ]
    ],
    "solution": [
      {
        "x": 141.67
      },
      {
        "x": 141.67
      },
      {
        "x": 271
      },
      {
        "x": 271
      },
      {
        "x": 554.33
      },
      {
        "x": 554.33
      },
      {
        "x": 141.67
      },
      {
        "x": 141.67
      },
      {
        "x": 271
      },
      {
        "x": 271
      },
      {
        "x": 554.33
      },
      {
        "x": 554.33
      },
      {
        "x": 141.67
      },
      {
        "x": 141.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.09,
      "observedRandomRate": 0.025,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5340068,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "并肩发车·46",
    "crate": {
      "w": 610,
      "h": 620,
      "baffles": []
    },
    "start": [
      {
        "tier": 3,
        "x": 115,
        "y": 588
      },
      {
        "tier": 4,
        "x": 190,
        "y": 581
      },
      {
        "tier": 3,
        "x": 495,
        "y": 588
      },
      {
        "tier": 4,
        "x": 420,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "双链开阔场",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 131
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 479
      }
    ],
    "id": 46,
    "chapter": 5,
    "difficulty": "轻松",
    "difficultyRank": 21,
    "theme": "满单庆典",
    "beat": 6,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 131
        },
        {
          "x": 479
        },
        {
          "x": 131
        },
        {
          "x": 131
        }
      ],
      [
        {
          "x": 479
        },
        {
          "x": 131
        },
        {
          "x": 131
        },
        {
          "x": 131
        }
      ]
    ],
    "solution": [
      {
        "x": 131
      },
      {
        "x": 479
      },
      {
        "x": 131
      },
      {
        "x": 131
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.36,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        3,
        6,
        10,
        17
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5341077,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "分巷配对·47",
    "crate": {
      "w": 629,
      "h": 620,
      "baffles": [
        {
          "x1": 314.5,
          "y1": 0,
          "x2": 314.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 194.75,
        "y": 588
      },
      {
        "tier": 4,
        "x": 119.75,
        "y": 581
      },
      {
        "tier": 3,
        "x": 434.25,
        "y": 588
      },
      {
        "tier": 4,
        "x": 509.25,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3,
      5,
      5,
      3,
      3
    ],
    "drops": 6,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "双巷分流",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 178.75
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 450.25
      }
    ],
    "id": 47,
    "chapter": 5,
    "difficulty": "标准",
    "difficultyRank": 23,
    "theme": "满单庆典",
    "beat": 7,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 178.75
        },
        {
          "x": 450.25
        },
        {
          "x": 178.75
        },
        {
          "x": 178.75
        }
      ],
      [
        {
          "x": 450.25
        },
        {
          "x": 178.75
        },
        {
          "x": 178.75
        },
        {
          "x": 178.75
        }
      ]
    ],
    "solution": [
      {
        "x": 178.75
      },
      {
        "x": 450.25
      },
      {
        "x": 178.75
      },
      {
        "x": 178.75
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.14,
      "observedRandomRate": 0.1,
      "budgetCandidates": [
        3,
        6,
        10,
        12
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5342086,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "接力装箱·48",
    "crate": {
      "w": 576,
      "h": 620,
      "baffles": [
        {
          "x1": 21.5,
          "y1": 465,
          "x2": 21.5,
          "y2": 620
        },
        {
          "x1": 192,
          "y1": 0,
          "x2": 192,
          "y2": 620
        },
        {
          "x1": 362.5,
          "y1": 465,
          "x2": 362.5,
          "y2": 620
        },
        {
          "x1": 384,
          "y1": 0,
          "x2": 384,
          "y2": 620
        },
        {
          "x1": 405.5,
          "y1": 465,
          "x2": 405.5,
          "y2": 620
        }
      ]
    },
    "start": [
      {
        "tier": 4,
        "x": 134.5,
        "y": 581
      },
      {
        "tier": 4,
        "x": 249.5,
        "y": 581
      },
      {
        "tier": 4,
        "x": 518.5,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 4
      },
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4
    ],
    "drops": 21,
    "par": {
      "three": 10,
      "two": 8
    },
    "structure": "三站接力",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 57.5
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 326.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 441.5
      }
    ],
    "id": 48,
    "chapter": 5,
    "difficulty": "挑战",
    "difficultyRank": 25,
    "theme": "满单庆典",
    "beat": 8,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 57.5
        },
        {
          "x": 57.5
        },
        {
          "x": 326.5
        },
        {
          "x": 326.5
        },
        {
          "x": 441.5
        },
        {
          "x": 441.5
        },
        {
          "x": 57.5
        },
        {
          "x": 57.5
        },
        {
          "x": 326.5
        },
        {
          "x": 326.5
        },
        {
          "x": 441.5
        },
        {
          "x": 441.5
        },
        {
          "x": 57.5
        },
        {
          "x": 57.5
        }
      ],
      [
        {
          "x": 326.5
        },
        {
          "x": 326.5
        },
        {
          "x": 57.5
        },
        {
          "x": 57.5
        },
        {
          "x": 441.5
        },
        {
          "x": 441.5
        },
        {
          "x": 57.5
        },
        {
          "x": 57.5
        },
        {
          "x": 326.5
        },
        {
          "x": 326.5
        },
        {
          "x": 441.5
        },
        {
          "x": 441.5
        },
        {
          "x": 57.5
        },
        {
          "x": 57.5
        }
      ]
    ],
    "solution": [
      {
        "x": 57.5
      },
      {
        "x": 57.5
      },
      {
        "x": 326.5
      },
      {
        "x": 326.5
      },
      {
        "x": 441.5
      },
      {
        "x": 441.5
      },
      {
        "x": 57.5
      },
      {
        "x": 57.5
      },
      {
        "x": 326.5
      },
      {
        "x": 326.5
      },
      {
        "x": 441.5
      },
      {
        "x": 441.5
      },
      {
        "x": 57.5
      },
      {
        "x": 57.5
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.05,
      "observedRandomRate": 0.05,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5343095,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "高台补货·49",
    "crate": {
      "w": 595,
      "h": 620,
      "baffles": [
        {
          "x1": 6,
          "y1": 470,
          "x2": 192.33,
          "y2": 470
        },
        {
          "x1": 204.33,
          "y1": 535,
          "x2": 390.67,
          "y2": 535
        },
        {
          "x1": 402.67,
          "y1": 470,
          "x2": 589,
          "y2": 470
        }
      ]
    },
    "start": [
      {
        "tier": 3,
        "x": 136.67,
        "y": 438
      },
      {
        "tier": 4,
        "x": 61.67,
        "y": 431
      },
      {
        "tier": 3,
        "x": 260,
        "y": 503
      },
      {
        "tier": 4,
        "x": 335,
        "y": 496
      },
      {
        "tier": 4,
        "x": 495.83,
        "y": 431
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 3
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5,
      3,
      3,
      4,
      5,
      5
    ],
    "drops": 7,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "错层高台",
    "recipe": [
      {
        "station": 1,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 120.67
      },
      {
        "station": 2,
        "kind": "cascade",
        "ingredient": 3,
        "target": 5,
        "aim": 276
      },
      {
        "station": 3,
        "kind": "direct",
        "ingredient": 4,
        "target": 5,
        "aim": 495.83
      }
    ],
    "id": 49,
    "chapter": 5,
    "difficulty": "喘息",
    "difficultyRank": 22,
    "theme": "满单庆典",
    "beat": 9,
    "recipeRounds": 1,
    "solutions": [
      [
        {
          "x": 120.67
        },
        {
          "x": 276
        },
        {
          "x": 495.83
        },
        {
          "x": 120.67
        },
        {
          "x": 120.67
        }
      ],
      [
        {
          "x": 276
        },
        {
          "x": 120.67
        },
        {
          "x": 495.83
        },
        {
          "x": 120.67
        },
        {
          "x": 120.67
        }
      ]
    ],
    "solution": [
      {
        "x": 120.67
      },
      {
        "x": 276
      },
      {
        "x": 495.83
      },
      {
        "x": 120.67
      },
      {
        "x": 120.67
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.35,
      "observedRandomRate": 0.2,
      "budgetCandidates": [
        4,
        7,
        11,
        18
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5344104,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  },
  {
    "name": "顺坡出单·50",
    "crate": {
      "w": 614,
      "h": 620,
      "baffles": [
        {
          "x1": 27.83,
          "y1": 465,
          "x2": 27.83,
          "y2": 620
        },
        {
          "x1": 194.67,
          "y1": 205,
          "x2": 125.83,
          "y2": 310
        },
        {
          "x1": 381.5,
          "y1": 465,
          "x2": 381.5,
          "y2": 620
        },
        {
          "x1": 214.67,
          "y1": 205,
          "x2": 283.5,
          "y2": 310
        },
        {
          "x1": 437.17,
          "y1": 465,
          "x2": 437.17,
          "y2": 620
        },
        {
          "x1": 604,
          "y1": 205,
          "x2": 535.17,
          "y2": 310
        }
      ]
    },
    "start": [
      {
        "tier": 4,
        "x": 140.83,
        "y": 581
      },
      {
        "tier": 4,
        "x": 268.5,
        "y": 581
      },
      {
        "tier": 4,
        "x": 550.17,
        "y": 581
      }
    ],
    "orders": [
      {
        "tier": 5,
        "n": 4
      },
      {
        "tier": 5,
        "n": 2
      },
      {
        "tier": 6,
        "n": 1
      }
    ],
    "queue": [
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      4,
      4,
      5,
      5,
      3,
      3,
      3,
      3,
      3,
      3,
      4,
      4
    ],
    "drops": 15,
    "par": {
      "three": 4,
      "two": 2
    },
    "structure": "斜板导流",
    "recipe": [
      {
        "station": 1,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 63.83
      },
      {
        "station": 2,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 345.5
      },
      {
        "station": 3,
        "kind": "build",
        "ingredient": 3,
        "target": 5,
        "aim": 473.17
      }
    ],
    "id": 50,
    "chapter": 5,
    "difficulty": "收官",
    "difficultyRank": 24,
    "theme": "满单庆典",
    "beat": 10,
    "recipeRounds": 2,
    "solutions": [
      [
        {
          "x": 63.83
        },
        {
          "x": 63.83
        },
        {
          "x": 345.5
        },
        {
          "x": 345.5
        },
        {
          "x": 473.17
        },
        {
          "x": 473.17
        },
        {
          "x": 63.83
        },
        {
          "x": 63.83
        },
        {
          "x": 345.5
        },
        {
          "x": 345.5
        },
        {
          "x": 473.17
        },
        {
          "x": 473.17
        },
        {
          "x": 63.83
        },
        {
          "x": 63.83
        }
      ],
      [
        {
          "x": 345.5
        },
        {
          "x": 345.5
        },
        {
          "x": 63.83
        },
        {
          "x": 63.83
        },
        {
          "x": 473.17
        },
        {
          "x": 473.17
        },
        {
          "x": 63.83
        },
        {
          "x": 63.83
        },
        {
          "x": 345.5
        },
        {
          "x": 345.5
        },
        {
          "x": 473.17
        },
        {
          "x": 473.17
        },
        {
          "x": 63.83
        },
        {
          "x": 63.83
        }
      ]
    ],
    "solution": [
      {
        "x": 63.83
      },
      {
        "x": 63.83
      },
      {
        "x": 345.5
      },
      {
        "x": 345.5
      },
      {
        "x": 473.17
      },
      {
        "x": 473.17
      },
      {
        "x": 63.83
      },
      {
        "x": 63.83
      },
      {
        "x": 345.5
      },
      {
        "x": 345.5
      },
      {
        "x": 473.17
      },
      {
        "x": 473.17
      },
      {
        "x": 63.83
      },
      {
        "x": 63.83
      }
    ],
    "calibration": {
      "sampleRuns": 40,
      "targetRandomRate": 0.09,
      "observedRandomRate": 0.05,
      "budgetCandidates": [
        12,
        15,
        19,
        21
      ],
      "optimumClaim": false
    },
    "generation": {
      "seed": 5345113,
      "variant": 0,
      "candidateLimit": 12,
      "search": "bounded constructive plans + local tolerance screening + four-budget calibration"
    }
  }
];});
