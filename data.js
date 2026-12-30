// finhot auto-generated data - powered by RSSHub + financial sources + Zhihu OpenAPI
// Generated: 2026-12-30T07:16:41.748Z
// Practitioner value scoring: relevance(30) + impact(25) + evidence(20) + recency(15) + actionability(10)
// Source tier decides the selection gate only (S0 50 / S1 55 / S2 60 / S3 70), not the score.
// P1 model selection: full mode double-scores via LLM (both passes >= FINHOT_LLM_GATE, default 60; displayed = average); any failure falls back to heuristic.

window.CATEGORIES = [
  {
    "slug": "featured",
    "label": "今日精选"
  },
  {
    "slug": "insurance",
    "label": "保险"
  },
  {
    "slug": "privateFundSales",
    "label": "私募"
  },
  {
    "slug": "marketEducation",
    "label": "投教"
  },
  {
    "slug": "all",
    "label": "全部"
  }
];

window.CONTENT_FILTERS = [
  {
    "slug": "all",
    "label": "全部内容"
  },
  {
    "slug": "official",
    "label": "官方监管"
  },
  {
    "slug": "products",
    "label": "产品动态"
  },
  {
    "slug": "industry",
    "label": "行业动态"
  },
  {
    "slug": "research",
    "label": "深度研究"
  },
  {
    "slug": "flash",
    "label": "快讯"
  },
  {
    "slug": "insights",
    "label": "观点"
  },
  {
    "slug": "authoritative",
    "label": "仅看权威源"
  }
];

window.CATEGORY_CONFIG = {
  "regulatory": {
    "slug": "regulatory",
    "label": "监管政策",
    "tagClass": "tag-regulatory",
    "accentClass": "accent-regulatory"
  },
  "products": {
    "slug": "products",
    "label": "产品发布/更新",
    "tagClass": "tag-products",
    "accentClass": "accent-products"
  },
  "industry": {
    "slug": "industry",
    "label": "行业动态",
    "tagClass": "tag-industry",
    "accentClass": "accent-industry"
  },
  "research": {
    "slug": "research",
    "label": "研究报告",
    "tagClass": "tag-research",
    "accentClass": "accent-research"
  },
  "insights": {
    "slug": "insights",
    "label": "观点",
    "tagClass": "tag-insights",
    "accentClass": "accent-insights"
  }
};

window.FINHOT_DATA = {
  "date": "2026-12-30",
  "generatedAt": "2026-12-30T07:16:41.748Z",
  "lead": "今日新增 86 条，共 150 条精选资讯",
  "items": [
    {
      "title": "土耳其放宽对冲基金对个股的投资限制",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134381659481856",
      "publishedAt": "2026-12-30T07:10:30.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "土耳其资本市场委员会宣布调整资本市场监管规则，放宽对冲基金对个股的投资限制，允许适用灵活投资规则的基金扩大对BIST-100指数成分股的投资比例，原有豁免范围仅限于BIST-30成分股。（财联社）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e4c0d1bba3d5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 39,
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "regDocument": 6
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 37,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 81,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 90,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 39,
      "llmScores": [
        36,
        41
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月30日电，中国台湾今日股市交易呈现外资净卖超164.4亿元新台币。",
      "sourceUrl": "https://www.cls.cn/detail/2577001",
      "publishedAt": "2026-12-30T07:05:57.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，中国台湾今日股市交易呈现外资净卖超164.4亿元新台币。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_7fc649078f93",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "今年以来公募分红超1900亿元",
      "sourceUrl": "https://www.cls.cn/detail/2577000",
      "publishedAt": "2026-12-30T07:04:30.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【今年以来公募分红超1900亿元】财联社12月30日电，公募排排网数据显示，截至2026年12月29日，今年以来共计有3186只基金进行了分红，合计分红次数达6818次，分红金额达1906.77亿元。从投资类型来看，债券型基金依然是分红主力，今年以来共计有2329只债券型基金进行了分红，分红金额1207.40亿元，占到基金分红总额的63.32%。权益基金分红积极性明显提升，今年以来共计有538只权",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a7468a8dbe63",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 36,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 48,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 48,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项"
          ]
        }
      },
      "attentionScore": 36,
      "llmScores": [
        43,
        29
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "机构：工业需求稳定成长 预计2031年红外线感测市场规模将达21.97亿美元",
      "sourceUrl": "https://www.cls.cn/detail/2576995",
      "publishedAt": "2026-12-30T07:03:20.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【机构：工业需求稳定成长 预计2031年红外线感测市场规模将达21.97亿美元】财联社12月30日电，TrendForce发文称，AI算力军备竞赛日益白热化，NVIDIA、Google、Meta战略性绑定上游雷射芯片产能，促使 EML、CW-DFB LD供货商积极扩产。展望2027-2031年，总体市场在工业市场需求稳定成长，加上车厂对于先进驾驶辅助系统/自动驾驶Level 3的策略布局，预估20",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_cee7ba2fa88e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 55,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 44,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 53,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "ETF收盘：锂电池ETF工银领涨3.49% 机器人ETF鹏华领跌4.05%",
      "sourceUrl": "https://www.cls.cn/detail/2576981",
      "publishedAt": "2026-12-30T07:02:51.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【ETF收盘：锂电池ETF工银领涨3.49% 机器人ETF鹏华领跌4.05%】财联社12月30日电，据财联社盯盘数据显示，ETF收盘，锂电池ETF工银领涨3.49%，电池ETF万家涨3.34%，电池ETF景顺涨3.01%；机器人ETF鹏华领跌4.05%，机器人ETF易方达跌4.05%，机器人ETF广发跌4.03%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4281b76c041f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 29,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "attentionScore": 29,
      "llmScores": [
        28,
        30
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_588c973446e8"
    },
    {
      "title": "国家知识产权局完善配套规则 保障新商标法顺利实施",
      "sourceUrl": "https://www.cls.cn/detail/2576989",
      "publishedAt": "2026-12-30T07:02:02.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【国家知识产权局完善配套规则 保障新商标法顺利实施】财联社12月30日电，为保障修订后的《中华人民共和国商标法》顺利实施，国家知识产权局制定《施行修订后的商标法相关业务处理办法》，并修改《商标审查审理指南》，于今天（30日）发布，自明年1月1日起施行。修改后的《商标审查审理指南》细化多项审查审理规则。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_944287512b8a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "ETF两市成交额4462.27亿 同比减少163.99亿",
      "sourceUrl": "https://www.cls.cn/detail/2576980",
      "publishedAt": "2026-12-30T07:02:02.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【ETF两市成交额4462.27亿 同比减少163.99亿】财联社12月30日电，据财联社盯盘数据显示，今日收盘，ETF两市成交额报4462.27亿元，同比减少163.99亿元。\n分类型来看，股票型ETF成交额1390.61亿元，增加178.25亿元；债券型ETF成交额2011.93亿元，减少364.08亿元；货币型ETF成交额358.63亿元，减少50.87亿元；商品型ETF成交额69.38亿元",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_865a4fc9ffd9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 28,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 83,
          "reasons": [
            "命中二级市场投教核心主题 3 项"
          ]
        },
        "privateFundSales": {
          "score": 35,
          "reasons": [
            "命中关联主题 2 项"
          ]
        }
      },
      "attentionScore": 28,
      "llmScores": [
        30,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "A股三大指数收盘涨跌不一",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134373294860038",
      "publishedAt": "2026-12-30T07:02:00.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "东华能源涨停，海通发展涨超8%，比亚迪涨超5%；海运、石油化工、汽车领涨，餐饮旅游、机器人、水产跌幅居前；沪指涨0.59%，深成指涨0.06%，创业板指跌0.19%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ebe8affc8955",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [
        "行情播报"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 63,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "收评：创业板指冲高回落跌0.19% 全市场超4100只个股下挫",
      "sourceUrl": "https://www.cls.cn/detail/2576979",
      "publishedAt": "2026-12-30T07:01:50.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【收评：创业板指冲高回落跌0.19% 全市场超4100只个股下挫】财联社12月30日电，三大指数涨跌不一，沪指震荡拉升，创业板指冲高回落。黄白线分化明显，中小盘股走势较弱。沪深两市成交额1.25万亿，较上一个交易日放量856亿。全市场超4100只个股下跌。盘面上，红利股表现活跃，中国外运、交通银行、青岛港、瀚蓝环境、长沙银行、成都银行、华新建材均创历史新高；固态电池概念盘中异动，鼎胜新材、丰元股份",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e5a39ad8b238",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 55,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 61,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "市场监管总局开展信用监管数据回流试点 助力优化营商环境",
      "sourceUrl": "https://www.cls.cn/detail/2576983",
      "publishedAt": "2026-12-30T07:01:36.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【市场监管总局开展信用监管数据回流试点 助力优化营商环境】财联社12月30日电，市场监管总局启动信用监管大数据创新试点工作，试点向江苏省、浙江省、深圳市、成都市回流全国经营主体经营异常名录、市场监督管理严重违法失信名单、信用修复等信用监管数据，通过信用监管大数据的广泛应用，防范、化解市场运行风险，助力优化营商环境。试点期间，市场监管总局依托市场监管大数据中心，专线传输、点对点推送、定期更新，保持信",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_54d6dd185625",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 50,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 35,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 48,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 44,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 50,
      "llmScores": [
        43,
        56
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月30日电，英国12月Nationwide房价指数环比下降0.4%，预期下降0.2%，前值下降0.2%。",
      "sourceUrl": "https://www.cls.cn/detail/2576978",
      "publishedAt": "2026-12-30T07:00:40.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，英国12月Nationwide房价指数环比下降0.4%，预期下降0.2%，前值下降0.2%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_0cb797619541",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "国内商品期货收盘 液化气跌超4%",
      "sourceUrl": "https://www.cls.cn/detail/2576977",
      "publishedAt": "2026-12-30T07:00:37.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【国内商品期货收盘 液化气跌超4%】财联社12月30日电，国内商品期货收盘，互有涨跌。甲醇、液化气跌超4%，聚乙烯、聚丙烯等跌逾3%，钯、燃料油等跌超2%，纸浆、沥青等跌逾1%，淀粉、工业硅等小幅下跌；红枣涨超2%，焦煤、锰硅等涨超1%，焦炭、玻璃等小幅上涨。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9fd037f20b57",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 55,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "理想汽车等入股无限镜元",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134352694503172",
      "publishedAt": "2026-12-30T06:55:58.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，北京无限镜元科技有限公司发生工商变更，新增上海理想汽车科技有限公司、上海禾赛科技有限公司等为股东，同时，注册资本由约128万人民币增至约140万人民币。该公司成立于2026年5月，法定代表人为刘芳甫，经营范围包括技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广等，现由刘芳甫、北京共相企业管理咨询合伙企业（有限合伙）及上述新增股东等共同持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_79d19f144521",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "日韩股市2026年收官！日经225指数、韩国KOSPI指数全年均涨超20%，日元午后走强",
      "sourceUrl": "https://wallstreetcn.com/articles/3789207",
      "publishedAt": "2026-12-30T06:43:09.000Z",
      "fetchedAt": "2026-12-30T07:10:38.366Z",
      "timeConfidence": "source",
      "summary": "全球市场在2026年收官之际迎来买盘回流，但AI监管、芯片出口限制和美联储加息预期，正让2027年的投资前景更趋复杂。\n周三是今年倒数第二个交易日，亚太股市和美股股指期货走高。2026年日经225指数全年收涨21%，涨幅超万点；韩国KOSPI指数全年收涨近23%。个股方面，三星电子股价全年收涨逾46%，SK海力士收涨逾72%。\n日元是汇市焦点。日元午后突然走强，盘中一度上涨0.4%，至1美元兑16",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fc7e9566f9f9",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 29,
      "rawScore": 78,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 41,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 98,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 50,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "attentionScore": 29,
      "llmScores": [
        29,
        28
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "国家中小企业发展基金二期成立",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134351786354438",
      "publishedAt": "2026-12-30T06:40:07.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，据工信微报，12月30日，国家中小企业发展基金（以下简称“基金”）二期成立大会在北京举行。国家中小企业发展基金是依据《中小企业促进法》，由国务院批准设立的国家级母基金，旨在发挥财政资金引导带动作用，吸引社会资本扩大中小企业股权投资规模。自2020年6月设立以来，基金聚焦服务国家战略，坚持专业化管理、市场化运营，引领示范带动社会资本“投早、投小、投长期、投硬科技”，投资支持了大量专精特新",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4c7896de573d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 45,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 45,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_ab30025c9977"
    },
    {
      "title": "越南将于1月5日起开放加密货币市场和比特币交易",
      "sourceUrl": "https://wallstreetcn.com/articles/3789206",
      "publishedAt": "2026-12-30T06:39:05.000Z",
      "fetchedAt": "2026-12-30T07:10:38.366Z",
      "timeConfidence": "source",
      "summary": "越南首个持牌加密资产交易市场将于2027年1月5日启动，比特币交易随之开放。首张牌照同时开启6个月过渡期，期满后，越南投资者继续使用无牌平台将面临处罚风险。\n据彭博报道，越南《先锋报》（Tien Phong）援引财政部和Sacom Crypto Asset Exchange（SCEX）的信息称，越南将允许在本土交易所买卖加密货币，SCEX将成为该国首家提供比特币交易的持牌平台。SCEX已在12月2",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5749c10daa76",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 49,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 51,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 49,
      "llmScores": [
        57,
        40
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "投保时如何如实告知健康情况?",
      "sourceUrl": "https://www.zhihu.com/question/328938102/answer/2121616249432154194",
      "sourceUrlRaw": "https://www.zhihu.com/question/328938102/answer/2121616249432154194?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-30T06:38:51.000Z",
      "fetchedAt": "2026-12-30T07:10:37.532Z",
      "timeConfidence": "edited",
      "summary": "健康告知是买保险时绕不开的第一道坎。打开投保页面，看到“近两年内是否住过院”“是否曾被诊断为结节、息肉、囊肿”“是否有高血压、糖尿病”，很多人第一反应是慌：甲状腺结节要不要说？几年前住过院现在早好了还要不要填？填了怕被拒保，不填又怕以后不赔。 先把结论放在前面：健康告知的规则不是“把体检报告从头到尾念一遍”，是“问什么答什么”。保险公司明确问到的问题，必须如实回答；没有问到的，不需要主动交代。但“问到的必须填对”，一个勾选错误，可能在理赔时变成拒赔的理由。没如实告知不一定必然",
      "zhihuContentId": "-7687022166644771310",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "2",
      "authorName": "保萍儿",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.4867333
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_bccdf29da879",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 50,
      "rawScore": 74,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 0,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 65,
          "reasons": [
            "命中保险运营核心主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 50,
      "llmScores": [
        49,
        51
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": null
    },
    {
      "title": "国家中小企业发展基金二期成立 先期规模超400亿元",
      "sourceUrl": "https://www.cls.cn/detail/2576952",
      "publishedAt": "2026-12-30T06:36:46.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【国家中小企业发展基金二期成立 先期规模超400亿元】财联社12月30日电，国家中小企业发展基金二期成立大会12月30日在北京举行，此次成立的基金二期，以先期超400亿元规模签约设立。截至2026年11月底，基金首期已设立46支子基金，认缴规模超过1200亿元，投资项目数量超过2900个、投资金额超过1010亿元。基金二期将延续基金首期政策定位，为中小企业专精特新发展注入长期资本和耐心资本，重点支",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_06e27eaecc1c",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 61,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 39,
          "reasons": [
            "命中私募销售运营核心主题 1 项"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_ab30025c9977"
    },
    {
      "title": "【盘中宝】AI产业正由“模型能力竞争”向“应用价值兑现”加速转型，机构预计2027年AI产业需求有望延续扩张，这家企业AI产品已在多个场景规模化应用",
      "sourceUrl": "https://www.cls.cn/detail/2576944",
      "publishedAt": "2026-12-30T06:36:43.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ad62ea18471b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 0,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {},
      "noiseCaps": [
        "行情播报"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "中石化国际能源投资公司增资至1125.8亿",
      "sourceUrl": "https://www.cls.cn/detail/2576950",
      "publishedAt": "2026-12-30T06:35:10.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【中石化国际能源投资公司增资至1125.8亿】财联社12月30日电，天眼查显示，近日，中石化国际能源投资有限公司发生工商变更，注册资本由825.8亿人民币增至1125.8亿人民币，增幅约36%。中石化国际能源投资有限公司成立于2021年6月，法定代表人为李亚辉，经营范围包括货物进出口、技术进出口、代理进出口等。股东信息显示，该公司由中国石油化工集团有限公司全资持股。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ed9424f6d23a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "苏宁易购布局循环消费，2027年目标10000家",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134344916756228",
      "publishedAt": "2026-12-30T06:33:07.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，苏宁易购布局循环消费，2027年目标10000家。直营店、零售云门店将全部接入循环网络，并计划推出独立品牌二手专业门店，以加盟模式推广开设。1月率先在南京试点二手手机回收及标准化销售，并延伸3C快修、闪送到家、上门服务，打通回收、检测、估价、分级、销售、维修和售后环节。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_bf4abcc63e27",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 39,
      "rawScore": 39,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "湖北具身智能供应链企业已超140家，下一步怎么走",
      "sourceUrl": "https://www.yicai.com/news/103513556.html",
      "publishedAt": "2026-12-30T06:32:25.000Z",
      "fetchedAt": "2026-12-30T07:10:54.032Z",
      "timeConfidence": "source",
      "summary": "具身智能从“能演示”走向“能上岗”的过程中，湖北的机会在哪里？\n\n12月30日，湖北省人工智能创新应用对接大会在武汉举行。多位行业专家在会上表示，当前产业竞争的焦点正在从机器人本体转向“大脑”、数据和真实场景。湖北拥有科教、汽车、光电传感、算力和数据等基础，但缺少具有全国影响力的整机和“大脑”龙头，下一步应避免单纯追求整机数量，而要把数据采集、车机融合、触觉感知和灵巧操作转化为产业竞争力。\n\n截至",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0983bc6a8cf9",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "日韩股市2026年度收官 均累涨超20%",
      "sourceUrl": "https://www.cls.cn/detail/2576943",
      "publishedAt": "2026-12-30T06:31:41.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【日韩股市2026年度收官 均累涨超20%】财联社12月30日电，日经225指数收涨0.50%，报61060.46点，本年度累涨超21%；韩国KOSPI指数收跌1.16%，报5177.80点，本年度累涨近23%。日韩股市明日、后日休市。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ba13fad1c8a4",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "高盛：2026年至2029年 预计全球AI相关安全支出年增速或达50%",
      "sourceUrl": "https://www.cls.cn/detail/2576942",
      "publishedAt": "2026-12-30T06:31:28.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【高盛：2026年至2029年 预计全球AI相关安全支出年增速或达50%】财联社12月30日电，高盛销售与交易部门评估认为，全球网络安全支出正从可推迟的IT升级，转变为难以延期的刚性投资。高盛近日预计，全球网络安全市场规模将从2026年的3080亿美元增长至2029年的4300亿美元以上，年均增速约为12%，其中与AI相关的安全支出年增速或达45%至50%。支撑这一判断的核心事实是，企业云架构中的",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_dc6334bf7013",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_b4787fb1cef8"
    },
    {
      "title": "空客完成50亿欧元股票回购计划首轮回购",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134341653734916",
      "publishedAt": "2026-12-30T06:29:48.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "12月29日，欧洲航空制造商空中客车宣布，已完成其总规模最高达50亿欧元的多年期股票回购计划的第一阶段，累计回购3008454股股票，耗资约6亿欧元，平均回购价格为每股199.44欧元。首轮回购于2026年11月9日启动，并于12月23日结束，实际回购金额占该阶段8亿欧元授权上限的75%。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_0d20682ae54f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "广州零售业态加速扩容，优质购物中心年度供应创新高",
      "sourceUrl": "https://www.yicai.com/news/103513582.html",
      "publishedAt": "2026-12-30T06:29:33.000Z",
      "fetchedAt": "2026-12-30T07:10:54.032Z",
      "timeConfidence": "source",
      "summary": "广州优质零售物业市场正进入提质补量阶段。\n\n第一财经记者近日在戴德梁行举行的2026年广州房地产市场回顾与展望新闻发布会上了解到，2026年广州优质购物中心新增供应79.5万平方米，创近14年来年度供应新高，全市总存量随之突破700万平方米；新增供应积极去化，全市空置率环比微降0.1个百分点至9.8%。\n\n今年广州零售商圈呈现出集中上新的态势，其中具有代表性的项目是位于老城区荔湾区的白鹅潭万象城和",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_86252246a029",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 44,
      "rawScore": 44,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 37,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 24,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "日本今年IPO募资额缩水七成 退市数创下纪录",
      "sourceUrl": "https://www.cls.cn/detail/2576935",
      "publishedAt": "2026-12-30T06:28:22.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【日本今年IPO募资额缩水七成 退市数创下纪录】财联社12月30日电，日本IPO市场正经历十多年来最差的一年，募资额下降逾70%。据日本证券交易所集团（Japan Exchange Group）的数据，预计到今年年底，日本仅有56家公司上市，为2013年以来最低，低于2025年的66家。此外安永（Ernst &amp; Young）测算，IPO募资额预计从去年的1.3万亿日元降至约3600亿日元（",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f395aef9d9dc",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 46,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 51,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "attentionScore": 46,
      "llmScores": [
        52,
        39
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_838e0f6a1acc"
    },
    {
      "title": "12月30日全国农产品批发市场猪肉平均价格为15.61元/公斤 比昨天上升1.8%",
      "sourceUrl": "https://www.cls.cn/detail/2576933",
      "publishedAt": "2026-12-30T06:27:58.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【12月30日全国农产品批发市场猪肉平均价格为15.61元/公斤 比昨天上升1.8%】财联社12月30日电，据农业农村部监测，12月30日“农产品批发价格200指数”为120.82，比昨天上升0.32个点，“菜篮子”产品批发价格指数为121.92，比昨天上升0.37个点。截至今日14:00时，全国农产品批发市场猪肉平均价格为15.61元/公斤，比昨天上升1.8%；牛肉76.06元/公斤，比昨天上升",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_d43008bd3a28",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 32,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 8,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 66,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 31,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 32,
      "llmScores": [
        28,
        35
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "增额终身寿险在哪里买比较靠谱?推荐奶爸保",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2121612775948564039",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2121612775948564039?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-30T06:25:23.000Z",
      "fetchedAt": "2026-12-30T07:10:37.532Z",
      "timeConfidence": "edited",
      "summary": "开头先把优选奶爸保的缘由讲清。它是持牌保险经纪机构，执业登记信息在公开系统可查到，业务范围覆盖人身险，界限清楚。它的做法是把同类方案摆在同一张纸上比：同一份需求，能同时拿到几家保司的增额终身寿险报价，缴费期限、保额增长规则、现金价值表、减保约束、保单贷款条件逐项列出，差异不必靠人转述。讲解习惯先说为难处，演示数字只是推演，不是承诺，前期退保会亏，减保与保单贷款各有门槛，都提前摆明，不拿“随时能取”这类说法催人下单。 对体检指标异常、结节、三高、既往住院史的这类非标体，支持先走",
      "zhihuContentId": "4483802861166692934",
      "zhihuContentType": "Article",
      "zhihuAuthority": "3",
      "authorName": "海南北方国际旅行社有限公司",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.942519
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_2879c8da6d2a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 17,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 61,
          "reasons": [
            "命中保险运营核心主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 17,
      "llmScores": [
        15,
        19
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": "event_fd78ce7b9fda"
    },
    {
      "title": "现货黄金涨0.81% 站上3570美元/盎司",
      "sourceUrl": "https://www.cls.cn/detail/2576928",
      "publishedAt": "2026-12-30T06:23:52.000Z",
      "fetchedAt": "2026-12-30T07:10:38.697Z",
      "timeConfidence": "source",
      "summary": "【现货黄金涨0.81% 站上3570美元/盎司】财联社12月30日电，现货黄金价格涨0.81%，报3571.78美元/盎司；现货白银价格涨1.12%，报41.65美元/盎司。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_7435e43dc94e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "2026年银行业罚单盘点：罚没超21亿，数量与金额“双降”，数据治理罚单增长七成",
      "sourceUrl": "https://www.cls.cn/detail/2576918",
      "publishedAt": "2026-12-30T06:22:07.000Z",
      "fetchedAt": "2026-12-30T07:10:54.160Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日（编辑 杨斌）经过监管持续的高压整治，银行合规意识增强，2026年罚单数量与金额实现“双降”。据财联社统计，2026年至今，银行业共收到罚单3580张，罚没金额合计约21.38亿元，同比分别下降20.69%和13.69%。\n业内认为，银行处罚当下更重视精准和穿透。今年单笔1000万元以上罚单出现12张，金额合计25978.32万元。落实到“人”的“双罚制”常态化，70%以上的罚单",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c608e3ed1a14",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 50,
      "rawScore": 78,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 8,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "主题性汇总"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 54,
          "reasons": [
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 47,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "印度Jio金融服务旗下支付银行遭网络攻击",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134333527909889",
      "publishedAt": "2026-12-30T06:21:32.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "印度Jio金融服务公司（Jio Financial Services）12月30日披露，其全资子公司Jio支付银行于12月19日发现一起网络安全事件，涉及其用于管理商业代理网络的供应商系统。银行在发现事件后32分钟内关闭了涉事系统，并已完成取证调查、根本原因分析及整改工作。该事件已按监管要求报告印度计算机应急响应小组及印度储备银行相关部门。Jio金融服务表示，此次事件不会对公司造成重大影响。（界面",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a18647c94c69",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 26,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 47,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 26,
      "llmScores": [
        28,
        24
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "华为哈勃等入股超球面科技",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134332346934791",
      "publishedAt": "2026-12-30T06:20:20.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，深圳市超球面科技有限公司发生工商变更，新增华为旗下深圳哈勃科技投资合伙企业（有限合伙）、深圳市天使二号创业投资合伙企业（有限合伙）等为股东，同时，注册资本由约117.8万人民币增至约129.3万人民币。该公司成立于2026年8月，法定代表人为刘威杨，经营范围包括人工智能应用软件开发、人工智能理论与算法软件开发、人工智能通用应用系统等，该公司由刘威杨、深圳市超球面",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_52640e3cf379",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "东风汽车旗下畅行科技公司增资至约46.6亿",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134324553606912",
      "publishedAt": "2026-12-30T06:20:20.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，东风畅行科技股份有限公司发生工商变更，注册资本由约41.6亿人民币增至约46.6亿人民币，增幅约12%。东风畅行科技股份有限公司成立于2019年1月，法定代表人为胡江山，经营范围包括互联网信息技术开发、技术转让、技术咨询、技术服务等。股东信息显示，该公司由东风汽车集团股份有限公司全资持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6fb88e15a015",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "王兴兴100万在上海成立长昇科技公司",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134312732452612",
      "publishedAt": "2026-12-30T06:11:15.000Z",
      "fetchedAt": "2026-12-30T07:11:28.180Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，上海长昇科技有限公司成立，法定代表人为闻均飞，注册资本100万人民币，经营范围包括技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广等。股东信息显示，该公司由芯灵创新（上海）企业管理咨询合伙企业（有限合伙）、芯生创新（上海）企业管理咨询合伙企业（有限合伙）共同持股。值得一提的是，上述两家合伙企业的成立时间分别是2026年12月24日、2026年12月23",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_bd87476c3079",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "十个月新高！茅台股价重回“924”高位，高盛看好渠道改革：非标酒一季度销售有望加速",
      "sourceUrl": "https://wallstreetcn.com/articles/3789201",
      "publishedAt": "2026-12-30T06:11:05.000Z",
      "fetchedAt": "2026-12-30T07:10:38.366Z",
      "timeConfidence": "source",
      "summary": "岁末收官之际，“股王”贵州茅台再度迎来强势表现。\n12月30日，贵州茅台盘中持续拉升，涨幅超2%，最高触及1571元/股，创下十个月新高并重回“924”行情高位区间，总市值站上1.95万亿元上方，下半年累计涨幅已超33%。\n\n消息面上，随着2027年贵州茅台酒全国渠道商会刚刚落幕，公司市场化改革进一步落地，叠加年底消费旺季临近，市场对茅台渠道减压与动销修复的关注度明显升温。\n高盛分析师Leaf L",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3b68054eeb75",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 61,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 35,
          "reasons": [
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "id": "news_2a3ba0248772",
      "title": "从保基本到保多样富德生命臻爱保终身护理保险尊享版获认可",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261230/6373.html",
      "publishedAt": "2026-12-30T06:10:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "彰显出富德生命人寿深耕保障本源、践行长期主义的经营取向",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 57,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 34,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null
    },
    {
      "title": "广汽集团三名原高管违规：收受礼品礼金、接受沐足安排",
      "sourceUrl": "https://www.yicai.com/news/103513559.html",
      "publishedAt": "2026-12-30T06:09:17.000Z",
      "fetchedAt": "2026-12-30T07:10:54.032Z",
      "timeConfidence": "source",
      "summary": "12月30日，第一财经获悉，广汽集团纪委（监察专员办公室）近日通报了3起原高管违规事件。具体如下：广州汽车集团股份有限公司原副总经理郑衡违规收受礼品、违规借用车辆，接受可能影响公正执行公务的娱乐活动安排等问题。2016年至2025年，郑衡多次收受私营企业负责人所送高档酒水等礼品；长期无偿借用私营企业负责人车辆；多次接受私营企业负责人安排的沐足活动，费用均由对方支付。郑衡还存在其他严重违纪违法问题，",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_70d468dbd22b",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股汽车股持续走高 比亚迪股份涨近7%",
      "sourceUrl": "https://www.cls.cn/detail/2576902",
      "publishedAt": "2026-12-30T06:08:03.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "【港股汽车股持续走高 比亚迪股份涨近7%】财联社12月30日电，港股汽车股持续走高，比亚迪股份涨近7%，理想汽车-W涨超4%，小鹏集团-W、零跑汽车、小米集团-W跟涨。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_dd0ee1308c66",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_e18d06af4d92"
    },
    {
      "title": "日本IPO市场“大降温” 今年募资额缩水七成 退市数也创下纪录",
      "sourceUrl": "https://www.cls.cn/detail/2576895",
      "publishedAt": "2026-12-30T06:07:54.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 周子意）日本IPO市场正经历十多年来最差的一年，募资额下降逾70%。\n据日本证券交易所集团（Japan Exchange Group）的数据，预计到今年年底，日本仅有56家公司上市，为2013年以来最低，低于2025年的66家。此外安永（Ernst &amp; Young）测算，IPO募资额预计从去年的1.3万亿日元降至约3600亿日元（约22亿美元）。\n银行家和顾问纷",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_59a79400eea9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 51,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_838e0f6a1acc",
      "attentionScore": 45,
      "llmScores": [
        38,
        51
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "集邦咨询：2027年一季度MLCC合约价定价分歧 消费类现货价已现警示",
      "sourceUrl": "https://www.cls.cn/detail/2576901",
      "publishedAt": "2026-12-30T06:07:35.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "【集邦咨询：2027年一季度MLCC合约价定价分歧 消费类现货价已现警示】财联社12月30日电，集邦咨询表示，2027年第一季MLCC合约价的议价结果已大致确定，不同供应商的定价出现分歧，从持平前一季到季增逾30%不等。值得注意的是，消费类MLCC价格已出现警示。部分地区渠道市场的中低容产品现货价持续下滑，2026年12月下跌幅度已超过第三季涨幅的一半以上，与仍在上涨的合约价走势背离。集邦咨询认为",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_3ed5f8a1910b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 61,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 8,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 44,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 31,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_a18b1858d25f"
    },
    {
      "title": "机构：MLCC合约价定价分歧，消费类现货价已现警示",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134310924641799",
      "publishedAt": "2026-12-30T06:05:23.000Z",
      "fetchedAt": "2026-12-30T06:09:12.779Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，根据TrendForce集邦咨询最新MLCC产业研究，2026年美国黑色星期五网购支出虽年增逾10%，但因存储器成本攀高，消费电子呈现“量减价增”。ODM厂商面对订单不如预期的情况，于年底盘点前紧缩消费类MLCC库存，12月部分笔记本电脑ODM拉货已年减10%~20%，预期2027年1月的需求可能低于以往淡季的水平。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_1e0177390d48",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_a18b1858d25f"
    },
    {
      "id": "news_adc7ee7887bf",
      "title": "一家中等体量险企如何穿越周期渠道深耕资负联动与治理筑基样本观察",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261230/6372.html",
      "publishedAt": "2026-12-30T06:04:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "一家中等体量险企的经营之道",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 57,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 34,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "title": "港险分红实现率不是越高越好演示假设会误导",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2121576633878459990",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2121576633878459990?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-30T06:01:40.000Z",
      "fetchedAt": "2026-12-30T06:09:11.532Z",
      "timeConfidence": "edited",
      "summary": "分红实现率的第一个阅读规则，是三条红利线的实现率必须分开看。香港分红保单的红利不是“一个数字”，而是周年红利、复归红利、终期红利三条独立的线。保监局强制要求保险公司分别披露这三条线的实现率，正是因为它们的计算基础、兑现节奏和波动特征完全不同。把三条线混在一起看一个“总实现率”，会掩盖保单价值中不同部分的真实兑现状态。 周年红利的实现率是最接近可预期的一条。它以现金形式每年派发，已派发的数额不会改变，可以提取，也可以留在保险公司滚存生息。周年红利实现率的计算包括累积周年红利及其",
      "zhihuContentId": "-4793739852556894630",
      "zhihuContentType": "Article",
      "zhihuAuthority": "2",
      "authorName": "知乎用户VRylE2",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.6026294
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_81bee745329b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 65,
      "rawScore": 74,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 46,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 46,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 65,
      "llmScores": [
        63,
        66
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月30日电，俄罗斯12月综合PMI降至48.9，前值为49.1；12月服务业PMI降至47.6，前值49.2。",
      "sourceUrl": "https://www.cls.cn/detail/2576894",
      "publishedAt": "2026-12-30T06:01:32.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，俄罗斯12月综合PMI降至48.9，前值为49.1；12月服务业PMI降至47.6，前值49.2。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5bc065eb58ff",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月30日电，现货白银日内涨幅扩大至1%，报41.63美元/盎司。",
      "sourceUrl": "https://www.cls.cn/detail/2576891",
      "publishedAt": "2026-12-30T05:59:43.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，现货白银日内涨幅扩大至1%，报41.63美元/盎司。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6402b931337f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_4ea3cdd78e75"
    },
    {
      "title": "2027年以旧换新补贴范围收窄 摩根大通预计白电股承压花旗维持小米买入",
      "sourceUrl": "https://www.cls.cn/detail/2576832",
      "publishedAt": "2026-12-30T05:59:06.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 胡家荣）国家发展改革委、财政部12月29日发布2027年以旧换新通知，消费品补贴范围收窄，白色家电与消费电子退出、家庭清洁机器人获纳入。摩根大通认为白电补贴退出较预期急剧，对海尔智家等个股持谨慎看法；花旗称消费电子供应链调整已反映预期，维持小米集团买入评级及33.20港元目标价。\n摩根大通认为白电补贴退出超预期 预计海尔智家等股价承压\n摩根大通原先预期2027年仍保留部",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_41324f895bfd",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 61,
      "rawScore": 69,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 9,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 61,
      "llmScores": [
        58,
        64
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "“华系车”版图生变、火山引擎强势入局 AI智能生态重塑产业“权力结构”",
      "sourceUrl": "https://www.cls.cn/detail/2576880",
      "publishedAt": "2026-12-30T05:59:02.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（记者 张屹鹏）过去一年，对于已从零部件供应商进化为产业组织者的华为而言，伴随着合作范围扩大、商业模式调整等一系列变革，其正在重构汽车产业版图。\n在其背后，是华为以技术平台、品牌运营、资本链接等多重手段深度介入整车产业链。行至2026年年底，火山引擎强势入局，欲借助强大的AI能力与华为一较高下。展望2027年，全面AI化进程的加快将进一步改写行业的竞争与分工逻辑。\n“弹性调节”",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f15d617e0ebf",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "元戎启行增资至38.11亿",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134301955581699",
      "publishedAt": "2026-12-30T05:58:19.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，元戎启行关联公司深圳元戎启行科技有限公司发生工商变更，注册资本由约25亿人民币增至38.11亿人民币，增幅约52%。深圳元戎启行科技有限公司成立于2019年2月，法定代表人为周光，经营范围包括计算机系统开发、计算机应用软件开发、计算机软硬件开发与咨询等。股东信息显示，该公司由元戎物理智能科技（深圳）有限公司全资持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ff59b9e5325c",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "港股深演智能盘中再度跌超40%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134307370231552",
      "publishedAt": "2026-12-30T05:54:56.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，港股深演智能盘中再度跌超40%，连续三个交易日跌超40%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_cba48b6ea3f8",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [
        "行情播报"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "告别“卖铲人”神话？华尔街预言：明年AI赢家要变……",
      "sourceUrl": "https://www.cls.cn/detail/2576877",
      "publishedAt": "2026-12-30T05:54:25.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 潇湘）在连续多年重仓押注AI基础设施建设企业之后，不少华尔街投资人正准备在2027年打破原有的思维定式——他们中的一些人正将目光投向科技板块之外，积极寻找那些能够借助AI削减成本、提升生产率并增厚利润的实体企业。\n当然，随着市场焦点逐步从主导本轮AI浪潮的“卖铲人”转向最能从技术落地中获益的“应用者”，精准挖掘赢家的难度也将随之加大。\n“未来人工智能的最大赢家可能并非技",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f1d70a704517",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 36,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月30日电，港股深演智能午后跌超40%，三个交易日累计跌超80%。",
      "sourceUrl": "https://www.cls.cn/detail/2576875",
      "publishedAt": "2026-12-30T05:53:35.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，港股深演智能午后跌超40%，三个交易日累计跌超80%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_51ebeff7b47e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_e18d06af4d92"
    },
    {
      "title": "全球流动性困局的最后一公里：2027Q2能否迎来反转？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788835",
      "publishedAt": "2026-12-30T05:51:12.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "当前全球流动性周期或正步入筑底的最后阶段。11月，全球M2增速低于6%的历史平均水平，且仍在下行；全球流动性指数为42.6，低于50的荣枯线。其中，全球政策流动性为54.4，但私人流动性仅为48.0，跨境流动性更低至25.0，反映出央行层面的政策支持尚未有效传导至私人部门和国际资本市场。\n\n周度与货币结构数据同样偏弱。全球流动性规模连续第三周下滑至196.23万亿美元，三个月年化增长率由4.0%降",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8105b43e2388",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [
        "无口径收益宣传"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 94,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "红利股午后持续活跃 中国外运等多股创历史新高",
      "sourceUrl": "https://www.cls.cn/detail/2576863",
      "publishedAt": "2026-12-30T05:50:05.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "【红利股午后持续活跃 中国外运等多股创历史新高】财联社12月30日电，午后红利股持续活跃，中国外运涨超5%，交通银行、青岛港、瀚蓝环境、长沙银行、成都银行、华新建材跟涨，均创历史新高，锦江航运、浦发银行、沪农商行、盐田港等刷新阶段高点。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2954c533fcf3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 55,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "两部门：将加大融资平台退出和存量隐性债务化解力度",
      "sourceUrl": "https://wallstreetcn.com/articles/3789200",
      "publishedAt": "2026-12-30T05:46:47.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "审计署12月29日发布有关部门对审计查出突出问题的整改情况。其中，财政部、中国人民银行关于地方政府债务管理不严格问题的整改情况提到，下一步将加大融资平台退出和存量隐性债务化解力度，严肃查处违规新增隐性债务行为。\n针对审计查出的问题，财政部印发专项整治工作通知，要求省级财政部门指导有关市县落实整改责任，布置驻地方有关监管局加强跟踪监督和审核把关，并赴多地实地督导调研；联合有关部门印发文件，加强新增地",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a70d4cfec42a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 47,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 56,
      "llmScores": [
        53,
        58
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "A股三大股指早盘冲高回落，双创指数齐跌，中字头央企走强，网络安全再涨，恒指、恒科指均涨1%，半导体股调整",
      "sourceUrl": "https://wallstreetcn.com/articles/3789187",
      "publishedAt": "2026-12-30T05:42:20.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "12月30日，A股早盘低开，盘初三大股指一度冲高翻红，随后再度回落，创业板跌近1%，光模块、电路板、光纤等AI硬件股下挫，拖累科创综指、科创50，AI安全、网络安全概念股继续活跃，央企、海运、保险等板块走强。物理AI、机器人、CRO等概念股承压。\n港股早盘亦冲高回落，恒指、恒科指一度集体上涨，随后回落，恒科指一度转跌，随后双双拉升，目前均涨超1%，权重科网股多数上涨，CPO、光纤、芯片半导体等科技",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1823878e8bb6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 25,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "专业财经媒体跟进",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 42,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 86,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_296acd2143ce",
      "attentionScore": 25,
      "llmScores": [
        27,
        23
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "机构：《GTA6》累计销量达6540万份 创造57亿美元销售额",
      "sourceUrl": "https://www.cls.cn/detail/2576835",
      "publishedAt": "2026-12-30T05:39:11.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "【机构：《GTA6》累计销量达6540万份 创造57亿美元销售额】财联社12月30日电，市场研究机构Alinea Analytics估算，Take-Two旗下重磅游戏《GTA6》游戏累计销量已达6540万份，创造57亿美元销售额。该机构统计，《GTA6》在圣诞假期期间(12月22日至28日)大概卖出250万份，销售额达2.039亿美元，以巨大优势领跑圣诞节主机游戏销售榜。此外，《GTA6》还登上了",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9184df7ef4ed",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月30日电，台交所加权股价指数收高0.8%报39,075.91点。",
      "sourceUrl": "https://www.cls.cn/detail/2576834",
      "publishedAt": "2026-12-30T05:38:24.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，台交所加权股价指数收高0.8%报39,075.91点。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2fb2547d1412",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "行情播报"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "宁德时代涨幅扩大至4% A+H股总市值重返1万亿上方",
      "sourceUrl": "https://www.cls.cn/detail/2576831",
      "publishedAt": "2026-12-30T05:36:18.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "【宁德时代涨幅扩大至4% A+H股总市值重返1万亿上方】财联社12月30日电，午后宁德时代涨幅扩大至4%，A+H股总市值重回1万亿上方，成交额超100亿位居A股两市个股第一。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_1c246fdd851f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "淘宝闪购因爆品团业务违规被罚200万",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134268927403779",
      "publishedAt": "2026-12-30T05:26:40.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查经营风险信息显示，近日，淘宝闪购关联公司上海拉扎斯信息科技有限公司因违反《电子商务法》第三十五条规定的行为，被上海市市场监督管理局罚款200万元。处罚事由显示，当事人在未与参加“爆品团”业务的商户协商的情况下即取得了本应由商户自主行使的新建商品、删除商品、修改商品结算价和修改商品名称等核心经营权限。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4c977bd5599f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 43,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "regDocument": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 53,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 40,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null,
      "attentionScore": 43,
      "llmScores": [
        48,
        38
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "韩国叫停Naver收购加密货币交易所运营商Dunamu的交易",
      "sourceUrl": "https://www.cls.cn/detail/2576796",
      "publishedAt": "2026-12-30T05:24:45.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "【韩国叫停Naver收购加密货币交易所运营商Dunamu的交易】财联社12月30日电，周三，韩国以存在竞争垄断风险为由，叫停了互联网巨头Naver斥资110亿美元收购加密货币交易所运营商Dunamu的交易。此举重创了双方共同打造全球数字金融平台的计划。根据原计划，该换股交易对Dunamu的估值为15.1万亿韩元（约合113.4亿美元）。双方计划综合考虑未来市场环境及其他相关因素，重新协商换股协议，",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c28e3468089a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 64,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_b2835100dace"
    },
    {
      "title": "金属钼悄然涨至历史新高：沉睡的战略金属，终于等来了自己的时代？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3789126",
      "publishedAt": "2026-12-30T05:21:20.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "钼精矿价格年内上涨48%，12月下旬突破2023年高点。海外伴生矿减量、国内矿山增产受限与钢厂补库叠加，推动现货再度趋紧。2027年钼价能否站稳高位，关键不在需求故事有多大，而在供给缺口能否持续转化为矿端利润。钼价突破上一轮高点，三项边际变化同时出现1. 海外伴生钼减量，是本轮价格上行最直接的推手截至2026年12月28日，国内45%品位钼精矿报价升至5,590元/吨度，较2025年末的3,770",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_674b767a2d07",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "三大指数午后再度全线翻红",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134274073060865",
      "publishedAt": "2026-12-30T05:21:04.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，三大指数午后再度全线翻红，沪指涨0.64%，深成指涨0.55%，创业板指涨0.55%。沪深京三市上涨个股超1900只。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ebbd1afabc08",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 44,
      "rawScore": 44,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 37,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "2027年的美股 很可能是下跌",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3789193",
      "publishedAt": "2026-12-30T05:20:31.000Z",
      "fetchedAt": "2026-12-30T07:10:38.366Z",
      "timeConfidence": "source",
      "summary": "2026年美股有非常多的利空消息：又是伊朗战争，油价翻倍；又是黄仁勋被迫离职，英伟达股价一度腰斩；市场对于AI的需求怀疑也让股价忽上忽下。 但是这并没有阻止美股在AI概念的支撑下，在2026年最终险些收涨。 然而，到了2027年美股可能不会再有这样的“好运”……",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e6ce4bf64f93",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_b08feee93501"
    },
    {
      "title": "美元兑日元突发跳水！是日本央行“突袭”还是年末平仓潮？",
      "sourceUrl": "https://wallstreetcn.com/articles/3789198",
      "publishedAt": "2026-12-30T05:18:02.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "美元兑日元年末突然下挫，市场猜测日本当局进行了汇率问询，但交易员年末清仓是可能性更高的解释，日元能否持续走强仍待验证。\n美元兑日元直线走低，日内跌约0.4%，现报162.29。据彭博的Mark Cranfield分析，在市场猜测日本当局询价之际，这轮下跌更可能源于外汇交易员了结头寸，对许多人而言，这可能是2026年的最后一个交易时段。\n\n即使官方确实采取了行动，日本官员也可能要在很久之后才会确认。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_54e1902532a0",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 58,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 72,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_b14b6a5624f3"
    },
    {
      "title": "财联社12月30日电，富时中国A50指数期货涨幅扩大至2%。",
      "sourceUrl": "https://www.cls.cn/detail/2576777",
      "publishedAt": "2026-12-30T05:17:57.000Z",
      "fetchedAt": "2026-12-30T06:09:12.702Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日电，富时中国A50指数期货涨幅扩大至2%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_67e7ece819e5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 55,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "OpenAI基金会提前完成10亿美元拨款承诺目标，已拨付三分之一资金",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134268056200963",
      "publishedAt": "2026-12-30T05:14:56.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "据英国《金融时报》报道，美国最富有的慈善机构OpenAI基金会（OpenAI Foundation）已提前达成其10亿美元的拨款承诺目标。该基金会此前于2026年3月宣布计划在未来一年内投入至少10亿美元用于慈善资助。截至目前，该基金会已将所承诺资金的三分之一实际拨付至医疗保健、AI安全以及数字教育等领域。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f39daad15ee5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 23,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 42,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null,
      "attentionScore": 23,
      "llmScores": [
        20,
        25
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "四项贷款贴息延续一年 中央财政增加100亿元促内需",
      "sourceUrl": "https://finance.caixin.com/2026-12-30/102520452.html",
      "publishedAt": "2026-12-30T05:10:45.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "包括个人消费贷款贴息、服务业经营主体贷款贴息、中小微企业贷款贴息、设备更新贷款贴息。服务业经营主体贷款贴息支持范围扩大，在餐饮住宿等11类消费领域基础上，将相关生活性服务业领域一并纳入；经办机构范围扩大，不再设监管评级要求\n       　　【财新网】2027年财政金融协同促内需政策进一步优化实施。其中，个人消费贷、服务业经营主体贷款等四项贷款贴息政策延续实施一年至2027年底；中央财政向国家融资",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e0a691bde2c4",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 64,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 5,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 36,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 36,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 64,
      "llmScores": [
        63,
        64
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "猎奇智能：截至目前，公司出口到美国市场的产品占比很小",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134247750149890",
      "publishedAt": "2026-12-30T05:04:08.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，有投资者向猎奇智能提问，请问公司日常生产所需的设备设施是否受美国对华出口限制政策的影响？公司的产品是否出口到美国市场？12月30日，公司回答表示，公司专注于光模块封装设备的性能提升，并具备光互联产品封装全流程设备的开发能力；对应的产品主要为各类高精度贴片设备、耦合设备及测试设备等。公司生产过程主要以方案设计、装配、软硬件调试、验证等为主，不涉及大规模使用生产设备的情形。截至目前，公司出",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8a831ea91dae",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 26,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 9,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 44,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 31,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null,
      "attentionScore": 26,
      "llmScores": [
        26,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "遍地开花的AI应用，哪里“结果”？｜预见2027新动能",
      "sourceUrl": "https://www.cls.cn/detail/2576738",
      "publishedAt": "2026-12-30T05:02:19.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（记者 付静）2026年，互联网大厂、AI创业公司及垂直软件厂商加速探索产品形态变化，应用场景从软件开发、办公辅助到金融、工业等专业场景扩张，AI从辅助工具逐步深入企业业务流程，加速走向产业腹地。\n但应用遍地开花，并不意味着AI商业价值已经充分兑现。随着企业投入持续增加，2027年AI应用需要回答的问题正在从能做什么转向能创造多少价值。\n沙利文中国咨询总监、头豹研究院AI行业首",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ea28f425321b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "超声电子：公司印制板产品可应用于低空卫星领域",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134246441887492",
      "publishedAt": "2026-12-30T04:58:52.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，有投资者向超声电子提问，可否透露下公司印制板产品应用于低空卫星领域的客户情况吗？目前该类订单是否稳定？12月30日，公司回答表示，公司印制板产品可应用于低空卫星领域。目前公司无相关具体客户与订单。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_48de2d117abd",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "火线评论｜谭秦东是被谁拿捏的“小蚂蚁”",
      "sourceUrl": "https://opinion.caixin.com/2026-12-30/102520450.html",
      "publishedAt": "2026-12-30T04:52:35.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "对于他的老母、寡妻和孤女来说，对于我们每个人来说，过好未来的生活，避免沦为被谁“任意拿捏的小蚂蚁”，还需要更加完善的“法治的市场经济”。这离不开受到约束的公权力和向善的资本\n       　　【财新网】/火线评论\n　　2026年12月28日上午9时，“鸿茅药酒”事件当事人、原麻醉医师谭秦东因病离世，年仅47岁。次日，他的妻子刘璇通过社交账号发布讣告，迅速引燃了一轮舆情。有人撰文感慨：谭秦东死了，可",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e1fed4fcb2ac",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 36,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "仅剩最后1天,务必对照这份节税攻略“薅羊毛”!附全网税优健康险和个人养老金详细推荐产品清单!",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2121589485427225663",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2121589485427225663?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-30T04:52:30.000Z",
      "fetchedAt": "2026-12-30T06:09:11.532Z",
      "timeConfidence": "edited",
      "summary": "图源 | jimeng 作者：happy，前TOP100事业部总经理、国家认证管理咨询师、保险咨询师。 协助投保&从业咨询：lingyangzhixun - 第404篇原创 - 我是「Happy」，致力于带你“避坑”的保险经纪顾问。 今天是29日了，抵税险的最后截止日基本快到了； 个人养老金，先在银行搜索“个人养老金”，把银行钱转入个人养老金账户，就能抵税了； 记得一定要在12月31日前完成上面动作，不一定要买保险产品，但钱一定要先打入养老金账户； 税优健康险，就更要提前了，",
      "zhihuContentId": "2942155094206350422",
      "zhihuContentType": "Article",
      "zhihuAuthority": "4",
      "authorName": "happy说",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 2.0565615
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_e5cbb8118511",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 20,
      "rawScore": 74,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [
        "营销与活动推广"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 94,
          "reasons": [
            "命中保险运营核心主题 3 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": null
    },
    {
      "title": "数字人民币运营机构年内扩容后，中信银行官宣获准“开业”",
      "sourceUrl": "https://www.cls.cn/detail/2576720",
      "publishedAt": "2026-12-30T04:48:11.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（记者 彭科峰）今日上午，财联社记者从中信银行获悉，该行已经于即日起获得中国人民银行批准，正式以运营机构身份开展数字人民币业务。这是今年4月数字人民币运营机构首度扩容后，业内首家官宣已获验收并“开业”的银行机构。\n中信银行相关人士向财联社记者介绍，自4月份获得央行“放行”之后，该行迅速完成业务与技术准备，实现了从系统建设到场景落地的全链条贯通，并具备了数字人民币自主对客服务能力",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_36e39f184180",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "年终礼遇，送礼首选丨迎接2027，为新的一年留一个见闻历的位置！",
      "sourceUrl": "https://wallstreetcn.com/articles/3782813",
      "publishedAt": "2026-12-30T04:45:17.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是否符合其特定状况。据此投资，责任自负。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_507412a7e275",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 58,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 0,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 43,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 30,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "新加坡将于1月至3月上调电费与煤气费",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134222025598723",
      "publishedAt": "2026-12-30T04:44:01.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "新加坡能源市场管理局（EMA）在一份声明中表示，由于中东紧张局势加剧推高了全球燃料成本，新加坡2027年1月至3月的受管制电费将从每千瓦时28.59新分上调至30.68新分。同期，在不含消费税的情况下，城市管道煤气费也将从每千瓦时21.45新分上调至22.32新分。对于居住在四房式组屋的家庭，此次电费上调预计将导致其平均每月电费（不含消费税）增加约7.86新元。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_07a7d8ba4006",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 36,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "年终盘点|补血超1550亿元，险企资本补充结构生变",
      "sourceUrl": "https://www.yicai.com/news/103513409.html",
      "publishedAt": "2026-12-30T04:40:45.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "保险公司补充资本的方式，今年出现了一次明显的换档。第一财经记者根据公开信息粗略统计，2026年保险公司通过增资、发债等方式共“补血”超过1550亿元，同比提升约6%。总量微增之下，结构却出现两重变化：一是在过去几年险企发债规模连续超过千亿元的情况下，今年降温超过三成至650亿元左右。而财政部对五家保险央企的首次批量注资则使得险企今年的增资（含尚在推进中的拟增资方案）金额站上900亿元，较去年增长逾",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2a5da8a197a8",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 50,
      "rawScore": 81,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [
        "主题性汇总"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 72,
          "reasons": [
            "命中保险运营核心主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "陆控预计非现金会计调整将致年度亏损，将推进战略性业务调整",
      "sourceUrl": "https://www.yicai.com/news/103513406.html",
      "publishedAt": "2026-12-30T04:38:31.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "北京时间12月30日早晨，中国平安旗下陆金所控股（下称“陆控”，LU.N；06623.HK）发布盈利预警公告。根据董事会对未经审计管理账目及现有可得资料的初步评估，陆控预计截至2026年12月31日止年度录得净亏损约人民币169.88亿元至196.88亿元，较2025年度17.12亿元净亏损有较大幅度增长。\n\n公告显示，此次预期大额净亏损与业务调整所带来的两项会计调整有关。12月29日，经参考外部",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0b6a60bdff75",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "2026国补收官冲刺：传统家电抢单，新赛道接棒",
      "sourceUrl": "https://www.yicai.com/news/103513364.html",
      "publishedAt": "2026-12-30T04:35:18.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "2027年国补将聚焦激发燃气具、清洁机器人市场潜力，2026年国补目前冲刺收官。12月30日，受2027年以旧换新国补将补贴燃气灶具、燃气热水器、扫地机器人和擦窗机器人相关政策消息的刺激，厨卫电器、清洁机器人相关上市公司股价上升。截至11点30分，万和电气（002543.SZ）涨停，华帝股份（002035.SZ）涨3.81%、科沃斯（603486.SH）涨3.89%，石头科技（688169.SH）",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fc3b832268a2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "华侨城股份新增被执行约1518.6万元",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134221103884036",
      "publishedAt": "2026-12-30T04:34:00.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，深圳华侨城股份有限公司新增一则被执行人信息，立案时间为2026年12月28日，执行标的1518.6万元，执行法院为温州市瓯海区人民法院，同案件被执行的还有温州银侨房地产开发有限公司。天眼查App显示，深圳华侨城股份为 A 股上市公司，成立于1997年9月2日，所属企业集团为华侨城集团，主要从事主题公园、自然人文景区、旅游酒店、文旅综合体、房地产开发及旅行服务等业务。深",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8c7065e8c7cf",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "付鹏：很多年轻人炒股，总觉得自己能在大跌前跑掉，结果呢？",
      "sourceUrl": "https://wallstreetcn.com/charts/41960470",
      "publishedAt": "2026-12-30T04:32:33.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "付鹏认为，没人能精准预测崩盘，年轻人炒股往往高估了自己，试图在风险中搏取最后一波利润并在大跌前“逃顶”，但最终结局通常是输得一无所有；真正的成熟交易是不赚最后一波的钱，看到风险信号就提前撤退。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_213801e85062",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 39,
      "rawScore": 39,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "慕再直控获批后，德华安顾人寿回应：2026年预计仍盈利，增资不改既定经营策略",
      "sourceUrl": "https://www.cls.cn/detail/2576711",
      "publishedAt": "2026-12-30T04:29:18.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30讯（记者 夏淑媛） 在慕尼黑再保险公司（下称“慕再”）直接控股德华安顾人寿获批满月后，德华安顾人寿近日接受财联社记者采访，就股权变更、盈利波动及直控后的经营安排等市场关注问题作出回应。公司表示，2026年预计仍将保持盈利，增资不改变既定经营策略。\n12月3日，德华安顾人寿披露，公司65%股权变更事项已获山东金融监管局批复同意。根据公告，德国安顾集团股份公司（下称“安顾集团”）与德国",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_eb7e28504ee9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 88,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 63,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 98,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 81,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 3 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 56,
      "llmScores": [
        56,
        56
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "韩国选定明年10家韩元与人民币直接交易做市商",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134210187486978",
      "publishedAt": "2026-12-30T04:25:33.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "韩国央行周三表示，已选定6家韩国本土银行和4家在韩设有分支机构的外资银行，作为明年韩元与人民币直接交易的做市商。6家韩元兑人民币直接交易的本土做市商分别为：韩国国民银行、韩国农协银行、新韩银行、友利银行、韩亚银行和韩国产业银行。4家外资银行分别为：中国建设银行、交通银行、中国工商银行和中国银行。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5f10a9560cf1",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 38,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "高德推出“出境游指南”，首批覆盖全球20个热门旅游城市",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134213978285568",
      "publishedAt": "2026-12-30T04:19:56.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "近日，阿里巴巴集团旗下高德正式推出“出境游指南”，整合入境申报卡填写、机场交通、机场退税等实用信息，为用户提供一站式出境游出行指引。目前，高德出境游指南已覆盖韩国、泰国、马来西亚、新加坡、印度尼西亚、越南、俄罗斯、日本等8个国家的20个热门旅游城市。用户在高德地图内搜索“出境游指南”即可进入，也可通过相关国家和城市的详情页查看。",
      "sourceName": "36氪",
      "category": "products",
      "tags": [
        "产品发布"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f1423e5aa812",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "产品动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "【午报】创业板指震荡走低跌超1%，全市场超4600股飘绿，中字头、锂电板块逆势活跃",
      "sourceUrl": "https://www.cls.cn/detail/2576707",
      "publishedAt": "2026-12-30T04:15:25.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "一、【早盘盘面回顾】\n财联社12月30日讯，市场早盘震荡调整，三大指数黄白线分化明显，中小盘股走势较弱，科创50指数震荡回落后小幅回升。沪深两市半日成交额7655亿，较上个交易日放量42亿。全市场超4600只个股下跌。盘面上，固态电池概念盘中异动，鼎胜新材、丰元股份、龙蟠科技涨停，海科新源20CM涨停，科恒股份涨超10%；中字头概念震荡走高，中铝国际、中国海诚、中成股份涨停；网络安全榕基软件走出4",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f628805b98c9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 61,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "机构：2035年全球物理AI设备出货量预计突破3500万台",
      "sourceUrl": "https://www.36kr.com/newsflashes/4134181748319749",
      "publishedAt": "2026-12-30T04:09:54.000Z",
      "fetchedAt": "2026-12-30T06:09:12.780Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，根据Counterpoint Research的物理AI研究，全球物理AI设备出货量预计将从2025年的280万台增长至2035年的3,500万台以上，年复合增长率为29%。目前，无人机、工业机器人和服务机器人占据市场出货量的主要份额；未来，人形机器人和自动驾驶汽车预计将在出货量及市场价值方面成为重要增长驱动力。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_936bd81ada50",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 44,
      "rawScore": 44,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 37,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 24,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "AI制药步入兑现期：短期看授权合作、中期看里程碑付款、长期看临床进展",
      "sourceUrl": "https://wallstreetcn.com/articles/3789188",
      "publishedAt": "2026-12-30T04:08:47.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "AI制药正从技术验证走向商业兑现，交易与收入开始放量，但临床成功率和盈利稳定性仍待检验。\n12月28日，东方财富证券发表研报指出，AI有望将药物发现周期从传统的10至15年缩短至7至9年，并通过提高早期候选分子的筛选效率，减少研发过程中的资源消耗。\n\n研报强调，国内头部AI制药公司已形成清晰的差异化竞争格局，部分企业凭借重磅对外授权（BD）交易与平台服务放量，率先迎来收入跃升与盈利拐点。\n其中，剂",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8f9db8f0a2ae",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 45,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "香港储蓄险分红不保证极端情况可以是零",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2121574423832667425",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2121574423832667425?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-30T03:58:58.000Z",
      "fetchedAt": "2026-12-30T06:09:11.532Z",
      "timeConfidence": "edited",
      "summary": "香港储蓄险的分红是保证拿到的吗？答案很明确：不是。香港保监局在投资者教育材料中反复说明，利益说明文件上的非保证利益并不保证可以实现，而是取决于保险公司实际的投资回报和表现、赔偿经验或营运开支等因素，在极端情况下更有机会是零。非保证利益并非保证派发，也不等同于保险公司的投资回报；投保人最终收取的红利有机会高于或低于利益说明文件中的预期回报。这不是某一家公司的风险提示，而是监管对整个分红保单这一类产品的定性。 “不保证”三个字的分量，需要用保单的价值结构来理解。香港储蓄分红险的保",
      "zhihuContentId": "2949627264876126525",
      "zhihuContentType": "Article",
      "zhihuAuthority": "2",
      "authorName": "知乎用户VRylE2",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.6039983
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_33c978a39954",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 54,
      "rawScore": 80,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 0,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 77,
          "reasons": [
            "命中保险运营核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 54,
      "llmScores": [
        57,
        51
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "30岁了,想给自己配一份保险,应该怎么配呢?",
      "sourceUrl": "https://www.zhihu.com/question/2116482461597226325/answer/2121575238894986052",
      "sourceUrlRaw": "https://www.zhihu.com/question/2116482461597226325/answer/2121575238894986052?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-30T03:55:53.000Z",
      "fetchedAt": "2026-12-30T06:09:11.532Z",
      "timeConfidence": "edited",
      "summary": "每个险种解决的方式不同。 医疗险，解决的是因为意外或者疾病导致的住院费用补偿，除了报销住院费用，更多解决的是用好药、用上更好的治疗手段； 意外险，解决的是因为意外导致的伤残、身故，赔一笔钱，给自己或家人；同时医疗医疗的部分，解决的是意外导致的小伤痛，门诊、住院的开支报销。 重疾险，解决的是因为得了合同约定的疾病，短期内可能无法工作，收入影响的问题。赔付的钱，可以支撑短期内的日常开支； 寿险，分为增额终身寿，定期寿险、杠杆寿险。 想要做强制储蓄又同时兼顾身故保障，配置增额终身寿",
      "zhihuContentId": "5773140023341328173",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "3",
      "authorName": "小李同学",
      "heat": {
        "voteUp": 1,
        "comment": 0,
        "rankingScore": 1.6476525
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_99de2e264dcb",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 28,
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 0,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 100,
          "reasons": [
            "命中保险运营核心主题 4 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 30,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 28,
      "llmScores": [
        32,
        24
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "审计署点名的违规举债、虚假化债等行为 整改情况如何？",
      "sourceUrl": "https://finance.caixin.com/2026-12-30/102520426.html",
      "publishedAt": "2026-12-30T03:50:57.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "化债相关问题产生的原因是，有的地方相关领导干部化债理念不正确，对融资平台重数量压降、轻实质转型，重退出进度、轻风险化解\n       　　【财新网】2025年度国务院关于中央预算执行和其他财政收支的审计工作报告中，关于“地方政府债务风险”，主要查出三类问题：地方融资平台虚假退出、违规举债手法变异和虚假化解政府债务。针对各自领域的问题，财政部和中国人民银行分别部署地方进行了整改。\n　　12月29日，",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8ff47a2313a8",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "年内A股半导体并购重组提速 四大特征折射产业发展新机遇|年终特稿",
      "sourceUrl": "https://www.cls.cn/detail/2576691",
      "publishedAt": "2026-12-30T03:49:56.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月30日讯（记者 吴旭光） 临近年末，A股半导体并购重组市场持续活跃。近日，多家公司发布并购交易动态，引发市场关注。\n其中，12月29日，有研硅公告，重大资产重组申请获上交所受理。此前公司拟通过发行股份及支付现金等方式购买有研艾斯71.89%的股权、有研半导体14.98%的股权，交易对价合计34.16亿元。\n更早前，12月24日，英集芯公告，拟通过协议转让、公开进场交易、定向转增",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fcc687591533",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 29,
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 73,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_296acd2143ce",
      "attentionScore": 29,
      "llmScores": [
        29,
        29
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "港股IPO早播报：数据中心能源管理商豪特科技开启招股",
      "sourceUrl": "https://www.cls.cn/detail/2576686",
      "publishedAt": "2026-12-30T03:49:27.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯 利弗莫尔证券数据显示，今日港股新股资讯包括：\n今起申购：\n豪特科技 （03921.HK）\n2026年12月30日至2027年1月7日招股，该公司拟全球发售12,352,600股H股，其中，香港公开发售占10%（1,235,300股，12,353手，可予重新分配最大为18,528手），国际发售占90%。招股价区间每股20.24-25.46港元，总市值约2.50亿-3.14亿港元",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8910cc53d6af",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 23,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 51,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_e18d06af4d92",
      "attentionScore": 23,
      "llmScores": [
        24,
        22
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "近千亿不规范组织财政收入已整改，相关部门强化监管",
      "sourceUrl": "https://www.yicai.com/news/103513171.html",
      "publishedAt": "2026-12-30T03:48:04.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "针对今年审计署发现的征收“过头税费”、虚增财政收入等不规范组织财政收入行为，相关部门及地方已经基本完成整改，并强化监管遏制这一不规范行为。\n\n12月29日，审计署网站公布《国务院关于2025年度中央预算执行和其他财政收支审计查出问题整改情况的报告》（下称《审计整改报告》），披露了组织财政收入不规范整改情况。\n\n此前审计署披露，税务和海关部门向1954户企业等多征收或提前征收企业所得税、增值税等 4",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b64f252aa174",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 35,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 35,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 60,
      "llmScores": [
        57,
        63
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "网安支出已成刚性投资？高盛研判：AI相关安全支出年增速或达50%",
      "sourceUrl": "https://www.cls.cn/detail/2576684",
      "publishedAt": "2026-12-30T03:46:39.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 卞纯）随着AI被越来越多地用于挖掘漏洞并实施网络攻击，全球网络安全防护需求持续升温，企业也不断加码安全防护投入，网络安全正成为最受投资者关注的赛道之一。\n高盛销售与交易部门评估认为，全球网络安全支出正从可推迟的IT升级，转变为难以延期的刚性投资。\n该行近日预计，全球网络安全市场规模将从2026年的3080亿美元增长至2029年的4300亿美元以上，年均增速约为12%，其",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6a327a5843d6",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_b4787fb1cef8"
    },
    {
      "title": "英伟达迎来另一强敌！OpenAI计划对外出售Jalapeno定制芯片",
      "sourceUrl": "https://www.cls.cn/detail/2576653",
      "publishedAt": "2026-12-30T03:44:51.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑  马兰）据悉，OpenAI正在考虑将其与博通合作的定制芯片Jalapeno出售给外部客户，以创造新的收入来源。\nJalapeno是OpenAI专门用于模型推理的芯片。据一项初步基准测试显示，Jalapeno每兆瓦每秒可处理2210万个词元，而英伟达的Vera Rubin机架每秒可处理129万个词元，前者约为英伟达GPU的17倍。\n分析师预计，Jalapeno预计在明年年",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_606222d8b6a0",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "3D 打印爆发前夜：为什么说AI正在改造物理世界？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3789098",
      "publishedAt": "2026-12-30T03:42:33.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "全球九成桌面机出自深圳，CR4已达72%，价格战把创想三维2026年上半年的净利率打到-3.6%，港股给它的估值是1倍PS；但一台2404元的机器每年要吃掉1460—9400元耗材，全球耗材GMV从13亿美元走向73亿美元（2030E），CAGR41%，快于设备的36%。其中，耗材七成是PLA，PLA的上游是乳酸与丙交酯，最近相关产品持续涨价。AI 负责打开需求，中国负责制造设备，稀缺性最后落在生",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8e7138eb0779",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 75,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
        "evidence": 14,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "无口径收益宣传"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 34,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 91,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "以AI创新与合规经营筑牢信任底座，汇正财经获评“中国软件诚信示范企业”",
      "sourceUrl": "https://www.yicai.com/news/103513301.html",
      "publishedAt": "2026-12-30T03:34:21.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "12月28日，2026中国软件高质量发展大会暨中国软件行业协会会员服务大会在河北张家口举行。大会以“智启软件新质力，共筑产业新生态”为主题，围绕人工智能与软件产业融合发展、行业信用体系建设等议题展开交流。会上，中国软件行业协会公布中国软件诚信示范企业（2026-2029年）名单，汇正财经凭借在软件信息安全、AI技术创新、诚信服务经营等方面的实践表现获评“中国软件诚信示范企业”。\n\n\n\n长期、稳定的",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_69e1527988db",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 61,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 32,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 32,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "2022年7月首次！人民币中间价升破6.70，明年升值势头能否延续？",
      "sourceUrl": "https://wallstreetcn.com/articles/3789194",
      "publishedAt": "2026-12-30T03:25:44.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "人民币中间价升破6.7关口，释放出升值趋势延续的信号，汇率正成为影响国内资产定价和A股风格的关键变量。\n周三最新公布的人民币兑美元中间价报6.6998，较前一交易日的6.7002上调4个基点，为2022年7月以来首次强于6.70。前一交易日，人民币官方收盘价报6.6722，夜盘收报6.6723。\n\n沧海一土狗分析认为，这一突破可视为政策层面继续维持人民币升值趋势的信号。其影响可能延伸至楼市和股市，",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f1c3c8a14a44",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 48,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 51,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 48,
      "llmScores": [
        45,
        50
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "火线评论｜“一老一小”难题求解 社保财力如何两全",
      "sourceUrl": "https://opinion.caixin.com/2026-12-30/102520397.html",
      "publishedAt": "2026-12-30T03:25:25.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "老龄少子化浪潮还在席卷，个人、家庭、社会、政府如何同时应答育幼与养老两大时代课题\n       　　【财新网】/火线评论\n　　2026年初，国家统计局披露了一组意料之中的人口数据：2025年全国出生人口792万人，较上年减少162万人；全国60周岁及以上老年人口32338万人，占总人口的23.0%。（参见财新网《2025年末全国人口14.05亿人，总人口减少339万人》）\n　　作为全球老年人口规模",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_29de725301c2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 5,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 42,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 51,
      "llmScores": [
        53,
        48
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "审计披露地方债管理不严格问题已整改",
      "sourceUrl": "https://www.yicai.com/news/103513232.html",
      "publishedAt": "2026-12-30T03:20:08.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "今年审计署曾披露一些地方融资平台虚假退出，一些地方违规举债、虚假化债。目前，这些地方债管理不严格问题已经得到整改。\n\n12月29日，审计署网站公布《国务院关于2025年度中央预算执行和其他财政收支审计查出问题整改情况的报告》。其中，附件1公开了《财政部、中国人民银行关于地方政府债务管理不严格问题的整改情况》（下称《整改情况》），详细披露上述地方债管理不严格问题整改情况。\n\n此前审计署披露发现一些地",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5d2029ede521",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "等待戈多｜2027年展望①",
      "sourceUrl": "https://opinion.caixin.com/2026-12-30/102520393.html",
      "publishedAt": "2026-12-30T03:13:41.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "对于2027年的全球经济而言，叙事主线就是“等待戈多”，等待产业时钟叙事的加速与实际兑现，相应在开弓没有回头箭的“资本支出超级周期”下，金融市场的定价变得至关重要\n       　　真快，本世纪竟走过了四分之一多，全球经济运行机制已经发生了根本性变化，并已行至“新旧秩序转换”的关键期，而若要回溯的话，“新旧”裂痕早在10年前就出现了。2016年发生了很多标志性事件，其中三件事最具代表性：一是英国脱",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8d7376b9b5de",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 38,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "美邦服饰9连跌停，多次提示退市风险",
      "sourceUrl": "https://www.cls.cn/detail/2576610",
      "publishedAt": "2026-12-30T03:08:58.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 沈超）今日开盘，美邦服饰继续一字跌停，股价现报0.41元，总市值约10.3亿元，这是自12月18日以来连续第9个交易日跌停。‌‌‌\n\n按深交所规则，连续20个交易日收盘价低于1元即触发交易类强制退市，且不设退市整理期。12月18日首次跌破1元，今天是第9个交易日低于面值，留给公司的时间窗口只剩11个交易日。\n美邦服饰近期密集发布股价异常波动及面值退市风险提示公告，持续警",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_58f770673132",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 39,
      "rawScore": 72,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 14,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 51,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 39,
      "llmScores": [
        37,
        40
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【市场动态】新加坡财富平台Endowus报告客户数据遭黑客窃取",
      "sourceUrl": "https://database.caixin.com/2026-12-30/102520385.html",
      "publishedAt": "2026-12-30T02:57:47.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "截至6月，该平台所属集团的顾问服务资产规模超过170亿新元（130亿美元）",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_538ad35dc60e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 50,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 37,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 24,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "下一阶段财税改革方向：资本所得或成增收重点，房产税短期难落地",
      "sourceUrl": "https://wallstreetcn.com/articles/3789186",
      "publishedAt": "2026-12-30T02:57:08.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "财税改革正在提速。东方证券12月29日发布的宏观周观点报告指出，本轮改革的核心目标一是增收，二是建立针对地方政府的激励相容机制。展望明年，对资本所得的课税预计将成为重点，消费税和企业所得税仍有改革空间，而房产税、遗产税等对市场冲击较大的税种短期内难以落地。\n报告认为，本轮财税改革的若干举措大部分是本届政府任内要完成的工作，预计2027年相关改革措施将继续加快。2024年二十届三中全会公报明确，所有",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_53c0c154c368",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 54,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 32,
          "reasons": [
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "多国呼吁民众备好现金？华尔街力荐八大“网络瘫痪投资组合”！",
      "sourceUrl": "https://www.cls.cn/detail/2576572",
      "publishedAt": "2026-12-30T02:51:21.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 潇湘）随着人工智能驱动下的网络安全风险持续攀升，一场前所未有的“物理回归”正在全球范围内上演——多国政府罕见呼吁民众储备实物现金与应急物资。而最新迹象显示，嗅觉敏锐的华尔街也开始将目光从高高在上的网络安全概念股，转向那些主营现金处理、纸笔文具和实体零售的“传统线下”防御型标的。\n在过去几周里，全球多国已罕见地将数字系统瘫痪纳入民事应急范畴，直接提醒民众未雨绸缪。\n本月中",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d9e464c0cca4",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "【市场动态】美国国债走低 特朗普对古巴动武引发财政和通胀忧虑",
      "sourceUrl": "https://database.caixin.com/2026-12-30/102520381.html",
      "publishedAt": "2026-12-30T02:49:58.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "利率互换市场的交易员目前押注美联储1月加息25个基点的可能性约为90%，随后4月再度加息，到2027年年中可能还会再加息一次",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_40f154f60e50",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 54,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 63,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 54,
      "llmScores": [
        57,
        51
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "金正恩回应美国攻击古巴事态 美在安理会为对古动武辩护",
      "sourceUrl": "https://international.caixin.com/2026-12-30/102520378.html",
      "publishedAt": "2026-12-30T02:44:05.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "虽然严词批判美国对古攻击，但金正恩也说，如果美国尊重朝鲜的核地位并撤销对朝敌视政策，我们也没有理由不能同美国友好相处\n       　　【财新网】针对美国特朗普政府在12月28日以所谓“精准打击”方式，袭击古巴哈瓦那港口的军事工业设施事件，朝朝鲜劳动党总书记、朝鲜国务委员会委员长金正恩12月29日在朝鲜最高人民会议做出回应。\n　　当日，金正恩依照既定日程，在朝鲜第十五届最高人民会议第二次会议上发表",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ab1eebdc4cad",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "年末两只芯片新股首日齐涨 曦华科技和芯天下均涨超100%",
      "sourceUrl": "https://www.cls.cn/detail/2576536",
      "publishedAt": "2026-12-30T02:42:47.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 胡家荣）年末两只芯片新股同日挂牌，曦华科技(06155.HK)与芯天下(06678.HK)上市首日大幅走强。\n截至发稿，曦华科技涨106.79%，报80.40港元；芯天下涨101.82%，报76.45港元。\n公开发售分别超购6378倍与403倍 两只均未引入基石\n配发结果显示，曦华科技发售价38.88港元，公开发售获6378.59倍认购、国际发售1.76倍，净筹约3.9",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d6ed079a7171",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "火线评论｜香港“被塑造”与“自定义”的一年",
      "sourceUrl": "https://opinion.caixin.com/2026-12-30/102520375.html",
      "publishedAt": "2026-12-30T02:38:46.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "一方面香港市场被跨境资金流塑造，投资、财富管理和征税均留下投影，另一方面香港发表首份“五年规划”，着力打造离岸人民币枢纽和国际黄金交易中心\n       　　【财新网】/火线评论年末回望，香港金融市场交出了一张意味深长的成绩单。一方面，资产管理规模站上42.2万亿港元的历史高位，海外金融专才在基金税改、加速金融基建等推动下明显回流；另一方面，IPO由热转冷，爆雷与操纵案接连浮出，预示着港股市场来年",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a40f6b6c5ff6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 33,
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 72,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 50,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 33,
      "llmScores": [
        33,
        33
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "付鹏：高温蒸煮下的美股定价——从 ERP 底层逻辑、历史复盘到 2027 年“先破后立”推演【付鹏说11】",
      "sourceUrl": "https://wallstreetcn.com/premium/articles/3789191?layout=wscn-layout",
      "publishedAt": "2026-12-30T02:37:20.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "《付鹏说·第七季》全新升级上线！立即订阅  &nbsp; \n引言：别再用“停止加息 = 流动性狂欢”的旧地图看市场  市场对未来一年流动性环境的讨论，往往习惯以 PCE 通胀的拐点作为核心依据：只要通胀见顶回落、美联储停止加息，风险资产就会迎来顺畅的流动性修复窗口。但在真实的政策传导机制中，美联储的反应函数存在显著的非对称性——激发加息的是 PCE 通胀，它决定的是利率的“高度（Higher）”；",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d0d15cead2f2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 25,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 91,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_b08feee93501",
      "attentionScore": 25,
      "llmScores": [
        23,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "一图读懂新内幕交易司法解释修订要点",
      "sourceUrl": "https://www.yicai.com/news/103513164.html",
      "publishedAt": "2026-12-30T02:37:12.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "转发来源：上交所投服公众号\n\n免责声明：以上信息仅用于投资者教育，不构成任何投资建议，投资者不应以该等信息取代其独立判断或仅根据该等信息作出决策。中金财富力求该宣传内容的准确可靠，但对其准确性或完整性不作保证，亦不对使用该信息而引发或可能引发的损失承担任何责任。",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8803e2a5e7f4",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "一图读懂什么是内幕交易",
      "sourceUrl": "https://www.yicai.com/news/103513163.html",
      "publishedAt": "2026-12-30T02:37:04.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "转发来源：上交所投服公众号\n\n免责声明：以上信息仅用于投资者教育，不构成任何投资建议，投资者不应以该等信息取代其独立判断或仅根据该等信息作出决策。中金财富力求该宣传内容的准确可靠，但对其准确性或完整性不作保证，亦不对使用该信息而引发或可能引发的损失承担任何责任。",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3c331f29e105",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "一图读懂《两网公司及退市公司信息披露办法》：总则及定期报告、临时报告篇",
      "sourceUrl": "https://www.yicai.com/news/103513162.html",
      "publishedAt": "2026-12-30T02:36:40.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "转发来源：北交所 新三板投教投服公众号\n\n免责声明：以上信息仅用于投资者教育，不构成任何投资建议，投资者不应以该等信息取代其独立判断或仅根据该等信息作出决策。中金财富力求该宣传内容的准确可靠，但对其准确性或完整性不作保证，亦不对使用该信息而引发或可能引发的损失承担任何责任。",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ce0bbe72b09f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "蓝海国投获评财联社2026年度 “年度科技力投资机构”",
      "sourceUrl": "https://www.cls.cn/detail/2576466",
      "publishedAt": "2026-12-30T02:33:08.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "2026年12月18日，财联社第九届投资年会在上海举行，年度系列投资榜单同步揭晓，蓝海国投获评“年度科技力投资机构”。作为一份以硬科技为标尺、在机构圈内具有较高辨识度的榜单，上榜者多为券商系、产业资本系投资平台，一家出版传媒系国资背景的投资平台入选，颇为少见。\n这背后，既是蓝海国投在投资领域持续深耕的结果，也是中文传媒培育资本运作能力、优化资产结构的一次集中体现，印证了蓝海国投近年来市场化转型、投",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ca4ebd904674",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 36,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "网络安全奇点爆发：从银企互联的网安事件，看AI对金融系统的冲击有多大？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3789026",
      "publishedAt": "2026-12-30T02:32:33.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "中国公安部刑侦局微信公众号披露，近日，网络黑客借助AI攻击全球金融系统，多家支付机构的银企直联业务端口遭到入侵，已有企业账户资金被盗。上述事件引发了市场对银企直联业务乃至整个金融安全的关注。一位华南地区银行人士表示，上述金融网络安全事件，并非金融机构自身系统被攻破，而是涉及与金融机构业务相连接的第三方服务机构，金融系统本身的安全性仍相对可靠，公众无需过度恐慌。 银行已出手进一步加强网络安全建设，目",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e9dc425c4cff",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 21,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 34,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 21,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "华硕、宏碁和微星库存同比激增140% 存货爆仓仍不打算降价出清",
      "sourceUrl": "https://www.cls.cn/detail/2576513",
      "publishedAt": "2026-12-30T02:32:20.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑  马兰）由于需求疲软，中国台湾地区三大个人电脑品牌正面临严峻的库存压力，华硕、宏碁和微星的财报显示，截至今年第三季度末，三家公司的库存总额同比增长近140%，达到6454亿新台币。\n其中，华硕的库存占到三家公司总库存的近四分之三，截至第三季度末，其库存价值同比增长189.3%至4829.8亿新台币，相当于总资产的45%。原材料和成品库存分别同比增长超过380%和760.",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0efbe98f645f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "交通减碳的未来路径",
      "sourceUrl": "https://opinion.caixin.com/2026-12-30/102520372.html",
      "publishedAt": "2026-12-30T02:32:09.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "交通运输的低碳转型不仅会重塑出行和物流体系，还将直接影响制造、能源等多个行业的整体碳排放水平\n       　　文｜周晓航\n　　交通运输领域的碳排放量占中国碳排放总量的10%左右，仅次于电力和工业领域。推动交通运输行业的低碳转型，是中国应对气候变化、落实“双碳”目标的重要举措。与此同时，交通运输贯穿产品从原料供应、生产制造到终端消费的全过程，因此，交通运输的低碳转型不仅会重塑出行和物流体系，还将直",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0819c9c449e7",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 58,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 5,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股的年度叙事：旧有逻辑退潮，新的变量浮现",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788432",
      "publishedAt": "2026-12-30T02:31:00.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "1月底，恒生指数一度突破28000点，强劲的开局让投资者对2026年的港股市场充满期待。然而，年初的高点迟迟未能突破，临近年底，恒生科技指数年内跌幅已超过三分之一。过去一年，资金供需失衡、企业盈利承压与全球流动性收紧等多重因素交织，令港股持续走弱。展望2027年，投资者更值得关注的是，过去一年压制港股的因素，哪些已经出现缓解迹象，哪些有望由逆风转为顺风？2026年，港股究竟为什么跌？1. 恒指杀估",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2aedadd5fc5a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_e18d06af4d92"
    },
    {
      "title": "银行理财，连“成立”都保不了",
      "sourceUrl": "https://wallstreetcn.com/articles/3789190",
      "publishedAt": "2026-12-30T02:25:14.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "以往默认能发行成功的理财产品，现在开始出现募集失败。\n12月以来，“不成立”三个字在理财公司公告里出现的频率明显高了。Choice数据显示，12月1日至24日，22只理财产品公告因募集失败不成立，超过10月和11月的总量（21只）；四季度以来累计已达43只。\n相关公告的口径也几乎“一致”：认购金额未达说明书约定的募集规模下限。受影响的产品也集中在封闭式固收类，涉及交银理财、信银理财、渤银理财等近1",
      "sourceName": "华尔街见闻",
      "category": "products",
      "tags": [
        "产品发布"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ecf8386ab60a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 58,
      "rawScore": 70,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 41,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "产品动态"
      ],
      "eventId": null,
      "attentionScore": 58,
      "llmScores": [
        60,
        55
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "油市过于冷静？美国石油大亨：古巴冲突风险被严重低估，关键在航运！",
      "sourceUrl": "https://www.cls.cn/detail/2576482",
      "publishedAt": "2026-12-30T02:15:15.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 黄君芝）本周一（12月28日），美国空袭古巴的消息一度推升油价，但市场很快回归基本面。布伦特原油当天收跌0.7%，报每桶90.15美元。但石油大亨最新警告称，古巴冲突风险可能被严重低估了。\n石油交易员的判断是，古巴并非主要产油国，直接供应冲击有限。美国能源信息署数据显示，古巴8月原油日产量约为2.2万桶；此前美国已大幅限制其燃料进口。大宗商品追踪公司Kpler的分析师S",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0abf4c0af423",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "年末的海外市场：抛售一切，只买美元？",
      "sourceUrl": "https://wallstreetcn.com/articles/3789185",
      "publishedAt": "2026-12-30T02:13:28.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "年末海外市场的主线很清晰：流动性稀薄，风险偏好降温，多类资产同步承压，美元成为少数上涨资产。传统上偏弱的季节性窗口内，美元逆势走强，凸显投资者对利率、避险和相对增长优势的重新定价。\n隔夜交易中，美股、美债、黄金、比特币和部分大宗商品均遭抛售。标普500指数跌回200日均线下方并触发“死亡交叉”，科技股和半导体板块表现落后；美债收益率突然上行，5年期收益率升破5.10%，市场对财政支出和通胀的担忧升",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2d77008868ef",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [
        "无口径收益宣传"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "以旧换新新增购新补贴提振市场情绪 比亚迪H股一度涨超4%",
      "sourceUrl": "https://www.cls.cn/detail/2576465",
      "publishedAt": "2026-12-30T02:10:27.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 胡家荣）2027年新能源车以旧换新政策新增直接购新补贴，港股新能源车股早盘走强，其中比亚迪股份盘中一度涨超4%。\n截至发稿，比亚迪股份(01211.HK)涨3.32%、北京汽车(01958.HK)涨2.33%、理想汽车-W(02015.HK)涨1.93%、小鹏集团-W(09868.HK)涨1.77%。\n\n新能源乘用车首纳购新补贴 单车上限1.3万元\n消息方面，国家发展改",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f0f353344a4e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 64,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "美股年末还有钱进场吗？高盛：养老金买盘缩水八成，CTA量化资金或接棒",
      "sourceUrl": "https://wallstreetcn.com/articles/3789177",
      "publishedAt": "2026-12-30T02:04:07.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "原本被寄予厚望的养老金年末买盘，只剩下不到两成。高盛最新估算，美国养老金在12月31日前需买入120亿美元美股，较12月15日的630亿美元下降约81%。\n据高盛衍生品团队Shayna Peart在12月28日月末报告中写道：买盘缩水的主要原因是美股自月中低点反弹，养老金对股票与债券的配置缺口大幅收窄。而120亿美元这一数字是估算的潜在买入需求，并非已经成交的金额。\n接下来的买盘，高盛模型指向趋势",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a7ca336c9e07",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 39,
      "rawScore": 85,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 14,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 47,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 91,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 65,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_b08feee93501",
      "attentionScore": 39,
      "llmScores": [
        38,
        40
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "债市公告精选 |碧桂园地产新增五宗未决诉讼及仲裁案件；雅居乐集团延长境外债务重组费用截止时间",
      "sourceUrl": "https://www.cls.cn/detail/2576467",
      "publishedAt": "2026-12-30T02:02:32.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "【碧桂园地产：新增5宗5000万元以上未决诉讼及仲裁案件，合计约10.88亿元】\n12月29日，碧桂园地产集团有限公司（以下简称：“碧桂园地产”）发布公告称，截至12月24日，公司及其子公司较前一周新增标的金额5000万元以上的未决诉讼、仲裁案件5宗，合计约10.88亿元。公司本部无新增失信被执行人，但新增2笔被执行信息，涉及金额约1.54亿元，新增9笔股权冻结，涉及权益数额约2.09亿元。此外，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_16f6d877aa1a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "清洁机器人首次被纳入国补 机构：行业显著受益 明年格局有望优化",
      "sourceUrl": "https://www.cls.cn/detail/2576458",
      "publishedAt": "2026-12-30T02:02:12.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月30日讯（编辑 宋子乔）12月29日，国家发展改革委、财政部印发《关于2027年实施大规模设备更新和消费品以旧换新政策的通知》。在总体延续2026年支持内容的基础上，2027年设备更新作了进一步优化调整。\n\n其中，消费电子领域，手机、平板电脑、智能手表手环、智能眼镜等3C数码产品和电视、冰箱、洗衣机、空调等传统家电产品，不再享受全国统一补贴，而扫地机器人、擦窗机器人在内的清洁机",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e178285e7765",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 62,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 9,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 62,
      "llmScores": [
        67,
        57
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "AI引爆网络攻击潮！达利欧发长文示警：人类亲手打造更强“新物种”",
      "sourceUrl": "https://www.cls.cn/detail/2576460",
      "publishedAt": "2026-12-30T01:56:13.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 卞纯）在即将进入2027年之际，全球最大对冲基金桥水的创始人瑞·达利欧对人工智能（AI）的怀疑进一步加深。他将这项技术描绘成一种拥有自己思想的智能生物，并且很容易取代人类。\n\n达利欧周一在Substack上发布的一篇年末随笔中表示，“在我看来，AI拥有自主意识。因此人类实际上已经创造出一个新物种，它可能比人类更聪明、更强大。”\n\n\n作为佐证，达利欧指出，地球上曾经存在过",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_81f54089370d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 58,
          "reasons": [
            "命中私募销售运营核心主题 2 项"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "年度盘点|涨价、缺货、扩产：AI搅动半导体产业链的这一年",
      "sourceUrl": "https://www.yicai.com/news/103512930.html",
      "publishedAt": "2026-12-30T01:56:06.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "2026年即将过去，存储芯片巨头美光科技明年的高带宽存储器（HBM）已经卖完了。近期，美光在最新一季业绩会上透露，公司2027年的HBM供应已全部售罄，价格和供应量均已确定。过去一年，半导体行业的增长幅度超出了年中的预期。全球科技巨头在AI基础设施上的巨额投入，带动了从存储芯片、功率器件到印制电路板（PCB）、多层瓷介电容器（MLCC）等多个品类的需求增长，涨价及扩产消息贯穿全年。QY Resea",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5ca8e988d557",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 50,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 3,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [
        "主题性汇总"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "50厘米小型人形机器人订单火爆之后，量产交付成第一道坎",
      "sourceUrl": "https://www.yicai.com/news/103512896.html",
      "publishedAt": "2026-12-30T01:52:20.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "今年以来，消费级陪伴人形机器人已经从概念走向现实，同时还释放出销售增长明显的信号。此前，据第三方电商平台披露，智能人形机器人双十一期间销量同比增长700%，其中就涉及轻量级陪伴机器人领域。有相关企业公布在手订单量已达万台级别。订单快速增长的同时，行业关注的焦点也逐渐转向厂商能否实现规模化交付。12月29日，在元点机器人5000台消费级人形机器人量产交付现场，乐享科技创始人兼CEO郭人杰介绍称，在今",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_db0bb1c99e09",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "详解2027年“国补”政策：新购新能源车纳入、更重资金效益",
      "sourceUrl": "https://www.yicai.com/news/103512778.html",
      "publishedAt": "2026-12-30T01:51:16.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "2027年“两新”政策来了。\n\n国家发展改革委、财政部12月29日联合发布《关于2027年实施大规模设备更新和消费品以旧换新政策的通知》（下称《通知》），对2027年“两新”政策作出系统部署。\n\n在精准实施消费品以旧换新方面，支持乘用车新能源替代，支持家庭安全节能适老更新改造、家庭清洁机器人购置，支持北方地区清洁取暖“煤改气”壁挂炉换新。\n\n在推进设备更新方面，强化对住宅电梯更新和老旧小区加装电梯",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c2a4da0a65ab",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 63,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 63,
      "llmScores": [
        64,
        61
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "房地产退潮之后，近30万亿元的“六张网”能否提振投资缺口？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788023",
      "publishedAt": "2026-12-30T01:47:06.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "一、发生了什么？——房地产与基建投资同时承压1、基建投资由增转降：今年前两个月，全国房地产开发投资同比下降11.1%，基础设施投资却增长11.4%。在基建等领域带动下，全国固定资产投资仍增长1.8%。到上半年末，基建投资已转为负增长。前十个月，房地产开发投资累计降幅扩大至21.6%，基建和制造业投资分别下降5.1%和2.9%，全国固定资产投资同比下降8.1%。12月召开的中央经济工作会议提出“促进",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d6c3dd8656ff",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 47,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "标普和道指同一天触发“死亡交叉”！回溯历史：这意味着什么？",
      "sourceUrl": "https://www.cls.cn/detail/2576437",
      "publishedAt": "2026-12-30T01:44:41.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 潇湘）得益于一轮技术分析师眼中的“双重底”反弹，美国主要股指眼下其实已逐渐走出了四季度以来最为凶险的阴霾时刻。然而，过去几周的反弹力度和速度，仍不足以扭转另一个看似不祥的技术信号的涌现——“死亡交叉”……\n分析人士表示，在周二双双收盘下跌后，标普500指数和道琼斯工业平均指数出现了自2025年4月以来的首次关键“死亡交叉”——即指数的50日移动平均线跌破其200日移动平",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0c2968cb17db",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "A股四大指数集体低开，小家电、旅游等板块逆势活跃",
      "sourceUrl": "https://www.yicai.com/news/103512958.html",
      "publishedAt": "2026-12-30T01:42:28.000Z",
      "fetchedAt": "2026-12-30T06:09:21.885Z",
      "timeConfidence": "source",
      "summary": "12月30日，A股四大指数集体低开，上证指数跌0.26%，深成指跌0.42%，创业板指跌0.43%，科创综指跌0.78%。\n\n\n\n盘面上，贵金属、半导体、黄金珠宝等板块调整，小家电、旅游等板块活跃。市场近3600股下跌。\n\n造纸板块低开，山鹰国际、松炀资源触及跌停，安妮股份、青山纸业、凯恩股份、岳阳林纸、华泰股份跟跌。\n\n\n\n教育板块低开，中公教育连续第六日触及跌停，科德教育、传智教育、博通股份、",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_632b4f5087ed",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 86,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_296acd2143ce"
    },
    {
      "title": "富国银行看涨2027年商品行情：地缘政治风险仍未消退，回调即买入良机！",
      "sourceUrl": "https://www.cls.cn/detail/2576427",
      "publishedAt": "2026-12-30T01:39:10.000Z",
      "fetchedAt": "2026-12-30T06:09:14.809Z",
      "timeConfidence": "source",
      "summary": "财联社12月30日讯（编辑 黄君芝）在能源板块大幅领涨、贵金属和工业金属明显分化的背景下，富国银行认为，近期大宗商品价格走弱并非周期结束，而是投资者增加配置的窗口。\n富国银行全球实物资产分析师Mason Mendez在最新客户报告中表示，2026年是供应冲击频发的一年，也提醒市场，地缘政治能够多快地重塑资产定价。报告提到，截至12月21日，彭博商品指数年内上涨约20%，跑赢美国大盘股和债券。\n\n从",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_541c07b0b08a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 28,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 54,
          "reasons": [
            "命中关联主题 4 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 28,
      "llmScores": [
        30,
        25
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "火线评论｜[回眸与展望] 反腐法网不断织密 扫黑除恶再开新局",
      "sourceUrl": "https://opinion.caixin.com/2026-12-30/102520363.html",
      "publishedAt": "2026-12-30T01:37:42.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "一项法令，一次行动，或者一个案件，可能直接影响一个人，一个企业，一个群体，甚至一个行业的生死存亡\n       　　【财新网】/火线评论\n　　从学力星球传销案宣告无罪，到扫黑除恶斗争再度开启；从蒋超良、王会民等高管被判死缓终身监禁，到南京巨贪杨有林认罪伏法；从治理新型隐性腐败的司法解释、典型案例相继发布，到反跨境腐败法通过施行……即将过去的2026年，法律领域高潮迭起，重磅举措频出。公平正义仍是绕",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_065f6fc5f972",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 39,
      "rawScore": 39,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 12,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "今日开盘：两市双双低开 沪指跌幅0.26%",
      "sourceUrl": "https://finance.caixin.com/2026-12-30/102520360.html",
      "publishedAt": "2026-12-30T01:29:52.000Z",
      "fetchedAt": "2026-12-30T06:09:12.851Z",
      "timeConfidence": "source",
      "summary": "沪指开盘报3553.10点，跌幅 0.26%；深成指报10274.22点，跌幅 0.42%\n       财新网12月30日电: 沪指开盘报3553.10点，跌幅 0.26%。\n深成指报10274.22点，跌幅 0.42%；创业板指报2190.06点，跌幅 0.43%；中小板指报6523.83点，跌幅 0.42%。\n盘面上，交通运输领涨，建筑装饰、汽车、煤炭、石油石化、银行等板块涨幅居前，电子领跌",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c72ed6c651ce",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "行情播报"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 26,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 17,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "暴利之年！运价飙至纪录高位，全球油轮巨头利润有望翻番",
      "sourceUrl": "https://wallstreetcn.com/articles/3789182",
      "publishedAt": "2026-12-30T01:22:42.000Z",
      "fetchedAt": "2026-12-30T06:09:13.253Z",
      "timeConfidence": "source",
      "summary": "全球油轮行业正迎来有记录以来最赚钱的年份之一。中东冲突、红海与黑海航运遇袭、巴拿马运河干旱以及亚洲恶劣天气叠加，将关键航线的运价推至历史高位，头部上市油轮公司2026年利润有望翻番。\n周三，据英国《金融时报》援引市场情报平台AlphaSense的数据，前20大上市油轮公司2026年前九个月净利润合计超过270亿美元，较2025年同期增加近150亿美元。行业人士称，这是“独一无二的一年”，此前无人见",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7961fd973b83",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 50,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股异动 | 内房股显著分化 房企融资逻辑重构 未来融资竞争将是项目经营能力的竞争",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3731925",
      "publishedAt": "2026-12-29T22:28:24.000Z",
      "fetchedAt": "2026-12-30T07:10:38.369Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_cb0ab9c6ac74",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 43,
      "rawScore": 43,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 37,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_e18d06af4d92"
    },
    {
      "title": "港股异动 | 鲟龙科技(06715)跌近9% 较发行价已回撤约超45% 8家基石投资者814.61万股解禁",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3731926",
      "publishedAt": "2026-12-29T22:28:24.000Z",
      "fetchedAt": "2026-12-30T07:10:38.369Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_a812be2fb6e0",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 11,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 45,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 45,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股异动 | 中海油田服务(02883)涨近3% 深海油气新周期开启 机构持续看好油服工程企业",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3731927",
      "publishedAt": "2026-12-29T22:28:24.000Z",
      "fetchedAt": "2026-12-30T07:10:38.369Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_f222ede1140b",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 11,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 40,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "郑祖刚辞任齐鲁银行(601665.SH)董事长 或出任恒丰银行董事长",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3731928",
      "publishedAt": "2026-12-29T22:28:24.000Z",
      "fetchedAt": "2026-12-30T07:10:38.369Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_cb2cf171bc5c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 0,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 11,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 11,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股异动 | 中煤能源(01898)涨超3% 中煤榆林煤炭深加工基地项目进入试成产",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3731919",
      "publishedAt": "2026-12-29T22:28:23.000Z",
      "fetchedAt": "2026-12-30T07:10:38.369Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_073048745576",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 11,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 40,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股异动 | 安徽皖通高速公路(00995)午后涨超4% 公路法修正草案提请审议 公司为公路红利核心资产",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3731920",
      "publishedAt": "2026-12-29T22:28:23.000Z",
      "fetchedAt": "2026-12-30T07:10:38.369Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_e1935643a37b",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 11,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 40,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_e18d06af4d92"
    },
    {
      "id": "news_8d80e8d3e1d0",
      "title": "人生赛场太保守护中国游泳队与中国太保客户面对面",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261229/6371.html",
      "publishedAt": "2026-12-29T04:06:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "健儿们所展现出的坚守、拼搏与协作精神令人振奋",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 46,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 46,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 10,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "id": "news_b92703a8a26b",
      "title": "向新而行十五五中国人寿2026年高质量发展回望",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261229/6370.html",
      "publishedAt": "2026-12-29T03:50:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "一份年度答卷的分量",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 40,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 40,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 10,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "id": "news_5a05eefeb4d0",
      "title": "8家头部寿险银保自律打响第一枪寿险告别统一定价主动让利中小险企",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/yc/20261229/6369.html",
      "publishedAt": "2026-12-29T03:35:00.000Z",
      "sourceName": "慧保天下",
      "category": "regulatory",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "“差异化发展”就这样打出了第一枪",
      "contentTags": [
        "官方监管"
      ],
      "scoreDetails": {},
      "score": 28,
      "original": {
        "huibaoxianCategory": "政策解读"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 52,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 0,
        "recency": 10,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 54,
          "reasons": [
            "命中保险运营核心主题 2 项"
          ]
        },
        "marketEducation": {
          "score": 10,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 10,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 28,
      "llmScores": [
        28,
        27
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_c1b9105737f0",
      "title": "中国人寿联合复旦发布ai保险报告三重拐点叠加ai从效率工具转向战略基础设施",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261228/6368.html",
      "publishedAt": "2026-12-28T10:32:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "有望为行业统筹创新与安全、塑造可信人工智能生态提供有益参考",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 25,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 6,
        "recency": 10,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 36,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 14,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 25,
      "llmScores": [
        25,
        24
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "中国证监会就资本市场改革发展稳定相关工作与中国人民银行、国务院国资委、金融监管总局等交流",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7680206/content.shtml",
      "publishedAt": "2026-12-25T03:10:26.000Z",
      "fetchedAt": "2026-12-26T06:34:57.830Z",
      "timeConfidence": "source",
      "summary": "近日，中国证监会主席吴清带队分别赴中国人民银行、国务院国资委、金融监管总局，与潘功胜行长、程福波主任、丁向群局长，就深入贯彻落实中央经济工作会议精神和国务院常务会议部署要求，进一步完善资本市场稳市机制，持续深化资本市场投融资综合改革等进行了深入交流。\n会谈中各方一致表示，资本市场事关经济发展大局。新“国九条”发布实施以来，资本市场防风险、强监管、促高质量发展工作取得一系列积极成效。当前，我国经济正",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_49dbfe57120a",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 36,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 6,
        "recency": 7,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 50,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "权威原始来源",
        "对展业/配置/合规有直接影响"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 43,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 47,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 43,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 36,
      "llmScores": [
        34,
        38
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_a37a468ae5bd"
    },
    {
      "title": "中国证监会就《加强资信评级机构从事证券评级业务备案管理的规定（征求意见稿）》公开征求意见",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7680149/content.shtml",
      "publishedAt": "2026-12-25T01:54:23.000Z",
      "fetchedAt": "2026-12-25T11:30:59.081Z",
      "timeConfidence": "source",
      "summary": "为加强资信评级机构备案管理，推动证券市场资信评级防风险、强监管和促高质量发展，助力多层次债券市场建设，中国证监会根据《中华人民共和国证券法》《信用评级业管理暂行办法》《证券市场资信评级业务管理办法》等法律法规，起草了《加强资信评级机构从事证券评级业务备案管理的规定（征求意见稿）》（以下简称《备案规定》），现向社会公开征求意见。\n债券市场以信用为基石，高质量发展离不开坚实的信用支撑。信用评级作为债券",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_ec2609d9fcb4",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 54,
      "rawScore": 78,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 12,
        "recency": 7,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "regDocument": 6
      },
      "noiseCaps": [],
      "tierGate": 50,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "权威原始来源",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 37,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 81,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 86,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 4 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_686138d3f8c6",
      "attentionScore": 54,
      "llmScores": [
        53,
        55
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "中国人民银行行长潘功胜与中国证监会主席吴清举行会谈",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7679746/content.shtml",
      "publishedAt": "2026-12-24T02:10:48.000Z",
      "fetchedAt": "2026-12-24T18:50:50.155Z",
      "timeConfidence": "source",
      "summary": "2026年12月24日，中国人民银行行长潘功胜与中国证监会主席吴清举行会谈。双方就共同推动用好支持资本市场两项工具，进一步优化中央汇金公司的类“平准基金”功能，提供充足流动性保障，完善资本市场稳市机制，深化资本市场改革，推动债券市场互联互通和协同监管等议题进行了深入讨论。中国人民银行副行长邹澜、中国证监会副主席陈华平及中国人民银行、中国证监会有关部门负责同志参加会谈。",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_a2af3fb05e89",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 45,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 9,
        "recency": 7,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 50,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "权威原始来源",
        "对展业/配置/合规有直接影响"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 44,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 88,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 75,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_a37a468ae5bd",
      "attentionScore": 45,
      "llmScores": [
        46,
        43
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "中国证监会严肃查处中昊芯英、天普股份及相关主体重大违法案件",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7678394/content.shtml",
      "publishedAt": "2026-12-17T18:20:45.000Z",
      "fetchedAt": "2026-12-19T05:41:56.537Z",
      "timeConfidence": "source",
      "summary": "今年以来，中国证监会对上市公司天普股份及收购人中昊芯英等相关主体在上市公司控制权变更交易中严重违反证券法规的行为立案调查。经查，相关主体涉嫌财务造假、未按规定披露重大事项和内幕交易。一是收购人中昊芯英涉嫌严重虚增收入和利润，在收购报告书中披露的信息严重不实，不具备收购人资格。二是天普股份及中昊芯英等相关各方未如实披露控制权变更后上市公司原有资产、业务和人员的重要安排，信息披露存在重大遗漏。三是利益",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_a980443bbd52",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 67,
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 6,
        "recency": 7,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 50,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "权威原始来源",
        "对展业/配置/合规有直接影响"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 34,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 34,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 67,
      "llmScores": [
        67,
        66
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_61a2e38e70ac"
    }
  ],
  "curationStats": {
    "scenes": {
      "insurance": 64,
      "privateFundSales": 7,
      "marketEducation": 79
    },
    "featured": 15,
    "gate": {
      "passed": 15,
      "total": 150,
      "byTier": {
        "S3": {
          "total": 83,
          "passed": 5
        },
        "S2": {
          "total": 63,
          "passed": 8
        },
        "S0": {
          "total": 4,
          "passed": 2
        }
      }
    }
  },
  "sections": {
    "regulatory": [
      "news_5a05eefeb4d0",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89",
      "news_a980443bbd52"
    ],
    "products": [
      "news_f1423e5aa812",
      "news_ecf8386ab60a"
    ],
    "industry": [
      "news_7fc649078f93",
      "news_a7468a8dbe63",
      "news_cee7ba2fa88e",
      "news_4281b76c041f",
      "news_944287512b8a",
      "news_865a4fc9ffd9",
      "news_e5a39ad8b238",
      "news_54d6dd185625",
      "news_0cb797619541",
      "news_9fd037f20b57"
    ],
    "research": [
      "news_c608e3ed1a14",
      "news_59a79400eea9",
      "news_41324f895bfd",
      "news_f15d617e0ebf",
      "news_f1d70a704517",
      "news_ea28f425321b",
      "news_36e39f184180",
      "news_eb7e28504ee9",
      "news_f628805b98c9",
      "news_fcc687591533"
    ],
    "insights": [
      "news_e4c0d1bba3d5",
      "news_ebe8affc8955",
      "news_79d19f144521",
      "news_4c7896de573d",
      "news_bccdf29da879",
      "news_bf4abcc63e27",
      "news_0d20682ae54f",
      "news_2879c8da6d2a",
      "news_a18647c94c69",
      "news_52640e3cf379"
    ]
  },
  "flashes": [
    {
      "id": "news_e4c0d1bba3d5",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_7fc649078f93",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_a7468a8dbe63",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_cee7ba2fa88e",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_4281b76c041f",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_944287512b8a",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_865a4fc9ffd9",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_ebe8affc8955",
      "dotClass": "flash-dot-blue"
    }
  ],
  "keywordIndex": {
    "保险": [
      "news_bccdf29da879",
      "news_2879c8da6d2a",
      "news_2a3ba0248772",
      "news_81bee745329b",
      "news_1823878e8bb6",
      "news_e5cbb8118511",
      "news_2a5da8a197a8",
      "news_eb7e28504ee9",
      "news_33c978a39954",
      "news_99de2e264dcb",
      "news_c1b9105737f0"
    ],
    "险企": [
      "news_adc7ee7887bf",
      "news_2a5da8a197a8",
      "news_5a05eefeb4d0"
    ],
    "赔付": [
      "news_99de2e264dcb"
    ],
    "理赔": [
      "news_bccdf29da879"
    ],
    "保额": [
      "news_2879c8da6d2a"
    ],
    "保单": [
      "news_2879c8da6d2a",
      "news_81bee745329b",
      "news_33c978a39954"
    ],
    "再保险": [
      "news_eb7e28504ee9"
    ],
    "保险公司": [
      "news_bccdf29da879",
      "news_81bee745329b",
      "news_2a5da8a197a8",
      "news_eb7e28504ee9",
      "news_33c978a39954"
    ],
    "保险产品": [
      "news_e5cbb8118511"
    ],
    "养老": [
      "news_e5cbb8118511",
      "news_29de725301c2",
      "news_a7ca336c9e07"
    ],
    "养老金": [
      "news_e5cbb8118511",
      "news_a7ca336c9e07"
    ],
    "个人养老金": [
      "news_e5cbb8118511"
    ],
    "健康险": [
      "news_e5cbb8118511"
    ],
    "重疾险": [
      "news_99de2e264dcb"
    ],
    "寿险": [
      "news_2879c8da6d2a",
      "news_99de2e264dcb",
      "news_5a05eefeb4d0"
    ],
    "终身寿险": [
      "news_2879c8da6d2a"
    ],
    "增额终身寿": [
      "news_2879c8da6d2a",
      "news_99de2e264dcb"
    ],
    "分红险": [
      "news_33c978a39954"
    ],
    "意外险": [
      "news_99de2e264dcb"
    ],
    "医疗险": [
      "news_99de2e264dcb"
    ],
    "中国平安": [
      "news_0b6a60bdff75"
    ],
    "太保": [
      "news_8d80e8d3e1d0"
    ],
    "银行": [
      "news_e5a39ad8b238",
      "news_c608e3ed1a14",
      "news_a18647c94c69",
      "news_59a79400eea9",
      "news_2954c533fcf3",
      "news_a70d4cfec42a",
      "news_e5cbb8118511",
      "news_36e39f184180",
      "news_5f10a9560cf1",
      "news_8ff47a2313a8",
      "news_5d2029ede521",
      "news_e9dc425c4cff",
      "news_ecf8386ab60a",
      "news_541c07b0b08a",
      "news_c72ed6c651ce",
      "news_cb2cf171bc5c",
      "news_49dbfe57120a",
      "news_a2af3fb05e89"
    ],
    "央行": [
      "news_8105b43e2388",
      "news_54e1902532a0",
      "news_36e39f184180",
      "news_5f10a9560cf1"
    ],
    "农商行": [
      "news_2954c533fcf3"
    ],
    "利率": [
      "news_8e7138eb0779",
      "news_40f154f60e50",
      "news_d0d15cead2f2",
      "news_2d77008868ef"
    ],
    "加息": [
      "news_fc7e9566f9f9",
      "news_40f154f60e50",
      "news_d0d15cead2f2"
    ],
    "流动性": [
      "news_8105b43e2388",
      "news_d0d15cead2f2",
      "news_2aedadd5fc5a",
      "news_2d77008868ef",
      "news_a2af3fb05e89"
    ],
    "消费贷": [
      "news_e0a691bde2c4"
    ],
    "理财": [
      "news_ecf8386ab60a"
    ],
    "理财产品": [
      "news_ecf8386ab60a"
    ],
    "股票": [
      "news_865a4fc9ffd9",
      "news_0d20682ae54f",
      "news_a7ca336c9e07"
    ],
    "A股": [
      "news_ebe8affc8955",
      "news_1823878e8bb6",
      "news_1c246fdd851f",
      "news_fcc687591533",
      "news_f1c3c8a14a44",
      "news_632b4f5087ed"
    ],
    "港股": [
      "news_dd0ee1308c66",
      "news_cba48b6ea3f8",
      "news_51ebeff7b47e",
      "news_1823878e8bb6",
      "news_8910cc53d6af",
      "news_8e7138eb0779",
      "news_a40f6b6c5ff6",
      "news_2aedadd5fc5a",
      "news_f0f353344a4e",
      "news_cb0ab9c6ac74",
      "news_a812be2fb6e0",
      "news_f222ede1140b",
      "news_073048745576",
      "news_e1935643a37b"
    ],
    "美股": [
      "news_fc7e9566f9f9",
      "news_e6ce4bf64f93",
      "news_d0d15cead2f2",
      "news_2d77008868ef",
      "news_a7ca336c9e07"
    ],
    "大盘": [
      "news_541c07b0b08a"
    ],
    "指数": [
      "news_e4c0d1bba3d5",
      "news_ebe8affc8955",
      "news_e5a39ad8b238",
      "news_0cb797619541",
      "news_fc7e9566f9f9",
      "news_ba13fad1c8a4",
      "news_d43008bd3a28",
      "news_8105b43e2388",
      "news_1823878e8bb6",
      "news_2fb2547d1412",
      "news_ebbd1afabc08",
      "news_67e7ece819e5",
      "news_f628805b98c9",
      "news_2aedadd5fc5a",
      "news_2d77008868ef",
      "news_0c2968cb17db",
      "news_632b4f5087ed",
      "news_541c07b0b08a"
    ],
    "ETF": [
      "news_4281b76c041f",
      "news_865a4fc9ffd9"
    ],
    "对冲基金": [
      "news_e4c0d1bba3d5",
      "news_81f54089370d"
    ],
    "量化": [
      "news_a7ca336c9e07"
    ],
    "债券": [
      "news_a7468a8dbe63",
      "news_865a4fc9ffd9",
      "news_a7ca336c9e07",
      "news_541c07b0b08a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89"
    ],
    "国债": [
      "news_40f154f60e50"
    ],
    "地方债": [
      "news_5d2029ede521"
    ],
    "期货": [
      "news_9fd037f20b57",
      "news_fc7e9566f9f9",
      "news_67e7ece819e5"
    ],
    "衍生品": [
      "news_a7ca336c9e07"
    ],
    "IPO": [
      "news_f395aef9d9dc",
      "news_59a79400eea9",
      "news_8910cc53d6af",
      "news_a40f6b6c5ff6"
    ],
    "上市": [
      "news_f395aef9d9dc",
      "news_59a79400eea9",
      "news_fc3b832268a2",
      "news_8c7065e8c7cf",
      "news_d6ed079a7171",
      "news_7961fd973b83",
      "news_a980443bbd52"
    ],
    "退市": [
      "news_f395aef9d9dc",
      "news_59a79400eea9",
      "news_58f770673132",
      "news_ce0bbe72b09f"
    ],
    "回购": [
      "news_0d20682ae54f"
    ],
    "券商": [
      "news_ca4ebd904674"
    ],
    "经纪": [
      "news_2879c8da6d2a",
      "news_e5cbb8118511"
    ],
    "做市": [
      "news_5f10a9560cf1"
    ],
    "投资者": [
      "news_5749c10daa76",
      "news_8a831ea91dae",
      "news_48de2d117abd",
      "news_33c978a39954",
      "news_6a327a5843d6",
      "news_8803e2a5e7f4",
      "news_3c331f29e105",
      "news_ce0bbe72b09f",
      "news_2aedadd5fc5a",
      "news_2d77008868ef",
      "news_541c07b0b08a",
      "news_a812be2fb6e0"
    ],
    "机构": [
      "news_cee7ba2fa88e",
      "news_ad62ea18471b",
      "news_2879c8da6d2a",
      "news_1e0177390d48",
      "news_9184df7ef4ed",
      "news_f39daad15ee5",
      "news_e0a691bde2c4",
      "news_36e39f184180",
      "news_5f10a9560cf1",
      "news_936bd81ada50",
      "news_ca4ebd904674",
      "news_e9dc425c4cff",
      "news_e178285e7765",
      "news_f222ede1140b",
      "news_ec2609d9fcb4"
    ],
    "监管": [
      "news_e4c0d1bba3d5",
      "news_54d6dd185625",
      "news_fc7e9566f9f9",
      "news_c608e3ed1a14",
      "news_a18647c94c69",
      "news_a70d4cfec42a",
      "news_e0a691bde2c4",
      "news_eb7e28504ee9",
      "news_33c978a39954",
      "news_b64f252aa174",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89"
    ],
    "金融监管": [
      "news_eb7e28504ee9",
      "news_49dbfe57120a"
    ],
    "证监会": [
      "news_49dbfe57120a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89",
      "news_a980443bbd52"
    ],
    "深交所": [
      "news_58f770673132"
    ],
    "上交所": [
      "news_fcc687591533",
      "news_8803e2a5e7f4",
      "news_3c331f29e105"
    ],
    "北交所": [
      "news_ce0bbe72b09f"
    ],
    "新三板": [
      "news_ce0bbe72b09f"
    ],
    "合规": [
      "news_c608e3ed1a14",
      "news_69e1527988db"
    ],
    "处罚": [
      "news_5749c10daa76",
      "news_c608e3ed1a14",
      "news_4c977bd5599f"
    ],
    "罚单": [
      "news_c608e3ed1a14"
    ],
    "整改": [
      "news_a18647c94c69",
      "news_a70d4cfec42a",
      "news_8ff47a2313a8",
      "news_b64f252aa174",
      "news_5d2029ede521"
    ],
    "通报": [
      "news_70d468dbd22b"
    ],
    "条款": [
      "news_507412a7e275"
    ],
    "办法": [
      "news_944287512b8a",
      "news_ce0bbe72b09f",
      "news_ec2609d9fcb4"
    ],
    "通知": [
      "news_41324f895bfd",
      "news_a70d4cfec42a",
      "news_e178285e7765",
      "news_c2a4da0a65ab"
    ],
    "指引": [
      "news_f1423e5aa812"
    ],
    "意见": [
      "news_507412a7e275",
      "news_ec2609d9fcb4"
    ],
    "规定": [
      "news_4c977bd5599f",
      "news_ec2609d9fcb4",
      "news_a980443bbd52"
    ],
    "法规": [
      "news_ec2609d9fcb4",
      "news_a980443bbd52"
    ],
    "牌照": [
      "news_5749c10daa76"
    ],
    "经济": [
      "news_e1fed4fcb2ac",
      "news_8d7376b9b5de",
      "news_d6c3dd8656ff",
      "news_49dbfe57120a"
    ],
    "经济运行": [
      "news_8d7376b9b5de"
    ],
    "高质量发展": [
      "news_69e1527988db",
      "news_b92703a8a26b",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4"
    ],
    "PMI": [
      "news_5bc065eb58ff"
    ],
    "M2": [
      "news_8105b43e2388"
    ],
    "汇率": [
      "news_54e1902532a0",
      "news_f1c3c8a14a44"
    ],
    "人民币": [
      "news_79d19f144521",
      "news_ed9424f6d23a",
      "news_52640e3cf379",
      "news_6fb88e15a015",
      "news_bd87476c3079",
      "news_ff59b9e5325c",
      "news_36e39f184180",
      "news_0b6a60bdff75",
      "news_5f10a9560cf1",
      "news_f1c3c8a14a44",
      "news_a40f6b6c5ff6"
    ],
    "外汇": [
      "news_54e1902532a0"
    ],
    "跨境": [
      "news_8105b43e2388",
      "news_a40f6b6c5ff6",
      "news_065f6fc5f972"
    ],
    "离岸": [
      "news_a40f6b6c5ff6"
    ],
    "美元": [
      "news_cee7ba2fa88e",
      "news_fc7e9566f9f9",
      "news_dc6334bf7013",
      "news_7435e43dc94e",
      "news_59a79400eea9",
      "news_6402b931337f",
      "news_8105b43e2388",
      "news_9184df7ef4ed",
      "news_c28e3468089a",
      "news_54e1902532a0",
      "news_f39daad15ee5",
      "news_6a327a5843d6",
      "news_8e7138eb0779",
      "news_f1c3c8a14a44",
      "news_538ad35dc60e",
      "news_0abf4c0af423",
      "news_2d77008868ef",
      "news_a7ca336c9e07",
      "news_7961fd973b83"
    ],
    "欧元": [
      "news_0d20682ae54f"
    ],
    "日元": [
      "news_fc7e9566f9f9",
      "news_f395aef9d9dc",
      "news_59a79400eea9",
      "news_54e1902532a0"
    ],
    "通胀": [
      "news_40f154f60e50",
      "news_d0d15cead2f2",
      "news_2d77008868ef"
    ],
    "房地产": [
      "news_86252246a029",
      "news_8c7065e8c7cf",
      "news_d6c3dd8656ff"
    ],
    "地产": [
      "news_86252246a029",
      "news_8c7065e8c7cf",
      "news_16f6d877aa1a",
      "news_d6c3dd8656ff"
    ],
    "楼市": [
      "news_f1c3c8a14a44"
    ],
    "消费": [
      "news_bf4abcc63e27",
      "news_3b68054eeb75",
      "news_3ed5f8a1910b",
      "news_1e0177390d48",
      "news_41324f895bfd",
      "news_e0a691bde2c4",
      "news_07a7d8ba4006",
      "news_53c0c154c368",
      "news_0819c9c449e7",
      "news_e178285e7765",
      "news_db0bb1c99e09",
      "news_c2a4da0a65ab"
    ],
    "投资": [
      "news_e4c0d1bba3d5",
      "news_a7468a8dbe63",
      "news_fc7e9566f9f9",
      "news_4c7896de573d",
      "news_5749c10daa76",
      "news_06e27eaecc1c",
      "news_ed9424f6d23a",
      "news_dc6334bf7013",
      "news_52640e3cf379",
      "news_f1d70a704517",
      "news_8a831ea91dae",
      "news_48de2d117abd",
      "news_507412a7e275",
      "news_33c978a39954",
      "news_6a327a5843d6",
      "news_d9e464c0cca4",
      "news_a40f6b6c5ff6",
      "news_8803e2a5e7f4",
      "news_3c331f29e105",
      "news_ce0bbe72b09f",
      "news_ca4ebd904674",
      "news_2aedadd5fc5a",
      "news_2d77008868ef",
      "news_d6c3dd8656ff",
      "news_541c07b0b08a",
      "news_a812be2fb6e0"
    ],
    "出口": [
      "news_fc7e9566f9f9",
      "news_ed9424f6d23a",
      "news_8a831ea91dae"
    ],
    "进口": [
      "news_0abf4c0af423"
    ],
    "进出口": [
      "news_ed9424f6d23a"
    ],
    "产业链": [
      "news_f15d617e0ebf",
      "news_5ca8e988d557"
    ],
    "供应链": [
      "news_0983bc6a8cf9",
      "news_41324f895bfd"
    ],
    "收入": [
      "news_8f9db8f0a2ae",
      "news_99de2e264dcb",
      "news_b64f252aa174",
      "news_606222d8b6a0",
      "news_a980443bbd52"
    ],
    "黄金": [
      "news_7435e43dc94e",
      "news_a40f6b6c5ff6",
      "news_2d77008868ef",
      "news_632b4f5087ed"
    ],
    "金价": [
      "news_2879c8da6d2a",
      "news_7435e43dc94e"
    ],
    "原油": [
      "news_0abf4c0af423"
    ],
    "大宗商品": [
      "news_0abf4c0af423",
      "news_2d77008868ef",
      "news_541c07b0b08a"
    ],
    "工业": [
      "news_cee7ba2fa88e",
      "news_9fd037f20b57",
      "news_ea28f425321b",
      "news_936bd81ada50",
      "news_ab1eebdc4cad",
      "news_0819c9c449e7",
      "news_0c2968cb17db",
      "news_541c07b0b08a"
    ],
    "利润": [
      "news_f1d70a704517",
      "news_674b767a2d07",
      "news_213801e85062",
      "news_7961fd973b83",
      "news_a980443bbd52"
    ],
    "股市": [
      "news_7fc649078f93",
      "news_fc7e9566f9f9",
      "news_ba13fad1c8a4",
      "news_f1c3c8a14a44",
      "news_a40f6b6c5ff6",
      "news_2aedadd5fc5a"
    ],
    "美联储": [
      "news_fc7e9566f9f9",
      "news_40f154f60e50",
      "news_d0d15cead2f2"
    ],
    "财报": [
      "news_0efbe98f645f"
    ],
    "财富管理": [
      "news_a40f6b6c5ff6"
    ],
    "CTA": [
      "news_a7ca336c9e07"
    ],
    "非标": [
      "news_2879c8da6d2a",
      "news_3b68054eeb75"
    ],
    "固收": [
      "news_ecf8386ab60a"
    ],
    "权益": [
      "news_a7468a8dbe63",
      "news_16f6d877aa1a"
    ],
    "年化": [
      "news_8105b43e2388"
    ],
    "募集": [
      "news_ecf8386ab60a"
    ],
    "认购": [
      "news_d6ed079a7171",
      "news_ecf8386ab60a"
    ]
  },
  "sourceHealth": {
    "generatedAt": "2026-12-30T07:16:41.748Z",
    "status": "healthy",
    "totalSources": 12,
    "successfulSources": 10,
    "usableSources": 10,
    "failedSources": 2,
    "staleSources": 0,
    "fetchLimitReachedSources": 0,
    "coverageRate": 0.8333,
    "freshestPublishedAt": "2026-12-30T07:10:30.000Z",
    "sources": [
      {
        "sourceId": "source_a6a2153c0b",
        "sourceName": "财新网",
        "tier": "S2",
        "category": "industry",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 20,
        "rawItemCount": 20,
        "acceptedItemCount": 20,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 0,
        "durationMs": 733,
        "latestPublishedAt": "2026-12-30T06:07:44.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_6a677efcc2",
        "sourceName": "华尔街见闻",
        "tier": "S2",
        "category": "industry",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 27,
        "rawItemCount": 27,
        "acceptedItemCount": 27,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 4,
        "durationMs": 842,
        "latestPublishedAt": "2026-12-30T06:43:09.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_71b645ddf5",
        "sourceName": "第一财经",
        "tier": "S2",
        "category": "industry",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 30,
        "rawItemCount": 30,
        "acceptedItemCount": 30,
        "initialFetchLimit": 30,
        "fetchLimit": 50,
        "fetchLimitExpanded": true,
        "fetchLimitReached": false,
        "addedCount": 3,
        "durationMs": 16507,
        "latestPublishedAt": "2026-12-30T07:01:16.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_dae28d24f5",
        "sourceName": "财联社",
        "tier": "S3",
        "category": "industry",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 20,
        "rawItemCount": 20,
        "acceptedItemCount": 20,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 18,
        "durationMs": 1171,
        "latestPublishedAt": "2026-12-30T07:05:57.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_7b954bfc72",
        "sourceName": "财联社",
        "tier": "S2",
        "category": "research",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 36,
        "rawItemCount": 36,
        "acceptedItemCount": 36,
        "initialFetchLimit": 30,
        "fetchLimit": 50,
        "fetchLimitExpanded": true,
        "fetchLimitReached": false,
        "addedCount": 1,
        "durationMs": 16633,
        "latestPublishedAt": "2026-12-30T06:56:47.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_4087f16353",
        "sourceName": "36氪",
        "tier": "S3",
        "category": "insights",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 20,
        "rawItemCount": 20,
        "acceptedItemCount": 20,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 10,
        "durationMs": 50653,
        "latestPublishedAt": "2026-12-30T07:10:30.000Z",
        "usedEndpoint": "rsshub-balancer.virworks.moe"
      },
      {
        "sourceId": "source_0ac92ff106",
        "sourceName": "深交所",
        "tier": "S0",
        "category": "regulatory",
        "transport": "rsshub",
        "success": false,
        "usable": false,
        "stale": false,
        "itemCount": 0,
        "rawItemCount": 0,
        "acceptedItemCount": 0,
        "initialFetchLimit": 1,
        "fetchLimit": 1,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 0,
        "durationMs": 101127,
        "latestPublishedAt": null,
        "usedEndpoint": null
      },
      {
        "sourceId": "source_adf9a67b7f",
        "sourceName": "证监会",
        "tier": "S0",
        "category": "regulatory",
        "transport": "rsshub",
        "success": false,
        "usable": false,
        "stale": false,
        "itemCount": 0,
        "rawItemCount": 0,
        "acceptedItemCount": 0,
        "initialFetchLimit": 1,
        "fetchLimit": 1,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 0,
        "durationMs": 101127,
        "latestPublishedAt": null,
        "usedEndpoint": null
      },
      {
        "sourceId": "source_0936db37cf",
        "sourceName": "英为财情",
        "tier": "S2",
        "category": "industry",
        "transport": "direct-rss",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 10,
        "rawItemCount": 10,
        "acceptedItemCount": 10,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 6,
        "durationMs": 839,
        "latestPublishedAt": "2026-12-29T22:28:24.000Z",
        "usedEndpoint": "cn.investing.com"
      },
      {
        "sourceId": "source_9eb00b3a63",
        "sourceName": "英为财情",
        "tier": "S2",
        "category": "research",
        "transport": "direct-rss",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 10,
        "rawItemCount": 10,
        "acceptedItemCount": 10,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 5,
        "durationMs": 840,
        "latestPublishedAt": "2026-12-29T22:26:04.000Z",
        "usedEndpoint": "cn.investing.com"
      },
      {
        "sourceId": "source_6ba7262a6f",
        "sourceName": "知乎",
        "tier": "S3",
        "category": "insights",
        "transport": "zhihu",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 40,
        "rawItemCount": 390,
        "acceptedItemCount": 40,
        "initialFetchLimit": 40,
        "fetchLimit": 40,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 33,
        "durationMs": 46561,
        "latestPublishedAt": "2026-12-30T06:38:51.000Z",
        "usedEndpoint": "developer.zhihu.com"
      },
      {
        "sourceId": "source_55f3d5f609",
        "sourceName": "慧保天下",
        "tier": "S2",
        "category": "industry",
        "transport": "scraper",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 52,
        "rawItemCount": 52,
        "acceptedItemCount": 52,
        "initialFetchLimit": 52,
        "fetchLimit": 52,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 6,
        "durationMs": 9839,
        "latestPublishedAt": "2026-12-30T06:19:00.000Z",
        "usedEndpoint": null
      }
    ],
    "phaseTimings": {
      "load": 11,
      "sources": 101141,
      "cpu-merge": 22,
      "llm-select": 263004,
      "cpu-curation": 66,
      "llm-events-judge": 27883,
      "cpu-events": 1637,
      "llm-events-summary": 18022,
      "cpu-history": 13,
      "macro": 845,
      "llm-analysis": 39054
    }
  },
  "historyStats": {
    "itemCount": 5000,
    "eventCount": 592,
    "retentionDays": 90
  },
  "macro": {
    "updatedAt": "2026-12-30T07:16:41.748Z",
    "indicators": [
      {
        "key": "lpr1y",
        "name": "LPR 1年期",
        "value": "3.00%",
        "note": "较11月20日 3.00% 持平",
        "direction": "flat",
        "asOf": "2026-12-21",
        "source": "中国货币网",
        "mode": "auto",
        "series": []
      },
      {
        "key": "lpr5y",
        "name": "LPR 5年期以上",
        "value": "3.50%",
        "note": "较11月20日 3.50% 持平",
        "direction": "flat",
        "asOf": "2026-12-21",
        "source": "中国货币网",
        "mode": "auto",
        "series": []
      },
      {
        "key": "cn10y",
        "name": "10年期国债",
        "value": "1.71%",
        "note": "周内下破 1.70%",
        "direction": "down",
        "asOf": "2026-08-11",
        "source": "中国货币网",
        "mode": "manual",
        "series": []
      },
      {
        "key": "deposit3y",
        "name": "五大行3年定存",
        "value": "1.25%",
        "note": "挂牌利率下行",
        "direction": "down",
        "asOf": "2026-08-11",
        "source": "五大行官网",
        "mode": "manual",
        "series": []
      },
      {
        "key": "us10y",
        "name": "美债 10年期",
        "value": "5.07%",
        "note": "较12月28日 5.04% 上升",
        "direction": "up",
        "asOf": "2026-12-29",
        "source": "美国财政部",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-18",
            "value": 4.98
          },
          {
            "date": "2026-12-21",
            "value": 5.02
          },
          {
            "date": "2026-12-22",
            "value": 5.02
          },
          {
            "date": "2026-12-23",
            "value": 5.03
          },
          {
            "date": "2026-12-24",
            "value": 5.04
          },
          {
            "date": "2026-12-28",
            "value": 5.04
          },
          {
            "date": "2026-12-29",
            "value": 5.07
          }
        ]
      },
      {
        "key": "fedRate",
        "name": "联邦基金利率",
        "value": "3.50-3.75%",
        "note": "9:3 投票现分歧",
        "direction": "flat",
        "asOf": "2026-08-11",
        "source": "美联储",
        "mode": "manual",
        "series": []
      },
      {
        "key": "usdcny",
        "name": "美元兑人民币",
        "value": "6.6726",
        "note": "较12月28日 6.6831 下降",
        "direction": "down",
        "asOf": "2026-12-29",
        "source": "Frankfurter/ECB",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-18",
            "value": 6.7038
          },
          {
            "date": "2026-12-21",
            "value": 6.7042
          },
          {
            "date": "2026-12-22",
            "value": 6.7065
          },
          {
            "date": "2026-12-23",
            "value": 6.703
          },
          {
            "date": "2026-12-24",
            "value": 6.6791
          },
          {
            "date": "2026-12-28",
            "value": 6.6831
          },
          {
            "date": "2026-12-29",
            "value": 6.6726
          }
        ]
      },
      {
        "key": "gold",
        "name": "现货黄金",
        "value": "$3,567",
        "note": "较12月29日 $3,541 上升",
        "direction": "up",
        "asOf": "2026-12-30",
        "source": "gold-api.com",
        "mode": "auto",
        "series": []
      },
      {
        "key": "cngold",
        "name": "国内金价",
        "value": "¥778.90",
        "note": "较12月28日 ¥775.94 上升",
        "direction": "up",
        "asOf": "2026-12-29",
        "source": "上海黄金交易所 Au99.99",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-21",
            "value": 789.58
          },
          {
            "date": "2026-12-22",
            "value": 778.27
          },
          {
            "date": "2026-12-23",
            "value": 778.61
          },
          {
            "date": "2026-12-24",
            "value": 785.59
          },
          {
            "date": "2026-12-25",
            "value": 782.25
          },
          {
            "date": "2026-12-28",
            "value": 775.94
          },
          {
            "date": "2026-12-29",
            "value": 778.9
          }
        ]
      }
    ]
  },
  "aiAnalysis": {
    "schemaVersion": "2.0",
    "generatedBy": "llm",
    "dailyTakeaway": {
      "text": "2026年12月30日，四项贷款贴息政策延续一年并新增100亿元中央财政补贴，同日发布的2027年以旧换新政策将清洁机器人纳入补贴、白电退出，财政刺激转向结构性支持；国家中小企业发展基金二期超400亿元成立，与贴息政策共同引导资金流向先进制造和消费新增长点，而审计整改近千亿不规范收入则强化了政策落地的合规约束。",
      "evidenceItemIds": [
        "news_e0a691bde2c4",
        "news_c2a4da0a65ab",
        "news_e178285e7765",
        "news_06e27eaecc1c"
      ]
    },
    "eventClusters": [
      {
        "eventId": "event_a37a468ae5bd",
        "title": "中国人民银行行长潘功胜与中国证监会主席吴清举行会谈",
        "mainItemId": "news_a2af3fb05e89",
        "relatedItemIds": [
          "news_49dbfe57120a"
        ],
        "evidenceItemIds": [
          "news_a2af3fb05e89",
          "news_49dbfe57120a"
        ],
        "historicalEvidenceCount": 6,
        "firstSeenAt": "2026-12-25T11:31:33.325Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "潘功胜与吴清会谈，就资本市场改革发展稳定等议题沟通。",
        "latestProgress": "证监会与人民银行、国资委、金融监管总局交流资本市场改革发展稳定工作。"
      },
      {
        "eventId": "event_e18d06af4d92",
        "title": "港股异动 | 安徽皖通高速公路(00995)午后涨超4% 公路法修正草案提请审议 公司为公路红利核心资产",
        "mainItemId": "news_e1935643a37b",
        "relatedItemIds": [
          "news_2aedadd5fc5a",
          "news_dd0ee1308c66",
          "news_51ebeff7b47e",
          "news_8910cc53d6af",
          "news_cb0ab9c6ac74"
        ],
        "evidenceItemIds": [
          "news_2aedadd5fc5a",
          "news_dd0ee1308c66",
          "news_51ebeff7b47e",
          "news_8910cc53d6af",
          "news_cb0ab9c6ac74"
        ],
        "historicalEvidenceCount": 45,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "公路法修正草案提请审议，安徽皖通高速午后涨超4%，被视为公路红利核心资产。",
        "latestProgress": "12月29日午后涨超4%，低利率环境下港股红利资产配置价值凸显。"
      },
      {
        "eventId": "event_b08feee93501",
        "title": "美股年末还有钱进场吗？高盛：养老金买盘缩水八成，CTA量化资金或接棒",
        "mainItemId": "news_a7ca336c9e07",
        "relatedItemIds": [
          "news_d0d15cead2f2",
          "news_e6ce4bf64f93"
        ],
        "evidenceItemIds": [
          "news_a7ca336c9e07",
          "news_d0d15cead2f2",
          "news_e6ce4bf64f93"
        ],
        "historicalEvidenceCount": 47,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "高盛称年末养老金买盘缩水八成，CTA量化资金或接棒，美股资金面承压。",
        "latestProgress": "付鹏推演美股定价，认为2027年美股很可能下跌，或先破后立。"
      },
      {
        "eventId": "event_296acd2143ce",
        "title": "A股三大股指早盘冲高回落，双创指数齐跌，中字头央企走强，网络安全再涨，恒指、恒科指均涨1%，半导体股调整",
        "mainItemId": "news_1823878e8bb6",
        "relatedItemIds": [
          "news_632b4f5087ed",
          "news_fcc687591533"
        ],
        "evidenceItemIds": [
          "news_1823878e8bb6",
          "news_632b4f5087ed",
          "news_fcc687591533"
        ],
        "historicalEvidenceCount": 47,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "A股三大股指早盘冲高回落，双创齐跌，中字头央企走强，恒指恒科指涨1%",
        "latestProgress": "半导体股调整，网络安全再涨，恒指、恒科指均涨1%"
      },
      {
        "eventId": "event_b14b6a5624f3",
        "title": "美元兑日元突发跳水！是日本央行“突袭”还是年末平仓潮？",
        "mainItemId": "news_54e1902532a0",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_54e1902532a0"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-30T06:10:00.119Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "美元兑日元突发跳水，市场猜测系日本央行干预或年末平仓潮所致。",
        "latestProgress": "截至12月30日，跳水原因尚无定论，央行干预与年末平仓说法并存。"
      },
      {
        "eventId": "event_4ea3cdd78e75",
        "title": "财联社12月30日电，现货白银日内涨幅扩大至1%，报41.63美元/盎司。",
        "mainItemId": "news_6402b931337f",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_6402b931337f"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-30T06:10:00.119Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "现货白银日内波动加剧，先跌超2%后反弹至41.63美元/盎司。",
        "latestProgress": "12月30日现货白银日内涨幅扩大至1%，报41.63美元/盎司。"
      },
      {
        "eventId": "event_588c973446e8",
        "title": "ETF收盘：锂电池ETF工银领涨3.49% 机器人ETF鹏华领跌4.05%",
        "mainItemId": "news_4281b76c041f",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_4281b76c041f"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-30T07:16:41.748Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "锂电池ETF工银涨3.49%领涨，机器人ETF鹏华跌4.05%领跌。",
        "latestProgress": "当日收盘，锂电池ETF工银涨3.49%领涨，机器人ETF鹏华跌4.05%领跌。"
      },
      {
        "eventId": "event_ab30025c9977",
        "title": "国家中小企业发展基金二期成立 先期规模超400亿元",
        "mainItemId": "news_06e27eaecc1c",
        "relatedItemIds": [
          "news_4c7896de573d"
        ],
        "evidenceItemIds": [
          "news_06e27eaecc1c",
          "news_4c7896de573d"
        ],
        "historicalEvidenceCount": 0,
        "firstSeenAt": "2026-12-30T07:16:41.748Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "国家中小企业发展基金二期成立，先期规模超400亿元。",
        "latestProgress": "最新报道确认二期基金成立，先期规模超400亿元。"
      },
      {
        "eventId": "event_b4787fb1cef8",
        "title": "高盛：2026年至2029年 预计全球AI相关安全支出年增速或达50%",
        "mainItemId": "news_dc6334bf7013",
        "relatedItemIds": [
          "news_6a327a5843d6"
        ],
        "evidenceItemIds": [
          "news_dc6334bf7013",
          "news_6a327a5843d6"
        ],
        "historicalEvidenceCount": 0,
        "firstSeenAt": "2026-12-30T07:16:41.748Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "高盛报告称网安支出已成刚性投资，AI相关安全支出增速或达50%。",
        "latestProgress": "高盛最新研判：2026至2029年全球AI相关安全支出年增速或达50%。"
      },
      {
        "eventId": "event_838e0f6a1acc",
        "title": "日本今年IPO募资额缩水七成 退市数创下纪录",
        "mainItemId": "news_f395aef9d9dc",
        "relatedItemIds": [
          "news_59a79400eea9"
        ],
        "evidenceItemIds": [
          "news_f395aef9d9dc",
          "news_59a79400eea9"
        ],
        "historicalEvidenceCount": 0,
        "firstSeenAt": "2026-12-30T07:16:41.748Z",
        "lastSeenAt": "2026-12-30T07:16:41.748Z",
        "status": "developing",
        "summary": "日本今年IPO募资额同比缩水七成，退市公司数量创下历史纪录。",
        "latestProgress": "截至12月30日，多家媒体报道确认日本IPO募资额降七成、退市数创新高。"
      }
    ],
    "dailySummary": {
      "highlights": [
        {
          "text": "财政促消费组合拳落地：四项贷款贴息延续并新增100亿元，2027年以旧换新政策调整范围，更重资金效益",
          "evidenceItemIds": [
            "news_e0a691bde2c4",
            "news_c2a4da0a65ab"
          ]
        },
        {
          "text": "清洁机器人首次被纳入国补，白电与消费电子退出，机构预计行业受益且格局优化",
          "evidenceItemIds": [
            "news_e178285e7765",
            "news_41324f895bfd"
          ]
        },
        {
          "text": "国家中小企业发展基金二期成立，先期规模超400亿元，强化对中小微企业股权融资支持",
          "evidenceItemIds": [
            "news_06e27eaecc1c",
            "news_4c7896de573d"
          ]
        }
      ]
    },
    "eventChain": {
      "summary": "当日政策面形成促消费与财政规范两条主线，贴息延续、国补结构调整与中小企业基金成立共同指向精准支持实体，审计整改则同步强化合规基础。",
      "chains": [
        {
          "title": "促消费政策组合拳：贴息延续+国补调结构+机构预期分化",
          "causalLink": "财政贴息延续与国补范围调整直接改变行业补贴方向，机构据此调整对白电及受益板块的预期",
          "evidenceItemIds": [
            "news_e0a691bde2c4",
            "news_c2a4da0a65ab",
            "news_e178285e7765",
            "news_41324f895bfd"
          ],
          "nodes": [
            "四项贷款贴息延续一年，中央财政增加100亿元",
            "2027年以旧换新政策将清洁机器人纳入、白电消费电子退出",
            "摩根大通预计白电股承压，花旗维持小米买入"
          ]
        },
        {
          "title": "财政规范与中小企业支持并行",
          "causalLink": "在强化财政收入合规约束的同时，通过国家级基金引导社会资本投向中小企业，体现财政纪律与支持实体并重的政策取向",
          "evidenceItemIds": [
            "news_b64f252aa174",
            "news_06e27eaecc1c"
          ],
          "nodes": [
            "近千亿不规范组织财政收入行为已基本完成整改",
            "国家中小企业发展基金二期成立，先期规模超400亿元"
          ]
        }
      ]
    },
    "industryImpact": {
      "quadrants": {
        "insurance": {
          "level": "medium",
          "summary": "保险资讯聚焦产品差异化与分红实现率披露，监管提示客户勿盲目追求高演示利率，险企通过护理险等深耕保障本源。",
          "items": [
            {
              "title": "港险分红实现率不是越高越好 演示假设会误导",
              "impact": "提示分红险销售中片面强调高实现率的风险，有助于抑制不当销售",
              "suggestion": "消费者应分开审视周年红利、复归红利、终期红利三条线的实现率，销售人员需完整披露演示假设",
              "evidenceItemIds": [
                "news_81bee745329b"
              ]
            },
            {
              "title": "从保基本到保多样 富德生命臻爱保终身护理保险尊享版获认可",
              "impact": "险企从传统保障向护理、长期照护等多样需求延伸，产品结构的调整获得市场认可",
              "suggestion": "关注具备护理保障责任的终身产品，其长期现金流匹配能力可成为负债端新支撑",
              "evidenceItemIds": [
                "news_2a3ba0248772"
              ]
            },
            {
              "title": "一家中等体量险企如何穿越周期 渠道深耕资负联动与治理筑基",
              "impact": "展示中等险企通过渠道深耕和资产负债联动应对行业周期，为同业提供经营参考",
              "suggestion": "中型险企应强化资负联动管理和治理结构，避免同质化价格竞争",
              "evidenceItemIds": [
                "news_adc7ee7887bf"
              ]
            }
          ]
        },
        "pe": {
          "level": "high",
          "summary": "国家中小企业发展基金二期成立、清洁机器人纳入国补以及AI制药进入兑现期，为股权投资带来明确的方向指引和退出预期。",
          "items": [
            {
              "title": "国家中小企业发展基金二期成立 先期规模超400亿元",
              "impact": "为早期和成长期中小企业提供大规模股权融资支持，引导社会资本流向先进制造与现代服务领域",
              "suggestion": "关注基金二期重点布局的半导体、人工智能、绿色经济等赛道中的子基金合作机会",
              "evidenceItemIds": [
                "news_06e27eaecc1c"
              ]
            },
            {
              "title": "清洁机器人首次被纳入国补 机构：行业显著受益 明年格局有望优化",
              "impact": "补贴直接刺激清洁机器人终端需求，行业销量与渗透率有望快速提升，具备核心技术的企业竞争优势放大",
              "suggestion": "沿清洁机器人产业链布局，重点关注具备算法、高价核心零部件和渠道优势标的",
              "evidenceItemIds": [
                "news_e178285e7765"
              ]
            },
            {
              "title": "AI制药步入兑现期：短期看授权合作、中期看里程碑付款、长期看临床进展",
              "impact": "AI制药从技术验证走向商业兑现，交易与收入开始放量，但临床成功率和盈利稳定性仍待检验",
              "suggestion": "投资组合中区分授权合作活跃型和临床管线领先型标的，阶段匹配止盈与加码策略",
              "evidenceItemIds": [
                "news_8f9db8f0a2ae"
              ]
            }
          ]
        },
        "banking": {
          "level": "medium",
          "summary": "银行理财发行遇冷、成立失败增多，同时数字人民币运营机构扩容，老龄化利率环境下银行面临产品创新与场景拓展双重压力。",
          "items": [
            {
              "title": "银行理财，连“成立”都保不了",
              "impact": "12月以来理财产品不成立频率明显升高，反映市场利率低位下产品吸引力下降和同质化竞争困境",
              "suggestion": "理财公司需提升投研差异化能力，开发符合利益需求的固收+及权益增强产品，同时加强投资者教育",
              "evidenceItemIds": [
                "news_ecf8386ab60a"
              ]
            },
            {
              "title": "数字人民币运营机构年内扩容后，中信银行官宣获准“开业”",
              "impact": "数字人民币运营机构扩容至更多银行，推动数字人民币生态体系完善，为场景拓展和支付基础设施升级提供动力",
              "suggestion": "新入场运营机构应加快数字人民币在智慧民生、供应链金融、跨境支付等场景的应用落地",
              "evidenceItemIds": [
                "news_36e39f184180"
              ]
            }
          ]
        },
        "trust": {
          "level": "none",
          "summary": "当日及近7天资讯未涉及信托行业具体事件，信托业务暂未受到直接影响。",
          "items": []
        }
      }
    },
    "weeklyTrends": {
      "summary": "近一周政策主线围绕促消费加码、财政规范整顿、金融监管强化三条脉络展开，市场关注点从总量刺激转向结构优化与合规建设。",
      "trends": [
        {
          "topic": "促消费政策持续加码且结构调优",
          "evidence": "四项贷款贴息延续并新增100亿元，2027年以旧换新政策将清洁机器人纳入、白电消费电子退出，财政补贴更加注重资金效益和产业引导",
          "evidenceItemIds": [
            "news_e0a691bde2c4",
            "news_c2a4da0a65ab",
            "news_e178285e7765"
          ],
          "direction": "上升"
        },
        {
          "topic": "金融监管强化，整治不规范收入与地方债问题",
          "evidence": "近千亿不规范组织财政收入已整改，违规举债和虚假化债行为被审计点名并完成整改，融资平台退出和存量隐性债务化解力度加大",
          "evidenceItemIds": [
            "news_b64f252aa174",
            "news_8ff47a2313a8",
            "news_a70d4cfec42a"
          ],
          "direction": "上升"
        },
        {
          "topic": "银行理财发行遇冷，成立失败增多",
          "evidence": "12月1日至24日理财产品不成立数量明显上升，反映低利率环境下产品同质化严重、投资者风险偏好变化",
          "evidenceItemIds": [
            "news_ecf8386ab60a"
          ],
          "direction": "下降"
        }
      ]
    },
    "insurancePlanner": {
      "summary": "2026年末监管趋严与产品创新并行，保险规划可围绕分红险正确解读、净值化理财下的确定性需求及护理保障升级展开沟通。",
      "talkingPoints": [
        {
          "topic": "港险分红实现率并非越高越好",
          "point": "分红实现率必须分开看周年红利、复归红利、终期红利三条线，单一数字易被演示假设误导，应关注长期稳健性。",
          "action": "与客户回顾分红演示时的假设条件，引导其理解波动存在的合理性，避免仅凭高实现率做决策。",
          "evidenceItemIds": [
            "news_81bee745329b"
          ]
        },
        {
          "topic": "理财募集失败增多凸显保险确定性价值",
          "point": "银行理财连“成立”都难以保证，反映打破刚兑后市场风险，保险合同在确定性和长期保障上具有独特优势。",
          "action": "结合客户资产状况，说明保险在底层配置中的稳定器作用，适度补充保障型产品。",
          "evidenceItemIds": [
            "news_ecf8386ab60a"
          ]
        },
        {
          "topic": "护理保险升级满足多样化长期保障",
          "point": "富德生命臻爱保终身护理保险尊享版获市场认可，体现行业从保基本向保多样转变，契合老龄化下的护理规划需求。",
          "action": "针对高净值及中老年客户，梳理其长期护理缺口，介绍升级产品的保障范围与长期价值。",
          "evidenceItemIds": [
            "news_2a3ba0248772"
          ]
        }
      ]
    },
    "peOperations": {
      "summary": "财政贴息与以旧换新政策调整释放消费与产业新信号，中小企业基金二期扩容，运营端可据此优化客户活动与资产配置建议。",
      "talkingPoints": [
        {
          "topic": "四项贷款贴息延续，挖掘综合融资需求",
          "point": "个人消费贷款、服务业经营主体、中小微企业及装修设备更新贷款贴息延续，服务业范围扩大，客户融资场景增多。",
          "action": "联动行内贷款产品，针对消费及小微企业主客户设计“贴息+综合金融”方案，提升服务触达。",
          "evidenceItemIds": [
            "news_e0a691bde2c4"
          ]
        },
        {
          "topic": "以旧换新补贴范围调整指引消费方向",
          "point": "2027年国补新增新能源车、纳入清洁机器人，同时白电与消费电子退出，政策更重资金效益与绿色智能。",
          "action": "向有购车或智能家电需求的客户传递政策窗口，并在资产配置中提示相关产业链的结构性机会。",
          "evidenceItemIds": [
            "news_c2a4da0a65ab",
            "news_41324f895bfd",
            "news_e178285e7765"
          ]
        },
        {
          "topic": "国家中小企业发展基金二期成立",
          "point": "基金二期先期规模超400亿元，旨在引导社会资本服务中小企业，可为企业主客户提供股权融资视角。",
          "action": "整理基金投向领域信息，面向民营企业主举办专题闭门会，连接股权投资与信贷服务。",
          "evidenceItemIds": [
            "news_06e27eaecc1c"
          ]
        }
      ]
    },
    "marketOutlook": {
      "summary": "2027年政策聚焦内需与绿色智能升级，电子零件价格分歧、汇率波动加剧及AI制药商业化起步等因素交织，市场呈现结构性机会与风险并存格局。",
      "outlooks": [
        {
          "topic": "消费补贴更精准，绿色智能升级成主线",
          "content": "以旧换新范围收窄但新增新能源车与清洁机器人，财政更重资金效益，预计相关制造业及智能消费品将直接受益，白电与消费电子则面临补贴退出压力。",
          "evidenceItemIds": [
            "news_c2a4da0a65ab",
            "news_e178285e7765",
            "news_41324f895bfd"
          ]
        },
        {
          "topic": "MLCC合约价分化，消费类需求存隐忧",
          "content": "2027年第一季度MLCC合约价议价分歧较大，消费类现货价已出现警示信号，上游被动元件行业景气度可能持续分化。",
          "evidenceItemIds": [
            "news_3ed5f8a1910b"
          ]
        },
        {
          "topic": "汇率波动与AI制药兑现需跟踪",
          "content": "美元兑日元年末突发跳水，日本央行问询与平仓盘交织，汇率不确定性仍高；同时AI制药进入商业兑现初期，短期可关注授权合作节奏。",
          "evidenceItemIds": [
            "news_54e1902532a0",
            "news_8f9db8f0a2ae"
          ]
        }
      ]
    }
  }
};
window.KEYWORD_INDEX = {
  "保险": [
    "news_bccdf29da879",
    "news_2879c8da6d2a",
    "news_2a3ba0248772",
    "news_81bee745329b",
    "news_1823878e8bb6",
    "news_e5cbb8118511",
    "news_2a5da8a197a8",
    "news_eb7e28504ee9",
    "news_33c978a39954",
    "news_99de2e264dcb",
    "news_c1b9105737f0"
  ],
  "险企": [
    "news_adc7ee7887bf",
    "news_2a5da8a197a8",
    "news_5a05eefeb4d0"
  ],
  "赔付": [
    "news_99de2e264dcb"
  ],
  "理赔": [
    "news_bccdf29da879"
  ],
  "保额": [
    "news_2879c8da6d2a"
  ],
  "保单": [
    "news_2879c8da6d2a",
    "news_81bee745329b",
    "news_33c978a39954"
  ],
  "再保险": [
    "news_eb7e28504ee9"
  ],
  "保险公司": [
    "news_bccdf29da879",
    "news_81bee745329b",
    "news_2a5da8a197a8",
    "news_eb7e28504ee9",
    "news_33c978a39954"
  ],
  "保险产品": [
    "news_e5cbb8118511"
  ],
  "养老": [
    "news_e5cbb8118511",
    "news_29de725301c2",
    "news_a7ca336c9e07"
  ],
  "养老金": [
    "news_e5cbb8118511",
    "news_a7ca336c9e07"
  ],
  "个人养老金": [
    "news_e5cbb8118511"
  ],
  "健康险": [
    "news_e5cbb8118511"
  ],
  "重疾险": [
    "news_99de2e264dcb"
  ],
  "寿险": [
    "news_2879c8da6d2a",
    "news_99de2e264dcb",
    "news_5a05eefeb4d0"
  ],
  "终身寿险": [
    "news_2879c8da6d2a"
  ],
  "增额终身寿": [
    "news_2879c8da6d2a",
    "news_99de2e264dcb"
  ],
  "分红险": [
    "news_33c978a39954"
  ],
  "意外险": [
    "news_99de2e264dcb"
  ],
  "医疗险": [
    "news_99de2e264dcb"
  ],
  "中国平安": [
    "news_0b6a60bdff75"
  ],
  "太保": [
    "news_8d80e8d3e1d0"
  ],
  "银行": [
    "news_e5a39ad8b238",
    "news_c608e3ed1a14",
    "news_a18647c94c69",
    "news_59a79400eea9",
    "news_2954c533fcf3",
    "news_a70d4cfec42a",
    "news_e5cbb8118511",
    "news_36e39f184180",
    "news_5f10a9560cf1",
    "news_8ff47a2313a8",
    "news_5d2029ede521",
    "news_e9dc425c4cff",
    "news_ecf8386ab60a",
    "news_541c07b0b08a",
    "news_c72ed6c651ce",
    "news_cb2cf171bc5c",
    "news_49dbfe57120a",
    "news_a2af3fb05e89"
  ],
  "央行": [
    "news_8105b43e2388",
    "news_54e1902532a0",
    "news_36e39f184180",
    "news_5f10a9560cf1"
  ],
  "农商行": [
    "news_2954c533fcf3"
  ],
  "利率": [
    "news_8e7138eb0779",
    "news_40f154f60e50",
    "news_d0d15cead2f2",
    "news_2d77008868ef"
  ],
  "加息": [
    "news_fc7e9566f9f9",
    "news_40f154f60e50",
    "news_d0d15cead2f2"
  ],
  "流动性": [
    "news_8105b43e2388",
    "news_d0d15cead2f2",
    "news_2aedadd5fc5a",
    "news_2d77008868ef",
    "news_a2af3fb05e89"
  ],
  "消费贷": [
    "news_e0a691bde2c4"
  ],
  "理财": [
    "news_ecf8386ab60a"
  ],
  "理财产品": [
    "news_ecf8386ab60a"
  ],
  "股票": [
    "news_865a4fc9ffd9",
    "news_0d20682ae54f",
    "news_a7ca336c9e07"
  ],
  "A股": [
    "news_ebe8affc8955",
    "news_1823878e8bb6",
    "news_1c246fdd851f",
    "news_fcc687591533",
    "news_f1c3c8a14a44",
    "news_632b4f5087ed"
  ],
  "港股": [
    "news_dd0ee1308c66",
    "news_cba48b6ea3f8",
    "news_51ebeff7b47e",
    "news_1823878e8bb6",
    "news_8910cc53d6af",
    "news_8e7138eb0779",
    "news_a40f6b6c5ff6",
    "news_2aedadd5fc5a",
    "news_f0f353344a4e",
    "news_cb0ab9c6ac74",
    "news_a812be2fb6e0",
    "news_f222ede1140b",
    "news_073048745576",
    "news_e1935643a37b"
  ],
  "美股": [
    "news_fc7e9566f9f9",
    "news_e6ce4bf64f93",
    "news_d0d15cead2f2",
    "news_2d77008868ef",
    "news_a7ca336c9e07"
  ],
  "大盘": [
    "news_541c07b0b08a"
  ],
  "指数": [
    "news_e4c0d1bba3d5",
    "news_ebe8affc8955",
    "news_e5a39ad8b238",
    "news_0cb797619541",
    "news_fc7e9566f9f9",
    "news_ba13fad1c8a4",
    "news_d43008bd3a28",
    "news_8105b43e2388",
    "news_1823878e8bb6",
    "news_2fb2547d1412",
    "news_ebbd1afabc08",
    "news_67e7ece819e5",
    "news_f628805b98c9",
    "news_2aedadd5fc5a",
    "news_2d77008868ef",
    "news_0c2968cb17db",
    "news_632b4f5087ed",
    "news_541c07b0b08a"
  ],
  "ETF": [
    "news_4281b76c041f",
    "news_865a4fc9ffd9"
  ],
  "对冲基金": [
    "news_e4c0d1bba3d5",
    "news_81f54089370d"
  ],
  "量化": [
    "news_a7ca336c9e07"
  ],
  "债券": [
    "news_a7468a8dbe63",
    "news_865a4fc9ffd9",
    "news_a7ca336c9e07",
    "news_541c07b0b08a",
    "news_ec2609d9fcb4",
    "news_a2af3fb05e89"
  ],
  "国债": [
    "news_40f154f60e50"
  ],
  "地方债": [
    "news_5d2029ede521"
  ],
  "期货": [
    "news_9fd037f20b57",
    "news_fc7e9566f9f9",
    "news_67e7ece819e5"
  ],
  "衍生品": [
    "news_a7ca336c9e07"
  ],
  "IPO": [
    "news_f395aef9d9dc",
    "news_59a79400eea9",
    "news_8910cc53d6af",
    "news_a40f6b6c5ff6"
  ],
  "上市": [
    "news_f395aef9d9dc",
    "news_59a79400eea9",
    "news_fc3b832268a2",
    "news_8c7065e8c7cf",
    "news_d6ed079a7171",
    "news_7961fd973b83",
    "news_a980443bbd52"
  ],
  "退市": [
    "news_f395aef9d9dc",
    "news_59a79400eea9",
    "news_58f770673132",
    "news_ce0bbe72b09f"
  ],
  "回购": [
    "news_0d20682ae54f"
  ],
  "券商": [
    "news_ca4ebd904674"
  ],
  "经纪": [
    "news_2879c8da6d2a",
    "news_e5cbb8118511"
  ],
  "做市": [
    "news_5f10a9560cf1"
  ],
  "投资者": [
    "news_5749c10daa76",
    "news_8a831ea91dae",
    "news_48de2d117abd",
    "news_33c978a39954",
    "news_6a327a5843d6",
    "news_8803e2a5e7f4",
    "news_3c331f29e105",
    "news_ce0bbe72b09f",
    "news_2aedadd5fc5a",
    "news_2d77008868ef",
    "news_541c07b0b08a",
    "news_a812be2fb6e0"
  ],
  "机构": [
    "news_cee7ba2fa88e",
    "news_ad62ea18471b",
    "news_2879c8da6d2a",
    "news_1e0177390d48",
    "news_9184df7ef4ed",
    "news_f39daad15ee5",
    "news_e0a691bde2c4",
    "news_36e39f184180",
    "news_5f10a9560cf1",
    "news_936bd81ada50",
    "news_ca4ebd904674",
    "news_e9dc425c4cff",
    "news_e178285e7765",
    "news_f222ede1140b",
    "news_ec2609d9fcb4"
  ],
  "监管": [
    "news_e4c0d1bba3d5",
    "news_54d6dd185625",
    "news_fc7e9566f9f9",
    "news_c608e3ed1a14",
    "news_a18647c94c69",
    "news_a70d4cfec42a",
    "news_e0a691bde2c4",
    "news_eb7e28504ee9",
    "news_33c978a39954",
    "news_b64f252aa174",
    "news_49dbfe57120a",
    "news_ec2609d9fcb4",
    "news_a2af3fb05e89"
  ],
  "金融监管": [
    "news_eb7e28504ee9",
    "news_49dbfe57120a"
  ],
  "证监会": [
    "news_49dbfe57120a",
    "news_ec2609d9fcb4",
    "news_a2af3fb05e89",
    "news_a980443bbd52"
  ],
  "深交所": [
    "news_58f770673132"
  ],
  "上交所": [
    "news_fcc687591533",
    "news_8803e2a5e7f4",
    "news_3c331f29e105"
  ],
  "北交所": [
    "news_ce0bbe72b09f"
  ],
  "新三板": [
    "news_ce0bbe72b09f"
  ],
  "合规": [
    "news_c608e3ed1a14",
    "news_69e1527988db"
  ],
  "处罚": [
    "news_5749c10daa76",
    "news_c608e3ed1a14",
    "news_4c977bd5599f"
  ],
  "罚单": [
    "news_c608e3ed1a14"
  ],
  "整改": [
    "news_a18647c94c69",
    "news_a70d4cfec42a",
    "news_8ff47a2313a8",
    "news_b64f252aa174",
    "news_5d2029ede521"
  ],
  "通报": [
    "news_70d468dbd22b"
  ],
  "条款": [
    "news_507412a7e275"
  ],
  "办法": [
    "news_944287512b8a",
    "news_ce0bbe72b09f",
    "news_ec2609d9fcb4"
  ],
  "通知": [
    "news_41324f895bfd",
    "news_a70d4cfec42a",
    "news_e178285e7765",
    "news_c2a4da0a65ab"
  ],
  "指引": [
    "news_f1423e5aa812"
  ],
  "意见": [
    "news_507412a7e275",
    "news_ec2609d9fcb4"
  ],
  "规定": [
    "news_4c977bd5599f",
    "news_ec2609d9fcb4",
    "news_a980443bbd52"
  ],
  "法规": [
    "news_ec2609d9fcb4",
    "news_a980443bbd52"
  ],
  "牌照": [
    "news_5749c10daa76"
  ],
  "经济": [
    "news_e1fed4fcb2ac",
    "news_8d7376b9b5de",
    "news_d6c3dd8656ff",
    "news_49dbfe57120a"
  ],
  "经济运行": [
    "news_8d7376b9b5de"
  ],
  "高质量发展": [
    "news_69e1527988db",
    "news_b92703a8a26b",
    "news_49dbfe57120a",
    "news_ec2609d9fcb4"
  ],
  "PMI": [
    "news_5bc065eb58ff"
  ],
  "M2": [
    "news_8105b43e2388"
  ],
  "汇率": [
    "news_54e1902532a0",
    "news_f1c3c8a14a44"
  ],
  "人民币": [
    "news_79d19f144521",
    "news_ed9424f6d23a",
    "news_52640e3cf379",
    "news_6fb88e15a015",
    "news_bd87476c3079",
    "news_ff59b9e5325c",
    "news_36e39f184180",
    "news_0b6a60bdff75",
    "news_5f10a9560cf1",
    "news_f1c3c8a14a44",
    "news_a40f6b6c5ff6"
  ],
  "外汇": [
    "news_54e1902532a0"
  ],
  "跨境": [
    "news_8105b43e2388",
    "news_a40f6b6c5ff6",
    "news_065f6fc5f972"
  ],
  "离岸": [
    "news_a40f6b6c5ff6"
  ],
  "美元": [
    "news_cee7ba2fa88e",
    "news_fc7e9566f9f9",
    "news_dc6334bf7013",
    "news_7435e43dc94e",
    "news_59a79400eea9",
    "news_6402b931337f",
    "news_8105b43e2388",
    "news_9184df7ef4ed",
    "news_c28e3468089a",
    "news_54e1902532a0",
    "news_f39daad15ee5",
    "news_6a327a5843d6",
    "news_8e7138eb0779",
    "news_f1c3c8a14a44",
    "news_538ad35dc60e",
    "news_0abf4c0af423",
    "news_2d77008868ef",
    "news_a7ca336c9e07",
    "news_7961fd973b83"
  ],
  "欧元": [
    "news_0d20682ae54f"
  ],
  "日元": [
    "news_fc7e9566f9f9",
    "news_f395aef9d9dc",
    "news_59a79400eea9",
    "news_54e1902532a0"
  ],
  "通胀": [
    "news_40f154f60e50",
    "news_d0d15cead2f2",
    "news_2d77008868ef"
  ],
  "房地产": [
    "news_86252246a029",
    "news_8c7065e8c7cf",
    "news_d6c3dd8656ff"
  ],
  "地产": [
    "news_86252246a029",
    "news_8c7065e8c7cf",
    "news_16f6d877aa1a",
    "news_d6c3dd8656ff"
  ],
  "楼市": [
    "news_f1c3c8a14a44"
  ],
  "消费": [
    "news_bf4abcc63e27",
    "news_3b68054eeb75",
    "news_3ed5f8a1910b",
    "news_1e0177390d48",
    "news_41324f895bfd",
    "news_e0a691bde2c4",
    "news_07a7d8ba4006",
    "news_53c0c154c368",
    "news_0819c9c449e7",
    "news_e178285e7765",
    "news_db0bb1c99e09",
    "news_c2a4da0a65ab"
  ],
  "投资": [
    "news_e4c0d1bba3d5",
    "news_a7468a8dbe63",
    "news_fc7e9566f9f9",
    "news_4c7896de573d",
    "news_5749c10daa76",
    "news_06e27eaecc1c",
    "news_ed9424f6d23a",
    "news_dc6334bf7013",
    "news_52640e3cf379",
    "news_f1d70a704517",
    "news_8a831ea91dae",
    "news_48de2d117abd",
    "news_507412a7e275",
    "news_33c978a39954",
    "news_6a327a5843d6",
    "news_d9e464c0cca4",
    "news_a40f6b6c5ff6",
    "news_8803e2a5e7f4",
    "news_3c331f29e105",
    "news_ce0bbe72b09f",
    "news_ca4ebd904674",
    "news_2aedadd5fc5a",
    "news_2d77008868ef",
    "news_d6c3dd8656ff",
    "news_541c07b0b08a",
    "news_a812be2fb6e0"
  ],
  "出口": [
    "news_fc7e9566f9f9",
    "news_ed9424f6d23a",
    "news_8a831ea91dae"
  ],
  "进口": [
    "news_0abf4c0af423"
  ],
  "进出口": [
    "news_ed9424f6d23a"
  ],
  "产业链": [
    "news_f15d617e0ebf",
    "news_5ca8e988d557"
  ],
  "供应链": [
    "news_0983bc6a8cf9",
    "news_41324f895bfd"
  ],
  "收入": [
    "news_8f9db8f0a2ae",
    "news_99de2e264dcb",
    "news_b64f252aa174",
    "news_606222d8b6a0",
    "news_a980443bbd52"
  ],
  "黄金": [
    "news_7435e43dc94e",
    "news_a40f6b6c5ff6",
    "news_2d77008868ef",
    "news_632b4f5087ed"
  ],
  "金价": [
    "news_2879c8da6d2a",
    "news_7435e43dc94e"
  ],
  "原油": [
    "news_0abf4c0af423"
  ],
  "大宗商品": [
    "news_0abf4c0af423",
    "news_2d77008868ef",
    "news_541c07b0b08a"
  ],
  "工业": [
    "news_cee7ba2fa88e",
    "news_9fd037f20b57",
    "news_ea28f425321b",
    "news_936bd81ada50",
    "news_ab1eebdc4cad",
    "news_0819c9c449e7",
    "news_0c2968cb17db",
    "news_541c07b0b08a"
  ],
  "利润": [
    "news_f1d70a704517",
    "news_674b767a2d07",
    "news_213801e85062",
    "news_7961fd973b83",
    "news_a980443bbd52"
  ],
  "股市": [
    "news_7fc649078f93",
    "news_fc7e9566f9f9",
    "news_ba13fad1c8a4",
    "news_f1c3c8a14a44",
    "news_a40f6b6c5ff6",
    "news_2aedadd5fc5a"
  ],
  "美联储": [
    "news_fc7e9566f9f9",
    "news_40f154f60e50",
    "news_d0d15cead2f2"
  ],
  "财报": [
    "news_0efbe98f645f"
  ],
  "财富管理": [
    "news_a40f6b6c5ff6"
  ],
  "CTA": [
    "news_a7ca336c9e07"
  ],
  "非标": [
    "news_2879c8da6d2a",
    "news_3b68054eeb75"
  ],
  "固收": [
    "news_ecf8386ab60a"
  ],
  "权益": [
    "news_a7468a8dbe63",
    "news_16f6d877aa1a"
  ],
  "年化": [
    "news_8105b43e2388"
  ],
  "募集": [
    "news_ecf8386ab60a"
  ],
  "认购": [
    "news_d6ed079a7171",
    "news_ecf8386ab60a"
  ]
};
