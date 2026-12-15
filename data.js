// finhot auto-generated data - powered by RSSHub + financial sources + Zhihu OpenAPI
// Generated: 2026-12-15T05:24:45.463Z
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
  "date": "2026-12-15",
  "generatedAt": "2026-12-15T05:24:45.463Z",
  "lead": "今日新增 90 条，共 150 条精选资讯",
  "items": [
    {
      "title": "A股三大指数午后集体翻红",
      "sourceUrl": "https://www.36kr.com/newsflashes/4113030426265094",
      "publishedAt": "2026-12-15T05:10:54.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，A股三大指数午后集体翻红，人形机器人、工业母机板块涨幅居前。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_db3dd3cefec7",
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
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
      "eventId": "event_a3c5d0364922"
    },
    {
      "title": "大众汽车的两难选择：全球汽车供应链正在走向区域化吗",
      "sourceUrl": "https://opinion.caixin.com/2026-12-15/102515552.html",
      "publishedAt": "2026-12-15T05:00:15.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "这场争论说明，全球汽车产业的分工关系正在发生变化。企业在选择研发伙伴、安排生产基地和进入不同市场时，越来越需要考虑当地的产业基础、政策规则和技术标准\n       　　大众汽车内部，围绕一套中国软件，出现了不同声音。\n　　12月8日，路透社报道，大众管理层近期就是否将中国研发的电子电气架构（CEA）引入欧洲市场产生分歧。两套方案背后，是不同的技术伙伴，也牵涉大众此前已经作出的巨额投资。按照路透社援",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0ada1212a4f9",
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
      "title": "11月工业增加值同比增长再放缓至4.6% 略低于预期",
      "sourceUrl": "https://economy.caixin.com/2026-12-15/102515549.html",
      "publishedAt": "2026-12-15T04:59:27.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "装备制造业贡献总体工业增长，其中电子行业高增20%以上，原材料和消费品制造业较弱；工业企业出口交货值维持高位水平，显示后续出口对工业的拉动仍强\n       　　【财新网】2026年11月，受出口拉动效应、产业结构优化等影响，工业生产同比增长4.6%，略低于此前市场预期。\n　　国家统计局12月15日公布的数据显示，2026年11月，规模以上工业增加值扣除价格因素后同比实际增长4.6%，增速较上月回",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c0d74aab183c",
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
      "title": "中国稀土集团增资至约94.7亿",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112968890451719",
      "publishedAt": "2026-12-15T04:56:14.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，中国稀土集团有限公司发生工商变更，注册资本由1亿人民币增至约94.7亿人民币，增幅约9365%。中国稀土集团有限公司成立于2021年12月，法定代表人为刘雷云，经营范围包括稀有稀土金属矿采选、稀有稀土金属冶炼、有色金属压延加工等。股东信息显示，该公司由中国铝业集团有限公司、中国五矿股份有限公司、赣州工业投资控股集团有限公司等共同持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_728518ad55f3",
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
      "eventId": "event_682b62d826bc"
    },
    {
      "title": "印度新股表现大幅跑赢大盘，市场看好2027年IPO募资续创新高",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112979267896837",
      "publishedAt": "2026-12-15T04:48:43.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "统计数据显示，在印度IPO创纪录的今年，募资规模达1亿美元以上的新股中，超过四分之三实现了两位数的累计涨幅，大幅跑赢同期下跌约1%的基准NSE Nifty 50指数。分析指出，随着整体股市有望复苏及外资买盘回流，印度IPO市场动能将进一步加速，预计2027年募资总额将连续第四年创下历史新高。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_d536ce018f09",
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
          "score": 28,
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
      "title": "上海人工智能产业基金等入股钛虎机器人",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112968414758662",
      "publishedAt": "2026-12-15T04:33:45.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，钛虎机器人科技（上海）有限公司发生工商变更，新增台州智虎股权投资合伙企业（有限合伙）、上海人工智能产业股权投资基金合伙企业（有限合伙）等为股东，同时，注册资本由约470.4万人民币增至约552.7万人民币。\n该公司成立于2020年8月，法定代表人为易港，经营范围包括智能机器人的研发、智能机器人销售、人工智能硬件销售等，由上海中移数字转型产业私募基金合伙企业（有限",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6038a0146cd3",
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
          "score": 61,
          "reasons": [
            "命中私募销售运营核心主题 2 项"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "超600家展商竞逐机器人赛道，CES将上演全球产业较量",
      "sourceUrl": "https://www.yicai.com/news/103482868.html",
      "publishedAt": "2026-12-15T04:31:50.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "物理AI站上主舞台，从秀肌肉到拼订单。“周末还要继续加班，元旦出发。”一位即将在下月参加2027年全球消费电子展（CES）的机器人企业员工告诉第一财经记者，为了在展会上有更好的表现，团队仍在不断进行头脑风暴，打磨参展方案。距离CES开幕还有不到一个月时间，机器人已经成为本届展会最受关注的赛道之一。主办方美国消费者技术协会（CTA）披露，本届展会创新奖申报数量接近4000项，其中机器人类申报数量同比",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3a1e6086d694",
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
      "title": "中央财办：房地产新模式制度文件已全部出齐",
      "sourceUrl": "https://www.caixin.com/2026-12-15/102515540.html",
      "publishedAt": "2026-12-15T04:18:23.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "中指研究院认为，中央财办强调给市场和企业留出适应空间，或表明各地在落实实施细则时，将进一步释放政策弹性空间，促进新旧模式平稳过渡\n       　　【财新网】房地产发展新模式的制度建设进入落地阶段。12月14日，中央财办有关负责人在解读2026年中央经济工作会议精神时提出，新模式相关制度政策文件已全部出齐，在落地实施过程中要加强政策协同，做好衔接，给市场企业留出适应空间。\n　　上海易居房地产研究院",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_65d5e3f30848",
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
        "regDocument": 6,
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
      "title": "财联社12月15日电，日经225指数跌破58000点，日内跌超1%。",
      "sourceUrl": "https://www.cls.cn/detail/2562353",
      "publishedAt": "2026-12-15T04:15:36.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日电，日经225指数跌破58000点，日内跌超1%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_bd02f159cf52",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月15日电，日本30年期国债收益率下跌3个基点至3.78%。",
      "sourceUrl": "https://www.cls.cn/detail/2562351",
      "publishedAt": "2026-12-15T04:12:13.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日电，日本30年期国债收益率下跌3个基点至3.78%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f4dc2a1e3ea1",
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
        "无口径收益宣传"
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
      "eventId": null
    },
    {
      "title": "韩国KOSPI指数跌幅扩大至4%",
      "sourceUrl": "https://www.cls.cn/detail/2562348",
      "publishedAt": "2026-12-15T04:09:05.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【韩国KOSPI指数跌幅扩大至4%】财联社12月15日电，韩国KOSPI指数下跌4%，报4926.24点。SK海力士跌逾5%，三星电子跌近3%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_97ec973e13f4",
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
      "title": "海光信息董事长历军：中国可用算力将极度紧张 需通过系统能力弥补单芯片短板",
      "sourceUrl": "https://www.cls.cn/detail/2562343",
      "publishedAt": "2026-12-15T04:05:28.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【海光信息董事长历军：中国可用算力将极度紧张 需通过系统能力弥补单芯片短板】《科创板日报》15日讯，在今日举行的光合组织2026人工智能创新大会上，国家先进计算产业创新中心主任、中科曙光、海光信息董事长历军表示，未来的3至5年，中国的可用算力将会出现极度紧张的状况，需通过系统能力弥补单芯片短板。2027年，中国算力将迎来发展的黄金时期。会上，海光信息发布深算四号系列，提供面向智能终端、AI服务器及",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e90ad1ce8ce5",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月15日午间新闻精选",
      "sourceUrl": "https://www.cls.cn/detail/2562347",
      "publishedAt": "2026-12-15T04:04:43.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【财联社12月15日午间新闻精选】\n1、截至午间收盘，沪指跌0.17%，深证成指跌0.41%，创业板指跌0.57%。\n2、港股午间收盘，恒生指数跌1.24%，恒生科技指数跌1.56%。\n3、国家统计局数据显示，11月份，规模以上工业增加值同比实际增长4.6%；1—11月份，规模以上工业增加值同比增长5.2%。1—11月份，全国固定资产投资（不含农户）395107亿元，同比下降8.9%。1—11月份",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c860517fcae8",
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
      "eventId": null
    },
    {
      "title": "恒指午间休盘跌1.24%，恒生科技指数跌1.56%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112963671312129",
      "publishedAt": "2026-12-15T04:03:00.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，恒指午间休盘跌1.24%，恒生科技指数跌1.56%；电气设备、医药生物板块领跌，兆科眼科跌超30%，信达生物跌超5%，宁德时代跌超4%；煤炭、石油石化板块涨幅居前，中国石油股份、中国神华涨超1%；南向资金净买入58.81亿港元。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e8a3b6d11ce8",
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
      "title": "港股午评：恒生指数跌1.24% 恒生科技指数跌1.56%",
      "sourceUrl": "https://www.cls.cn/detail/2562344",
      "publishedAt": "2026-12-15T04:00:20.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【港股午评：恒生指数跌1.24% 恒生科技指数跌1.56%】财联社12月15日电，港股午间收盘，恒生指数跌1.24%，恒生科技指数跌1.56%。大型科网股普跌，百度集团、美团、阿里巴巴跌超2%，京东集团、腾讯控股跌近2%。锂电池股走弱，宁德时代跌逾4%，比亚迪股份跌近4%，中创新航跌近3%。创新药概念股普跌，信达生物、金斯瑞生物科技跌逾5%，歌礼制药跌近5%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_23454f19f131",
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
      "eventId": null
    },
    {
      "title": "机构：存储供应预计从2027年下半年开始改善 到2028年初有望接近正常水平",
      "sourceUrl": "https://www.cls.cn/detail/2562341",
      "publishedAt": "2026-12-15T03:58:10.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【机构：存储供应预计从2027年下半年开始改善 到2028年初有望接近正常水平】财联社12月15日电，Counterpoint咨询数据预计，即使存储供应状况改善，智能手机SoC的平均售价仍将高于以往水平。虽然部分短期成本压力可能得到缓解，但先进制程晶圆成本上升、芯片设计日益复杂、先进封装，以及更高的AI需求，都可能使整体成本保持在高位。然而，不同价位段的价格走势会有所不同。展望未来，智能手机SoC",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_63c9962be259",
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
      "title": "12月15日午间涨停分析",
      "sourceUrl": "https://www.cls.cn/detail/2562325",
      "publishedAt": "2026-12-15T03:56:19.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【12月15日午间涨停分析】财联社12月15日电，今日午盘全市场共30股涨停，连板股总数7只，27股封板未遂，封板率为53%（不含ST股、退市股）。焦点股方面，机器人概念股华新精科5连板，电力股大连热电3连板。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6c9bcfa47b12",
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
      "title": "沙特与美国敲定240亿美元军购协议 购买48架F-35战机",
      "sourceUrl": "https://www.cls.cn/detail/2562335",
      "publishedAt": "2026-12-15T03:47:30.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【沙特与美国敲定240亿美元军购协议 购买48架F-35战机】财联社12月15日电，沙特和美国正推进购买美制F-35战机的协议。据《今日印度》12月15日报道，沙特与美国敲定了240亿美元军购协议，购买48架F-35战斗机。沙特现在将开始与制造该型飞机的洛克希德·马丁公司进行谈判。报道称，目前尚不清楚这些飞机何时交付。以色列是目前中东地区唯一运营F-35的国家，该机型被广泛认为是世界上最先进的战斗",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ddcc9ae0740c",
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
      "eventId": null
    },
    {
      "title": "11月社零同比增速微升至0.5% 低于市场预期",
      "sourceUrl": "https://economy.caixin.com/2026-12-15/102515524.html",
      "publishedAt": "2026-12-15T03:47:02.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "汽车类消费仍是最大拖累，通讯器材类消费增速继续放缓，透支效应渐显；必选类消费低位修复；服务零售额表现继续好于商品消费，1—11月社会消费商品和服务零售总额同比增长2.5%\n       　　【财新网】2026年11月，在上年基数明显下降和秋假地区增加的影响下，社会消费品零售总额增速略有回升，但仍低于市场预期。\n　　国家统计局12月15日公布的数据显示，11月社会消费品零售总额同比增长0.5%，增速",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c2ebe1dab54a",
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
      "title": "一品红：全资子公司创新药APH04415片临床试验注册申请获受理",
      "sourceUrl": "https://www.cls.cn/detail/2562334",
      "publishedAt": "2026-12-15T03:46:37.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【一品红：全资子公司创新药APH04415片临床试验注册申请获受理】财联社12月15日电，一品红公告，公司全资子公司广州市联瑞制药有限公司申报的创新药物APH04415片的药物临床试验申请获得国家药品监督管理局受理，并收到《受理通知书》。该药品拟用于成人急性痛风性关节炎的治疗，注册分类为化学药品1类，受理号CXHL2601589、CXHL2601590。APH04415片在境内外均未上市，目前全球",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5f64d9a35fc6",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
      "title": "税总修订企业所得税扣除规定，单位已代扣税款可不再开票抵税",
      "sourceUrl": "https://www.yicai.com/news/103482797.html",
      "publishedAt": "2026-12-15T03:46:35.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "此次修订放宽部分取票规定，扩大部分凭证范围，减轻办税负担为了进一步规范企业所得税税前扣除凭证管理，税务总局有新动作，将进一步减轻企业办税负担。\n\n12月15日，税务总局对《企业所得税税前扣除凭证管理办法》（下称《办法》）进行了修改，并向社会公开征求意见。修订后的《办法》征求意见稿有诸多变化，包括放宽部分取票规定，扩大部分凭证范围，以减轻企业办税负担。\n\n比如，企业在境内发生的支出项目属于增值税应税",
      "sourceName": "第一财经",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b30f74090923",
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
        "regDocument": 6,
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
        "官方监管"
      ],
      "eventId": null
    },
    {
      "title": "算力需求火热，甲骨文CFO：因美国监管新规损失的订单本季度已经补回",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112915682477826",
      "publishedAt": "2026-12-15T03:44:01.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "美东时间周一盘后，甲骨文首席财务官希拉里·马克森在财报会上透露：“受美国监管新规影响，部分合同此前从剩余履约义务（RPO）中移除。但由于市场需求极强，被移除的合同，大部分本季度就以同等甚至更优价格重新签约。季度结束之后，RPO剩余缺口也全部补齐，侧面印证市场需求火热。”（财联社）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c96cddb60161",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 70,
      "rawScore": 70,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 6,
        "recency": 15,
        "actionability": 4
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
          "score": 72,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 46,
          "reasons": [
            "命中关联主题 2 项",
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
      "eventId": "event_344d2f50d055"
    },
    {
      "title": "前10月中部6省进出口增超两成，枢纽经济重塑内陆区位",
      "sourceUrl": "https://www.yicai.com/news/103482795.html",
      "publishedAt": "2026-12-15T03:40:56.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "今年前10月，中部6省进出口总值为3.87万亿元，同比增长超两成。近日，国务院批复设立鄂州空港综合保税区，这是全国首个专业货运机场配套的综保区，推动货物在中部地区“留下来、加工好、再出海”。\n\n今年前10个月，鄂州花湖国际机场航空货邮吞吐量突破百万吨。这座亚洲首个专业货运枢纽机场的货量增长曲线，正是中部从“通道过路”转向“枢纽经济”的缩影。\n\n海关总署统计数据显示，今年前10个月，中部6省进出口总",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c953b051c547",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 61,
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
        "evidence": 5,
        "recency": 15,
        "actionability": 4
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
      "title": "OpenAI承诺协助澳大利亚加强网络防御，应对持续不断的网络攻击",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112920273176069",
      "publishedAt": "2026-12-15T03:37:43.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "OpenAI承诺帮助澳大利亚应对接连发生的网络攻击，并告知总理安东尼·阿尔巴尼斯，该公司正在分析黑客如何利用其人工智能（AI）模型及其他实验室开发的模型。OpenAI首席全球事务官Chris Lehane在周日的一封信中表示，公司正与澳大利亚政府（包括国家安全机构）合作，向其提供“最先进的网络安全模型，以帮助保障澳大利亚关键基础设施的安全”。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a0a820f336f7",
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
      "title": "中国稀土集团增资至约94.7亿 增幅约9365%",
      "sourceUrl": "https://www.cls.cn/detail/2562326",
      "publishedAt": "2026-12-15T03:35:01.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【中国稀土集团增资至约94.7亿 增幅约9365%】财联社12月15日电，天眼查App显示，近日，中国稀土集团有限公司发生工商变更，注册资本由1亿人民币增至约94.7亿人民币，增幅约9365%。中国稀土集团有限公司成立于2021年12月，法定代表人为刘雷云，经营范围包括稀有稀土金属矿采选、稀有稀土金属冶炼、有色金属压延加工等。股东信息显示，该公司由中国铝业集团有限公司、中国五矿股份有限公司、赣州工",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_0b25962a3c26",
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
      "eventId": "event_682b62d826bc"
    },
    {
      "title": "ETF午盘：机器人ETF景顺领涨2.39% 中证2000增强ETF海富通领跌7.81%",
      "sourceUrl": "https://www.cls.cn/detail/2562318",
      "publishedAt": "2026-12-15T03:34:14.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【ETF午盘：机器人ETF景顺领涨2.39% 中证2000增强ETF海富通领跌7.81%】财联社12月15日电，据财联社盯盘数据显示，ETF午间收盘，机器人ETF景顺领涨2.39%，机器人ETF华安涨2.35%，机器人ETF鹏华涨2.29%；中证2000增强ETF海富通领跌7.81%，金融科技ETF鹏华跌2.72%，港股通医疗ETF工银跌2.59%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f265aa36a8c2",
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
      "eventId": null
    },
    {
      "title": "A股三大指数午间休盘集体下跌，机器人概念大涨",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112934819071492",
      "publishedAt": "2026-12-15T03:33:39.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，A股三大指数午间休盘集体下跌，沪指跌0.17%，深成指跌0.41%，创业板指跌0.57%；机器人概念大涨，兆威机电、浙江荣泰、巨轮智能等多股涨停；半导体板块走强，大港股份、上海贝岭涨停；餐饮旅游、网络安全板块跌幅居前，桂林旅游、吉大正元跌停，三未信安跌超10%；个股跌多涨少，全市场超3900股下跌。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4ac33e14b583",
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项"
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月15日电，派杰投资将甲骨文(ORCL.N)的目标价从225美元下调至175美元。",
      "sourceUrl": "https://www.cls.cn/detail/2562323",
      "publishedAt": "2026-12-15T03:32:43.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日电，派杰投资将甲骨文(ORCL.N)的目标价从225美元下调至175美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_268afa766a7f",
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
      "title": "ETF两市成交额2487.58亿 同比减少1226.18亿",
      "sourceUrl": "https://www.cls.cn/detail/2562313",
      "publishedAt": "2026-12-15T03:32:42.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【ETF两市成交额2487.58亿 同比减少1226.18亿】财联社12月15日电，据财联社盯盘数据显示，截至午间收盘，ETF两市成交额报2487.58亿元，较昨日此时减少1226.18亿元。\n分类型来看，股票型ETF成交额850.75亿元，增加83.91亿元；债券型ETF成交额1112.58亿元，减少1213.48亿元；货币型ETF成交额163.71亿元，增加3.33亿元；商品型ETF成交额38",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2f10239cc5d4",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "国内期货主力合约多数下跌 液化石油气（LPG）跌近4%",
      "sourceUrl": "https://www.cls.cn/detail/2562320",
      "publishedAt": "2026-12-15T03:31:59.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【国内期货主力合约多数下跌 液化石油气（LPG）跌近4%】财联社12月15日电，国内期货主力合约多数下跌，液化石油气（LPG）跌近4%，燃料油、沥青跌超3%，国际铜跌近3%，红枣、沪铜、甲醇、沪银、豆一跌超2%。涨幅方面，氢氧化锂、集运欧线、纯碱、尿素涨超1%，焦炭、焦煤、对二甲苯涨近1%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6290ebfcfe2e",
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
      "title": "午评：科创50指数半日涨0.63% 人形机器人概念股集体走强",
      "sourceUrl": "https://www.cls.cn/detail/2562319",
      "publishedAt": "2026-12-15T03:31:45.000Z",
      "fetchedAt": "2026-12-15T05:21:10.577Z",
      "timeConfidence": "source",
      "summary": "【午评：科创50指数半日涨0.63% 人形机器人概念股集体走强】财联社12月15日电，临近收盘三大指数再度小幅回落，科创50指数走势相对较强。沪深两市半日成交额8390亿，较上个交易日缩量1523亿。全市场超3900只个股下跌。盘面上，人形机器人概念走强，首开股份2连板，浙江荣泰、兆威机电、新筑股份、华昌达、巨轮智能涨停；固态电池概念震荡拉升，紫竹高科、上海洗霸、尚水智能涨停；部分高股息红利股表现",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_35c26d7e6d6d",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "蔚来在合肥成立新能源科技公司，注册资本1亿",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112880015345152",
      "publishedAt": "2026-12-15T03:20:43.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，合肥蔚来新能源科技有限公司成立，法定代表人为秦力洪，注册资本1亿人民币，经营范围包括电池制造、电池销售、电池零配件生产等，由蔚来汽车科技（安徽）有限公司全资持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_bc95542e47f7",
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "一文读懂消费税改革：为何改？怎么改？有何影响？",
      "sourceUrl": "https://www.yicai.com/news/103482754.html",
      "publishedAt": "2026-12-15T03:18:42.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "明年中国率先在小汽车等5个税目启动消费是征税环节后移改革中国万亿级税种消费税改革即将迈出关键一步，瞄准征收环节后移这一改革“难啃的骨头”。\n\n12月14日，财政部、海关总署、税务总局公开《关于调整消费税征收环节等有关事项的公告》（下称《公告》），决定自2027年1月1日将小汽车、摩托车、游艇、贵重首饰及珠宝玉石消费税征税环节由生产（进口）环节后移至零售环节；将烟花爆竹的征收环节由生产环节调整为生产",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_892497543cb3",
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
      "title": "Soul与华为云、元汐联合发布多场景交互AI硬件解决方案，首发全新终端“元力星星”",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112909779158529",
      "publishedAt": "2026-12-15T03:08:11.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月15日，华为云、任意门（即“Soul”）、元汐联合发布了多场景交互AI硬件解决方案。三方通过云端基础设施、模型交互、智能体平台与终端硬件的能力协同，为文娱、消费品牌、文旅、汽车等行业构建全链路解决方案。活动现场还正式推出了该方案的首款终端产品——AI 硬件“元力星星”。此次合作整合了华为云的云端基础设施能力、Soul的AI模型交互技术，以及元汐的硬件产品开发能力，探索AI从屏幕走",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a9446efefb05",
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
      "title": "混动，能否帮低空经济过冬",
      "sourceUrl": "https://opinion.caixin.com/2026-12-15/102515504.html",
      "publishedAt": "2026-12-15T02:57:43.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "混动给了低空产业过冬的底气，更长的航程，更多的场景，更接近商业闭环的产品。但混动救不了所有人\n       　　“基本就是多加一个小油箱”，作为全球第二家、中国首家实现全倾转过渡飞行的eVTOL企业，华羽先翔的团队来自西北工业大学航空学院，他们推出的客货双机型鸿鹄eVTOL，纯电版可以实现60分钟的续航，320公里/小时的巡航速度，而其混动版，航程立马增加到了三倍。\n　　这就是燃油的能量密度和电池",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9dde1bcb58fa",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 53,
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "港股大模型股拉升，智谱涨超4%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112893860316675",
      "publishedAt": "2026-12-15T02:51:59.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，港股大模型股拉升，智谱涨超4%，MINIMAX-W涨超1%，此前分别跌超4%、5%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_3c754308a34d",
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
      "eventId": "event_c68d651d4ff9"
    },
    {
      "title": "【华尔街原声】李在明：当前或是买入韩国股票最便宜的时机",
      "sourceUrl": "https://database.caixin.com/2026-12-15/102515500.html",
      "publishedAt": "2026-12-15T02:40:02.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "韩国将持续改善资本市场透明度及公司治理，政府拟采取一切必要措施维护股市稳定",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5cc8f0dc87f9",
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
      "eventId": null
    },
    {
      "title": "钟睒睒退出农夫山泉建德实业发展公司",
      "sourceUrl": "https://www.36kr.com/newsflashes/4112878936835849",
      "publishedAt": "2026-12-15T02:36:48.000Z",
      "fetchedAt": "2026-12-15T05:22:45.152Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，农夫山泉（建德）实业发展有限公司发生工商变更，钟睒睒卸任董事，由向咸松接任。农夫山泉（建德）实业发展有限公司成立于2021年11月，法定代表人为向咸松，注册资本1000万人民币，经营范围包括包装材料及制品销售、日用百货销售、租赁服务等。股东信息显示，该公司由农夫山泉股份有限公司全资持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5480ce7ee7f0",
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
      "title": "【华尔街原声】纳斯达克延长交易时间首日交易量增长约50%",
      "sourceUrl": "https://database.caixin.com/2026-12-15/102515489.html",
      "publishedAt": "2026-12-15T02:22:12.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "夜间交易目前以散户为主，纳斯达克拟推出全天候交易的代币化证券市场\n  \n  \n  \n  \n \n       　　【CNBC】纳斯达克（Nasdaq）总裁Tal Cohen在接受CNBC采访时表示，每周五天、每天23小时交易机制实施首周表现良好。新机制实施首个夜间交易时段至首个交易日，交易量增长约50%。此后数日交易量虽有所波动，但整体仍高于新机制实施前的水平。\n　　Cohen介绍，美国东部时间晚9",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5b688789b2a2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 64,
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
      "passesTierGate": true,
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
      "eventId": null
    },
    {
      "title": "一鸣食品三连板后今日开盘大跌，6万吨新品扩产计划有待验证",
      "sourceUrl": "https://www.yicai.com/news/103482594.html",
      "publishedAt": "2026-12-15T02:16:33.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "基本面并未改善，有游资炒作的可能。消费板块在持续上涨后出现分化，12月15日一鸣食品（605179.SH）在三连板后开盘即大幅杀跌，跌幅一度超过8%。与股价表现形成反差的是，一鸣食品的基本面尚未出现明显改善，唯有该公司近期发布定增计划，拟投入2.2亿元建设米乳和布丁生产线，但这一项目未来对业绩的影响仍待验证。连涨后定增项目仍待落地今年较早前，一鸣食品已经出现过一轮明显的股价上涨行情，7月10日到8",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fbf30b72ebdb",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 48,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "【市场动态】人工智能融资成本飙升 Anthropic罕见出手为数据中心出租方分担利息",
      "sourceUrl": "https://database.caixin.com/2026-12-15/102515486.html",
      "publishedAt": "2026-12-15T02:15:04.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "这项利息支出分担协议凸显企业正设法应对数据中心融资成本飙升的问题。由于担心大规模支出能否获得回报，投资者要求更高回报率，才愿意继续为AI基础设施建设提供资金",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d80df2688c7a",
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
      "title": "利率传导阻滞的三个维度与疏通路径",
      "sourceUrl": "https://opinion.caixin.com/2026-12-15/102515485.html",
      "publishedAt": "2026-12-15T02:11:27.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "政策利率能否顺畅传导至长端和信贷利率，直接决定宽松货币政策的实际效果\n       　　货币政策利率向实体融资成本的传导，大体沿“央行政策利率—货币市场短端利率—债券市场和信贷市场中长端利率—实体融资成本”的链条展开。中央经济工作会议提出实施适度宽松的货币政策、综合运用降准降息等工具保持流动性充裕，并要求货币政策精准发力、提振内需。政策利率能否顺畅传导至长端和信贷利率，直接决定宽松货币政策的实际效",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ea5ecc4c84a0",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 37,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 5 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 46,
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
      "title": "国家统计局：11月份经济运行总体平稳 向新向优态势明显",
      "sourceUrl": "https://www.yicai.com/news/103482614.html",
      "publishedAt": "2026-12-15T02:06:13.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "市场销售规模扩大，对外贸易快速增长，就业物价总体稳定。11月份，在以习近平同志为核心的党中央坚强领导下，各地区各部门认真贯彻落实党中央和国务院决策部署，坚持稳中求进工作总基调，扎实推动高质量发展，生产供给平稳增长，市场销售规模扩大，对外贸易快速增长，就业物价总体稳定，新质生产力引领带动作用增强，国民经济运行总体平稳，动能向新、结构向优态势明显。\n\n一、全年粮食增产丰收，稳定在1.4万亿斤以上\n\n全",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_cef87ca1d2f1",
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
      "title": "国家统计局：11月一线城市商品住宅销售价格同比由降转涨",
      "sourceUrl": "https://www.yicai.com/news/103482508.html",
      "publishedAt": "2026-12-15T01:37:00.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "二三线城市商品住宅销售价格环比降幅与上月相同，同比降幅继续收窄。12月15日，国家统计局城市司高级统计师杨彩芳解读2026年11月份商品住宅销售价格变动情况统计数据。\n\n2026年11月份，70个大中城市中，一线城市商品住宅销售价格环比涨跌互现，同比由降转涨；二三线城市商品住宅销售价格环比降幅与上月相同，同比降幅继续收窄。\n\n一、一线城市商品住宅销售价格环比涨跌互现，同比由降转涨\n\n11月份，一线",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b20f5ca13d5e",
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
      "title": "A股四大指数集体低开，电力、零售板块逆势活跃",
      "sourceUrl": "https://www.yicai.com/news/103482487.html",
      "publishedAt": "2026-12-15T01:34:10.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "半导体、通信设备、能源金属板块下挫。12月15日，A股四大指数集体低开，沪指跌0.47%，深成指跌0.54%，创业板指跌0.64%，科创综指跌1.03%。\n\n\n\n盘面上，零售板块逆势活跃，半导体、通信设备、能源金属板块下挫。市场逾3900股下跌。\n\n电力板块高开延续活跃，大连热电、恒盛能源、华电辽能涨停，卧龙新能、豫能控股、杭州热电跟涨。\n\n\n\n个股方面，中际旭创低开超1%，公司发布声明称，网传涉",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_141a37541ace",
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
      "title": "财新闻｜财政部 海关总署 税务总局有关司负责人就调整消费税征收环节等有关事项答记者问",
      "sourceUrl": "https://mini.caixin.com/2026-12-15/102515479.html",
      "publishedAt": "2026-12-15T01:19:44.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "图：视觉中国\n    \n   \n       \n\n财政部 海关总署 税务总局有关司负责人就调整消费税征收环节等有关事项答记者问 \n近日，财政部、海关总署、税务总局发布了《关于调整消费税征收环节等有关事项的公告》（以下简称《公告》）。财政部、海关总署、税务总局有关司负责人就此回答了记者提问：",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8de905906915",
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
      "title": "巴菲特遗嘱公布：伯克希尔总部员工每人10万美元，助理300万美元，最爱的美女主播也有份",
      "sourceUrl": "https://wallstreetcn.com/articles/3788101",
      "publishedAt": "2026-12-15T01:09:43.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "巴菲特去世后，其遗嘱正式对外公开，受益人名单横跨家人、多年共事的员工与媒体界旧友。\n华尔街日报12月14日报道，根据提交至内布拉斯加州道格拉斯县法院的遗嘱，遗孀Astrid Buffett获得奥马哈故居、个人物品及1亿美元，三名子女Susie、Howie和Peter各得2000万美元。在伯克希尔体系内，助理Debbie Bosanek获赠300万美元，前首席财务官Marc Hamburg获200万",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5d33f47fa6f1",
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
      "title": "1.34亿美元！独家护航410亿并购，高盛拿下华尔街史上最高并购顾问费",
      "sourceUrl": "https://wallstreetcn.com/articles/3788100",
      "publishedAt": "2026-12-15T00:52:39.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "高盛将因担任 Insmed 出售交易的独家财务顾问，获得 1.338 亿美元顾问费，创下单一银行已披露并购顾问费的最高纪录。\n据《华尔街日报》12月14日报道，周一披露的监管文件显示，高盛代表美国药企 Insmed 出售给法国制药巨头赛诺菲的交易作价 410 亿美元，其应得的顾问费总额为 1.338 亿美元。数据提供商 LSEG 统计，这一金额是单一银行已披露并购顾问费中的最高值。\n美国银行去年曾",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_bb2a870799a1",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 78,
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
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 50,
          "reasons": [
            "命中关联主题 2 项",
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
          "score": 41,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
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
      "title": "消费股的反攻：2016年的剧本，还差一个关键变量",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788042",
      "publishedAt": "2026-12-15T00:39:47.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "2026年末的消费行情，多少带有2016年熔断之后的市场“肌肉记忆”：当旧赢家交易拥挤，资金开始重新寻找低估值、低配置的安全资产。但2016年行情最终走出持续性，靠的不只是筹码出清，还有棚改货币化等政策推动的需求改善。今天，资金已经开始动，那个能够让内需真正接棒的宏观变量却仍未明朗。01｜消费股逆势上涨，政策暖风提供了催化剂上周（12月7日至11日），A股整体表现并不强。上证综指上涨0.29%，深",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4b23d4617bc6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "消费税改革落地，征收环节后移先行",
      "sourceUrl": "https://wallstreetcn.com/articles/3788098",
      "publishedAt": "2026-12-15T00:37:24.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "三部门公告明确，2027年1月1日起，小汽车、摩托车、游艇、其他贵重首饰和珠宝玉石改在零售环节征收消费税，烟花爆竹改为生产和批发双环节征收。本次后移的品目规模适中、征管条件较好，烟、成品油和酒暂不后移，税率水平基本不变，我们认为改革重在优化税制和税源分布，而不是短期增收。我们测算，小汽车计税价格每变化5%，全年税收变化约30亿元，对居民消费的直接影响不大。变化更多体现在结构上：税款缴纳时点推迟，进",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_41f0c9f46035",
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
      "title": "六成乘用车消费税规则生变，改革引导地方竞争转向消费端",
      "sourceUrl": "https://www.yicai.com/news/103482289.html",
      "publishedAt": "2026-12-15T00:37:18.000Z",
      "fetchedAt": "2026-12-15T05:20:22.106Z",
      "timeConfidence": "source",
      "summary": "不同车类消费税征收不同。12月14日，一则小汽车消费税的消息引起广泛关注。根据公告，明年1月1日起，小汽车消费税从生产、进口环节移至零售环节，税率保持不变。按照现行消费税规则，有气缸容量的乘用车（≤9 座）按排量征收基础消费税，税率区间 1%～40%。纯电动、燃料电池普通乘用车不属于小汽车消费税征收范畴，免征基础消费税；但超豪华（不含增值税零售价&nbsp;90&nbsp;万元及以上）纯电、燃料电",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d2c1a4dea280",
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
      "title": "甲骨文第二财季云收入增80%，自由现金流缺口达244亿美元",
      "sourceUrl": "https://www.yicai.com/news/103482272.html",
      "publishedAt": "2026-12-15T00:29:15.000Z",
      "fetchedAt": "2026-12-15T05:20:22.107Z",
      "timeConfidence": "source",
      "summary": "微软数月前表示不再续约一批GPU集群，甲骨文在设备归还前即以高于微软支付价12%的价格转售给新客户。12月14日美股盘后，甲骨文发布2027财年第二季度财报。该公司当季实现营收220.89亿美元，同比增长38%，高于公司此前给出的30%至34%增速指引上限，也高于市场约213亿美元的一致预期；调整后每股收益2.04美元，市场预期为1.89美元。\n\n\n\n云业务是增长主引擎。当季云收入143.28亿美",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d48b45ad30af",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
      "title": "甲骨文电话会： 提前交付OpenAI超级数据中心，预计2028财年下半年现金流转正",
      "sourceUrl": "https://wallstreetcn.com/articles/3788094",
      "publishedAt": "2026-12-15T00:25:57.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "甲骨文在2027财年第二财季交出超预期业绩单，总营收同比增长38%至220亿美元，云业务营收同比增长80%至143亿美元，得益于AI算力交付快于预期。\n华尔街见闻提及，美东时间12月14日周一美股盘后，甲骨文公布截至2026年11月30日的公司2027财年第二财季业绩。当季营收同比增长38%至220.9亿美元，非GAAP口径调整后EPS同比增长33%至2.04美元，双双超出市场预期。\n随后电话会上",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_47d5949d6341",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "近8万亿美元将交割！美股迎年内最后一个“四巫日”",
      "sourceUrl": "https://www.yicai.com/news/103482227.html",
      "publishedAt": "2026-12-15T00:25:33.000Z",
      "fetchedAt": "2026-12-15T05:20:22.107Z",
      "timeConfidence": "source",
      "summary": "城堡证券称美股内部结构变得脆弱。美股正迎来近八年来最差的12月开局，在美联储加息预期高悬和AI交易频遭利空消息的打击之下，本轮牛市的主流科技股面临压力。在动荡的2026年画上句号前，投资者本周还将面对或许是有史以来最大规模的期权合约到期，叠加纳斯达克100指数年度成分股调整带来的被动资金调仓，市场尾盘成交量和波动可能显著放大。\n\n天量资金如何交割\n\n城堡证券股票及衍生品策略主管斯科特·卢布纳在给客",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a2404c8c4355",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "tierGate": 60,
      "passesTierGate": true,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 5 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 73,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "美越达成历史性贸易协定：越南取消美国几乎全部关税，并采购190亿美元商品",
      "sourceUrl": "https://wallstreetcn.com/articles/3788096",
      "publishedAt": "2026-12-15T00:23:04.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "美国总统特朗普周一宣布，美越两国达成贸易协定，越南将取消几乎所有美国商品的关税，标志着两国经贸关系的转变。\n据央视新闻，美东时间12月14日，美国总统特朗普与越南国家主席苏林签署贸易协议。根据签署的协定，越南将移除对美国汽车、医疗设备、肉类、药品和能源的非关税壁垒，并加强知识产权保护。两国领导人宣布的商业交易总额超过190亿美元，其中包括越南采购价值10亿美元的美国国防装备创纪录订单。\n此次协议旨",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_209cdf4360ca",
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
      "title": "电价远高于世界，拖累数据中心建设！摩根大通警告：“依赖进口能源”已成欧洲最大“战略脆弱”",
      "sourceUrl": "https://wallstreetcn.com/articles/3788097",
      "publishedAt": "2026-12-15T00:21:43.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "摩根大通警告，欧盟对能源进口的持续依赖已成为该地区最大的地缘政治脆弱，不仅拖累了数据中心等关键基础设施的投资步伐，也对国防等多个领域的战略安全构成影响。\n据彭博社12月15日报道，摩根大通EMEA地区安全与韧性倡议负责人Daniel Rudnicki Schlumberger在采访中表示，欧盟电价大幅高于全球其他地区，是该地区数据中心建设滞后的原因之一。他直接定性称，持续依赖进口能源已成为欧盟“最",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_dc33991a2483",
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
      "title": "股价暴跌至2010年水平，下一个坠落的运动大牌会是安德玛吗？",
      "sourceUrl": "https://wallstreetcn.com/articles/3788095",
      "publishedAt": "2026-12-15T00:12:35.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "曾被视为Nike主要挑战者的运动服饰巨头安德玛（Under Armour）正陷入品牌危机，股价跌至2010年6月以来最低水平，市场对这家公司能否重获消费者青睐的信心持续削弱。\n最新数据揭示出更深层的困境。据彭博Second Measure交易数据，截至12月6日当周，安德玛的交易支出同比下降约10%，交易客户数更是骤降近12%。虽然平均交易额上升约5.7%，但无法抵消客户流量的流失——更少的消费者",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_549154454988",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "title": "盘前必读丨事关股市，中央财办、证监会重磅发声；璞泰来拟投资超百亿元建设四大项目",
      "sourceUrl": "https://www.yicai.com/news/103482253.html",
      "publishedAt": "2026-12-15T00:05:34.000Z",
      "fetchedAt": "2026-12-15T05:20:22.107Z",
      "timeConfidence": "source",
      "summary": "机构认为，估值、政策、机构低配是目前股价重要支撑因素。【财经日历】\n\n国家统计局发布11月国民经济数据\n\n国家统计局公布70城住宅销售价格月度报告\n\n美国11月PPI\n\n鸿蒙智行问界新M7上市发布会\n\n\n\n►►央行发布公告，为保持银行体系流动性充裕，2026年12月15日，中国人民银行将以固定数量、利率招标、多重价位中标方式开展5000亿元买断式逆回购操作，期限为6个月（182天），到期日为202",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e0d9e07239cd",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
        "行情播报"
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
          "score": 38,
          "reasons": [
            "命中关联主题 2 项",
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
      "title": "下一个雷曼？软银正在滑向危机",
      "sourceUrl": "https://wallstreetcn.com/articles/3788093",
      "publishedAt": "2026-12-15T00:00:33.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "北京时间12月13日凌晨，X上专注全球金融市场的账号Bull Theory发帖称，为了押注OpenAI，软银面临的金融杠杆风险正急剧加大。原文如下：\n“软银正危险地接近雷曼兄弟的水平。为软银债务违约投保的成本刚刚达到585个基点，为2009年8月以来最高。\n• 股价较6月峰值下跌61.6%\n• 总债务一年内上升68%\n• 对OpenAI的投资投入646亿美元\n• 一笔以OpenAI股票为担保的10",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_416cd22b4c0c",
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
      "title": "迈阿密G20促成中美元首年内四度会面 特朗普郑重邀请习近平讲话",
      "sourceUrl": "https://international.caixin.com/2026-12-15/102515464.html",
      "publishedAt": "2026-12-14T23:47:55.000Z",
      "fetchedAt": "2026-12-15T05:19:28.882Z",
      "timeConfidence": "source",
      "summary": "习近平指出，二十国集团成员应该展现应有担当，为世界经济谋增长，为全球治理谋动力，为各国人民谋福祉\n    \n     \n     当地时间12月14日，美国迈阿密，G20峰会在特朗普国家多拉尔度假村举行。图：视觉中国\n    \n   \n       　　【财新网】美东当地时间12月14日上午，国家主席习近平在美国迈阿密的特朗普国家多拉尔高尔夫度假村出席二十国集团（G20）领导人第二十一次峰会。\n　",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5ddfba75a2a2",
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
      "title": "成绩单越漂亮市场越害怕：甲骨文这份财报里藏着什么？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788092",
      "publishedAt": "2026-12-14T23:35:14.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "12月14日美股收盘后，甲骨文交出了一份几乎挑不出毛病的成绩单。收入涨了38%，比公司自己给的指引还快；云基础设施业务第一次单季突破百亿美元，规模比去年翻了一倍还多。 股价盘后一度跳涨6%。可没过多久，涨幅就吐回去一半。 这已经不是第一次了。三个月前那份财报同样漂亮，股价同样大涨，接着一路跌掉了四成。 只看头条数字，这是一家正在起飞的公司。可把财报往后翻几页，有两个地方怎么都“不对劲”。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d96a96c4f80a",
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
      "eventId": null
    },
    {
      "title": "华尔街见闻早餐FM-Radio | 2026年12月15日",
      "sourceUrl": "https://wallstreetcn.com/articles/3788090",
      "publishedAt": "2026-12-14T23:19:12.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "华见早安之声\n请各位听众升级为见闻最新版APP，以便成功收听以下音频。\n\n要闻精选\n\n中国\n习近平出席二十国集团领导人第二十一次峰会并发表重要讲话。\n中国11月新增社融1.6万亿元，新增人民币贷款2200亿元，M2-M1剪刀差扩大。\n财政部主管媒体：消费税部分品目征收环节后移，稳妥推进消费税收下划地方。\n中央财办有关负责同志详解2026年中央经济工作会议精神：首次单独强调就业优先政策，充分发挥中央",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3b8a27416f56",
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
        "行业动态"
      ],
      "eventId": "event_d727ef04ff42"
    },
    {
      "title": "美股跳水芯片股遭抛售！英伟达跌超3%，金融板块深陷熊市，金银再现惨烈杀跌",
      "sourceUrl": "https://www.yicai.com/news/103482169.html",
      "publishedAt": "2026-12-14T23:13:36.000Z",
      "fetchedAt": "2026-12-15T05:20:22.107Z",
      "timeConfidence": "source",
      "summary": "甲骨文财报超预期。*三大股指跌超1%；\n\n*中长期美债收益率四连阴；\n\n*圣路易斯联储主席：股市波动是货币政策的副产品。\n\n周一，美股冲高后跳水，金融板块加入了科技股的抛售。截至收盘，道琼斯工业平均指数下跌494.33点，跌幅1.01%，报48499.55点。纳斯达克综合指数下跌1.18%，报23308.75点，标普500指数下跌1.15%，报6984.58点。当天早些时候，纳斯达克指数一度上涨1",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d8d1487c2f07",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 62,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 11,
        "recency": 13,
        "actionability": 10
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
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 5 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "科技股反弹，日韩股市双双走高，韩国KOSPI指数涨超2%，SK海力士涨超4%",
      "sourceUrl": "https://wallstreetcn.com/articles/3788013",
      "publishedAt": "2026-12-14T23:05:13.000Z",
      "fetchedAt": "2026-12-14T13:57:17.852Z",
      "timeConfidence": "source",
      "summary": "亚太股市周一整体走强，科技股从上周跌势中企稳回升，推动日经225指数收涨2.1%，韩国KOSPI指数涨幅维持逾1.76%，芯片龙头SK海力士与三星电子双双高开领涨，市场焦点随即转向本周密集的央行议息会议与G20峰会。\nSK海力士涨超4%，三星电子涨超2%，台积电亦同步走强，科技板块成为此轮反弹的主要推手，MSCI亚太指数涨约1%。美股期货跟涨，标普500期货上涨0.5%，此前纳斯达克100及标普5",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0210fed41b9e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项"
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
      "title": "法国总理闯过四轮不信任投票，2027年预算案过关在望，法债压力缓解",
      "sourceUrl": "https://wallstreetcn.com/articles/3788082",
      "publishedAt": "2026-12-14T23:03:02.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "法国总理Sébastien Lecornu周一经受住四次不信任投票，在极右翼领袖Marine Le Pen放弃推翻政府威胁后得以留任，2027年预算通过进程重回正轨。这一政治缓和为法国解决不断膨胀的财政赤字问题保留了空间，也暂时稳定了此前因债务担忧而动荡的债券市场。\nLecornu上周五动用宪法第49.3条绕过国民议会对预算法案的投票，左翼团体随即提出不信任动议。但Le Pen领导的国民联盟选择弃",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0514f673d7e0",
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
          "score": 59,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "特朗普G20贸易谈判喜忧参半：与越南、印度签署贸易协议，墨西哥协议推迟",
      "sourceUrl": "https://wallstreetcn.com/articles/3788091",
      "publishedAt": "2026-12-14T22:57:38.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "特朗普政府在G20峰会期间的贸易谈判取得阶段性进展，但关税政策的不确定性仍未完全消除。\n美东时间12月14日周一，美国与越南、印度相继签署贸易协议，涉及扩大商品采购、降低贸易壁垒及部分行业关税优惠等内容。不过，两份协议的具体条款均有待进一步明确。\n与此同时，据路透社报道，墨西哥总统辛鲍姆周一表示，美国和墨西哥不会在本周于迈阿密举行的G20峰会期间签署双边贸易协议。此前，双方围绕制造业政策的摩擦有所",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5e78b80c04dd",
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
      "title": "甲骨文上季云基建营收增近150%，四年AI投资获资金保障，但RPO意外缩水、资本开支创纪录｜财报见闻",
      "sourceUrl": "https://wallstreetcn.com/articles/3788083",
      "publishedAt": "2026-12-14T22:44:37.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "AI云业务高增未能完全打消市场对甲骨文巨额投资和现金流压力的担忧。上一财季，甲骨文的云基础设施业务维持三位数百分比的增速，但订单储备意外环比缩水，单季资本开支飙升至创纪录的308亿美元，自由现金流缺口也远超市场预期。\n美东时间12月14日周一美股盘后，甲骨文公布截至2026年11月30日的公司2027财年第二财季业绩。当季营收同比增长38%至220.9亿美元，较分析师预期213.1亿美元高近3.7",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0684089590c5",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 64,
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 94,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 37,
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
      "title": "45秒直出、价格不到竞品一半！可灵4.5预览版突袭上线",
      "sourceUrl": "https://wallstreetcn.com/articles/3788084",
      "publishedAt": "2026-12-14T22:19:15.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "12月14日晚间，快手可灵AI正式发布全新视频生成模型 Kling 4.5 Preview（预览版）。\n\n距离12月11日该模型启动超前内测仅过去三天，可灵便迅速将其推向订阅用户，并同步向部分企业客户和开发者开放API接入，同时支持MCP和CLI。\n在技术指标跃升的同时，真正引爆行业神经的，是其极具侵略性的定价策略。\n据《每日经济新闻》报道，Kling 4.5 Preview在国内C端市场的会员优",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_64b549b2e70e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 18,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 40,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 49,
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "12月15日会员早报：Anthropic逾3亿股明日解禁 美联储放风“再加几次”",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788087",
      "publishedAt": "2026-12-14T22:18:29.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "1、【Anthropic逾3亿股明日解禁】根据招股书，美东时间12月15日（周二）早6点起，Anthropic最多3.03亿股锁定股可以出售，其中A类股1.74亿股、N类股1.29亿股，按当前股价计算市值约350亿至370亿美元。解禁前一天，承销商的研究静默期结束，周一至少有20家华尔街机构发起覆盖，评级全部是买入或同等评级，没有一家建议卖出。这20家里有17家是这次IPO的承销商。2、【美联储放",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_05bfa3bb4d53",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 55,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
        "时间性盘点"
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "习近平同二十国集团领导人集体合影",
      "sourceUrl": "https://wallstreetcn.com/articles/3788086",
      "publishedAt": "2026-12-14T22:14:48.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "当地时间12月14日上午，国家主席习近平在美国迈阿密同二十国集团领导人集体合影。\n\n\n&nbsp;\n本文来源：央视新闻，原文标题《习近平同二十国集团领导人集体合影》。\n风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是否符合其特定状况。据此投资，",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ecd31e22880d",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 9,
        "recency": 13,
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
          "score": 47,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "谷歌推出Gemini人工智能代理，与Meta和OpenAI展开竞争",
      "sourceUrl": "https://wallstreetcn.com/articles/3788072",
      "publishedAt": "2026-12-14T21:11:18.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "谷歌推出Gemini人工智能代理，与Meta和OpenAI展开竞争。风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是否符合其特定状况。据此投资，责任自负。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a5ddd992fa26",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 29,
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
      "eventId": null,
      "timeFixed": true
    },
    {
      "title": "AI黑客攻击席卷美国政府机构！微软漏洞遭利用，NASA、能源部等约80家机构受波及",
      "sourceUrl": "https://wallstreetcn.com/articles/3788079",
      "publishedAt": "2026-12-14T21:10:43.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "人工智能正在加速网络安全威胁的扩散，一款广泛使用的微软软件成为最新攻击的突破口。\n据路透社12月14日报道，在微软一项软件漏洞被披露后，新一轮AI驱动的网络攻击波及美国国家航空航天局（NASA）、美国能源部、美国专利商标局等约80家联邦、州及地方政府机构。目前尚无法确定相关入侵事件的严重程度。\n此次攻击利用了微软互联网信息服务（Internet Information Services，简称IIS",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_820cb9a989ca",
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
      "title": "99%股东赞成合并，币圈折戟后的特朗普传媒正式牵手核聚变公司",
      "sourceUrl": "https://wallstreetcn.com/articles/3788081",
      "publishedAt": "2026-12-14T21:10:32.000Z",
      "fetchedAt": "2026-12-15T05:20:06.915Z",
      "timeConfidence": "source",
      "summary": "特朗普媒体与科技集团（Trump Media &amp; Technology Group，简称TMTG）股东正式批准与私营核聚变能源公司TAE Technologies的全股票合并交易。\n12月14日，据路透社报道，特朗普媒体与科技集团在周一举行的特别股东大会上，超过98.8%的投票股东赞成该合并案，预计将于本周末正式完成交割。\n华尔街见闻此前提及，这笔交易最初估值达60亿美元，若获批通过，特朗",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_007abbd4645f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
      "title": "海思科考虑赴港上市，融资规模或达数亿美元",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3714242",
      "publishedAt": "2026-12-14T20:54:43.000Z",
      "fetchedAt": "2026-12-15T05:23:56.967Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_0c6a8641285c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "LONG投资集团(02312)11月末每股资产净值约为0.27港元",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3714238",
      "publishedAt": "2026-12-14T20:53:42.000Z",
      "fetchedAt": "2026-12-15T05:23:56.967Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_15397d2cfa99",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 33,
          "reasons": [
            "命中私募销售运营核心主题 1 项"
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
      "title": "兆科眼科-B(06622)接获国家药监局有关0.01%硫酸阿托品滴眼液简化新药申请的不予批准通知",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3714240",
      "publishedAt": "2026-12-14T20:53:42.000Z",
      "fetchedAt": "2026-12-15T05:23:56.967Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_6eec29ceeb7f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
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
      "title": "英诺赛科(02577)拟回购不超过5亿元的H股股份",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3714241",
      "publishedAt": "2026-12-14T20:53:42.000Z",
      "fetchedAt": "2026-12-15T05:23:56.967Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_242320504a40",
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
      "title": "OpenAI再推重磅新功能 用户开口就能让ChatGPT操控电脑",
      "sourceUrl": "https://www.cls.cn/detail/2562034",
      "publishedAt": "2026-12-14T20:49:54.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日讯（编辑 赵昊）周一（12月14日），OpenAI宣布推出名为Skydive的全新AI交互界面，用户只需通过语音发出指令，就能让ChatGPT代替自己操作电脑。\n根据OpenAI发布的新闻稿，Skydive能够实时识别用户电脑屏幕上的内容，并在不同应用程序之间切换，执行点击、打字等操作。用户可以全程观察AI的操作，并随时提出修改意见。\n\nOpenAI表示，得益于GPT-6系列模型",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4ef5d8bfe9c8",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月15日电，美国总统特朗普表示，美国正与印度、越南签署贸易协议。",
      "sourceUrl": "https://www.cls.cn/detail/2562030",
      "publishedAt": "2026-12-14T19:35:25.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日电，美国总统特朗普表示，美国正与印度、越南签署贸易协议。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2215b2f4bbf7",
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
      "title": "国际原油期货结算价小幅收涨",
      "sourceUrl": "https://www.cls.cn/detail/2562029",
      "publishedAt": "2026-12-14T19:32:48.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【国际原油期货结算价小幅收涨】财联社12月15日电，国际原油期货结算价小幅收涨。WTI原油期货1月合约结算价报77.52美元/桶，涨幅0.41%。布伦特原油期货2月合约结算价报84.78美元/桶，涨幅0.01%.",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_87f2ac26fbe7",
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
      "title": "在岸人民币兑美元较上周五夜盘收盘跌130点",
      "sourceUrl": "https://www.cls.cn/detail/2562027",
      "publishedAt": "2026-12-14T19:28:24.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【在岸人民币兑美元较上周五夜盘收盘跌130点】财联社12月15日电，在岸人民币兑美元（CNY）北京时间03:00收报6.6959元，较上周五夜盘收盘跌130点。成交量521.72亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e1df98c3b574",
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
      "title": "欧洲央行高层将迎重大调整 德科斯距接棒拉加德仅一步之遥",
      "sourceUrl": "https://www.cls.cn/detail/2562005",
      "publishedAt": "2026-12-14T19:14:53.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日讯（编辑 赵昊）当地时间周一（12月14日），欧洲央行管理委员会发表声明称，对现任国际清算银行总经理巴勃罗·埃尔南德斯·德科斯（Pablo Hernández de Cos）出任欧洲央行下一任行长的提名没有异议。\n德科斯1971年出生于西班牙首都马德里，拥有马德里康普顿斯大学经济学博士学位。\n1997年，他进入西班牙央行，负责该行经济、统计与研究事务，还曾担任欧洲央行执行委员会顾",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_75d692624d64",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "OpenAI推出Skydive计算机使用界面",
      "sourceUrl": "https://www.cls.cn/detail/2562025",
      "publishedAt": "2026-12-14T19:05:13.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【OpenAI推出Skydive计算机使用界面】财联社12月15日电，OpenAI将允许用户以人类语速通过语音操控电脑。推出Skydive计算机使用界面；向欧洲经济区/英国/瑞士以外的ChatGPT Pro用户及所有商业高级用户逐步推出Skydive。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9555f829a43d",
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
      "title": "谷歌推出Gemini AI智能体，正面迎战Meta与OpenAI",
      "sourceUrl": "https://wallstreetcn.com/articles/3788076",
      "publishedAt": "2026-12-14T18:58:00.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "Alphabet旗下Google正式推出面向消费者的Gemini AI智能体，直接切入AI代理这一当下科技行业竞争最激烈的新赛道，标志着其从信息提供者向\"行动执行者\"的战略转型迈出实质性一步。\nGoogle周一宣布，新发布的Gemini智能体可以代替用户拨打电话、预约服务、追踪优惠并自动完成购物结账等日常琐事。\nGoogle Labs及Gemini应用副总裁Josh Woodward在发布前的媒体",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_818945095e03",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "商务部解读中方与贸发会议联合发布G20相关报告",
      "sourceUrl": "https://www.cls.cn/detail/2562023",
      "publishedAt": "2026-12-14T18:49:28.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【商务部解读中方与贸发会议联合发布G20相关报告】财联社12月15日电，商务部国际司负责人就中国同联合国贸发会议发布《2016年〈G20全球投资指导原则〉：十年投资政策制定回顾》和《2016年以来G20贸易投资成果：核心趋势分析》报告有关情况答记者问。\n\n问：在今年的二十国集团领导人第二十一次峰会上，习近平主席宣布，中国同联合国贸易和发展会议发布杭州峰会《全球投资指导原则》十年政策回顾和二十国集团",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_96e00b668553",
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
      "title": "中国11月工业产出增速低于预期，零售销售增长乏力",
      "sourceUrl": "https://cn.investing.com/news/economic-indicators/article-3714014",
      "publishedAt": "2026-12-14T18:13:23.000Z",
      "fetchedAt": "2026-12-15T05:23:57.047Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_1f66e5bcf3a8",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "欧盟拟于周二推出“AI时代劳动法” 一项关键问题仍悬而未决",
      "sourceUrl": "https://www.cls.cn/detail/2562014",
      "publishedAt": "2026-12-14T18:00:10.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日讯（编辑 史正丞）随着人工智能技术加速渗透职场，欧盟正试图通过立法，重塑AI时代的劳资契约。\n根据日程安排，当地时间周二，欧盟委员会将公布备受关注的《优质就业法案》（Quality Jobs Act）。从敲击键盘的频率、眼球移动的轨迹，到工作时的大脑活动，企业借助技术手段监控员工的能力正变得愈发强大。如今，欧盟准备为这些行为划定法律边界。\n欧盟拟禁止AI直接解雇员工\n《优质就业法",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e3610ad16628",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "亚马逊：拟在新加坡建设100兆瓦数据中心容量",
      "sourceUrl": "https://www.cls.cn/detail/2562015",
      "publishedAt": "2026-12-14T17:54:22.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【亚马逊：拟在新加坡建设100兆瓦数据中心容量】财联社12月15日电，亚马逊称，亚马逊云服务与新加坡经济发展局签署谅解备忘录，拟在新加坡建设100兆瓦数据中心容量；2024年至2028年将在新加坡云基础设施领域追加投资120亿新元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_7b0872b21fef",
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
      "title": "特朗普G20峰会再次施压美联储降息，预告峰会主题：贸易、和平、AI",
      "sourceUrl": "https://wallstreetcn.com/articles/3788074",
      "publishedAt": "2026-12-14T17:44:54.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "美国总统特朗普在佛罗里达州主持二十国集团（G20）领导人峰会，开场讲话便再次向美联储施压，声称如果美联储降息，美国经济将实现“前所未见”的增长表现，并指责美联储阻碍经济增长。\n特朗普将贸易、战争与和平列为本次峰会的主要议题，还谈及美国能源出口、半导体制造和人工智能，称“超级智能”预计将成为峰会讨论的热点。\n当地时间12月14日，G20领导人峰会在佛罗里达州多拉尔市举行。特朗普试图借此次峰会展示美国",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3dc3d8ecb94f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 71,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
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
      "eventId": "event_674e7c50bdf6"
    },
    {
      "title": "我国主权财富基金发布2025年年报：过去十年累计年化净收益率8.6%",
      "sourceUrl": "https://wallstreetcn.com/articles/3788073",
      "publishedAt": "2026-12-14T17:44:38.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "14日，作为我国主权财富基金的中投公司发布2025年年报，按美元计算，截至2025年12月31日，过去十年累计年化净收益率为8.6%，完成十年投资绩效考核目标。\n\n\n截至2025年12月31日，中投公司总资产1.81万亿美元，对外投资过去十年累计年化净收益率为8.6%，超出十年业绩目标223个基点。中投公司的子公司中央汇金受托管理的国有金融资本为7.51万亿元人民币，较2024年末增长4.2%。\n",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_170a6a5e3076",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 72,
      "rawScore": 72,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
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
          "score": 34,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 69,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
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
      "title": "中国同联合国贸发会议发布《2016年〈G20全球投资指导原则〉：十年投资政策制定回顾》和《2016年以来G20贸易投资 成果：核心趋势分析》报告",
      "sourceUrl": "https://www.cls.cn/detail/2562010",
      "publishedAt": "2026-12-14T17:22:06.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【中国同联合国贸发会议发布《2016年〈G20全球投资指导原则〉：十年投资政策制定回顾》和《2016年以来G20贸易投资 成果：核心趋势分析》报告】财联社12月15日电，据商务部官网，当地时间12月14日，中国商务部同联合国贸发会议（以下简称贸发会议）在美国迈阿密举办专场发布活动，发布《2016年〈G20全球投资指导原则〉：十年投资政策制定回顾》和《2016年以来G20贸易投资成果：核心趋势分析》",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_43d75879ddc0",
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
      "title": "利弗莫尔中概股龙头指数跌幅扩大至2%",
      "sourceUrl": "https://www.cls.cn/detail/2562009",
      "publishedAt": "2026-12-14T17:17:37.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【利弗莫尔中概股龙头指数跌幅扩大至2%】财联社12月15日电，利弗莫尔中概股龙头指数跌幅扩大至2%，报7961.79点。成分股中，美华创富跌9.15%，大健云仓跌8.05%，拼多多跌5.7%，联电跌5.23%，贝壳跌3.97%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9a537642c37f",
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
      "title": "欧洲主要股指收盘涨跌不一 德国DAX30指数涨0.36%",
      "sourceUrl": "https://www.cls.cn/detail/2562007",
      "publishedAt": "2026-12-14T17:14:35.000Z",
      "fetchedAt": "2026-12-14T20:51:58.842Z",
      "timeConfidence": "source",
      "summary": "【欧洲主要股指收盘涨跌不一 德国DAX30指数涨0.36%】财联社12月15日电，欧洲主要股指收盘涨跌不一，英国富时100指数跌0.31%，法国CAC40指数跌0.17%，德国DAX30指数涨0.36%，富时意大利MIB指数涨0.04%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_fd733660c842",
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
      "eventId": null
    },
    {
      "title": "习近平出席二十国集团领导人第二十一次峰会并发表重要讲话（含全文）",
      "sourceUrl": "https://wallstreetcn.com/articles/3788071",
      "publishedAt": "2026-12-14T16:37:16.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "当地时间12月14日上午，国家主席习近平在迈阿密出席二十国集团领导人第二十一次峰会。\n在峰会第一阶段会议围绕“增长和去监管”议题讨论时，习近平发表题为《建设合作伙伴关系 促进世界经济增长》的重要讲话。\n习近平指出，二十国集团发挥着世界经济稳定器、国际合作催化器的重要作用。当前，世界经济面临诸多挑战，二十国集团成员应该展现应有担当，为世界经济谋增长，为全球治理谋动力，为各国人民谋福祉。\n一要筑牢稳健",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ea9d9db9dd64",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 3,
        "recency": 13,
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
          "score": 34,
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
          "score": 34,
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
      "eventId": "event_9f0ca5afd627"
    },
    {
      "title": "今年美股涨幅仅剩3% 华尔街却押注明年大涨20% 底气何在？",
      "sourceUrl": "https://www.cls.cn/detail/2561997",
      "publishedAt": "2026-12-14T16:36:15.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月15日讯（编辑 史正丞）时值年末，经历了近两个月令人心惊胆战的科技股抛售后，华尔街各大投行又来给股民们“画饼”了。\n据媒体周一统计，高盛、摩根士丹利、摩根大通、美国银行、德意志银行、瑞银、巴克莱、法国巴黎银行和法国兴业银行等九家欧美金融巨头，对2027年底标普500指数的平均目标点位略高于8500点，意味着美股较当前水平仍有约20%的上涨空间。\n\n作为对比，去年这个时候，华尔街各大投行",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4457e146bb2b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 20,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
        "evidence": 14,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5,
        "explicitDate": 3
      },
      "noiseCaps": [
        "营销与活动推广"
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
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 68,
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
        "深度研究"
      ],
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "澳大利亚12月消费者信心回升，但整体仍处于悲观区间——西太平洋银行",
      "sourceUrl": "https://cn.investing.com/news/economic-indicators/article-3713883",
      "publishedAt": "2026-12-14T16:03:37.000Z",
      "fetchedAt": "2026-12-15T05:23:57.047Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_3e1dd9d869c6",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "新世代 BMW iX3：体系力对决时代，一台功夫车的产品逻辑",
      "sourceUrl": "https://www.yicai.com/news/103481666.html",
      "publishedAt": "2026-12-14T16:00:59.000Z",
      "fetchedAt": "2026-12-14T20:51:53.316Z",
      "timeConfidence": "source",
      "summary": "国内新能源市场已进入存量深度博弈阶段，行业竞争逻辑完成根本性迭代。电动化早期属于增量红利周期，比拼的是新车投放速度、产能规模与价格节奏；进入淘汰赛下半场，重心转向体系能力、核心技术自研与长期盈利质量。随着消费者购车理念趋于成熟，单纯的品牌溢价和硬件堆砌已难以支撑豪华车型竞争力，工程底子、综合体验与长期使用价值，成为更稳定的购买依据。\n\n\n\n对传统豪华品牌而言，电动化转型不再是可选的产品迭代，而是决",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7bb1db3c1110",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
          "score": 16,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 25,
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
      "title": "海外保险公司酝酿发行数据中心巨灾债券 应对AI基建激增的保险需求",
      "sourceUrl": "https://www.cls.cn/detail/2561966",
      "publishedAt": "2026-12-14T15:58:41.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 李莹）AI数据中心越建越多、越建越大，保险公司的承保能力正逼近上限。为此，部分海外保险公司正考虑发行巨灾债券，让投资者分担部分风险，首笔交易最快或于2027年年中落地。\n据媒体当地时间12月14日报道，保险公司正考虑发行巨灾债券，把数据中心的部分保险风险转给投资者，以便腾出空间承保更多项目。\n保险公司之所以要转移风险，是因为AI基建带来的保障需求正急速膨胀：摩根大通分析",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6ac7c8ad9215",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 58,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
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
          "score": 35,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 35,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 22,
          "reasons": [
            "命中关联主题 1 项"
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
      "title": "防御股究竟是避风港还是泡沫？高盛交易台策略部门左右互搏",
      "sourceUrl": "https://wallstreetcn.com/articles/3788068",
      "publishedAt": "2026-12-14T15:57:15.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "同一个周五傍晚，高盛两支团队相隔不到30分钟，各自发布了截然相反的防御性板块交易建议——同一家投行，同一批数据，却给出了完全对立的结论。\n上周五，高盛组合策略团队负责人Ben Snider于当晚5时33分发布报告，认为市场对防御性板块估值偏高的担忧\"言过其实\"。\n28分钟后，高盛自定义篮子交易部门负责人Louis Miller将旗下\"昂贵防御性\"篮子（GSXUEDEF）定性为\"颇具吸引力的战术性做",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c37d0241c511",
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
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 47,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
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
      "title": "海南矿业收购丰瑞氟业69.9%股权事项遭上交所重组委否决|速读公告",
      "sourceUrl": "https://www.cls.cn/detail/2561972",
      "publishedAt": "2026-12-14T15:52:07.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "面对每天上千份上市公司公告该看哪些？重大事项公告动辄几十页几百页重点是啥？公告里一堆专业术语不知道算利好还是利空？请看财联社公司新闻部《速读公告》栏目，我们派驻全国的记者们将于公告当晚为您带来准确、快速、专业的解读。\n\n财联社12月14日讯（记者 张良德）海南矿业（601969.SH）布局萤石赛道的重大并购闯关失败，公司收购洛阳丰瑞氟业有限公司（简称“丰瑞氟业”）股权事项遭上海证券交易所并购重组审",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_aa9590925ad6",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 78,
      "rawScore": 78,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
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
      "confidence": "high",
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
          "score": 37,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 37,
          "reasons": [
            "命中关联主题 1 项",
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
      "title": "国家级新区迎来新一轮赋能",
      "sourceUrl": "https://www.yicai.com/news/103482025.html",
      "publishedAt": "2026-12-14T15:44:26.000Z",
      "fetchedAt": "2026-12-14T20:51:53.316Z",
      "timeConfidence": "source",
      "summary": "专家认为，这一轮政策呈现三个转向。经过10多年的发展，一批国家级新区正迎来地方政府的新一轮赋能。\n\n近日，贵州省政府印发《贵州省进一步支持贵阳贵安高质量发展的若干政策措施》；此前一个月，福建省政府印发《关于支持福州新区高质量发展的若干措施》；《进一步支持四川天府新区高质量发展的若干政策措施》也已经审议通过。\n\n在这一过程中，地方纷纷高调表态加大对国家级新区的支持力度，例如，四川明确要举全省之力建设",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_24b921298463",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "外汇局一揽子新政正式落地，11项举措提升跨境投融资便利化",
      "sourceUrl": "https://www.yicai.com/news/103482042.html",
      "publishedAt": "2026-12-14T15:43:59.000Z",
      "fetchedAt": "2026-12-14T20:51:53.316Z",
      "timeConfidence": "source",
      "summary": "资本项目收入直接结汇支付金额提升为每月不超过等值50万美元，有利于吸引和利用外资。征求意见一个多月后，优化资本项目外汇管理一揽子政策正式落地。\n\n12月14日，国家外汇局发布《关于进一步优化跨境投融资便利化政策有关事宜的通知》（下称《通知》），涵盖投资、融资、优化外汇登记等一揽子便利化政策，共涉及三大类、11项便利化举措，综合体现外汇管理深化改革、扩大开放、促进引资稳资导向。\n\n国家外汇局相关部门",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c480c44f6ceb",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 62,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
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
      "eventId": null
    },
    {
      "title": "7年四度换帅，一汽奥迪销售业务管理层集体换血",
      "sourceUrl": "https://www.yicai.com/news/103482097.html",
      "publishedAt": "2026-12-14T15:41:06.000Z",
      "fetchedAt": "2026-12-14T20:51:53.316Z",
      "timeConfidence": "source",
      "summary": "王浩接替郭永锋出任一汽奥迪销售有限责任公司执行副总经理，全面负责一汽奥迪在华所有国产及进口车的销售、售后服务、网络及品牌营销工作。12月14日，一汽奥迪销售有限责任公司发布消息称，王浩接替郭永锋出任一汽奥迪销售有限责任公司执行副总经理，全面负责一汽奥迪在华所有国产及进口车的销售、售后服务、网络及品牌营销工作。原执行副总经理郭永锋则调任中国一汽供应链管理部副总经理。从岗位更迭节奏来看，近年上述岗位的",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8dbba27e69af",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "习近平出席二十国集团领导人第二十一次峰会",
      "sourceUrl": "https://wallstreetcn.com/articles/3788069",
      "publishedAt": "2026-12-14T15:38:40.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "习近平出席二十国集团领导人第二十一次峰会。\n本文来源：新华社风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是否符合其特定状况。据此投资，责任自负。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_eb94498c0a03",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 56,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
          "score": 42,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 29,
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
      "eventId": "event_9f0ca5afd627"
    },
    {
      "title": "OpenAI又盯上得州一块地！拟建至少两座数据中心",
      "sourceUrl": "https://www.cls.cn/detail/2561960",
      "publishedAt": "2026-12-14T14:57:53.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 史正丞）在提前数年锁定10吉瓦（GW）的人工智能基础设施容量后，美国人工智能巨头OpenAI又在得克萨斯州物色到了一块建设大型数据中心的土地。\n据当地县政府公示的数据中心项目财产税减免协议最终草案，OpenAI正计划在得州伊斯特兰县（Eastland County）建设一座新的大型数据中心园区，涉及投资至少80亿美元。\n\n这个代号为“报春花计划”（Project Pri",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_96422c3f7da4",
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
      "title": "上海市政府召开经济形势专家座谈会，听取对做好明年上海经济工作的意见建议",
      "sourceUrl": "https://www.yicai.com/news/103482075.html",
      "publishedAt": "2026-12-14T14:49:39.000Z",
      "fetchedAt": "2026-12-14T20:51:53.316Z",
      "timeConfidence": "source",
      "summary": "着力扩内需稳外需，加快培育壮大新质生产力，深化高水平改革开放，努力建设现代化人民城市。上海市政府今天（12月14日）召开经济形势专家座谈会。市委副书记、市长朱忠明与来自智库、高校、机构的8位专家座谈交流，听取对做好明年上海经济工作的意见建议。\n\n会上，与会专家结合自身研究领域，研判当前经济形势，积极建言献策。国务院发展研究中心副主任隆国强提出，上海要以科技创新为引领发展新质生产力，加快扩大高水平对",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_19d7e37a0828",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "美国银行业资本新规略宽于提案 大型银行仍面临合规挑战",
      "sourceUrl": "https://www.cls.cn/detail/2561945",
      "publishedAt": "2026-12-14T14:41:44.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 夏军雄）当地时间12月10日，美联储、美国联邦存款保险公司（FDIC）及货币监理署（OCC）公布最终版银行资本监管规则，其中大部分规则将于2028年1月1日起实施。\n高盛12月13日发布研报指出，最终版规则较今年3月的修订提案略为宽松，其研究覆盖的七家美国全球系统重要性银行（G-SIB）及北方信托，在新规下预计将拥有约350亿美元高于管理层目标的超额资本。\n据媒体报道，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_de33bb9f3cfa",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 98,
      "rawScore": 98,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 20,
        "recency": 13,
        "actionability": 10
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
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 84,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "命中关联主题 3 项",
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
          "score": 53,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_d84bdd48b45a"
    },
    {
      "title": "受信用风险事件影响伴随结构性变化 11月社融同比少增8915亿元",
      "sourceUrl": "https://finance.caixin.com/2026-12-14/102515424.html",
      "publishedAt": "2026-12-14T14:34:00.000Z",
      "fetchedAt": "2026-12-14T20:51:40.296Z",
      "timeConfidence": "source",
      "summary": "下一步，按照中央经济工作会议的决策部署，金融供给会更加适应融资结构变化，引导金融机构加大对科技创新、“六张网”建设、民营和中小微企业、服务消费等领域的支持力度\n       　　【财新网】11月金融数据出炉。在“降速提质”成为新常态的当下，2026年11月企业和居民信贷情况依然偏弱。\n　　2026年12月14日，央行发布的最新金融统计数据显示，2026年前十一个月人民币贷款增加11.64万亿元，同",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b52e39c84332",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 19,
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
      "title": "记者手记｜土耳其里拉持续贬值 普通人怎样过日子？",
      "sourceUrl": "https://companies.caixin.com/2026-12-14/102515421.html",
      "publishedAt": "2026-12-14T14:24:41.000Z",
      "fetchedAt": "2026-12-14T20:51:40.296Z",
      "timeConfidence": "source",
      "summary": "长期高通胀与里拉持续贬值，正在改变土耳其人的消费、储蓄和日常交易习惯\n       　　【财新网】“如果你用现金付钱的话，可以便宜100里拉（约人民币13元）。”在伊斯坦布尔独立大街的一家小店，老板接过物品时自然地跟我说。\n　　在土耳其，刷卡和付现金时常会出现不同价格，若是在一些个人店铺里买贵重的物品，用现金支付常常能砍下大几百里拉（折合数十元），这也成为当地游客心照不宣的讲价技巧。当我问起为何现",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1e92305f0b23",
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
      "title": "彭博行业研究：2027年点心债市场将继续快速增长",
      "sourceUrl": "https://international.caixin.com/2026-12-14/102515417.html",
      "publishedAt": "2026-12-14T14:21:38.000Z",
      "fetchedAt": "2026-12-14T20:51:40.296Z",
      "timeConfidence": "source",
      "summary": "随着全球固定收益资产去美元化加速，预计投资者对人民币资产的需求将带动更多外国发行人进入点心债市场\n       　　【财新网】在政策利好以及离岸人民币融资加速等因素影响下，2026年离岸人民币债券市场总规模预计达到1.85万亿元人民币，12月发行量预计为800亿-1000亿元人民币。彭博行业研究预计2027年这种增长势头将进一步加强，市场增速将超过45%。\n　　香港政府在2026年9月发布的五年发",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_96dc0f67aee5",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "Token单价下跌47%抵消用量激增89% 城堡证券称大模型厂商增收承压",
      "sourceUrl": "https://www.cls.cn/detail/2561734",
      "publishedAt": "2026-12-14T14:20:14.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 李莹）大模型厂商卖出的token越来越多，收入却未必水涨船高。城堡证券最新报告指出，企业AI用量大增，但token单价同步下跌，整体支出几乎原地踏步。需求并未全面萎缩，而是竞争加剧压低了价格，出租算力的云巨头反倒成了更稳的受益者。\n据媒体当地时间12月14日报道，美国城堡证券宏观策略主管Frank Flight在一份最新的报告中，借助美国企业消费卡公司Ramp的支出数据",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_10cfed698593",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 73,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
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
          "score": 42,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 55,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "证监会：强化跨境跨市场跨行业风险防范应对",
      "sourceUrl": "https://finance.caixin.com/2026-12-14/102515414.html",
      "publishedAt": "2026-12-14T14:17:27.000Z",
      "fetchedAt": "2026-12-14T20:51:40.296Z",
      "timeConfidence": "source",
      "summary": "2026年A股受海外风险事件冲击的次数较往年显著提升，达22次，仅次于2008年的52次\n    \n     \n     11月14日，吴清在首届中国资本市场学术年会时就提及：中国资本市场从未像今天这样与全球资本市场高度联动、传导共振。面对高度不确定的外部环境和输入性风险，需要我们加强对全球资本市场周期变化、资产定价逻辑演变、风险传导联动等规律性认识。图：证监会\n    \n   \n       　",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ee800819e2f8",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "eventId": null
    },
    {
      "title": "分红险占比超九成 价值率持续探底 银保开门红的“单一打法”还能走多远？",
      "sourceUrl": "https://www.cls.cn/detail/2561847",
      "publishedAt": "2026-12-14T14:12:14.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 李响） 临近2027年银行保险\"开门红\"冲刺窗口，一场关于分红险的讨论正在社交平台快速发酵。\n在小红书等内容平台，\"银行分红险避坑\"\"开门红保险要不要买\"等话题持续升温，大量用户晒出保单计划书拆解演示收益，评论区里，既有被理财经理轮番推介、纠结\"保底加浮动是否比存款划算\"的储户，也有\"买了几年退保仍亏本金\"的过来人现身说法。\n\nC端消费者的观望与质疑，与供给端全行业押注",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e9dcb9522045",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 20,
      "rawScore": 72,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 3,
        "recency": 13,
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
        "快讯线索，需结合原文判断",
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 71,
          "reasons": [
            "命中保险运营核心主题 2 项",
            "命中关联主题 1 项",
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
      "title": "背负9009亿算力账单，Anthropic会变\"下一个WeWork”吗?",
      "sourceUrl": "https://wallstreetcn.com/articles/3788065",
      "publishedAt": "2026-12-14T14:12:08.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "Anthropic以近9009亿美元的算力支出承诺，将AI基础设施竞赛推向了前所未有的量级——这份账单既是其统治前沿模型市场的底气，也是悬在投资者头顶的一把达摩克利斯之剑。\n据追风交易台，伯恩斯坦近日发布报告，首次覆盖Anthropic，给予\"优于大市\"评级及140美元目标价。报告披露，Anthropic已披露约9009亿美元的合同承诺及租赁支出，几乎全部与算力及基础设施挂钩。其中，约707亿美元",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7512b9f7564b",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 46,
      "rawScore": 46,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 5,
        "recency": 13,
        "actionability": 8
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
      "title": "时隔15个月，一汽奥迪再度换帅",
      "sourceUrl": "https://wallstreetcn.com/articles/3788067",
      "publishedAt": "2026-12-14T14:11:49.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "距离上一次中方销售负责人调整仅过去15个月，一汽奥迪再次迎来人事变动。\n12月14日，一汽奥迪宣布，经中国一汽研究决定，自当日起，王浩接替郭永锋担任一汽奥迪销售有限责任公司执行副总经理，全面负责一汽奥迪在华所有国产及进口车的销售、售后服务、网络及品牌营销工作。郭永锋调任中国一汽供应链管理部副总经理。\n此次接任的王浩是中国一汽内部成长起来的销售管理人员，拥有合资品牌和自主豪华品牌的工作经历。\n官方资",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fcf1757ab775",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "5000亿元买断式逆回购来袭 央行缩量续作避免中期流动性投放过量",
      "sourceUrl": "https://www.cls.cn/detail/2561930",
      "publishedAt": "2026-12-14T14:10:15.000Z",
      "fetchedAt": "2026-12-14T20:52:22.803Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（记者 曹韵仪）今日央行公告为保持银行体系流动性充裕，12月15日将开展5000亿元买断式逆回购操作和4000亿元14天期逆回购操作。\n业内表示，当日有6000亿元6个月期买断式逆回购到期，因此该操作为缩量续作、净回笼1000亿元，同时以14天期逆回购覆盖年末跨年备付和税期扰动，形成短期精准呵护、中期稳健接续的组合。\n“14天期逆回购则针对税期和跨年时点扰动进行对冲，信号意义明",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a964d498cd6b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
        "含机构、文号或可核对数据",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 28,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 50,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 41,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_2cf716748ce1"
    },
    {
      "title": "以排头兵姿态和先行者担当高质量抓好落实！张国清调研“五个中心”建设",
      "sourceUrl": "https://www.yicai.com/news/103482028.html",
      "publishedAt": "2026-12-14T14:08:14.000Z",
      "fetchedAt": "2026-12-14T20:51:53.316Z",
      "timeConfidence": "source",
      "summary": "不断塑造发展新动能新优势，持续提升城市能级和核心竞争力。加快建设国际经济中心、金融中心、贸易中心、航运中心、科技创新中心，是党中央赋予上海的重要使命。今天（12月14日），上海市委书记张国清在推进“五个中心”建设调研时强调，要深入贯彻习近平总书记考察上海重要讲话精神和中央经济工作会议精神，按照“整体谋划、协同推进，重点突破、以点带面”要求，以排头兵的姿态和先行者的担当高质量抓好落实，更好统筹牵引经",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_28984008bc2f",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "黄峥拟减持拼多多 套现5.6亿元",
      "sourceUrl": "https://www.caixin.com/2026-12-14/102515406.html",
      "publishedAt": "2026-12-14T14:03:11.000Z",
      "fetchedAt": "2026-12-14T20:51:40.296Z",
      "timeConfidence": "source",
      "summary": "2026年3月，黄峥对拼多多的持股比例为24.8%，此次拟减持股份数量不足黄峥所持股份总数的1%\n       　　【财新网】一向低调的拼多多（NASDAQ：PDD）创始人黄峥拟减持部分公司股份，预计套现约5.6亿元。此次拟减持股份数量不足黄峥所持股份总数的1%，减持完成后，其在拼多多的持股比例仍将接近25%。\n　　据12月11日美国证券交易委员会（SEC）披露的Form 144文件，黄峥关联持股",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fda8deb782b9",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "passesTierGate": true,
      "confidence": "high",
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
          "score": 28,
          "reasons": [
            "命中关联主题 1 项",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "如何理解消费税改革“第一枪”？",
      "sourceUrl": "https://wallstreetcn.com/articles/3788064",
      "publishedAt": "2026-12-14T13:35:50.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "此次消费税调整方案的出台，方向虽在情理之中，但节奏却在预料之外。说是“情理之中”，是因为三中全会早已部署“推进消费税征收环节后移并稳步下划地方”，今年的政府工作报告也再次重点强调消费税的调整，顶层设计的脉络一以贯之；说是“预料之外”，是因为政策落地节奏快于市场预期，且2026年12月中旬发文、2027年1月1日即正式实施，过渡窗口期较短。\n\n节奏偏快的背后，一定程度上折射出地方财政紧平衡的现实压力",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c83e9b3eb2a3",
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
          "score": 35,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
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
      "eventId": null
    },
    {
      "title": "CoreWeave完成43亿美元投资级融资 利率为SOFR加300个基点",
      "sourceUrl": "https://www.cls.cn/detail/2561917",
      "publishedAt": "2026-12-14T13:32:53.000Z",
      "fetchedAt": "2026-12-14T13:57:50.708Z",
      "timeConfidence": "source",
      "summary": "【CoreWeave完成43亿美元投资级融资 利率为SOFR加300个基点】财联社12月14日电，人工智能云服务商CoreWeave宣布，已完成一笔43亿美元投资级延迟提款定期贷款融资，隐含收益率为7.4%，利率为SOFR加300个基点，贷款将于2032年12月到期。该融资获得惠誉A-、穆迪Baa1及DBRS A（low）评级，由摩根士丹利和三菱日联金融集团（MUFG）担任联合牵头安排人及联合簿记",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5de4bc946ef4",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 57,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "港股公告精选｜华润置地年内销售额近2000亿元 云知声与海光信息订立战略合作",
      "sourceUrl": "https://www.cls.cn/detail/2561908",
      "publishedAt": "2026-12-14T13:32:12.000Z",
      "fetchedAt": "2026-12-14T13:59:00.623Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 冯轶）财联社为您带来今日港股重要公告\n1）公司要闻\n华润置地(01109.HK)：前11个月总合同销售金额约人民币1973亿元，同比增长2.4%，11月销售金额约人民币170亿元，同比分别减少26.1%。\n中煤能源(01898.HK)：前11个月商品煤销量约2.25亿吨、同比减少3.9%；11月商品煤销量2031万吨、同比减少6.6%。\n北控城市资源(03718.HK)",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e660b67e28cc",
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
      "title": "财联社12月14日电，加拿大11月CPI环比下降0.6%，预期下降0.4%，前值增长0.2%。",
      "sourceUrl": "https://www.cls.cn/detail/2561916",
      "publishedAt": "2026-12-14T13:30:49.000Z",
      "fetchedAt": "2026-12-14T13:57:50.708Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日电，加拿大11月CPI环比下降0.6%，预期下降0.4%，前值增长0.2%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5d28d85c3f62",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "Tims天好中国宣布启动战略评估 探索引入投资、资本重组或业务出售可能性",
      "sourceUrl": "https://www.cls.cn/detail/2561915",
      "publishedAt": "2026-12-14T13:30:37.000Z",
      "fetchedAt": "2026-12-14T13:57:50.708Z",
      "timeConfidence": "source",
      "summary": "【Tims天好中国宣布启动战略评估 探索引入投资、资本重组或业务出售可能性】财联社12月14日电，咖啡连锁品牌Tims天好中国宣布，公司已启动一项全面的战略选项评估。本次战略评估可能涉及引入对公司业务的投资、资本结构重组，或出售公司全部或部分业务。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_efc88edd1f2c",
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
      "title": "多家银行理财公司宣布旗下产品募集失败",
      "sourceUrl": "https://www.cls.cn/detail/2561914",
      "publishedAt": "2026-12-14T13:28:51.000Z",
      "fetchedAt": "2026-12-14T13:57:50.708Z",
      "timeConfidence": "source",
      "summary": "【多家银行理财公司宣布旗下产品募集失败】财联社12月14日电，12月以来，包括浦银理财、广银理财、交银理财、恒丰理财、信银理财和光大理财在内的多家银行理财公司表示旗下有产品因募集规模不达下限而募集失败，涉及产品达到13只。如果将时间拉长至四季度以来，则有37只产品募集不成功。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_d776a0e5e6a7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 68,
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 27,
          "reasons": [
            "命中关联主题 1 项",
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
          "score": 40,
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
      "eventId": null
    },
    {
      "title": "美国圣路易斯联储主席Musalem：要将通胀率降至2%，我们需要“几次”加息",
      "sourceUrl": "https://wallstreetcn.com/articles/3788061",
      "publishedAt": "2026-12-14T13:27:31.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "美国圣路易斯联储主席Alberto Musalem表示，当前利率水平仍在刺激经济，美联储需要进一步加息才能及时将通胀率降至2%的目标水平。\nMusalem周一接受CNBC采访时表示：\"我认为我们需要在春季之前做更多工作。因此我认为需要再加息几次。这是基于经济保持当前强劲状态、劳动力市场保持平衡的前提。\"这一表态较市场普遍预期更为鹰派。\n美联储官员上周一致投票决定将基准利率上调25个基点，这是今年第",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_021d9ad9dce2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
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
          "score": 27,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 62,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
      "eventId": null
    },
    {
      "title": "财联社12月14日电，美联储穆萨莱姆表示，要将通胀率降至2%，我们需要“几次”加息。",
      "sourceUrl": "https://www.cls.cn/detail/2561910",
      "publishedAt": "2026-12-14T13:27:00.000Z",
      "fetchedAt": "2026-12-14T13:57:50.708Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日电，美联储穆萨莱姆表示，要将通胀率降至2%，我们需要“几次”加息。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_1043d4b1816d",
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
      "eventId": "event_9e320dba578d"
    },
    {
      "title": "港股风向标｜恒指缩量盘整热点普涨 短线行情受益政策暖风",
      "sourceUrl": "https://www.cls.cn/detail/2561904",
      "publishedAt": "2026-12-14T13:26:04.000Z",
      "fetchedAt": "2026-12-14T13:59:00.623Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 冯轶）今日港股再度触发反弹，截止收盘，恒生科技指数涨2.04%，盘中曾大涨2.85%，恒生指数涨0.47%，国企指数涨0.72%。\n【科网股集体走强 恒指缩量盘整成长风格占优】\n盘面上，大型科网股集体走强，小米涨4.56%，百度涨3.6%，腾讯涨1.15%，阿里巴巴、京东涨约1%。\n\n其他方向上，汽车、地产板块涨幅居前，光伏、软件、航空股表现活跃。物理AI、大消费等概念",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fd3b816060a3",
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
        "深度研究"
      ],
      "eventId": "event_c68d651d4ff9"
    },
    {
      "title": "财联社12月14日电，美联储穆萨莱姆表示，9月和12月的加息是为了移除宽松举措。点阵图是一种有价值的沟通工具，改变通胀目标会损害公信力。",
      "sourceUrl": "https://www.cls.cn/detail/2561909",
      "publishedAt": "2026-12-14T13:24:55.000Z",
      "fetchedAt": "2026-12-14T13:57:50.708Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日电，美联储穆萨莱姆表示，9月和12月的加息是为了移除宽松举措。点阵图是一种有价值的沟通工具，改变通胀目标会损害公信力。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_7b5bc9b3da43",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 52,
      "rawScore": 52,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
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
      "eventId": "event_9e320dba578d"
    },
    {
      "title": "美股三大期指小幅走高 AI产业链财报成焦点 | 今夜看点",
      "sourceUrl": "https://www.cls.cn/detail/2561903",
      "publishedAt": "2026-12-14T13:23:28.000Z",
      "fetchedAt": "2026-12-14T13:59:00.623Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日讯（编辑 牛占林）上周美股科技股遭遇明显抛售后，市场情绪在新一周伊始有所缓和，但投资者对AI基础设施投资能否持续、相关企业融资风险以及美联储进一步收紧货币政策的担忧仍未完全消退。\n周一美股盘前，美股三大期指小幅走高。截至发稿，道指期货上涨0.29%，标普500指数期货上涨0.2，纳指100指数期货上涨0.0.3%。\n行情数据显示，英伟达股价盘前基本持平，英特尔、AMD小幅走低。数",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5924e8ba287d",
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 6 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 37,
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
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "【电报解读】通过英伟达和昇腾950DT GPU联合训练，DeepSeek更新Flash版本，机构看好“国芯训国模”已经成为头部模型厂商下一代大模型训练的优先路线，这家公司与...",
      "sourceUrl": "https://www.cls.cn/detail/2561900",
      "publishedAt": "2026-12-14T13:21:58.000Z",
      "fetchedAt": "2026-12-14T13:57:50.709Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e17acc0fb970",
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
      "title": "财联社12月14日电，美联储穆萨莱姆表示，经济强劲，劳动力市场平衡；美联储能做的最好的事情是降低通胀。",
      "sourceUrl": "https://www.cls.cn/detail/2561906",
      "publishedAt": "2026-12-14T13:21:25.000Z",
      "fetchedAt": "2026-12-14T13:57:50.709Z",
      "timeConfidence": "source",
      "summary": "财联社12月14日电，美联储穆萨莱姆表示，经济强劲，劳动力市场平衡；美联储能做的最好的事情是降低通胀。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_305cb8edf1b9",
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
      "title": "4连板华新精科：不从事机器人本体及其核心零部件制造业务",
      "sourceUrl": "https://www.cls.cn/detail/2561905",
      "publishedAt": "2026-12-14T13:21:01.000Z",
      "fetchedAt": "2026-12-14T13:57:50.709Z",
      "timeConfidence": "source",
      "summary": "【4连板华新精科：不从事机器人本体及其核心零部件制造业务】财联社12月14日电，华新精科(603370.SH)发布股价异动暨风险提示公告，公司关注到部分媒体将公司归类为“人形机器人”概念股，公司核心产品为精密冲压铁芯，系电机的核心零部件，公司不从事机器人本体及其核心零部件制造业务，公司向相关领域客户供应相关产品属于公司主业的延伸拓展，不涉及重大技术变更；2026年前三季度，相关应用领域业务营业收入",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_722920aacf2d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "多部门部署明年经济工作，投资于人成扩内需发力重点",
      "sourceUrl": "https://www.yicai.com/news/103481969.html",
      "publishedAt": "2026-12-14T13:18:46.000Z",
      "fetchedAt": "2026-12-14T13:57:31.516Z",
      "timeConfidence": "source",
      "summary": "居民增收方面，扩大服务业就业或是关键抓手。中央经济工作会议日前对2027年经济工作作出部署后，国家发改委、财政部、工信部、人民银行、商务部、国资委等部门近日密集召开会议，传达学习会议精神，围绕扩大内需、稳就业促增收、建设现代化产业体系等重点方向，细化落实举措，把党中央部署转化为本领域具体工作清单。\n\n中央财办有关负责人表示，明年经济社会发展机遇和挑战并存，困难和不确定性有所增大。明年实施积极有为的",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_809a9f8fe55e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
      "rawScore": 51,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 24,
          "reasons": [
            "命中关联主题 1 项"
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
      "title": "海南矿业：发行股份购买资产事项未获上交所重组委审核通过",
      "sourceUrl": "https://www.cls.cn/detail/2561902",
      "publishedAt": "2026-12-14T13:15:00.000Z",
      "fetchedAt": "2026-12-14T13:57:50.709Z",
      "timeConfidence": "source",
      "summary": "【海南矿业：发行股份购买资产事项未获上交所重组委审核通过】财联社12月14日电，海南矿业(601969.SH)公告称，公司拟通过发行股份及支付现金方式购买洛阳丰瑞氟业69.90%股权并募集配套资金，该交易未获得上交所并购重组审核委员会审核通过，审议结果为不符合重组条件或信息披露要求。公司目前生产经营正常，上述结果不会对经营造成重大影响。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9f33ca6f32e5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 64,
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 50,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "含可核对要素"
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
      "title": "美股公司Strive增持99枚比特币 总持仓达44,310枚",
      "sourceUrl": "https://www.cls.cn/detail/2561901",
      "publishedAt": "2026-12-14T13:14:45.000Z",
      "fetchedAt": "2026-12-14T13:57:50.709Z",
      "timeConfidence": "source",
      "summary": "【美股公司Strive增持99枚比特币 总持仓达44,310枚】财联社12月14日电，Strive CEO Matt Cole发帖称，Strive（ASST）以500万美元购入99枚比特币，均价约50,327美元，总持仓增至44,310枚。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6e365e095cc5",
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
      "title": "美股重演2018年圣诞崩盘？这次市场手里却多了一张反弹底牌",
      "sourceUrl": "https://wallstreetcn.com/articles/3788060",
      "publishedAt": "2026-12-14T13:14:12.000Z",
      "fetchedAt": "2026-12-14T20:51:50.306Z",
      "timeConfidence": "source",
      "summary": "市场正在重演2018年科技股崩盘的剧本，但这次可能出现不同结局。\n尽管流动性匮乏、技术性抛售持续，系统性策略已抛售约2700亿美元全球股票，但这也意味着潜在的1950亿美元买盘正在酝酿，加之做市商和杠杆ETF形成的双重负伽马动态，市场可能在圣诞节前迎来剧烈反弹。\n根据高盛数据，2018年的技术面类比继续精准上演。机械性卖方已经大量抛售风险资产，但市场流动性依然糟糕，且在进入年内最后一个完整交易周时",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_720a9d6f6804",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 74,
      "rawScore": 74,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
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
      "passesTierGate": true,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 63,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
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
      "eventId": "event_f101880ef7bc"
    },
    {
      "title": "核心客户业务受限未解 天微电子将被“ST” 抛出3570万元收购计划“补血”",
      "sourceUrl": "https://www.cls.cn/detail/2561898",
      "publishedAt": "2026-12-14T13:11:45.000Z",
      "fetchedAt": "2026-12-14T13:59:00.623Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月14日讯（记者 黄修眉） 今年4月才“摘星脱帽”的天微电子，于今日（12月14日）晚间公告称，主要生产经营活动尚未恢复正常，公司股票将被上海证券交易所实施其他风险警示，股票简称前将被冠以“ST”字样。同日晚间，公司还公告拟以合计3570万元取得北京鲸耀科技51%股权，试图以对外收购拓宽业务边界。\n天微电子此轮“戴帽”的导火索可追溯到两个多月前。2026年9月30日，天微电子披露",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a90d934b4ef7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "发得多、退得快，公募基金“洗牌”提速",
      "sourceUrl": "https://www.yicai.com/news/103481953.html",
      "publishedAt": "2026-12-14T13:11:41.000Z",
      "fetchedAt": "2026-12-14T13:57:31.516Z",
      "timeConfidence": "source",
      "summary": "基金“上新”热闹，“续航”才是通关密码。发得多，募得轻，退得快，这三个词道出今年公募市场最特别的图景。\n\n一边是新产品持续排队亮相，发行数量攀上近五年高点，位居历史次高。另一边存量产品接连退场，年内清盘总数已经超过去年全年，同样排在历史第二。一进一出双双走高，是当下公募市场真实的生存生态。\n\n“基金不好卖，但该布的子还得布。”一位大型基金公司人士对第一财经说，新发在一定程度上也是在为下一轮行情提前",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3cccc3fc4ae6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 68,
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 3,
        "recency": 13,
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
          "score": 18,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 71,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 58,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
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
      "id": "news_4caf273cf191",
      "title": "水滴保上线全家保结节复查也能保一张保单最多保9人",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261214/6328.html",
      "publishedAt": "2026-12-14T09:27:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "国内首款一张保单保全家的免健告医疗保险",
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
          "score": 33,
          "reasons": [
            "命中保险运营核心主题 1 项"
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
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "id": "news_2137a8e16eeb",
      "title": "慧保周报2026年第50周丨中央经济工作会议定调推进中小金融机构改革化险车险创新提速智驾险首单落地15家",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/kb/20261214/6326.html",
      "publishedAt": "2026-12-14T08:48:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "美联储宣布加息25个基点",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 30,
      "original": {
        "huibaoxianCategory": "行业动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 18,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 18,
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
      "id": "news_b9b87a013091",
      "title": "媒体开放日直击详解不一样的平安健康险如何让客户越来越健康",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261214/6325.html",
      "publishedAt": "2026-12-14T06:25:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "以专业创造价值，以科技赋能发展",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 61,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 61,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 0,
        "recency": 13,
        "actionability": 10
      },
      "evidenceBreakdown": {},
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
          "score": 33,
          "reasons": [
            "命中保险运营核心主题 1 项"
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
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "title": "中央财办有关负责同志详解2026年中央经济工作会议精神",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7677394/content.shtml",
      "publishedAt": "2026-12-14T04:17:27.000Z",
      "fetchedAt": "2026-12-14T20:52:54.096Z",
      "timeConfidence": "source",
      "summary": "中央经济工作会议12月9日至10日在北京举行。习近平总书记出席会议并发表重要讲话，总结2026年经济工作，分析当前经济形势，部署2027年经济工作，指引中国经济航船始终沿着正确方向稳步前进。\n当前经济形势怎么看？明年经济工作如何推进？聚焦舆论热点关切，中央财办有关负责同志会后第一时间接受中央主要媒体采访，通过十问十答深入解读中央经济工作会议精神。\n一问：“十五五”开局之年中国经济运行总体态势如何？",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_4c461c2fb340",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 3,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 50,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "权威原始来源",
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
        "官方监管",
        "权威源"
      ],
      "eventId": "event_b9a5f834a125"
    },
    {
      "id": "news_419dfc104124",
      "title": "保险向前一步平安产险以风险减量共筑交通安全治理防线",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261211/6321.html",
      "publishedAt": "2026-12-11T04:56:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "从事故赔付，到家门口的守护",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 66,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 0,
        "recency": 7,
        "actionability": 8
      },
      "evidenceBreakdown": {},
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
          "score": 40,
          "reasons": [
            "命中保险运营核心主题 1 项",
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
      "selectedForFeatured": true,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "title": "中国证监会严肃查处晶华微财务造假案件",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7676746/content.shtml",
      "publishedAt": "2026-12-10T23:11:54.000Z",
      "fetchedAt": "2026-12-12T14:45:26.280Z",
      "timeConfidence": "source",
      "summary": "近日，中国证监会对杭州晶华微电子股份有限公司（简称晶华微）财务造假案件作出行政处罚事先告知。经查，晶华微2022年相关披露文件虚增收入和利润，涉嫌欺诈发行、定期报告信息披露违法违规等。中国证监会拟对上市公司罚款1.1亿元，对5名责任人员合计罚款4200万元并采取3-10年证券市场禁入措施。晶华微涉嫌触及重大违法强制退市情形，上交所将依法启动退市程序。\n中国证监会已冻结晶华微募集资金相关账户。对可能",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_334b3afbb478",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 76,
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 11,
        "recency": 10,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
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
          "score": 60,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 69,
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
        "官方监管",
        "权威源"
      ],
      "eventId": "event_5261842415ba"
    },
    {
      "id": "news_2d8ff940eae9",
      "title": "阳光财险扎实开展2026年宪法宣传周活动",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261210/6320.html",
      "publishedAt": "2026-12-10T10:37:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "弘扬宪法精神 践行金融使命",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 49,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 49,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 0,
        "recency": 7,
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
          "score": 31,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 9,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "privateFundSales": {
          "score": 9,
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
      "id": "news_39f113b83054",
      "title": "推动健康关口前移富德生命人寿探索保险保障与健康服务深度融合",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261210/6319.html",
      "publishedAt": "2026-12-10T10:17:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "从被动的理赔支付者逐步升级为主动管理的“健康生活共建者”",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 19,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 0,
        "recency": 7,
        "actionability": 8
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
          "score": 62,
          "reasons": [
            "命中保险运营核心主题 2 项",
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
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 19,
      "llmScores": [
        22,
        15
      ],
      "scoredBy": "llm"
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
      "score": 65,
      "rawScore": 65,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "权威原始来源",
        "对展业/配置/合规有直接影响"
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
        "官方监管",
        "权威源"
      ],
      "eventId": "event_5299fb4d1968"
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
      "score": 48,
      "rawScore": 48,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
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
        "权威原始来源"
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
        "官方监管",
        "权威源"
      ],
      "eventId": null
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
      "rawScore": 74,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 12,
        "recency": 7,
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
      "rawScore": 68,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 12,
        "recency": 7,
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
          "score": 37,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 50,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 46,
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
    }
  ],
  "curationStats": {
    "scenes": {
      "insurance": 73,
      "privateFundSales": 8,
      "marketEducation": 69
    },
    "featured": 24,
    "gate": {
      "passed": 28,
      "total": 150,
      "byTier": {
        "S3": {
          "total": 63,
          "passed": 4
        },
        "S2": {
          "total": 81,
          "passed": 20
        },
        "S0": {
          "total": 6,
          "passed": 4
        }
      }
    }
  },
  "sections": {
    "regulatory": [
      "news_b30f74090923",
      "news_4c461c2fb340",
      "news_334b3afbb478",
      "news_009efba1e945",
      "news_1ffb44be0912",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "products": [],
    "industry": [
      "news_0ada1212a4f9",
      "news_c0d74aab183c",
      "news_3a1e6086d694",
      "news_65d5e3f30848",
      "news_bd02f159cf52",
      "news_f4dc2a1e3ea1",
      "news_97ec973e13f4",
      "news_e90ad1ce8ce5",
      "news_c860517fcae8",
      "news_23454f19f131"
    ],
    "research": [
      "news_4ef5d8bfe9c8",
      "news_75d692624d64",
      "news_1f66e5bcf3a8",
      "news_e3610ad16628",
      "news_4457e146bb2b",
      "news_3e1dd9d869c6",
      "news_6ac7c8ad9215",
      "news_aa9590925ad6",
      "news_96422c3f7da4",
      "news_de33bb9f3cfa"
    ],
    "insights": [
      "news_db3dd3cefec7",
      "news_728518ad55f3",
      "news_d536ce018f09",
      "news_6038a0146cd3",
      "news_e8a3b6d11ce8",
      "news_c96cddb60161",
      "news_a0a820f336f7",
      "news_4ac33e14b583",
      "news_bc95542e47f7",
      "news_a9446efefb05"
    ]
  },
  "flashes": [
    {
      "id": "news_db3dd3cefec7",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_0ada1212a4f9",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_c0d74aab183c",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_728518ad55f3",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_d536ce018f09",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_6038a0146cd3",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_3a1e6086d694",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_65d5e3f30848",
      "dotClass": "flash-dot-blue"
    }
  ],
  "keywordIndex": {
    "保险": [
      "news_6ac7c8ad9215",
      "news_de33bb9f3cfa",
      "news_e9dcb9522045",
      "news_4caf273cf191",
      "news_419dfc104124",
      "news_39f113b83054"
    ],
    "赔付": [
      "news_419dfc104124"
    ],
    "理赔": [
      "news_39f113b83054"
    ],
    "保单": [
      "news_e9dcb9522045",
      "news_4caf273cf191"
    ],
    "保险公司": [
      "news_6ac7c8ad9215",
      "news_de33bb9f3cfa"
    ],
    "健康险": [
      "news_b9b87a013091"
    ],
    "分红险": [
      "news_e9dcb9522045"
    ],
    "车险": [
      "news_2137a8e16eeb"
    ],
    "财险": [
      "news_2d8ff940eae9"
    ],
    "银行": [
      "news_bb2a870799a1",
      "news_e0d9e07239cd",
      "news_75d692624d64",
      "news_4457e146bb2b",
      "news_3e1dd9d869c6",
      "news_de33bb9f3cfa",
      "news_e9dcb9522045",
      "news_a964d498cd6b",
      "news_d776a0e5e6a7",
      "news_809a9f8fe55e"
    ],
    "央行": [
      "news_ea5ecc4c84a0",
      "news_e0d9e07239cd",
      "news_0210fed41b9e",
      "news_75d692624d64",
      "news_b52e39c84332",
      "news_a964d498cd6b"
    ],
    "利率": [
      "news_ea5ecc4c84a0",
      "news_e0d9e07239cd",
      "news_5de4bc946ef4",
      "news_021d9ad9dce2"
    ],
    "逆回购": [
      "news_e0d9e07239cd",
      "news_a964d498cd6b"
    ],
    "降准": [
      "news_ea5ecc4c84a0"
    ],
    "降息": [
      "news_ea5ecc4c84a0",
      "news_3dc3d8ecb94f"
    ],
    "加息": [
      "news_a2404c8c4355",
      "news_021d9ad9dce2",
      "news_1043d4b1816d",
      "news_7b5bc9b3da43",
      "news_2137a8e16eeb"
    ],
    "流动性": [
      "news_ea5ecc4c84a0",
      "news_e0d9e07239cd",
      "news_a964d498cd6b",
      "news_720a9d6f6804"
    ],
    "存款": [
      "news_de33bb9f3cfa",
      "news_e9dcb9522045"
    ],
    "理财": [
      "news_e9dcb9522045",
      "news_d776a0e5e6a7"
    ],
    "股票": [
      "news_2f10239cc5d4",
      "news_5cc8f0dc87f9",
      "news_a2404c8c4355",
      "news_416cd22b4c0c",
      "news_007abbd4645f",
      "news_720a9d6f6804",
      "news_a90d934b4ef7"
    ],
    "A股": [
      "news_db3dd3cefec7",
      "news_4ac33e14b583",
      "news_141a37541ace",
      "news_4b23d4617bc6",
      "news_ee800819e2f8"
    ],
    "港股": [
      "news_c860517fcae8",
      "news_23454f19f131",
      "news_f265aa36a8c2",
      "news_4ac33e14b583",
      "news_3c754308a34d",
      "news_e660b67e28cc",
      "news_fd3b816060a3"
    ],
    "美股": [
      "news_d48b45ad30af",
      "news_47d5949d6341",
      "news_a2404c8c4355",
      "news_d96a96c4f80a",
      "news_d8d1487c2f07",
      "news_0210fed41b9e",
      "news_0684089590c5",
      "news_4457e146bb2b",
      "news_5924e8ba287d",
      "news_6e365e095cc5",
      "news_720a9d6f6804"
    ],
    "大盘": [
      "news_d536ce018f09"
    ],
    "指数": [
      "news_db3dd3cefec7",
      "news_d536ce018f09",
      "news_bd02f159cf52",
      "news_97ec973e13f4",
      "news_c860517fcae8",
      "news_e8a3b6d11ce8",
      "news_23454f19f131",
      "news_4ac33e14b583",
      "news_35c26d7e6d6d",
      "news_141a37541ace",
      "news_a2404c8c4355",
      "news_d8d1487c2f07",
      "news_0210fed41b9e",
      "news_9a537642c37f",
      "news_fd733660c842",
      "news_4457e146bb2b",
      "news_fd3b816060a3",
      "news_5924e8ba287d"
    ],
    "ETF": [
      "news_f265aa36a8c2",
      "news_2f10239cc5d4",
      "news_720a9d6f6804"
    ],
    "公募基金": [
      "news_3cccc3fc4ae6"
    ],
    "私募基金": [
      "news_6038a0146cd3"
    ],
    "债券": [
      "news_2f10239cc5d4",
      "news_ea5ecc4c84a0",
      "news_0514f673d7e0",
      "news_6ac7c8ad9215",
      "news_96dc0f67aee5"
    ],
    "国债": [
      "news_f4dc2a1e3ea1"
    ],
    "期货": [
      "news_6290ebfcfe2e",
      "news_0210fed41b9e",
      "news_87f2ac26fbe7",
      "news_5924e8ba287d"
    ],
    "期权": [
      "news_a2404c8c4355"
    ],
    "衍生品": [
      "news_a2404c8c4355"
    ],
    "IPO": [
      "news_d536ce018f09",
      "news_05bfa3bb4d53"
    ],
    "上市": [
      "news_5f64d9a35fc6",
      "news_e0d9e07239cd",
      "news_0c6a8641285c",
      "news_aa9590925ad6",
      "news_334b3afbb478",
      "news_009efba1e945"
    ],
    "退市": [
      "news_6c9bcfa47b12",
      "news_334b3afbb478"
    ],
    "定增": [
      "news_fbf30b72ebdb"
    ],
    "减持": [
      "news_fda8deb782b9"
    ],
    "增持": [
      "news_6e365e095cc5"
    ],
    "回购": [
      "news_e0d9e07239cd",
      "news_242320504a40",
      "news_a964d498cd6b"
    ],
    "投行": [
      "news_4457e146bb2b",
      "news_c37d0241c511"
    ],
    "做市": [
      "news_720a9d6f6804"
    ],
    "投资者": [
      "news_d80df2688c7a",
      "news_a2404c8c4355",
      "news_6ac7c8ad9215",
      "news_96dc0f67aee5",
      "news_7512b9f7564b",
      "news_5924e8ba287d",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "散户": [
      "news_5b688789b2a2"
    ],
    "机构": [
      "news_63c9962be259",
      "news_a0a820f336f7",
      "news_e0d9e07239cd",
      "news_05bfa3bb4d53",
      "news_820cb9a989ca",
      "news_19d7e37a0828",
      "news_b52e39c84332",
      "news_e17acc0fb970",
      "news_2137a8e16eeb"
    ],
    "南向资金": [
      "news_e8a3b6d11ce8"
    ],
    "监管": [
      "news_c96cddb60161",
      "news_bb2a870799a1",
      "news_ea9d9db9dd64",
      "news_de33bb9f3cfa",
      "news_009efba1e945",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "证监会": [
      "news_e0d9e07239cd",
      "news_ee800819e2f8",
      "news_4c461c2fb340",
      "news_334b3afbb478",
      "news_009efba1e945",
      "news_1ffb44be0912",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "上交所": [
      "news_aa9590925ad6",
      "news_9f33ca6f32e5",
      "news_334b3afbb478"
    ],
    "合规": [
      "news_de33bb9f3cfa"
    ],
    "处罚": [
      "news_334b3afbb478",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "条款": [
      "news_5e78b80c04dd",
      "news_ecd31e22880d",
      "news_a5ddd992fa26",
      "news_eb94498c0a03"
    ],
    "办法": [
      "news_b30f74090923"
    ],
    "通知": [
      "news_5f64d9a35fc6",
      "news_6eec29ceeb7f",
      "news_c480c44f6ceb"
    ],
    "指引": [
      "news_d48b45ad30af",
      "news_d96a96c4f80a",
      "news_4c461c2fb340"
    ],
    "意见": [
      "news_b30f74090923",
      "news_ecd31e22880d",
      "news_a5ddd992fa26",
      "news_4ef5d8bfe9c8",
      "news_c480c44f6ceb",
      "news_eb94498c0a03",
      "news_19d7e37a0828",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "规定": [
      "news_b30f74090923"
    ],
    "解读": [
      "news_65d5e3f30848",
      "news_b20f5ca13d5e",
      "news_96e00b668553",
      "news_aa9590925ad6",
      "news_e17acc0fb970",
      "news_4c461c2fb340"
    ],
    "经济": [
      "news_65d5e3f30848",
      "news_c953b051c547",
      "news_9dde1bcb58fa",
      "news_ea5ecc4c84a0",
      "news_cef87ca1d2f1",
      "news_e0d9e07239cd",
      "news_5ddfba75a2a2",
      "news_3b8a27416f56",
      "news_64b549b2e70e",
      "news_75d692624d64",
      "news_9555f829a43d",
      "news_7b0872b21fef",
      "news_3dc3d8ecb94f",
      "news_ea9d9db9dd64",
      "news_19d7e37a0828",
      "news_b52e39c84332",
      "news_28984008bc2f",
      "news_021d9ad9dce2",
      "news_305cb8edf1b9",
      "news_809a9f8fe55e",
      "news_2137a8e16eeb",
      "news_4c461c2fb340"
    ],
    "经济运行": [
      "news_cef87ca1d2f1",
      "news_4c461c2fb340"
    ],
    "稳增长": [
      "news_cef87ca1d2f1"
    ],
    "高质量发展": [
      "news_cef87ca1d2f1",
      "news_24b921298463",
      "news_009efba1e945",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "CPI": [
      "news_5d28d85c3f62"
    ],
    "PPI": [
      "news_e0d9e07239cd"
    ],
    "M2": [
      "news_3b8a27416f56"
    ],
    "社融": [
      "news_3b8a27416f56",
      "news_b52e39c84332"
    ],
    "信贷": [
      "news_ea5ecc4c84a0",
      "news_b52e39c84332"
    ],
    "外贸": [
      "news_cef87ca1d2f1"
    ],
    "货币政策": [
      "news_ea5ecc4c84a0",
      "news_d8d1487c2f07",
      "news_5924e8ba287d"
    ],
    "人民币": [
      "news_728518ad55f3",
      "news_6038a0146cd3",
      "news_0b25962a3c26",
      "news_bc95542e47f7",
      "news_5480ce7ee7f0",
      "news_3b8a27416f56",
      "news_e1df98c3b574",
      "news_170a6a5e3076",
      "news_b52e39c84332",
      "news_1e92305f0b23",
      "news_96dc0f67aee5",
      "news_e660b67e28cc"
    ],
    "外汇": [
      "news_c480c44f6ceb"
    ],
    "跨境": [
      "news_c480c44f6ceb",
      "news_ee800819e2f8"
    ],
    "离岸": [
      "news_96dc0f67aee5"
    ],
    "在岸": [
      "news_e1df98c3b574"
    ],
    "美元": [
      "news_d536ce018f09",
      "news_ddcc9ae0740c",
      "news_268afa766a7f",
      "news_5d33f47fa6f1",
      "news_bb2a870799a1",
      "news_d48b45ad30af",
      "news_47d5949d6341",
      "news_a2404c8c4355",
      "news_209cdf4360ca",
      "news_416cd22b4c0c",
      "news_5ddfba75a2a2",
      "news_d96a96c4f80a",
      "news_0684089590c5",
      "news_05bfa3bb4d53",
      "news_007abbd4645f",
      "news_0c6a8641285c",
      "news_87f2ac26fbe7",
      "news_e1df98c3b574",
      "news_170a6a5e3076",
      "news_c480c44f6ceb",
      "news_96422c3f7da4",
      "news_de33bb9f3cfa",
      "news_96dc0f67aee5",
      "news_7512b9f7564b",
      "news_5de4bc946ef4",
      "news_6e365e095cc5",
      "news_720a9d6f6804"
    ],
    "通胀": [
      "news_1e92305f0b23",
      "news_021d9ad9dce2",
      "news_1043d4b1816d",
      "news_7b5bc9b3da43",
      "news_305cb8edf1b9"
    ],
    "复苏": [
      "news_d536ce018f09"
    ],
    "房地产": [
      "news_65d5e3f30848"
    ],
    "地产": [
      "news_65d5e3f30848",
      "news_fd3b816060a3"
    ],
    "消费": [
      "news_c0d74aab183c",
      "news_3a1e6086d694",
      "news_c2ebe1dab54a",
      "news_892497543cb3",
      "news_a9446efefb05",
      "news_fbf30b72ebdb",
      "news_8de905906915",
      "news_4b23d4617bc6",
      "news_41f0c9f46035",
      "news_d2c1a4dea280",
      "news_549154454988",
      "news_3b8a27416f56",
      "news_818945095e03",
      "news_3e1dd9d869c6",
      "news_7bb1db3c1110",
      "news_b52e39c84332",
      "news_1e92305f0b23",
      "news_10cfed698593",
      "news_e9dcb9522045",
      "news_c83e9b3eb2a3",
      "news_fd3b816060a3"
    ],
    "投资": [
      "news_0ada1212a4f9",
      "news_728518ad55f3",
      "news_6038a0146cd3",
      "news_c860517fcae8",
      "news_268afa766a7f",
      "news_d80df2688c7a",
      "news_a2404c8c4355",
      "news_dc33991a2483",
      "news_e0d9e07239cd",
      "news_416cd22b4c0c",
      "news_0684089590c5",
      "news_ecd31e22880d",
      "news_a5ddd992fa26",
      "news_15397d2cfa99",
      "news_96e00b668553",
      "news_7b0872b21fef",
      "news_170a6a5e3076",
      "news_43d75879ddc0",
      "news_6ac7c8ad9215",
      "news_c480c44f6ceb",
      "news_eb94498c0a03",
      "news_96422c3f7da4",
      "news_96dc0f67aee5",
      "news_7512b9f7564b",
      "news_5de4bc946ef4",
      "news_efc88edd1f2c",
      "news_5924e8ba287d",
      "news_809a9f8fe55e",
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "出口": [
      "news_c0d74aab183c",
      "news_c953b051c547",
      "news_3dc3d8ecb94f"
    ],
    "进口": [
      "news_892497543cb3",
      "news_d2c1a4dea280",
      "news_dc33991a2483",
      "news_8dbba27e69af",
      "news_fcf1757ab775"
    ],
    "进出口": [
      "news_c953b051c547"
    ],
    "贸易": [
      "news_cef87ca1d2f1",
      "news_209cdf4360ca",
      "news_5e78b80c04dd",
      "news_2215b2f4bbf7",
      "news_96e00b668553",
      "news_3dc3d8ecb94f",
      "news_43d75879ddc0",
      "news_28984008bc2f"
    ],
    "产业链": [
      "news_5924e8ba287d"
    ],
    "供应链": [
      "news_0ada1212a4f9",
      "news_8dbba27e69af",
      "news_fcf1757ab775"
    ],
    "就业": [
      "news_cef87ca1d2f1",
      "news_3b8a27416f56",
      "news_e3610ad16628",
      "news_809a9f8fe55e"
    ],
    "收入": [
      "news_d48b45ad30af",
      "news_d96a96c4f80a",
      "news_c480c44f6ceb",
      "news_10cfed698593",
      "news_722920aacf2d",
      "news_334b3afbb478"
    ],
    "黄金": [
      "news_e90ad1ce8ce5"
    ],
    "原油": [
      "news_87f2ac26fbe7"
    ],
    "工业": [
      "news_db3dd3cefec7",
      "news_c0d74aab183c",
      "news_728518ad55f3",
      "news_c860517fcae8",
      "news_9dde1bcb58fa",
      "news_d8d1487c2f07",
      "news_1f66e5bcf3a8"
    ],
    "利润": [
      "news_334b3afbb478"
    ],
    "股市": [
      "news_d536ce018f09",
      "news_5cc8f0dc87f9",
      "news_e0d9e07239cd",
      "news_d8d1487c2f07",
      "news_0210fed41b9e"
    ],
    "美联储": [
      "news_a2404c8c4355",
      "news_05bfa3bb4d53",
      "news_3dc3d8ecb94f",
      "news_de33bb9f3cfa",
      "news_021d9ad9dce2",
      "news_1043d4b1816d",
      "news_7b5bc9b3da43",
      "news_5924e8ba287d",
      "news_305cb8edf1b9",
      "news_2137a8e16eeb"
    ],
    "财报": [
      "news_c96cddb60161",
      "news_d48b45ad30af",
      "news_d96a96c4f80a",
      "news_d8d1487c2f07",
      "news_0684089590c5",
      "news_5924e8ba287d"
    ],
    "信托": [
      "news_de33bb9f3cfa"
    ],
    "净值": [
      "news_15397d2cfa99"
    ],
    "CTA": [
      "news_3a1e6086d694"
    ],
    "权益": [
      "news_2dabaee88b4c",
      "news_fc256a552c1e"
    ],
    "年化": [
      "news_170a6a5e3076"
    ],
    "募集": [
      "news_d776a0e5e6a7",
      "news_9f33ca6f32e5",
      "news_334b3afbb478"
    ],
    "开放日": [
      "news_b9b87a013091"
    ]
  },
  "sourceHealth": {
    "generatedAt": "2026-12-15T05:24:45.463Z",
    "status": "healthy",
    "totalSources": 12,
    "successfulSources": 10,
    "usableSources": 10,
    "failedSources": 2,
    "staleSources": 1,
    "fetchLimitReachedSources": 1,
    "coverageRate": 0.8333,
    "freshestPublishedAt": "2026-12-15T05:10:54.000Z",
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
        "addedCount": 11,
        "durationMs": 398,
        "latestPublishedAt": "2026-12-15T05:01:02.000Z",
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
        "itemCount": 28,
        "rawItemCount": 28,
        "acceptedItemCount": 28,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 19,
        "durationMs": 38027,
        "latestPublishedAt": "2026-12-15T01:33:29.000Z",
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
        "addedCount": 13,
        "durationMs": 15189,
        "latestPublishedAt": "2026-12-15T04:31:50.000Z",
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
        "addedCount": 16,
        "durationMs": 48468,
        "latestPublishedAt": "2026-12-15T04:15:36.000Z",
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
        "itemCount": 50,
        "rawItemCount": 50,
        "acceptedItemCount": 50,
        "initialFetchLimit": 30,
        "fetchLimit": 50,
        "fetchLimitExpanded": true,
        "fetchLimitReached": true,
        "addedCount": 8,
        "durationMs": 49010,
        "latestPublishedAt": "2026-12-14T20:49:54.000Z",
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
        "addedCount": 12,
        "durationMs": 45560,
        "latestPublishedAt": "2026-12-15T05:10:54.000Z",
        "usedEndpoint": "rsshub.rssforever.com"
      },
      {
        "sourceId": "source_0ac92ff106",
        "sourceName": "深交所",
        "tier": "S0",
        "category": "regulatory",
        "transport": "rsshub",
        "success": false,
        "usable": false,
        "stale": true,
        "itemCount": 0,
        "rawItemCount": 0,
        "acceptedItemCount": 0,
        "initialFetchLimit": 1,
        "fetchLimit": 1,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 0,
        "durationMs": 49513,
        "latestPublishedAt": null,
        "usedEndpoint": null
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
        "addedCount": 0,
        "durationMs": 22172,
        "latestPublishedAt": "2026-12-14T04:17:27.000Z",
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
        "durationMs": 128,
        "latestPublishedAt": "2026-12-14T20:57:10.000Z",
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
        "addedCount": 6,
        "durationMs": 79,
        "latestPublishedAt": "2026-12-14T18:13:23.000Z",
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
        "durationMs": 0,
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
        "addedCount": 1,
        "durationMs": 0,
        "latestPublishedAt": "2026-12-14T09:27:00.000Z",
        "usedEndpoint": null
      }
    ]
  },
  "historyStats": {
    "itemCount": 5000,
    "eventCount": 651,
    "retentionDays": 90
  },
  "macro": {
    "updatedAt": "2026-12-15T05:24:45.463Z",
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
        "value": "4.86%",
        "note": "较12月11日 4.88% 下降",
        "direction": "down",
        "asOf": "2026-12-14",
        "source": "美国财政部",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-04",
            "value": 5.01
          },
          {
            "date": "2026-12-07",
            "value": 5.01
          },
          {
            "date": "2026-12-08",
            "value": 5.01
          },
          {
            "date": "2026-12-09",
            "value": 4.92
          },
          {
            "date": "2026-12-10",
            "value": 4.93
          },
          {
            "date": "2026-12-11",
            "value": 4.88
          },
          {
            "date": "2026-12-14",
            "value": 4.86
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
        "value": "6.6920",
        "note": "较12月11日 6.6806 上升",
        "direction": "up",
        "asOf": "2026-12-14",
        "source": "Frankfurter/ECB",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-04",
            "value": 6.6706
          },
          {
            "date": "2026-12-07",
            "value": 6.6657
          },
          {
            "date": "2026-12-08",
            "value": 6.6735
          },
          {
            "date": "2026-12-09",
            "value": 6.6744
          },
          {
            "date": "2026-12-10",
            "value": 6.6722
          },
          {
            "date": "2026-12-11",
            "value": 6.6806
          },
          {
            "date": "2026-12-14",
            "value": 6.692
          }
        ]
      },
      {
        "key": "gold",
        "name": "现货黄金",
        "value": "$3,705",
        "note": "较12月14日 $3,667 上升",
        "direction": "up",
        "asOf": "2026-12-15",
        "source": "gold-api.com",
        "mode": "auto",
        "series": []
      },
      {
        "key": "cngold",
        "name": "国内金价",
        "value": "¥797.51",
        "note": "较12月11日 ¥789.99 上升",
        "direction": "up",
        "asOf": "2026-12-14",
        "source": "上海黄金交易所 Au99.99",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-04",
            "value": 782.49
          },
          {
            "date": "2026-12-07",
            "value": 807.83
          },
          {
            "date": "2026-12-08",
            "value": 812.66
          },
          {
            "date": "2026-12-09",
            "value": 807.4
          },
          {
            "date": "2026-12-10",
            "value": 811.01
          },
          {
            "date": "2026-12-11",
            "value": 789.99
          },
          {
            "date": "2026-12-14",
            "value": 797.51
          }
        ]
      }
    ]
  },
  "aiAnalysis": {
    "schemaVersion": "2.0",
    "generatedBy": "cached",
    "dailyTakeaway": {
      "text": "12月14日，中央财办要求货币、财税、国资、金融监管协同稳市，证监会同步表态全力守护稳定大局；金融监管总局部署融资平台存量债务重组置换。资金端同时承压：多家银行理财公司公告产品募集失败，5年期存款利率再降，41.6万亿险资被追问“耐心从哪里来”。政策防风险定调与低利率下资金再定价，在同一日并行推进。",
      "evidenceItemIds": [
        "news_d776a0e5e6a7"
      ]
    },
    "eventClusters": [
      {
        "eventId": "event_f101880ef7bc",
        "title": "美股重演2018年圣诞崩盘？这次市场手里却多了一张反弹底牌",
        "mainItemId": "news_720a9d6f6804",
        "relatedItemIds": [
          "news_6e365e095cc5",
          "news_5924e8ba287d",
          "news_4457e146bb2b",
          "news_a2404c8c4355"
        ],
        "evidenceItemIds": [
          "news_6e365e095cc5",
          "news_5924e8ba287d",
          "news_720a9d6f6804",
          "news_4457e146bb2b",
          "news_a2404c8c4355"
        ],
        "historicalEvidenceCount": 45,
        "firstSeenAt": "2026-09-30T13:30:13.189Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "23×5交易首周美股流动性承压，科技股交易活跃但机构多观望，抛售扩散。",
        "latestProgress": "首周收官，网络安全成年度最强主题，网安三巨头股价全部翻倍。"
      },
      {
        "eventId": "event_9e320dba578d",
        "title": "美联储加息落地，高利率开始向实体经济传导",
        "mainItemId": "news_1043d4b1816d",
        "relatedItemIds": [
          "news_7b5bc9b3da43"
        ],
        "evidenceItemIds": [
          "news_1043d4b1816d",
          "news_7b5bc9b3da43"
        ],
        "historicalEvidenceCount": 48,
        "firstSeenAt": "2026-11-06T07:06:11.933Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "美银警告美联储若要重启降息，市场或先经历一轮阵痛，12月加息几成定局。",
        "latestProgress": "12月9日报道称今夜加息已定，1月加息五五开，周四CPI数据成关键。"
      },
      {
        "eventId": "event_2cf716748ce1",
        "title": "印度11月零售通胀率升至6.17%，超出印度央行上限",
        "mainItemId": "news_a964d498cd6b",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_a964d498cd6b"
        ],
        "historicalEvidenceCount": 49,
        "firstSeenAt": "2026-09-30T13:30:13.189Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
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
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "证监会就证券市场内幕交易案件行政处罚实施规则征求意见。",
        "latestProgress": "最新报道显示，该规则征求意见稿已于2026年12月3日公开征求意见。"
      },
      {
        "eventId": "event_c68d651d4ff9",
        "title": "港股成交不足2000亿，都怪美股“加时”？",
        "mainItemId": "news_e660b67e28cc",
        "relatedItemIds": [
          "news_fd3b816060a3",
          "news_3c754308a34d"
        ],
        "evidenceItemIds": [
          "news_e660b67e28cc",
          "news_fd3b816060a3",
          "news_3c754308a34d"
        ],
        "historicalEvidenceCount": 47,
        "firstSeenAt": "2026-09-30T15:04:45.414Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "酷芯今日港股上市，公开发售获4515.73倍认购，暗盘收涨逾1倍。",
        "latestProgress": "截至最新报道，酷芯上市后暂无进一步进展披露。"
      },
      {
        "eventId": "event_a3c5d0364922",
        "title": "A股四大指数集体低开，电力、零售板块逆势活跃",
        "mainItemId": "news_141a37541ace",
        "relatedItemIds": [
          "news_db3dd3cefec7"
        ],
        "evidenceItemIds": [
          "news_141a37541ace",
          "news_db3dd3cefec7"
        ],
        "historicalEvidenceCount": 48,
        "firstSeenAt": "2026-09-30T13:30:13.189Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "A股多只重要指数样本股调整，将于12月14日起实施。",
        "latestProgress": "本次调整明日（12月14日）正式生效，涉及多只重要指数。"
      },
      {
        "eventId": "event_5261842415ba",
        "title": "中国证监会严肃查处晶华微财务造假案件",
        "mainItemId": "news_334b3afbb478",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_334b3afbb478"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-12T14:50:37.089Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "",
        "latestProgress": ""
      },
      {
        "eventId": "event_d84bdd48b45a",
        "title": "【市场动态】美国的银行股重挫并跌入熊市 为金融市场和经济释放出危险信号",
        "mainItemId": "news_de33bb9f3cfa",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_de33bb9f3cfa"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-14T03:53:07.936Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "",
        "latestProgress": ""
      },
      {
        "eventId": "event_674e7c50bdf6",
        "title": "特朗普G20峰会再次施压美联储降息，预告峰会主题：贸易、和平、AI",
        "mainItemId": "news_3dc3d8ecb94f",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_3dc3d8ecb94f"
        ],
        "historicalEvidenceCount": 25,
        "firstSeenAt": "2026-12-06T13:31:17.341Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "下周迎来年内最后一次超级央行周，美联储领衔，美股同步开启23小时交易。",
        "latestProgress": "AI交易波动再起，市场担忧美联储政策或成压垮科技股稻草。"
      },
      {
        "eventId": "event_9f0ca5afd627",
        "title": "习近平出席二十国集团领导人第二十一次峰会并发表重要讲话（含全文）",
        "mainItemId": "news_ea9d9db9dd64",
        "relatedItemIds": [
          "news_eb94498c0a03"
        ],
        "evidenceItemIds": [
          "news_ea9d9db9dd64",
          "news_eb94498c0a03"
        ],
        "historicalEvidenceCount": 0,
        "firstSeenAt": "2026-12-14T20:53:44.401Z",
        "lastSeenAt": "2026-12-15T05:24:45.463Z",
        "status": "developing",
        "summary": "",
        "latestProgress": ""
      }
    ],
    "dailySummary": {
      "highlights": [
        {
          "text": "银行理财产品募集失败案例集中出现，同时5年期存款利率再降、5年期大额存单利率反而上行；上市公司理财专户注销与私募产品逾期两端承压。",
          "evidenceItemIds": [
            "news_d776a0e5e6a7"
          ]
        }
      ]
    },
    "eventChain": {
      "summary": "当日资讯集中在三条线：政策端防风险与稳市并行、资金端在低利率下重新定价、新产业（智驾、AI算力）的风险责任与融资模式被重新规范。三条线之间以“监管定调—机构调整”的方式并行推进，而非单一因果。",
      "chains": [
        {
          "title": "低利率环境下的资金来源端收缩",
          "causalLink": "原文分别记录存款利率变动、理财募集失败与险资耐心之问，共同指向低利率下的负债与资产再定价；原文未直接认定存款降息导致理财募集失败。",
          "evidenceItemIds": [
            "news_d776a0e5e6a7"
          ],
          "nodes": [
            "中央财办要求协同稳市",
            "金融监管总局部署融资平台存量债务重组置换",
            "引导金融机构支持科技创新与中小微"
          ]
        }
      ]
    },
    "industryImpact": {
      "quadrants": {
        "insurance": {
          "level": "high",
          "summary": "险资在低利率下面临资产负债时间结构错配的拷问；同时巨灾赔付与智驾新型责任险提供增量场景，保险在事故处置中的角色前置。",
          "items": []
        },
        "pe": {
          "level": "medium",
          "summary": "国家级基金在新规下的角色定位被重议；AI算力领域循环融资遭遇紧缩周期，海外数据中心项目出现停工，资本开支的信用支撑受到检验。",
          "items": []
        },
        "banking": {
          "level": "high",
          "summary": "理财端募集失败集中出现，存款端长短期利率走势分化，同时监管要求做好融资平台存量债务重组置换，银行资产与负债两端同时调整。",
          "items": [
            {
              "title": "多家银行理财公司宣布旗下产品募集失败",
              "impact": "浦银、广银、交银、恒丰、信银、光大等理财公司在12月出现产品募集失败，反映低利率与净值波动下客户认购意愿走弱。",
              "suggestion": "关注理财产品发行结构从固收向多资产、短久期迁移的进度，以及募集失败对管理规模与费率收入的拖累。",
              "evidenceItemIds": [
                "news_d776a0e5e6a7"
              ]
            }
          ]
        },
        "trust": {
          "level": "medium",
          "summary": "上市公司闲置资金在私募信托产品上集中踩雷，理财专户密集注销；券商部分衍生品业务被监管喊停并要求限期排查存量，通道类与结构化业务空间收窄。",
          "items": []
        }
      }
    },
    "weeklyTrends": {
      "summary": "一周内监管端连续释放防风险与稳市信号，资金端在低利率下出现募集失败与存款利率分化，产业端的智驾责任与AI融资风险被同步纳入规范视野。",
      "trends": [
        {
          "topic": "低利率下资管产品募集与存款定价承压",
          "evidence": "多家银行理财公司产品募集失败，5年期存款利率再降而大额存单利率上行，公募基金发行多、清退也快。",
          "evidenceItemIds": [
            "news_d776a0e5e6a7",
            "news_3cccc3fc4ae6"
          ],
          "direction": "上升"
        }
      ]
    },
    "insurancePlanner": {
      "summary": "近期风险事件与监管变化提示，客户沟通可从灾害保障、车险责任边界、理财风险教育切入，坚持保障优先、条款核实、不承诺收益。",
      "talkingPoints": [
        {
          "topic": "理财波动下的保障优先沟通",
          "point": "多家银行理财公司产品募集失败、上市公司私募逾期与理财专户注销，说明闲钱理财两端承压；可引导客户区分保险保障、存款与净值型投资，避免把保险当短期理财。",
          "action": "建议做流动性分层和保障缺口分析，对投资类产品充分揭示风险，不对收益作承诺。",
          "evidenceItemIds": [
            "news_d776a0e5e6a7"
          ]
        }
      ]
    },
    "peOperations": {
      "summary": "私募新规与执法趋严、上市公司理财踩雷和产品募集失败并存，运营重点在募集信披、底层穿透、流动性管理和内幕信息管控。",
      "talkingPoints": [
        {
          "topic": "产品逾期与底层资产穿透",
          "point": "百胜智能3240万私募逾期、27家公司注销理财专户，反映上市公司闲钱理财两端承压；运营应关注底层资产、期限错配和赎回压力。",
          "action": "开展产品到期分布与流动性压力测试，强化托管、估值、底层资产穿透和信息报送。",
          "evidenceItemIds": [
            "news_d776a0e5e6a7"
          ]
        },
        {
          "topic": "财务造假与内幕交易合规红线",
          "point": "证监会严肃查处晶华微财务造假，并就内幕交易行政处罚实施规则征求意见；私募投研和交易环节需强化内幕信息隔离与申报披露。",
          "action": "完善内幕信息知情人登记、投研会议纪要、交易审批与异常交易监控，开展合规培训。",
          "evidenceItemIds": [
            "news_334b3afbb478",
            "news_2dabaee88b4c"
          ]
        }
      ]
    },
    "marketOutlook": {
      "summary": "政策端强调防风险与稳市协同，低利率下长钱配置和资管产品洗牌延续，海外AI融资与利率变化带来结构性扰动。",
      "outlooks": [
        {
          "topic": "低利率下长钱与资管洗牌",
          "content": "41.6万亿险资面临低息环境下“耐心之问”，长期资金不等于耐心资本；同时多家理财公司产品募集失败、公募基金发得多退得快，资管产品供给出清和久期匹配压力上升。",
          "evidenceItemIds": [
            "news_d776a0e5e6a7",
            "news_3cccc3fc4ae6"
          ]
        }
      ]
    },
    "sourceGeneratedBy": "llm"
  }
};
window.KEYWORD_INDEX = {
  "保险": [
    "news_6ac7c8ad9215",
    "news_de33bb9f3cfa",
    "news_e9dcb9522045",
    "news_4caf273cf191",
    "news_419dfc104124",
    "news_39f113b83054"
  ],
  "赔付": [
    "news_419dfc104124"
  ],
  "理赔": [
    "news_39f113b83054"
  ],
  "保单": [
    "news_e9dcb9522045",
    "news_4caf273cf191"
  ],
  "保险公司": [
    "news_6ac7c8ad9215",
    "news_de33bb9f3cfa"
  ],
  "健康险": [
    "news_b9b87a013091"
  ],
  "分红险": [
    "news_e9dcb9522045"
  ],
  "车险": [
    "news_2137a8e16eeb"
  ],
  "财险": [
    "news_2d8ff940eae9"
  ],
  "银行": [
    "news_bb2a870799a1",
    "news_e0d9e07239cd",
    "news_75d692624d64",
    "news_4457e146bb2b",
    "news_3e1dd9d869c6",
    "news_de33bb9f3cfa",
    "news_e9dcb9522045",
    "news_a964d498cd6b",
    "news_d776a0e5e6a7",
    "news_809a9f8fe55e"
  ],
  "央行": [
    "news_ea5ecc4c84a0",
    "news_e0d9e07239cd",
    "news_0210fed41b9e",
    "news_75d692624d64",
    "news_b52e39c84332",
    "news_a964d498cd6b"
  ],
  "利率": [
    "news_ea5ecc4c84a0",
    "news_e0d9e07239cd",
    "news_5de4bc946ef4",
    "news_021d9ad9dce2"
  ],
  "逆回购": [
    "news_e0d9e07239cd",
    "news_a964d498cd6b"
  ],
  "降准": [
    "news_ea5ecc4c84a0"
  ],
  "降息": [
    "news_ea5ecc4c84a0",
    "news_3dc3d8ecb94f"
  ],
  "加息": [
    "news_a2404c8c4355",
    "news_021d9ad9dce2",
    "news_1043d4b1816d",
    "news_7b5bc9b3da43",
    "news_2137a8e16eeb"
  ],
  "流动性": [
    "news_ea5ecc4c84a0",
    "news_e0d9e07239cd",
    "news_a964d498cd6b",
    "news_720a9d6f6804"
  ],
  "存款": [
    "news_de33bb9f3cfa",
    "news_e9dcb9522045"
  ],
  "理财": [
    "news_e9dcb9522045",
    "news_d776a0e5e6a7"
  ],
  "股票": [
    "news_2f10239cc5d4",
    "news_5cc8f0dc87f9",
    "news_a2404c8c4355",
    "news_416cd22b4c0c",
    "news_007abbd4645f",
    "news_720a9d6f6804",
    "news_a90d934b4ef7"
  ],
  "A股": [
    "news_db3dd3cefec7",
    "news_4ac33e14b583",
    "news_141a37541ace",
    "news_4b23d4617bc6",
    "news_ee800819e2f8"
  ],
  "港股": [
    "news_c860517fcae8",
    "news_23454f19f131",
    "news_f265aa36a8c2",
    "news_4ac33e14b583",
    "news_3c754308a34d",
    "news_e660b67e28cc",
    "news_fd3b816060a3"
  ],
  "美股": [
    "news_d48b45ad30af",
    "news_47d5949d6341",
    "news_a2404c8c4355",
    "news_d96a96c4f80a",
    "news_d8d1487c2f07",
    "news_0210fed41b9e",
    "news_0684089590c5",
    "news_4457e146bb2b",
    "news_5924e8ba287d",
    "news_6e365e095cc5",
    "news_720a9d6f6804"
  ],
  "大盘": [
    "news_d536ce018f09"
  ],
  "指数": [
    "news_db3dd3cefec7",
    "news_d536ce018f09",
    "news_bd02f159cf52",
    "news_97ec973e13f4",
    "news_c860517fcae8",
    "news_e8a3b6d11ce8",
    "news_23454f19f131",
    "news_4ac33e14b583",
    "news_35c26d7e6d6d",
    "news_141a37541ace",
    "news_a2404c8c4355",
    "news_d8d1487c2f07",
    "news_0210fed41b9e",
    "news_9a537642c37f",
    "news_fd733660c842",
    "news_4457e146bb2b",
    "news_fd3b816060a3",
    "news_5924e8ba287d"
  ],
  "ETF": [
    "news_f265aa36a8c2",
    "news_2f10239cc5d4",
    "news_720a9d6f6804"
  ],
  "公募基金": [
    "news_3cccc3fc4ae6"
  ],
  "私募基金": [
    "news_6038a0146cd3"
  ],
  "债券": [
    "news_2f10239cc5d4",
    "news_ea5ecc4c84a0",
    "news_0514f673d7e0",
    "news_6ac7c8ad9215",
    "news_96dc0f67aee5"
  ],
  "国债": [
    "news_f4dc2a1e3ea1"
  ],
  "期货": [
    "news_6290ebfcfe2e",
    "news_0210fed41b9e",
    "news_87f2ac26fbe7",
    "news_5924e8ba287d"
  ],
  "期权": [
    "news_a2404c8c4355"
  ],
  "衍生品": [
    "news_a2404c8c4355"
  ],
  "IPO": [
    "news_d536ce018f09",
    "news_05bfa3bb4d53"
  ],
  "上市": [
    "news_5f64d9a35fc6",
    "news_e0d9e07239cd",
    "news_0c6a8641285c",
    "news_aa9590925ad6",
    "news_334b3afbb478",
    "news_009efba1e945"
  ],
  "退市": [
    "news_6c9bcfa47b12",
    "news_334b3afbb478"
  ],
  "定增": [
    "news_fbf30b72ebdb"
  ],
  "减持": [
    "news_fda8deb782b9"
  ],
  "增持": [
    "news_6e365e095cc5"
  ],
  "回购": [
    "news_e0d9e07239cd",
    "news_242320504a40",
    "news_a964d498cd6b"
  ],
  "投行": [
    "news_4457e146bb2b",
    "news_c37d0241c511"
  ],
  "做市": [
    "news_720a9d6f6804"
  ],
  "投资者": [
    "news_d80df2688c7a",
    "news_a2404c8c4355",
    "news_6ac7c8ad9215",
    "news_96dc0f67aee5",
    "news_7512b9f7564b",
    "news_5924e8ba287d",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "散户": [
    "news_5b688789b2a2"
  ],
  "机构": [
    "news_63c9962be259",
    "news_a0a820f336f7",
    "news_e0d9e07239cd",
    "news_05bfa3bb4d53",
    "news_820cb9a989ca",
    "news_19d7e37a0828",
    "news_b52e39c84332",
    "news_e17acc0fb970",
    "news_2137a8e16eeb"
  ],
  "南向资金": [
    "news_e8a3b6d11ce8"
  ],
  "监管": [
    "news_c96cddb60161",
    "news_bb2a870799a1",
    "news_ea9d9db9dd64",
    "news_de33bb9f3cfa",
    "news_009efba1e945",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "证监会": [
    "news_e0d9e07239cd",
    "news_ee800819e2f8",
    "news_4c461c2fb340",
    "news_334b3afbb478",
    "news_009efba1e945",
    "news_1ffb44be0912",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "上交所": [
    "news_aa9590925ad6",
    "news_9f33ca6f32e5",
    "news_334b3afbb478"
  ],
  "合规": [
    "news_de33bb9f3cfa"
  ],
  "处罚": [
    "news_334b3afbb478",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "条款": [
    "news_5e78b80c04dd",
    "news_ecd31e22880d",
    "news_a5ddd992fa26",
    "news_eb94498c0a03"
  ],
  "办法": [
    "news_b30f74090923"
  ],
  "通知": [
    "news_5f64d9a35fc6",
    "news_6eec29ceeb7f",
    "news_c480c44f6ceb"
  ],
  "指引": [
    "news_d48b45ad30af",
    "news_d96a96c4f80a",
    "news_4c461c2fb340"
  ],
  "意见": [
    "news_b30f74090923",
    "news_ecd31e22880d",
    "news_a5ddd992fa26",
    "news_4ef5d8bfe9c8",
    "news_c480c44f6ceb",
    "news_eb94498c0a03",
    "news_19d7e37a0828",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "规定": [
    "news_b30f74090923"
  ],
  "解读": [
    "news_65d5e3f30848",
    "news_b20f5ca13d5e",
    "news_96e00b668553",
    "news_aa9590925ad6",
    "news_e17acc0fb970",
    "news_4c461c2fb340"
  ],
  "经济": [
    "news_65d5e3f30848",
    "news_c953b051c547",
    "news_9dde1bcb58fa",
    "news_ea5ecc4c84a0",
    "news_cef87ca1d2f1",
    "news_e0d9e07239cd",
    "news_5ddfba75a2a2",
    "news_3b8a27416f56",
    "news_64b549b2e70e",
    "news_75d692624d64",
    "news_9555f829a43d",
    "news_7b0872b21fef",
    "news_3dc3d8ecb94f",
    "news_ea9d9db9dd64",
    "news_19d7e37a0828",
    "news_b52e39c84332",
    "news_28984008bc2f",
    "news_021d9ad9dce2",
    "news_305cb8edf1b9",
    "news_809a9f8fe55e",
    "news_2137a8e16eeb",
    "news_4c461c2fb340"
  ],
  "经济运行": [
    "news_cef87ca1d2f1",
    "news_4c461c2fb340"
  ],
  "稳增长": [
    "news_cef87ca1d2f1"
  ],
  "高质量发展": [
    "news_cef87ca1d2f1",
    "news_24b921298463",
    "news_009efba1e945",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "CPI": [
    "news_5d28d85c3f62"
  ],
  "PPI": [
    "news_e0d9e07239cd"
  ],
  "M2": [
    "news_3b8a27416f56"
  ],
  "社融": [
    "news_3b8a27416f56",
    "news_b52e39c84332"
  ],
  "信贷": [
    "news_ea5ecc4c84a0",
    "news_b52e39c84332"
  ],
  "外贸": [
    "news_cef87ca1d2f1"
  ],
  "货币政策": [
    "news_ea5ecc4c84a0",
    "news_d8d1487c2f07",
    "news_5924e8ba287d"
  ],
  "人民币": [
    "news_728518ad55f3",
    "news_6038a0146cd3",
    "news_0b25962a3c26",
    "news_bc95542e47f7",
    "news_5480ce7ee7f0",
    "news_3b8a27416f56",
    "news_e1df98c3b574",
    "news_170a6a5e3076",
    "news_b52e39c84332",
    "news_1e92305f0b23",
    "news_96dc0f67aee5",
    "news_e660b67e28cc"
  ],
  "外汇": [
    "news_c480c44f6ceb"
  ],
  "跨境": [
    "news_c480c44f6ceb",
    "news_ee800819e2f8"
  ],
  "离岸": [
    "news_96dc0f67aee5"
  ],
  "在岸": [
    "news_e1df98c3b574"
  ],
  "美元": [
    "news_d536ce018f09",
    "news_ddcc9ae0740c",
    "news_268afa766a7f",
    "news_5d33f47fa6f1",
    "news_bb2a870799a1",
    "news_d48b45ad30af",
    "news_47d5949d6341",
    "news_a2404c8c4355",
    "news_209cdf4360ca",
    "news_416cd22b4c0c",
    "news_5ddfba75a2a2",
    "news_d96a96c4f80a",
    "news_0684089590c5",
    "news_05bfa3bb4d53",
    "news_007abbd4645f",
    "news_0c6a8641285c",
    "news_87f2ac26fbe7",
    "news_e1df98c3b574",
    "news_170a6a5e3076",
    "news_c480c44f6ceb",
    "news_96422c3f7da4",
    "news_de33bb9f3cfa",
    "news_96dc0f67aee5",
    "news_7512b9f7564b",
    "news_5de4bc946ef4",
    "news_6e365e095cc5",
    "news_720a9d6f6804"
  ],
  "通胀": [
    "news_1e92305f0b23",
    "news_021d9ad9dce2",
    "news_1043d4b1816d",
    "news_7b5bc9b3da43",
    "news_305cb8edf1b9"
  ],
  "复苏": [
    "news_d536ce018f09"
  ],
  "房地产": [
    "news_65d5e3f30848"
  ],
  "地产": [
    "news_65d5e3f30848",
    "news_fd3b816060a3"
  ],
  "消费": [
    "news_c0d74aab183c",
    "news_3a1e6086d694",
    "news_c2ebe1dab54a",
    "news_892497543cb3",
    "news_a9446efefb05",
    "news_fbf30b72ebdb",
    "news_8de905906915",
    "news_4b23d4617bc6",
    "news_41f0c9f46035",
    "news_d2c1a4dea280",
    "news_549154454988",
    "news_3b8a27416f56",
    "news_818945095e03",
    "news_3e1dd9d869c6",
    "news_7bb1db3c1110",
    "news_b52e39c84332",
    "news_1e92305f0b23",
    "news_10cfed698593",
    "news_e9dcb9522045",
    "news_c83e9b3eb2a3",
    "news_fd3b816060a3"
  ],
  "投资": [
    "news_0ada1212a4f9",
    "news_728518ad55f3",
    "news_6038a0146cd3",
    "news_c860517fcae8",
    "news_268afa766a7f",
    "news_d80df2688c7a",
    "news_a2404c8c4355",
    "news_dc33991a2483",
    "news_e0d9e07239cd",
    "news_416cd22b4c0c",
    "news_0684089590c5",
    "news_ecd31e22880d",
    "news_a5ddd992fa26",
    "news_15397d2cfa99",
    "news_96e00b668553",
    "news_7b0872b21fef",
    "news_170a6a5e3076",
    "news_43d75879ddc0",
    "news_6ac7c8ad9215",
    "news_c480c44f6ceb",
    "news_eb94498c0a03",
    "news_96422c3f7da4",
    "news_96dc0f67aee5",
    "news_7512b9f7564b",
    "news_5de4bc946ef4",
    "news_efc88edd1f2c",
    "news_5924e8ba287d",
    "news_809a9f8fe55e",
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "出口": [
    "news_c0d74aab183c",
    "news_c953b051c547",
    "news_3dc3d8ecb94f"
  ],
  "进口": [
    "news_892497543cb3",
    "news_d2c1a4dea280",
    "news_dc33991a2483",
    "news_8dbba27e69af",
    "news_fcf1757ab775"
  ],
  "进出口": [
    "news_c953b051c547"
  ],
  "贸易": [
    "news_cef87ca1d2f1",
    "news_209cdf4360ca",
    "news_5e78b80c04dd",
    "news_2215b2f4bbf7",
    "news_96e00b668553",
    "news_3dc3d8ecb94f",
    "news_43d75879ddc0",
    "news_28984008bc2f"
  ],
  "产业链": [
    "news_5924e8ba287d"
  ],
  "供应链": [
    "news_0ada1212a4f9",
    "news_8dbba27e69af",
    "news_fcf1757ab775"
  ],
  "就业": [
    "news_cef87ca1d2f1",
    "news_3b8a27416f56",
    "news_e3610ad16628",
    "news_809a9f8fe55e"
  ],
  "收入": [
    "news_d48b45ad30af",
    "news_d96a96c4f80a",
    "news_c480c44f6ceb",
    "news_10cfed698593",
    "news_722920aacf2d",
    "news_334b3afbb478"
  ],
  "黄金": [
    "news_e90ad1ce8ce5"
  ],
  "原油": [
    "news_87f2ac26fbe7"
  ],
  "工业": [
    "news_db3dd3cefec7",
    "news_c0d74aab183c",
    "news_728518ad55f3",
    "news_c860517fcae8",
    "news_9dde1bcb58fa",
    "news_d8d1487c2f07",
    "news_1f66e5bcf3a8"
  ],
  "利润": [
    "news_334b3afbb478"
  ],
  "股市": [
    "news_d536ce018f09",
    "news_5cc8f0dc87f9",
    "news_e0d9e07239cd",
    "news_d8d1487c2f07",
    "news_0210fed41b9e"
  ],
  "美联储": [
    "news_a2404c8c4355",
    "news_05bfa3bb4d53",
    "news_3dc3d8ecb94f",
    "news_de33bb9f3cfa",
    "news_021d9ad9dce2",
    "news_1043d4b1816d",
    "news_7b5bc9b3da43",
    "news_5924e8ba287d",
    "news_305cb8edf1b9",
    "news_2137a8e16eeb"
  ],
  "财报": [
    "news_c96cddb60161",
    "news_d48b45ad30af",
    "news_d96a96c4f80a",
    "news_d8d1487c2f07",
    "news_0684089590c5",
    "news_5924e8ba287d"
  ],
  "信托": [
    "news_de33bb9f3cfa"
  ],
  "净值": [
    "news_15397d2cfa99"
  ],
  "CTA": [
    "news_3a1e6086d694"
  ],
  "权益": [
    "news_2dabaee88b4c",
    "news_fc256a552c1e"
  ],
  "年化": [
    "news_170a6a5e3076"
  ],
  "募集": [
    "news_d776a0e5e6a7",
    "news_9f33ca6f32e5",
    "news_334b3afbb478"
  ],
  "开放日": [
    "news_b9b87a013091"
  ]
};
