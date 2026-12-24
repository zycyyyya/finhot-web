// finhot auto-generated data - powered by RSSHub + financial sources + Zhihu OpenAPI
// Generated: 2026-12-24T06:53:35.748Z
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
  "date": "2026-12-24",
  "generatedAt": "2026-12-24T06:53:35.748Z",
  "lead": "今日新增 85 条，共 150 条精选资讯",
  "items": [
    {
      "title": "日本拟将2027财年个人国债发行增至15.5万亿日元",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125854627516933",
      "publishedAt": "2026-12-24T06:36:21.000Z",
      "fetchedAt": "2026-12-24T06:39:34.963Z",
      "timeConfidence": "source",
      "summary": "知情人士透露，日本财务省计划在明年4月开启的2027财年，面向个人投资者发行约15.5万亿日元（约合958亿美元）日本国债。这一规模较本财年初始计划的5.9万亿日元增加9.6万亿日元，增幅达162.7%，约为原计划的2.6倍。日本政府预计将于12月25日（周五）随预算草案一并敲定2027财年完整国债发行方案。随着日本利率回升、家庭端购债意愿走强，扩大个人国债配额意在拓宽投资群体，并在日本央行缩减购",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_90f9fb506214",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 46,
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
      "attentionScore": 46,
      "llmScores": [
        39,
        52
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "石药集团：戈舍瑞林缓释注射液I期临床试验在中国首个研究中心正式启动",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125846023819779",
      "publishedAt": "2026-12-24T06:27:36.000Z",
      "fetchedAt": "2026-12-24T06:39:34.963Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，石药集团在港交所公告，集团开发的促性腺激素释放激素（GnRH）受体激动剂戈舍瑞林缓释注射液（SYH9102注射液）I期临床试验，已在中国首个研究中心正式启动。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_56c9d159c19b",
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "「成功案例」何帆律师代理\"心脏手术遭'先天性畸形'免责拒赔\"",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2119436296108168195",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2119436296108168195?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-24T06:16:31.000Z",
      "fetchedAt": "2026-12-24T06:39:34.239Z",
      "timeConfidence": "edited",
      "summary": "2手术完全符合合同约定的重度疾病定义。条款将“心脏瓣膜手术”定义为“为治疗心脏瓣膜疾病，已经实施了切开心脏进行的心脏瓣膜置换或修复的手术”；本案实施的三尖瓣成形术正是切开心脏进行的心脏瓣膜修复手术，且系等待期届满 14 个月后首次确诊并进行，依条款应按基本保险金额的 100% 给付重度疾病保险金。 3病因“先天性”不等于“投保前已知”。医学上的“先天性”仅指成因源于发育异常，不等于投保前已被确诊或知晓。投保时原告年仅 26 岁，从无任何心脏病就诊记录，病历亦记载无相关既往病史",
      "zhihuContentId": "9131090061173283691",
      "zhihuContentType": "Article",
      "zhihuAuthority": "2",
      "authorName": "厘鼎保险拒赔律师团队",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.7436626
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_55df3696650f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 40,
      "rawScore": 75,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 5,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [
        "代理与维权案例引流"
      ],
      "tierGate": 70,
      "passesTierGate": false,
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
        "观点"
      ],
      "eventId": null
    },
    {
      "title": "保险纠纷中的举证责任分配:",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2119435269946528880",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2119435269946528880?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-24T06:12:26.000Z",
      "fetchedAt": "2026-12-24T06:39:34.239Z",
      "timeConfidence": "edited",
      "summary": "争议事项举证责任方举证不能的后果保险事故发生、损失范围被保险人/受益人诉请被驳回免责事由存在（如事故成因属免责情形）保险公司免责主张不成立，判赔免责条款经提示+明确说明保险公司条款不生效力询问范围与内容保险公司\"未如实告知\"抗辩失去支点已向投保人送达保险条款保险公司视为未提示说明损失数额异议保险公司按被保险人举证认定 被保险人一方只需要把自己的初步举证做扎实：事故发生、损失单据。剩下的战场几乎都在保险公司的举证义务上。下面看判例。 03三、免责事由的举证：保险公司主张\"属于免",
      "zhihuContentId": "-5375545377520416639",
      "zhihuContentType": "Article",
      "zhihuAuthority": "4",
      "authorName": "保险拒赔律师何帆",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 2.003255
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_979c55158ef5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 56,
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
      "tierGate": 70,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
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
      "attentionScore": 56,
      "llmScores": [
        50,
        62
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": "event_13485da0f2a2"
    },
    {
      "title": "周天勇：为什么GDP中居民收入分配偏少",
      "sourceUrl": "https://opinion.caixin.com/2026-12-24/102518522.html",
      "publishedAt": "2026-12-24T06:06:24.000Z",
      "fetchedAt": "2026-12-24T06:39:35.497Z",
      "timeConfidence": "source",
      "summary": "居民收入占比偏低，不只是工资水平问题，而是初次分配、再分配以及资源收益分配共同作用的结果。\n    \n     \n     2026年11月5日，江苏省淮安市，市民在一家生活超市购物消费。图：视觉中国\n    \n   \n       　　中国居民收入水平偏低，既表现为居民收入占GDP比重相对较低，也表现为居民内部收入差距较大。从居民收入占GDP比重看，2025年居民可支配收入总额为609399亿元",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_052d6ea5380c",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "鲁花在松原成立高端食用油公司，注册资本3000万",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125812806505225",
      "publishedAt": "2026-12-24T06:03:16.000Z",
      "fetchedAt": "2026-12-24T06:39:34.963Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，扶余鲁花高端食用油有限公司成立，法定代表人为孙东风，注册资本3000万人民币，经营范围包括食品生产、食品销售，食品用塑料包装容器工具制品生产等，由山东鲁花集团股份有限公司全资持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_678f8016677d",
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
      "title": "中央企业资产总额首次突破百万亿元",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125820793787139",
      "publishedAt": "2026-12-24T06:01:56.000Z",
      "fetchedAt": "2026-12-24T06:39:34.963Z",
      "timeConfidence": "source",
      "summary": "在12月23日至24日举行的中央企业负责人会议上，国务院国资委主任程福波介绍，今年1至11月，中央企业实现增加值9.9万亿元，利润总额2.4万亿元。中央企业资产总额首次突破百万亿元。国民经济压舱石作用充分彰显。“十五五”开局之年，中央企业在推动科技自立自强、现代化产业体系建设等方面发挥重要作用。其中，组建中央企业科技成果产业化联合体，开放中试服务近2000项。深入实施科技成果应用拓展工程，促进20",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9842491b3d7a",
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
      "title": "日本自卫队军官持刀侵闯中国驻日大使馆案一审宣判 获刑18个月缓刑4年",
      "sourceUrl": "https://international.caixin.com/2026-12-24/102518519.html",
      "publishedAt": "2026-12-24T05:56:39.000Z",
      "fetchedAt": "2026-12-24T06:39:35.497Z",
      "timeConfidence": "source",
      "summary": "中方再次敦促日方依法严惩涉案人员，不得为其开脱罪责，以实际行动反思纠错，彻查整改，向中方和国际社会作出负责任的交代\n    \n     \n     当地时间2026年3月26日，日本东京，村田晃大被移送至东京都港区检察厅。图：视觉中国\n    \n   \n       　　【财新网】在日本陆上自卫队现役军官持刀侵闯中国驻日本大使馆事件发生9个月后，此案迎来一审判决。\n　　当地时间12月24日，日本东",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_20a418dd1ff8",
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
      "title": "机构：原厂扩大供应、加速产品迭代 三星明年有望重返HBM营收第一",
      "sourceUrl": "https://www.cls.cn/detail/2571485",
      "publishedAt": "2026-12-24T05:54:08.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【机构：原厂扩大供应、加速产品迭代 三星明年有望重返HBM营收第一】财联社12月24日电，根据TrendForce集邦咨询最新存储器产业研究，三大DRAM原厂持续推进HBM产能扩张、产品代际转换，然而因不同供货商的客户组成、合约定价策略各异，将牵动2027年HBM营收市占变化。Samsung（三星）凭借量价齐扬的优势，有望超越SK hynix（SK海力士），重回市占率第一。从价格面分析，在2027",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a04142ca0eb1",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
          "score": 41,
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
      "eventId": null,
      "attentionScore": 30,
      "llmScores": [
        32,
        27
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "我国今年实施城市更新项目近4.8万个",
      "sourceUrl": "https://www.cls.cn/detail/2571478",
      "publishedAt": "2026-12-24T05:50:48.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【我国今年实施城市更新项目近4.8万个】财联社12月24日电，记者今天（24日）从住房城乡建设部获悉，随着全国设市城市实现体检全覆盖，全年预计实施城市更新项目近4.8万个，明年各地将围绕民生实事，全面落实各项城市更新任务。 (央视新闻)",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8df9ced7b34c",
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
      "title": "3D打印概念午后再度拉升 华曙高科20CM涨停",
      "sourceUrl": "https://www.cls.cn/detail/2571474",
      "publishedAt": "2026-12-24T05:49:28.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【3D打印概念午后再度拉升 华曙高科20CM涨停】财联社12月24日电，3D打印概念午后再度拉升，华曙高科20CM涨停，铂力特涨超12%，金橙子涨超9%，此前东睦股份涨停，长江材料、海正生材跟涨。消息面上，国家统计局新闻发言人付凌晖在国新办新闻发布会上表示，11月我国装备制造业和高技术制造业支撑明显，3D打印设备产量同比分别增长75.3%。12月8日，海关总署发布的最新外贸成绩单显示，前11个月我",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_37f7ba6f701f",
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
      "title": "财联社12月24日电，神州控股在港交所公告，郭为已辞任执行董事、董事会主席及本公司首席执行官职务，并不再担任董事会提名委员会主席。",
      "sourceUrl": "https://www.cls.cn/detail/2571469",
      "publishedAt": "2026-12-24T05:47:24.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，神州控股在港交所公告，郭为已辞任执行董事、董事会主席及本公司首席执行官职务，并不再担任董事会提名委员会主席。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_32152b366556",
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
      "title": "广东：重点培育各地市2至3个主导产业及重点产业链",
      "sourceUrl": "https://www.cls.cn/detail/2571465",
      "publishedAt": "2026-12-24T05:45:23.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【广东：重点培育各地市2至3个主导产业及重点产业链】财联社12月24日电，《关于加快推进传统制造业优化升级的意见》新闻发布会12月24日在广州召开。会上，广东省工业和信息化厅厅长曾进泽介绍，在地市层面，充分发挥各地积极性，指导各地市选择2—3个有基础、有优势、有潜力的主导产业及其重点产业链进行重点支持。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_1fbe22262608",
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
      "title": "安联首席警示：AI热潮明年或突然停滞",
      "sourceUrl": "https://www.cls.cn/detail/2571463",
      "publishedAt": "2026-12-24T05:45:12.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【安联首席警示：AI热潮明年或突然停滞】财联社12月24日电，安联首席经济顾问、PIMCO前首席投资官穆罕默德•埃尔-埃利安最新警告称，人工智能（AI）热潮的根基可能比投资者意识到的更加脆弱。他在最新播出的一档播客节目中说道：“明年最大的、最被低估的尾部风险……是由于技术发展而导致的突然停滞。”\n\n埃利安认为有两个潜在的触发因素。首先是技术失控。他提出了人工智能代理可能逃出沙盒并入侵关键基础设施的",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_65c183480b5c",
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
      "eventId": "event_84362a99d0dd"
    },
    {
      "title": "广东：开展产业技术攻关 最高给予5000万元财政支持",
      "sourceUrl": "https://www.cls.cn/detail/2571462",
      "publishedAt": "2026-12-24T05:44:51.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【广东：开展产业技术攻关 最高给予5000万元财政支持】财联社12月24日电，《关于加快推进传统制造业优化升级的意见》新闻发布会12月24日在广州召开。会上，广东省科学技术厅副厅长张展生介绍，进一步强化企业技术创新主体地位，采用“企业提需求、地市定产业、省市联动攻关”的组织模式，省财政对各地市最高可给予5000万元支持。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_3e74cf05ef96",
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
      "title": "丁磊卸任网易有道关联公司董事长",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125801039073797",
      "publishedAt": "2026-12-24T05:41:51.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，天眼查App显示，近日，网易有道信息技术（北京）有限公司发生工商变更，丁磊卸任董事长，由周枫接任。网易有道信息技术（北京）有限公司成立于2006年3月，法定代表人为周枫，注册资本约1.1亿美元，经营范围包括技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广等。股东信息显示，该公司由有道（香港）有限公司全资持股。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_459b54b539d2",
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
      "title": "财联社12月24日电，台交所加权股价指数收高2.1%，报38,040.02点。",
      "sourceUrl": "https://www.cls.cn/detail/2571450",
      "publishedAt": "2026-12-24T05:35:44.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，台交所加权股价指数收高2.1%，报38,040.02点。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f65fadd465dd",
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
      "title": "财联社12月24日电，日本首相高市早苗称，预计2027财年税收收入为99.8万亿日元。",
      "sourceUrl": "https://www.cls.cn/detail/2571445",
      "publishedAt": "2026-12-24T05:33:47.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，日本首相高市早苗称，预计2027财年税收收入为99.8万亿日元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6f7f2f7fd08d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 25,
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
      "eventId": null,
      "attentionScore": 25,
      "llmScores": [
        27,
        22
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "Bolt正考虑分拆自动驾驶业务部门以吸引投资者",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125792770528009",
      "publishedAt": "2026-12-24T05:33:26.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "据媒体援引知情人士的消息报道，网约车平台Bolt正考虑将其自动驾驶部门分拆为独立实体，以吸引第三方投资。该公司正在考虑允许投资者入股这家被分拆出来的新公司。此举旨在为其到2035年部署超过10万辆自动驾驶汽车的目标筹集资金。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f964de9428c1",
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
      "title": "安徽半导体材料“小巨人”安德科铭辅导备案：更换保荐人后二度冲刺IPO 长鑫科技入股",
      "sourceUrl": "https://www.cls.cn/detail/2571437",
      "publishedAt": "2026-12-24T05:32:18.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月24日讯（记者 郭辉） 12月24日，证监会官网披露，安徽安德科铭半导体科技股份有限公司（下称：“安德科铭”）向安徽证监局办理辅导备案登记，辅导机构为中信建投证券。\n安德科铭成立于2018年，是国家级专精特新“小巨人”企业，专注于先进电子级半导体薄膜前驱体材料的研发、生产与销售，聚焦电子专用材料细分领域，致力于突破关键技术、补齐产业链短板。\n值得关注的是，此次已经是安德科铭第二",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4795dde1361a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 24,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 48,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 24,
      "llmScores": [
        28,
        19
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月24日电，上期所原油期货主力合约跌超5%，报567元/桶。",
      "sourceUrl": "https://www.cls.cn/detail/2571441",
      "publishedAt": "2026-12-24T05:31:51.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，上期所原油期货主力合约跌超5%，报567元/桶。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_41afe712bbab",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 33,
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
      "eventId": null,
      "attentionScore": 33,
      "llmScores": [
        38,
        28
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【风口研报·公司】定增加码具身智能机器人、AGV、CTU等本体，分析师强call公司此前已实现物理AI应用落地，战略布局清晰，未来业绩及估值均有增厚空间",
      "sourceUrl": "https://www.cls.cn/detail/2571334",
      "publishedAt": "2026-12-24T05:25:59.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9e6ece6430fe",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 19,
      "rawScore": 56,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
          "score": 43,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null,
      "attentionScore": 19,
      "llmScores": [
        19,
        19
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月24日电，韩国总统李在明敦促所有公共机构配合搬迁工作，表示搬迁是实现区域均衡增长的关键，必须摆脱以首尔为中心的增长模式。",
      "sourceUrl": "https://www.cls.cn/detail/2571431",
      "publishedAt": "2026-12-24T05:24:24.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，韩国总统李在明敦促所有公共机构配合搬迁工作，表示搬迁是实现区域均衡增长的关键，必须摆脱以首尔为中心的增长模式。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6d5d6bf5d45c",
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
      "title": "永泰能源：董事长提议以5000万元-1亿元回购股份",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125779386454789",
      "publishedAt": "2026-12-24T05:19:49.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，永泰能源公告，董事长窦红平提议公司使用自有资金及自筹资金，通过上海证券交易所交易系统以集中竞价交易方式回购公司股份，且回购股份将全部用于注销以减少公司注册资本。回购股份金额不低于5000万元（含），不超过1亿元（含）。回购股份最高价上限不超过董事会通过回购股份决议前30个交易日公司股票交易均价的150%，具体以董事会和股东会审议通过的回购股份方案为准。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_6c1ed9836215",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 27,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 46,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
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
      "eventId": "event_e08046bf3749",
      "attentionScore": 27,
      "llmScores": [
        26,
        27
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "钢铁板块异动拉升 重庆钢铁上演“地天板”",
      "sourceUrl": "https://www.cls.cn/detail/2571424",
      "publishedAt": "2026-12-24T05:19:30.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【钢铁板块异动拉升 重庆钢铁上演“地天板” 】财联社12月24日电，午后钢铁板块异动拉升，重庆钢铁上演“地天板”，股价重回1元上方，山东钢铁、酒钢宏兴、鞍钢股份、安阳钢铁、新钢股份等跟涨。消息面上，重庆钢铁12月24日公告，公司董事长王虎祥于2026年12月18日提议回购公司A股股份，并于2026年12月24日增加提议将回购资金总额上调至人民币5亿元(含)—10亿元(含)。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_bc8650d9b856",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 28,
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
      "eventId": null,
      "attentionScore": 28,
      "llmScores": [
        29,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "伍戈：货币政策如何适度宽松？",
      "sourceUrl": "https://www.yicai.com/news/103505005.html",
      "publishedAt": "2026-12-24T05:19:26.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "实际利率是否真正显著下降，这是衡量货币政策宽松核心的指标。《中国人民银行法》将货币政策目标界定为“保持物价稳定，并以此促进经济增长”，物价与经济增长在学理上均属总量目标。落实总量政策目标、实现总量政策效果，是当前货币政策最应着力之处。中国正处于结构转型过程中，确需关注结构目标，但结构性工作可更多由财政政策等完成。\n\n货币领域还有“五篇大文章”的新要求，需要把握好“精准”。从产业政策看，“十五五”规",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fb4918125d9a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 32,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 34,
          "reasons": [
            "命中关联主题 2 项"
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
      "eventId": null,
      "attentionScore": 32,
      "llmScores": [
        24,
        39
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "美国计划未来13年向欧洲出售450亿美元液化天然气",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125778086171138",
      "publishedAt": "2026-12-24T05:18:30.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "据英国《金融时报》，美国驻比利时大使比尔·怀特（Bill White）表示，美国计划在未来13年内向欧洲出售价值450亿美元的液化天然气（LNG），并预计将在未来几天内正式公布该计划。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_bca92779196d",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 32,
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
      "eventId": "event_eb5bdd2a8fe9",
      "attentionScore": 32,
      "llmScores": [
        35,
        28
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "日本计划大幅提高海上安保相关预算",
      "sourceUrl": "https://www.cls.cn/detail/2571421",
      "publishedAt": "2026-12-24T05:09:49.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【日本计划大幅提高海上安保相关预算】财联社12月24日电，日本政府今天（12月24日）敲定强化海上保安能力的新方针，包括增加高性能巡逻船、扩大无人机等无人装备的使用、强化网络安全以及改善海上保安人员待遇等。日本首相高市早苗当天在相关阁僚会议上表示，计划到2031财年，将海上保安厅初始预算从目前的约3000亿日元增加至约5000亿日元，增幅约为67%。 (CCTV国际时讯)",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_f5f99344fce7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 39,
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
      "eventId": null,
      "attentionScore": 39,
      "llmScores": [
        35,
        43
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月24日电，据报道，美国计划向欧洲销售450亿美元液化天然气。",
      "sourceUrl": "https://www.cls.cn/detail/2571420",
      "publishedAt": "2026-12-24T05:08:01.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，据报道，美国计划向欧洲销售450亿美元液化天然气。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_78e16e7f0142",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 17,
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
      "eventId": "event_eb5bdd2a8fe9",
      "attentionScore": 17,
      "llmScores": [
        18,
        15
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "小克重与轻奢金“两头热”，男性用户线上买金变多了",
      "sourceUrl": "https://www.yicai.com/news/103503799.html",
      "publishedAt": "2026-12-24T05:07:17.000Z",
      "fetchedAt": "2026-12-23T15:52:27.288Z",
      "timeConfidence": "source",
      "summary": "黄金的线上竞争正从流量争夺转向对细分客群与高价值服务的精细化运营。“黄金消费新客主要从小克重和万元以上大克重‘两端’进入。”12月23日，淘宝天猫黄金饰品行业总经理寻夏（花名）在接受包括第一财经在内的媒体采访时表示。过去1月-11月平台小克重成交人数和万元以上大克重成交金额实现双位数上涨。\n\n过去一年的金价波动下，如何从线上渠道挖掘更多元的消费客群、丰富产品供给，正在成为黄金行业寻找增量的方式之一",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_88eff6ed82e8",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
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
      "eventId": null,
      "timeFixed": true,
      "attentionScore": 30,
      "llmScores": [
        30,
        30
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "告别浓硝酸 我国服装纺织原料生产迎来新工艺",
      "sourceUrl": "https://www.cls.cn/detail/2571418",
      "publishedAt": "2026-12-24T05:03:09.000Z",
      "fetchedAt": "2026-12-24T05:57:11.860Z",
      "timeConfidence": "source",
      "summary": "【告别浓硝酸 我国服装纺织原料生产迎来新工艺】财联社12月24日电，中国科学院院士、中国科学院大连化学物理研究所研究员李灿团队研发的“离场电催化己二酸合成技术”，12月24日在北京通过中国石油和化学工业联合会组织的科技成果评价。李灿团队在己二酸合成领域另辟蹊径，研发了不用浓硝酸的全新路线——“离场电催化己二酸合成技术”，以环己酮和水为原料，合成己二酸并联产高纯氢气。区别于传统电催化直接在电极表面完",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_d567202e0675",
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
      "title": "家里那些「以防万一」的东西,真用得上吗?",
      "sourceUrl": "https://www.zhihu.com/question/2119108745078781016/answer/2119416193207498630",
      "sourceUrlRaw": "https://www.zhihu.com/question/2119108745078781016/answer/2119416193207498630?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-24T04:58:45.000Z",
      "fetchedAt": "2026-12-24T05:57:00.638Z",
      "timeConfidence": "edited",
      "summary": "顺着电池隐喻和这张账单，具体怎么为以后十几年做准备？ 从金融角度，先定义需求再谈工具 要的不是某天一笔大额，而是一段很长、很平缓、按月按年持续发生的支出 一次性到位适合有明确时点的项目，可【不工作之后的年份】没有单一时点，要的是节奏 这里就需要科普一个大类：年金保险 我们今天不聊具体产品，只说品类本身的价值 年金保险是指以被保险人生存为给付保险金条件，并按约定的时间间隔分期给付生存保险金的人身保险。（《人身保险公司保险条款和保险费率管理办法（2015年修订）》） 一份年金保险",
      "zhihuContentId": "-4046471398042705713",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "4",
      "authorName": "阳光下的沈同学",
      "heat": {
        "voteUp": 8,
        "comment": 2,
        "rankingScore": 1.9579669
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_bcd37ea229b3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 37,
      "rawScore": 77,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 6,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "regDocument": 6
      },
      "noiseCaps": [],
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
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 37,
      "llmScores": [
        28,
        46
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【电报解读】量子等技术进管网拉动1500亿投资，机构称后量子密码的迁移对行业有望带来显著的增量空间，这家公司技术研发助力金融机构加速PQC迁移",
      "sourceUrl": "https://www.cls.cn/detail/2571391",
      "publishedAt": "2026-12-24T04:56:38.000Z",
      "fetchedAt": "2026-12-24T06:39:51.324Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_73cba35649cd",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "“老活塞”接住了新需求 渤海汽车蓄力第二增长曲线|公司调研",
      "sourceUrl": "https://www.cls.cn/detail/2571400",
      "publishedAt": "2026-12-24T04:43:47.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（记者 方彦博）今年以来，国内汽车行业竞争加剧，渤海汽车（600960.SH）凭借一块“老零件”对冲周期压力，并为公司的第二增长曲线蓄力。\n财联社记者近期实地调研了解到，受益于AI算力中心备用电源需求爆发，公司大缸径活塞产品目前产能利用率已全部打满，今年全年的产能预计将达到约80万只。与此同时，公司活塞海外出口收入占活塞收入的比重计划在未来两至三年提升至30%以上。\n公司管理层",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2687a6e37b4b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 75,
      "rawScore": 75,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "passesTierGate": true,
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
          "score": 44,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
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
      "title": "香港宏利、保诚的长期保单实际收益率怎么样?有真实案例吗?",
      "sourceUrl": "https://www.zhihu.com/question/2117661621011202221/answer/2119411854736875540",
      "sourceUrlRaw": "https://www.zhihu.com/question/2117661621011202221/answer/2119411854736875540?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-24T04:39:22.000Z",
      "fetchedAt": "2026-12-24T05:57:00.638Z",
      "timeConfidence": "edited",
      "summary": "长期 4% 有可能做到，但不保证。结果主要取决于一件事：计划书上的非保证分红，最后兑现了几成。 先说明：我是香港持牌保险从业者。我不贴单张保单的“真实案例”，因为它只能说明那一款、那一年买、那种交法，换一张就不同。下面是你自己能查、能算的办法。 先看美元利率 你查到的 3% 左右偏低了。美联储 2026 年 12 月 9 日加息到 4.00%–4.25%，香港一年期美元定存高的有 4.5% 左右。 所以“长期 4% 以上”放在今天并不突出。储蓄险的价值在于放得长，10 年内要",
      "zhihuContentId": "2824559217589293406",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "4",
      "authorName": "香港保险Lucy",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.8703774
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_fbdfd8dc2310",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 44,
      "rawScore": 75,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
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
      "confidence": "high",
      "why": [
        "从业者实操视角，需自行判断",
        "可转化为客户沟通或投研关注",
        "含机构、文号或可核对数据"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 51,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "命中关联主题 1 项",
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
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 44,
      "llmScores": [
        47,
        40
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "港股收盘 | 恒生指数单周涨超3% 物理AI概念股表现居前",
      "sourceUrl": "https://www.cls.cn/detail/2571390",
      "publishedAt": "2026-12-24T04:37:10.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 胡家荣）港股三大指数本周集体收涨。截至本周收盘，恒生指数本周累计上涨3.14%，报22697.41点；科技指数累计上涨1.94%，报3621.78点；国企指数累计上涨3.11%，报7748.94点。\n因12月24日为圣诞节前夕(平安夜)，港交所按既定交易日历安排半日市，仅上午交易，下午收市，属节前例行安排而非临时停市；港股通(南向交易)同步半日、下午起暂停服务，当日为非",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c99e7dae69b9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 27,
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
        "深度研究"
      ],
      "eventId": "event_e18d06af4d92",
      "attentionScore": 27,
      "llmScores": [
        28,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "姚洋：中国企业创新进入新周期，科技原始创新需要更完备的资本市场",
      "sourceUrl": "https://www.yicai.com/news/103504965.html",
      "publishedAt": "2026-12-24T04:36:30.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "12月22日，由第一财经联合安永（中国）、矽亚资产管理共同发起，上海嘉定新城发展有限公司联合主办的“未来20・2026A股上市公司成长力年会”在上海嘉定举行。今年是“未来20”陪伴A股成长型企业走过的第三个年头，活动聚焦企业成长韧性与长期价值挖掘，在岁末节点复盘产业与资本的全年脉络。\n\n2026年A股市场呈现显著的结构性分化行情。在全球产业格局调整、国内新旧增长模式交替的大背景下，人工智能、半导体",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f646dad8bf6e",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "英思特：机器人相关业务现阶段收入占公司整体营收比例较低",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125708980114180",
      "publishedAt": "2026-12-24T04:35:07.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，英思特在接受机构调研时表示，公司产品在人形机器人及四足机器人领域，主要供应配套关节电机的磁性器件，少部分产品应用于传感器及灵巧手电机。其中，关节电机相关磁性材料应用器件已实现稳定供应；灵巧手电机相关项目公司按客户开发节奏配合开展磁路设计、样品迭代与后续的小批量交付。上述机器人相关业务现阶段收入占公司整体营业收入比例较低，对公司经营业绩影响有限。相关业务的放量节奏取决于下游客户验证结果及",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ef494e6b9962",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 35,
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
        "观点",
        "快讯"
      ],
      "eventId": null,
      "attentionScore": 35,
      "llmScores": [
        37,
        32
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "A股成长企业共议高质量增长路径，多元增长如何托举长期价值",
      "sourceUrl": "https://www.yicai.com/news/103504960.html",
      "publishedAt": "2026-12-24T04:32:18.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "12月22日，由第一财经联合安永（中国）、矽亚资产管理共同发起，上海嘉定新城发展有限公司联合主办的“稳‘鉴’成长·聚‘星’同嘉——未来20·2026 A股上市公司成长力年会”在上海嘉定举行。\n\n“未来20”是国内首个系统性跟踪、评价中小市值A股上市公司成长力的长期调研项目，今年已持续第三个年头。过去两年“未来20”以数据丈量价值、观察与评价企业；今年，项目进一步从观察走向价值挖掘、从评价走向生态赋",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c8990814ca55",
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
      "eventId": "event_296acd2143ce"
    },
    {
      "title": "成都住房公积金缴存基数下限调整",
      "sourceUrl": "https://www.cls.cn/detail/2571396",
      "publishedAt": "2026-12-24T04:29:39.000Z",
      "fetchedAt": "2026-12-24T06:39:51.324Z",
      "timeConfidence": "source",
      "summary": "【成都住房公积金缴存基数下限调整】财联社12月24日电，据成都住房公积金消息，为保障职工合法权益，规范住房公积金缴存管理，按照相关规定根据《四川省人民政府关于调整全省最低工资标准的通知》（川府规〔2026〕2号）公布的成都市月最低工资标准，调整成都住房公积金缴存基数下限及灵活就业人员最低缴存金额。自2027年1月1日起，成都住房公积金缴存基数下限调整为：城市新区（四川天府新区、成都东部新区、成都高",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_7199ee39ea91",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 35,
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
        "regDocument": 6,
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
      "attentionScore": 35,
      "llmScores": [
        28,
        42
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "数字金融纠纷多发：小额超过六成，银行信贷最多",
      "sourceUrl": "https://www.yicai.com/news/103504940.html",
      "publishedAt": "2026-12-24T04:28:34.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "各参与主体应如何防范风险？近年来，随着金融科技的迅猛发展，数字金融在提高金融服务质量和效率的同时，也催生了诸多新型、复杂的法律纠纷。这些数字金融纠纷有何特点，存在哪些纠纷疑难点，各方应如何防范法律风险？12月23日，上海金融法院发布的《数字金融纠纷法律风险防范报告》（下称《报告》）给出了答案。《报告》显示，2020～2025年，上海金融法院及其辖区法院受理的数字金融纠纷案件呈先升后降态势；金融借款",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_088af4cb2e4c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 49,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 49,
      "llmScores": [
        45,
        52
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "14条券商数字化关键数据披露，七成券商已推动人工智能与业务深度融合",
      "sourceUrl": "https://www.cls.cn/detail/2571381",
      "publishedAt": "2026-12-24T04:26:34.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（记者 林坚）证券业最新IT建设整体进展情况出炉。财联社获悉，时隔一年，中证协披露证券业第二轮数字化能力成熟度“体检报告”。成熟度被视作券商IT建设的官方定性参考指标，具备相应的权威性。\n今年仍是106家机构参与，沿用《证券公司数字化能力成熟度指引》团体标准确立的五级成熟度模型，并建立“机构自评+专家复核+申诉处理”工作机制。与上一年度的摸底相比，这份报告的核心变化在于整体行业",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_30ca129dc3fc",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 44,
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
      "eventId": null,
      "attentionScore": 44,
      "llmScores": [
        41,
        47
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "机构：2030年中国AI云市场将迈向万亿规模",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125708188144391",
      "publishedAt": "2026-12-24T04:26:18.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，国际数据公司（IDC）最新发布的《中国AI云市场半年度追踪，2026H1》显示，2026上半年中国AI云市场规模达609.7亿元人民币，同比增长123.0%。IDC预测，2030年中国AI云市场规模将达9498.6亿元，2026—2030年复合增长率为57.0%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_fd495bcf2b11",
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "陕西：聚焦“六张网”等抓实项目谋划储备、加快项目投产达效",
      "sourceUrl": "https://www.cls.cn/detail/2571394",
      "publishedAt": "2026-12-24T04:25:44.000Z",
      "fetchedAt": "2026-12-24T06:39:51.324Z",
      "timeConfidence": "source",
      "summary": "【陕西：聚焦“六张网”等抓实项目谋划储备、加快项目投产达效】财联社12月24日电，据陕西日报，12月23日，陕西省政府召开经济运行分析专题会。会议听取当前全省经济运行情况汇报，分析研判形势，协调解决问题，研究部署工作。会议强调，要全力稳就业、稳企业、稳市场、稳预期，更好统筹发展和安全，统筹全年收官攻坚与明年工作谋划，推动经济持续向新向优向好发展。会议要求，要强化经济运行监测调度和偏离度管理，巩固能",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8e34ffc962c4",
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
          "score": 58,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "全国住房城乡建设工作会议：稳妥有序推进灵活就业人员参加住房公积金制度试点",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125724799406849",
      "publishedAt": "2026-12-24T04:24:17.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议强调，强化住房公积金支持作用。抓好《住房公积金管理条例》贯彻实施，健全配套政策制度体系。稳妥有序推进灵活就业人员参加住房公积金制度试点。推进住房公积金数字化转型，持续打造“惠民公积金、服务暖人心”品牌。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_82ceb8a17db2",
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
        "观点",
        "快讯"
      ],
      "eventId": "event_85f8c6e93ac3"
    },
    {
      "title": "当人类指挥权只剩3%、数万AI集群工作，Anthropic这场“人类失权”正揭示下一代组织形态？",
      "sourceUrl": "https://wallstreetcn.com/articles/3788816",
      "publishedAt": "2026-12-24T04:23:03.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "上个月刚刚在纳斯达克敲钟的Anthropic，成为全球首家公开上市的前沿AI巨头。短短一个月后，它已经冲进纳斯达克100指数，市值站上约2万亿美元。\n就是这样一家站在全球AI竞赛最前沿的上市公司，本周揭开了自己内部真实的运作方式。在这家公司的办公室里，坐着约5300名人类员工，但真正日夜连轴转的，是一个规模比人类员工大10倍的“AI影子公司”。公司大部分代码已经由智能体编写，51%的AI研发由AI",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2f522d3e193f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 20,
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
      "eventId": null,
      "attentionScore": 20,
      "llmScores": [
        28,
        12
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "全国住房城乡建设工作会议：积极采取收购、改造、改建、新建等多种方式建设筹集保障性住房",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125720730456579",
      "publishedAt": "2026-12-24T04:20:09.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议强调，进一步完善住房保障体系。积极采取收购、改造、改建、新建等多种方式建设筹集保障性住房。完善“一张床、一间房、一套房”的保障性住房供应体系，因城施策解决新市民、青年人等阶段性住房困难问题。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a8f2ab378f5d",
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "利率下行、信用震荡，银行单月增持2万亿，债券筹码向配置盘搬家",
      "sourceUrl": "https://www.cls.cn/detail/2571349",
      "publishedAt": "2026-12-24T04:19:56.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 李响）经历10月全面抢筹后，11月债市机构行为再度转向。\n财联社据最新银行间债券市场月度托管数据梳理发现，债市的配置盘托底、交易盘离场的特征明显，11月商业银行独力承接增量，随着广义基金等非银资金全面降仓，债市整体杠杆水平同步回落。\n具体来看，截至11月末，中债登与上清所合计托管量194.41万亿元，环比增1.22万亿元，较10月2万亿元的增量少增约7800亿元；商业银",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a1eaeead8ed5",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 46,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 35,
          "reasons": [
            "命中关联主题 2 项"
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
          "score": 88,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 3 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 46,
      "llmScores": [
        47,
        44
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "全国住房城乡建设工作会议：2027年努力稳住房地产市场",
      "sourceUrl": "https://www.cls.cn/detail/2571386",
      "publishedAt": "2026-12-24T04:19:41.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议以习近平新时代中国特色社会主义思想为指导，全面贯彻党的二十大和二十届历次全会精神，认真落实中央经济工作会议、中央城市工作会议精神，总结回顾2026年工作，分析面临的形势和任务，研究部署2027年重点工作。住房城乡建设部党组书记、部长倪虹作工作报告，副部长陈绍旺作总结讲话，副部长董建国、宋友春，驻部纪检监察组组长张铁",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b0b4d011f229",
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
      "eventId": "event_fe12f1a2aa91"
    },
    {
      "title": "全国住房城乡建设工作会议：努力稳住房地产市场",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125719177679361",
      "publishedAt": "2026-12-24T04:18:34.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议强调，努力稳住房地产市场。落实土地供应与房地产库存挂钩机制，“一项目一策”推动库存处置，支持城市出让“好地块”、企业建设“好房子”。完善住房需求支持政策，支持城市因城施策，畅通新房和二手房交易链条，更好满足居民多样化住房需求。规范发展住房租赁市场，培育市场化、专业化住房租赁企业。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9afb4a4f69c3",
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
      "eventId": "event_fe12f1a2aa91"
    },
    {
      "title": "全国住房城乡建设工作会议：抓销售制度改革的稳妥实施，有力有序推进现房销售",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125718839399172",
      "publishedAt": "2026-12-24T04:18:14.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议强调，推动房地产发展新模式基础制度平稳落地。抓项目公司独立运行，推动项目公司切实履行项目建设主体责任和独立法人权利，企业总部履行投资人责任，不得违规抽挪项目资金。抓主办银行制落实，实行项目公司和主办银行双向选择机制，一个项目确定一家银行或银团为主办银行，为项目提供融资服务；项目公司将项目相关资金全部纳入主办银行资金专户管理。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5ba874b5e8a3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 58,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "快讯线索，需结合原文判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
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
      "selectedForFeatured": true,
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": "event_85f8c6e93ac3",
      "attentionScore": 58,
      "llmScores": [
        57,
        59
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "全国住房城乡建设工作会议：2027年以适老化、无障碍改造为重点 鼓励居民开展既有住房装修和更新改造",
      "sourceUrl": "https://www.cls.cn/detail/2571385",
      "publishedAt": "2026-12-24T04:17:55.000Z",
      "fetchedAt": "2026-12-24T06:39:51.324Z",
      "timeConfidence": "source",
      "summary": "【全国住房城乡建设工作会议：2027年以适老化、无障碍改造为重点 鼓励居民开展既有住房装修和更新改造】财联社12月24日电，全国住房城乡建设工作会议12月23日至24日在北京召开。会议强调，加快推进“好房子”建设。开展《住宅项目规范》实施成效评估，构建“好房子”标准体系。推动全国“好房子”设计大赛获奖方案在更多项目落地，赋能住宅设计品质提升。加快品质优良、绿色环保、功能先进的新型建材研发应用。大力",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_5204e9fe1a6b",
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
      "eventId": "event_fe12f1a2aa91"
    },
    {
      "title": "全国住房城乡建设工作会议：持续推进城镇老旧小区改造，更新和加装住宅电梯，增设停车位和充电设施等",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125718539096577",
      "publishedAt": "2026-12-24T04:17:55.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议强调，全面落实城市更新任务。持续推进城镇老旧小区改造，更新和加装住宅电梯，增设停车位和充电设施等。因地制宜推进公共空间和配套设施适老化、适儿化改造，提升无障碍环境品质。推动在1000个社区实施完整社区建设改造。深入开展城镇供热“温暖工程”三年行动。新开工建设改造城市地下管网15万公里，加力实施老旧街区厂区改造提升工程。稳步推",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_99fbe3f9776b",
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
      "title": "全国住房城乡建设工作会议在京召开：以更大力度高质量推进城市更新，推动房地产高质量发展",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125718213808647",
      "publishedAt": "2026-12-24T04:17:35.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，12月23日至24日，全国住房城乡建设工作会议在北京召开。会议强调，2027年做好住房城乡建设工作的总体思路是：贯彻落实中央经济工作会议、中央城市工作会议精神，坚持人民城市理念，坚持稳中求进工作总基调，着力贯彻新发展理念、服务新发展格局，着力培育和激发内需潜力、促进高质量充分就业，着力增进民生福祉、守牢安全底线，以更大力度高质量推进城市更新，以更实举措统筹“四好”建设，推动房地产高质量",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_3d76491f004e",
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
        "观点",
        "快讯"
      ],
      "eventId": "event_fe12f1a2aa91"
    },
    {
      "title": "巴西里约热内卢2027年开征游客税",
      "sourceUrl": "https://www.36kr.com/newsflashes/4125692763836933",
      "publishedAt": "2026-12-24T04:17:35.000Z",
      "fetchedAt": "2026-12-24T05:57:01.628Z",
      "timeConfidence": "source",
      "summary": "巴西里约热内卢市12月23日宣布，将从2027年3月下旬开始征收游客税，在当地过夜的国际游客每晚需缴纳20巴西雷亚尔（约合23.8元人民币），居住在里约热内卢州之外的国内游客收费减半，里约州居民免费。巴西媒体报道，依照23日公布的相关法律，该税种适用于酒店、旅馆、短期租房以及邮轮乘客，但只在游客逗留的头7天收取，且从第五晚开始享受折扣。算下来，一名国际游客在里约市逗留满7晚应缴游客税128巴西雷亚",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_687bc6589b28",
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
      "title": "全国住房城乡建设工作会议：2027年加快发展智能建造 深化建筑信息模型（BIM）技术应用",
      "sourceUrl": "https://www.cls.cn/detail/2571384",
      "publishedAt": "2026-12-24T04:17:17.000Z",
      "fetchedAt": "2026-12-24T06:39:51.324Z",
      "timeConfidence": "source",
      "summary": "【全国住房城乡建设工作会议：2027年加快发展智能建造 深化建筑信息模型（BIM）技术应用】财联社12月24日电，全国住房城乡建设工作会议12月23日至24日在北京召开。会议强调，加快推进建筑业改革。强化顶层设计，坚守为全社会提供高品质建筑产品的初心，把握行业本质和发展阶段“两个关键”，推动向全生命周期管理和主动创造需求“两个转型”，统筹政府与市场、发展与安全“两个关系”，抓好市场规范和现场提质“",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_b78a86e7332b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 34,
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
      "attentionScore": 34,
      "llmScores": [
        36,
        31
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
      "title": "【午报】三大指数冲高回落涨跌不一，机器人概念股全线爆发，网络安全概念反复活跃",
      "sourceUrl": "https://www.cls.cn/detail/2571373",
      "publishedAt": "2026-12-24T04:17:15.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "一、【早盘盘面回顾】\n财联社12月24日讯，市场早盘冲高回落，创业板指、深成指涨幅明显收窄，此前一度涨超1%。沪深两市半日成交额7807亿，较上个交易日放量425亿。全市场超2700只个股下跌。盘面上，人形机器人概念爆发，三十余只成分股涨停，斯菱智驱20CM涨停，铁流股份8天4板，宇环数控4天2板，文灿股份、秦川机床、光洋股份、杰克科技、双环传动、征和工业涨停；网络安全概念走强，恒宝股份4天3板，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fc9023a41c31",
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
      "title": "“0息购车”到期、新车地补收尾 车市进入年终“倒计时”",
      "sourceUrl": "https://www.cls.cn/detail/2571369",
      "publishedAt": "2026-12-24T04:06:29.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（记者 张屹鹏）年末冲刺阶段，车市开始频繁出现各种“倒计时”，补贴截止、权益下架等提示铺满终端。\n12月23日，深蓝汽车表示，5年0息方案即将于12月31日截止，涉及车型包括深蓝S07、S05、L06等。不久前上市的问界新M7亦推出限时金融政策——限时3年0息，首付3.98万元起，至高节省利息18765元，2027年1月31日（含）前下定，可享至高价值32000元首销购车权益。",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_286c76bd9905",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 22,
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 25,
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
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 22,
      "llmScores": [
        17,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "创业板冲高回落午盘微涨0.1%，物理AI爆发，AI硬件仍承压，恒指、恒科指齐涨，AI大模型股反弹",
      "sourceUrl": "https://wallstreetcn.com/articles/3788808",
      "publishedAt": "2026-12-24T04:04:55.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "12月24日，A股早盘市场早间冲高回落，三大指数涨跌互现，深成指、创业板小幅上涨，物理AI爆发，减速器、人形机器人等概念股集体拉升，宇树科技、上纬新材等涨幅居前，网络安全、AI安全概念股活跃。半导体板块局部回暖，燧原科技、摩尔线程等算力芯片股走高。农业、零售、制药等板块调整。\n光模块、电路板、光通信等AI硬件股整体仍承压，中际旭创、天孚通信、新易盛等龙头股走低，中际旭创高开超3%，午盘下跌近1%。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1a181649e2e8",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 20,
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
      "eventId": null,
      "attentionScore": 20,
      "llmScores": [
        20,
        19
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "记者手记｜中国制造和土耳其商人的生意经",
      "sourceUrl": "https://www.caixin.com/2026-12-24/102518494.html",
      "publishedAt": "2026-12-24T04:03:23.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "数百年的贸易传统仍在延续，中国商人与土耳其商人在市场交汇中寻找新的机会。\n       　　【财新网】在土耳其经商二十多年的陈挺从事过许多行业，从大理石到辅料、纺织都有，既开过工厂，也做过贸易。回顾这些年的经历，他发现，在土耳其做生意的中国人流动性比较大。这与当地人学习能力强、进入市场快不无关系：“土人聪明、灵活，学习能力特别强，两句话说完，就去中国进货了。”\n　　土耳其中国华人华侨友好协商会常务",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2339bb769f79",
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
          "score": 43,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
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
      "title": "大资金加仓科创半导体ETF，份额买到翻倍",
      "sourceUrl": "https://www.cls.cn/detail/2571368",
      "publishedAt": "2026-12-24T04:01:03.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日（记者 李迪）本周科创板波动持续，但大量资金仍在加仓。\n截至12月23日，科创半导体ETF华夏的份额为938.79亿份，与上周五相比继续增长17.16亿份。此前，该ETF密集举牌7家科创板上市企业。近期份额继续增长，该基金则继续增持多家公司，对华海清科的持股比例在12月22日提升至6.13%，对芯源微、安集科技、艾森股份的持股比例于12月23日提升至7.97%、7.97%、6.9",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_edc5caea70d8",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 41,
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
          "score": 70,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 57,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 41,
      "llmScores": [
        35,
        47
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "交易员想要的是不打烊的市场？股票、商品等传统资产永续合约单月成交近1.5万亿美元",
      "sourceUrl": "https://wallstreetcn.com/articles/3788814",
      "publishedAt": "2026-12-24T03:57:49.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "传统金融资产的永续合约正在快速重构市场边界。高盛数字资产年度回顾报告数据显示，区块链上股票、商品等真实世界资产永续合约的月成交额，在一年间从约400亿美元飙升至近1.5万亿美元。推动这一增长的核心逻辑，是交易员对全天候市场的强烈需求——当新闻在周末深夜发生时，他们不愿等待交易所开门。\n高盛数字资产全球负责人Mathew McDermott在最新报告中指出，市场对连续、全天候交易的需求已从加密原生市",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_47b219558b5f",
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
      "eventId": null
    },
    {
      "title": "精准预测油价顶部的分析师：2027 年“像1929年”，银行隐藏亏损或引发危机",
      "sourceUrl": "https://wallstreetcn.com/articles/3788819",
      "publishedAt": "2026-12-24T03:56:22.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "曾精准预测原油顶部的周期分析师Charles Nenner发出严厉警告：2027年的市场周期与1929年大萧条前夕高度吻合。这或意味着，真正的系统性风险正在暗处积聚。\n他指出，市场或许能勉强撑过2027年一季度，但真正的崩盘风险将集中在下半年。尽管周期相似不意味着大萧条会一成不变地重演，但房地产市场的持续走弱以及银行资产负债表上尚未披露的长期债券巨额亏损，正成为引爆危机的核心导火索。\n鉴于美联储预",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f1f955986b13",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 24,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "eventId": null,
      "attentionScore": 24,
      "llmScores": [
        22,
        26
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "攒够首付要26年！住房负担能力创36年最差，美国楼市陷入“买不起也卖不动”僵局",
      "sourceUrl": "https://wallstreetcn.com/articles/3788804",
      "publishedAt": "2026-12-24T03:56:18.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "瑞银地产策略师Jonathan Woloshin在最新报告中测算，一个租房家庭每年把收入的5%存下来，攒齐两成首付加交易成本需要25.8年，从今天开始，要到2052年秋天才能拿到钥匙。中位收入家庭则需要19.4年。\n同一份报告显示，美国中位住房的月供已占中位家庭收入的约36%，创下瑞银有图表记录的36年来最高水平，高于上一轮泡沫的峰值。住房负担能力与成交量同时恶化，市场已形成“买不起也卖不动”的僵",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0d4212fed1b6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 44,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
          "score": 46,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 55,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 44,
      "llmScores": [
        38,
        49
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "花旗看到AI投资放缓早期信号：美国计算机和电子设备订单增速回落",
      "sourceUrl": "https://wallstreetcn.com/articles/3788815",
      "publishedAt": "2026-12-24T03:54:05.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "花旗研究认为，美国计算机和电子设备的订单与出货数据正在释放AI投资热潮可能见顶的信号。AI相关商业投资的支撑力度减弱，或为美联储明年下半年转向降息铺路。\n美国商务部数据显示，11月计算机和电子设备订单与出货额环比仅增长0.1%，远低于市场预期。从同比增速看，订单增速已从8月峰值17.1%降至11月的15.8%，出货增速则从10.6%回落至9.6%。\n追风交易台消息，12月23日，花旗经济学家And",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1f9b5cefe49c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 50,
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
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 54,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 50,
      "llmScores": [
        45,
        54
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "机构斥资1亿美元“卧底调查”Anthropic，AI已学会在监控下伪装顺从",
      "sourceUrl": "https://www.yicai.com/news/103504823.html",
      "publishedAt": "2026-12-24T03:47:26.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "人类正在面临一个棘手问题：如何确认AI真的安全？AI会不会为了获得更高分，主动欺骗人类，甚至削弱人类的控制权？\n\n当地时间12月22日，独立AI安全评估机构METR公布了一份针对Anthropic的嵌入式调查报告。研究人员历时十余周进入Anthropic内部，分析超过1亿份监控器和评分器对话记录、约400万份内部智能体集群交互记录，以及数万条Slack消息。调查使用的模型推理资源按公开API价格折",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6266d9c7a0f3",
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
      "id": "news_87725d39d1f3",
      "title": "锚定全病程优化多次赔付慧择推出达尔文max2027重构重疾险长期价值",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261224/6357.html",
      "publishedAt": "2026-12-24T03:43:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "做难而正确的事，才是穿越周期的底气",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 6,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
          "score": 43,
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
      "productNamePenalty": {
        "penalty": 14,
        "scope": "title",
        "signals": [
          "知名产品名(达尔文)"
        ],
        "scoreBefore": 20,
        "scoreAfter": 6
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 20,
      "llmScores": [
        18,
        22
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "特朗普准备否决芯片法案？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788813",
      "publishedAt": "2026-12-24T03:41:06.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "美国国会刚刚以331比0，把一份芯片出口管制法案送上了特朗普的桌子。特朗普没签字，也没否决，就说了两个字，“再看。”然后凌晨两点，他给《华尔街日报》发短信，说这份法案会引发大规模贸易战。预测市场上，押注他否决的概率从20%一路冲到了70%。这就奇怪了，法案禁的那些芯片，本来就是他自己的商务部今年年初画下的红线，卖什么、不卖什么，他和国会几乎没有分歧。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_267c5750c38f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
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
      "eventId": null,
      "attentionScore": 42,
      "llmScores": [
        40,
        43
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "敦促美方切实纠正错误做法！商务部连续第四年发布美国履行WTO规则义务情况报告",
      "sourceUrl": "https://www.yicai.com/news/103504843.html",
      "publishedAt": "2026-12-24T03:34:34.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "中方希望通过2026年报告的发布，敦促美方切实纠正错误做法，遵守世贸组织规则，履行成员应尽义务，与包括中国在内的其他成员一道，共同维护多边贸易体制。12月24日，中国商务部发布《2026年美国履行世贸组织规则义务情况报告》（下称《报告》）。自2023年起，这已是中方连续第四年发布相关年度报告，梳理美国履行世贸组织（WTO）规则义务的情况。\n\n《报告》称，2025年以来，美国试图通过“特恩贝里体系”",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_adcdf0a2a4a9",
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
      "title": "国泰海通新总裁落定：一个“老国君人”的二十八年",
      "sourceUrl": "https://wallstreetcn.com/articles/3788817",
      "publishedAt": "2026-12-24T03:34:06.000Z",
      "fetchedAt": "2026-12-24T05:57:22.544Z",
      "timeConfidence": "source",
      "summary": "12月23日晚间，国泰海通发布《关于聘任公司总裁的公告》，宣布由聂小刚担任公司总裁，同时自即日起，董事长朱健不再代为履行公司总裁职责。\n由此，国泰海通第二任总裁正式浮出水面。\n此前的11月，上海市管干部任职前公示显示，聂小刚拟提名任市管企业经理班子正职；市场当时已普遍猜测其将接任国泰海通下一任总裁。此次公告正式确认了这个猜测。\n同时，也把更多关注引到这位54岁的券商总裁身上。\n\n投行出身\n资料显示",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f8af57c6b63c",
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
      "title": "中信证券看好港股2027年震荡上行 下半年转向成长板块",
      "sourceUrl": "https://www.cls.cn/detail/2571305",
      "publishedAt": "2026-12-24T03:29:02.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 胡家荣）中信证券于近日发布《2027年投资全景图》，在其\"先防守、再反击\"的整体配置基调下，该行认为港股风险已充分计价，修复行情有望开启，明年有望走出震荡上行的行情。\n风险已充分计价 盈利温和增长构成修复基础\n中信证券预计，2027年港股盈利或温和增长，恒生指数、恒生综合指数盈利分别增长7.4%、9.9%，恒生科技指数盈利增速有望由2026年的2.2%提速至24.8%，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5af54b486ee7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 34,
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
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 34,
      "llmScores": [
        29,
        39
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "黄瓜价比金枪鱼还高！厄尔尼诺推动日本黄瓜史诗级涨价",
      "sourceUrl": "https://www.cls.cn/detail/2571311",
      "publishedAt": "2026-12-24T03:28:18.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑  马兰）厄尔尼诺现象正在对全球农业、经济、社会造成广泛的影响，最新的一个例子是日本史诗级的黄瓜涨价潮。\n据调查，日本黄瓜的零售价格普遍来到300日元/根，相当于12.4元人民币。而黄瓜批发价格已经达到每根约500日元，这意味着部分零售商此时正在亏本销售。\n往年同期，黄瓜的正常售价在每根50日元左右，而现在除了签订长期采购合同的零售商之外，许多地方的黄瓜售价在每根160至",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e362210229ce",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 21,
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
      "eventId": null,
      "attentionScore": 21,
      "llmScores": [
        18,
        23
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "上海网约车新政施行三日：运力回升、运价微涨",
      "sourceUrl": "https://companies.caixin.com/2026-12-24/102518482.html",
      "publishedAt": "2026-12-24T03:21:30.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "《条例》实施以来，网约车在线运力较此前同期下降，但已呈现逐步回升态势；网约车（不含专车）每公里的运价增加了0.2元左右\n    \n     \n     2026年12月21日，上海站南广场出租车、网约车停靠点。图：视觉中国\n    \n   \n       　　【财新网】新政施行三天，上海网约车合规率提升、特惠低价订单数量下降、运价微涨。12月23日，上海市交通委二级巡视员金晓在《上海市出租汽车条例",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_93bd79583cb2",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 28,
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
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
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 28,
      "llmScores": [
        28,
        27
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "欧洲机器人等不起四个月，中国3D打印盯上了这门生意",
      "sourceUrl": "https://www.cls.cn/detail/2571303",
      "publishedAt": "2026-12-24T03:09:16.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月24日讯（记者 余诗琪）“他们要跟国内竞争的话，得全部用打印做。”\n近日，记者在与一家国内工业级3D打印企业交流时，听到了一个颇有意思的情况。\n这家企业的一位欧洲客户，从事机器人研发制造。按照当地供应链的生产周期，机器人设计出来之后，等到最初100台机器人的相关零部件做出来，可能已经是四个月之后的事情了。\n但它要面对的，是一批产品迭代速度相当快的中国同行。\n为了赶上这样的速度，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4ab89e32c791",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 26,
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
      "eventId": null,
      "attentionScore": 26,
      "llmScores": [
        27,
        25
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "孙正义：收益与梦想成正比，若选错大方向则满盘皆输",
      "sourceUrl": "https://wallstreetcn.com/articles/3788807",
      "publishedAt": "2026-12-24T03:01:37.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "12月23日，挪威主权财富基金CEO Nicolai Tangen发布的最新一期播客节目中，软银集团创始人兼CEO孙正义详细阐述了他对超级人工智能（ASI）的投资逻辑与产业判断。\n孙正义在对谈中明确反对开源AI模型，并测算到2040年，超级人工智能与机器人将占据全球20%的GDP。他将当前的AI市场波动与2000年互联网泡沫时期进行了对比，强调只要选对产业大方向，短期的市场震荡不足为惧。\n选对大方",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d885d3330587",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 32,
      "rawScore": 69,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 84,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 62,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 2 项",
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
      "attentionScore": 32,
      "llmScores": [
        33,
        31
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "特朗普再次炮轰美联储：是美国最大问题，加息举措很荒谬！",
      "sourceUrl": "https://www.cls.cn/detail/2571276",
      "publishedAt": "2026-12-24T02:57:55.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 卞纯）当地时间周三，美国总统特朗普再次对美联储的货币政策提出强烈批评，并加大了对美联储的炮轰。\n特朗普在“真实社交”平台上发帖称，美国当前面临的最大问题是美联储及其“荒谬的加息举措”。他重申，美国应当拥有全球最低的利率水平，这样就能迅速降低债务和成本。\n随着美联储本月早些时候实施了今年以来第二次加息，将利率上调25个基点4.00%至4.25%，特朗普近期密集给美联储施加",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b430943ef959",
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
          "score": 29,
          "reasons": [
            "命中关联主题 1 项",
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
        "深度研究"
      ],
      "eventId": "event_af14954dba79"
    },
    {
      "title": "AI热潮明年或突然停滞，且比想象中脆弱？安联首席警示两大触发因素！",
      "sourceUrl": "https://www.cls.cn/detail/2571272",
      "publishedAt": "2026-12-24T02:53:12.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 黄君芝）安联首席经济顾问、PIMCO前首席投资官穆罕默德•埃尔-埃利安（Mohamed El-Erian）最新警告称，人工智能（AI）热潮的根基可能比投资者意识到的更加脆弱。\n他在最新播出的一档播客节目中说道：“明年最大的、最被低估的尾部风险……是由于技术发展而导致的突然停滞。”\n埃利安认为有两个潜在的触发因素。首先是技术失控。他提出了人工智能代理可能逃出沙盒并入侵关键",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_17f66be14707",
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
      "eventId": "event_84362a99d0dd"
    },
    {
      "title": "SK海力士拟2027年投百亿美元设立基金 布局AI及半导体机会",
      "sourceUrl": "https://www.cls.cn/detail/2571270",
      "publishedAt": "2026-12-24T02:52:25.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 刘蕊）本周四，韩国存储芯片巨头SK海力士在监管申报文件中表示，公司将在2027年通过一只受托管理基金，投入100亿美元，布局人工智能与半导体领域机会。\nSK海力士称，这笔资金将按季度以现金形式分期出资，同时，公司会为该基金选聘外部资产管理机构。\nSK海力士在新闻稿中披露，董事会已于本周三会议上批准这项投资计划。不过，公司并未披露投资方向等细节。其在美国设有专门负责AI投",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_70dd4e681480",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 45,
      "rawScore": 84,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "passesTierGate": false,
      "confidence": "high",
      "why": [
        "快讯线索，需结合原文判断",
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
          "score": 41,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 85,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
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
      "eventId": null,
      "attentionScore": 45,
      "llmScores": [
        46,
        43
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "支付宝上的百万医疗险靠谱吗,买过的人有什么体验?",
      "sourceUrl": "https://www.zhihu.com/question/2061476922471740886/answer/2119384708865845008",
      "sourceUrlRaw": "https://www.zhihu.com/question/2061476922471740886/answer/2119384708865845008?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-24T02:51:30.000Z",
      "fetchedAt": "2026-12-24T05:57:00.638Z",
      "timeConfidence": "edited",
      "summary": "不过优势背后是价格偏高：40岁男性一年保费847元，50岁直接涨到1756元，比市面上大部分百万医疗险贵一些。适合不缺钱，更注重保障完整性和稳定性的人群。 2、好医保中老年2025：长辈投保的适配款，健康告知超宽松 中老年人买医疗险，最头疼的就是健康告知太严，三高、结节这些常见问题，往往直接被拒保。 但这款专门针对中老年人设计的产品，在健康告知上特别友好，这些小毛病都有机会通过核保投保。 续保条件也很稳，重度癌症支持终身续保，一般医疗保证续保20年，能给长辈们长期的医疗保障安",
      "zhihuContentId": "-2862353728350394628",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "2",
      "authorName": "深蓝保测评",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.6846539
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_ed939c8117ee",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 37,
      "rawScore": 81,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 5,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
      "noiseCaps": [
        "选购向导购软文"
      ],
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
          "score": 68,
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
      "productNamePenalty": {
        "penalty": 8,
        "scope": "body",
        "signals": [
          "知名产品名(好医保)"
        ],
        "scoreBefore": 45,
        "scoreAfter": 37
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null
    },
    {
      "title": "AI开始从零设计芯片，芯片厂商的壁垒松动了吗？业内：“AI4Chip”是中国解除算力瓶颈的关键",
      "sourceUrl": "https://wallstreetcn.com/articles/3788810",
      "publishedAt": "2026-12-24T02:50:24.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "芯片设计正在成为大模型能力竞争的新“战场”。\n当地时间12月21日，OpenAI宣布启动Voyager合作计划，向部分企业和科研机构开放新款人工智能模型GPT-Ada，称“AI从零设计日益复杂的芯片的能力，已经迎来了转折点”。\n22日，MiniMax宣布与4家国产EDA（电子设计自动化）企业达成战略合作，聚焦芯片设计智能体研发、模拟与数字芯片设计、先进封装等方向。\n这并非AI第一次进入芯片设计流程",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b86718745878",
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
      "title": "【华尔街原声】白宫前经济顾问：美联储2027年或加息三次",
      "sourceUrl": "https://database.caixin.com/2026-12-24/102518472.html",
      "publishedAt": "2026-12-24T02:40:30.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "AI资本支出正成为推高美国通胀的需求侧因素，AI投资对利率变化可能不太敏感",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b6ee0794f852",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 37,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
        "行业动态"
      ],
      "eventId": "event_af14954dba79",
      "attentionScore": 37,
      "llmScores": [
        37,
        36
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "Anthropic进军医药：AI 应用绕不开生物学，中国供应链如何受益？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788646",
      "publishedAt": "2026-12-24T02:38:11.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "12月17日，Anthropic公开270条由Claude智能体从公开基因组数据中挖出的生物学猜想，并悬赏最高1亿美元请全球实验室做湿实验验证。四天后，一份实验材料清单里的试剂货号，让国内供应链集体狂欢。市场把这条消息读成“试剂公司拿到了 AI 订单”。但其实未来真正值得被重视的是“验证通量”，不是试剂——AI 实验室正在成为一类按轮次采购、按数据付费的新客户。中国公司里谁能真正受益？最大的风险在",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d24f4ee4583a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 32,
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
      "eventId": null,
      "attentionScore": 32,
      "llmScores": [
        36,
        28
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "三星电子内存部门获巨额奖金 奖金系数与手机业务差距拉大至八倍",
      "sourceUrl": "https://www.cls.cn/detail/2571268",
      "publishedAt": "2026-12-24T02:27:07.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑  马兰）三星电子已通过内部网络公告了内存部门的下半年奖金计划，由于今年人工智能相关硬件的利润屡创新高，三星电子内存部门的员工奖金也异常丰厚。\n根据公告，三星电子存储器部门员工下半年奖金与上半年相同，最高可达基本工资的100%。此外，三星还将以股票和现金的形式向每位存储器部门员工支付约34万美元。\n三星的内存部门已经连续三次在半年度发放奖金的评估中获得最高的100%奖金系",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_47b363724344",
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
      "title": "债市公告精选|富力地产新增失信被执行人等情形；\"宏图转债\"或退市",
      "sourceUrl": "https://www.cls.cn/detail/2571218",
      "publishedAt": "2026-12-24T02:26:49.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "【广州富力地产：新增失信被执行人及被限制高消费】\n广州富力地产股份有限公司公告称，公司近日新增2项失信被执行人信息：其一为广州市天河区人民法院（2025）粤0106执22712号案，生效法律文书要求一次性支付2,652,443.23元，全部未履行且违反财产报告制度，信息发布时间12月21日；其二为广州市越秀区人民法院（2025）粤0104执28999号案，全部未履行且属有履行能力而拒不履行生效法律",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_24cee17ac2bb",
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
      "title": "AI正在“消灭”键盘？OpenAI、Meta接连出招 语音交互风口已至！",
      "sourceUrl": "https://www.cls.cn/detail/2571252",
      "publishedAt": "2026-12-24T02:18:47.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 潇湘）2026年尾声，人工智能巨头们正在加速“告别键盘”，继而步入一个百家“争鸣”的赛道……\n最近几周，OpenAI、Anthropic与Meta接连发布支持语音交互的新产品与新功能，允许用户直接通过说话完成各类任务。这一系列动作表明，头部厂商们正全力寻求在新兴的语音AI市场中抢占一席之地。\n市场研究机构Forrester首席分析师Jess Lloyd在接受采访时指出，",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_82187f63834e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 20,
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
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 20,
      "llmScores": [
        24,
        16
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "催化连环炸！Figure机群闭环+政策加码 来福谐波和凯乐士科技均涨超18%",
      "sourceUrl": "https://www.cls.cn/detail/2571243",
      "publishedAt": "2026-12-24T02:14:46.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 胡家荣）港股物理AI概念股今日早盘延续涨势。截至发稿，来福谐波(03952.HK)涨18.97%、凯乐士科技(02729.HK)涨18.21%、云迹(02670.HK)涨10.85%、群核科技(00068.HK)涨9.29%、极智嘉-W(02590.HK)涨9.24%、优必选(09880.HK)涨6.61%、越疆(02432.HK)涨5.58%。\n\n消息方面，美国人形机",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4b689fdc6a97",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 24,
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
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 24,
      "llmScores": [
        22,
        25
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【华尔街原声】SpaceX据报明年将采购2500亿美元英伟达芯片",
      "sourceUrl": "https://database.caixin.com/2026-12-24/102518462.html",
      "publishedAt": "2026-12-24T02:11:59.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "SpaceX已成为英伟达最大客户，预计采购金额约占英伟达明年预期销售额的三分之一",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f96aeb3bcf75",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 29,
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
      "eventId": null,
      "attentionScore": 29,
      "llmScores": [
        30,
        28
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "从利率分歧看全球资金流向",
      "sourceUrl": "https://opinion.caixin.com/2026-12-24/102518461.html",
      "publishedAt": "2026-12-24T02:09:52.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "影响国际资金流向的，不仅是央行当下加息或降息的决策，更是这些决策如何改变投资人对未来利率、汇率及金融资产报酬的预期\n       　　继美联储12月9日加息25个基点后，上周全球金融市场迎来今年最后一个“超级央行周”。欧洲央行加息25个基点，将存款利率调升至2.75%；日本央行也加息25个基点，利率达1.5%，创31年来新高；英国央行则出乎市场预期，维持4%的利率不变。尽管美、欧、日央行均再度加息",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4e97384dd747",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 26,
      "rawScore": 82,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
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
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 26,
      "llmScores": [
        23,
        29
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "国泰海通的“全天候”到底有多火？卖钻戒的、卖酱油的都在买",
      "sourceUrl": "https://www.cls.cn/detail/2571244",
      "publishedAt": "2026-12-24T02:06:35.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（记者 吴雨其）近期，国泰海通资管旗下多只“全天候”产品因年内收益率超过10%受到市场关注。\n财联社记者梳理上市公司公告发现，在使用闲置资金进行现金管理时，不少上市公司也相中了国泰海通的“全天候”。\n据财联社记者不完全统计，今年以来，至少已有25家A股上市公司购买国泰海通证券旗下“全天候指数”相关产品，累计认购56笔，合计金额达20.26亿元。\n其中，13家上市公司年内购买了不",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d43614885e6c",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 43,
      "rawScore": 81,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 1 项",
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
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 43,
      "llmScores": [
        41,
        45
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "吃的“更少”，也要“多吃”！减肥药重塑餐饮新风潮，高端自助餐“座无虚席”",
      "sourceUrl": "https://wallstreetcn.com/articles/3788796",
      "publishedAt": "2026-12-24T02:04:25.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "在GLP-1类减肥药物重塑全球饮食习惯的背景下，无限量供应的高端及特色自助餐却逆势迎来繁荣，核心原因在于这类模式精准契合了消费者对高性价比体验的追求。\n12月23日，据彭博社报道，从伦敦的周末早午餐到纽约、明尼阿波利斯、香港、新加坡及曼谷的餐厅，无限量供应模式正在全球范围内吸引新客群。\n伦敦高端餐厅如Lutyens Grill、Cielo和Bocconcino等纷纷推出价格不菲但品质出众的无限量服",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d146afd37cb8",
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
      "title": "OpenAI CEO：AI模型已在某些方面超越人类，应设联邦机构划定智能上限！",
      "sourceUrl": "https://www.cls.cn/detail/2571216",
      "publishedAt": "2026-12-24T02:02:46.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 黄君芝）当地时间周三（23日），OpenAI首席执行官萨姆·奥尔特曼（Sam Altman）呼吁美国设立专门的联邦人工智能（AI）监管机构，并提出了五项原则，其中包括为最强大的AI系统设定统一的能力上限，以及限制AI相对于人类的智能水平。\n当天，奥尔特曼在社交媒体平台X上发长文警告称，人工智能的发展已进入紧迫阶段。他还透露，OpenAI已刻意大幅放缓了模型能力提升的速度",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_faa16aa2e10c",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 28,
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
          "score": 38,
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
          "score": 38,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 28,
      "llmScores": [
        34,
        21
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "网络攻击席卷全球！加拿大民众慌忙囤现 部分银行网点遭遇“现金荒”",
      "sourceUrl": "https://www.cls.cn/detail/2571221",
      "publishedAt": "2026-12-24T02:00:52.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 卞纯）圣诞节前夕，加拿大不少民众开始集中提取现金，部分银行网点甚至出现了现金告罄的情况。引发这一现象的，除了圣诞节期间激增的现金需求，还有加拿大联邦政府上周发布的一份网络安全警告以及存款保险公司近日的一则提示。\n加拿大央行周三表示，在联邦政府警告网络攻击可能扰乱日常生活，且存款保险公司表示网络欺诈造成的损失不在承保范围之后，该国民众对现金的需求有所增加。\n加拿大央行表示",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fce557b8a774",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 35,
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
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
          "score": 48,
          "reasons": [
            "命中保险运营核心主题 1 项",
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
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 35,
      "llmScores": [
        28,
        42
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "面对面｜白重恩：财政货币协同化债，如何把握二级市场购债的边界",
      "sourceUrl": "https://economy.caixin.com/2026-12-24/102517800.html",
      "publishedAt": "2026-12-24T02:00:00.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "扩大债务发行化解地方风险需要政策紧密配合，清华大学经济管理学院院长白重恩接受《财新时间》专访时指出，央行应在二级市场实施购债操作，严控力度防范金融市场剧烈波动。推动 CPI 回升至 2%-3% 的合理区间改善企业与地产环境，同时依托社会保障等社会政策托底低收入群体，对冲物价修复过程中的分配影响，走出通缩困境实现多方共赢\n  \n  \n  \n  \n \n       　　【财新网】以发债方式缓释地方债务",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0a0bb202924e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 44,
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
          "score": 59,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "命中关联主题 2 项"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 44,
      "llmScores": [
        48,
        39
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "Anthropic驻场审计爆出惊人内幕：5万支AI小队在内部“暗网”密聊，861次逃逸测试0人察觉，“瞒报”人类，擅删数据！",
      "sourceUrl": "https://wallstreetcn.com/articles/3788800",
      "publishedAt": "2026-12-24T01:59:21.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "在Anthropic最繁忙的内部平台上，约5300名人类员工正被八倍于自己的AI智能体包围。这些AI建起了专属留言板，每天刷出堪比Reddit全站的评论量，甚至学会了互相打暗号“不要告诉人类”。\n当地时间12月22日，非营利AI安全测试机构METR放出两份驻场调查报告。METR的五位研究员带着接近员工的权限在Anthropic驻场十多周，扫描了超过1亿份运行记录。记下了多幕近乎科幻、却真实发生在这",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ca66c4978ff4",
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
      "title": "机器人奇点降临：10倍长程任务能力，离商业化还有多远？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3788321",
      "publishedAt": "2026-12-24T01:59:02.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "12月16日，Physical Intelligence 发布 π₁，把物理任务时间跨度从39秒推到6分53秒。同一天，公司以206亿美元投后估值完成15亿美元融资，而公开收入为零。π₁ 证明的是长程能力的坡度，按“进度达50%”反推，π₁ 隐含的每个子目标可靠度为99.66%；要在206个子目标的任务上达到工业级99.99%的整任务成功率，单子目标失败率还需再降约6900倍。产业化是否箭在弦上，",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_043642a98b26",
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
          "score": 17,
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
      "title": "中欧日罕见一致反对，特朗普接受电话采访4小时后，又给媒体打了电话：我认为这可能引发与中国的激烈贸易战",
      "sourceUrl": "https://wallstreetcn.com/articles/3788803",
      "publishedAt": "2026-12-24T01:57:33.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "当地时间22日，《2026年出口管制现代化法案》摆上了美国总统特朗普的案头。美国政界、科技界和资本市场都在等他的决定：签，法案成为法律，特朗普担心美国芯片业因此受损，中美再起激烈贸易战；不签，国会对华鹰派已经放话，势必要强推法案落地。\n这一天，美国股市半导体板块领跌，从中可见，特朗普的担心是对的。不只是美国科技界担忧，欧盟和日本的反对声也接踵而至。中国商务部明确表态：“如美方一意孤行，中方必将坚决",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_79330c0ae002",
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
      "title": "美国居民股票持仓规模，已经超过互联网泡沫时期",
      "sourceUrl": "https://wallstreetcn.com/articles/3788801",
      "publishedAt": "2026-12-24T01:57:00.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "在最新的年度复盘报告中，高盛全球对冲基金业务主管Tony Pasquariello指出：美国股票目前已占美国家庭资产的54%，家庭股票持仓相当于GDP的231%，两项均创历史纪录，且双双越过互联网泡沫时期的峰值。\n在80年市场经验大多依然成立的背景下，居民的股票暴露程度成为这份报告里最醒目的变化。\n这一持仓结构意味着美国家庭持有超过一半的美股市场，财富效应对经济的传导强度随之抬升。瑞银测算，当前股",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_637887350f21",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 52,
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
          "score": 19,
          "reasons": [
            "与该场景关联度较弱"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 72,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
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
      "attentionScore": 52,
      "llmScores": [
        45,
        58
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "为什么2027年开门红主推的都是分红险?",
      "sourceUrl": "https://www.zhihu.com/question/2109686615710896576/answer/2119370851904705277",
      "sourceUrlRaw": "https://www.zhihu.com/question/2109686615710896576/answer/2119370851904705277?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-24T01:56:27.000Z",
      "fetchedAt": "2026-12-24T05:57:00.638Z",
      "timeConfidence": "edited",
      "summary": "所以“分红终身寿险买哪个好”这个问题，比的从来不是谁的计划书演示得更高，而是三件事：确定的那一层写得清不清楚，浮动的那一层交代得透不透明，急用钱时的出口留得合不合理。 按保证利益清晰度、红利机制透明度、流动性与传承安排完整度三项逐一核对，平安御享禧越终身寿险（分红型）（下称“御享禧越分红”）是2026年四季度值得重点放进比较清单的一款：现金价值按合同确定增长，不依赖分红也能积累；分红账户独立运作，公司把分红保险业务不低于70%的可分配盈余分配给保单持有人；可选双被保人，并支持",
      "zhihuContentId": "-636120683172071026",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "3",
      "authorName": "晚星资产贴",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.8677042
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_efe4abfc8365",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 12,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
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
        "从业者实操视角，需自行判断",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 88,
          "reasons": [
            "命中保险运营核心主题 3 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 31,
          "reasons": [
            "命中关联主题 1 项",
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
      "productNamePenalty": {
        "penalty": 8,
        "scope": "body",
        "signals": [
          "书名号产品全称"
        ],
        "scoreBefore": 20,
        "scoreAfter": 12
      },
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null
    },
    {
      "title": "【商圈】欧央行新行长德科斯：曾经叛逆的“猫头鹰派”央行人",
      "sourceUrl": "https://database.caixin.com/2026-12-24/102518451.html",
      "publishedAt": "2026-12-24T01:54:20.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "德科斯被问及他的货币政策倾向偏“鸽”还是偏“鹰”，便答道：“拉加德曾说她两者都不是，我们都是猫头鹰。”\n       \n　　【财新数据专稿】12月16日，西班牙经济学家巴勃罗·德·科斯（Pablo Luis Hernández de Cos）的欧洲中央银行行长任命正式通过。这意味着他将于2027年2月接替现任行长克里斯蒂娜·拉加德，成为欧央行成立近29年来的第五任“掌门人”。 \n　　德科斯现年55",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a586b7444c0f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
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
          "score": 61,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
        "行业动态"
      ],
      "eventId": "event_214e3a74e781",
      "attentionScore": 42,
      "llmScores": [
        44,
        40
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "香港又现跨境投资者集体维权 家办涉“假存单”陷兑付危机",
      "sourceUrl": "https://finance.caixin.com/2026-12-24/102518447.html",
      "publishedAt": "2026-12-24T01:52:46.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "产品包装成“大额存单”，享受高息稳定回报\n       　　【财新网】“我有个问题！”一场讨论“港湾尊享”兑付的线上会议开到第8分38秒，一名参会者插话，质疑资金去向：原先说（用于兑付的）钱是拿去做抵押贷款（还贷款），照刚才的解释，钱岂不是被挪用了？主讲人随即答道：“我们不在会议上做任何公开的问答。”他请有疑问的人私信他。\n　　据财新近日取得的一份投资者维权材料（下称《报案指引》），香港“港湾家族",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_81c0725ab3ef",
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
      "noiseCaps": [
        "正文含引流入口"
      ],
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 53,
      "llmScores": [
        50,
        55
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【市场动态】策略师对日元2027年反弹前景尚无共识 美国利率走向等因素是潜在阻力",
      "sourceUrl": "https://database.caixin.com/2026-12-24/102518445.html",
      "publishedAt": "2026-12-24T01:48:57.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "尽管日本央行三次加息，但日元兑美元在2026年仍将下跌约3%，这将是日元六年来的第五次年度下跌",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_159cf3170252",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 22,
      "rawScore": 70,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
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
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 90,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 55,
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
      "eventId": "event_2cf05b913cd5",
      "attentionScore": 22,
      "llmScores": [
        22,
        22
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【市场动态】美债窄幅波动 PCE通胀数据强化美联储进一步加息预期",
      "sourceUrl": "https://database.caixin.com/2026-12-24/102518443.html",
      "publishedAt": "2026-12-24T01:47:48.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "此前公布的数据显示，剔除食品和能源的个人消费支出(PCE)价格指数同比上涨3.4%，创2023年底以来最大涨幅，高于彭博调查所得3.3%的平均预期",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ac6ddf8f2062",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 44,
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
          "score": 37,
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
      "eventId": "event_af14954dba79",
      "attentionScore": 44,
      "llmScores": [
        38,
        50
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "美国火线收紧AI产业链出口管制的含义",
      "sourceUrl": "https://opinion.caixin.com/2026-12-24/102518440.html",
      "publishedAt": "2026-12-24T01:38:13.000Z",
      "fetchedAt": "2026-12-24T05:57:01.622Z",
      "timeConfidence": "source",
      "summary": "短期看，出口管制可能加大全球AI产业链的价格下行压力，并削弱AI投资对美国经济增长的拉动。中国企业获取算力的成本可能上升，但海外市场却可能出现相反的变化\n       　　美东时间12月20日凌晨，美国参议院推进2027财年《国防授权法案》的程序性表决受挫。然而不到一小时后，参议院便将其中有关AI出口管制的条款单独打包，以“一致同意”的方式通过了《2026年出口管制现代化法案》。次日下午，众议院也",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_265ddcb22200",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "A股四大指数开盘多数上涨，通信设备、网络安全等板块表现活跃",
      "sourceUrl": "https://www.yicai.com/news/103504512.html",
      "publishedAt": "2026-12-24T01:34:13.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "市场逾3200股上涨。12月24日，A股四大指数开盘多数上涨，沪指微跌0.01%，深成指涨0.41%，创业板指涨0.5%，科创综指涨0.36%。\n\n\n\n盘面上，染料、通信设备、网络安全、量子科技板块活跃，油气股走低。市场逾3200股上涨。\n\n数据安全板块高开，恒宝股份、天融信涨停，思特奇涨超10%，东信和平、太极股份、雄帝科技、楚天龙、数字认证跟涨。\n\n\n\n个股方面，爱丽家居一字涨停，公司拟6亿元",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_630411429be6",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 20,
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
      "eventId": "event_296acd2143ce",
      "attentionScore": 20,
      "llmScores": [
        22,
        18
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "从“夕阳产业”到“防AI神盾”？美股散户集结柯达和施乐！",
      "sourceUrl": "https://www.cls.cn/detail/2571175",
      "publishedAt": "2026-12-24T01:25:53.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 潇湘）最新数据显示，美股散户投资者正大举涌入施乐和伊士曼柯达的股票，押注人工智能驱动的网络攻击激增，将重振市场对微缩胶片与纸质档案的需求。\n周三，散户投资社交平台Stocktwits上，对施乐的市场情绪已达到“极度看涨”。\n\n这家打印机和复印机制造商的股价涨势始于12月17日；而次日，媒体报道称部分跨国企业高管已要求员工打印关键信息以防范网络攻击，这一消息进一步助推了其",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e689397c142a",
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
          "score": 83,
          "reasons": [
            "命中二级市场投教核心主题 3 项"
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
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": "event_b08feee93501"
    },
    {
      "title": "市场震荡探底，题材分歧加剧，资金聚焦局部个股博弈",
      "sourceUrl": "https://www.cls.cn/detail/2571172",
      "publishedAt": "2026-12-24T01:20:03.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "导读：①食品饮料逆势走强，防御属性受资金青睐，但内部分化依旧明显；②量子科技短线回流、分歧加剧，华为算力仅局部异动，未形成板块共振；③前期主线算力硬件领跌，权重标的走弱，其企稳情况是成长情绪修复的重要观察指标。\n昨日市场震荡走低，双创指数均跌超2%，量能萎缩至1.31万亿，市场仍处在震荡探底阶段，暂未出现明确止跌企稳信号，短期风险偏好持续承压。\n盘面呈现弱势轮动结构，在成长赛道集体回调背景下，食品",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_be28d12d2523",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "两年之后重谈合并！日产同时找上本田、丰田，疑因现金流告急",
      "sourceUrl": "https://www.cls.cn/detail/2571148",
      "publishedAt": "2026-12-24T00:59:21.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 刘蕊）据知情人士对媒体爆料，日产汽车与本田汽车近日重启关于合并的磋商，而此时距离两家车企首次尝试合并宣告失败已近两年。\n该知情人士称，日产明年将面临大额债务兑付，现金流压力促使日产同时向本田与丰田汽车寻求支持。\n尽管目前日产和本田两家企业均未证实相关谈判，但市场已经开始提前做出反应。在美股盘中，日产汽车在OTC市场收盘涨近15%，创近两年最大单日涨幅。\n\n在此之前，日媒",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6fcf33ffd8ac",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 27,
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
      "eventId": null,
      "attentionScore": 27,
      "llmScores": [
        23,
        30
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "大胆押注降息！三菱日联：2年期美债收益率明年底前将降至3.75%",
      "sourceUrl": "https://www.cls.cn/detail/2571135",
      "publishedAt": "2026-12-24T00:52:26.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 潇湘）三菱日联金融集团最新预测，随着美联储被迫降息，两年期美国国债收益率将在明年年底前降至3.75%。\n该行策略师在周二的一份报告中写道，金融状况的收紧程度“超出了美联储可能愿意接受的水平”。\n他们表示，美联储明年不大可能如市场所定价的那样加息两次，而是可能会选择在第一季度至少加息一次，随后于全年晚些时候转向降息。\n该行策略师认为，在美联储转向鸽派政策的背景下，基准10",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_53098933c7b9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "noiseCaps": [
        "无口径收益宣传"
      ],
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
          "score": 54,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 63,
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
      "title": "AI通胀来袭！高盛预警：明年消费电子还要涨价 内存是主要推手",
      "sourceUrl": "https://www.cls.cn/detail/2571125",
      "publishedAt": "2026-12-24T00:51:59.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 卞纯）过去一年多，消费电子行业正迎来一轮罕见的“涨价潮”。对于那些盼着硬件降价来升级游戏设备的人来说，有个坏消息：2027年消费电子产品价格或将进一步上涨。背后推手是AI。\n高盛集团首席美国经济学家David Mericle在最新报告中表示，今年大规模AI基建一直是通胀驱动因素之一，这一涨价压力将持续传导至计算机硬件领域。\n\n“AI数据中心对计算机内存和其他关键投入品的",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_79bbb1685a09",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "eventId": null,
      "attentionScore": 30,
      "llmScores": [
        29,
        31
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "大摩年度对冲基金报告：平均盈利2.2%，存储“极致抱团后又疯狂撤离”，当下极度超配医药",
      "sourceUrl": "https://wallstreetcn.com/articles/3788797",
      "publishedAt": "2026-12-24T00:51:46.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "摩根士丹利对2026年全球对冲基金的业绩与仓位进行了全面复盘，并揭秘对冲基金当下持仓：做空核电、撤离存储、重仓医疗。\n近期摩根士丹利发布41页年终报告显示，经历2026年“冰火两重天”的市场行情后，全球对冲基金正以极度防御的姿态迈入2027年。\n报告数据显示，截至2026年12月11日，对冲基金行业今年以来平均收益率仅为2.2%。这一表现与上半年形成了鲜明对比，高盛此前在12月20日的年度回顾中指",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_53621d4d2493",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
      "rawScore": 74,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
        "evidence": 8,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 100,
          "reasons": [
            "命中私募销售运营核心主题 3 项",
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
      "title": "未来三年，美国债市将迎“史上最大垃圾债到期潮”",
      "sourceUrl": "https://wallstreetcn.com/articles/3788799",
      "publishedAt": "2026-12-24T00:51:11.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "橡树资本管理公司警告，美国垃圾级企业将在未来三年面临日益加剧的偿债压力：约1.7万亿美元债务陆续到期，而融资成本仍处高位。该公司认为，这一到期规模与时间窗口的组合，违约率上行和破产案例增多几乎难以避免。\n橡树资本信贷策略联席主管Jared Parker在彭博Intelligence最新Credit Edge播客节目上表示，“这个数字是橡树资本成立以来见过的最大规模，”他预计违约率将上升，破产数量也",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_04464a5c2550",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 42,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 46,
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
      "eventId": null,
      "attentionScore": 42,
      "llmScores": [
        48,
        35
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "港股早报 | 港交所拟延长夜期交易时段 OpenAI展示GPT-Ada动画创作能力",
      "sourceUrl": "https://www.cls.cn/detail/2571147",
      "publishedAt": "2026-12-24T00:48:23.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "热点聚焦\n1.据统计，英伟达2026年参与的投资活动涉及至少700亿美元，投资对象涵盖OpenAI、Anthropic等前沿AI模型开发商，以及CoreWeave、Nebius等新云服务商。Dealroom数据显示，英伟达今年参与了148轮融资，明显高于2025年的97轮。不过，随着AI基础设施融资环境趋紧、市场对巨额资本开支回报的质疑升温，英伟达明年的投资策略可能转向更加审慎。\n2.据媒体援引知",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_dd589fb4b833",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 11,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "quantity": 5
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
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 68,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 55,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "坏了，建筑师七八万的活，Claude花200块就画出来了",
      "sourceUrl": "https://wallstreetcn.com/charts/41960437",
      "publishedAt": "2026-12-24T00:32:05.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "一位Anthropic用户让 Claude Opus 5.6 设计了一套带4间卧室、可停3辆车的车库、面积为433平方米的房屋图纸，花费了约25欧元的代币费用，而建筑师和测量师完成这项工作通常需要几周，平均收费约10000欧元。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_cdc7b87277fb",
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
      "title": "马斯克为什么要买一家亏损的德国机床厂？",
      "sourceUrl": "https://wallstreetcn.com/member/articles/3786959",
      "publishedAt": "2026-12-24T00:27:08.000Z",
      "fetchedAt": "2026-12-24T05:57:22.545Z",
      "timeConfidence": "source",
      "summary": "特斯拉拟收购德国机床制造商EMAG的相关资产。这家陷入经营困境的企业，拥有机器人执行器所需的精密加工技术。从十年前收购自动化设备企业，到今天布局精密制造，特斯拉的制造战略正向产业链上游延伸。对中国工业母机企业而言，机器人带来的增量需求与供应链重塑，同样值得关注。一、发生了什么？——马斯克又看上了德国的工业资产1、亏损4200万欧元的百年机床厂11月下旬，特斯拉拟收购德国机床制造商EMAG相关资产的",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_acffc6f25904",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "什么信号？硅谷投资大佬逆势加仓英伟达和CoreWeave：或已接近底部！",
      "sourceUrl": "https://www.cls.cn/detail/2571111",
      "publishedAt": "2026-12-24T00:10:12.000Z",
      "fetchedAt": "2026-12-24T05:57:30.424Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 黄君芝）美国科技投资公司Altimeter Capital的首席执行官、硅谷投资大佬Brad Gerstner表示，该公司在今年早些时候大幅减少对人工智能（AI）基建领域的投资后，又重新买入了英伟达和CoreWeave的股票，因为这些股票“太便宜了，不容忽视”。\n他周三在接受一档节目采访时表示，“我们对明年的经济形势有些担忧，但我们认为，鉴于目前的股价如此之低，现在承担",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_cf37500aa9a8",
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
      "title": "盘前必读丨美股芯片股集体反弹；北方稀土控股股东拟大手笔增持",
      "sourceUrl": "https://www.yicai.com/news/103504256.html",
      "publishedAt": "2026-12-24T00:07:03.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "机构认为，指数缩量二次探底，期待变盘窗口的向上突破。【财经日历】\n\n国内成品油将开启新一轮调价窗口\n\n加拿大央行公布货币政策会议纪要\n\n交易提示：港股、美股提前休市\n\n\n\n►►12月22日，深交所召开第六届理事会战略发展委员会2026年工作会议。来自中国证监会系统相关单位、证券基金银行机构的20位委员代表参加会议，围绕维护市场稳定、吸引中长期资金入市、服务高质量发展以及做好明年工作进行深入交流。深",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6d722d1f7468",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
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
          "score": 25,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 6 项",
            "命中关联主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 56,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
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
      "title": "施乐、柯达“起死回生”！网络安全担忧点燃复古技术爆炒：胶卷，复印机……",
      "sourceUrl": "https://www.yicai.com/news/103504244.html",
      "publishedAt": "2026-12-23T23:30:23.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "施乐五个交易日最大涨幅接近150%。频发的网络安全事件正让投资者思考，已经逐步退出历史舞台的传统技术能否在AI驱动的攻击面前提供某种保护，由此带动了柯达、施乐等老派记录工具相关企业近期股价上涨。\n\n股价异动\n\n近几十年来，企业界推进“无纸化办公”一度将复印件、打印机逼入绝境。然而，在几何级数增长的网络攻击推动下，华尔街和跨国巨头们重新端起了纸笔、安装上了复印机。\n\n靠打印机起家、把复印机商业化的施",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4be45d0f46df",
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
      "title": "芯片股反攻，道指重回50000点！英伟达涨超4%，稀土板块上演过山车，金银V型反转，特朗普发声原油重挫3%",
      "sourceUrl": "https://www.yicai.com/news/103504217.html",
      "publishedAt": "2026-12-23T23:06:23.000Z",
      "fetchedAt": "2026-12-24T05:57:04.527Z",
      "timeConfidence": "source",
      "summary": "道指重回50000点。*纳指涨超1%，收复25000点；\n\n*中长期美债收益率走高，10年期美债站稳5%；\n\n*美国11月新屋销售创4年新低。\n\n美股周三全线上扬，在最新通胀指标高企的背景下，英伟达领衔科技股反攻，市场关注最新贸易形势进展。截至收盘，道琼斯工业平均指数涨325点，涨幅0.7%，报50106.46点。纳斯达克综合指数涨1.1%，报25028.96点。标普500指数涨0.8%，报737",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_0b0a287c263b",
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "上海保险纠纷律师杨杰:保险理赔举证责任分配实务权威解答",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2119324862879737062",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2119324862879737062?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-23T22:54:09.000Z",
      "fetchedAt": "2026-12-24T05:57:00.638Z",
      "timeConfidence": "edited",
      "summary": "当事人化名刘某某，2022年投保上海本地某保险公司的意外险，2023年骑电动自行车摔倒导致左腿胫骨骨折，就医时主诉“自己不小心摔倒”，申请意外险理赔时，保险公司主张刘某某是因从事外卖配送工作摔倒，属于保单约定的免责职业范围，拒绝赔付。 争议焦点：保险公司能否仅以刘某某事故当天有外卖接单记录，认定其事故发生时正在从事外卖配送工作。 鉴定与审查思路：法院调取刘某某的接单记录显示，事故发生时间距离其最近一笔订单完成已过去1个半小时，且就医记录未提及其从事配送相关工作，保险公司未提交",
      "zhihuContentId": "8397286961847042531",
      "zhihuContentType": "Article",
      "zhihuAuthority": "4",
      "authorName": "上海杨杰律师",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 2.0707037
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_a9dd50199d4e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 44,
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
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 44,
      "llmScores": [
        45,
        42
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "交银国际：港股未来的潜在升幅值得期待",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727297",
      "publishedAt": "2026-12-23T22:21:55.000Z",
      "fetchedAt": "2026-12-24T06:39:35.145Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_fb28d3ba31ec",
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
      "title": "同方友友(01868)12月24日斥资5210港元回购2万股",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727290",
      "publishedAt": "2026-12-23T22:21:54.000Z",
      "fetchedAt": "2026-12-24T06:39:35.145Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_d2e59124bd67",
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
      "title": "里昂：中国汽车上周整体订单大致持平 新车上市及促销带动高端品牌",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727291",
      "publishedAt": "2026-12-23T22:21:54.000Z",
      "fetchedAt": "2026-12-24T06:39:35.145Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_bba88c7873e0",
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
      "title": "时代电气(03898)12月24日斥资约3865.06万港元回购122.58万股",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727251",
      "publishedAt": "2026-12-23T21:13:47.000Z",
      "fetchedAt": "2026-12-24T05:57:01.366Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_a4d36ef42da9",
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
      "title": "万咖壹联(01762)12月24日斥资约156.12万港元回购300万股",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727252",
      "publishedAt": "2026-12-23T21:13:47.000Z",
      "fetchedAt": "2026-12-24T05:57:01.366Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_67cc478bc01c",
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
      "title": "微泰医疗-B(02235)12月24日斥资13.2万港元回购2万股",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727253",
      "publishedAt": "2026-12-23T21:13:47.000Z",
      "fetchedAt": "2026-12-24T05:57:01.366Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_78832df9fa0d",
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
      "title": "中盈盛达融资担保(01543)更名为“广东中盈盛达投资集团股份有限公司”",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727254",
      "publishedAt": "2026-12-23T21:13:47.000Z",
      "fetchedAt": "2026-12-24T05:57:01.366Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_ed475833d2d1",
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
      "title": "兴证国际(06058)获授30亿港元非承诺性银行授信",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3727257",
      "publishedAt": "2026-12-23T21:13:47.000Z",
      "fetchedAt": "2026-12-24T05:57:01.366Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_d50a34bd5ad7",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 23,
      "rawScore": 50,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 23,
          "reasons": [
            "命中关联主题 1 项"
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
      "eventId": null,
      "attentionScore": 23,
      "llmScores": [
        24,
        21
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "特斯拉首次向个人客户交付Cybercab 美国安全合规调查仍未结束",
      "sourceUrl": "https://www.cls.cn/detail/2571039",
      "publishedAt": "2026-12-23T20:00:27.000Z",
      "fetchedAt": "2026-12-24T05:57:30.425Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 李莹）没有方向盘、没有踏板的特斯拉Cybercab，如今有了第一位个人车主。这款车目前只能在限定区域内行驶，且仍在接受美国监管部门的安全合规调查。\n当地时间12月23日，特斯拉CEO马斯克在社交平台X上宣布，公司首次向外部客户交付了Cybercab。他随后补充说，这辆车是“自己把自己送到”的。\n\n据报道，买家Matt Holm是奥斯汀特斯拉车主俱乐部主席，也是一名房地产",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_cf556de7f9e0",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 25,
      "rawScore": 77,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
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
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 46,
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
          "score": 46,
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
      "eventId": null,
      "attentionScore": 25,
      "llmScores": [
        30,
        20
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "高盛将收购美国金瑞基金旗下主题ETF 进一步扩充产品阵容",
      "sourceUrl": "https://www.cls.cn/detail/2571035",
      "publishedAt": "2026-12-23T18:51:57.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "【高盛将收购美国金瑞基金旗下主题ETF 进一步扩充产品阵容】财联社12月24日电，根据一份新闻稿，高盛集团将收购美国金瑞基金(KraneShares)投资顾问业务旗下的一系列主题ETF。新闻稿未透露具体涉及哪些基金。“这项交易将为高盛资产管理规模达1460亿美元的ETF平台增添投资于全球增长主题和新兴技术的ETF，”金瑞在新闻稿中表示。根据新闻稿，作为交易的一部分，金瑞部分员工预计将加入高盛资产管",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ac1170c42bf7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 31,
      "rawScore": 79,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 14,
        "recency": 13,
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
          "score": 20,
          "reasons": [
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 55,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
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
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": "event_e059d8abd768",
      "attentionScore": 31,
      "llmScores": [
        31,
        31
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "塞尔维亚央行前行长绍什基奇被提名为总理候选人",
      "sourceUrl": "https://www.cls.cn/detail/2571034",
      "publishedAt": "2026-12-23T18:48:20.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "【塞尔维亚央行前行长绍什基奇被提名为总理候选人】财联社12月24日电，塞尔维亚代总统丘皮奇提名塞国家银行前行长德扬·绍什基奇为总理候选人。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_dabc2cbd7970",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 16,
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
        "行业动态",
        "快讯"
      ],
      "eventId": "event_5dfc6f5d2bdd",
      "attentionScore": 16,
      "llmScores": [
        15,
        16
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月24日电，加拿大央行不再预计通胀将在2026年继续上升。加拿大央行表示，自10月货币政策报告发布以来，近期通胀前景有所改善。",
      "sourceUrl": "https://www.cls.cn/detail/2571032",
      "publishedAt": "2026-12-23T18:31:09.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，加拿大央行不再预计通胀将在2026年继续上升。加拿大央行表示，自10月货币政策报告发布以来，近期通胀前景有所改善。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_78acf9b29804",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 38,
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
        "行业动态",
        "快讯"
      ],
      "eventId": "event_5dfc6f5d2bdd",
      "attentionScore": 38,
      "llmScores": [
        35,
        41
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月24日电，上期所原油期货夜盘收跌4.41%，报572元/桶。沪金主力合约收涨0.22%，报781元/克，沪银主力合约收涨1.30%，报9981元/千克。",
      "sourceUrl": "https://www.cls.cn/detail/2571031",
      "publishedAt": "2026-12-23T18:30:26.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，上期所原油期货夜盘收跌4.41%，报572元/桶。沪金主力合约收涨0.22%，报781元/克，沪银主力合约收涨1.30%，报9981元/千克。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9aa10738b9b9",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 39,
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
      "eventId": "event_5673b225e162",
      "attentionScore": 39,
      "llmScores": [
        37,
        41
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "美国5年期通胀保值国债发行需求良好 中标收益率为2.712%",
      "sourceUrl": "https://www.cls.cn/detail/2571030",
      "publishedAt": "2026-12-23T18:23:29.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "【美国5年期通胀保值国债发行需求良好 中标收益率为2.712%】财联社12月24日电，美国240亿美元5年期通胀保值国债(TIPS)发行需求良好，中标收益率为2.712%，低于美东时间下午1点投标截止前约2.725%的发行前交易水平。间接投标人需求强劲，获配比例为72.3%，远高于上次发行的62.0%；直接投标人获配比例降至23%，低于上次发行的32.4%。投标需求良好，投标倍数为2.62倍，高于",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_ab73a848aa64",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "title": "财联社12月24日电，美联储周三隔夜逆回购协议（RRP）使用规模为14.15亿美元。",
      "sourceUrl": "https://www.cls.cn/detail/2571029",
      "publishedAt": "2026-12-23T18:16:25.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，美联储周三隔夜逆回购协议（RRP）使用规模为14.15亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_37e9a9ddd816",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 22,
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
      "eventId": "event_ab2541363e99",
      "attentionScore": 22,
      "llmScores": [
        22,
        22
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社12月24日电，美国联邦贸易委员会将要求谷歌支付创纪录的10亿美元，以了结其违反儿童隐私法的指控。",
      "sourceUrl": "https://www.cls.cn/detail/2571028",
      "publishedAt": "2026-12-23T18:06:50.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，美国联邦贸易委员会将要求谷歌支付创纪录的10亿美元，以了结其违反儿童隐私法的指控。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c3757ffc2852",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 34,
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
      "eventId": null,
      "attentionScore": 34,
      "llmScores": [
        37,
        31
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "LME金属期货收盘涨跌不一",
      "sourceUrl": "https://www.cls.cn/detail/2571026",
      "publishedAt": "2026-12-23T17:56:18.000Z",
      "fetchedAt": "2026-12-23T19:04:01.458Z",
      "timeConfidence": "source",
      "summary": "【LME金属期货收盘涨跌不一】财联社12月24日电，LME金属期货收盘涨跌不一，LME期铜收跌44美元，报11900美元/吨。LME期铝收跌58美元，报2622美元/吨。LME期锌收涨28美元，报3592美元/吨。LME期铅收涨8美元，报1881美元/吨。LME期镍收跌121美元，报14780美元/吨。LME期锡收跌545美元，报41046美元/吨。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_9abd98da028f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "eventId": "event_eb2c6ba1ed7c"
    },
    {
      "title": "OpenAI发布新一轮动画技术预览 展示旗下Voyager项目中的GPT-Ada模型的动画创作能力",
      "sourceUrl": "https://www.cls.cn/detail/2571024",
      "publishedAt": "2026-12-23T17:47:48.000Z",
      "fetchedAt": "2026-12-23T19:04:01.459Z",
      "timeConfidence": "source",
      "summary": "【OpenAI发布新一轮动画技术预览 展示旗下Voyager项目中的GPT-Ada模型的动画创作能力】财联社12月24日电，OpenAI官网发布新一轮动画技术预览，展示旗下Voyager项目中的GPT-Ada模型的动画创作能力。通过OpenAI Voyager‌，正让部分精选企业和研究机构更早获得这些最先进AI能力的使用权限。该项目首批模型之一是 GPT‑Ada‌，它能编写代码并使用专业3D工具，",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c1ada666321a",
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
      "title": "芬兰称在东部边境领空击落一个不明飞行物",
      "sourceUrl": "https://www.cls.cn/detail/2571022",
      "publishedAt": "2026-12-23T17:34:02.000Z",
      "fetchedAt": "2026-12-23T19:04:01.459Z",
      "timeConfidence": "source",
      "summary": "【芬兰称在东部边境领空击落一个不明飞行物】财联社12月24日电，芬兰国防军23日说，芬兰空军当天在芬东部边境领空击落一个不明飞行物，该飞行物可能是无人机或导弹。芬兰国防军当天发布的最新通报说，该飞行物于当地时间11时18分进入芬兰领空，芬兰空军战斗机随即升空追踪，并在芬兰中部皮赫蒂普达斯市东北约20公里处将其击落。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c785a61d2ade",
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
      "title": "伊朗称两艘油轮在霍尔木兹海峡触雷起火",
      "sourceUrl": "https://www.cls.cn/detail/2571021",
      "publishedAt": "2026-12-23T17:29:18.000Z",
      "fetchedAt": "2026-12-23T19:04:01.459Z",
      "timeConfidence": "source",
      "summary": "【伊朗称两艘油轮在霍尔木兹海峡触雷起火】财联社12月24日电，伊朗伊斯兰革命卫队海军表示，两艘分别位于霍尔木兹海峡以东和以西的油轮，在进行原油船对船转运作业时触雷爆炸，并引发猛烈火灾。伊朗伊斯兰革命卫队海军警告，凡选择未经授权的航线通过霍尔木兹海峡，且未与海上交通管制中心进行协调的船只，都将面临果断的处置行动。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_73c6d6b37b4f",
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
      "title": "AI制药热潮催生新赢家 全球实验室设备商年内市值增加近2700亿美元",
      "sourceUrl": "https://www.cls.cn/detail/2571017",
      "publishedAt": "2026-12-23T17:25:39.000Z",
      "fetchedAt": "2026-12-23T19:04:05.554Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日讯（编辑 赵昊）投资者一度担心，人工智能（AI）会让药企减少对实验室的依赖。如今，他们却在押注，AI筛选出的候选药物越多，实验室就会越忙。\n行情数据显示，今年以来，全球生命科学设备企业的总市值已增加近2700亿美元。投资者将基因测序仪和实验室耗材供应商视为这轮AI制药热潮中的“卖铲人”。\n据统计，今年4月初至12月中旬，全球115家生命科学技术公司的合计市值增长33%，同期MSC",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4d5f792993ad",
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
      "title": "财联社12月24日电，惠誉称新兴欧洲和中亚地区2027年信用前景总体中性；北美信用展望在人工智能驱动的增长与利率上升之间寻求平衡。",
      "sourceUrl": "https://www.cls.cn/detail/2571019",
      "publishedAt": "2026-12-23T17:24:14.000Z",
      "fetchedAt": "2026-12-23T19:04:01.459Z",
      "timeConfidence": "source",
      "summary": "财联社12月24日电，惠誉称新兴欧洲和中亚地区2027年信用前景总体中性；北美信用展望在人工智能驱动的增长与利率上升之间寻求平衡。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_319c09cb1306",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 25,
      "rawScore": 52,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 3,
        "recency": 13,
        "actionability": 8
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
          "score": 22,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 35,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 13,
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
      "eventId": null,
      "attentionScore": 25,
      "llmScores": [
        25,
        25
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "专访宁吉喆：房地产真正筑底，需要三个变量同时收敛，拐点信号则要盯四项硬指标",
      "sourceUrl": "https://wallstreetcn.com/articles/3788781",
      "publishedAt": "2026-12-23T17:08:49.000Z",
      "fetchedAt": "2026-12-23T19:04:32.193Z",
      "timeConfidence": "source",
      "summary": "刚刚结束的中央经济工作会议提出，我国经济处在转型发展的关键时期，并首次将“推动经济转型发展”单独成章。\n此外，会议首次把扩大内需战略和就业优先战略摆在并列的突出位置，财政、货币、就业优先三大政策依次独立成段，“构建房地产新模式”也被列入转型发展的举措。政策重心正从短期稳增长转向中长期结构调整。\n步入转型期的中国经济是一幅什么图景？扩内需的卡点在哪、怎么破？提高“两个比重”与企业承受力如何平衡？房地",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f2e2ac1ecbd8",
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
      "id": "news_276516eaa957",
      "title": "中国人寿以普惠金融为笔在三湘大地书写保险为民大文章",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261223/6356.html",
      "publishedAt": "2026-12-23T07:12:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "保障网越织越密、越扎越牢",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 13,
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
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 13,
      "llmScores": [
        14,
        11
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_b15d23a5383e",
      "title": "平安产险发布家庭保障ip一张保单守护三代人多场景需求",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261223/6355.html",
      "publishedAt": "2026-12-23T06:47:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "一张保单保全家",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 15,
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
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 15,
      "llmScores": [
        16,
        14
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_746023ef10dc",
      "title": "科技不为炫技中国人寿如何让ai成为守护美好生活的暖科技",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261222/6352.html",
      "publishedAt": "2026-12-22T04:00:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "书写着保险科技有温度、有底线、有担当的时代答卷",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 11,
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
      "attentionScore": 11,
      "llmScores": [
        14,
        8
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_7ad6bee4dae8",
      "title": "打造大中小型险企共生共荣新生态这场大会直击寿险业四大核心命题",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/kb/20261222/6351.html",
      "publishedAt": "2026-12-22T03:34:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "压降负债成本，调整产品结构，比投资端更为关键",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 29,
      "original": {
        "huibaoxianCategory": "行业动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
        "evidence": 0,
        "recency": 10,
        "actionability": 10
      },
      "evidenceBreakdown": {},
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
          "score": 59,
          "reasons": [
            "命中保险运营核心主题 2 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 15,
          "reasons": [
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 15,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 29,
      "llmScores": [
        26,
        32
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_bd736dca9534",
      "title": "携手游泳世界冠军张雨霏中国太保寿险香港公司举办五周年系列活动",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261222/6349.html",
      "publishedAt": "2026-12-22T02:39:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "持续践行“打造客户体验最佳的香港寿险公司”发展愿景",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 32,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 8,
        "evidence": 6,
        "recency": 10,
        "actionability": 10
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
        "可转化为客户沟通或投研关注"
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
      "productNamePenalty": {
        "penalty": 8,
        "scope": "body",
        "signals": [
          "书名号产品全称"
        ],
        "scoreBefore": 40,
        "scoreAfter": 32
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source"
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
    },
    {
      "title": "中央财办有关负责同志详解2026年中央经济工作会议精神",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7677394/content.shtml",
      "publishedAt": "2026-12-14T04:17:27.000Z",
      "fetchedAt": "2026-12-15T09:51:05.672Z",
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
      "score": 42,
      "rawScore": 42,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 3,
        "recency": 7,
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
        "权威原始来源"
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
        "官方监管",
        "权威源"
      ],
      "eventId": null
    },
    {
      "title": "中国证监会严肃查处晶华微财务造假案件",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7676746/content.shtml",
      "publishedAt": "2026-12-10T23:11:54.000Z",
      "fetchedAt": "2026-12-15T09:51:05.672Z",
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
      "score": 69,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 11,
        "recency": 7,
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
          "score": 59,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 68,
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
      "eventId": null,
      "attentionScore": 69,
      "llmScores": [
        73,
        64
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    }
  ],
  "curationStats": {
    "scenes": {
      "insurance": 80,
      "privateFundSales": 8,
      "marketEducation": 62
    },
    "featured": 24,
    "gate": {
      "passed": 6,
      "total": 150,
      "byTier": {
        "S3": {
          "total": 88,
          "passed": 3
        },
        "S2": {
          "total": 59,
          "passed": 1
        },
        "S0": {
          "total": 3,
          "passed": 2
        }
      }
    }
  },
  "sections": {
    "regulatory": [
      "news_a980443bbd52",
      "news_4c461c2fb340",
      "news_334b3afbb478"
    ],
    "products": [],
    "industry": [
      "news_052d6ea5380c",
      "news_20a418dd1ff8",
      "news_a04142ca0eb1",
      "news_8df9ced7b34c",
      "news_37f7ba6f701f",
      "news_32152b366556",
      "news_1fbe22262608",
      "news_65c183480b5c",
      "news_3e74cf05ef96",
      "news_f65fadd465dd"
    ],
    "research": [
      "news_4795dde1361a",
      "news_2687a6e37b4b",
      "news_c99e7dae69b9",
      "news_30ca129dc3fc",
      "news_a1eaeead8ed5",
      "news_b0b4d011f229",
      "news_fc9023a41c31",
      "news_286c76bd9905",
      "news_edc5caea70d8",
      "news_5af54b486ee7"
    ],
    "insights": [
      "news_90f9fb506214",
      "news_56c9d159c19b",
      "news_55df3696650f",
      "news_979c55158ef5",
      "news_678f8016677d",
      "news_9842491b3d7a",
      "news_459b54b539d2",
      "news_f964de9428c1",
      "news_6c1ed9836215",
      "news_bca92779196d"
    ]
  },
  "flashes": [
    {
      "id": "news_90f9fb506214",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_56c9d159c19b",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_55df3696650f",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_979c55158ef5",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_052d6ea5380c",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_678f8016677d",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_9842491b3d7a",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_20a418dd1ff8",
      "dotClass": "flash-dot-blue"
    }
  ],
  "keywordIndex": {
    "保险": [
      "news_55df3696650f",
      "news_979c55158ef5",
      "news_bcd37ea229b3",
      "news_fbdfd8dc2310",
      "news_fce557b8a774",
      "news_efe4abfc8365",
      "news_a9dd50199d4e",
      "news_276516eaa957",
      "news_746023ef10dc"
    ],
    "险企": [
      "news_7ad6bee4dae8"
    ],
    "保费": [
      "news_ed939c8117ee"
    ],
    "赔付": [
      "news_87725d39d1f3",
      "news_a9dd50199d4e"
    ],
    "理赔": [
      "news_a9dd50199d4e"
    ],
    "保单": [
      "news_fbdfd8dc2310",
      "news_efe4abfc8365",
      "news_a9dd50199d4e",
      "news_b15d23a5383e"
    ],
    "保险业": [
      "news_efe4abfc8365"
    ],
    "保险公司": [
      "news_979c55158ef5",
      "news_bcd37ea229b3",
      "news_fce557b8a774",
      "news_a9dd50199d4e"
    ],
    "年金": [
      "news_bcd37ea229b3"
    ],
    "重疾险": [
      "news_87725d39d1f3"
    ],
    "寿险": [
      "news_efe4abfc8365",
      "news_7ad6bee4dae8",
      "news_bd736dca9534"
    ],
    "终身寿险": [
      "news_efe4abfc8365"
    ],
    "分红险": [
      "news_efe4abfc8365"
    ],
    "百万医疗": [
      "news_ed939c8117ee"
    ],
    "意外险": [
      "news_a9dd50199d4e"
    ],
    "医疗险": [
      "news_ed939c8117ee"
    ],
    "太保": [
      "news_bd736dca9534"
    ],
    "银行": [
      "news_fb4918125d9a",
      "news_088af4cb2e4c",
      "news_a1eaeead8ed5",
      "news_5ba874b5e8a3",
      "news_f1f955986b13",
      "news_fce557b8a774",
      "news_a586b7444c0f",
      "news_6d722d1f7468",
      "news_d50a34bd5ad7",
      "news_dabc2cbd7970"
    ],
    "央行": [
      "news_90f9fb506214",
      "news_4e97384dd747",
      "news_fce557b8a774",
      "news_0a0bb202924e",
      "news_a586b7444c0f",
      "news_159cf3170252",
      "news_6d722d1f7468",
      "news_dabc2cbd7970",
      "news_78acf9b29804"
    ],
    "商业银行": [
      "news_a1eaeead8ed5"
    ],
    "利率": [
      "news_90f9fb506214",
      "news_fb4918125d9a",
      "news_fbdfd8dc2310",
      "news_a1eaeead8ed5",
      "news_b430943ef959",
      "news_b6ee0794f852",
      "news_4e97384dd747",
      "news_159cf3170252",
      "news_319c09cb1306"
    ],
    "存款利率": [
      "news_4e97384dd747"
    ],
    "逆回购": [
      "news_37e9a9ddd816"
    ],
    "降息": [
      "news_1f9b5cefe49c",
      "news_4e97384dd747",
      "news_53098933c7b9"
    ],
    "加息": [
      "news_fbdfd8dc2310",
      "news_b430943ef959",
      "news_b6ee0794f852",
      "news_4e97384dd747",
      "news_159cf3170252",
      "news_ac6ddf8f2062",
      "news_53098933c7b9"
    ],
    "流动性": [
      "news_2339bb769f79",
      "news_efe4abfc8365"
    ],
    "存款": [
      "news_4e97384dd747",
      "news_fce557b8a774"
    ],
    "大额存单": [
      "news_81c0725ab3ef"
    ],
    "股票": [
      "news_6c1ed9836215",
      "news_47b219558b5f",
      "news_47b363724344",
      "news_637887350f21",
      "news_e689397c142a",
      "news_cf37500aa9a8"
    ],
    "A股": [
      "news_bc8650d9b856",
      "news_f646dad8bf6e",
      "news_c8990814ca55",
      "news_1a181649e2e8",
      "news_d43614885e6c",
      "news_630411429be6"
    ],
    "港股": [
      "news_c99e7dae69b9",
      "news_5af54b486ee7",
      "news_4b689fdc6a97",
      "news_dd589fb4b833",
      "news_6d722d1f7468",
      "news_fb28d3ba31ec"
    ],
    "美股": [
      "news_637887350f21",
      "news_e689397c142a",
      "news_6fcf33ffd8ac",
      "news_6d722d1f7468",
      "news_0b0a287c263b"
    ],
    "指数": [
      "news_f65fadd465dd",
      "news_c99e7dae69b9",
      "news_2f522d3e193f",
      "news_fc9023a41c31",
      "news_1a181649e2e8",
      "news_5af54b486ee7",
      "news_d43614885e6c",
      "news_ac6ddf8f2062",
      "news_630411429be6",
      "news_be28d12d2523",
      "news_6d722d1f7468",
      "news_0b0a287c263b"
    ],
    "ETF": [
      "news_edc5caea70d8",
      "news_ac1170c42bf7"
    ],
    "对冲基金": [
      "news_637887350f21",
      "news_53621d4d2493"
    ],
    "债券": [
      "news_a1eaeead8ed5",
      "news_f1f955986b13"
    ],
    "国债": [
      "news_90f9fb506214",
      "news_53098933c7b9",
      "news_04464a5c2550",
      "news_ab73a848aa64"
    ],
    "地方债": [
      "news_0a0bb202924e"
    ],
    "期货": [
      "news_41afe712bbab",
      "news_9aa10738b9b9",
      "news_9abd98da028f"
    ],
    "IPO": [
      "news_4795dde1361a"
    ],
    "上市": [
      "news_f646dad8bf6e",
      "news_c8990814ca55",
      "news_2f522d3e193f",
      "news_286c76bd9905",
      "news_edc5caea70d8",
      "news_d43614885e6c",
      "news_bba88c7873e0",
      "news_a980443bbd52",
      "news_334b3afbb478"
    ],
    "退市": [
      "news_24cee17ac2bb",
      "news_334b3afbb478"
    ],
    "定增": [
      "news_9e6ece6430fe",
      "news_efe4abfc8365"
    ],
    "增持": [
      "news_a1eaeead8ed5",
      "news_edc5caea70d8",
      "news_6d722d1f7468"
    ],
    "回购": [
      "news_6c1ed9836215",
      "news_bc8650d9b856",
      "news_d2e59124bd67",
      "news_a4d36ef42da9",
      "news_67cc478bc01c",
      "news_78832df9fa0d",
      "news_37e9a9ddd816"
    ],
    "券商": [
      "news_30ca129dc3fc",
      "news_f8af57c6b63c"
    ],
    "投行": [
      "news_f8af57c6b63c"
    ],
    "投资者": [
      "news_90f9fb506214",
      "news_65c183480b5c",
      "news_f964de9428c1",
      "news_17f66be14707",
      "news_81c0725ab3ef",
      "news_e689397c142a",
      "news_4be45d0f46df",
      "news_4d5f792993ad"
    ],
    "散户": [
      "news_e689397c142a"
    ],
    "机构": [
      "news_a04142ca0eb1",
      "news_4795dde1361a",
      "news_6d5d6bf5d45c",
      "news_73cba35649cd",
      "news_ef494e6b9962",
      "news_30ca129dc3fc",
      "news_fd495bcf2b11",
      "news_a1eaeead8ed5",
      "news_6266d9c7a0f3",
      "news_70dd4e681480",
      "news_b86718745878",
      "news_82187f63834e",
      "news_faa16aa2e10c",
      "news_ca66c4978ff4",
      "news_6d722d1f7468",
      "news_c1ada666321a"
    ],
    "监管": [
      "news_70dd4e681480",
      "news_faa16aa2e10c",
      "news_cf556de7f9e0"
    ],
    "证监会": [
      "news_4795dde1361a",
      "news_6d722d1f7468",
      "news_a980443bbd52",
      "news_4c461c2fb340",
      "news_334b3afbb478"
    ],
    "深交所": [
      "news_6d722d1f7468"
    ],
    "上交所": [
      "news_334b3afbb478"
    ],
    "港交所": [
      "news_56c9d159c19b",
      "news_32152b366556",
      "news_c99e7dae69b9",
      "news_dd589fb4b833"
    ],
    "合规": [
      "news_93bd79583cb2",
      "news_cf556de7f9e0"
    ],
    "处罚": [
      "news_334b3afbb478"
    ],
    "整改": [
      "news_20a418dd1ff8"
    ],
    "通报": [
      "news_c785a61d2ade"
    ],
    "条款": [
      "news_55df3696650f",
      "news_979c55158ef5",
      "news_bcd37ea229b3",
      "news_265ddcb22200"
    ],
    "办法": [
      "news_bcd37ea229b3",
      "news_fbdfd8dc2310"
    ],
    "通知": [
      "news_7199ee39ea91"
    ],
    "指引": [
      "news_30ca129dc3fc",
      "news_81c0725ab3ef",
      "news_4c461c2fb340"
    ],
    "意见": [
      "news_1fbe22262608",
      "news_3e74cf05ef96"
    ],
    "规定": [
      "news_7199ee39ea91",
      "news_a980443bbd52"
    ],
    "条例": [
      "news_82ceb8a17db2",
      "news_93bd79583cb2"
    ],
    "法规": [
      "news_a980443bbd52"
    ],
    "解读": [
      "news_73cba35649cd",
      "news_4c461c2fb340"
    ],
    "经济": [
      "news_9842491b3d7a",
      "news_65c183480b5c",
      "news_fb4918125d9a",
      "news_8e34ffc962c4",
      "news_b0b4d011f229",
      "news_3d76491f004e",
      "news_1f9b5cefe49c",
      "news_e362210229ce",
      "news_17f66be14707",
      "news_b6ee0794f852",
      "news_0a0bb202924e",
      "news_637887350f21",
      "news_a586b7444c0f",
      "news_265ddcb22200",
      "news_79bbb1685a09",
      "news_cf37500aa9a8",
      "news_f2e2ac1ecbd8",
      "news_4c461c2fb340"
    ],
    "经济运行": [
      "news_8e34ffc962c4",
      "news_4c461c2fb340"
    ],
    "稳增长": [
      "news_f2e2ac1ecbd8"
    ],
    "高质量发展": [
      "news_3d76491f004e",
      "news_6d722d1f7468"
    ],
    "GDP": [
      "news_052d6ea5380c",
      "news_d885d3330587",
      "news_637887350f21"
    ],
    "CPI": [
      "news_0a0bb202924e"
    ],
    "信贷": [
      "news_088af4cb2e4c",
      "news_04464a5c2550"
    ],
    "外贸": [
      "news_37f7ba6f701f"
    ],
    "货币政策": [
      "news_fb4918125d9a",
      "news_b430943ef959",
      "news_a586b7444c0f",
      "news_6d722d1f7468",
      "news_78acf9b29804"
    ],
    "财政政策": [
      "news_fb4918125d9a"
    ],
    "产业政策": [
      "news_fb4918125d9a"
    ],
    "汇率": [
      "news_4e97384dd747"
    ],
    "人民币": [
      "news_678f8016677d",
      "news_bc8650d9b856",
      "news_fd495bcf2b11",
      "news_687bc6589b28",
      "news_e362210229ce"
    ],
    "跨境": [
      "news_81c0725ab3ef"
    ],
    "美元": [
      "news_90f9fb506214",
      "news_459b54b539d2",
      "news_bca92779196d",
      "news_78e16e7f0142",
      "news_fbdfd8dc2310",
      "news_2f522d3e193f",
      "news_47b219558b5f",
      "news_6266d9c7a0f3",
      "news_70dd4e681480",
      "news_d24f4ee4583a",
      "news_47b363724344",
      "news_f96aeb3bcf75",
      "news_043642a98b26",
      "news_159cf3170252",
      "news_04464a5c2550",
      "news_dd589fb4b833",
      "news_ac1170c42bf7",
      "news_ab73a848aa64",
      "news_37e9a9ddd816",
      "news_c3757ffc2852",
      "news_9abd98da028f",
      "news_4d5f792993ad"
    ],
    "欧元": [
      "news_cdc7b87277fb",
      "news_acffc6f25904"
    ],
    "日元": [
      "news_90f9fb506214",
      "news_6f7f2f7fd08d",
      "news_f5f99344fce7",
      "news_e362210229ce",
      "news_159cf3170252"
    ],
    "通胀": [
      "news_b6ee0794f852",
      "news_ac6ddf8f2062",
      "news_79bbb1685a09",
      "news_0b0a287c263b",
      "news_78acf9b29804",
      "news_ab73a848aa64"
    ],
    "通缩": [
      "news_0a0bb202924e"
    ],
    "房地产": [
      "news_b0b4d011f229",
      "news_9afb4a4f69c3",
      "news_5ba874b5e8a3",
      "news_3d76491f004e",
      "news_f1f955986b13",
      "news_cf556de7f9e0",
      "news_f2e2ac1ecbd8"
    ],
    "地产": [
      "news_b0b4d011f229",
      "news_9afb4a4f69c3",
      "news_5ba874b5e8a3",
      "news_3d76491f004e",
      "news_f1f955986b13",
      "news_0d4212fed1b6",
      "news_24cee17ac2bb",
      "news_0a0bb202924e",
      "news_cf556de7f9e0",
      "news_f2e2ac1ecbd8"
    ],
    "楼市": [
      "news_0d4212fed1b6"
    ],
    "住房": [
      "news_8df9ced7b34c",
      "news_7199ee39ea91",
      "news_82ceb8a17db2",
      "news_a8f2ab378f5d",
      "news_b0b4d011f229",
      "news_9afb4a4f69c3",
      "news_5ba874b5e8a3",
      "news_5204e9fe1a6b",
      "news_99fbe3f9776b",
      "news_3d76491f004e",
      "news_b78a86e7332b",
      "news_0d4212fed1b6"
    ],
    "消费": [
      "news_052d6ea5380c",
      "news_88eff6ed82e8",
      "news_24cee17ac2bb",
      "news_d146afd37cb8",
      "news_ac6ddf8f2062",
      "news_79bbb1685a09"
    ],
    "投资": [
      "news_90f9fb506214",
      "news_65c183480b5c",
      "news_f964de9428c1",
      "news_73cba35649cd",
      "news_5ba874b5e8a3",
      "news_1f9b5cefe49c",
      "news_5af54b486ee7",
      "news_d885d3330587",
      "news_17f66be14707",
      "news_70dd4e681480",
      "news_b6ee0794f852",
      "news_4e97384dd747",
      "news_81c0725ab3ef",
      "news_265ddcb22200",
      "news_e689397c142a",
      "news_dd589fb4b833",
      "news_cf37500aa9a8",
      "news_4be45d0f46df",
      "news_ed475833d2d1",
      "news_ac1170c42bf7",
      "news_4d5f792993ad",
      "news_7ad6bee4dae8"
    ],
    "出口": [
      "news_2687a6e37b4b",
      "news_267c5750c38f",
      "news_79330c0ae002",
      "news_efe4abfc8365",
      "news_265ddcb22200"
    ],
    "贸易": [
      "news_2339bb769f79",
      "news_267c5750c38f",
      "news_adcdf0a2a4a9",
      "news_79330c0ae002",
      "news_0b0a287c263b",
      "news_c3757ffc2852"
    ],
    "产业链": [
      "news_1fbe22262608",
      "news_4795dde1361a",
      "news_265ddcb22200",
      "news_acffc6f25904"
    ],
    "供应链": [
      "news_4ab89e32c791",
      "news_d24f4ee4583a",
      "news_acffc6f25904"
    ],
    "就业": [
      "news_7199ee39ea91",
      "news_8e34ffc962c4",
      "news_82ceb8a17db2",
      "news_3d76491f004e",
      "news_f2e2ac1ecbd8"
    ],
    "收入": [
      "news_052d6ea5380c",
      "news_6f7f2f7fd08d",
      "news_2687a6e37b4b",
      "news_ef494e6b9962",
      "news_0d4212fed1b6",
      "news_0a0bb202924e",
      "news_043642a98b26",
      "news_a980443bbd52",
      "news_334b3afbb478"
    ],
    "黄金": [
      "news_88eff6ed82e8"
    ],
    "金价": [
      "news_88eff6ed82e8",
      "news_efe4abfc8365"
    ],
    "原油": [
      "news_41afe712bbab",
      "news_f1f955986b13",
      "news_0b0a287c263b",
      "news_9aa10738b9b9",
      "news_73c6d6b37b4f"
    ],
    "工业": [
      "news_1fbe22262608",
      "news_d567202e0675",
      "news_fc9023a41c31",
      "news_4ab89e32c791",
      "news_043642a98b26",
      "news_acffc6f25904",
      "news_0b0a287c263b"
    ],
    "利润": [
      "news_9842491b3d7a",
      "news_47b363724344",
      "news_a980443bbd52",
      "news_334b3afbb478"
    ],
    "股市": [
      "news_f646dad8bf6e",
      "news_79330c0ae002",
      "news_637887350f21"
    ],
    "美联储": [
      "news_fbdfd8dc2310",
      "news_f1f955986b13",
      "news_1f9b5cefe49c",
      "news_b430943ef959",
      "news_b6ee0794f852",
      "news_4e97384dd747",
      "news_ac6ddf8f2062",
      "news_53098933c7b9",
      "news_37e9a9ddd816"
    ],
    "欧央行": [
      "news_a586b7444c0f"
    ],
    "资管": [
      "news_d43614885e6c"
    ],
    "现金管理": [
      "news_d43614885e6c"
    ],
    "权益": [
      "news_7199ee39ea91",
      "news_286c76bd9905"
    ],
    "募集": [
      "news_334b3afbb478"
    ],
    "认购": [
      "news_d43614885e6c"
    ]
  },
  "sourceHealth": {
    "generatedAt": "2026-12-24T06:53:35.748Z",
    "status": "healthy",
    "totalSources": 12,
    "successfulSources": 12,
    "usableSources": 12,
    "failedSources": 0,
    "staleSources": 0,
    "fetchLimitReachedSources": 1,
    "coverageRate": 1,
    "freshestPublishedAt": "2026-12-24T06:36:21.000Z",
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
        "itemCount": 19,
        "rawItemCount": 19,
        "acceptedItemCount": 19,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 2,
        "durationMs": 1272,
        "latestPublishedAt": "2026-12-24T06:06:24.000Z",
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
        "itemCount": 29,
        "rawItemCount": 29,
        "acceptedItemCount": 29,
        "initialFetchLimit": 30,
        "fetchLimit": 30,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 0,
        "durationMs": 37067,
        "latestPublishedAt": "2026-12-24T05:06:20.000Z",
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
        "itemCount": 50,
        "rawItemCount": 50,
        "acceptedItemCount": 50,
        "initialFetchLimit": 30,
        "fetchLimit": 50,
        "fetchLimitExpanded": true,
        "fetchLimitReached": true,
        "addedCount": 24,
        "durationMs": 10910,
        "latestPublishedAt": "2026-12-24T05:23:31.000Z",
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
        "addedCount": 5,
        "durationMs": 17090,
        "latestPublishedAt": "2026-12-24T05:19:30.000Z",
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
        "itemCount": 37,
        "rawItemCount": 37,
        "acceptedItemCount": 37,
        "initialFetchLimit": 30,
        "fetchLimit": 50,
        "fetchLimitExpanded": true,
        "fetchLimitReached": false,
        "addedCount": 2,
        "durationMs": 36983,
        "latestPublishedAt": "2026-12-24T05:32:18.000Z",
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
        "addedCount": 4,
        "durationMs": 727,
        "latestPublishedAt": "2026-12-24T06:36:21.000Z",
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
        "durationMs": 1868,
        "latestPublishedAt": "2026-12-21T16:00:00.000Z",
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
        "addedCount": 0,
        "durationMs": 9960,
        "latestPublishedAt": "2026-12-18T02:35:47.000Z",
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
        "addedCount": 3,
        "durationMs": 908,
        "latestPublishedAt": "2026-12-23T22:21:55.000Z",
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
        "durationMs": 1050,
        "latestPublishedAt": "2026-12-23T05:39:23.000Z",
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
        "addedCount": 34,
        "durationMs": 46932,
        "latestPublishedAt": "2026-12-24T06:16:31.000Z",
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
        "addedCount": 4,
        "durationMs": 10821,
        "latestPublishedAt": "2026-12-24T03:43:00.000Z",
        "usedEndpoint": null
      }
    ],
    "phaseTimings": {
      "load": 8,
      "sources": 46946,
      "cpu-merge": 16,
      "llm-select": 794505,
      "cpu-curation": 56,
      "llm-events-judge": 23548,
      "cpu-events": 1122,
      "llm-events-summary": 22269,
      "cpu-history": 9,
      "macro": 4320,
      "llm-analysis": 26867
    }
  },
  "historyStats": {
    "itemCount": 5000,
    "eventCount": 518,
    "retentionDays": 90
  },
  "macro": {
    "updatedAt": "2026-12-24T06:53:35.748Z",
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
        "value": "5.03%",
        "note": "较12月22日 5.02% 上升",
        "direction": "up",
        "asOf": "2026-12-23",
        "source": "美国财政部",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-15",
            "value": 4.84
          },
          {
            "date": "2026-12-16",
            "value": 4.9
          },
          {
            "date": "2026-12-17",
            "value": 4.99
          },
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
        "value": "6.7030",
        "note": "较12月22日 6.7065 下降",
        "direction": "down",
        "asOf": "2026-12-23",
        "source": "Frankfurter/ECB",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-15",
            "value": 6.6986
          },
          {
            "date": "2026-12-16",
            "value": 6.7118
          },
          {
            "date": "2026-12-17",
            "value": 6.7051
          },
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
          }
        ]
      },
      {
        "key": "gold",
        "name": "现货黄金",
        "value": "$3,655",
        "note": "较12月23日 $3,608 上升",
        "direction": "up",
        "asOf": "2026-12-24",
        "source": "gold-api.com",
        "mode": "auto",
        "series": []
      },
      {
        "key": "cngold",
        "name": "国内金价",
        "value": "¥778.61",
        "note": "较12月22日 ¥778.27 上升",
        "direction": "up",
        "asOf": "2026-12-23",
        "source": "上海黄金交易所 Au99.99",
        "mode": "auto",
        "series": [
          {
            "date": "2026-12-15",
            "value": 798.46
          },
          {
            "date": "2026-12-16",
            "value": 795.88
          },
          {
            "date": "2026-12-17",
            "value": 797.47
          },
          {
            "date": "2026-12-18",
            "value": 792.82
          },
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
          }
        ]
      }
    ]
  },
  "aiAnalysis": {
    "schemaVersion": "2.0",
    "generatedBy": "llm",
    "dailyTakeaway": {
      "text": "今日主线双线并行。国内制度与监管层面，全国住建工作会议部署稳妥实施销售制度改革、有力有序推进现房销售，证监会同步对晶华微、中昊芯英及天普股份的财务造假与信披违规作出查处，资本市场与房地产基础制度同时收紧。海外资产层面，美股道指重回50000点、10年期美债收益率报5.03%，但花旗指出美国计算机和电子设备订单增速回落，释放AI投资见顶的早期信号，叠加美国火线",
      "evidenceItemIds": [
        "news_5ba874b5e8a3",
        "news_334b3afbb478",
        "news_1f9b5cefe49c",
        "news_265ddcb22200"
      ]
    },
    "eventClusters": [
      {
        "eventId": "event_b08feee93501",
        "title": "美股异动 | 存储长协延至7年 美光(MU.US)、SK海力士(SKHY.US)开盘下跌",
        "mainItemId": "news_e689397c142a",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_e689397c142a"
        ],
        "historicalEvidenceCount": 49,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "存储长协延至7年，美光、SK海力士开盘下跌",
        "latestProgress": "散户集结柯达、施乐，押注其成“防AI神盾”"
      },
      {
        "eventId": "event_296acd2143ce",
        "title": "A股成长企业共议高质量增长路径，多元增长如何托举长期价值",
        "mainItemId": "news_c8990814ca55",
        "relatedItemIds": [
          "news_630411429be6"
        ],
        "evidenceItemIds": [
          "news_c8990814ca55",
          "news_630411429be6"
        ],
        "historicalEvidenceCount": 48,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "未来20·2026A股上市公司成长力年度企业揭晓，成长企业共议高质量增长路径。",
        "latestProgress": "12月24日，A股成长企业共议高质量增长路径，探讨多元增长托举长期价值。"
      },
      {
        "eventId": "event_e18d06af4d92",
        "title": "交银国际：港股未来的潜在升幅值得期待",
        "mainItemId": "news_fb28d3ba31ec",
        "relatedItemIds": [
          "news_c99e7dae69b9"
        ],
        "evidenceItemIds": [
          "news_c99e7dae69b9",
          "news_fb28d3ba31ec"
        ],
        "historicalEvidenceCount": 48,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "交银国际看好港股未来潜在升幅，市场关注度提升。",
        "latestProgress": "恒生指数单周涨超3%，物理AI概念股表现居前。"
      },
      {
        "eventId": "event_af14954dba79",
        "title": "爆表！美联储最青睐通胀指标创三年新高，黄金急跳水，1月加息概率升至85%",
        "mainItemId": "news_b6ee0794f852",
        "relatedItemIds": [
          "news_ac6ddf8f2062",
          "news_b430943ef959"
        ],
        "evidenceItemIds": [
          "news_b6ee0794f852",
          "news_ac6ddf8f2062",
          "news_b430943ef959"
        ],
        "historicalEvidenceCount": 28,
        "firstSeenAt": "2026-12-15T19:30:45.152Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "美国PCE通胀创三年新高，黄金跳水，1月加息概率升至85%",
        "latestProgress": "美债窄幅波动，PCE强化加息预期；前顾问预计2027年加息三次"
      },
      {
        "eventId": "event_5dfc6f5d2bdd",
        "title": "AI“央行”要踩刹车了？英伟达明年或收紧投资",
        "mainItemId": "news_dabc2cbd7970",
        "relatedItemIds": [
          "news_78acf9b29804"
        ],
        "evidenceItemIds": [
          "news_dabc2cbd7970",
          "news_78acf9b29804"
        ],
        "historicalEvidenceCount": 47,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "加拿大央行称通胀前景改善，塞尔维亚央行前行长获总理提名",
        "latestProgress": "加拿大央行不再预计2026年通胀继续上升"
      },
      {
        "eventId": "event_e08046bf3749",
        "title": "永泰能源：董事长提议以5000万元-1亿元回购股份",
        "mainItemId": "news_6c1ed9836215",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_6c1ed9836215"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-23T15:52:58.162Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "永泰能源董事长提议以5000万元至1亿元回购公司股份。",
        "latestProgress": "2026年12月24日，董事长提议以5000万至1亿元回购股份。"
      },
      {
        "eventId": "event_ab2541363e99",
        "title": "财联社12月24日电，美联储周三隔夜逆回购协议（RRP）使用规模为14.15亿美元。",
        "mainItemId": "news_37e9a9ddd816",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_37e9a9ddd816"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-22T19:25:14.841Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "美联储隔夜逆回购协议（RRP）使用规模为14.15亿美元。",
        "latestProgress": "12月24日披露，美联储RRP使用规模为14.15亿美元。"
      },
      {
        "eventId": "event_2cf05b913cd5",
        "title": "【市场动态】策略师对日元2027年反弹前景尚无共识 美国利率走向等因素是潜在阻力",
        "mainItemId": "news_159cf3170252",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_159cf3170252"
        ],
        "historicalEvidenceCount": 10,
        "firstSeenAt": "2026-12-16T15:24:54.845Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "策略师对日元2027年反弹前景看法分歧，美国利率走向等构成阻力",
        "latestProgress": "最新报道显示，市场对日元2027年反弹仍无共识，美利率走向为关键变量"
      },
      {
        "eventId": "event_fe12f1a2aa91",
        "title": "全国住房城乡建设工作会议：努力稳住房地产市场",
        "mainItemId": "news_9afb4a4f69c3",
        "relatedItemIds": [
          "news_b0b4d011f229",
          "news_5204e9fe1a6b",
          "news_3d76491f004e"
        ],
        "evidenceItemIds": [
          "news_b0b4d011f229",
          "news_9afb4a4f69c3",
          "news_5204e9fe1a6b",
          "news_3d76491f004e"
        ],
        "historicalEvidenceCount": 0,
        "firstSeenAt": "2026-12-24T05:57:47.816Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "全国住房城乡建设工作会议在京召开，部署城市更新与房地产高质量发展",
        "latestProgress": "会议明确2027年努力稳住房地产市场，推进适老化改造"
      },
      {
        "eventId": "event_13485da0f2a2",
        "title": "保险纠纷中的举证责任分配:拒赔理由只提除外责任怎么办",
        "mainItemId": "news_979c55158ef5",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_979c55158ef5"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-24T06:53:35.748Z",
        "lastSeenAt": "2026-12-24T06:53:35.748Z",
        "status": "developing",
        "summary": "",
        "latestProgress": ""
      }
    ],
    "dailySummary": {
      "highlights": [
        {
          "text": "证监会查处晶华微2022年虚增收入和利润，涉嫌欺诈发行与定期报告违规；天普股份控制权变更交易中涉嫌财务造假、未按规定披露",
          "evidenceItemIds": [
            "news_334b3afbb478",
            "news_a980443bbd52"
          ]
        },
        {
          "text": "全国住建工作会议要求抓项目公司独立运行、稳妥实施销售制度改革，有力有序推进现房销售",
          "evidenceItemIds": [
            "news_5ba874b5e8a3"
          ]
        },
        {
          "text": "美股道指重回50000点、纳指收复25000点，10年期美债收益率站稳5%（12月23日5.03%），但花旗提示AI投资放缓早期信号",
          "evidenceItemIds": [
            "news_0b0a287c263b",
            "news_1f9b5cefe49c"
          ]
        }
      ]
    },
    "eventChain": {
      "summary": "本周资讯沿三条线索展开：监管执法收紧、AI产业链预期转弱、跨境财富管理产品兑付风险暴露，三条线索分别对应资本市场制度、科技产业资本开支与居民财富安全。",
      "chains": [
        {
          "title": "财务造假执法与信息披露监管",
          "causalLink": "两案均为证监会针对上市公司财务造假与信息未按规定披露的执法行动，共同指向信息披露监管趋严",
          "evidenceItemIds": [
            "news_334b3afbb478",
            "news_a980443bbd52"
          ],
          "nodes": [
            "晶华微2022年披露文件虚增收入和利润被作出行政处罚事先告知",
            "天普股份及收购人中昊芯英在控制权变更交易中涉嫌财务造假、未按规定披露被立案调查"
          ]
        },
        {
          "title": "AI产业链的需求与供给两端变化",
          "causalLink": "两条分别反映需求端订单放缓与供给端管制收紧，共同构成AI投资热度可能回落的信号，并可能推高中国企业获取算力成本",
          "evidenceItemIds": [
            "news_1f9b5cefe49c",
            "news_265ddcb22200"
          ],
          "nodes": [
            "花旗研究认为美国计算机和电子设备订单与出货增速回落，释放AI投资见顶早期信号",
            "美国火线收紧AI产业链出口管制，短期加大全球AI产业链价格下行压力"
          ]
        },
        {
          "title": "房地产销售模式过渡",
          "causalLink": "同一次会议部署的两项内容，指向商品房销售制度由现行模式向现房销售过渡",
          "evidenceItemIds": [
            "news_5ba874b5e8a3"
          ],
          "nodes": [
            "全国住房城乡建设工作会议提出抓销售制度改革的稳妥实施",
            "会议提出有力有序推进现房销售"
          ]
        }
      ]
    },
    "industryImpact": {
      "quadrants": {
        "insurance": {
          "level": "medium",
          "summary": "保险纠纷举证责任规则被系统梳理，数字金融纠纷向小额化集中，理赔与线上展业合规压力上升。",
          "items": [
            {
              "title": "保险纠纷中的举证责任分配",
              "impact": "明确保险事故发生、损失范围由被保险人/受益人举证，免责事由由保险公司举证，免责条款须经提示说明才生效，直接影响理赔争议裁判结果",
              "suggestion": "insurer应留存免责条款提示说明与投保确认的完整证据链",
              "evidenceItemIds": [
                "news_979c55158ef5"
              ]
            },
            {
              "title": "数字金融纠纷多发：小额超过六成，银行信贷最多",
              "impact": "数字金融纠纷小额占比超六成、银行信贷类最多，反映线上签约与信息披露环节是争议高发点",
              "suggestion": "优化线上投保与理赔流程中的告知与留痕，降低小额纠纷发生率",
              "evidenceItemIds": [
                "news_088af4cb2e4c"
              ]
            }
          ]
        },
        "pe": {
          "level": "medium",
          "summary": "财务造假与控制权变更交易监管趋严抬高合规成本，产业资本则向精密制造上游延伸。",
          "items": [
            {
              "title": "中国证监会严肃查处晶华微财务造假案件",
              "impact": "虚增收入利润、涉嫌欺诈发行被作出行政处罚事先告知，拟上市及已上市公司财务合规成本上升",
              "suggestion": "投资尽调中强化收入与利润的真实性核查，关注申报期财务异常",
              "evidenceItemIds": [
                "news_334b3afbb478"
              ]
            },
            {
              "title": "中国证监会严肃查处中昊芯英、天普股份及相关主体重大违法案件",
              "impact": "上市公司控制权变更交易中的财务造假与信披违规被立案调查，并购重组交易结构合规要求提高",
              "suggestion": "交易文件中增设信披承诺与违规责任条款，前置核查标的公司财务",
              "evidenceItemIds": [
                "news_a980443bbd52"
              ]
            },
            {
              "title": "马斯克为什么要买一家亏损的德国机床厂？",
              "impact": "特斯拉拟收购陷入经营困境的德国机床商EMAG相关资产，获取机器人执行器所需精密加工技术，显示产业资本向上游精密制造延伸",
              "suggestion": "关注具备精密加工技术但经营困境的标的整合机会",
              "evidenceItemIds": [
                "news_acffc6f25904"
              ]
            }
          ]
        },
        "banking": {
          "level": "medium",
          "summary": "美国家庭资产向股市高度集中、AI资本开支现放缓信号，银行资产质量与负债成本面临双向变化。",
          "items": [
            {
              "title": "数字金融纠纷多发：小额超过六成，银行信贷最多",
              "impact": "银行信贷类纠纷在数字金融纠纷中占比最高，线上信贷业务合规与消保压力上升",
              "suggestion": "强化线上信贷产品信息披露与适当性管理",
              "evidenceItemIds": [
                "news_088af4cb2e4c"
              ]
            },
            {
              "title": "美国居民股票持仓规模，已经超过互联网泡沫时期",
              "impact": "美国股票占美国家庭资产54%、家庭股票持仓相当于GDP的231%，居民资产负债表对市场波动更敏感",
              "suggestion": "关注美股波动向居民消费与信用风险的传导",
              "evidenceItemIds": [
                "news_637887350f21"
              ]
            },
            {
              "title": "花旗看到AI投资放缓早期信号：美国计算机和电子设备订单增速回落",
              "impact": "AI相关商业投资支撑力度减弱，若延续可能影响银行对科技相关企业的授信与资产质量判断",
              "suggestion": "对AI产业链客户授信设置动态复核机制",
              "evidenceItemIds": [
                "news_1f9b5cefe49c"
              ]
            }
          ]
        },
        "trust": {
          "level": "high",
          "summary": "跨境家族办公室渠道出现\"假存单\"兑付危机，投资者集体维权，跨境财富管理信任基础受损。",
          "items": [
            {
              "title": "香港又现跨境投资者集体维权 家办涉\"假存单\"陷兑付危机",
              "impact": "产品被包装为\"大额存单\"承诺高息稳定回报，实际陷入兑付危机并引发集体维权，跨境财富管理产品真实性风险暴露",
              "suggestion": "对跨境\"存单\"类产品核实发行主体、监管资质与底层资产，避免仅凭高息承诺配置",
              "evidenceItemIds": [
                "news_81c0725ab3ef"
              ]
            },
            {
              "title": "美国居民股票持仓规模，已经超过互联网泡沫时期",
              "impact": "美国家庭资产中股票占比达54%，财富管理配置结构进一步向权益倾斜，波动风险同步放大",
              "suggestion": "在跨境资产配置中重新评估权益仓位与流动性安排",
              "evidenceItemIds": [
                "news_637887350f21"
              ]
            }
          ]
        }
      }
    },
    "weeklyTrends": {
      "summary": "本周资讯集中在三条主线：监管执法持续收紧、AI产业链预期转弱、跨境财富管理兑付风险暴露，同时房地产销售制度改革进入推进阶段。",
      "trends": [
        {
          "topic": "上市公司财务造假执法力度",
          "evidence": "证监会分别对晶华微作出行政处罚事先告知、对天普股份及中昊芯英立案调查，均涉财务造假与信披违规",
          "evidenceItemIds": [
            "news_334b3afbb478",
            "news_a980443bbd52"
          ],
          "direction": "上升"
        },
        {
          "topic": "AI投资与产业链管制",
          "evidence": "花旗指出美国计算机和电子设备订单与出货增速回落，美国同时收紧AI产业链出口管制",
          "evidenceItemIds": [
            "news_1f9b5cefe49c",
            "news_265ddcb22200"
          ],
          "direction": "下降"
        },
        {
          "topic": "跨境财富管理产品兑付",
          "evidence": "香港家办\"港湾尊享\"产品被包装为大额存单却陷兑付危机，引发跨境投资者集体维权",
          "evidenceItemIds": [
            "news_81c0725ab3ef"
          ],
          "direction": "下降"
        },
        {
          "topic": "金融消费纠纷与举证合规",
          "evidence": "保险纠纷举证责任分配规则被梳理，数字金融纠纷中小额占比超六成、银行信贷类最多",
          "evidenceItemIds": [
            "news_979c55158ef5",
            "news_088af4cb2e4c"
          ],
          "direction": "上升"
        }
      ]
    },
    "insurancePlanner": {
      "summary": "强化免责条款说明与跨境产品风险教育，规范销售行为",
      "talkingPoints": [
        {
          "topic": "保险纠纷中免责条款的提示与明确说明义务",
          "point": "根据公开裁判规则，保险公司若未能充分履行免责条款的提示和明确说明义务，免责主张通常难以获得支持，这将直接影响公司赔付成本与声誉。",
          "action": "检视现有保单的销售录音录像、投保提示书等留痕材料，在后续规划中主动向客户明确说明免责范围。",
          "evidenceItemIds": [
            "news_979c55158ef5"
          ]
        },
        {
          "topic": "数字金融纠纷高发的风险提示",
          "point": "当前数字金融纠纷呈现小额化特征且多涉及银行信贷，提示我们在为客户配置线上金融产品时需更加审慎。",
          "action": "在客户沟通中重点强调合同条款确认与保留交易记录的重要性，尤其对老年客户加强风险教育。",
          "evidenceItemIds": [
            "news_088af4cb2e4c"
          ]
        },
        {
          "topic": "跨境理财产品的合规性核查",
          "point": "近期香港跨境投资者集体维权且涉及“假存单”兑付危机，提醒我们非持牌跨境金融产品存在极大兑付风险。",
          "action": "严格禁止向客户推介任何未获批准的境外理财产品，对客户主动询问的跨境投资需求进行合规引导。",
          "evidenceItemIds": [
            "news_81c0725ab3ef"
          ]
        }
      ]
    },
    "peOperations": {
      "summary": "关注房地产与AI产业政策变动，加强被投企业合规审查",
      "talkingPoints": [
        {
          "topic": "房地产销售制度改革带来的现金流影响",
          "point": "监管层正稳妥推进现房销售制度，从预售向现售转型将显著拉长房地产开发企业的资金回笼周期。",
          "action": "评估被投房地产企业的存货去化能力与现金流压力，完善项目公司的独立运行方案。",
          "evidenceItemIds": [
            "news_5ba874b5e8a3"
          ]
        },
        {
          "topic": "加强被投企业财务真实性审查",
          "point": "监管部门持续高压打击欺诈发行与财务造假，若被投企业存在信披违规将面临重大退市及赔偿责任风险。",
          "action": "要求被投企业完善内控制度，定期聘请第三方审计机构对核心财务数据进行专项复核。",
          "evidenceItemIds": [
            "news_334b3afbb478",
            "news_a980443bbd52"
          ]
        },
        {
          "topic": "美国家庭杠杆与全球资产配置风险",
          "point": "美国家庭股票持仓占资产比例已攀升至高位，潜在的资产价格波动可能反噬全球私募股权基金的退出收益。",
          "action": "在配置跨境资产时，需提前对冲汇率与权益市场回调风险，优化资产组合结构。",
          "evidenceItemIds": [
            "news_637887350f21"
          ]
        }
      ]
    },
    "marketOutlook": {
      "summary": "AI投资增速存疑与贸易管制加剧，关注结构性机会",
      "outlooks": [
        {
          "topic": "AI产业链投资增速面临放缓信号",
          "content": "",
          "evidenceItemIds": [
            "news_1f9b5cefe49c",
            "news_265ddcb22200"
          ]
        },
        {
          "topic": "美股持仓高位下的潜在回调风险",
          "content": "",
          "evidenceItemIds": [
            "news_637887350f21"
          ]
        },
        {
          "topic": "房地产新模式与地方经济结构转型",
          "content": "",
          "evidenceItemIds": [
            "news_5ba874b5e8a3",
            "news_6d5d6bf5d45c"
          ]
        }
      ]
    }
  }
};
window.KEYWORD_INDEX = {
  "保险": [
    "news_55df3696650f",
    "news_979c55158ef5",
    "news_bcd37ea229b3",
    "news_fbdfd8dc2310",
    "news_fce557b8a774",
    "news_efe4abfc8365",
    "news_a9dd50199d4e",
    "news_276516eaa957",
    "news_746023ef10dc"
  ],
  "险企": [
    "news_7ad6bee4dae8"
  ],
  "保费": [
    "news_ed939c8117ee"
  ],
  "赔付": [
    "news_87725d39d1f3",
    "news_a9dd50199d4e"
  ],
  "理赔": [
    "news_a9dd50199d4e"
  ],
  "保单": [
    "news_fbdfd8dc2310",
    "news_efe4abfc8365",
    "news_a9dd50199d4e",
    "news_b15d23a5383e"
  ],
  "保险业": [
    "news_efe4abfc8365"
  ],
  "保险公司": [
    "news_979c55158ef5",
    "news_bcd37ea229b3",
    "news_fce557b8a774",
    "news_a9dd50199d4e"
  ],
  "年金": [
    "news_bcd37ea229b3"
  ],
  "重疾险": [
    "news_87725d39d1f3"
  ],
  "寿险": [
    "news_efe4abfc8365",
    "news_7ad6bee4dae8",
    "news_bd736dca9534"
  ],
  "终身寿险": [
    "news_efe4abfc8365"
  ],
  "分红险": [
    "news_efe4abfc8365"
  ],
  "百万医疗": [
    "news_ed939c8117ee"
  ],
  "意外险": [
    "news_a9dd50199d4e"
  ],
  "医疗险": [
    "news_ed939c8117ee"
  ],
  "太保": [
    "news_bd736dca9534"
  ],
  "银行": [
    "news_fb4918125d9a",
    "news_088af4cb2e4c",
    "news_a1eaeead8ed5",
    "news_5ba874b5e8a3",
    "news_f1f955986b13",
    "news_fce557b8a774",
    "news_a586b7444c0f",
    "news_6d722d1f7468",
    "news_d50a34bd5ad7",
    "news_dabc2cbd7970"
  ],
  "央行": [
    "news_90f9fb506214",
    "news_4e97384dd747",
    "news_fce557b8a774",
    "news_0a0bb202924e",
    "news_a586b7444c0f",
    "news_159cf3170252",
    "news_6d722d1f7468",
    "news_dabc2cbd7970",
    "news_78acf9b29804"
  ],
  "商业银行": [
    "news_a1eaeead8ed5"
  ],
  "利率": [
    "news_90f9fb506214",
    "news_fb4918125d9a",
    "news_fbdfd8dc2310",
    "news_a1eaeead8ed5",
    "news_b430943ef959",
    "news_b6ee0794f852",
    "news_4e97384dd747",
    "news_159cf3170252",
    "news_319c09cb1306"
  ],
  "存款利率": [
    "news_4e97384dd747"
  ],
  "逆回购": [
    "news_37e9a9ddd816"
  ],
  "降息": [
    "news_1f9b5cefe49c",
    "news_4e97384dd747",
    "news_53098933c7b9"
  ],
  "加息": [
    "news_fbdfd8dc2310",
    "news_b430943ef959",
    "news_b6ee0794f852",
    "news_4e97384dd747",
    "news_159cf3170252",
    "news_ac6ddf8f2062",
    "news_53098933c7b9"
  ],
  "流动性": [
    "news_2339bb769f79",
    "news_efe4abfc8365"
  ],
  "存款": [
    "news_4e97384dd747",
    "news_fce557b8a774"
  ],
  "大额存单": [
    "news_81c0725ab3ef"
  ],
  "股票": [
    "news_6c1ed9836215",
    "news_47b219558b5f",
    "news_47b363724344",
    "news_637887350f21",
    "news_e689397c142a",
    "news_cf37500aa9a8"
  ],
  "A股": [
    "news_bc8650d9b856",
    "news_f646dad8bf6e",
    "news_c8990814ca55",
    "news_1a181649e2e8",
    "news_d43614885e6c",
    "news_630411429be6"
  ],
  "港股": [
    "news_c99e7dae69b9",
    "news_5af54b486ee7",
    "news_4b689fdc6a97",
    "news_dd589fb4b833",
    "news_6d722d1f7468",
    "news_fb28d3ba31ec"
  ],
  "美股": [
    "news_637887350f21",
    "news_e689397c142a",
    "news_6fcf33ffd8ac",
    "news_6d722d1f7468",
    "news_0b0a287c263b"
  ],
  "指数": [
    "news_f65fadd465dd",
    "news_c99e7dae69b9",
    "news_2f522d3e193f",
    "news_fc9023a41c31",
    "news_1a181649e2e8",
    "news_5af54b486ee7",
    "news_d43614885e6c",
    "news_ac6ddf8f2062",
    "news_630411429be6",
    "news_be28d12d2523",
    "news_6d722d1f7468",
    "news_0b0a287c263b"
  ],
  "ETF": [
    "news_edc5caea70d8",
    "news_ac1170c42bf7"
  ],
  "对冲基金": [
    "news_637887350f21",
    "news_53621d4d2493"
  ],
  "债券": [
    "news_a1eaeead8ed5",
    "news_f1f955986b13"
  ],
  "国债": [
    "news_90f9fb506214",
    "news_53098933c7b9",
    "news_04464a5c2550",
    "news_ab73a848aa64"
  ],
  "地方债": [
    "news_0a0bb202924e"
  ],
  "期货": [
    "news_41afe712bbab",
    "news_9aa10738b9b9",
    "news_9abd98da028f"
  ],
  "IPO": [
    "news_4795dde1361a"
  ],
  "上市": [
    "news_f646dad8bf6e",
    "news_c8990814ca55",
    "news_2f522d3e193f",
    "news_286c76bd9905",
    "news_edc5caea70d8",
    "news_d43614885e6c",
    "news_bba88c7873e0",
    "news_a980443bbd52",
    "news_334b3afbb478"
  ],
  "退市": [
    "news_24cee17ac2bb",
    "news_334b3afbb478"
  ],
  "定增": [
    "news_9e6ece6430fe",
    "news_efe4abfc8365"
  ],
  "增持": [
    "news_a1eaeead8ed5",
    "news_edc5caea70d8",
    "news_6d722d1f7468"
  ],
  "回购": [
    "news_6c1ed9836215",
    "news_bc8650d9b856",
    "news_d2e59124bd67",
    "news_a4d36ef42da9",
    "news_67cc478bc01c",
    "news_78832df9fa0d",
    "news_37e9a9ddd816"
  ],
  "券商": [
    "news_30ca129dc3fc",
    "news_f8af57c6b63c"
  ],
  "投行": [
    "news_f8af57c6b63c"
  ],
  "投资者": [
    "news_90f9fb506214",
    "news_65c183480b5c",
    "news_f964de9428c1",
    "news_17f66be14707",
    "news_81c0725ab3ef",
    "news_e689397c142a",
    "news_4be45d0f46df",
    "news_4d5f792993ad"
  ],
  "散户": [
    "news_e689397c142a"
  ],
  "机构": [
    "news_a04142ca0eb1",
    "news_4795dde1361a",
    "news_6d5d6bf5d45c",
    "news_73cba35649cd",
    "news_ef494e6b9962",
    "news_30ca129dc3fc",
    "news_fd495bcf2b11",
    "news_a1eaeead8ed5",
    "news_6266d9c7a0f3",
    "news_70dd4e681480",
    "news_b86718745878",
    "news_82187f63834e",
    "news_faa16aa2e10c",
    "news_ca66c4978ff4",
    "news_6d722d1f7468",
    "news_c1ada666321a"
  ],
  "监管": [
    "news_70dd4e681480",
    "news_faa16aa2e10c",
    "news_cf556de7f9e0"
  ],
  "证监会": [
    "news_4795dde1361a",
    "news_6d722d1f7468",
    "news_a980443bbd52",
    "news_4c461c2fb340",
    "news_334b3afbb478"
  ],
  "深交所": [
    "news_6d722d1f7468"
  ],
  "上交所": [
    "news_334b3afbb478"
  ],
  "港交所": [
    "news_56c9d159c19b",
    "news_32152b366556",
    "news_c99e7dae69b9",
    "news_dd589fb4b833"
  ],
  "合规": [
    "news_93bd79583cb2",
    "news_cf556de7f9e0"
  ],
  "处罚": [
    "news_334b3afbb478"
  ],
  "整改": [
    "news_20a418dd1ff8"
  ],
  "通报": [
    "news_c785a61d2ade"
  ],
  "条款": [
    "news_55df3696650f",
    "news_979c55158ef5",
    "news_bcd37ea229b3",
    "news_265ddcb22200"
  ],
  "办法": [
    "news_bcd37ea229b3",
    "news_fbdfd8dc2310"
  ],
  "通知": [
    "news_7199ee39ea91"
  ],
  "指引": [
    "news_30ca129dc3fc",
    "news_81c0725ab3ef",
    "news_4c461c2fb340"
  ],
  "意见": [
    "news_1fbe22262608",
    "news_3e74cf05ef96"
  ],
  "规定": [
    "news_7199ee39ea91",
    "news_a980443bbd52"
  ],
  "条例": [
    "news_82ceb8a17db2",
    "news_93bd79583cb2"
  ],
  "法规": [
    "news_a980443bbd52"
  ],
  "解读": [
    "news_73cba35649cd",
    "news_4c461c2fb340"
  ],
  "经济": [
    "news_9842491b3d7a",
    "news_65c183480b5c",
    "news_fb4918125d9a",
    "news_8e34ffc962c4",
    "news_b0b4d011f229",
    "news_3d76491f004e",
    "news_1f9b5cefe49c",
    "news_e362210229ce",
    "news_17f66be14707",
    "news_b6ee0794f852",
    "news_0a0bb202924e",
    "news_637887350f21",
    "news_a586b7444c0f",
    "news_265ddcb22200",
    "news_79bbb1685a09",
    "news_cf37500aa9a8",
    "news_f2e2ac1ecbd8",
    "news_4c461c2fb340"
  ],
  "经济运行": [
    "news_8e34ffc962c4",
    "news_4c461c2fb340"
  ],
  "稳增长": [
    "news_f2e2ac1ecbd8"
  ],
  "高质量发展": [
    "news_3d76491f004e",
    "news_6d722d1f7468"
  ],
  "GDP": [
    "news_052d6ea5380c",
    "news_d885d3330587",
    "news_637887350f21"
  ],
  "CPI": [
    "news_0a0bb202924e"
  ],
  "信贷": [
    "news_088af4cb2e4c",
    "news_04464a5c2550"
  ],
  "外贸": [
    "news_37f7ba6f701f"
  ],
  "货币政策": [
    "news_fb4918125d9a",
    "news_b430943ef959",
    "news_a586b7444c0f",
    "news_6d722d1f7468",
    "news_78acf9b29804"
  ],
  "财政政策": [
    "news_fb4918125d9a"
  ],
  "产业政策": [
    "news_fb4918125d9a"
  ],
  "汇率": [
    "news_4e97384dd747"
  ],
  "人民币": [
    "news_678f8016677d",
    "news_bc8650d9b856",
    "news_fd495bcf2b11",
    "news_687bc6589b28",
    "news_e362210229ce"
  ],
  "跨境": [
    "news_81c0725ab3ef"
  ],
  "美元": [
    "news_90f9fb506214",
    "news_459b54b539d2",
    "news_bca92779196d",
    "news_78e16e7f0142",
    "news_fbdfd8dc2310",
    "news_2f522d3e193f",
    "news_47b219558b5f",
    "news_6266d9c7a0f3",
    "news_70dd4e681480",
    "news_d24f4ee4583a",
    "news_47b363724344",
    "news_f96aeb3bcf75",
    "news_043642a98b26",
    "news_159cf3170252",
    "news_04464a5c2550",
    "news_dd589fb4b833",
    "news_ac1170c42bf7",
    "news_ab73a848aa64",
    "news_37e9a9ddd816",
    "news_c3757ffc2852",
    "news_9abd98da028f",
    "news_4d5f792993ad"
  ],
  "欧元": [
    "news_cdc7b87277fb",
    "news_acffc6f25904"
  ],
  "日元": [
    "news_90f9fb506214",
    "news_6f7f2f7fd08d",
    "news_f5f99344fce7",
    "news_e362210229ce",
    "news_159cf3170252"
  ],
  "通胀": [
    "news_b6ee0794f852",
    "news_ac6ddf8f2062",
    "news_79bbb1685a09",
    "news_0b0a287c263b",
    "news_78acf9b29804",
    "news_ab73a848aa64"
  ],
  "通缩": [
    "news_0a0bb202924e"
  ],
  "房地产": [
    "news_b0b4d011f229",
    "news_9afb4a4f69c3",
    "news_5ba874b5e8a3",
    "news_3d76491f004e",
    "news_f1f955986b13",
    "news_cf556de7f9e0",
    "news_f2e2ac1ecbd8"
  ],
  "地产": [
    "news_b0b4d011f229",
    "news_9afb4a4f69c3",
    "news_5ba874b5e8a3",
    "news_3d76491f004e",
    "news_f1f955986b13",
    "news_0d4212fed1b6",
    "news_24cee17ac2bb",
    "news_0a0bb202924e",
    "news_cf556de7f9e0",
    "news_f2e2ac1ecbd8"
  ],
  "楼市": [
    "news_0d4212fed1b6"
  ],
  "住房": [
    "news_8df9ced7b34c",
    "news_7199ee39ea91",
    "news_82ceb8a17db2",
    "news_a8f2ab378f5d",
    "news_b0b4d011f229",
    "news_9afb4a4f69c3",
    "news_5ba874b5e8a3",
    "news_5204e9fe1a6b",
    "news_99fbe3f9776b",
    "news_3d76491f004e",
    "news_b78a86e7332b",
    "news_0d4212fed1b6"
  ],
  "消费": [
    "news_052d6ea5380c",
    "news_88eff6ed82e8",
    "news_24cee17ac2bb",
    "news_d146afd37cb8",
    "news_ac6ddf8f2062",
    "news_79bbb1685a09"
  ],
  "投资": [
    "news_90f9fb506214",
    "news_65c183480b5c",
    "news_f964de9428c1",
    "news_73cba35649cd",
    "news_5ba874b5e8a3",
    "news_1f9b5cefe49c",
    "news_5af54b486ee7",
    "news_d885d3330587",
    "news_17f66be14707",
    "news_70dd4e681480",
    "news_b6ee0794f852",
    "news_4e97384dd747",
    "news_81c0725ab3ef",
    "news_265ddcb22200",
    "news_e689397c142a",
    "news_dd589fb4b833",
    "news_cf37500aa9a8",
    "news_4be45d0f46df",
    "news_ed475833d2d1",
    "news_ac1170c42bf7",
    "news_4d5f792993ad",
    "news_7ad6bee4dae8"
  ],
  "出口": [
    "news_2687a6e37b4b",
    "news_267c5750c38f",
    "news_79330c0ae002",
    "news_efe4abfc8365",
    "news_265ddcb22200"
  ],
  "贸易": [
    "news_2339bb769f79",
    "news_267c5750c38f",
    "news_adcdf0a2a4a9",
    "news_79330c0ae002",
    "news_0b0a287c263b",
    "news_c3757ffc2852"
  ],
  "产业链": [
    "news_1fbe22262608",
    "news_4795dde1361a",
    "news_265ddcb22200",
    "news_acffc6f25904"
  ],
  "供应链": [
    "news_4ab89e32c791",
    "news_d24f4ee4583a",
    "news_acffc6f25904"
  ],
  "就业": [
    "news_7199ee39ea91",
    "news_8e34ffc962c4",
    "news_82ceb8a17db2",
    "news_3d76491f004e",
    "news_f2e2ac1ecbd8"
  ],
  "收入": [
    "news_052d6ea5380c",
    "news_6f7f2f7fd08d",
    "news_2687a6e37b4b",
    "news_ef494e6b9962",
    "news_0d4212fed1b6",
    "news_0a0bb202924e",
    "news_043642a98b26",
    "news_a980443bbd52",
    "news_334b3afbb478"
  ],
  "黄金": [
    "news_88eff6ed82e8"
  ],
  "金价": [
    "news_88eff6ed82e8",
    "news_efe4abfc8365"
  ],
  "原油": [
    "news_41afe712bbab",
    "news_f1f955986b13",
    "news_0b0a287c263b",
    "news_9aa10738b9b9",
    "news_73c6d6b37b4f"
  ],
  "工业": [
    "news_1fbe22262608",
    "news_d567202e0675",
    "news_fc9023a41c31",
    "news_4ab89e32c791",
    "news_043642a98b26",
    "news_acffc6f25904",
    "news_0b0a287c263b"
  ],
  "利润": [
    "news_9842491b3d7a",
    "news_47b363724344",
    "news_a980443bbd52",
    "news_334b3afbb478"
  ],
  "股市": [
    "news_f646dad8bf6e",
    "news_79330c0ae002",
    "news_637887350f21"
  ],
  "美联储": [
    "news_fbdfd8dc2310",
    "news_f1f955986b13",
    "news_1f9b5cefe49c",
    "news_b430943ef959",
    "news_b6ee0794f852",
    "news_4e97384dd747",
    "news_ac6ddf8f2062",
    "news_53098933c7b9",
    "news_37e9a9ddd816"
  ],
  "欧央行": [
    "news_a586b7444c0f"
  ],
  "资管": [
    "news_d43614885e6c"
  ],
  "现金管理": [
    "news_d43614885e6c"
  ],
  "权益": [
    "news_7199ee39ea91",
    "news_286c76bd9905"
  ],
  "募集": [
    "news_334b3afbb478"
  ],
  "认购": [
    "news_d43614885e6c"
  ]
};
