// finhot auto-generated data - powered by RSSHub + financial sources + Zhihu OpenAPI
// Generated: 2026-12-08T02:14:48.648Z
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
  "date": "2026-12-08",
  "generatedAt": "2026-12-08T02:14:48.648Z",
  "lead": "今日新增 101 条，共 150 条精选资讯",
  "items": [
    {
      "title": "恒生科技指数涨超1%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102943188879112",
      "publishedAt": "2026-12-08T02:09:38.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，恒生科技指数涨超1%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5e09d027e42d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "title": "财联社12月8日电，恒生科技指数上涨1%至3,538.11点。",
      "sourceUrl": "https://www.cls.cn/detail/2555693",
      "publishedAt": "2026-12-08T02:08:46.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日电，恒生科技指数上涨1%至3,538.11点。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_cd035cf896d8",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "noiseCaps": [
        "行情播报"
      ],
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
      "title": "先进封装概念探底回升 盛合晶微涨超10%",
      "sourceUrl": "https://www.cls.cn/detail/2555692",
      "publishedAt": "2026-12-08T02:08:16.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "【先进封装概念探底回升 盛合晶微涨超10%】财联社12月8日电，先进封装概念盘中探底回升，盛合晶微涨超10%，华海诚科、灿芯股份、兴森科技、伟测科技、甬矽电子、德邦科技跟涨。消息面上，英特尔晶圆代工业务已完成三星电子、SK海力士和美光三家厂商高带宽内存（HBM）的认证，并开始量产一款9倍掩模版尺寸的AI芯片封装。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5f91f20a7e88",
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
      "title": "A股三大指数集体翻红",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102939309655552",
      "publishedAt": "2026-12-08T02:05:41.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，A股三大指数集体翻红，此前创业板指跌超1%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_fa6b951665bc",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "eventId": "event_a3c5d0364922"
    },
    {
      "title": "商务部部长王文涛会见德国外长瓦德富尔",
      "sourceUrl": "https://www.cls.cn/detail/2555682",
      "publishedAt": "2026-12-08T02:02:48.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "【商务部部长王文涛会见德国外长瓦德富尔】12月7日，商务部部长王文涛会见德国外长瓦德富尔，双方就中德、中欧经贸关系交换意见。王文涛指出，中欧贸易投资磋商机制已举行两次例会并达成一系列成果共识，中德经济对话机制也已正式启动。中方愿发挥现有对话机制作用，在遵守世贸组织规则的基础上，妥处经贸分歧，推动双边贸易向上平衡、向前发展。瓦德富尔表示，德中两国互为重要经贸伙伴，德方重视对华合作，致力于同中方在政治",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_50893ceef8f5",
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
      "title": "【市场动态】特斯拉与SpaceX合并谈判告吹 双方未能就交易条款达成一致",
      "sourceUrl": "https://database.caixin.com/2026-12-08/102513031.html",
      "publishedAt": "2026-12-08T02:02:36.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "在马斯克首次披露这些特别委员会的存在不到两个月后，特斯拉率先出人意料地宣布终止谈判\n    \n     \n     特斯拉与SpaceX因未能就交易条款达成一致而终止合并谈判。图：视觉中国",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ccca22f04dab",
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
      "title": "财联社12月8日电，现货白银日内涨幅扩大至1%，报45.78美元/盎司。",
      "sourceUrl": "https://www.cls.cn/detail/2555681",
      "publishedAt": "2026-12-08T02:02:17.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日电，现货白银日内涨幅扩大至1%，报45.78美元/盎司。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_63a532f45f6a",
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
      "title": "【市场动态】福德士河将发行澳大利亚首单熊猫债 全球矿商加速布局人民币融资",
      "sourceUrl": "https://database.caixin.com/2026-12-08/102513030.html",
      "publishedAt": "2026-12-08T01:58:23.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "在美元融资成本高企之际，越来越多与中国贸易联系紧密的国际矿业公司进入人民币债券市场",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_100616629556",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 56,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 30,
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
      "title": "黄金概念震荡反弹 深中华A涨停",
      "sourceUrl": "https://www.cls.cn/detail/2555668",
      "publishedAt": "2026-12-08T01:54:34.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "【黄金概念震荡反弹 深中华A涨停】财联社12月8日电，早盘黄金概念震荡反弹，深中华A涨停，四川黄金、明牌珠宝、赤峰黄金、招金黄金、山金国际涨幅靠前。消息面上，央行数据显示，中国11月末黄金储备报7894万盎司（约2455.308吨），环比增加64万盎司（约19.91吨），中国央行已连续第25个月增持黄金。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_923bdcd4537e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 61,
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
      "title": "财联社12月8日电，日本40年期国债收益率下跌6.5个基点，至4.105%。",
      "sourceUrl": "https://www.cls.cn/detail/2555667",
      "publishedAt": "2026-12-08T01:52:30.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日电，日本40年期国债收益率下跌6.5个基点，至4.105%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8ca285053703",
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
        "行业动态",
        "快讯"
      ],
      "eventId": "event_fa4984d9286d"
    },
    {
      "title": "【市场动态】比特币大跌只是配角 华尔街正掀起新一波赌博式投机热潮",
      "sourceUrl": "https://database.caixin.com/2026-12-08/102513028.html",
      "publishedAt": "2026-12-08T01:51:06.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "疫情以来的趋势正在延续，新一代交易者通过结合投资与赌博元素的应用程序大量涌入市场\n    \n     \n     至少三家ETF发行商正在把握加密货币市场安全疑虑带来的商机，推出聚焦后量子密码学(post-quantum cryptography)的基金。图：视觉中国",
      "sourceName": "财新网",
      "category": "products",
      "tags": [
        "产品发布"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ca6704109ca7",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 65,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 52,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "产品动态"
      ],
      "eventId": null
    },
    {
      "title": "政治局会议提出“稳住房地产”，意义何在，如何稳住？",
      "sourceUrl": "https://opinion.caixin.com/2026-12-08/102513026.html",
      "publishedAt": "2026-12-08T01:47:11.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "稳住，不是让房地产重新快速增长，不是再来一轮涨价去库存，而是让它回归一个正常行业的状态：不再拖累经济增长，不再拖累就业和物价，不再通过债务链条向金融体系传导系统性风险\n    \n     \n     会议表述中，“努力稳住房地产市场”与“推动房地产发展新模式基础制度平稳落地”并列提出，这本身就是新阶段政策思路的完整表达：转型方向不变，但转型过程必须可控。图：视觉中国\n    \n   \n      ",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9d0d30ef8397",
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
      "title": "港股AI概念股走弱 MINIMAX跌超5%",
      "sourceUrl": "https://www.cls.cn/detail/2555655",
      "publishedAt": "2026-12-08T01:43:33.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "【港股AI概念股走弱 MINIMAX跌超5%】财联社12月8日电，截至发稿，MINIMAX-W(00100.HK)跌5.47%，智谱(02513.HK)跌4.42%，天数智芯(09903.HK)跌4.10%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_67cfeb73daaf",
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
      "eventId": "event_c68d651d4ff9"
    },
    {
      "title": "‌LG新能源预计周三前重启全部电池工厂‌",
      "sourceUrl": "https://www.cls.cn/detail/2555658",
      "publishedAt": "2026-12-08T01:43:30.000Z",
      "fetchedAt": "2026-12-08T02:13:10.281Z",
      "timeConfidence": "source",
      "summary": "【‌LG新能源预计周三前重启全部电池工厂‌】财联社12月8日电，LG新能源公司预计，到周三上午，全部15家电池制造工厂都将恢复运营。其中13家工厂已经恢复生产，印度尼西亚的Karawang工厂计划于周二上午晚些时候重启，中国南京工厂预计周三恢复生产。此次网络攻击导致LG新能源关闭全球业务，引发外界对人工智能扰乱金融和工业系统能力的担忧。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ff3a4a8e2e49",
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
      "title": "“博辉合生”完成数千万元Pre-A轮融资",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102915804710661",
      "publishedAt": "2026-12-08T01:41:47.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，“博辉合生”宣布近日完成数千万元Pre-A轮融资。本轮由兴湘资本领投，东方嘉富等参与，天使轮投资方中科创星、华熙元祐继续支持。成立一年多来，公司已连续完成天使轮、Pre-A轮融资，累计融资额突破亿元。本轮资金将主要用于优化菌株与发酵工艺、升级AI配色模型、推动产能由吨级向千吨级扩展、复制绍兴标杆案例，以及深化产业链协同。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_838e48005c28",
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
      "title": "“社会活力”与稳中求进",
      "sourceUrl": "https://opinion.caixin.com/2026-12-08/102513024.html",
      "publishedAt": "2026-12-08T01:32:08.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "“稳”是“活”的前提，“活”是“稳”的目的\n       　　12月7日召开的中央政治局会议分析研究2027年经济工作，在明年经济工作的总体要求中写下一句话：“增强发展动力，激发社会活力，畅通经济循环”。这是中共十八大以来研究年度经济工作的中央政治局会议首次写入“社会活力”。同一份通稿里，“房地产”在一句话中出现两次；“资本市场”也在一句话中出现两次，同样是此类会议首次写入。一个新词，两处重复，看",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a73f67c6e815",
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
      "title": "A股四大指数集体低开，大消费板块逆势活跃",
      "sourceUrl": "https://www.yicai.com/news/103472089.html",
      "publishedAt": "2026-12-08T01:31:03.000Z",
      "fetchedAt": "2026-12-08T02:12:21.482Z",
      "timeConfidence": "source",
      "summary": "市场逾2400股上涨。12月8日，A股四大指数集体低开，上证指数跌0.01%，深成指跌0.08%，创业板指跌0.12%，科创综指跌0.05%。\n\n\n\n盘面上，大消费板块活跃，旅游及酒店、乳业板块涨幅居前；量子科技、网络安全、华为算力概念走低。市场逾2400股上涨。\n\n个股方面，猎奇智能上市首日高开逾360%。",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c64fc4ce8b84",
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
      "eventId": "event_a3c5d0364922"
    },
    {
      "title": "央行：12月8日开展了1855亿元隔夜逆回购操作",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102904677566214",
      "publishedAt": "2026-12-08T01:30:28.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，2026年12月8日中国人民银行以固定利率、数量招标方式开展了1855亿元隔夜逆回购操作，操作利率为1.25%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_035a2574d4c1",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "无口径收益宣传"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 38,
          "reasons": [
            "命中关联主题 2 项",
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
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_2cf716748ce1"
    },
    {
      "title": "今日开盘：沪指报3600.10点 跌幅0.01%",
      "sourceUrl": "https://finance.caixin.com/2026-12-08/102513022.html",
      "publishedAt": "2026-12-08T01:29:53.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "沪指开盘报3600.10点；深成指报10590.28点\n       财新网12月08日电: 沪指开盘报3600.10点，跌幅0.01%。\n深成指报10590.28点，跌幅0.08%；创业板指报2298.33点，跌幅0.12%；中小板指报6744.33点，跌幅0.05%。\n盘面上，机械设备领涨，社会服务、商贸零售、综合、交通运输、美容护理等板块涨幅居前，石油石化领跌，计算机、房地产、汽车、通信、电",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e593ba03d9f6",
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
      "title": "A股三大指数集体低开，N猎奇智能上市首日开涨361.4%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102902405334784",
      "publishedAt": "2026-12-08T01:28:09.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，A股三大指数集体低开，沪指低开0.01%，深成指低开0.08%，创指低开0.12%；电脑硬件、贸易、软件板块下挫，东华软件跌超6%，中国长城、深圳华强跌超4%；餐饮旅游、海运、日用化工板块领涨，西安饮食涨停，丸美生物涨超3%，招商轮船涨超2%；N猎奇智能上市首日开涨361.4%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_db76ebcfb00f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "eventId": "event_a3c5d0364922"
    },
    {
      "title": "恒指开盘涨0.21%，恒生科技指数涨0.36%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102897487775496",
      "publishedAt": "2026-12-08T01:23:09.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，恒指开盘涨0.21%，恒生科技指数涨0.36%；酷芯上市首日开盘涨超99%；软件、医药生物板块领涨，商米科技涨超10%，先声药业涨超3%；电气设备、半导体板块跌幅居前，宁德时代跌超2%，纳芯微跌超1%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6a421e6d2ba7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "title": "12月8日人民币对美元中间价调升11个基点",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102894168213256",
      "publishedAt": "2026-12-08T01:19:46.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月8日，人民币对美元中间价调升11个基点，报6.7062，上一交易日中间价6.7073。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_16de9fb70d73",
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
      "title": "特斯拉终止与SpaceX合并谈判 股价大跌10%",
      "sourceUrl": "https://www.caixin.com/2026-12-08/102513014.html",
      "publishedAt": "2026-12-08T01:14:47.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "SpaceX是美国重要的国防承包商，而特斯拉在中国有庞大的业务布局\n       　　【财新网】特斯拉（NASDAQ：TSLA）已经终止与SpaceX的潜在合并谈判，双方未能就包括估值在内的条款达成共识。当地时间2026年12月7日，特斯拉在向美国证券交易委员会提交文件，披露上述信息。\n　　SpaceX同日披露称，双方分歧在于交易价格和其他条款。消息发布后，特斯拉股价大跌，12月7日收报368.1",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3abe1a12c217",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 67,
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
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "high",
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
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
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
      "title": "中卢金融合作深化，双币种债券在卢森堡上市",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102887943161351",
      "publishedAt": "2026-12-08T01:13:26.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "当地时间7日，中国银行卢森堡分行发行的两笔债券在卢森堡证券交易所举行上市仪式，包括一笔3亿欧元绿色债券和一笔20亿元人民币离岸债券，募集资金将用于绿色及可持续相关项目。今年是中国银行首次在卢交所上市债券40周年。1986年，中国银行成为首家在卢交所上市证券的中资机构；2016年，中国银行发行的绿色债券在卢交所上市。同年，卢森堡绿色交易所正式成立，持续推动绿色债券和可持续金融发展。（央视新闻）",
      "sourceName": "36氪",
      "category": "products",
      "tags": [
        "产品发布"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_24be95549749",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 72,
      "rawScore": 72,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 55,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 64,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "产品动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "中信证券：AI密码学进展引发安全担忧，关注前沿模型监管收紧风险",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102839110452997",
      "publishedAt": "2026-12-08T01:12:07.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，中信证券研报指出，AI加速密码学攻防演进，后量子密码迁移时间窗口压缩，AI发展已开始为现行秩序带来隐患。研报认为，后续安全攻击事件增多、市场恐慌，叠加美国中期选举后分裂的政府，可能导致前沿模型监管面临持续收紧的风险，这亦符合Anthropic、OpenAI的利益诉求。模型训练节奏放缓，以及由此带来的AI算力需求风险，是需要重点关注的长尾风险。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_738b39599ea3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 80,
      "rawScore": 80,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 6,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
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
          "score": 59,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 54,
          "reasons": [
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_b53d77edcd97"
    },
    {
      "title": "瑶芯微通过港交所聆讯，上市进程提速",
      "sourceUrl": "https://www.cls.cn/detail/2554946",
      "publishedAt": "2026-12-08T01:10:40.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "近日，瑶芯微（上海）电子科技股份有限公司（以下简称“瑶芯微”）正式通过港交所上市聆讯，即将登陆资本市场，华泰国际、招商证券国际担任联席保荐人。\n作为功率半导体与传感芯片系统级方案商，瑶芯微深耕AI数据中心、汽车电子、物理AI等核心应用市场。依托原创技术能力、平台化产品布局以及全球领先的客户群，瑶芯微已进入业绩加速释放期。此次登陆港股，将为公司技术研发、市场拓展与全球化布局注入强劲动能。\n全球首发碳",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2a3c6d1ee42d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 78,
      "rawScore": 78,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
        "evidence": 6,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "low",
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
          "score": 78,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "华泰证券：重视啤酒板块股息与基本面配置价值",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102825977300738",
      "publishedAt": "2026-12-08T01:08:47.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，华泰证券研报指出，看好资金均衡配置与2027年基本面企稳修复预期共振之下啤酒板块的配置价值。资金层面，截至2026年三季度末，中信啤酒板块机构持仓比重仅0.06%、低配0.03%，且龙头标的估值均处底部位置，叠加高分红，配置价值凸显；基本面层面，需求有望底部修复，淡季酒企重点去库，叠加近期油价预期回落、铝产能修复驱动铝价高位回落，2027年需求压力有望减弱、成本压力相对可控，看好基本面",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_043d1edbeb4b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 73,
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
      "passesTierGate": true,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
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
      "selectedForFeatured": true,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_a1794706db57"
    },
    {
      "title": "市场延续震荡筑底，科技成长赛道承压调整，大消费板块迎集中修复",
      "sourceUrl": "https://www.cls.cn/detail/2555618",
      "publishedAt": "2026-12-08T01:05:53.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "导读：①资金避险偏好抬升，大消费逆势爆发，白酒、食品饮料领涨，多只龙头创阶段新高；②算力硬件板块整体调整，但内部分化，行情转向个股抱团，保留情绪活口；③成长与红利防御板块跷跷板效应延续，重点观察市场风格再平衡。\n昨日市场震荡走低，双创指数均跌超2%，盘面尚未出现明确的止跌企稳信号，市场或仍处在震荡磨底阶段。在外围市场波动加大的扰动下，科技成长赛道再度迎来调整，资金避险偏好明显抬升，市场呈现清晰的结",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_157c4600821e",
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项"
          ]
        },
        "privateFundSales": {
          "score": 42,
          "reasons": [
            "命中关联主题 3 项"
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
      "title": "中信证券：把握科技板块反弹窗口，聚焦国产链与物理AI",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102839682663936",
      "publishedAt": "2026-12-08T01:03:42.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，中信证券12月科技板块投资策略指出，2026年6月以来的深度调整推动悲观情绪集中释放，国内科技板块有望迎来月度级别反弹窗口。中期维度而言海外算力仍面临融资、回报与宏观三重挑战。国产算力方面，自主可控战略地位凸显。国模国芯协同突破，推理端昇腾950DT已达到40%的B卡水准，经济效益凸显。重点推荐先进制程、半导体设备和国产算力，建议关注物理AI与应用等主题性投资机遇。但需注意2027年一",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f90aed42dd5d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 75,
      "rawScore": 75,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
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
          "score": 43,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 56,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_b53d77edcd97"
    },
    {
      "title": "并购重组上会项目同比增超六成，制造业占大头，华泰联合与国泰海通领跑",
      "sourceUrl": "https://www.cls.cn/detail/2555608",
      "publishedAt": "2026-12-08T01:01:22.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（记者 陈俊兰）年内A股并购重组审核持续放量，券商投行的业务增量与竞争格局同步生变。\nWind数据显示，截至12月7日，年内并购重组上会记录已达52条，较2025年同期的32条增长62.5%；剔除创业黑马、创远信科各两次上会及1家待表决项目后，涉及48家上市公司，去年同期为31家，增幅54.8%。\n从券商参与情况来看，头部机构在项目承接方面优势较为突出，并购重组业务正在成为券商投",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5581a2dd310a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 66,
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
          "score": 51,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "韩国10月份经常帐户实现503亿美元顺差，芯片出口持续强劲",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102817352861184",
      "publishedAt": "2026-12-08T00:59:00.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "韩国央行周二发布的数据显示，10月份韩国经常账户实现503亿美元的顺差，得益于全球人工智能（AI）热潮推动下强劲的芯片出口。根据韩国央行的数据，10月份的顺差较前一个月614.6亿美元的高位减少了约111亿美元，但仍创下有记录以来的第二高水平。与去年同期相比则增加了427.9亿美元。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2dc5db3231e7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "title": "国产大模型与自主算力基座加速适配",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102815867291142",
      "publishedAt": "2026-12-08T00:57:27.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "近期，DeepSeek、MiniMax、千问、星辰等国产大模型纷纷披露在自主算力基座上部署和优化的情况。在专家看来，国产大模型与自主算力基座正从“单点跑通”迈向“全栈咬合”，我国人工智能产业体系化重构迈出重要步伐。（经济参考报）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2c14b8bc8f23",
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
      "title": "新美联储通讯社：沃什“少说多做”行不通，执掌美联储半年遭遇内部反弹",
      "sourceUrl": "https://wallstreetcn.com/articles/3787554",
      "publishedAt": "2026-12-08T00:56:44.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "12月7日，素有新美联储通讯社之称的华尔街日报记者Nick Timiraos发表了一篇关于美国联邦储备委员会内部动态的深度报道。文章详细披露了美联储主席凯文·沃什（Kevin Warsh）上任六个月以来的执政现状。在即将迎来其任内第五次政策会议之际，这位试图重塑美联储沟通机制的掌舵人，正面临着来自内部官员的广泛质疑。\n这篇报道的核心事实在于，沃什试图推行一种“少说多做”的政策模式，主张减少对利率路",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5a43d7d87acc",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 62,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 15,
        "actionability": 10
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
        "可转化为客户沟通或投研关注",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "中信建投：社保基金境内投资管理新规落地，多元增量资金可期",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102813974529536",
      "publishedAt": "2026-12-08T00:54:32.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，中信建投证券研报指出，全国社保基金境内投资管理新规正式落地，将此前专项批复纳入的基础设施REITs投资准入制度化，与股票等合计适用40%的比例上限。相较2001年原办法，新规进一步拓宽投资范围、优化集中度约束；相较2023年征求意见稿，REITs主要投资安排基本延续，进一步强化长周期考核机制。参考海外成熟市场养老金配置经验，结合资金池增长及配置比例提升假设，测算中期、长期社保基金REI",
      "sourceName": "36氪",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4f2c1f788ddd",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 91,
      "rawScore": 91,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 11,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "regDocument": 6,
        "quantity": 5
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
          "score": 53,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 93,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 100,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "再给新办法划重点！空间打开，让长钱持续进来，也要装进更多权益资产",
      "sourceUrl": "https://www.cls.cn/detail/2555600",
      "publishedAt": "2026-12-08T00:53:19.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（记者 林坚）自2023年发起征求意见后三年，财政部、人力资源社会保障部正式公布了《全国社会保障基金境内投资管理办法》（称为117号令），自2027年1月1日起施行。这份规定时隔25年进行了修改，上一次还是2001年时推出的《全国社会保障基金投资管理暂行办法》（称为12号令）。本次规定从“暂行”转为“正式”，且聚焦境内市场（境外已有单独文件）。\n\n社保基金投资管理新旧规综合对照情",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7422ef219093",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 68,
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 15,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "regDocument": 6,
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
          "score": 52,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 74,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 1 项",
            "含可核对要素"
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
      "title": "两市融资余额较上日减少46.99亿元",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102868009420547",
      "publishedAt": "2026-12-08T00:53:10.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，截至12月7日，上交所融资余额报11433.99亿元，较前一交易日减少22.60亿元；深交所融资余额报10372.19亿元，较前一交易日减少24.39亿元；两市合计21806.18亿元，较前一交易日减少46.99亿元。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_896ca0a8d3e5",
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
      "eventId": null
    },
    {
      "title": "恒大物业：要约人完成收购51.016%股份",
      "sourceUrl": "https://www.36kr.com/newsflashes/4102867642500873",
      "publishedAt": "2026-12-08T00:52:47.000Z",
      "fetchedAt": "2026-12-08T02:13:42.265Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，恒大物业在港交所公告，与要约人太盟投资集团旗下Everest Holdings I Limited正式完成购股协议。根据购股协议，要约人已向卖方收购销售股份55.15亿股，占本公告日期已发行股份总数约51.016%，总现金代价为40.26亿港元。其中中国恒大销售股份代价为1.23亿港元，相当于每股中国恒大销售股份0.8359港元；CEG Holdings销售股份代价为39.03亿港元，",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_902a78fbf6ef",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 19,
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
      "title": "债市早参12月8日|政治局会议释放政策信号对债市影响几何？三季度评级机构对发行人评级上调同比大幅下降57%",
      "sourceUrl": "https://www.cls.cn/detail/2555579",
      "publishedAt": "2026-12-08T00:48:47.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "债市要闻\n【政治局会议释放哪些政策信号？后续财政政策重心或更趋效果导向 货币政策取向更偏连续性】\n中共中央政治局12月7日召开会议，分析研究2027年经济工作。会议强调，做好明年经济工作，把实施扩大内需战略和就业优先战略摆在突出位置，实施积极有为的宏观政策，主动适应引领新一轮科技革命和产业变革等。会议指出，明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d40e1acbbc79",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 8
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
          "score": 48,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "网络炸锅！Anthropic CEO承认“幕后推动”AI法案，网友质疑“抹黑英伟达和黄仁勋，就因为害怕开源模型”",
      "sourceUrl": "https://wallstreetcn.com/articles/3787552",
      "publishedAt": "2026-12-08T00:48:11.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "Anthropic首席执行官Dario Amodei在一篇逾2200字的长文中，亲口承认他多年来亲自参与起草、推动美国多项AI监管法案，引发网络大规模炮轰。其中最具争议的细节，是他坦承自己的团队曾将公司AI框架转化成联邦立法草案文本，而他本人从未读过。\n这篇帖文在社交媒体上迅速积累近190万次浏览，批评矛头主要集中在一点：一家私营AI公司的CEO，凭什么亲手设计美国法律框架？部分网友的愤怒进一步延",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5f26e2a61f22",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 75,
      "rawScore": 75,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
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
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 40,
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
          "score": 40,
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
      "title": "“AI冲击加密危机”蔓延，“恐慌和困惑”笼罩企业界",
      "sourceUrl": "https://wallstreetcn.com/articles/3787550",
      "publishedAt": "2026-12-08T00:42:43.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "美国企业正忙于评估自身加密系统的脆弱性。此前有消息披露，支撑全球信息安全的加密技术正面临人工智能（AI）进展带来的风险。\n12月8日，据英国《金融时报》报道，恐慌情绪源于11月30日Anthropic的一则声明：该公司的AI系统发现了一种算法，可以突破当前最先进的加密体系。消息公布前，相关传言已在科技圈流传数日。\n12月2日，美国国家安全局披露，AI公司已向政府通报了部分尚未公开的发现，这些发现对",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5a397f52198b",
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
      "title": "市场不再怕特朗普的关税 而是他手里那个按钮",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3787553",
      "publishedAt": "2026-12-08T00:36:16.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "两周前，美国贸易代表办公室宣布对14个经济体拟征新关税，税率最高到40%。这是今年贸易政策上最大的一只靴子，但是市场基本没有什么反应。 一周之后，特朗普在椭圆形办公室随口说了一句“我们不再以任何形式寻求与伊朗达成协议”，原油当天就暴涨了5%。 市场对这位总统真正的恐惧，已经从他的贸易权力转移到了他的战争权力。 而这也将成为真正牵动2027年初市场神经的主线……",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b90e205ff908",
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
      "title": "40年来头一遭！AI算力吞金兽 改写了美国固收市场的体量版图？",
      "sourceUrl": "https://www.cls.cn/detail/2555591",
      "publishedAt": "2026-12-08T00:36:06.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 潇湘）数十年来，在庞大的美国固收市场中，住房抵押贷款支持证券(MBS)的体量始终压制着公司债。然而，由AI狂潮引发的历史性举债洪流，或许已彻底逆转了这一延续数十年的格局。\n数据显示，随着科技巨头今年为建设数据中心发行了数千亿美元的债券，彭博美国综合指数(Bloomberg US Aggregate Index)中按面值计的投资级公司债存量，已迅速膨胀至约8.2万亿美元；而",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0a9569f0176d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 67,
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
          "score": 95,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 47,
          "reasons": [
            "命中关联主题 3 项",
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
      "title": "美联储决议前瞻：重启加息大局已定，最新利率点阵图会有多鹰",
      "sourceUrl": "https://www.yicai.com/news/103471947.html",
      "publishedAt": "2026-12-08T00:34:37.000Z",
      "fetchedAt": "2026-12-08T02:12:21.482Z",
      "timeConfidence": "source",
      "summary": "沃什如何平衡经济、物价和就业市场。当地时间周二，美联储年内最后一次议息会议将在总部华盛顿正式开幕。\n\n市场普遍预期，联邦公开市场委员会FOMC将宣布加息25个基点，以应对富有韧性经济环境下依然高企的通胀压力。然而，随着就业市场指标出现矛盾信号，外界对明年加息会走多远感到疑虑，如何权衡劳动力和物价两大职责或成为委员会内部讨论的焦点。\n\n就业市场掀涟漪\n\n过去两年美国劳动力市场逐步陷入停滞——经济学家",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_177cf7e9777d",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 62,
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
      "eventId": "event_9e320dba578d"
    },
    {
      "title": "T早报｜SpaceX不再推进与特斯拉合并；三季度全球电视出货量下降5%；网安局：多数大模型厂商缺乏可验证的管控能力",
      "sourceUrl": "https://www.caixin.com/2026-12-08/102513003.html",
      "publishedAt": "2026-12-08T00:32:37.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "推荐：Meta在欧盟推出个人AI智能体Muse；三季度全球独显出货下滑；中国商飞获210架国产大飞机订单\n       　　【财新网】\n　　三季度全球电视出货量下降5%\n　　12月7日，技术咨询研究机构Omdia发布最新研究显示，2026年第三季度全球电视出货量同比下降5%，至4990万台。显示世界杯结束后，全球需求依然疲软。分地区而言，受需求持续疲软影响，中国电视出货量同比下降8.2%；此前连续",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fb70b4c31ae7",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
        "时间性盘点"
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
      "title": "券商晨会精华：AI商业化加速兑现，通用智能向物理世界延伸",
      "sourceUrl": "https://www.cls.cn/detail/2555577",
      "publishedAt": "2026-12-08T00:23:39.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯，昨日，市场集体震荡调整，双创指数均跌超2%，沪指险守3600点。量能明显萎缩，沪深两市成交额1.57万亿，较上一个交易日缩量4489亿。全市场超3800只个股下跌。盘面上，大消费板块走强，脑机接口概念表现活跃；下跌方面，军工、民爆、半导体设备、CPO概念走弱。截至收盘，沪指跌0.5%，深成指跌0.95%，创业板指跌2.25%。\n华泰证券认为，AI商业化加速兑现，通用智能向物理世",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9f705f392eb5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 67,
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
          "score": 73,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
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
      "eventId": null
    },
    {
      "title": "港股早报｜港交所拟推出人民币黄金期货合约 隔夜美股AI概念股继续调整",
      "sourceUrl": "https://www.cls.cn/detail/2555443",
      "publishedAt": "2026-12-08T00:23:23.000Z",
      "fetchedAt": "2026-12-08T02:13:42.160Z",
      "timeConfidence": "source",
      "summary": "热点聚焦\n1、中共中央政治局12月7日召开会议，分析研究2027年经济工作。会议指出，明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。实施更加积极有效的财政政策，实施适度宽松的货币政策，强化就业优先政策，加强各类政策协调配合。培育和激发内需潜力，推动消费扩容提质，促进投资止跌回稳。推动经济转型发展，加快建设现代化产业体系。推动房地产发展新模式基础制度平稳",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_13ace783c439",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "noiseCaps": [
        "时间性盘点"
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
          "score": 92,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "芯片股深夜重挫，英伟达再跌近6%，合并告吹特斯拉大跌10%，中概股逆势上涨",
      "sourceUrl": "https://www.yicai.com/news/103471864.html",
      "publishedAt": "2026-12-08T00:20:10.000Z",
      "fetchedAt": "2026-12-08T02:12:21.482Z",
      "timeConfidence": "source",
      "summary": "国际油价跌近2%。*三大股指全线下挫，道指跌超300点；\n\n*美债收益率回落，10年期美债逼近5%；\n\n*Anthropic终结此前连续七个交易日的涨势。\n\n美股周一全线下挫，投资者在美联储今年最后一次货币政策会议前对人工智能增长的疑虑感到担忧，而特斯拉在终止与SpaceX的合并谈判后下跌。\n\n截至美东时间收盘，道琼斯工业平均指数下跌340.18点，跌幅0.67%，报50420.61点，纳斯达克综",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3d0c5c3faa70",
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
          "score": 85,
          "reasons": [
            "命中二级市场投教核心主题 3 项"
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "存储板块缘何闪崩：伯恩斯坦斩四大厂商目标价，高盛上周刚喊出买入",
      "sourceUrl": "https://www.yicai.com/news/103471923.html",
      "publishedAt": "2026-12-08T00:19:59.000Z",
      "fetchedAt": "2026-12-08T02:12:21.482Z",
      "timeConfidence": "source",
      "summary": "存储超级周期走到那个阶段。券商伯恩斯坦发布研报，警告存储行业可能将很快见顶，并大幅下修多家芯片龙头企业目标价。随着部分现货价格近期有所松动，加之云服务商、数据中心发展前景不确定性升温，市场交易从超级周期，转向为可能提前到来的动态随机存取存储器（DRAM）和NAND 闪存价格见顶做准备。\n\n周一，美股存储芯片板块大幅低开。闪迪大跌11.93%，美光科技跌6.73%，SK海力士和西部数据跌超5%。\n\n",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_96367baa42f6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 54,
      "rawScore": 54,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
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
      "title": "商小虎卸任融通基金总经理，新班子如何实现平稳衔接？",
      "sourceUrl": "https://www.cls.cn/detail/2555575",
      "publishedAt": "2026-12-08T00:19:08.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（记者 周晓雅）作为资深投研老将，商小虎在“回归”融通基金并升任总经理后，再次选择离场，对于下步个人安排，公告中并未提及。不过从近几年明显加快的公募高管或是基金经理离职后职业路径来看，公奔私是其中较多选择，也有的是公募之间的人才流动。\n12月8日，融通基金发布公告，商小虎因个人原因离任总经理，副总经理杜国彦代任总经理，首席经济学家李少君升任副总经理。\n\n\n\n融通基金在公告中表示，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_778d0a0eeae0",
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
          "score": 36,
          "reasons": [
            "命中私募销售运营核心主题 1 项"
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
      "title": "本周加息稳了，但明年怎么加“吵翻”了！一众前美联储官员纷纷表态",
      "sourceUrl": "https://www.cls.cn/detail/2555567",
      "publishedAt": "2026-12-08T00:18:33.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 黄君芝）尽管人工智能（AI）驱动的股市大幅回调已开始收紧金融环境，但今年秋季通胀升温幅度仍超出预期。市场目前普遍预期美联储本周加息已是板上钉钉，但更为关键的是明年的利率路径将何去何从？\n美联储主席凯文·沃什及其同事正面临一个复杂的局面：由伊朗冲突导致油价上涨、新关税以及人工智能数据中心建设成本高昂等因素共同推动的通胀飙升，能否通过一些有针对性的调整来控制，还是说持续的价格",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_631539251ed1",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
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
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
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
        "深度研究"
      ],
      "eventId": "event_9e320dba578d"
    },
    {
      "title": "英伟达风波不止：市值四日蒸发逾4万亿 董事会遭投资者起诉",
      "sourceUrl": "https://www.cls.cn/detail/2555571",
      "publishedAt": "2026-12-08T00:17:40.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 卞纯）据媒体报道，一名英伟达投资者日前提起诉讼，指控该公司董事会在针对黄仁勋的独立调查尚未结束时便将其复职，违反董事受托责任。\n该诉讼于上周五在特拉华州衡平法院提起，是黄仁勋上周在国会作证后的首起相关诉讼。\n诉讼称，英伟达董事会本不应屈从于美国总统特朗普的压力，在黄仁勋辞职仅11天后就重新聘用他。\n英伟达投资者Rob Jennis的律师在诉状中表示，董事会的行动是基于总统",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_bdc081cf07b9",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "Trendforce：AI芯片全线“趋缓”",
      "sourceUrl": "https://wallstreetcn.com/charts/41960312",
      "publishedAt": "2026-12-08T00:17:03.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "知名行业咨询公司Trendforce 本周追踪数据显示：追踪的七个组件中有四个的交货时间缩短，这是该系列数据第一次。\n\n其中：\n\nGPU 回归平衡，DRAM 从“非常紧”转向“紧”，eSSD 从“紧”转为“宽松”，尽管交货周期缩短，CPU 供应依然紧张。\n\n这部分反映了美国出口管制收紧下地区需求和供应配置的变化。与此同时，HDD、ABF 和 MLCC 仍面临严重短缺。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e1704e3ec92e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 15,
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
        "可转化为客户沟通或投研关注",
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
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "人民日报金社平：百年变局中 “稳”是一种“硬通货”",
      "sourceUrl": "https://www.cls.cn/detail/2555568",
      "publishedAt": "2026-12-08T00:16:41.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "今日，人民日报金社平文章指出，以自身之稳应世界之变，以发展之进谋长远之势。中国正以实打实的发展成效，向世界传递确定性、注入正能量。中国超大规模市场的供给与需求双端能力，是当前维持物价稳定、夯实增长韧性的关键支撑。中国超大规模市场，也为全球企业开辟更多元的发展机遇。百年变局加速演进，前路难免还有风高浪急、有艰巨挑战，但“我国经济发展基础稳、韧性强、后劲足”“长期向好的支撑条件和基本趋势没有变”。\n以",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_96eb7eb63a8b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "noiseCaps": [
        "时间性盘点"
      ],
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "盘前必读丨事关社保基金，两部门重要发布；美股全线下挫芯片股遭重创",
      "sourceUrl": "https://www.yicai.com/news/103471919.html",
      "publishedAt": "2026-12-08T00:07:58.000Z",
      "fetchedAt": "2026-12-08T02:12:21.482Z",
      "timeConfidence": "source",
      "summary": "机构认为，指数短期震荡整固，等待量能再次放大。【财经日历】\n\n日本10月贸易帐\n\n澳洲联储公布利率决议\n\n美国至11月21日当周ADP就业人数\n\n美国10月贸易帐\n\n猎奇智能（301661）上市\n\n\n\n►►财政部等两部门发布全国社会保障基金境内投资管理办法\n\n-股票、存托凭证、混合型证券投资基金、股票型证券投资基金、基础设施领域不动产投资信托基金、上市公司优先股，合计不得高于40%；\n\n-社保基金",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_756bb4c52e70",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 77,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 20,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "regDocument": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "行情播报"
      ],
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
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 77,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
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
      "eventId": null
    },
    {
      "title": "国产之光！全世界都在抢显存，MiniMax 却找到了便宜 99% 的「平替」",
      "sourceUrl": "https://wallstreetcn.com/articles/3787548",
      "publishedAt": "2026-12-08T00:06:01.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "在今天的 AI 数据中心里，HBM（高带宽显存）是最金贵的部件之一。\n作为 AI 加速芯片的核心工作内存，HBM 通常承载着大模型的权重与上下文缓存等重要数据，也因此成为了过去两年这场内存危机的风暴中心。按照最新估算，AI 厂商获取每 GB HBM 的成本高达 220 美元，但 HBM 仍然严重供不应求。\n为了尽可能多地获取存储资源，AI 厂商正尝试将内存订单锁定到 2031 年以后，三星、SK ",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7a9a4782b299",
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
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 15,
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
      "title": "12月8日投资避雷针：国晟科技光伏板块主要子公司未复产 明日起将被实施ST",
      "sourceUrl": "https://www.cls.cn/detail/2555566",
      "publishedAt": "2026-12-08T00:04:06.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "导读：财联社12月8日投资避雷针，近日A股及海外市场潜在风险事件如下。国内经济信息方面包括：1）同业存款利率下调，期货公司保证金利息收入将进一步承压；2）DeepSeek V4.1 Flash 1017周调用量环比下滑14%；公司方面重点关注包括：1）国晟科技光伏业务板块主要子公司尚未恢复生产，公司股票12月9日起被实施其他风险警示，简称变更为\"ST国晟\"；2）*ST正平实际控制人之一金生光被留置",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_eee8539aa5fc",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 8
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
      "title": "科技巨头联合推动后量子密码迁移 网络安全迎安全重构周期",
      "sourceUrl": "https://www.cls.cn/detail/2555547",
      "publishedAt": "2026-12-08T00:03:50.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "IBM宣布启动系列活动，帮助企业和政府加快向后量子密码学（PQC）迁移。此举是在美国国家安全局（NSA）和英国国家网络安全中心（NCSC）相继要求加快迁移后作出的。IBM表示，人工智能的最新进展正在帮助发现更快速的新型密码攻击，叠加已经出现的“先窃取、后解密”攻击，企业需要加快替换存在安全风险的传统密码技术。\n据Gartner测算，全球终端用户信息安全支出预计在2025年达到2130亿美元，预计2",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e319b9832210",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 19,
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
      "title": "小K播早报|特斯拉与SpaceX终止合并谈判 MiniMax用国产SSD将KV Cache成本降低约99%",
      "sourceUrl": "https://www.cls.cn/detail/2555556",
      "publishedAt": "2026-12-08T00:01:12.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月8日讯 今日科创板早报主要内容包括：亚马逊参与蓝色起源超100亿美元融资，公司估值超1400亿美元；美股收盘：费城半导体指数跌近4% 特斯拉大跌超10%；英伟达、微软、OpenAI联手组建联盟 推进AI智能体互通。\n【市场动态】\n特斯拉与SpaceX正式终止合并谈判 双方未能就估值等交易条款达成一致\n特斯拉12月7日向美国证券交易委员会（SEC）提交8-K文件，宣布终止与Spa",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b7bb9bc65390",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "noiseCaps": [
        "时间性盘点"
      ],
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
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
      "eventId": null
    },
    {
      "title": "DoorDash被曝泄露2.73亿用户信息 币安转移约150亿美元比特币 | 环球市场",
      "sourceUrl": "https://www.cls.cn/detail/2555558",
      "publishedAt": "2026-12-08T00:00:36.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 史正丞）昨夜今晨，美股三大指数集体收跌，纳指跌1.49%，标普500指数跌1.02%。英伟达因延迟提交季度报告、财务报告内控问题持续承压，收跌5.72%；特斯拉与SpaceX终止合并谈判后重挫10.36%。两只个股是拖累标普500指数的主要力量。\n\n纳斯达克中国金龙指数周一逆势走高1.15%，其中，与扩大内需和提振消费有关的消费与平台股集体走强。阿里巴巴涨1.24%、拼多",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9311e788ea32",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "美光跌近7%，高盛刚喊买入Bernstein就砸盘？两家投行四天内唱反调",
      "sourceUrl": "https://wallstreetcn.com/articles/3787546",
      "publishedAt": "2026-12-07T23:53:02.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "存储超级周期预期开始受到供需变化和价格走势的挑战。高盛刚刚上调美光评级至买入，Bernstein却在四天后将美光评级下调至与大盘持平，并大幅削减目标价。\n12月7日周一，美股芯片指数跌近4%，其中存储器制造商闪迪和美光的股价跌幅，更是创下一周多以来的最高纪录。美光下挫6.73%，闪迪重挫11%。\n\n两只存储股同步走弱，反映出市场正在重新评估DRAM和NAND价格的上涨空间，投资者开始担忧存储价格可",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c12dd4f4128d",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 57,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 15,
        "actionability": 8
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
        "可转化为客户沟通或投研关注",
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
      "eventId": null
    },
    {
      "title": "中国央行已连续第25个月增持黄金 黄金有望迎新一轮配置资金流入",
      "sourceUrl": "https://www.cls.cn/detail/2555539",
      "publishedAt": "2026-12-07T23:35:20.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "央行数据显示，中国11月末外汇储备报33841.31亿美元，环比上月减少210.47亿美元；中国11月末黄金储备报7894万盎司（约2455.308吨），环比增加64万盎司（约19.91吨），中国央行已连续第25个月增持黄金。\n中泰证券研报指出，在加密币纷纷跌倒的背景下，以黄金为代表的实物资产正迎来新一轮配置资金的流入。当数字黄金的安全叙事出现裂缝时，一部分钱就会本能地去寻找那些不需要依靠算法、不",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_91df9eb8e085",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 70,
      "rawScore": 70,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 11,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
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
          "score": 50,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 37,
          "reasons": [
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_2cf716748ce1"
    },
    {
      "title": "【数读IPO】光模块概念股，今日上市",
      "sourceUrl": "https://www.cls.cn/detail/2555530",
      "publishedAt": "2026-12-07T23:09:18.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯，今日无新股申购；有1只新股上市，为深交所创业板的猎奇智能。\n今日上市新股\n猎奇智能主要从事光通信、半导体、汽车自动化等领域智能生产装备的研发、生产和销售，是国内光模块智能制造装备的主要供应商之一，产品覆盖贴片、耦合、老化测试等光模块封装测试核心环节，贴片设备、耦合设备可配套800G、1.6T高速光模块生产，并与2025年全球光模块前十厂商中的九家保持合作。公司客户覆盖上述行业的",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_603767e72292",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 62,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "华尔街见闻早餐FM-Radio | 2026年12月8日",
      "sourceUrl": "https://wallstreetcn.com/articles/3787543",
      "publishedAt": "2026-12-07T23:03:29.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "华见早安之声\n请各位听众升级为见闻最新版APP，以便成功收听以下音频。\n\n要闻精选\n\n中国\n中共中央政治局会议研究2027年经济工作，提出推动消费扩容提质、促进投资止跌回稳，完善资本市场稳市机制，努力稳住房地产市场。\n财政部、人社部发布社保基金境内投资新规，权益类资产投资比例合计不得超过40%，低风险资产不低于40%，2027年1月1日起施行。\n中国央行连续25个月增持黄金，11月购金64万盎司、",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_68db5d5830a6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 71,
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
      "passesTierGate": true,
      "confidence": "high",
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
          "score": 73,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 51,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_d727ef04ff42"
    },
    {
      "title": "【早报】特斯拉一夜大跌超10%、英伟达4个交易日累跌16%",
      "sourceUrl": "https://www.cls.cn/detail/2555529",
      "publishedAt": "2026-12-07T23:00:00.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "宏观新闻\n1、中共中央政治局12月7日召开会议，分析研究2027年经济工作。会议指出，明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。实施更加积极有效的财政政策，实施适度宽松的货币政策，强化就业优先政策，加强各类政策协调配合。培育和激发内需潜力，推动消费扩容提质，促进投资止跌回稳。推动经济转型发展，加快建设现代化产业体系。推动房地产发展新模式基础制度平稳",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6e4dca947648",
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
        "时间性盘点"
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
          "score": 48,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "12月8日会员早报：特斯拉与SpaceX因估值分歧终止合并谈判 美联储：美国家庭焦虑从物价转向就业",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3787545",
      "publishedAt": "2026-12-07T22:59:33.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "1、【特斯拉与SpaceX因估值分歧终止合并谈判】特斯拉与SpaceX于12月7日（周一）宣布，因未能就交易条款达成一致，终止合并谈判。这桩火箭公司与电动车企业的联姻如果谈成，将是史上规模最大的并购，造就一家市值3.4万亿美元的公司。马斯克本人虽被排除在谈判之外，却一直在为这笔交易游说。消息公布后，特斯拉股价下跌，SpaceX则上涨。 2、【美联储：美国家庭焦虑从物价转向就业】纽约联储周一（12月",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2c416453682f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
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
      "noiseCaps": [
        "时间性盘点"
      ],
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
      "title": "美民调：仅11%选民支持美派兵介入台海 过半数认同承认中国全球影响力",
      "sourceUrl": "https://international.caixin.com/2026-12-08/102512989.html",
      "publishedAt": "2026-12-07T22:59:13.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "民调还显示，美国公民普遍高估了美国公众整体对华政策态度的对抗性\n       　　【财新网】由美国非营利组织ReThink Media和民调机构YouGov发布于12月7日的一份民调显示，即使华盛顿政坛的对华政策叙事是以对抗为核心，但美国公众对此却持不同看法。较多数的美国民众更倾向于与中国开展合作。\n　　该民调在11月12日至16日期间举行，覆盖1800名美国注册选民。\n　　在对华关系方面，当被问",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f52f5e3b4b3c",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "财经早知道｜政治局会议定调2027：稳楼市稳股市",
      "sourceUrl": "https://finance.caixin.com/2026-12-08/102512987.html",
      "publishedAt": "2026-12-07T22:53:23.000Z",
      "fetchedAt": "2026-12-08T02:10:48.109Z",
      "timeConfidence": "source",
      "summary": "推荐：揽储旺季，中小银行反而降了存款利率；小米卢伟冰：手机还得涨，今年内存价格暴涨400%\n       \n\n 早上好，今天是12月8日星期二。过去24小时，哪些财经新闻对普通人影响更大，未来又有什么焦点事件被市场密切关注，早知道栏目从新闻汇总到快速解读，为你一网打尽。\n \n 24小时热点\n \n\n 中共中央政治局召开会议，分析研究2027年经济工作。会议指出，推动房地产发展新模式基础制度平稳落地，",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8eb02cba6ffe",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 15,
        "actionability": 8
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
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 35,
          "reasons": [
            "命中关联主题 2 项"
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "英伟达危机叠加美联储决议将近，全球股市两连跌，台积电重挫4.2%， 纳指期货跌0.7%，黄金下跌",
      "sourceUrl": "https://wallstreetcn.com/articles/3787480",
      "publishedAt": "2026-12-07T22:53:14.000Z",
      "fetchedAt": "2026-12-07T07:58:14.255Z",
      "timeConfidence": "source",
      "summary": "全球股市连续第二个交易日走低。围绕人工智能交易的疑虑因英伟达风波持续发酵而加深，MSCI 全球指数下跌 0.2%，11 月底启动的反弹进一步失去动能。美国国债小幅走低，比特币在经历近期暴跌后企稳。\n亚洲市场跌幅领先。受台积电重挫 4.2% 拖累，MSCI 亚太股指下跌 1%，韩国综合股价指数小幅上涨0.19%，纳斯达克 100 指数期货下跌 0.7%，预示这一科技股集中的基准指数在周五抛售后将进一",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0abb7a15a68f",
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
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "timeFixed": true
    },
    {
      "title": "美股收盘：英伟达阴霾不散三大指数集体收跌 中概股逆势走强",
      "sourceUrl": "https://www.cls.cn/detail/2555518",
      "publishedAt": "2026-12-07T22:38:22.000Z",
      "fetchedAt": "2026-12-08T02:13:42.161Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 史正丞）昨夜今晨，随着围绕着英伟达的不确定性持续发酵，AI相关股票继续重挫，拖累三大指数集体收跌。\n截至收盘，标普500指数跌1.02%，报7222.54点；纳斯达克综合指数跌1.49%，报23826.04点；道琼斯工业平均指数跌0.67%，报50420.61点。\n\n（纳指日线图，来源：TradingView）\n英伟达周一收跌5.72%，连续第4个交易日收跌，接近回踩11",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_dea37ade6d24",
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
        "深度研究"
      ],
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "与SpaceX合并交易告吹，特斯拉股价重挫10%！Cybercab与Optimus能否撑起估值？",
      "sourceUrl": "https://wallstreetcn.com/articles/3787544",
      "publishedAt": "2026-12-07T22:33:46.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "SpaceX与特斯拉合并谈判意外告吹，马斯克旗下两大核心企业的资本整合计划暂时搁浅，特斯拉股价随即遭遇重挫。随着合并预期消退，市场开始重新审视这家全球市值最高的汽车制造商，能否凭借尚未大规模商业化的无人驾驶出租车和人形机器人支撑高企的估值。\n据路透社12月7日报道，SpaceX表示，双方未能就合并价格及其他条款达成一致，负责评估交易的特别委员会已经解散。消息公布后，特斯拉股价一度下跌13%，当日收",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9ed7c51f0e46",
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
      "title": "报道：SpaceX数据中心计划遭美国众议院民主党要员调查",
      "sourceUrl": "https://wallstreetcn.com/articles/3787541",
      "publishedAt": "2026-12-07T22:05:42.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "据媒体报道，随着美国民主党准备在明年1月初行使新获得的国会调查权，美国众议院司法委员会民主党首席议员正将马斯克旗下SpaceX和黑石旗下的QTS列为数据中心调查对象。\n预计明年将出任司法委员会主席的众议员Jamie Raskin表示，人工智能和数据中心企业与州及地方官员达成的保密协议，妨碍了地方层面的问责和民主程序。他要求马斯克和QTS提交两家公司直接或间接拥有、运营、出资支持或计划建设的所有美国",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_cfac159e3470",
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
      "eventId": null,
      "timeFixed": true
    },
    {
      "title": "美国银行建议逢低买入美元 预计美联储将连续加息三次",
      "sourceUrl": "https://www.cls.cn/detail/2555505",
      "publishedAt": "2026-12-07T21:30:51.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【美国银行建议逢低买入美元 预计美联储将连续加息三次】财联社12月8日电，美国银行策略师建议逢低买入美元，因为投资者仍不愿押注这一全球储备货币进一步上涨。该行预计美联储将连续加息三次，并认为美元强势将持续至2027年下半年。该行表示，当美联储结束加息周期、人工智能投资放缓以及能源价格下跌时，美元涨势可能逆转。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f05e84d45fd6",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 64,
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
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
          "score": 31,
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
          "score": 44,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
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
      "eventId": "event_9e320dba578d"
    },
    {
      "title": "AI债务狂潮颠覆美国债市40年格局：投资级公司债规模超过抵押贷款支持证券",
      "sourceUrl": "https://wallstreetcn.com/articles/3787540",
      "publishedAt": "2026-12-07T21:06:31.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "美国债券市场的结构性版图正在被人工智能改写。投资级公司债在彭博美国综合指数中的存量已反超抵押贷款支持证券（MBS），这是1986年以来首次。科技巨头为建设数据中心大举发债，正在从整个经济体中虹吸资本，并可能推高美国政府与购房者的融资成本。\n据彭博数据，今年以来科技企业数百亿美元的巨量发行，推动投资级公司债在该指数中的面值规模升至约8.2万亿美元；受房贷高利率压制，MBS规模约为8.1万亿美元。上一",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d32837929377",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 68,
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 46,
          "reasons": [
            "命中关联主题 3 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_efed72d30ee8"
    },
    {
      "title": "刚果（金）重启钴出口禁令争夺定价权，但巨量库存成“拦路虎”",
      "sourceUrl": "https://wallstreetcn.com/articles/3787539",
      "publishedAt": "2026-12-07T21:06:19.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "全球最大钴供应国刚果（金）正加倍押注出口管控以争夺市场定价权，但面对境内不断膨胀的巨量库存以及内外复杂的政治博弈，这一尝试正变得愈发棘手。\n12月7日，据路透社报道，刚果（金）战略矿产监管机构ARECOMS已宣布再次全面禁止钴出口，直至另行通知。此举旨在遏制近期因需求疲软与高库存引发的价格回调，此前钴价在11月初再次跌破每磅20美元大关。\n尽管去年的出口限制曾成功推动价格翻倍，但供应链此前囤积的大",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c8f8bee8e9e2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 67,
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "美股空头重新集结：标普500期货下跌，未平仓合约回升，12月反弹面临考验",
      "sourceUrl": "https://wallstreetcn.com/articles/3787538",
      "publishedAt": "2026-12-07T21:05:51.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "美股刚刚经历了一轮空头回补推动的反弹，新的看跌信号却开始浮现。\n彭博社援引期货市场持仓数据指出，E-mini标普500期货价格连续第二个交易日下跌，与此同时，未平仓合约（Open Interest，OI）重新增加。这一组合意味着，市场可能正在重新建立空头头寸，12月初的反弹或已开始失去动能。\n此前，11月美股经历了一轮明显调整，AI相关股票遭到抛售，投资者对科技巨头庞大的AI资本开支、投资回报以及",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9221f6c7a31a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 82,
          "reasons": [
            "命中二级市场投教核心主题 3 项"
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
      "eventId": "event_df29d79c8308"
    },
    {
      "title": "今年每月都有巨头中招！美企网络攻击频发，盘点从耐克到DoorDash数十家“受害者”",
      "sourceUrl": "https://wallstreetcn.com/articles/3787536",
      "publishedAt": "2026-12-07T21:05:03.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "美国企业今年遭遇网络攻击的范围持续扩大，从科技巨头、零售商、赌场、邮轮和油轮相关企业，到资产管理公司、医疗机构及外卖平台，多个行业均出现数据泄露或业务中断事件。路透社12月7日汇总了2026年以来数十家美国企业披露或被媒体曝光的网络安全事件，显示网络攻击已成为企业经营面临的普遍风险。\n最新一起事件涉及外卖平台DoorDash。该公司上周披露，攻击者于11月利用AI工具未经授权访问用户信息。12月7",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f049ecab79aa",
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
      "noiseCaps": [
        "主题性汇总"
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
      "title": "美国战略石油储备库存降至1982年有记录以来最低水平",
      "sourceUrl": "https://wallstreetcn.com/articles/3787537",
      "publishedAt": "2026-12-07T21:04:50.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "受中东局势与飓风相关释放计划的双重推动，美国战略石油储备（SPR）原油库存上周进一步下降，跌破1982年建库初期的历史低点，创下有记录以来的最低水平。\n周一，美国能源部公布截至12月4日当周，美国战略石油储备原油库存减少约340万桶，降至2.671亿桶。\n这一数字低于1982年8月创下的2.70455亿桶的历史最低纪录，彼时该储备库刚刚开始注油。\n此次库存加速下滑正值美国全美零售汽油价格持续走低之",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1e6e6aa5ba24",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "利弗莫尔中概股龙头指数收跌0.45%",
      "sourceUrl": "https://www.cls.cn/detail/2555502",
      "publishedAt": "2026-12-07T21:00:37.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【利弗莫尔中概股龙头指数收跌0.45%】财联社12月8日电，利弗莫尔中概股龙头指数收跌0.45%。成分股中，传奇生物、慧荣科技、脑再生科技跌超6%，日月光半导体、南茂科技跌超5%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9e3c35638841",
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
      "title": "美股收盘：三大指数集体收跌、费城半导体指数跌近4% 特斯拉大跌超10%、英伟达近4个交易日累跌16%",
      "sourceUrl": "https://www.cls.cn/detail/2555501",
      "publishedAt": "2026-12-07T21:00:26.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【美股收盘：三大指数集体收跌、费城半导体指数跌近4% 特斯拉大跌超10%、英伟达近4个交易日累跌16%】财联社12月8日电，美股三大指数集体收跌，纳指跌1.49%，标普500指数跌1.02%，道指跌0.67%。费城半导体指数跌3.96%。英伟达跌超5%，连跌4个交易日，累跌16.3%。Anthropic跌约8%，终结7连涨。特斯拉跌超10%，SpaceX跌近3%，消息面上，特斯拉与SpaceX终止",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a2f2023cd29b",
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
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "联合国机构：也门粮食危机加剧 8月初以来近40万人流离失所",
      "sourceUrl": "https://www.cls.cn/detail/2555498",
      "publishedAt": "2026-12-07T20:32:56.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【联合国机构：也门粮食危机加剧 8月初以来近40万人流离失所】财联社12月8日电，联合国人道主义事务协调厅当地时间12月7日发布警告称，也门粮食安全形势持续恶化。世界粮食计划署数据显示，政府控制区粮食消费状况已连续第七个月恶化，10月近四分之三家庭无法满足最低食品需求。联合国人道主义事务协调厅称，自8月初以来，也门已有近40万人流离失所。联合国人权办公室核实，冲突已造成372名平民伤亡，其中101",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_da986401954f",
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
      "title": "欧洲议会经济与货币事务委员会投票支持德科斯出任欧洲央行行长",
      "sourceUrl": "https://www.cls.cn/detail/2555497",
      "publishedAt": "2026-12-07T20:16:04.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【欧洲议会经济与货币事务委员会投票支持德科斯出任欧洲央行行长】财联社12月8日电，欧洲议会经济与货币事务委员会当地时间12月7日发表声明称，该委员会当天投票支持现任国际清算银行总经理、西班牙央行前行长巴勃罗·埃尔南德斯·德科斯出任下一任欧洲中央银行行长。根据声明内容，委员会当天以41票赞成、1票反对、4票弃权的投票结果，支持欧盟理事会关于任命德科斯的提议。该提议将提交欧洲议会12月全体会议进行投票",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_99a31318eb92",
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
        "行业动态",
        "快讯"
      ],
      "eventId": "event_afd95bcad936"
    },
    {
      "title": "财联社12月8日电，美国10月消费者信贷环比增加61.54亿美元，预估增加131亿美元。",
      "sourceUrl": "https://www.cls.cn/detail/2555496",
      "publishedAt": "2026-12-07T20:01:33.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日电，美国10月消费者信贷环比增加61.54亿美元，预估增加131亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c140e6851d69",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "含可核对要素"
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
      "title": "买币巨亏、押币还债又遇巨震：特朗普旗下上市公司撞上AI加密风暴",
      "sourceUrl": "https://www.cls.cn/detail/2555494",
      "publishedAt": "2026-12-07T19:58:17.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 史正丞）就在上周一Anthropic密码学论文发布同日，美国总统特朗普麾下的上市公司刚完成一笔交易：用手里录得巨额浮亏的比特币作担保，借入4.5亿美元还钱。\n两天后，美国国家安全局（NSA）敦促国家安全系统的运营方和供应商，立即加快向后量子密码技术迁移。尽管各方均强调最新AI进展并不涉及比特币底层算法，依然触发比特币从6万美元的年内低位，向着4万美元俯冲的势头。\n\n（截至",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2a87e99f2e8b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "含可核对要素"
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
      "title": "财联社12月8日电，芝商所推出美国国债现货清算服务CME SECURITIES CLEARING。",
      "sourceUrl": "https://www.cls.cn/detail/2555492",
      "publishedAt": "2026-12-07T19:32:40.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日电，芝商所推出美国国债现货清算服务CME SECURITIES CLEARING。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e1c350d0f455",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 46,
      "rawScore": 46,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "国际原油期货结算价收跌近2%",
      "sourceUrl": "https://www.cls.cn/detail/2555491",
      "publishedAt": "2026-12-07T19:32:16.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【国际原油期货结算价收跌近2%】财联社12月8日电，国际原油期货结算价收跌近2%。WTI原油期货1月合约结算价报81.59美元/桶，跌幅1.88%。布伦特原油期货2月合约结算价报89.89美元/桶，跌幅1.9%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_7693d3c3db6c",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "无口径收益宣传"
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "巴西计划和预算部长莫雷蒂：巴西的收入措施将在2027年增加220亿雷亚尔",
      "sourceUrl": "https://www.cls.cn/detail/2555490",
      "publishedAt": "2026-12-07T19:22:27.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【巴西计划和预算部长莫雷蒂：巴西的收入措施将在2027年增加220亿雷亚尔】财联社12月8日电，巴西计划和预算部长莫雷蒂表示，巴西的收入措施将在2027年增加220亿雷亚尔。关于免征所得税证券的法令将改变适用于这些证券的IOF税，不影响现有股票。关于免税证券的法令是合理的，因为这些工具对公共债务管理产生了影响。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_79100eb277e6",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 47,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "在岸人民币兑美元较上周五夜盘收盘跌12点",
      "sourceUrl": "https://www.cls.cn/detail/2555489",
      "publishedAt": "2026-12-07T19:10:06.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "【在岸人民币兑美元较上周五夜盘收盘跌12点】财联社12月8日电，在岸人民币兑美元（CNY）北京时间03:00收报6.6662元，较上周五夜盘收盘跌12点。成交量474.11亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9d609b0f3215",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "礼来宣布300亿美元回购，减肥药破纪录：80周减重25.7%，正面击败Zepbound",
      "sourceUrl": "https://wallstreetcn.com/articles/3787530",
      "publishedAt": "2026-12-07T19:05:38.000Z",
      "fetchedAt": "2026-12-08T02:11:37.769Z",
      "timeConfidence": "source",
      "summary": "礼来公司新一代减肥药retatrutide在三期直接对比试验中首次在减重效果上超越Zepbound，成为迄今临床试验中疗效最强的肠促胰素类减肥药物。这一数据不仅为retatrutide的商业化奠定基础，也可能帮助礼来将其在肥胖症治疗市场的主导地位延续至下一个十年。\n礼来周一公布数据显示，在80周的三期临床试验中，retatrutide组患者平均减轻体重25.7%，约68磅；而Zepbound组同期",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1183883a6e68",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 50,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 5,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 28,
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
      "title": "财联社12月8日电，伊朗外长称，若美伊恢复核谈判 伊朗准备采取国际原子能机构相关措施。",
      "sourceUrl": "https://www.cls.cn/detail/2555488",
      "publishedAt": "2026-12-07T19:05:07.000Z",
      "fetchedAt": "2026-12-07T21:58:39.473Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日电，伊朗外长称，若美伊恢复核谈判 伊朗准备采取国际原子能机构相关措施。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_0f16da520625",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 40,
      "rawScore": 40,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 13,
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
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 13,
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
      "title": "欧央行管委Nagel：如果下周四加息，不应感到意外",
      "sourceUrl": "https://wallstreetcn.com/articles/3787533",
      "publishedAt": "2026-12-07T19:00:11.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "欧洲央行政策委员会成员Joachim Nagel表示，下周加息不应令市场感到意外，当前通胀压力面临持续固化的风险。欧洲央行已连续两次加息，市场普遍预期本轮加息将延续。\nNagel周四在德国科堡发表讲话称，目前尚未观察到明显的二次效应，也看不到工资-价格螺旋上升的迹象，但他同时警告，能源价格高企时间越长，向其他价格分项传导的可能性就越大。\n若如期加息，欧洲央行存款利率将升至2.75%，逼近足以抑制需",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b82904e83414",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 11,
        "recency": 13,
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
          "score": 27,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 84,
          "reasons": [
            "命中二级市场投教核心主题 3 项"
          ]
        },
        "privateFundSales": {
          "score": 27,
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
      "eventId": null,
      "timeFixed": true
    },
    {
      "title": "黄仁勋复职惹官司！英伟达董事会遭股东起诉，指调查未完便仓促决定",
      "sourceUrl": "https://wallstreetcn.com/articles/3787535",
      "publishedAt": "2026-12-07T18:24:48.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "英伟达（NVDA）董事会因黄仁勋复职决定遭遇最新法律挑战。\n据美东时间12月7日周一的报道，一名投资者日前指控董事会在针对黄仁勋的独立调查尚未结束时便让其重掌公司，违反董事受托责任。黄仁勋上周在国会接连接受闭门和公开作证“拷问”后，这是媒体爆出的首起直接针对他复职决策的诉讼。\n投资者诉讼的消息传出后，周一美股午盘时段，英伟达（NVDA）股价保持6%以上的盘中跌幅。在财务内控、董事会治理及监管审查多",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9a68511aa903",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 76,
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 14,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 40,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 53,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 40,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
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
      "title": "纽约联储调查：一年期通胀预期降至3.49%，创18个月最大降幅，失业担忧升至3月来最高",
      "sourceUrl": "https://wallstreetcn.com/articles/3787534",
      "publishedAt": "2026-12-07T17:56:29.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "美国消费者的通胀忧虑正在消退，但对个人就业的担忧却悄然升温。\n纽约联储周一发布的调查显示，11月一年期通胀预期出现18个月来最大单月降幅，主因汽油价格回落——这一效果连美联储连续加息都未能实现。与此同时，受访者对自身失业风险的担忧升至2025年3月以来最高水平，折射出当前劳动力市场\"低招聘、低解雇\"格局下消费者心态的深层矛盾。\n具体而言，一年期通胀预期中位数环比下降0.42个百分点至3.49%，大",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_bbfce3a09acb",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 28,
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
      "eventId": null
    },
    {
      "title": "Northern Star拒绝Gold Fields Ltd价值259亿美元的加价收购提案",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3703655",
      "publishedAt": "2026-12-07T17:35:38.000Z",
      "fetchedAt": "2026-12-08T02:13:52.701Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_fe8c40070016",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 13,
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
      "title": "美元不冲上110，金银难言底？策略师警告：贵金属或面临数年深度调整",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3703650",
      "publishedAt": "2026-12-07T17:34:01.000Z",
      "fetchedAt": "2026-12-08T02:13:52.701Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_2f40af9b6224",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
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
          "score": 16,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 16,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 38,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "新股解读|携多家老字号保济元和敲开港股大门，政策暖风下成长势能有多大？",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3703651",
      "publishedAt": "2026-12-07T17:34:01.000Z",
      "fetchedAt": "2026-12-08T02:13:52.701Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_aa069275c50e",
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
      "eventId": "event_c68d651d4ff9"
    },
    {
      "title": "港股公告掘金 | 酷芯今日上市 香港公开发售获4515.73倍认购 暗盘收涨逾1倍",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3703652",
      "publishedAt": "2026-12-07T17:34:01.000Z",
      "fetchedAt": "2026-12-08T02:13:52.701Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_aa4b61fc2b10",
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
      "eventId": "event_c68d651d4ff9"
    },
    {
      "title": "纽约联储最新调查：美国消费者通胀预期降温 家庭财务前景改善",
      "sourceUrl": "https://www.cls.cn/detail/2555471",
      "publishedAt": "2026-12-07T17:13:46.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 史正丞）就在美联储即将召开年内最后一次议息会议前夕，纽约联储最新发布的消费者调查显示，随着汽油等日常开支的涨价预期降温，美国消费者对未来物价上涨的担忧有所缓解，对自身财务前景的看法也出现改善。\n\n（来源：纽约联储）\n北京时间周二凌晨出炉的数据显示，美国消费者对未来一年通胀预期的中值由10月的3.9%降至3.5%，下降0.4个百分点；未来三年通胀预期由3.3%降至3.2%，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a540e5ed955d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "含可核对要素"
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
      "title": "欧洲央行新一任掌门释放政策信号：支持渐进加息 必要时将果断出手遏制通胀",
      "sourceUrl": "https://www.cls.cn/detail/2555469",
      "publishedAt": "2026-12-07T17:00:07.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月8日讯（编辑 牛占林）面对能源价格上涨、地缘政治冲突以及全球贸易格局重塑带来的通胀压力，欧洲央行下一任行长候选人巴勃罗·埃尔南德斯·德科斯最新释放出明确信号：支持欧洲央行采取审慎、渐进的加息策略，但如果通胀形势需要，也准备果断采取行动。\n当地时间周一，德科斯在欧洲议会经济和货币事务委员会接受任命听证时表示，维护物价稳定仍是央行的首要职责。在当前高度不确定的环境下，政策制定者不能以等待更",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b59ba59925a5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 62,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
        "evidence": 9,
        "recency": 13,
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
          "score": 43,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_afd95bcad936"
    },
    {
      "title": "瑞银交易台：沃什若比市场更鹰，美股回前低；不鹰则黄金赢",
      "sourceUrl": "https://wallstreetcn.com/articles/3787531",
      "publishedAt": "2026-12-07T16:43:11.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "美联储即将释放的政策信号，正成为左右美股与黄金走势的关键变量。市场眼下最大的悬念，不只是美联储是否继续加息，而是沃什会不会比投资者预想的更加鹰派。\n瑞银交易台最新报告指出，当前市场正处于一种罕见的“双峰分布”之中：企业对经济和AI需求保持乐观，投资者却普遍转向悲观。两种情绪的巨大落差，使得美联储的政策表态成为决定市场下一步方向的重要分水岭。\n瑞银给出了两种截然不同的市场情景：如果美联储的鹰派程度超",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_aa6065ca584c",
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
          "score": 59,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "该跌不跌？黄金两周涨近一成，美元或已见顶",
      "sourceUrl": "https://wallstreetcn.com/articles/3787532",
      "publishedAt": "2026-12-07T16:30:41.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "黄金市场正在释放一个值得关注的信号：影响金价的核心逻辑，可能正在发生变化。\n尽管市场美联储本周大概率继续加息，但就业市场降温意味着后续紧缩空间可能有限，美元也可能已经接近阶段性顶部。过去两周，黄金累计上涨近10%，从11月25日每盎司约3426美元的15个月低点反弹至约3770美元。市场正在提前交易美联储加息周期接近尾声的可能性。\n美国就业数据意外疲软，成为这轮反弹的重要催化剂。11月就业岗位减少",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f6952958c972",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 28,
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
      "eventId": null
    },
    {
      "title": "日本三季度GDP下修，消费疲软与出口承压拖累经济",
      "sourceUrl": "https://cn.investing.com/news/economic-indicators/article-3703546",
      "publishedAt": "2026-12-07T16:07:09.000Z",
      "fetchedAt": "2026-12-08T02:13:52.767Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_e1106f5e627f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 46,
      "rawScore": 46,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "从银行到律所，AI威胁加密安全的消息让咨询电话响到午夜",
      "sourceUrl": "https://www.cls.cn/detail/2555436",
      "publishedAt": "2026-12-07T15:42:01.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日讯（编辑 赵昊）美国国家安全局（NSA）就人工智能（AI）可能威胁加密系统发出预警后，美国企业正加紧排查自身风险。\n政府官员和企业高管表示，用于保护敏感数据的现有加密工具尚未被攻破。眼下企业急于弄清的是，自己还有多少时间完成升级。\n11月30日，Anthropic表示，其AI系统发现了一种算法，甚至有可能破解最先进的加密系统。\n12月2日，NSA披露，多家AI公司已向政府通报了对密",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4dfe325599e3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 54,
      "rawScore": 54,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "国际清算银行：这一轮AI产业链抛售潮是“健康调整”",
      "sourceUrl": "https://www.cls.cn/detail/2555432",
      "publishedAt": "2026-12-07T15:31:03.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日讯（编辑 牛占林）面对自今年10月以来AI相关企业市值大幅缩水，全球央行的重要协调机构——国际清算银行(BIS)却给出了相对积极的判断：这轮抛售有助于市场重新审视企业的盈利能力和现金流，目前尚未出现失序性抛售迹象。\n不过，BIS同时发出另一项警告：随着科技巨头和芯片制造商不断加大债务融资力度，AI行业未来可能与各国政府争夺投资者资金，进而给债券市场带来新的压力。\n当地时间周一，BI",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a88189bbe74f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项"
          ]
        },
        "privateFundSales": {
          "score": 34,
          "reasons": [
            "命中关联主题 2 项"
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
      "title": "6亿元收购拟1元脱手 美晨科技欲转让赛石园林100%股权|速读公告",
      "sourceUrl": "https://www.cls.cn/detail/2555429",
      "publishedAt": "2026-12-07T15:24:49.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "面对每天上千份上市公司公告该看哪些？重大事项公告动辄几十页几百页重点是啥？公告里一堆专业术语不知道算利好还是利空？请看财联社公司新闻部《速读公告》栏目，我们派驻全国的记者们将于公告当晚为您带来准确、快速、专业的解读。\n\n财联社12月7日讯（记者 肖良华）7日晚间，美晨科技(300237.SZ)公告称拟1元出售赛石园林100%股权，聚焦非轮胎橡胶业务。\n美晨科技表示，公司拟出售全资子公司杭州赛石园林",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_510fbe737485",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "聚焦集采落地：国产“械”造从拼营销，转向拼产品力",
      "sourceUrl": "https://www.cls.cn/detail/2555426",
      "publishedAt": "2026-12-07T15:10:36.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月7日讯（记者 徐红）听不见的代价，远比我们以为的更沉重。\n对还没来得及咿呀学语的幼儿来说，耳朵是通往语言世界的第一扇门。一旦这扇门悄然关上，语言发育的基石便轰然坍塌。若错过及时干预，往往留下永久性缺陷，让孩子困在无声的孤岛里。\n对老年人，听力衰退从来不是“老了耳背”这么简单，它更像是一条通往认知深渊的滑坡。大规模追踪数据揭示，重度听损老人若未干预，罹患痴呆的风险比常人高出约四成",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ca7182be398a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 54,
      "rawScore": 54,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 3,
        "recency": 13,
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
          "score": 18,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 18,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 18,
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
      "title": "重整终止！*ST开元走到退市边缘|速读公告",
      "sourceUrl": "https://www.cls.cn/detail/2555409",
      "publishedAt": "2026-12-07T15:04:26.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "面对每天上千份上市公司公告该看哪些？重大事项公告动辄几十页几百页重点是啥？公告里一堆专业术语不知道算利好还是利空？请看财联社公司新闻部《速读公告》栏目，我们派驻全国的记者们将于公告当晚为您带来准确、快速、专业的解读。\n\n财联社12月7日讯（记者 黄路）*ST开元（300338.SZ）历时一年多的预重整进程画上句号。今晚，该公司公告显示，长沙中院裁定准许债权人长沙开元仪器撤回重整申请，同步通知终止公",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f926c2d3d5ab",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 57,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 3,
        "recency": 13,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "中长期资金入市迎“增量政策”，社保基金权益配置空间有望拓宽",
      "sourceUrl": "https://www.yicai.com/news/103471773.html",
      "publishedAt": "2026-12-07T14:46:41.000Z",
      "fetchedAt": "2026-12-07T15:19:36.747Z",
      "timeConfidence": "source",
      "summary": "田立辉认为，虽然权益类投资“不得高于40%”的上限没有变，但债券基金、货币基金被划入信用固收类投资中，有望释放过去被挤占的权益类额度。\n不过他多第一财经表示，更为关键的不在于权益仓位，而在于社保基金能否成为行为模式意义以上的“压舱石”。\n\n“在别人被迫卖出的时候，有人可以因为考核窗口足够长而选择持有甚至买入。这才是‘长钱长投’最稀缺的制度产出。”田利辉说。拓宽权益投资空间，放宽单一标的限制，强化长",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_647ca03d36a0",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 70,
      "rawScore": 70,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 5,
        "recency": 13,
        "actionability": 10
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
          "score": 50,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 81,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "史上最大合并案谈崩了，马斯克雄心暂时“告吹”",
      "sourceUrl": "https://www.yicai.com/news/103471778.html",
      "publishedAt": "2026-12-07T14:46:26.000Z",
      "fetchedAt": "2026-12-07T15:19:36.747Z",
      "timeConfidence": "source",
      "summary": "在特斯拉年度股东大会上，马斯克只字未提与SpaceX合并事宜。马斯克旗下两家核心公司合并的设想将暂时搁置。\n\n当地时间12月7日，特斯拉、SpaceX均向美国证券交易委员会（SEC）提交文件，宣布终止潜在业务合并的谈判。据介绍，两家公司的特别委员会一直在就相关条款进行谈判，但未能达成一致，其中包括价格、估值等事项。特斯拉、SpaceX特别委员会已解散。SpaceX还在文件中表示，公司将继续专注于执",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d67e952b973c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
          "score": 47,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "朱忠明会见韩国首尔市市长，共同签署两市深化友好交流备忘录",
      "sourceUrl": "https://www.yicai.com/news/103471779.html",
      "publishedAt": "2026-12-07T14:46:07.000Z",
      "fetchedAt": "2026-12-07T15:19:36.747Z",
      "timeConfidence": "source",
      "summary": "促进人文相知，增进民众友谊，为两地民众创造更大福祉。上海市市长朱忠明今天（12月7日）会见了韩国首尔市市长吴世勋一行，并共同签署两市深化友好交流备忘录。\n\n朱忠明说，中韩是友好近邻和战略合作伙伴。上海与首尔交往密切、友谊深厚，建立友好交流关系以来，取得丰硕合作成果。当前，上海正在按照习近平主席的战略擘画，加快建成具有世界影响力的社会主义现代化国际大都市。首尔是韩国的经济、金融和商业中心。我们将认真",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0356fe298bdc",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 46,
      "rawScore": 46,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
      "title": "独家|国家级基金领投，航空机载系统民企融资创纪录",
      "sourceUrl": "https://www.cls.cn/detail/2555408",
      "publishedAt": "2026-12-07T14:43:45.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月7日讯（记者 黄心怡）今日，《科创板日报》记者独家获悉，航空核心机载系统厂商柘飞航空宣布完成新一轮融资，由国家级基金中国互联网投资基金领投，白云金控、顺为资本、浦东创投等新老股东跟投。\n本轮融资金额数千万元，为2026年国内航空核心机载系统民营企业最大单笔融资之一。\n珠海航展期间，柘飞航空首次披露技术品牌XZEPHYR INSIDE，携飞控、飞管、智能飞行及能源管理四大核心系统",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_bcb78371ba3b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 54,
      "rawScore": 54,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 3,
        "recency": 13,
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
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 22,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 35,
          "reasons": [
            "命中私募销售运营核心主题 1 项"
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
      "title": "“饺子第一股”上市首日平收 B+轮投资人账面浮亏约25%",
      "sourceUrl": "https://www.cls.cn/detail/2555407",
      "publishedAt": "2026-12-07T14:38:37.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月7日讯（记者 徐赐豪），今日，袁记云饺母公司袁记食品集团股份有限公司（以下简称袁记食品）在港交所主板挂牌，成为港股中式饺子第一股。\n今日开盘25.26港元/股，较发行价24.48港元/股上涨约3.2%，不过盘中一度下探24.26港元跌破发行价，最终收报24.48港元，与发行价持平，总市值32.73亿港元，按当日汇率折算，这个市值约合28.02亿元人民币，低于B+轮的投后估值。\n",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_11b9498fd4a2",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 72,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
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
      "title": "财联社12月7日电，美股新云公司盘初普跌，IREN、NEBIUS跌超7%，Applied Optoelectronics跌超6%，CoreWeave跌超3%。",
      "sourceUrl": "https://www.cls.cn/detail/2555410",
      "publishedAt": "2026-12-07T14:35:17.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，美股新云公司盘初普跌，IREN、NEBIUS跌超7%，Applied Optoelectronics跌超6%，CoreWeave跌超3%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_0b325736ff99",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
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
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "比特币暴跌后何时企稳？德银指出三大关键信号",
      "sourceUrl": "https://www.cls.cn/detail/2555403",
      "publishedAt": "2026-12-07T14:35:12.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日讯（编辑 夏军雄）在经历上周的重挫后，比特币正在反弹。但对于希望确认这轮惨烈抛售已经结束的投资者而言，可能还需要等待相当长一段时间。\n德意志银行分析师玛丽昂·拉布雷（Marion Laboure）12月7日表示，在市场对比特币的信心显著恢复之前，有三个值得关注的信号：比特币能否收复关键价位、比特币ETF资金流出能否停止，以及能否拿出一套可信的方案，保护比特币网络免受未来量子计算技术",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_770c3cefb931",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 62,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 3,
        "recency": 13,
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
          "score": 27,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 62,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 36,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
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
      "title": "印度加息周期未完？通胀突破容忍上限，市场预计利率明年4月升至6.25%",
      "sourceUrl": "https://wallstreetcn.com/articles/3787529",
      "publishedAt": "2026-12-07T14:33:27.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "印度通胀压力再度升温，进一步加息的可能性正在上升。尽管印度央行上周已超预期加息50个基点，但通胀仍突破6%的政策容忍上限，令市场开始讨论下一轮紧缩何时到来。目前，经济学家对于2月是否再次加息存在明显分歧，但主流预期指向明年4月将利率上调至6.25%。\n12月7日，据彭博在上周五政策决议后对经济学家的最新调查，印度储备银行（RBI）预计将在明年2月维持基准利率于6%不变，4月再加息25个基点至6.2",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fd07a0243011",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 63,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
        "actionability": 8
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
          "score": 37,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 85,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 28,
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
      "eventId": null
    },
    {
      "title": "暌违五年，华创合成欲再冲北交所",
      "sourceUrl": "https://wallstreetcn.com/articles/3787528",
      "publishedAt": "2026-12-07T14:33:16.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "北交所上市之路又迎来“回头客”。\n近期，华创合成制药股份有限公司（下称“华创合成”）宣布已完成北交所上市辅导备案，正式进入上市辅导期，辅导机构为江海证券。\n华创合成是一家集药品研发、生产、销售为一体的高新技术医药企业，其中中成药是华创合成的生意重心，2025年贡献了超九成收入。\n近年来，中药企业在北交所的上市之路并不顺利。北交所开市五年多来，多家中药企业曾尝试闯关，却均以失败告终。\n华创合成也不例",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_462bc25c4017",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 57,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 24,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 46,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "利弗莫尔中概股龙头指数盘初下跌0.36%",
      "sourceUrl": "https://www.cls.cn/detail/2555406",
      "publishedAt": "2026-12-07T14:31:51.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【利弗莫尔中概股龙头指数盘初下跌0.36%】财联社12月7日电，利弗莫尔中概股龙头指数盘初下跌0.36%。成分股中，日月光投控跌6.88%，慧荣科技跌6.55%，南茂跌5.98%，台积电跌4.72%，联电跌4.12%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6a52e7e8061b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
          "score": 16,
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
      "title": "美股纳指低开1.4% 英伟达跌超6% 特斯拉跌超11%",
      "sourceUrl": "https://www.cls.cn/detail/2555405",
      "publishedAt": "2026-12-07T14:31:06.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【美股纳指低开1.4% 英伟达跌超6% 特斯拉跌超11%】财联社12月7日电，美股三大指数涨跌不一，道琼斯指数涨0.08%，标普500指数跌0.65%，纳斯达克综合指数跌1.36%。芯片股集体下挫，闪迪跌超8%，美光科技、英伟达跌超6%，AMD、西部数据、希捷科技跌超5%，ARM、海力士、英特尔跌超4%，台积电、Cerebras、应用材料、博通、应用材料跌超3%。美股“科技七巨头”涨跌不一，与Sp",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_179f7d351405",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 63,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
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
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "奥迪监事会一致支持在美国建设自有工厂 项目仍待大众集团批准",
      "sourceUrl": "https://www.cls.cn/detail/2555404",
      "publishedAt": "2026-12-07T14:29:31.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【奥迪监事会一致支持在美国建设自有工厂 项目仍待大众集团批准】财联社12月7日电，奥迪监事会一致支持在美国建设奥迪自有制造工厂的计划，但项目仍需获得大众集团监事会批准。工厂选址、投资金额及建设时间表将在项目获得最终批准后公布。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c03faf59d946",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 46,
      "rawScore": 46,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月7日电，印度贸易部长戈亚尔表示，印度本财年出口有望达到1万亿美元。",
      "sourceUrl": "https://www.cls.cn/detail/2555402",
      "publishedAt": "2026-12-07T14:22:19.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，印度贸易部长戈亚尔表示，印度本财年出口有望达到1万亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_66bfa35e8b66",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "含可核对要素"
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
      "title": "瑶芯微（上海）电子科技股份有限公司通过港交所上市聆讯",
      "sourceUrl": "https://www.cls.cn/detail/2555400",
      "publishedAt": "2026-12-07T14:15:41.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【瑶芯微（上海）电子科技股份有限公司通过港交所上市聆讯】财联社12月7日电，利弗莫尔证券显示，瑶芯微（上海）电子科技股份有限公司更新聆讯后资料集，意味着该公司港交所IPO通过聆讯。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ebb0ea1aab64",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 25,
          "reasons": [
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "政治局会议定调明年经济工作，内需与就业同列突出位置",
      "sourceUrl": "https://www.yicai.com/news/103471741.html",
      "publishedAt": "2026-12-07T14:10:29.000Z",
      "fetchedAt": "2026-12-07T15:19:36.747Z",
      "timeConfidence": "source",
      "summary": "加力稳就业、稳企业、稳市场、稳预期，推动经济持续向新向优向好发展。“明年经济工作要坚持稳中求进、以进促稳，保持宏观政策基本稳定，强化宏观政策与改革举措协同配合。”12月7日，中共中央政治局召开会议，分析研究2027年经济工作，为“十五五”开局之后的关键一年定下政策基调。\n\n会议强调，做好明年经济工作，要以习近平新时代中国特色社会主义思想为指导，深入贯彻党的二十大和二十届历次全会精神，完整准确全面贯",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_12e1c9233eb3",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 40,
      "rawScore": 40,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 3,
        "recency": 13,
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
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 44,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 22,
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
      "eventId": "event_fdd822e66033"
    },
    {
      "title": "11月ABS发行重回2000亿，16单数据资产项目拟募资额349亿遭终止",
      "sourceUrl": "https://www.cls.cn/detail/2554859",
      "publishedAt": "2026-12-07T14:08:08.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日讯（编辑 李响 实习生 赵睿铭） 资产证券化（ABS）市场11月迎来阶段性回暖，但结构性分化特征明显，16单数据资产项目遭终止，拟募资额349亿悉数退场。\n财联社据机构研报数据统计，11月国内ABS发行回暖，单月发行规模重回2000亿元以上，环比增长18%。\n但与此同时，结构分化，沪深两市共有34单ABS项目终止审核，其中数据资产ABS占比突出，共有16单项目悉数退场，拟募资349",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3e6ccdc888b6",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 63,
      "rawScore": 63,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
        "actionability": 8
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
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 47,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 34,
          "reasons": [
            "命中关联主题 2 项"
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
      "title": "【公告全知道】华为昇腾+华为盘古+国产操作系统+人工智能！公司已联合昇腾重磅发布云鼎工业视觉智能一体机",
      "sourceUrl": "https://www.cls.cn/detail/2555375",
      "publishedAt": "2026-12-07T14:07:47.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_31168793042b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 37,
      "rawScore": 37,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 0,
        "recency": 13,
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
          "score": 11,
          "reasons": [
            "与该场景关联度较弱"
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月7日电，威瑞森（Verizon）将以约65亿美元收购Fidium，预计交易将于2028年初完成。",
      "sourceUrl": "https://www.cls.cn/detail/2555394",
      "publishedAt": "2026-12-07T14:02:41.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，威瑞森（Verizon）将以约65亿美元收购Fidium，预计交易将于2028年初完成。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a45ad114f602",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月7日晚间新闻精选",
      "sourceUrl": "https://www.cls.cn/detail/2555391",
      "publishedAt": "2026-12-07T14:01:44.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【财联社12月7日晚间新闻精选】\n1、中共中央政治局12月7日召开会议，分析研究2027年经济工作；完善资本市场稳市机制，促进资本市场平稳健康发展。\n2、两部门公布《全国社会保障基金境内投资管理办法》，社保基金投资股票、存托凭证、混合型证券投资基金等合计不得高于40%。\n3、央行数据显示，中国11月末黄金储备报7894万盎司，已连续第25个月增持黄金。\n4、美银预计存储芯片景气将延续至2030年，",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_955bcf4d00d1",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 71,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 20,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "regDocument": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 70,
      "passesTierGate": true,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 85,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月7日电，Array将以15亿美元的价格向威瑞森（Verizon）出售其全部C波段频谱许可证。",
      "sourceUrl": "https://www.cls.cn/detail/2555393",
      "publishedAt": "2026-12-07T14:01:39.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，Array将以15亿美元的价格向威瑞森（Verizon）出售其全部C波段频谱许可证。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_af34c8733bd3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月7日电，洲际交易所罗布斯塔咖啡期货下跌逾3%，至每吨2,781美元。",
      "sourceUrl": "https://www.cls.cn/detail/2555392",
      "publishedAt": "2026-12-07T13:58:56.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，洲际交易所罗布斯塔咖啡期货下跌逾3%，至每吨2,781美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_90b74eb32b50",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月7日电，欧洲央行行长候选人德科斯表示，他将随时准备采取行动以维护物价稳定；将继续推动欧洲央行更加多元化。",
      "sourceUrl": "https://www.cls.cn/detail/2555390",
      "publishedAt": "2026-12-07T13:54:04.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，欧洲央行行长候选人德科斯表示，他将随时准备采取行动以维护物价稳定；将继续推动欧洲央行更加多元化。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_da03a1b75145",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 54,
      "rawScore": 54,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
          "score": 16,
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
      "eventId": "event_afd95bcad936"
    },
    {
      "title": "财联社12月7日电，美股三大股指期货延续跌势，纳斯达克100指数期货跌幅达1.3%，标普500指数期货下跌0.5%。",
      "sourceUrl": "https://www.cls.cn/detail/2555389",
      "publishedAt": "2026-12-07T13:52:57.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日电，美股三大股指期货延续跌势，纳斯达克100指数期货跌幅达1.3%，标普500指数期货下跌0.5%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_fbd49b25de9a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 63,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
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
      "eventId": "event_df29d79c8308"
    },
    {
      "title": "【风口研报·洞察】政治局会议定调“努力稳住房地产市场”，分析师看好行业供需两端支持政策仍值得期待，短期新房供给减少、二手房市场分流有望贡献结构性机会；...",
      "sourceUrl": "https://www.cls.cn/detail/2554868",
      "publishedAt": "2026-12-07T13:43:33.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_cc07ba09c9d3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 41,
      "rawScore": 41,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 0,
        "recency": 13,
        "actionability": 8
      },
      "evidenceBreakdown": {},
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
          "score": 11,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 33,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 20,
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
      "title": "CoreWeave维持2026财年资本支出指引在370亿至390亿美元 高于市场预期",
      "sourceUrl": "https://www.cls.cn/detail/2555386",
      "publishedAt": "2026-12-07T13:42:11.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【CoreWeave维持2026财年资本支出指引在370亿至390亿美元 高于市场预期】财联社12月7日电，CoreWeave维持2026财年营收指引在130亿至133亿美元，市场预期为131.4亿美元。CoreWeave维持2026财年资本支出指引在370亿至390亿美元，高于市场预期的331.3亿美元。CoreWeave预计将获得超过15亿美元的新增客户预付款。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_40acd1a422ae",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "模型重回前沿、自建八成基建、全员Founder Mode：MiniMax股价两周翻倍的背后",
      "sourceUrl": "https://wallstreetcn.com/articles/3787527",
      "publishedAt": "2026-12-07T13:42:05.000Z",
      "fetchedAt": "2026-12-07T21:58:19.870Z",
      "timeConfidence": "source",
      "summary": "过去两周，MiniMax的股价从低点一路狂飙。\n11月25日，MiniMax股价一度跌至86.8港元，创下上市以来新低。8天后，新一代旗舰模型M4发布，次日盘中大涨超40%。\n从参数规模、架构创新、国产算力适配到定价策略，国内外顶尖投行从各个角度对 M4 进行了\"花式夸夸\"。\n“重回国模前沿”“多模态能力突出”“国产算力适配有望减轻高端芯片约束”等评价频频出现在国内机构研报中；摩根士丹利等海外投行",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c32dd26bc40a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 57,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 8,
        "recency": 13,
        "actionability": 8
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
          "score": 43,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "中国连续25个月增持黄金储备 11月增加64万盎司",
      "sourceUrl": "https://finance.caixin.com/2026-12-07/102512973.html",
      "publishedAt": "2026-12-07T13:39:17.000Z",
      "fetchedAt": "2026-12-07T15:18:59.985Z",
      "timeConfidence": "source",
      "summary": "受金价下挫影响，尽管中国近半年来单月增持黄金规模明显增加，但折算为美元后黄金储备价值已经从2026年8月的最高位3500亿美元下降至11月的2883亿美元\n       　　【财新网】11月中国黄金储备继续增加，外汇储备规模因汇率折算等原因微降。\n　　2026年12月7日国家外汇管理局发布的最新官方储备数据显示，截至11月末，中国官方持有黄金规模7894万盎司，较上月末增加64万盎司。这次的单月增",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1d65989d9e7c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 53,
      "rawScore": 53,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股公告精选｜牧原股份11月商品猪销售额同比降逾两成 保利置业集团年内销售收入约390亿元",
      "sourceUrl": "https://www.cls.cn/detail/2555373",
      "publishedAt": "2026-12-07T13:35:35.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日讯（编辑 冯轶）财联社为您带来今日港股重要公告\n1）公司要闻\n牧原股份(02714.HK)：2026年11月商品猪销售收入约人民币68.87亿元，同比下降26.65%。均价每公斤约人民币8.93元，同比下降22.75%。\n保利置业集团(00119.HK)：前11月累计合同销售额390亿元，同比减少18.24%。\n龙湖集团(00960.HK)：前11个月累计实现总合同销售金额人民币2",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_371a6e53e9cf",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 14,
        "recency": 13,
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
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 41,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 19,
          "reasons": [
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_c68d651d4ff9"
    },
    {
      "title": "英伟达监管逆风叠加网络安全担忧 拖累纳指期货跌超1%｜今夜看点",
      "sourceUrl": "https://www.cls.cn/detail/2555380",
      "publishedAt": "2026-12-07T13:35:26.000Z",
      "fetchedAt": "2026-12-07T21:58:54.835Z",
      "timeConfidence": "source",
      "summary": "财联社12月7日讯（编辑 李莹）周一美股盘前，美股三大期指涨跌不一。科技股走弱，纳指期货跌超1%。市场担心英伟达的管理层危机、芯片流向审查和推迟提交季报等问题继续发酵，网络攻击频发也进一步压制了投资者情绪。欧洲主要股指涨跌互现。\n\n\n特斯拉终止了与SpaceX的合并谈判，股价随之大跌。截至发稿，特斯拉盘前跌超8%。\n英伟达首席执行官黄仁勋将于美东时间本周四（12月10日）再度赴国会，出席美国众议院",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5fb1a13b684f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 76,
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 14,
        "recency": 13,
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
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
        "对展业/配置/合规有直接影响",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 40,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 75,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 49,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "【电报解读】80周平均减重25.7%！礼来减肥药Retatrutide头对头试验胜过替尔泊肽，机构看好减重药物有望成为代谢领域的新一代基石药物，这家公司已布局兼具GLP-1...",
      "sourceUrl": "https://www.cls.cn/detail/2555303",
      "publishedAt": "2026-12-07T13:34:16.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_776bae5f49f1",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 13,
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
      "title": "Bitmine持有以太坊达610万枚 加密货币及现金等资产总额达95亿美元",
      "sourceUrl": "https://www.cls.cn/detail/2555383",
      "publishedAt": "2026-12-07T13:33:52.000Z",
      "fetchedAt": "2026-12-07T15:20:25.717Z",
      "timeConfidence": "source",
      "summary": "【Bitmine持有以太坊达610万枚 加密货币及现金等资产总额达95亿美元】财联社12月7日电，Bitmine Immersion Technologies宣布，其以太坊持仓量达到610万枚，加密货币、现金及有价证券合计持有资产总额达95亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_3fefaee1d15f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 8,
        "recency": 13,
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
          "score": 16,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 25,
          "reasons": [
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "美国股市收低；截至收盘道琼斯工业平均指数下跌0.67%",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3703367",
      "publishedAt": "2026-12-07T13:31:23.000Z",
      "fetchedAt": "2026-12-07T21:58:59.758Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_2009c7d89b6d",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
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
      "id": "news_3fea03a8ce65",
      "title": "中国人寿荣获第十六届中国证券金紫荆奖双项大奖长期价值与治理效能获资本市场认可",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261207/6306.html",
      "publishedAt": "2026-12-07T10:07:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "体现权威评审对其经营质效、治理透明与投资者保护工作的持续认可",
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
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 6,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [
        "无规模的案例与合作PR"
      ],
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
          "score": 46,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 33,
          "reasons": [
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "id": "news_cdc96b43001c",
      "title": "红马甲闪耀apec以微光赴盛会平安养老险志愿者用微笑传递平安温度",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261207/6303.html",
      "publishedAt": "2026-12-07T05:39:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "把“平安”二字，写进了APEC的服务现场",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 10,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 69,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 0,
        "recency": 13,
        "actionability": 10
      },
      "evidenceBreakdown": {},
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
          "score": 38,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 16,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 16,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "attentionScore": 10,
      "llmScores": [
        12,
        8
      ],
      "scoredBy": "llm",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "id": "news_6b51d47d58bf",
      "title": "以数智为笔以客户为轴国寿铺展运营服务新画卷",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261207/6302.html",
      "publishedAt": "2026-12-07T05:27:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "细细描摹一幅“保险为民”的崭新画卷",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 1,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 6,
        "recency": 13,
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
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 37,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "attentionScore": 1,
      "llmScores": [
        1,
        0
      ],
      "scoredBy": "llm",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "id": "news_42b12eb3a3b5",
      "title": "慧保周报2026年第49周利好开门红10年期国债收益率跌破155创历史新低两头部险企迎重磅人事变动",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/kb/20261207/6301.html",
      "publishedAt": "2026-12-07T03:31:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "人保财险落地首批商业航天在轨险；香港保险业2025年总收益增长近四成",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 20,
      "original": {
        "huibaoxianCategory": "行业动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 6,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6
      },
      "noiseCaps": [
        "营销与活动推广",
        "时间性盘点"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 81,
          "reasons": [
            "命中保险运营核心主题 3 项"
          ]
        },
        "marketEducation": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 15,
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
      "title": "中国证监会有关部门负责人就公司治理专项行动进展情况答记者问",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7675583/content.shtml",
      "publishedAt": "2026-12-06T01:30:47.000Z",
      "fetchedAt": "2026-12-07T21:58:59.660Z",
      "timeConfidence": "source",
      "summary": "11月27日，国务院常务会议指出，要依法强化资本市场全链条监管。2026年4月以来，中国证监会组织开展新一轮上市公司治理专项行动，目前已有半年多时间。近日，证监会有关部门负责人就专项行动半年来阶段性进展情况回答记者提问。\n\n一、今年4月，证监会组织开展了新一轮上市公司治理专项行动，请问目前有哪些阶段性进展？\n答：11月27日，国务院常务会议指出，要通过深化改革增强资本市场高质量发展的内生动力，并强",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_009efba1e945",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 68,
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 9,
        "recency": 10,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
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
          "score": 36,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 49,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 45,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_5299fb4d1968"
    },
    {
      "id": "news_fc7d34e18160",
      "title": "科技体验日直击中国人寿如何用可信ai让保险服务可感可触",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261204/6300.html",
      "publishedAt": "2026-12-04T13:23:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "一次关于“科技如何让保险更有温度”的生动解答",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 55,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 6,
        "recency": 7,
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
          "score": 35,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 13,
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
      "title": "中国证监会举行宪法宣誓仪式",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7675464/content.shtml",
      "publishedAt": "2026-12-04T03:18:57.000Z",
      "fetchedAt": "2026-12-04T17:08:40.986Z",
      "timeConfidence": "source",
      "summary": "2026年12月4日，在第十三个国家宪法日，中国证监会举行2026年以来新提拔晋升局处级干部宪法宣誓仪式。证监会党委书记、主席吴清监誓。证监会党委委员、副主席李超主持宣誓仪式。\n15时30分，宣誓仪式开始，全体人员高唱中华人民共和国国歌。随后，领誓人手抚宪法、领诵誓词，其他宣誓人列队站立、跟诵誓词。\n\n宣誓后，吴清讲话强调，宪法宣誓是对党、对国家、对人民的郑重承诺，希望大家铭记于心、见之于行，自觉",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_1ffb44be0912",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 10,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 50,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "权威原始来源"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 15,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": null
    },
    {
      "id": "news_5f8880e92b4b",
      "title": "人保健康人事变阵接棒邵利铎巴音出任新一任党委书记直面内卷加剧下规模利润平衡大考",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261204/6299.html",
      "publishedAt": "2026-12-04T01:09:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "人保健康完成新老交接",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 37,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 37,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 6,
        "recency": 7,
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
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 13,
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
      "title": "中国证监会就《证券市场内幕交易案件行政处罚实施规则（征求意见稿）》公开征求意见",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7675085/content.shtml",
      "publishedAt": "2026-12-03T23:25:05.000Z",
      "fetchedAt": "2026-12-04T17:08:40.986Z",
      "timeConfidence": "source",
      "summary": "为深入贯彻落实《国务院关于加强监管防范风险推动资本市场高质量发展的若干意见》精神，统一执法尺度，更加精准、有力惩治内幕交易违法行为，切实维护投资者合法权益，中国证监会在系统总结近年来监管工作实践经验、调研听取多方意见建议的基础上，起草了《证券市场内幕交易案件行政处罚实施规则（征求意见稿）》（以下简称《规则》），现向社会公开征求意见。\n《规则》共八章三十六条，分别对应总则、内幕信息、内幕交易主体、内",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_2dabaee88b4c",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 75,
      "rawScore": 77,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 12,
        "recency": 10,
        "actionability": 4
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
        "对展业/配置/合规有直接影响"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 54,
          "reasons": [
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_4124591d8075",
      "attentionScore": 75,
      "llmScores": [
        66,
        84
      ],
      "scoredBy": "llm"
    },
    {
      "title": "中国证监会就《利用未公开信息交易案件行政处罚实施规则（征求意见稿）》公开征求意见",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7675034/content.shtml",
      "publishedAt": "2026-12-03T22:35:15.000Z",
      "fetchedAt": "2026-12-04T17:08:40.986Z",
      "timeConfidence": "source",
      "summary": "为深入贯彻落实《国务院关于加强监管防范风险推动资本市场高质量发展的若干意见》精神，严厉打击利用未公开信息交易违法行为，切实保护投资者合法权益，中国证监会在系统总结近年来监管工作实践经验的基础上，起草了《利用未公开信息交易案件行政处罚实施规则（征求意见稿）》（以下简称《规则》），现向社会公开征求意见。\n利用未公开信息交易违反资本市场“三公”原则，严重破坏市场交易秩序，侵蚀投资者利益，历来是中国证监会",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_fc256a552c1e",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 78,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 12,
        "recency": 10,
        "actionability": 4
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
        "对展业/配置/合规有直接影响"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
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
          "score": 47,
          "reasons": [
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_4124591d8075",
      "attentionScore": 78,
      "llmScores": [
        76,
        80
      ],
      "scoredBy": "llm"
    },
    {
      "title": "中国证监会严肃查处两起编造传播证券市场误导性信息案件",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7673660/content.shtml",
      "publishedAt": "2026-11-27T02:22:30.000Z",
      "fetchedAt": "2026-11-27T13:53:29.510Z",
      "timeConfidence": "source",
      "summary": "近日，中国证监会对安某、乔某涉嫌编造传播证券市场误导性信息依法作出行政处罚。经查，安某、乔某在网络平台分别发布涉及上市公司中公教育、共进股份的误导性信息，相关低俗言论经网络渠道大范围传播，导致两家上市公司股价异常波动，违反证券法规，破坏公序良俗。中国证监会决定对安某、乔某没收违法所得并处罚款。中国证监会对资本市场造谣传谣零容忍，严惩编造、传播、散布虚假、误导性信息的行为，也提醒投资者加强信息辨别，",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_8d95e83c5ab5",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 71,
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
          "score": 78,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 52,
          "reasons": [
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": null,
      "attentionScore": 71,
      "llmScores": [
        71,
        70
      ],
      "scoredBy": "llm"
    },
    {
      "title": "中国证监会同意瓦楞原纸期货和期权注册",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7673465/content.shtml",
      "publishedAt": "2026-11-26T23:27:28.000Z",
      "fetchedAt": "2026-11-27T13:53:29.510Z",
      "timeConfidence": "source",
      "summary": "近日，中国证监会同意上海期货交易所瓦楞原纸期货和期权注册。中国证监会将督促上海期货交易所做好各项准备工作，确保瓦楞原纸期货和期权的平稳推出和稳健运行。",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_61e2a013c495",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 45,
      "rawScore": 45,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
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
        "权威原始来源"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 13,
          "reasons": [
            "与该场景关联度较弱"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": null
    }
  ],
  "curationStats": {
    "scenes": {
      "insurance": 50,
      "privateFundSales": 12,
      "marketEducation": 88
    },
    "featured": 24,
    "gate": {
      "passed": 24,
      "total": 150,
      "byTier": {
        "S3": {
          "total": 86,
          "passed": 9
        },
        "S2": {
          "total": 58,
          "passed": 10
        },
        "S0": {
          "total": 6,
          "passed": 5
        }
      }
    }
  },
  "sections": {
    "regulatory": [
      "news_4f2c1f788ddd",
      "news_009efba1e945",
      "news_1ffb44be0912",
      "news_2dabaee88b4c",
      "news_fc256a552c1e",
      "news_8d95e83c5ab5",
      "news_61e2a013c495"
    ],
    "products": [
      "news_ca6704109ca7",
      "news_24be95549749"
    ],
    "industry": [
      "news_cd035cf896d8",
      "news_5f91f20a7e88",
      "news_50893ceef8f5",
      "news_ccca22f04dab",
      "news_63a532f45f6a",
      "news_100616629556",
      "news_923bdcd4537e",
      "news_8ca285053703",
      "news_9d0d30ef8397",
      "news_67cfeb73daaf"
    ],
    "research": [
      "news_2a3c6d1ee42d",
      "news_157c4600821e",
      "news_5581a2dd310a",
      "news_7422ef219093",
      "news_d40e1acbbc79",
      "news_0a9569f0176d",
      "news_9f705f392eb5",
      "news_13ace783c439",
      "news_778d0a0eeae0",
      "news_631539251ed1"
    ],
    "insights": [
      "news_5e09d027e42d",
      "news_fa6b951665bc",
      "news_838e48005c28",
      "news_035a2574d4c1",
      "news_db76ebcfb00f",
      "news_6a421e6d2ba7",
      "news_16de9fb70d73",
      "news_738b39599ea3",
      "news_043d1edbeb4b",
      "news_f90aed42dd5d"
    ]
  },
  "flashes": [
    {
      "id": "news_5e09d027e42d",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_cd035cf896d8",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_5f91f20a7e88",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_fa6b951665bc",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_50893ceef8f5",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_ccca22f04dab",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_63a532f45f6a",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_100616629556",
      "dotClass": "flash-dot-blue"
    }
  ],
  "keywordIndex": {
    "保险": [
      "news_6b51d47d58bf",
      "news_42b12eb3a3b5",
      "news_fc7d34e18160"
    ],
    "险企": [
      "news_42b12eb3a3b5"
    ],
    "保险业": [
      "news_42b12eb3a3b5"
    ],
    "养老": [
      "news_4f2c1f788ddd",
      "news_cdc96b43001c"
    ],
    "养老金": [
      "news_4f2c1f788ddd"
    ],
    "财险": [
      "news_42b12eb3a3b5"
    ],
    "国寿": [
      "news_6b51d47d58bf"
    ],
    "人保": [
      "news_42b12eb3a3b5",
      "news_5f8880e92b4b"
    ],
    "银行": [
      "news_035a2574d4c1",
      "news_24be95549749",
      "news_8eb02cba6ffe",
      "news_f05e84d45fd6",
      "news_99a31318eb92",
      "news_4dfe325599e3",
      "news_a88189bbe74f",
      "news_770c3cefb931",
      "news_fd07a0243011"
    ],
    "央行": [
      "news_923bdcd4537e",
      "news_035a2574d4c1",
      "news_2dc5db3231e7",
      "news_91df9eb8e085",
      "news_68db5d5830a6",
      "news_99a31318eb92",
      "news_b82904e83414",
      "news_b59ba59925a5",
      "news_a88189bbe74f",
      "news_fd07a0243011",
      "news_955bcf4d00d1",
      "news_da03a1b75145"
    ],
    "利率": [
      "news_035a2574d4c1",
      "news_5a43d7d87acc",
      "news_177cf7e9777d",
      "news_631539251ed1",
      "news_756bb4c52e70",
      "news_eee8539aa5fc",
      "news_8eb02cba6ffe",
      "news_d32837929377",
      "news_b82904e83414",
      "news_fd07a0243011"
    ],
    "存款利率": [
      "news_eee8539aa5fc",
      "news_8eb02cba6ffe",
      "news_b82904e83414"
    ],
    "逆回购": [
      "news_035a2574d4c1"
    ],
    "加息": [
      "news_177cf7e9777d",
      "news_631539251ed1",
      "news_f05e84d45fd6",
      "news_b82904e83414",
      "news_bbfce3a09acb",
      "news_b59ba59925a5",
      "news_aa6065ca584c",
      "news_f6952958c972",
      "news_fd07a0243011"
    ],
    "房贷": [
      "news_d32837929377"
    ],
    "存款": [
      "news_eee8539aa5fc",
      "news_8eb02cba6ffe",
      "news_b82904e83414"
    ],
    "股票": [
      "news_4f2c1f788ddd",
      "news_756bb4c52e70",
      "news_eee8539aa5fc",
      "news_dea37ade6d24",
      "news_9221f6c7a31a",
      "news_79100eb277e6",
      "news_955bcf4d00d1"
    ],
    "A股": [
      "news_fa6b951665bc",
      "news_c64fc4ce8b84",
      "news_db76ebcfb00f",
      "news_5581a2dd310a",
      "news_eee8539aa5fc"
    ],
    "港股": [
      "news_67cfeb73daaf",
      "news_2a3c6d1ee42d",
      "news_13ace783c439",
      "news_aa069275c50e",
      "news_aa4b61fc2b10",
      "news_11b9498fd4a2",
      "news_371a6e53e9cf"
    ],
    "美股": [
      "news_13ace783c439",
      "news_3d0c5c3faa70",
      "news_96367baa42f6",
      "news_756bb4c52e70",
      "news_b7bb9bc65390",
      "news_9311e788ea32",
      "news_c12dd4f4128d",
      "news_dea37ade6d24",
      "news_9221f6c7a31a",
      "news_a2f2023cd29b",
      "news_9a68511aa903",
      "news_aa6065ca584c",
      "news_0b325736ff99",
      "news_179f7d351405",
      "news_fbd49b25de9a",
      "news_5fb1a13b684f"
    ],
    "大盘": [
      "news_c12dd4f4128d"
    ],
    "指数": [
      "news_5e09d027e42d",
      "news_cd035cf896d8",
      "news_fa6b951665bc",
      "news_c64fc4ce8b84",
      "news_db76ebcfb00f",
      "news_6a421e6d2ba7",
      "news_157c4600821e",
      "news_0a9569f0176d",
      "news_9f705f392eb5",
      "news_3d0c5c3faa70",
      "news_756bb4c52e70",
      "news_b7bb9bc65390",
      "news_9311e788ea32",
      "news_c12dd4f4128d",
      "news_0abb7a15a68f",
      "news_dea37ade6d24",
      "news_d32837929377",
      "news_9e3c35638841",
      "news_a2f2023cd29b",
      "news_6a52e7e8061b",
      "news_179f7d351405",
      "news_fbd49b25de9a",
      "news_2009c7d89b6d"
    ],
    "ETF": [
      "news_ca6704109ca7",
      "news_770c3cefb931"
    ],
    "债券": [
      "news_100616629556",
      "news_24be95549749",
      "news_0a9569f0176d",
      "news_d32837929377",
      "news_a88189bbe74f",
      "news_647ca03d36a0"
    ],
    "国债": [
      "news_8ca285053703",
      "news_0abb7a15a68f",
      "news_d32837929377",
      "news_e1c350d0f455",
      "news_42b12eb3a3b5"
    ],
    "公司债": [
      "news_0a9569f0176d",
      "news_d32837929377"
    ],
    "期货": [
      "news_13ace783c439",
      "news_eee8539aa5fc",
      "news_0abb7a15a68f",
      "news_9221f6c7a31a",
      "news_7693d3c3db6c",
      "news_90b74eb32b50",
      "news_fbd49b25de9a",
      "news_5fb1a13b684f",
      "news_61e2a013c495"
    ],
    "期权": [
      "news_61e2a013c495"
    ],
    "IPO": [
      "news_603767e72292",
      "news_ebb0ea1aab64"
    ],
    "上市": [
      "news_c64fc4ce8b84",
      "news_db76ebcfb00f",
      "news_6a421e6d2ba7",
      "news_24be95549749",
      "news_2a3c6d1ee42d",
      "news_5581a2dd310a",
      "news_756bb4c52e70",
      "news_603767e72292",
      "news_2a87e99f2e8b",
      "news_aa4b61fc2b10",
      "news_510fbe737485",
      "news_f926c2d3d5ab",
      "news_11b9498fd4a2",
      "news_462bc25c4017",
      "news_ebb0ea1aab64",
      "news_c32dd26bc40a",
      "news_009efba1e945",
      "news_8d95e83c5ab5"
    ],
    "退市": [
      "news_f926c2d3d5ab"
    ],
    "增持": [
      "news_923bdcd4537e",
      "news_91df9eb8e085",
      "news_68db5d5830a6",
      "news_955bcf4d00d1",
      "news_1d65989d9e7c"
    ],
    "回购": [
      "news_035a2574d4c1",
      "news_1183883a6e68"
    ],
    "券商": [
      "news_5581a2dd310a",
      "news_9f705f392eb5",
      "news_96367baa42f6"
    ],
    "投行": [
      "news_5581a2dd310a",
      "news_c12dd4f4128d",
      "news_c32dd26bc40a"
    ],
    "投资者": [
      "news_3d0c5c3faa70",
      "news_bdc081cf07b9",
      "news_c12dd4f4128d",
      "news_f05e84d45fd6",
      "news_9221f6c7a31a",
      "news_9a68511aa903",
      "news_aa6065ca584c",
      "news_a88189bbe74f",
      "news_770c3cefb931",
      "news_5fb1a13b684f",
      "news_3fea03a8ce65",
      "news_2dabaee88b4c",
      "news_fc256a552c1e",
      "news_8d95e83c5ab5"
    ],
    "机构": [
      "news_24be95549749",
      "news_043d1edbeb4b",
      "news_5581a2dd310a",
      "news_d40e1acbbc79",
      "news_fb70b4c31ae7",
      "news_756bb4c52e70",
      "news_f52f5e3b4b3c",
      "news_c8f8bee8e9e2",
      "news_f049ecab79aa",
      "news_da986401954f",
      "news_0f16da520625",
      "news_a88189bbe74f",
      "news_462bc25c4017",
      "news_3e6ccdc888b6",
      "news_c32dd26bc40a",
      "news_776bae5f49f1"
    ],
    "监管": [
      "news_738b39599ea3",
      "news_5f26e2a61f22",
      "news_c8f8bee8e9e2",
      "news_9a68511aa903",
      "news_5fb1a13b684f",
      "news_009efba1e945",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "证监会": [
      "news_009efba1e945",
      "news_1ffb44be0912",
      "news_2dabaee88b4c",
      "news_fc256a552c1e",
      "news_8d95e83c5ab5",
      "news_61e2a013c495"
    ],
    "深交所": [
      "news_896ca0a8d3e5",
      "news_603767e72292"
    ],
    "上交所": [
      "news_896ca0a8d3e5"
    ],
    "北交所": [
      "news_462bc25c4017"
    ],
    "港交所": [
      "news_2a3c6d1ee42d",
      "news_902a78fbf6ef",
      "news_13ace783c439",
      "news_11b9498fd4a2",
      "news_ebb0ea1aab64"
    ],
    "处罚": [
      "news_2dabaee88b4c",
      "news_fc256a552c1e",
      "news_8d95e83c5ab5"
    ],
    "问责": [
      "news_cfac159e3470"
    ],
    "通报": [
      "news_5a397f52198b",
      "news_4dfe325599e3"
    ],
    "条款": [
      "news_ccca22f04dab",
      "news_3abe1a12c217",
      "news_b7bb9bc65390",
      "news_2c416453682f",
      "news_9ed7c51f0e46",
      "news_d67e952b973c"
    ],
    "办法": [
      "news_4f2c1f788ddd",
      "news_7422ef219093",
      "news_756bb4c52e70",
      "news_955bcf4d00d1"
    ],
    "通知": [
      "news_c8f8bee8e9e2",
      "news_f926c2d3d5ab"
    ],
    "指引": [
      "news_40acd1a422ae"
    ],
    "意见": [
      "news_50893ceef8f5",
      "news_4f2c1f788ddd",
      "news_7422ef219093",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "规定": [
      "news_7422ef219093"
    ],
    "法规": [
      "news_8d95e83c5ab5"
    ],
    "解读": [
      "news_8eb02cba6ffe",
      "news_aa069275c50e",
      "news_510fbe737485",
      "news_f926c2d3d5ab",
      "news_776bae5f49f1"
    ],
    "经济": [
      "news_50893ceef8f5",
      "news_9d0d30ef8397",
      "news_a73f67c6e815",
      "news_f90aed42dd5d",
      "news_2c14b8bc8f23",
      "news_d40e1acbbc79",
      "news_b90e205ff908",
      "news_177cf7e9777d",
      "news_13ace783c439",
      "news_778d0a0eeae0",
      "news_96eb7eb63a8b",
      "news_eee8539aa5fc",
      "news_68db5d5830a6",
      "news_6e4dca947648",
      "news_8eb02cba6ffe",
      "news_d32837929377",
      "news_99a31318eb92",
      "news_b59ba59925a5",
      "news_aa6065ca584c",
      "news_e1106f5e627f",
      "news_0356fe298bdc",
      "news_fd07a0243011",
      "news_12e1c9233eb3",
      "news_955bcf4d00d1"
    ],
    "高质量发展": [
      "news_009efba1e945",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "GDP": [
      "news_e1106f5e627f"
    ],
    "信贷": [
      "news_c140e6851d69"
    ],
    "货币政策": [
      "news_d40e1acbbc79",
      "news_13ace783c439",
      "news_3d0c5c3faa70",
      "news_6e4dca947648"
    ],
    "财政政策": [
      "news_d40e1acbbc79",
      "news_13ace783c439",
      "news_6e4dca947648"
    ],
    "汇率": [
      "news_11b9498fd4a2",
      "news_1d65989d9e7c"
    ],
    "人民币": [
      "news_100616629556",
      "news_16de9fb70d73",
      "news_24be95549749",
      "news_13ace783c439",
      "news_9d609b0f3215",
      "news_11b9498fd4a2",
      "news_371a6e53e9cf"
    ],
    "外汇": [
      "news_91df9eb8e085",
      "news_1d65989d9e7c"
    ],
    "离岸": [
      "news_24be95549749"
    ],
    "在岸": [
      "news_9d609b0f3215"
    ],
    "美元": [
      "news_63a532f45f6a",
      "news_100616629556",
      "news_16de9fb70d73",
      "news_2dc5db3231e7",
      "news_0a9569f0176d",
      "news_7a9a4782b299",
      "news_e319b9832210",
      "news_b7bb9bc65390",
      "news_9311e788ea32",
      "news_91df9eb8e085",
      "news_2c416453682f",
      "news_f05e84d45fd6",
      "news_d32837929377",
      "news_c8f8bee8e9e2",
      "news_c140e6851d69",
      "news_2a87e99f2e8b",
      "news_7693d3c3db6c",
      "news_9d609b0f3215",
      "news_1183883a6e68",
      "news_fe8c40070016",
      "news_2f40af9b6224",
      "news_f6952958c972",
      "news_66bfa35e8b66",
      "news_a45ad114f602",
      "news_af34c8733bd3",
      "news_90b74eb32b50",
      "news_40acd1a422ae",
      "news_1d65989d9e7c",
      "news_3fefaee1d15f"
    ],
    "欧元": [
      "news_24be95549749"
    ],
    "通胀": [
      "news_177cf7e9777d",
      "news_631539251ed1",
      "news_b82904e83414",
      "news_bbfce3a09acb",
      "news_a540e5ed955d",
      "news_b59ba59925a5",
      "news_fd07a0243011"
    ],
    "衰退": [
      "news_ca7182be398a"
    ],
    "房地产": [
      "news_9d0d30ef8397",
      "news_a73f67c6e815",
      "news_e593ba03d9f6",
      "news_13ace783c439",
      "news_68db5d5830a6",
      "news_6e4dca947648",
      "news_8eb02cba6ffe",
      "news_cc07ba09c9d3"
    ],
    "地产": [
      "news_9d0d30ef8397",
      "news_a73f67c6e815",
      "news_e593ba03d9f6",
      "news_13ace783c439",
      "news_68db5d5830a6",
      "news_6e4dca947648",
      "news_8eb02cba6ffe",
      "news_cc07ba09c9d3"
    ],
    "楼市": [
      "news_8eb02cba6ffe"
    ],
    "住房": [
      "news_9d0d30ef8397",
      "news_0a9569f0176d",
      "news_68db5d5830a6",
      "news_cc07ba09c9d3"
    ],
    "消费": [
      "news_c64fc4ce8b84",
      "news_157c4600821e",
      "news_9f705f392eb5",
      "news_13ace783c439",
      "news_9311e788ea32",
      "news_68db5d5830a6",
      "news_6e4dca947648",
      "news_da986401954f",
      "news_c140e6851d69",
      "news_bbfce3a09acb",
      "news_a540e5ed955d",
      "news_e1106f5e627f"
    ],
    "投资": [
      "news_50893ceef8f5",
      "news_ca6704109ca7",
      "news_838e48005c28",
      "news_f90aed42dd5d",
      "news_4f2c1f788ddd",
      "news_7422ef219093",
      "news_902a78fbf6ef",
      "news_0a9569f0176d",
      "news_13ace783c439",
      "news_3d0c5c3faa70",
      "news_bdc081cf07b9",
      "news_756bb4c52e70",
      "news_eee8539aa5fc",
      "news_c12dd4f4128d",
      "news_68db5d5830a6",
      "news_6e4dca947648",
      "news_f05e84d45fd6",
      "news_d32837929377",
      "news_9221f6c7a31a",
      "news_9a68511aa903",
      "news_aa6065ca584c",
      "news_a88189bbe74f",
      "news_647ca03d36a0",
      "news_bcb78371ba3b",
      "news_11b9498fd4a2",
      "news_770c3cefb931",
      "news_c03faf59d946",
      "news_955bcf4d00d1",
      "news_5fb1a13b684f",
      "news_3fea03a8ce65",
      "news_2dabaee88b4c",
      "news_fc256a552c1e",
      "news_8d95e83c5ab5"
    ],
    "出口": [
      "news_2dc5db3231e7",
      "news_e1704e3ec92e",
      "news_c8f8bee8e9e2",
      "news_e1106f5e627f",
      "news_66bfa35e8b66"
    ],
    "贸易": [
      "news_50893ceef8f5",
      "news_100616629556",
      "news_db76ebcfb00f",
      "news_b90e205ff908",
      "news_756bb4c52e70",
      "news_b59ba59925a5",
      "news_66bfa35e8b66"
    ],
    "产业链": [
      "news_838e48005c28",
      "news_a88189bbe74f"
    ],
    "供应链": [
      "news_c8f8bee8e9e2"
    ],
    "就业": [
      "news_9d0d30ef8397",
      "news_d40e1acbbc79",
      "news_177cf7e9777d",
      "news_13ace783c439",
      "news_756bb4c52e70",
      "news_6e4dca947648",
      "news_2c416453682f",
      "news_bbfce3a09acb",
      "news_f6952958c972",
      "news_12e1c9233eb3"
    ],
    "失业": [
      "news_bbfce3a09acb"
    ],
    "收入": [
      "news_eee8539aa5fc",
      "news_79100eb277e6",
      "news_462bc25c4017",
      "news_371a6e53e9cf"
    ],
    "黄金": [
      "news_923bdcd4537e",
      "news_13ace783c439",
      "news_91df9eb8e085",
      "news_68db5d5830a6",
      "news_0abb7a15a68f",
      "news_aa6065ca584c",
      "news_f6952958c972",
      "news_955bcf4d00d1",
      "news_1d65989d9e7c"
    ],
    "金价": [
      "news_f6952958c972",
      "news_1d65989d9e7c"
    ],
    "原油": [
      "news_b90e205ff908",
      "news_1e6e6aa5ba24",
      "news_7693d3c3db6c"
    ],
    "工业": [
      "news_5f91f20a7e88",
      "news_ff3a4a8e2e49",
      "news_3d0c5c3faa70",
      "news_dea37ade6d24",
      "news_31168793042b",
      "news_2009c7d89b6d"
    ],
    "利润": [
      "news_5f8880e92b4b"
    ],
    "股市": [
      "news_631539251ed1",
      "news_8eb02cba6ffe",
      "news_0abb7a15a68f",
      "news_2009c7d89b6d"
    ],
    "美联储": [
      "news_5a43d7d87acc",
      "news_177cf7e9777d",
      "news_3d0c5c3faa70",
      "news_631539251ed1",
      "news_2c416453682f",
      "news_0abb7a15a68f",
      "news_f05e84d45fd6",
      "news_bbfce3a09acb",
      "news_a540e5ed955d",
      "news_aa6065ca584c",
      "news_f6952958c972"
    ],
    "欧央行": [
      "news_b82904e83414"
    ],
    "信托": [
      "news_756bb4c52e70"
    ],
    "资管": [
      "news_4f2c1f788ddd",
      "news_7422ef219093",
      "news_756bb4c52e70",
      "news_955bcf4d00d1"
    ],
    "固收": [
      "news_0a9569f0176d",
      "news_647ca03d36a0"
    ],
    "权益": [
      "news_7422ef219093",
      "news_68db5d5830a6",
      "news_647ca03d36a0",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "募集": [
      "news_24be95549749"
    ],
    "认购": [
      "news_aa4b61fc2b10"
    ]
  },
  "sourceHealth": {
    "generatedAt": "2026-12-08T02:14:48.648Z",
    "status": "healthy",
    "totalSources": 12,
    "successfulSources": 11,
    "usableSources": 11,
    "failedSources": 1,
    "staleSources": 0,
    "fetchLimitReachedSources": 0,
    "coverageRate": 0.9167,
    "freshestPublishedAt": "2026-12-08T02:09:38.000Z",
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
        "addedCount": 10,
        "durationMs": 1287,
        "latestPublishedAt": "2026-12-08T02:02:36.000Z",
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
        "addedCount": 16,
        "durationMs": 49648,
        "latestPublishedAt": "2026-12-08T00:56:44.000Z",
        "usedEndpoint": "rsshub-balancer.virworks.moe"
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
        "addedCount": 5,
        "durationMs": 43708,
        "latestPublishedAt": "2026-12-08T01:31:03.000Z",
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
        "addedCount": 8,
        "durationMs": 48797,
        "latestPublishedAt": "2026-12-08T02:08:46.000Z",
        "usedEndpoint": "rsshub-balancer.virworks.moe"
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
        "itemCount": 47,
        "rawItemCount": 47,
        "acceptedItemCount": 47,
        "initialFetchLimit": 30,
        "fetchLimit": 50,
        "fetchLimitExpanded": true,
        "fetchLimitReached": false,
        "addedCount": 28,
        "durationMs": 31877,
        "latestPublishedAt": "2026-12-08T01:10:40.000Z",
        "usedEndpoint": "rsshub-balancer.virworks.moe"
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
        "addedCount": 16,
        "durationMs": 96,
        "latestPublishedAt": "2026-12-08T02:09:38.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_0ac92ff106",
        "sourceName": "深交所",
        "tier": "S0",
        "category": "regulatory",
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
        "durationMs": 312,
        "latestPublishedAt": "2026-12-06T16:00:00.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_adf9a67b7f",
        "sourceName": "证监会",
        "tier": "S0",
        "category": "regulatory",
        "transport": "rsshub",
        "success": true,
        "usable": true,
        "stale": false,
        "itemCount": 18,
        "rawItemCount": 18,
        "acceptedItemCount": 18,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 1,
        "durationMs": 10002,
        "latestPublishedAt": "2026-12-06T01:30:47.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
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
        "addedCount": 4,
        "durationMs": 117,
        "latestPublishedAt": "2026-12-07T17:52:32.000Z",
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
        "addedCount": 7,
        "durationMs": 65,
        "latestPublishedAt": "2026-12-07T16:13:47.000Z",
        "usedEndpoint": "cn.investing.com"
      },
      {
        "sourceId": "source_6ba7262a6f",
        "sourceName": "知乎",
        "tier": "S3",
        "category": "insights",
        "transport": "zhihu",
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
        "durationMs": 1,
        "latestPublishedAt": null,
        "usedEndpoint": null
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
        "durationMs": 0,
        "latestPublishedAt": "2026-12-07T10:07:00.000Z",
        "usedEndpoint": null
      }
    ]
  },
  "historyStats": {
    "itemCount": 5000,
    "eventCount": 611,
    "retentionDays": 90
  },
  "macro": {
    "updatedAt": "2026-12-08T02:14:48.648Z",
    "indicators": [
      {
        "key": "lpr1y",
        "name": "LPR 1年期",
        "value": "3.00%",
        "note": "较10月20日 3.00% 持平",
        "direction": "flat",
        "asOf": "2026-11-20",
        "source": "中国货币网",
        "mode": "auto",
        "series": []
      },
      {
        "key": "lpr5y",
        "name": "LPR 5年期以上",
        "value": "3.50%",
        "note": "较10月20日 3.50% 持平",
        "direction": "flat",
        "asOf": "2026-11-20",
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
        "value": "5.01%",
        "note": "较12月4日 5.01% 持平",
        "direction": "flat",
        "asOf": "2026-12-07",
        "source": "美国财政部",
        "mode": "auto",
        "series": [
          {
            "date": "2026-11-27",
            "value": 4.94
          },
          {
            "date": "2026-11-30",
            "value": 4.93
          },
          {
            "date": "2026-12-01",
            "value": 5.06
          },
          {
            "date": "2026-12-02",
            "value": 5.07
          },
          {
            "date": "2026-12-03",
            "value": 5.08
          },
          {
            "date": "2026-12-04",
            "value": 5.01
          },
          {
            "date": "2026-12-07",
            "value": 5.01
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
        "value": "6.6657",
        "note": "较12月4日 6.6706 下降",
        "direction": "down",
        "asOf": "2026-12-07",
        "source": "Frankfurter/ECB",
        "mode": "auto",
        "series": [
          {
            "date": "2026-11-27",
            "value": 6.6544
          },
          {
            "date": "2026-11-30",
            "value": 6.6525
          },
          {
            "date": "2026-12-01",
            "value": 6.6646
          },
          {
            "date": "2026-12-02",
            "value": 6.6605
          },
          {
            "date": "2026-12-03",
            "value": 6.6587
          },
          {
            "date": "2026-12-04",
            "value": 6.6706
          },
          {
            "date": "2026-12-07",
            "value": 6.6657
          }
        ]
      },
      {
        "key": "gold",
        "name": "现货黄金",
        "value": "$3,786",
        "note": "较12月7日 $3,780 上升",
        "direction": "up",
        "asOf": "2026-12-08",
        "source": "gold-api.com",
        "mode": "auto",
        "series": []
      },
      {
        "key": "cngold",
        "name": "国内金价",
        "value": "¥807.83",
        "note": "较12月4日 ¥782.49 上升",
        "direction": "up",
        "asOf": "2026-12-07",
        "source": "上海黄金交易所 Au99.99",
        "mode": "auto",
        "series": [
          {
            "date": "2026-11-27",
            "value": 784
          },
          {
            "date": "2026-11-30",
            "value": 784.93
          },
          {
            "date": "2026-12-01",
            "value": 779.99
          },
          {
            "date": "2026-12-02",
            "value": 773.8
          },
          {
            "date": "2026-12-03",
            "value": 786
          },
          {
            "date": "2026-12-04",
            "value": 782.49
          },
          {
            "date": "2026-12-07",
            "value": 807.83
          }
        ]
      }
    ]
  },
  "aiAnalysis": {
    "schemaVersion": "2.0",
    "generatedBy": "cached",
    "dailyTakeaway": null,
    "eventClusters": [
      {
        "eventId": "event_f101880ef7bc",
        "title": "瑞银交易台：沃什若比市场更鹰，美股回前低；不鹰则黄金赢",
        "mainItemId": "news_aa6065ca584c",
        "relatedItemIds": [
          "news_0b325736ff99",
          "news_179f7d351405",
          "news_a2f2023cd29b",
          "news_dea37ade6d24"
        ],
        "evidenceItemIds": [
          "news_0b325736ff99",
          "news_179f7d351405",
          "news_aa6065ca584c",
          "news_a2f2023cd29b",
          "news_dea37ade6d24"
        ],
        "historicalEvidenceCount": 45,
        "firstSeenAt": "2026-09-30T13:30:13.189Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "美股即将开启23小时交易模式，填补华尔街休市空白，引发亚洲投资者关注。",
        "latestProgress": "美股23小时交易模式即将落地，华尔街休市时亚洲散户可参与，被指为不夜城赌场。"
      },
      {
        "eventId": "event_a3c5d0364922",
        "title": "A股四大指数集体低开，大消费板块逆势活跃",
        "mainItemId": "news_c64fc4ce8b84",
        "relatedItemIds": [
          "news_fa6b951665bc",
          "news_db76ebcfb00f"
        ],
        "evidenceItemIds": [
          "news_c64fc4ce8b84",
          "news_fa6b951665bc",
          "news_db76ebcfb00f"
        ],
        "historicalEvidenceCount": 47,
        "firstSeenAt": "2026-09-30T13:30:13.189Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "A股“稳市一周”多项举措落地，资金进场、监管升级，市场稳市合力正形成",
        "latestProgress": "12月7日A股三大指数集体收跌，沪指险守3600点，大消费等板块逆势走强"
      },
      {
        "eventId": "event_9e320dba578d",
        "title": "美联储决议前瞻：重启加息大局已定，最新利率点阵图会有多鹰",
        "mainItemId": "news_177cf7e9777d",
        "relatedItemIds": [
          "news_f05e84d45fd6",
          "news_631539251ed1"
        ],
        "evidenceItemIds": [
          "news_f05e84d45fd6",
          "news_177cf7e9777d",
          "news_631539251ed1"
        ],
        "historicalEvidenceCount": 47,
        "firstSeenAt": "2026-11-06T07:06:11.933Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "美银警告美联储重启降息前市场或先经历阵痛，就业疲软难挡加息趋势",
        "latestProgress": "前美联储副主席称就业疲软难阻美联储加息，本周决议焦点为2027年加息次数"
      },
      {
        "eventId": "event_2cf716748ce1",
        "title": "中国央行连续25个月增持黄金，11月购金步伐环比放缓",
        "mainItemId": "news_91df9eb8e085",
        "relatedItemIds": [
          "news_035a2574d4c1"
        ],
        "evidenceItemIds": [
          "news_91df9eb8e085",
          "news_035a2574d4c1"
        ],
        "historicalEvidenceCount": 48,
        "firstSeenAt": "2026-09-30T13:30:13.189Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "全球多国央行持续增持黄金，积极抄底黄金趋势显著",
        "latestProgress": "波兰央行释放购金信号，计划2027年底黄金储备达1000吨"
      },
      {
        "eventId": "event_4124591d8075",
        "title": "中国证监会就《利用未公开信息交易案件行政处罚实施规则（征求意见稿）》公开征求意见",
        "mainItemId": "news_fc256a552c1e",
        "relatedItemIds": [
          "news_2dabaee88b4c"
        ],
        "evidenceItemIds": [
          "news_2dabaee88b4c",
          "news_fc256a552c1e"
        ],
        "historicalEvidenceCount": 4,
        "firstSeenAt": "2026-12-02T10:58:21.700Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "中国证监会同步就利用未公开信息交易、内幕交易案件行政处罚规则公开征求意见",
        "latestProgress": "证监会同步公开两类证券期货违法案件行政处罚规则征求意见稿"
      },
      {
        "eventId": "event_c68d651d4ff9",
        "title": "港股公告掘金 | 酷芯今日上市 香港公开发售获4515.73倍认购 暗盘收涨逾1倍",
        "mainItemId": "news_aa4b61fc2b10",
        "relatedItemIds": [
          "news_371a6e53e9cf",
          "news_67cfeb73daaf",
          "news_aa069275c50e"
        ],
        "evidenceItemIds": [
          "news_371a6e53e9cf",
          "news_aa4b61fc2b10",
          "news_67cfeb73daaf",
          "news_aa069275c50e"
        ],
        "historicalEvidenceCount": 46,
        "firstSeenAt": "2026-09-30T15:04:45.414Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "美股启动23小时交易，或对港股定价逻辑产生影响。",
        "latestProgress": "12月7日港股内房股午后拉升，融创中国涨超7%，多股跟涨。"
      },
      {
        "eventId": "event_5299fb4d1968",
        "title": "中国证监会有关部门负责人就公司治理专项行动进展情况答记者问",
        "mainItemId": "news_009efba1e945",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_009efba1e945"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-06T13:31:17.341Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "中国证监会有关部门负责人就公司治理专项行动进展答记者问",
        "latestProgress": "证监会就公司治理专项行动进展答记者问，回应市场关切"
      },
      {
        "eventId": "event_afd95bcad936",
        "title": "欧洲央行新一任掌门释放政策信号：支持渐进加息 必要时将果断出手遏制通胀",
        "mainItemId": "news_b59ba59925a5",
        "relatedItemIds": [
          "news_da03a1b75145",
          "news_99a31318eb92"
        ],
        "evidenceItemIds": [
          "news_da03a1b75145",
          "news_b59ba59925a5",
          "news_99a31318eb92"
        ],
        "historicalEvidenceCount": 32,
        "firstSeenAt": "2026-11-18T13:08:32.597Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "拉加德当选世界经济论坛下一任主席，欧洲央行将提前迎来换帅",
        "latestProgress": "2026年12月4日，拉加德正式当选世界经济论坛下一任主席"
      },
      {
        "eventId": "event_fa4984d9286d",
        "title": "财联社12月8日电，日本40年期国债收益率下跌6.5个基点，至4.105%。",
        "mainItemId": "news_8ca285053703",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_8ca285053703"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-07T08:08:46.194Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "",
        "latestProgress": ""
      },
      {
        "eventId": "event_fdd822e66033",
        "title": "政治局会议定调明年经济工作，内需与就业同列突出位置",
        "mainItemId": "news_12e1c9233eb3",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_12e1c9233eb3"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-07T21:59:20.112Z",
        "lastSeenAt": "2026-12-08T02:14:48.648Z",
        "status": "developing",
        "summary": "",
        "latestProgress": ""
      }
    ],
    "dailySummary": {
      "highlights": [
        {
          "text": "[88] 溢价收购光芯片亏损资产，豪威集团被问询是否利益输送 — 问询函围绕标的持续亏损、短期估值大幅攀升、是否存在潜在利益输送、约58亿元商誉未设减值补偿等提出五方面补充披露要求。从收",
          "evidenceItemIds": []
        },
        {
          "text": "[85] 特朗普敦促美联储大幅降息 — 【特朗普敦促美联储大幅降息】财联社12月6日电，美国总统特朗普当地时间12月6日在社交媒体发文，批评美国利率过高，将责任",
          "evidenceItemIds": []
        },
        {
          "text": "[78] 中国证监会就《利用未公开信息交易案件行政处罚实施规则（征求意见稿）》公开征求意见 — 为深入贯彻落实《国务院关于加强监管防范风险推动资本市场高质量发展的若干意见》精神，严厉打击利用未公开信息交易违法行为，切",
          "evidenceItemIds": [
            "news_fc256a552c1e"
          ]
        },
        {
          "text": "[76] 一财社论：监管他律与市场自律协治“老鼠仓” — 强化对内幕信息、未公开信息的监管，严厉打击内幕交易和“老鼠仓”，是营造公开、公平、公正的市场交易秩序的基本保障，有助于提",
          "evidenceItemIds": []
        }
      ]
    },
    "eventChain": {
      "summary": "基于标题主题相似度和来源层级识别 8 组关联事件；仅表示内容相关，不代表已确认因果",
      "chains": [
        {
          "title": "A股“稳市一周”哪些事项落地？资金进场、监管升级",
          "causalLink": "多条原文围绕同一主题形成交叉印证；具体因果关系需以原始披露和后续事实为准",
          "evidenceItemIds": [],
          "nodes": [
            "A股“稳市一周”哪些事项落地？资金进场、监管升级",
            "A股三大指数集体收跌，沪指跌险守3600点",
            "A股三大股指早盘齐跌，大消费走强，AI硬件集体调整，恒指、恒科指双双上涨，MINIMAX再涨近20%",
            "A股四大指数集体低开，黄金、消费等板块逆势上涨",
            "A股将迎来跨年行情？投资主线有哪些？十大券商策略来了"
          ]
        },
        {
          "title": "本周美联储决议最大焦点：2027年加息几次？",
          "causalLink": "多条原文围绕同一主题形成交叉印证；具体因果关系需以原始披露和后续事实为准",
          "evidenceItemIds": [],
          "nodes": [
            "本周美联储决议最大焦点：2027年加息几次？",
            "【华尔街原声】前美联储副主席：就业数据疲软难阻美联储加息"
          ]
        },
        {
          "title": "华尔街在睡觉，亚洲散户在狂欢，美股变“不夜城赌场”？",
          "causalLink": "多条原文围绕同一主题形成交叉印证；具体因果关系需以原始披露和后续事实为准",
          "evidenceItemIds": [],
          "nodes": [
            "华尔街在睡觉，亚洲散户在狂欢，美股变“不夜城赌场”？",
            "财联社12月7日电，摩根士丹利表示，美股公用事业板块2027年有望再度跑赢大盘。",
            "美股下周进入“23小时交易”时代：北京时间上午10时新增交易时段 22:30常规开盘不变"
          ]
        },
        {
          "title": "美股启动23小时交易，港股定价逻辑生变？",
          "causalLink": "多条原文围绕同一主题形成交叉印证；具体因果关系需以原始披露和后续事实为准",
          "evidenceItemIds": [],
          "nodes": [
            "美股启动23小时交易，港股定价逻辑生变？",
            "财联社12月7日电，港股内房股午后拉升，融创中国涨超7%，万科企业、雅居乐集团、世茂集团等个股跟涨。",
            "康方生物引爆美股港股行情，中国药企市值暴涨284亿港元"
          ]
        },
        {
          "title": "财联社12月7日电，日本40年期国债收益率下跌4个基点至4.165%。",
          "causalLink": "多条原文围绕同一主题形成交叉印证；具体因果关系需以原始披露和后续事实为准",
          "evidenceItemIds": [],
          "nodes": [
            "财联社12月7日电，日本40年期国债收益率下跌4个基点至4.165%。",
            "财联社12月7日电，日本30年期国债收益率下跌3个基点，至3.980%。"
          ]
        }
      ]
    },
    "industryImpact": {
      "quadrants": {
        "insurance": {
          "level": "high",
          "summary": "5 条保险相关资讯",
          "items": [
            {
              "title": "红马甲闪耀apec以微光赴盛会平安养老险志愿者用微笑传递平安温度",
              "impact": "行业动态，适合客户沟通素材",
              "suggestion": "持续跟踪，视客户情况选择性沟通",
              "evidenceItemIds": [
                "news_cdc96b43001c"
              ]
            },
            {
              "title": "以数智为笔以客户为轴国寿铺展运营服务新画卷",
              "impact": "行业动态，适合客户沟通素材",
              "suggestion": "持续跟踪，视客户情况选择性沟通",
              "evidenceItemIds": [
                "news_6b51d47d58bf"
              ]
            },
            {
              "title": "慧保周报2026年第49周利好开门红10年期国债收益率跌破155创历史新低两头部险企迎重磅人事变",
              "impact": "行业动态，适合客户沟通素材",
              "suggestion": "持续跟踪，视客户情况选择性沟通",
              "evidenceItemIds": [
                "news_42b12eb3a3b5"
              ]
            }
          ]
        },
        "pe": {
          "level": "high",
          "summary": "22 条基金/资管相关资讯",
          "items": [
            {
              "title": "当国产算力开始用ROI说话：Deepseek和昇腾在用数字告诉我们什么？",
              "impact": "行业生态变化，关注中长期趋势",
              "suggestion": "简要了解，视情况纳入周报",
              "evidenceItemIds": []
            },
            {
              "title": "对冲基金借反弹抛售大型科技股！摩根士丹利：没人追高，反弹成色不足",
              "impact": "市场表现影响，可用于投资人沟通",
              "suggestion": "简要了解，视情况纳入周报",
              "evidenceItemIds": []
            },
            {
              "title": "美股启动23小时交易，港股定价逻辑生变？",
              "impact": "市场表现影响，可用于投资人沟通",
              "suggestion": "简要了解，视情况纳入周报",
              "evidenceItemIds": []
            }
          ]
        },
        "banking": {
          "level": "high",
          "summary": "18 条银行/货币政策相关资讯",
          "items": [
            {
              "title": "乐山商行落地四川首批“天府绿惠贷”，企业能碳表现成贷款利率“调节器”",
              "impact": "银行经营动态，关注对信用风险的传导",
              "suggestion": "持续跟踪，关注对行业整体信用环境的边际影响",
              "evidenceItemIds": []
            },
            {
              "title": "本周美联储决议最大焦点：2027年加息几次？",
              "impact": "银行经营动态，关注对信用风险的传导",
              "suggestion": "持续跟踪，关注对行业整体信用环境的边际影响",
              "evidenceItemIds": []
            },
            {
              "title": "财联社12月7日电，加拿大皇家银行将宝洁目标价从181美元上调至195美元。",
              "impact": "银行经营动态，关注对信用风险的传导",
              "suggestion": "持续跟踪，关注对行业整体信用环境的边际影响",
              "evidenceItemIds": []
            }
          ]
        },
        "trust": {
          "level": "high",
          "summary": "3 条信托/财富管理相关资讯",
          "items": [
            {
              "title": "深度｜万亿财富捐赠私人基金会，巴菲特遗产安排有何看点",
              "impact": "行业发展动态，关注业务机会",
              "suggestion": "视相关内容与自身业务关联度决定优先级",
              "evidenceItemIds": []
            },
            {
              "title": "管涛：银行结售汇顺差去哪儿了",
              "impact": "行业发展动态，关注业务机会",
              "suggestion": "视相关内容与自身业务关联度决定优先级",
              "evidenceItemIds": []
            },
            {
              "title": "咆哮年代的路口",
              "impact": "行业发展动态，关注业务机会",
              "suggestion": "视相关内容与自身业务关联度决定优先级",
              "evidenceItemIds": []
            }
          ]
        }
      }
    },
    "weeklyTrends": {
      "summary": "今日 150 条资讯，覆盖 4 个分类、8 个信源",
      "trends": [
        {
          "topic": "监管政策密集度上升",
          "evidence": "今日 8 条监管类资讯，监管层信号集中释放，关注政策落地节奏",
          "evidenceItemIds": [
            "news_1ffb44be0912"
          ],
          "direction": "上升"
        },
        {
          "topic": "行业动态活跃",
          "evidence": "今日 121 条行业动态资讯，行业层面信息充分，涉及多家机构/产品",
          "evidenceItemIds": [],
          "direction": "平稳"
        },
        {
          "topic": "货币政策信号",
          "evidence": "出现 12 次货币政策相关关键词，关注利率/流动性走向",
          "evidenceItemIds": [],
          "direction": "上升"
        },
        {
          "topic": "保险行业关注度",
          "evidence": "出现 5 条保险相关资讯，覆盖监管/市场/产品多维度",
          "evidenceItemIds": [
            "news_fc7d34e18160",
            "news_42b12eb3a3b5"
          ],
          "direction": "平稳"
        },
        {
          "topic": "市场行情波动",
          "evidence": "出现 63 条市场行情相关资讯，市场关注度提升",
          "evidenceItemIds": [
            "news_fc256a552c1e"
          ],
          "direction": "上升"
        }
      ]
    },
    "insurancePlanner": {
      "summary": "今日 5 条保险相关资讯，以下为规划师客户沟通参考",
      "talkingPoints": [
        {
          "topic": "红马甲闪耀apec以微光赴盛会平安养老险志愿者用微笑传递平安温度",
          "point": "养老金/年金市场动态，可用于退休规划客户的需求唤醒沟通",
          "action": "整理目标客户名单，准备年金利益演示",
          "evidenceItemIds": [
            "news_cdc96b43001c"
          ]
        },
        {
          "topic": "以数智为笔以客户为轴国寿铺展运营服务新画卷",
          "point": "保险科技/数字化转型进展，适合与高净值客户探讨行业前沿趋势",
          "action": "整理科技赋能案例，丰富客户沟通深度",
          "evidenceItemIds": [
            "news_6b51d47d58bf"
          ]
        },
        {
          "topic": "慧保周报2026年第49周利好开门红10年期国债收益率跌破155创历史新低两头部险企迎重磅人事变",
          "point": "保险行业经营数据发布，可作为与客户沟通时增强行业信心的素材",
          "action": "摘取关键数据，制作简洁的行业趋势卡片",
          "evidenceItemIds": [
            "news_42b12eb3a3b5"
          ]
        },
        {
          "topic": "科技体验日直击中国人寿如何用可信ai让保险服务可感可触",
          "point": "保险科技/数字化转型进展，适合与高净值客户探讨行业前沿趋势",
          "action": "整理科技赋能案例，丰富客户沟通深度",
          "evidenceItemIds": [
            "news_fc7d34e18160"
          ]
        }
      ]
    },
    "peOperations": {
      "summary": "今日 23 条基金/资管相关资讯，以下为运营参考",
      "talkingPoints": [
        {
          "topic": "当国产算力开始用ROI说话：Deepseek和昇腾在用数字告诉我们什么？",
          "point": "投资策略/工具创新，可作为投教内容和客户沟通差异化素材",
          "action": "研究新策略逻辑，评估与现有产品线的互补性",
          "evidenceItemIds": []
        },
        {
          "topic": "对冲基金借反弹抛售大型科技股！摩根士丹利：没人追高，反弹成色不足",
          "point": "市场波动时期，需主动沟通投资策略和风控措施",
          "action": "准备投资者沟通话术，强调风控纪律和长期视角",
          "evidenceItemIds": []
        },
        {
          "topic": "美股启动23小时交易，港股定价逻辑生变？",
          "point": "市场波动时期，需主动沟通投资策略和风控措施",
          "action": "准备投资者沟通话术，强调风控纪律和长期视角",
          "evidenceItemIds": []
        },
        {
          "topic": "买基金总不得劲？可能是这几个点没搞透",
          "point": "基金发行和资金流向反映市场情绪，影响渠道策略",
          "action": "关注资金流向变化，调整渠道推广节奏和重点",
          "evidenceItemIds": []
        }
      ]
    },
    "marketOutlook": {
      "summary": "今日 52 条宏观经济/政策相关资讯",
      "outlooks": [
        {
          "topic": "德国工厂订单意外下滑，汽车、机械板块拖累",
          "content": "宏观经济数据反映基本面修复节奏，是判断大类资产配置方向的底层参考",
          "evidenceItemIds": []
        },
        {
          "topic": "英国2027年12月6日起将正式废除纸质股票",
          "content": "宏观经济数据反映基本面修复节奏，是判断大类资产配置方向的底层参考",
          "evidenceItemIds": []
        },
        {
          "topic": "为提升盈利水平，美光将NAND产能几乎全部转向数据中心SSD",
          "content": "该动态反映当前政策/市场走向，建议结合自身持仓和策略评估影响",
          "evidenceItemIds": []
        },
        {
          "topic": "英伟达正重新评估其产品出口，外交部回应",
          "content": "该动态反映当前政策/市场走向，建议结合自身持仓和策略评估影响",
          "evidenceItemIds": []
        }
      ]
    },
    "sourceGeneratedBy": "rules"
  }
};
window.KEYWORD_INDEX = {
  "保险": [
    "news_6b51d47d58bf",
    "news_42b12eb3a3b5",
    "news_fc7d34e18160"
  ],
  "险企": [
    "news_42b12eb3a3b5"
  ],
  "保险业": [
    "news_42b12eb3a3b5"
  ],
  "养老": [
    "news_4f2c1f788ddd",
    "news_cdc96b43001c"
  ],
  "养老金": [
    "news_4f2c1f788ddd"
  ],
  "财险": [
    "news_42b12eb3a3b5"
  ],
  "国寿": [
    "news_6b51d47d58bf"
  ],
  "人保": [
    "news_42b12eb3a3b5",
    "news_5f8880e92b4b"
  ],
  "银行": [
    "news_035a2574d4c1",
    "news_24be95549749",
    "news_8eb02cba6ffe",
    "news_f05e84d45fd6",
    "news_99a31318eb92",
    "news_4dfe325599e3",
    "news_a88189bbe74f",
    "news_770c3cefb931",
    "news_fd07a0243011"
  ],
  "央行": [
    "news_923bdcd4537e",
    "news_035a2574d4c1",
    "news_2dc5db3231e7",
    "news_91df9eb8e085",
    "news_68db5d5830a6",
    "news_99a31318eb92",
    "news_b82904e83414",
    "news_b59ba59925a5",
    "news_a88189bbe74f",
    "news_fd07a0243011",
    "news_955bcf4d00d1",
    "news_da03a1b75145"
  ],
  "利率": [
    "news_035a2574d4c1",
    "news_5a43d7d87acc",
    "news_177cf7e9777d",
    "news_631539251ed1",
    "news_756bb4c52e70",
    "news_eee8539aa5fc",
    "news_8eb02cba6ffe",
    "news_d32837929377",
    "news_b82904e83414",
    "news_fd07a0243011"
  ],
  "存款利率": [
    "news_eee8539aa5fc",
    "news_8eb02cba6ffe",
    "news_b82904e83414"
  ],
  "逆回购": [
    "news_035a2574d4c1"
  ],
  "加息": [
    "news_177cf7e9777d",
    "news_631539251ed1",
    "news_f05e84d45fd6",
    "news_b82904e83414",
    "news_bbfce3a09acb",
    "news_b59ba59925a5",
    "news_aa6065ca584c",
    "news_f6952958c972",
    "news_fd07a0243011"
  ],
  "房贷": [
    "news_d32837929377"
  ],
  "存款": [
    "news_eee8539aa5fc",
    "news_8eb02cba6ffe",
    "news_b82904e83414"
  ],
  "股票": [
    "news_4f2c1f788ddd",
    "news_756bb4c52e70",
    "news_eee8539aa5fc",
    "news_dea37ade6d24",
    "news_9221f6c7a31a",
    "news_79100eb277e6",
    "news_955bcf4d00d1"
  ],
  "A股": [
    "news_fa6b951665bc",
    "news_c64fc4ce8b84",
    "news_db76ebcfb00f",
    "news_5581a2dd310a",
    "news_eee8539aa5fc"
  ],
  "港股": [
    "news_67cfeb73daaf",
    "news_2a3c6d1ee42d",
    "news_13ace783c439",
    "news_aa069275c50e",
    "news_aa4b61fc2b10",
    "news_11b9498fd4a2",
    "news_371a6e53e9cf"
  ],
  "美股": [
    "news_13ace783c439",
    "news_3d0c5c3faa70",
    "news_96367baa42f6",
    "news_756bb4c52e70",
    "news_b7bb9bc65390",
    "news_9311e788ea32",
    "news_c12dd4f4128d",
    "news_dea37ade6d24",
    "news_9221f6c7a31a",
    "news_a2f2023cd29b",
    "news_9a68511aa903",
    "news_aa6065ca584c",
    "news_0b325736ff99",
    "news_179f7d351405",
    "news_fbd49b25de9a",
    "news_5fb1a13b684f"
  ],
  "大盘": [
    "news_c12dd4f4128d"
  ],
  "指数": [
    "news_5e09d027e42d",
    "news_cd035cf896d8",
    "news_fa6b951665bc",
    "news_c64fc4ce8b84",
    "news_db76ebcfb00f",
    "news_6a421e6d2ba7",
    "news_157c4600821e",
    "news_0a9569f0176d",
    "news_9f705f392eb5",
    "news_3d0c5c3faa70",
    "news_756bb4c52e70",
    "news_b7bb9bc65390",
    "news_9311e788ea32",
    "news_c12dd4f4128d",
    "news_0abb7a15a68f",
    "news_dea37ade6d24",
    "news_d32837929377",
    "news_9e3c35638841",
    "news_a2f2023cd29b",
    "news_6a52e7e8061b",
    "news_179f7d351405",
    "news_fbd49b25de9a",
    "news_2009c7d89b6d"
  ],
  "ETF": [
    "news_ca6704109ca7",
    "news_770c3cefb931"
  ],
  "债券": [
    "news_100616629556",
    "news_24be95549749",
    "news_0a9569f0176d",
    "news_d32837929377",
    "news_a88189bbe74f",
    "news_647ca03d36a0"
  ],
  "国债": [
    "news_8ca285053703",
    "news_0abb7a15a68f",
    "news_d32837929377",
    "news_e1c350d0f455",
    "news_42b12eb3a3b5"
  ],
  "公司债": [
    "news_0a9569f0176d",
    "news_d32837929377"
  ],
  "期货": [
    "news_13ace783c439",
    "news_eee8539aa5fc",
    "news_0abb7a15a68f",
    "news_9221f6c7a31a",
    "news_7693d3c3db6c",
    "news_90b74eb32b50",
    "news_fbd49b25de9a",
    "news_5fb1a13b684f",
    "news_61e2a013c495"
  ],
  "期权": [
    "news_61e2a013c495"
  ],
  "IPO": [
    "news_603767e72292",
    "news_ebb0ea1aab64"
  ],
  "上市": [
    "news_c64fc4ce8b84",
    "news_db76ebcfb00f",
    "news_6a421e6d2ba7",
    "news_24be95549749",
    "news_2a3c6d1ee42d",
    "news_5581a2dd310a",
    "news_756bb4c52e70",
    "news_603767e72292",
    "news_2a87e99f2e8b",
    "news_aa4b61fc2b10",
    "news_510fbe737485",
    "news_f926c2d3d5ab",
    "news_11b9498fd4a2",
    "news_462bc25c4017",
    "news_ebb0ea1aab64",
    "news_c32dd26bc40a",
    "news_009efba1e945",
    "news_8d95e83c5ab5"
  ],
  "退市": [
    "news_f926c2d3d5ab"
  ],
  "增持": [
    "news_923bdcd4537e",
    "news_91df9eb8e085",
    "news_68db5d5830a6",
    "news_955bcf4d00d1",
    "news_1d65989d9e7c"
  ],
  "回购": [
    "news_035a2574d4c1",
    "news_1183883a6e68"
  ],
  "券商": [
    "news_5581a2dd310a",
    "news_9f705f392eb5",
    "news_96367baa42f6"
  ],
  "投行": [
    "news_5581a2dd310a",
    "news_c12dd4f4128d",
    "news_c32dd26bc40a"
  ],
  "投资者": [
    "news_3d0c5c3faa70",
    "news_bdc081cf07b9",
    "news_c12dd4f4128d",
    "news_f05e84d45fd6",
    "news_9221f6c7a31a",
    "news_9a68511aa903",
    "news_aa6065ca584c",
    "news_a88189bbe74f",
    "news_770c3cefb931",
    "news_5fb1a13b684f",
    "news_3fea03a8ce65",
    "news_2dabaee88b4c",
    "news_fc256a552c1e",
    "news_8d95e83c5ab5"
  ],
  "机构": [
    "news_24be95549749",
    "news_043d1edbeb4b",
    "news_5581a2dd310a",
    "news_d40e1acbbc79",
    "news_fb70b4c31ae7",
    "news_756bb4c52e70",
    "news_f52f5e3b4b3c",
    "news_c8f8bee8e9e2",
    "news_f049ecab79aa",
    "news_da986401954f",
    "news_0f16da520625",
    "news_a88189bbe74f",
    "news_462bc25c4017",
    "news_3e6ccdc888b6",
    "news_c32dd26bc40a",
    "news_776bae5f49f1"
  ],
  "监管": [
    "news_738b39599ea3",
    "news_5f26e2a61f22",
    "news_c8f8bee8e9e2",
    "news_9a68511aa903",
    "news_5fb1a13b684f",
    "news_009efba1e945",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "证监会": [
    "news_009efba1e945",
    "news_1ffb44be0912",
    "news_2dabaee88b4c",
    "news_fc256a552c1e",
    "news_8d95e83c5ab5",
    "news_61e2a013c495"
  ],
  "深交所": [
    "news_896ca0a8d3e5",
    "news_603767e72292"
  ],
  "上交所": [
    "news_896ca0a8d3e5"
  ],
  "北交所": [
    "news_462bc25c4017"
  ],
  "港交所": [
    "news_2a3c6d1ee42d",
    "news_902a78fbf6ef",
    "news_13ace783c439",
    "news_11b9498fd4a2",
    "news_ebb0ea1aab64"
  ],
  "处罚": [
    "news_2dabaee88b4c",
    "news_fc256a552c1e",
    "news_8d95e83c5ab5"
  ],
  "问责": [
    "news_cfac159e3470"
  ],
  "通报": [
    "news_5a397f52198b",
    "news_4dfe325599e3"
  ],
  "条款": [
    "news_ccca22f04dab",
    "news_3abe1a12c217",
    "news_b7bb9bc65390",
    "news_2c416453682f",
    "news_9ed7c51f0e46",
    "news_d67e952b973c"
  ],
  "办法": [
    "news_4f2c1f788ddd",
    "news_7422ef219093",
    "news_756bb4c52e70",
    "news_955bcf4d00d1"
  ],
  "通知": [
    "news_c8f8bee8e9e2",
    "news_f926c2d3d5ab"
  ],
  "指引": [
    "news_40acd1a422ae"
  ],
  "意见": [
    "news_50893ceef8f5",
    "news_4f2c1f788ddd",
    "news_7422ef219093",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "规定": [
    "news_7422ef219093"
  ],
  "法规": [
    "news_8d95e83c5ab5"
  ],
  "解读": [
    "news_8eb02cba6ffe",
    "news_aa069275c50e",
    "news_510fbe737485",
    "news_f926c2d3d5ab",
    "news_776bae5f49f1"
  ],
  "经济": [
    "news_50893ceef8f5",
    "news_9d0d30ef8397",
    "news_a73f67c6e815",
    "news_f90aed42dd5d",
    "news_2c14b8bc8f23",
    "news_d40e1acbbc79",
    "news_b90e205ff908",
    "news_177cf7e9777d",
    "news_13ace783c439",
    "news_778d0a0eeae0",
    "news_96eb7eb63a8b",
    "news_eee8539aa5fc",
    "news_68db5d5830a6",
    "news_6e4dca947648",
    "news_8eb02cba6ffe",
    "news_d32837929377",
    "news_99a31318eb92",
    "news_b59ba59925a5",
    "news_aa6065ca584c",
    "news_e1106f5e627f",
    "news_0356fe298bdc",
    "news_fd07a0243011",
    "news_12e1c9233eb3",
    "news_955bcf4d00d1"
  ],
  "高质量发展": [
    "news_009efba1e945",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "GDP": [
    "news_e1106f5e627f"
  ],
  "信贷": [
    "news_c140e6851d69"
  ],
  "货币政策": [
    "news_d40e1acbbc79",
    "news_13ace783c439",
    "news_3d0c5c3faa70",
    "news_6e4dca947648"
  ],
  "财政政策": [
    "news_d40e1acbbc79",
    "news_13ace783c439",
    "news_6e4dca947648"
  ],
  "汇率": [
    "news_11b9498fd4a2",
    "news_1d65989d9e7c"
  ],
  "人民币": [
    "news_100616629556",
    "news_16de9fb70d73",
    "news_24be95549749",
    "news_13ace783c439",
    "news_9d609b0f3215",
    "news_11b9498fd4a2",
    "news_371a6e53e9cf"
  ],
  "外汇": [
    "news_91df9eb8e085",
    "news_1d65989d9e7c"
  ],
  "离岸": [
    "news_24be95549749"
  ],
  "在岸": [
    "news_9d609b0f3215"
  ],
  "美元": [
    "news_63a532f45f6a",
    "news_100616629556",
    "news_16de9fb70d73",
    "news_2dc5db3231e7",
    "news_0a9569f0176d",
    "news_7a9a4782b299",
    "news_e319b9832210",
    "news_b7bb9bc65390",
    "news_9311e788ea32",
    "news_91df9eb8e085",
    "news_2c416453682f",
    "news_f05e84d45fd6",
    "news_d32837929377",
    "news_c8f8bee8e9e2",
    "news_c140e6851d69",
    "news_2a87e99f2e8b",
    "news_7693d3c3db6c",
    "news_9d609b0f3215",
    "news_1183883a6e68",
    "news_fe8c40070016",
    "news_2f40af9b6224",
    "news_f6952958c972",
    "news_66bfa35e8b66",
    "news_a45ad114f602",
    "news_af34c8733bd3",
    "news_90b74eb32b50",
    "news_40acd1a422ae",
    "news_1d65989d9e7c",
    "news_3fefaee1d15f"
  ],
  "欧元": [
    "news_24be95549749"
  ],
  "通胀": [
    "news_177cf7e9777d",
    "news_631539251ed1",
    "news_b82904e83414",
    "news_bbfce3a09acb",
    "news_a540e5ed955d",
    "news_b59ba59925a5",
    "news_fd07a0243011"
  ],
  "衰退": [
    "news_ca7182be398a"
  ],
  "房地产": [
    "news_9d0d30ef8397",
    "news_a73f67c6e815",
    "news_e593ba03d9f6",
    "news_13ace783c439",
    "news_68db5d5830a6",
    "news_6e4dca947648",
    "news_8eb02cba6ffe",
    "news_cc07ba09c9d3"
  ],
  "地产": [
    "news_9d0d30ef8397",
    "news_a73f67c6e815",
    "news_e593ba03d9f6",
    "news_13ace783c439",
    "news_68db5d5830a6",
    "news_6e4dca947648",
    "news_8eb02cba6ffe",
    "news_cc07ba09c9d3"
  ],
  "楼市": [
    "news_8eb02cba6ffe"
  ],
  "住房": [
    "news_9d0d30ef8397",
    "news_0a9569f0176d",
    "news_68db5d5830a6",
    "news_cc07ba09c9d3"
  ],
  "消费": [
    "news_c64fc4ce8b84",
    "news_157c4600821e",
    "news_9f705f392eb5",
    "news_13ace783c439",
    "news_9311e788ea32",
    "news_68db5d5830a6",
    "news_6e4dca947648",
    "news_da986401954f",
    "news_c140e6851d69",
    "news_bbfce3a09acb",
    "news_a540e5ed955d",
    "news_e1106f5e627f"
  ],
  "投资": [
    "news_50893ceef8f5",
    "news_ca6704109ca7",
    "news_838e48005c28",
    "news_f90aed42dd5d",
    "news_4f2c1f788ddd",
    "news_7422ef219093",
    "news_902a78fbf6ef",
    "news_0a9569f0176d",
    "news_13ace783c439",
    "news_3d0c5c3faa70",
    "news_bdc081cf07b9",
    "news_756bb4c52e70",
    "news_eee8539aa5fc",
    "news_c12dd4f4128d",
    "news_68db5d5830a6",
    "news_6e4dca947648",
    "news_f05e84d45fd6",
    "news_d32837929377",
    "news_9221f6c7a31a",
    "news_9a68511aa903",
    "news_aa6065ca584c",
    "news_a88189bbe74f",
    "news_647ca03d36a0",
    "news_bcb78371ba3b",
    "news_11b9498fd4a2",
    "news_770c3cefb931",
    "news_c03faf59d946",
    "news_955bcf4d00d1",
    "news_5fb1a13b684f",
    "news_3fea03a8ce65",
    "news_2dabaee88b4c",
    "news_fc256a552c1e",
    "news_8d95e83c5ab5"
  ],
  "出口": [
    "news_2dc5db3231e7",
    "news_e1704e3ec92e",
    "news_c8f8bee8e9e2",
    "news_e1106f5e627f",
    "news_66bfa35e8b66"
  ],
  "贸易": [
    "news_50893ceef8f5",
    "news_100616629556",
    "news_db76ebcfb00f",
    "news_b90e205ff908",
    "news_756bb4c52e70",
    "news_b59ba59925a5",
    "news_66bfa35e8b66"
  ],
  "产业链": [
    "news_838e48005c28",
    "news_a88189bbe74f"
  ],
  "供应链": [
    "news_c8f8bee8e9e2"
  ],
  "就业": [
    "news_9d0d30ef8397",
    "news_d40e1acbbc79",
    "news_177cf7e9777d",
    "news_13ace783c439",
    "news_756bb4c52e70",
    "news_6e4dca947648",
    "news_2c416453682f",
    "news_bbfce3a09acb",
    "news_f6952958c972",
    "news_12e1c9233eb3"
  ],
  "失业": [
    "news_bbfce3a09acb"
  ],
  "收入": [
    "news_eee8539aa5fc",
    "news_79100eb277e6",
    "news_462bc25c4017",
    "news_371a6e53e9cf"
  ],
  "黄金": [
    "news_923bdcd4537e",
    "news_13ace783c439",
    "news_91df9eb8e085",
    "news_68db5d5830a6",
    "news_0abb7a15a68f",
    "news_aa6065ca584c",
    "news_f6952958c972",
    "news_955bcf4d00d1",
    "news_1d65989d9e7c"
  ],
  "金价": [
    "news_f6952958c972",
    "news_1d65989d9e7c"
  ],
  "原油": [
    "news_b90e205ff908",
    "news_1e6e6aa5ba24",
    "news_7693d3c3db6c"
  ],
  "工业": [
    "news_5f91f20a7e88",
    "news_ff3a4a8e2e49",
    "news_3d0c5c3faa70",
    "news_dea37ade6d24",
    "news_31168793042b",
    "news_2009c7d89b6d"
  ],
  "利润": [
    "news_5f8880e92b4b"
  ],
  "股市": [
    "news_631539251ed1",
    "news_8eb02cba6ffe",
    "news_0abb7a15a68f",
    "news_2009c7d89b6d"
  ],
  "美联储": [
    "news_5a43d7d87acc",
    "news_177cf7e9777d",
    "news_3d0c5c3faa70",
    "news_631539251ed1",
    "news_2c416453682f",
    "news_0abb7a15a68f",
    "news_f05e84d45fd6",
    "news_bbfce3a09acb",
    "news_a540e5ed955d",
    "news_aa6065ca584c",
    "news_f6952958c972"
  ],
  "欧央行": [
    "news_b82904e83414"
  ],
  "信托": [
    "news_756bb4c52e70"
  ],
  "资管": [
    "news_4f2c1f788ddd",
    "news_7422ef219093",
    "news_756bb4c52e70",
    "news_955bcf4d00d1"
  ],
  "固收": [
    "news_0a9569f0176d",
    "news_647ca03d36a0"
  ],
  "权益": [
    "news_7422ef219093",
    "news_68db5d5830a6",
    "news_647ca03d36a0",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "募集": [
    "news_24be95549749"
  ],
  "认购": [
    "news_aa4b61fc2b10"
  ]
};
