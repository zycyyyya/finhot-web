// finhot auto-generated data - powered by RSSHub + financial sources + Zhihu OpenAPI
// Generated: 2027-01-01T07:38:25.020Z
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
  "date": "2027-01-01",
  "generatedAt": "2027-01-01T07:38:25.020Z",
  "lead": "今日新增 60 条，共 150 条精选资讯",
  "items": [
    {
      "title": "2026年，金银史诗级暴跌",
      "sourceUrl": "https://wallstreetcn.com/articles/3789370",
      "publishedAt": "2027-01-01T07:20:46.000Z",
      "fetchedAt": "2027-01-01T07:34:21.698Z",
      "timeConfidence": "source",
      "summary": "2026年，黄金和白银由年初的历史高位急转直下，以美元计的年度下跌金额双双创下纪录。加息预期、通胀压力、美元走强和获利资金撤离，终结了此前的涨势。\n道琼斯市场数据显示，周四（2026年12月31日）收盘，Comex黄金2026全年下跌17.13%，报3584.70美元/盎司，创2013年以来最大年度跌幅。Comex白银全年重挫39.48%，报42.442美元，跌幅为1981年以来最大。\n两大贵金属",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f36de29a6229",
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
      "title": "韩国12月芯片出口暴增258.5%创历史新高",
      "sourceUrl": "https://www.cls.cn/detail/2579210",
      "publishedAt": "2027-01-01T06:59:12.000Z",
      "fetchedAt": "2027-01-01T07:35:11.471Z",
      "timeConfidence": "source",
      "summary": "【韩国12月芯片出口暴增258.5%创历史新高】财联社1月1日电，韩国产业通商资源部最新数据显示，受全球AI数据中心建设及下游补库需求强劲拉动，韩国12月半导体出口额同比暴增258.5%至744.5亿美元，创单月历史新高，占当月总出口额的52.7%；全年芯片出口额达5342亿美元，同比增长约208%。同期，AI服务器带动计算机出口飙升421.9%，相关钢铁与机械出口亦同步走高。但存储芯片涨价推高了",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_268bbb5e5cf8",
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
      "title": "2027首个“生娃红包”：无痛分娩全国报销，生育保险扩围",
      "sourceUrl": "https://www.yicai.com/news/103516433.html",
      "publishedAt": "2027-01-01T06:55:25.000Z",
      "fetchedAt": "2027-01-01T07:34:53.022Z",
      "timeConfidence": "source",
      "summary": "新年伊始，从“生得起”到“少受痛”，医保生育保障正在把过去散落在各地的政策试点，变成更具稳定性的制度安排。2027年1月1日，我国首部医保领域专门法律《中华人民共和国医疗保障法》正式施行，推进扩大生育保险覆盖范围，未就业配偶可享受生育医疗费待遇等政策明确写入法律条文。国家医保局在1月1日发布的新年贺词中表示，围绕人口高质量发展战略，全国基本实现生育保险政策范围内住院分娩“无自付”，分娩镇痛、辅助生",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_982da34e9929",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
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
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
        "时效性高"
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "财联社1月1日电，印度12月商品及服务税收入为2.16万亿卢比，同比增长24%。",
      "sourceUrl": "https://www.cls.cn/detail/2579208",
      "publishedAt": "2027-01-01T06:55:03.000Z",
      "fetchedAt": "2027-01-01T07:35:11.471Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，印度12月商品及服务税收入为2.16万亿卢比，同比增长24%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8887ec667de6",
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
      "title": "广州地铁客流再破全国纪录",
      "sourceUrl": "https://www.cls.cn/detail/2579206",
      "publishedAt": "2027-01-01T06:34:29.000Z",
      "fetchedAt": "2027-01-01T06:43:35.043Z",
      "timeConfidence": "source",
      "summary": "【广州地铁客流再破全国纪录】财联社1月1日电，记者从广州地铁获悉，2026年12月31日，广州地铁线网总客运量达1415.23万人次，刷新广州以及全国地铁单日客运量历史纪录。此前，全国地铁最高客运量纪录也是由广州地铁创造，是2025年12月31日的1409.32万人次。此外，昨日广东城际客运量为33.23万人次，有轨电车客运量为3.07万人次。 (21世纪经济报道)",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_09a20b798fe9",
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
      "title": "泽连斯基再批“星链”限速对乌克兰“不公平”",
      "sourceUrl": "https://www.cls.cn/detail/2579199",
      "publishedAt": "2027-01-01T06:00:03.000Z",
      "fetchedAt": "2027-01-01T06:43:35.043Z",
      "timeConfidence": "source",
      "summary": "【泽连斯基再批“星链”限速对乌克兰“不公平”】财联社1月1日电，乌克兰总统泽连斯基2026年12月31日再次提及美国太空探索技术公司(SpaceX)对乌方使用“星链”和“星盾”系统限速一事，称这对乌方“不公平”。“星盾”是“星链”系统的军用版本，主要为美国政府和军方服务。乌方去年10月起多次通报，搭载“星盾”终端的航空器时速一旦超过160公里就会遭遇“断网”，导致乌军多项任务中断。去年12月，Sp",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_846c7ce244cb",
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
      "title": "晓数点丨券商1月金股出炉，涉及消费、半导体等领域",
      "sourceUrl": "https://www.yicai.com/news/103516404.html",
      "publishedAt": "2027-01-01T05:56:15.000Z",
      "fetchedAt": "2027-01-01T06:43:50.293Z",
      "timeConfidence": "source",
      "summary": "截至发稿，10余家券商公布了1月月度投资组合，涉及消费、工业、半导体等多个领域。\n\n\n\n哪些个股收获点名最多？\n\n据不完全统计，在各家券商的“金股”名单中，美的集团最受机构青睐，入围了4家券商的推荐名单，北方华创、中航沈飞、恒立液压均获得3家券商推荐。\n\n其中，恒立液压在去年12月内涨幅最高，股价累计涨超18%，最新收盘价报116.92元；北方华创去年12月震荡走低，月度累计下跌超10%，最新收盘",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_988a85c3cb54",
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
      "title": "增额终身寿险的实际收益怎么算?IRR达到多少算不错?奶爸保把“现金流表”和“预定利率”这两件事拆开说",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2122329527644955568",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2122329527644955568?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2027-01-01T05:54:23.000Z",
      "fetchedAt": "2027-01-01T06:42:44.518Z",
      "timeConfidence": "edited",
      "summary": "增额终身寿险的宣传页上，“复利2.0%”“有效保额按比例递增”“长期IRR接近2%”这些说法出现的频率极高。但很多投保人拿到一份利益演示表之后，并不清楚那个IRR数字到底是怎么算出来的，也不清楚“IRR 1.95%”和“IRR 1.99%”之间到底意味着多大的实际差距，更不清楚“预定利率2.0%”和“你到手的IRR”为什么不是同一个数字。 先把结论放在前面：增额终身寿险的实际收益，看的是“现金价值IRR”，不是“有效保额递增比例”，也不是“预定利率”。 2026年到2027年",
      "zhihuContentId": "344962365570247240",
      "zhihuContentType": "Article",
      "zhihuAuthority": "2",
      "authorName": "保萍儿",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.6619984
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_cada49a8add2",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 65,
      "rawScore": 83,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 5,
        "recency": 15,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "quantity": 5
      },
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
          "score": 58,
          "reasons": [
            "命中保险运营核心主题 1 项",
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
      "attentionScore": 65,
      "llmScores": [
        61,
        69
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "保利以微弱优势蝉联2026年房企销冠 万科跌出千亿元阵营",
      "sourceUrl": "https://www.caixin.com/2027-01-01/102521337.html",
      "publishedAt": "2027-01-01T05:54:20.000Z",
      "fetchedAt": "2027-01-01T06:42:45.062Z",
      "timeConfidence": "source",
      "summary": "2023年，保利、万科、中海分列中国房企销售榜前三位。如今，保利与中海的销售规模已相差无几，万科则跌出前十\n       　　【财新网】2026年，保利发展（600048.SH）和中国海外发展（00688.HK，下称“中海地产”）的全年销售额双双超过2300亿元。两家房企仅有3.7亿元的差距，不及各自一天的平均销售额。\n　　2026年12月31日晚间，中指研究院、克而瑞、普睿研究中心等多家房地产研",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_cde497bd4ed9",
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
      "title": "巴斯夫印度农业业务分拆方案于今日正式生效",
      "sourceUrl": "https://www.36kr.com/newsflashes/4137120013870857",
      "publishedAt": "2027-01-01T05:54:01.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "巴斯夫印度公司（BASF India Limited）拆分其农业解决方案业务的计划于今日（2027年1月1日）正式生效。根据安排方案，该农业业务已剥离并入独立实体巴斯夫农业解决方案印度有限公司（BASIL）。巴斯夫印度合资格股东将按1：1的比例获配新公司股份，BASIL随后将在印度孟买证券交易所（BSE）和国家证券交易所（NSE）独立挂牌上市。（新浪财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_53f5e9af264f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 28,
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
      "title": "中汽协：坚决反对美《2026年网联汽车安全法案》成法",
      "sourceUrl": "https://www.cls.cn/detail/2579194",
      "publishedAt": "2027-01-01T05:35:48.000Z",
      "fetchedAt": "2027-01-01T06:43:35.043Z",
      "timeConfidence": "source",
      "summary": "【中汽协：坚决反对美《2026年网联汽车安全法案》成法】财联社1月1日电，中国汽车工业协会1日发布声明表示，坚决反对美国《2026年网联汽车安全法案》签署成法，坚决支持中国政府采取必要措施，维护中国汽车产业合法权益，呼吁国际同仁深化沟通协作，共同维护全球汽车产业链供应链安全稳定。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_884af954883b",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 54,
      "rawScore": 54,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "韩国12月出口翻倍，芯片贡献近四分之三增量",
      "sourceUrl": "https://wallstreetcn.com/articles/3789369",
      "publishedAt": "2027-01-01T05:30:53.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "AI基础设施投资热潮推动韩国出口升至单月历史新高，半导体是最主要的增长来源，贸易顺差首次突破600亿美元。\n韩国1月1日（周五）公布的数据显示，2026年12月出口额同比增长103.3%，达到1413亿美元。其中，半导体出口增长约258%，至744.5亿美元。据测算，芯片贡献了当月出口同比增量的近四分之三。\n强劲出口为韩国创纪录的一年收官。2026年全年出口增长68.2%，达到1.19万亿美元，半",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_19a0ffe39674",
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
      "title": "跌宕起伏的2026--一文回顾过去12个月海外市场发生了什么？",
      "sourceUrl": "https://wallstreetcn.com/articles/3789365",
      "publishedAt": "2027-01-01T05:30:37.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "2026年，标普500指数全年上涨6%，但这条上涨之路远非坦途。全年有八个月收跌，却仍以年度上涨收官，这在标普历史上尚属首次。拉长时间轴来看，2026年真正主导市场的是三条主线：霍尔木兹海峡关闭引发的史上最大石油供应冲击、沃什执掌的美联储从降息转向加息，以及AI资本开支热潮撞上融资账单。\n油价、美联储与AI建设争夺同一笔稀缺的美元，谁需要融资，谁就得付出代价。高盛Tony Pasquariello",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_857cdf6f2800",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 32,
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
          "score": 76,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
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
      "attentionScore": 32,
      "llmScores": [
        25,
        38
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "大摩最新预测：2027年AI领域芯片融资规模将突破3500亿美元 同比暴涨135%",
      "sourceUrl": "https://www.cls.cn/detail/2579189",
      "publishedAt": "2027-01-01T05:24:38.000Z",
      "fetchedAt": "2027-01-01T06:43:35.043Z",
      "timeConfidence": "source",
      "summary": "【大摩最新预测：2027年AI领域芯片融资规模将突破3500亿美元 同比暴涨135%】财联社1月1日电，据媒体报道，投行摩根士丹利预测，2027年全球人工智能领域通过芯片融资募集的资金规模将达到3500亿美元，较上一年1490亿美元大增135%。报告同时预判，在AI相关信贷中，无担保企业债这类传统企业信贷占比会持续下降，以半导体为质押标的的融资占比将持续抬升。高盛则预计，2027年芯片融资规模将飙",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4afe56cc6c17",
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
      "eventId": null
    },
    {
      "title": "强监管全覆盖、强化消费者保护 《金融法》正式亮相",
      "sourceUrl": "https://finance.caixin.com/2027-01-01/102521328.html",
      "publishedAt": "2027-01-01T05:19:08.000Z",
      "fetchedAt": "2027-01-01T06:42:45.062Z",
      "timeConfidence": "source",
      "summary": "明确将金融活动全部纳入监管，坚持“管合法更要管非法、管行业必须管风险”原则，全面强化机构监管、行为监管、功能监管、穿透式监管和持续监管\n       　　【财新网】作为中国金融领域第一部管总的基础性、综合性法律，《金融法》从提出到通过历时两年多紧锣密鼓推进后，终于正式亮相。\n　　12月31日，十四届全国人大常委会第二十六次会议表决通过金融法。新华社受权发布了《中华人民共和国金融法》的全文。该法自2",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e98794f47c8b",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 40,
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
      "noiseCaps": [
        "无规模的案例与合作PR"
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
      "eventId": null
    },
    {
      "title": "历时六年 《中国人民银行法》完成修订",
      "sourceUrl": "https://finance.caixin.com/2027-01-01/102521323.html",
      "publishedAt": "2027-01-01T04:50:03.000Z",
      "fetchedAt": "2027-01-01T06:42:45.062Z",
      "timeConfidence": "source",
      "summary": "明确健全货币政策和宏观审慎政策“双支柱”调控框架、充实中央银行维护金融稳定的职能、明确数字人民币的法律地位等\n       　　【财新网】历经六年多打磨，《中国人民银行法》终于完成新一轮修订。\n　　2026年12月31日，全国人大常委会表决通过了修改《中国人民银行法》的决定，新法将于2027年4月1日起施行。\n　　从修订内容来看，本次修法重点突出以下几个方面：明确体现党对金融工作的集中统一领导、加",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a32ac888372e",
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
        "行业动态"
      ],
      "eventId": "event_d46fd4c3381e"
    },
    {
      "title": "财联社1月1日电，澳门12月幸运博彩毛收入MOP200.1亿，同比下降4.2%。澳门1-12月份幸运博彩毛收入MOP2,475.8亿，同比增长0.1%。",
      "sourceUrl": "https://www.cls.cn/detail/2579185",
      "publishedAt": "2027-01-01T04:48:24.000Z",
      "fetchedAt": "2027-01-01T06:43:35.043Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，澳门12月幸运博彩毛收入MOP200.1亿，同比下降4.2%。澳门1-12月份幸运博彩毛收入MOP2,475.8亿，同比增长0.1%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_45c88b0efd8e",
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
      "title": "严重冲击全球产供链稳定，美出口管制法案遭多国强烈反对",
      "sourceUrl": "https://www.yicai.com/news/103516399.html",
      "publishedAt": "2027-01-01T04:32:19.000Z",
      "fetchedAt": "2027-01-01T06:43:50.293Z",
      "timeConfidence": "source",
      "summary": "美国国会近日通过《2026年出口管制现代化法案》后，荷兰、欧盟等领导人纷纷表示反对，指出相关管制损害各国政策自主权，强迫欧洲公司为美政策买单，毫无正当理由，没有必要且不明智。不少美国企业也表达担忧。\n\n2026年12月28日，外交部发言人毛宁在例行记者会上表示，美方为维系自身科技霸权，不惜损害他国甚至盟友的主权和发展利益，破坏全球产业链供应链稳定，损人害己，不得人心。\n\n同日，商务部新闻发言人也表",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_be7508d431a7",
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
      "title": "大宗商品2026年回顾：欧亚天然气登顶，黄金盛极而衰，厄尔尼诺吹起农产品",
      "sourceUrl": "https://www.yicai.com/news/103516278.html",
      "publishedAt": "2027-01-01T04:30:56.000Z",
      "fetchedAt": "2027-01-01T06:43:50.293Z",
      "timeConfidence": "source",
      "summary": "2026年落下帷幕，随着伊朗战事引发了历史性能源供应危机，天然气成为去年主要大宗商品中涨幅最大的品种，而贵金属则因利率上升和美元走强而遭受严重冲击，创纪录的厄尔尼诺天气模式拖累了农作物产量，支撑了棉花、棕榈油、大豆和糖的上涨。\n\n从能源繁荣到黄金崩盘\n\n布伦特原油和美国西得克萨斯中质原油以48%和42%的涨幅收尾，这是自2021年以来最大的年度涨幅。欧亚天然气价格大涨超110%，成为全球涨幅最大的",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_beca3b5138bc",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 34,
      "rawScore": 72,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
        "evidence": 11,
        "recency": 15,
        "actionability": 10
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
          "score": 46,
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
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 34,
      "llmScores": [
        30,
        37
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "铁路12306优化候补购票功能 新增夜间兑现、预填转候补等",
      "sourceUrl": "https://www.cls.cn/detail/2579181",
      "publishedAt": "2027-01-01T04:15:12.000Z",
      "fetchedAt": "2027-01-01T06:43:35.043Z",
      "timeConfidence": "source",
      "summary": "【铁路12306优化候补购票功能 新增夜间兑现、预填转候补等】财联社1月1日电，近期，铁路12306系统优化了候补购票功能，新增“接受夜间兑现和通知”自主选项和“关联候补订单”“预填信息转候补”功能，调整候补订单“车次+日期”组合数量，进一步提升旅客购票体验。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_1cba9abeeff8",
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
      "title": "人工智能法草案亮相 确保AI始终处于人类控制之下",
      "sourceUrl": "https://china.caixin.com/2027-01-01/102521315.html",
      "publishedAt": "2027-01-01T04:05:27.000Z",
      "fetchedAt": "2027-01-01T06:42:45.062Z",
      "timeConfidence": "source",
      "summary": "草案共6章81条，其中规定，发挥人工智能在创造就业机会、改善劳动条件方面的作用，鼓励在劳动力紧缺、环境高危等岗位推广应用人工智能\n       　　【财新网】中国《人工智能法（草案）》正式亮相。2026年12月31日，经十四届全国人大常委会第二十六次会议初次审议后的草案在中国人大网公开发布，面向社会公众征求意见。\n　　此前财新报道，从立法路径选择来看，人工智能立法实践中存在“综合性立法” 与 “分",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2e767dcbe3fa",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 40,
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
      "title": "Anthropic首席技术官就隐私事件致歉：承诺全面审查数据收集与供应商关系",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136994610832905",
      "publishedAt": "2027-01-01T03:47:31.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "Anthropic首席技术官Rahul Patil就公司近期披露的两起用户隐私事件公开发文道歉，承认在隐私保护和反欺诈系统方面存在失误，并承诺在未来数周内采取一系列整改措施。他坦言，公司未能达到应有标准：过去一周披露了两起隐私事件，而用户很可能在收到公司直接通报之前已从其他渠道获悉，且公司在沟通上“太慢了”。Patil重申，其个人使命是让Claude成为最可靠的AI，确保用户在使用产品时不仅能够构",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_b01cbce53da4",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "中国高薪本科专业迎来硬科技时代",
      "sourceUrl": "https://www.yicai.com/news/103516359.html",
      "publishedAt": "2027-01-01T03:41:04.000Z",
      "fetchedAt": "2027-01-01T06:43:50.293Z",
      "timeConfidence": "source",
      "summary": "随着产业领域的变化和新兴产业的发展，中国的本科高薪专业也在发生变化。2027年1月1日，高等教育管理数据研究机构麦可思发布《中国-世界高等教育趋势报告（2027）》。报告显示，受人才供需结构变化的直接影响，近年来芯片、集成电路等“硬科技”领域相关专业薪资持续走高。麦可思《2026年中国本科生就业报告》显示，2025届本科毕业生中，微电子科学与工程以7814元平均月收入首次位居薪资榜首，电子科学与技",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_831589ff79e3",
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
      "title": "民用无人机唯一产品识别码国标今起实施",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136995762808576",
      "publishedAt": "2027-01-01T03:29:42.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "《民用无人驾驶航空器唯一产品识别码》强制性国家标准今天起正式实施。该标准将民用无人机的唯一产品识别码设定为20位字符，并根据生产主体的不同，对于制造商生产的无人机和个人组装或拼装的无人机，分两种情况规定了编码结构。同时，标准明确规定，在我国境内生产、销售、使用的民用无人机，均须在民用无人机产品信息系统上进行登记备案。另外，标准在无人机存储和安全方面，无人机飞行过程中识别码的报送和广播也作出了规定。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_dea267e2b46e",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
          "score": 39,
          "reasons": [
            "命中私募销售运营核心主题 1 项",
            "业务影响较高"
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
      "title": "蓝医保好医好药2027,蓝医保中高端2026,蓝医保免健告2027,到底怎么选?",
      "sourceUrl": "https://www.zhihu.com/question/2121300362464383157/answer/2122292632663634292",
      "sourceUrlRaw": "https://www.zhihu.com/question/2121300362464383157/answer/2122292632663634292?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2027-01-01T03:26:33.000Z",
      "fetchedAt": "2027-01-01T06:42:44.518Z",
      "timeConfidence": "edited",
      "summary": "但是，这个条款，尊享e生中高端的主语是“药品”，而蓝医保的主语是“特定药品”。 二字之差，天壤之别。 也就是说，尊享e生的“超适应症用药”针对所有药品，而蓝医保的“超适应症用药”仅限特药。 实际临床诊疗中，需要“超适应症用药”的，可不仅仅是特药啊。 再说说责任免除。 之前的蓝医保除外了椎间盘突出、痔疮、颈椎病、鼻中隔偏曲、静脉曲张、呼吸睡眠障碍等疾病，升级到2027后，只有首保除外，续保不除外。 注意，此处列出的几种疾病不是既往症，是投保后、等待期后新发生的疾病（至少从病历上",
      "zhihuContentId": "-5750620118055905119",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "3",
      "authorName": "Achilles",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.9060605
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_c1a77d6ad09f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 37,
      "rawScore": 47,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
        "evidence": 0,
        "recency": 15,
        "actionability": 4
      },
      "evidenceBreakdown": {},
      "noiseCaps": [
        "选购向导购软文"
      ],
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "从业者实操视角，需自行判断",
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
      "productNamePenalty": {
        "penalty": 8,
        "scope": "body",
        "signals": [
          "知名产品名(尊享e生)"
        ],
        "scoreBefore": 45,
        "scoreAfter": 37
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "观点"
      ],
      "eventId": null
    },
    {
      "title": "2027新年首日即迎两大标准、一大新规 涉L2辅助驾驶、隐藏式门把手",
      "sourceUrl": "https://www.cls.cn/detail/2579159",
      "publishedAt": "2027-01-01T03:26:01.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（记者 张屹鹏）新规、标准密集生效，成为中国汽车产业在2027年伊始的核心关键词，其为全年新能源智能网联汽车合规化、技术商业化定下清晰的监管基线。\n2027年1月1日，《智能网联汽车 组合驾驶辅助系统安全要求》（GB 47955—2026）强制性国家标准（下称《组合驾驶辅助强标》）实施。工信部对此解读，首先，充分考虑了不同产品形态和技术路线，针对基础单车道、基础多车道、领航驾驶辅助",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_43a97aa520b2",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 56,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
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
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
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
          "score": 20,
          "reasons": [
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
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "深度研究"
      ],
      "eventId": null,
      "attentionScore": 56,
      "llmScores": [
        53,
        59
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "双录解决方案有哪些?",
      "sourceUrl": "https://www.zhihu.com/question/657465044/answer/2122292384444825676",
      "sourceUrlRaw": "https://www.zhihu.com/question/657465044/answer/2122292384444825676?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2027-01-01T03:25:34.000Z",
      "fetchedAt": "2027-01-01T06:42:44.518Z",
      "timeConfidence": "edited",
      "summary": "以《保险销售行为可回溯管理暂行办法》为例，现场同步录音录像要求真实、完整、连续，能够清晰辨识人员面部特征、交谈内容、相关证件、文件和签名，且录制后不得剪辑。 实操中容易踩坑的点不在“有没有录”，而在“能不能辨认”：构图如果太远或只拍签字特写，证件文字和告知过程就无法核验；营业厅里的叫号广播、背景音乐和邻桌交谈很容易把人声盖住，拾音设备必须靠近交谈区并在营业时段实测；断电、存储满或中途误停要有明确失败提示，按规定重新完整录制，不能拼接残片。 2. 远程视频双录方案（异地客户、线",
      "zhihuContentId": "8673903796582140250",
      "zhihuContentType": "Answer",
      "zhihuAuthority": "4",
      "authorName": "BMAD实验室",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.776346
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_b7f5e349cf94",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 57,
      "rawScore": 82,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
        "evidence": 6,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "regDocument": 6
      },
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
          "score": 47,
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
      "selectedForFeatured": true,
      "contentTags": [
        "观点"
      ],
      "eventId": null,
      "attentionScore": 57,
      "llmScores": [
        54,
        59
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "年终礼遇，送礼首选丨迎接2027，为新的一年留一个见闻历的位置！",
      "sourceUrl": "https://wallstreetcn.com/articles/3782813",
      "publishedAt": "2027-01-01T03:19:17.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "&nbsp;\n\n\n风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是否符合其特定状况。据此投资，责任自负。",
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
      "title": "“手机式改款”失灵，2027车企重回长周期",
      "sourceUrl": "https://wallstreetcn.com/articles/3789366",
      "publishedAt": "2027-01-01T03:17:51.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "过去五年，中国汽车业跑得太快，快到我们几乎习惯了“一年改三回”的节奏、年年降价的硬件，以及装船出海就能赚回的毛利。\n可走到2026年底，熟悉的剧本同时失灵了：前11个月国内乘用车少卖近500万辆，全行业利润率压到3.1%；车规内存一年暴涨超5倍，AI开始向汽车业“收税”；出口首破千万辆当口，欧盟封死混动配额，国内退税同步退坡。\n曾经并肩狂奔的新势力座次碎裂，车企间的合纵连横带上了求生的紧迫；安全强",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_347dcc16b487",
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
      "title": "上海2026全年二手房成交突破29万套，创下近5年来新高",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136957169657345",
      "publishedAt": "2027-01-01T02:50:27.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "2026年上海楼市保持平稳。安居客上海统计显示，全年内累计网签292418套（含商业），比2025年多卖38303套，同比增长约15%，创下近5年来新高。其中，12月单月二手房成交24183套（含商业），已连续10个月突破2.3万套、连续3个月突破2.4万套。房价方面，国家统计局数据显示，自2026年2月以来，上海二手房价连续10个月环比上涨，并在同年9月首次实现同比回升、到11月同比涨幅扩大至3",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4050c8de8271",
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
      "title": "存储股投资有多难？",
      "sourceUrl": "https://wallstreetcn.com/charts/41960483",
      "publishedAt": "2027-01-01T02:44:25.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "“网红分析师”Jukan在X上分享了韩国券商KB Securities的图表并点评：\n\n就存储类股票而言，市场普遍预期的盈利增长总是滞后于股价上涨。\n\n回顾过去的记忆周期，会发现一个熟悉的模式。\n\n\n分析师低估了内存价格的上涨幅度 → 股价飙升\n分析师不断上调盈利预期 → 股价上涨\n分析师高估了内存制造商维持高盈利水平的时间 → 股价见顶并开始下跌\n在经济衰退初期，分析师低估了内存价格的下跌幅度 ",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_67ddc9056c44",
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
      "eventId": null
    },
    {
      "title": "一图读懂2026年全球主要资产变动",
      "sourceUrl": "https://wallstreetcn.com/charts/41960482",
      "publishedAt": "2027-01-01T02:23:11.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "10年期美债收益率收于5.20%，创下1999年以来的最高年终水平（也是自2001年以来首次突破5%）；30年期国债收益率连续第六年上涨至5.58%，同样创下1999年以来的最高水平；长期债券（TLT）连续第六年亏损，创下自推出以来的最低年终水平。\n\n美元经历了2015年以来表现最好的一年，而欧元则经历了最差的一年。\n\n美国、日本、韩国和欧洲股市均创下年末收盘纪录，但年末遭遇了巨大的波动。\n\n原油",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_639f75ca52ec",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 30,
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
          "score": 63,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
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
      "eventId": null
    },
    {
      "title": "四连涨强势收官！美元2026年涨超9%，创2015年来最强年度表现",
      "sourceUrl": "https://wallstreetcn.com/articles/3789358",
      "publishedAt": "2027-01-01T02:21:52.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "美元以逾十年来最佳年度表现结束2026年。鹰派美联储、流入AI投资的资本和阶段性避险需求共同推高美元，市场正在评估这轮涨势能否延续至2027年。\n周四是2026年最后一个交易日，彭博美元现货指数上涨0.2%，连续第四个交易日走高，创2025年3月以来新高，12月累计涨幅超过2%。衡量美元兑一篮子货币的美元指数全年累涨9.32%，为2015年以来最佳。\n\n油价急升是周四当天的主要推手。油价上涨加剧通",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7ed3895238e6",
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
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "财新闻｜2026年牛熊股出炉：九州一轨全年累涨近260%，田中精机、行云科技涨超200%；福星股份累跌85.33%居首，荣盛发展、美邦服饰等均跌超80%",
      "sourceUrl": "https://mini.caixin.com/2027-01-01/102521309.html",
      "publishedAt": "2027-01-01T02:11:41.000Z",
      "fetchedAt": "2027-01-01T06:42:45.062Z",
      "timeConfidence": "source",
      "summary": "2026年牛熊股出炉：九州一轨全年累涨近260%，田中精机、行云科技涨超200%；福星股份累跌85.33%居首，荣盛发展、美邦服饰等均跌超80% \n2026年A股收官，牛股新鲜出炉，科技股依旧是霸榜，九州一轨以近260%的涨幅成为2026年涨幅王，田中精机、行云科技以超200%的涨幅挤入前三。涨幅居前的个股中，近一半公司都涉及算力硬件产业链，田中精机、福赛科技则是机器人，近岸蛋白、药康生物两家医药",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4c94be03f53d",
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
      "title": "存储“年末翻车”：DDR5合约价跌近10%，NAND两个月挫逾20%",
      "sourceUrl": "https://wallstreetcn.com/articles/3789363",
      "publishedAt": "2027-01-01T02:09:45.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "受人工智能热潮推动而持续走高的内存芯片价格已经刹车，通用型DRAM停涨、主力产品DDR5转跌、NAND跌幅扩大，PC端需求疲软与库存高企正在传导至价格。\n据韩国媒体《首尔经济日报》1月1日报道，市场研究机构DRAMeXchange数据显示，12月DDR5 16Gb芯片平均固定合约价为46美元，环比下跌9.8%。通用型DDR4合约价与上月持平，结束此前连续八个月的上涨。\nNAND闪存跌势更急。通用型",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_01af5b081d60",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 52,
      "rawScore": 67,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
      "passesTierGate": true,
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
          "score": 47,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 34,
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
      "attentionScore": 52,
      "llmScores": [
        52,
        52
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "断返佣、堵黑市，电车八年旧账集中到期",
      "sourceUrl": "https://wallstreetcn.com/articles/3789359",
      "publishedAt": "2027-01-01T02:06:44.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "作者 | 周智宇\n2026年入冬以来，小红书和微博上密集冒出一类对比晒单。一张是二手车商发来的两三万元收车估价，另一张则是售后工位开出的五六万乃至十四万元动力电池维修报价。评论区点赞最高的一句自嘲写着，“当年省下的油钱，全攒着给电池当嫁妆了”。\n发帖的大多是2018年前后购入第一批纯电车的老车主，或是刚跑满16万公里质保线的高里程用户。有人面对购买两台旧车的换包报价进退两难，也有人翻出当年签下的“",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_be2cd97ee46f",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 57,
      "rawScore": 57,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
      "title": "广州中院裁定：恒大地产集团破产",
      "sourceUrl": "https://wallstreetcn.com/articles/3789362",
      "publishedAt": "2027-01-01T02:04:51.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "2026年12月31日，据全国企业破产重整案件信息网消息，广州中级人民法院发布的公告显示，法院于2026年8月21日裁定受理恒大地产集团有限公司破产清算一案，并指定清算组担任管理人。经专项审计及实际清查，恒大地产不能清偿到期债务，且资产不足以清偿全部债务，无人提出重整或和解申请。依照《中华人民共和国企业破产法》相关规定，广州中院于2026年12月31日裁定，宣告恒大地产集团有限公司破产。\n\n202",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d198733d75d5",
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
      "eventId": "event_2855b95152f4"
    },
    {
      "title": "生活终将追上科技的速度",
      "sourceUrl": "https://wallstreetcn.com/articles/3789361",
      "publishedAt": "2027-01-01T02:03:33.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "作者 | 松壑\n回顾2026年的中国科技，几乎每个月都有登上头条的理由。\n机器人在春晚舞台上打醉拳，大模型公司接连发布新模型，新能源汽车的出口比2025年翻了一倍多。11月，全国高技术制造业增加值增长18.3%。\n普通人的生活走得似乎慢得多，2026年11月，社会消费品零售总额只增长了0.5%。\n\n科技与生活之间还有多远，深圳的保洁员龙开柳有切身的体会。\n50岁的湖南人龙开柳，在深圳做了3年平台保",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_97af5fe47166",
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
      "title": "强势美元 VS 金银 VS 比特币",
      "sourceUrl": "https://wallstreetcn.com/charts/41960481",
      "publishedAt": "2027-01-01T01:55:11.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "2026年初，市场普遍看好“抛售美国”和“货币贬值”。1月份美元跌至四年低点，白银一度触及115美元，比特币也接近9.7万美元。\n\n然而，战争、沃什的政策以及美联储的加息彻底扭转了局势。美元指数上涨约9%，连续第六个季度上涨；欧元下跌10.2%，瑞士法郎下跌9.5%，英镑下跌5.9%。\n\n强势美元加上AI交易崩盘，引发了年底新兴市场货币的暴跌。\n\n尽管美国在1月份进行了“利率检查”，日本财政部在4",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_523f42d4c106",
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
          "score": 85,
          "reasons": [
            "命中二级市场投教核心主题 3 项"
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
      "eventId": null
    },
    {
      "title": "法院裁定：恒大地产集团破产",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136831724709639",
      "publishedAt": "2027-01-01T01:47:50.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "据广州中级人民法院公告，法院于2026年8月21日裁定受理恒大地产集团有限公司破产清算一案，并指定清算组担任管理人。经专项审计及实际清查，恒大地产不能清偿到期债务，且资产不足以清偿全部债务，无人提出重整或和解申请。依照《中华人民共和国企业破产法》相关规定，广州中院于2026年12月31日裁定，宣告恒大地产集团有限公司破产。（第一财经）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_85e8b1dede88",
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
      "eventId": "event_2855b95152f4"
    },
    {
      "title": "美债年末大抛售，10年期收益率逼近5.2%，创1999年来最高年终水平",
      "sourceUrl": "https://wallstreetcn.com/articles/3789356",
      "publishedAt": "2027-01-01T01:36:05.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "2026年最后一个交易日，美国国债遭遇集中抛售，短期与长期收益率同步大幅上行。\n12月31日，2年期至30年期所有主要美债收益率至少上行10个基点。10年期美债收益率大幅上行11基点，逼近5.2%，创下1999年以来的最高年终水平。\n\nWisdomTree指出，10年期美债今年停留在5%上方的时间已创下2006年以来之最。\n两年期美债收益率当日则跳升13个基点，报4.996%，创2024年5月以来",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a9af072a4290",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "title": "韩国12月出口较上年同期增长103.3%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136836881327618",
      "publishedAt": "2027-01-01T01:33:03.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "韩国12月出口较上年同期增长103.3%，预估为87.9%，前值由100.2%修正为100.3%。韩国12月进口较上年同期增长39.0%，预估为35.0%，前值为42.4%。（财联社）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a3c90aa594cc",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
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
      "contentTags": [
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "财联社汽车早报【1月1日】",
      "sourceUrl": "https://www.cls.cn/detail/2579124",
      "publishedAt": "2027-01-01T01:15:54.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "特朗普签署法案禁止中国汽车进入美国市场 中方：强烈不满，坚决反对\n12月31日，外交部发言人毛宁主持例行记者会。有记者提问，据彭博社援引知情人士报道，美国总统特朗普已于周三签署了《联网汽车安全法案》，该法案将禁止中国汽车进入美国市场。外交部对此有何评论？毛宁表示，美方违背市场经济规律，泛化国家安全概念，将经贸问题政治化、武器化，中方对此强烈不满，坚决反对。毛宁指出，这种保护主义措施，损害美国消费者",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e4ebed5611c4",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
      "title": "博道基金董事长莫泰山：A股权益投资将重回阿尔法时代",
      "sourceUrl": "https://wallstreetcn.com/articles/3789364",
      "publishedAt": "2027-01-01T01:15:13.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "每年年初，博道基金董事长莫泰山都会发文总结过去，展望未来。这篇文章也成为了业内的一个阅读习惯。2027年元旦，莫泰山的新年展望再次如期而至。这次他对宏观经济、产业动向、投资前瞻和AI对人类社会的影响，都做了独到的分析总结，值得关注。全文如下：\n2026年，A股市场跌宕起伏，上半年科技板块一枝独秀，气势如虹，下半年却迅速降温。受此影响，沪深300指数全年下跌了13.9%，市场参与者再次对“市场先生”",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_df9080217e28",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 25,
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
      "passesTierGate": false,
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 50,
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
        "行业动态"
      ],
      "eventId": "event_296acd2143ce",
      "attentionScore": 25,
      "llmScores": [
        20,
        30
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "券商1月金股出炉，11只金股获至少2家券商推荐",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136833312466435",
      "publishedAt": "2027-01-01T01:10:24.000Z",
      "fetchedAt": "2027-01-01T06:43:34.895Z",
      "timeConfidence": "source",
      "summary": "截至2026年12月31日收盘，共有9家券商推荐70只2027年1月金股，分布于24个行业，电力设备、电子、汽车及食品饮料行业个股数量居前，均不低于5只；传媒、国防军工、有色金属等行业各有1只。从重点推荐情况来看，11只金股获得至少2家券商推荐。恒立液压、美的集团均获得3家券商推荐。另外，北方华创、中航沈飞、海康威视、格力电器等均获得2家机构推荐。（证券时报）",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_a9eb261678ea",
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
          "score": 22,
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
      "title": "分化成2026年公募关键词，绩优基金经理怎么看2027年投资主线？",
      "sourceUrl": "https://www.cls.cn/detail/2579118",
      "publishedAt": "2027-01-01T00:55:48.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（记者 周晓雅）整体来看，分化才是2026年的公募基金的关键字。\n截至2026年12月31日，纳入统计的13222只产品中，正收益5742只，负收益则是7474只，占比56.53%，全部基金的收益均值在-6.84%。上半年排名前十的基金彼时收益均超150%，但到了年底，这些前十的产品近半回吐上半年盈利，甚至陷入年度亏损。\n分化之下怎么看2027年的行情，部分绩优基金经理也亮出观点。",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_741eeb599fd3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 16,
        "evidence": 8,
        "recency": 13,
        "actionability": 10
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
          "score": 74,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 52,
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
      "title": "中交集团原董事长王彤宙、原总经理王海怀同日被“双开”",
      "sourceUrl": "https://companies.caixin.com/2027-01-01/102521284.html",
      "publishedAt": "2027-01-01T00:37:55.000Z",
      "fetchedAt": "2027-01-01T06:42:45.062Z",
      "timeConfidence": "source",
      "summary": "2025年6月27日，两人同日被免职，次日中交集团宣布新领导班子；近一年中交集团已有多人落马，其中包括两位前“一把手”\n       　　【财新网】交通基建央企反腐持续。2026年12月31日，据中央纪委国家监委网站通报，日前，经中央纪委国家监委批准，中央纪委国家监委驻国务院国资委纪检监察组、天津市监委对中国交通建设集团有限公司（下称“中交集团”）原党委书记、董事长王彤宙及原党委副书记、总经理王海",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_04de34e960db",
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
      "title": "2026公募业绩榜单出炉",
      "sourceUrl": "https://www.cls.cn/detail/2579110",
      "publishedAt": "2027-01-01T00:26:29.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（记者 周晓雅）2026年最后一个交易日结束，公募基金业绩榜单放榜。\nWind数据显示，截至12月31日，易方达供给改革以96.93%的净值回报位列全公募基金第一，易方达产业机遇以93.26%紧随其后，也是全市场仅有的2只在2026年收益超90%产品；季军为张其思管理的南方原油，2026年净值回报为66.37%。\n\n即便经历了上半年数百只“翻倍基”出现，到下半年的归零，主动权益基金",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_004fc0e80e26",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 78,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
        "evidence": 8,
        "recency": 13,
        "actionability": 10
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
          "score": 56,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 78,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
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
      "title": "跨年夜“突生变局”！交易员火速押注美联储年中前加息三次",
      "sourceUrl": "https://www.cls.cn/detail/2579103",
      "publishedAt": "2026-12-31T23:52:51.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（编辑 潇湘）或许鲜有人能预想到，在2027年新年伊始，全球利率市场的紧缩预期便骤然升温……\n在刚刚过去的2026年最后一个交易日，随着中东地缘局势再度引爆油价，利率期货交易员大幅上调了对美联储进一步收紧货币政策的押注——市场眼下普遍预计，美联储决策者将在2027年上半年加快抗击通胀的步伐，年中前极有可能累计加息三次，每次25个基点。\n这一剧烈的预期重定价，彻底打破了部分投资者对新",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b4b7200c2691",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 50,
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
          "score": 28,
          "reasons": [
            "命中关联主题 1 项",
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
      "eventId": "event_3c82204e7f6e",
      "attentionScore": 50,
      "llmScores": [
        54,
        46
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "美铜飙涨近20%！布油重返90美元，特朗普掀超级行情",
      "sourceUrl": "https://www.yicai.com/news/103516271.html",
      "publishedAt": "2026-12-31T23:40:57.000Z",
      "fetchedAt": "2027-01-01T06:43:50.293Z",
      "timeConfidence": "source",
      "summary": "2026年的最后一个交易日，美国总统特朗普又给市场带来新一轮冲击，外界对伊朗将面临新一轮攻击的猜测使油价飙升了6%，而铜的新关税则使工业金属飙升了9%，并带动黄金和白银大幅拉升。\n\n原油异动\n\n由于对美伊战争升级的担忧重燃，周四国际原油基准布伦特原油主力合约再次站上每桶90美元，WTI原油也大涨超5%，回到80美元上方。\n\n据媒体援引两位消息人士的话称，特朗普的高级国家安全助理周三聚在一起讨论伊朗",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_8be8fdbbf20c",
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
          "score": 62,
          "reasons": [
            "命中二级市场投教核心主题 2 项"
          ]
        },
        "privateFundSales": {
          "score": 36,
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
      "title": "美国关税引爆铜价，纽铜一度飙升18%，美股期货下跌，美伊战事重燃风险推高布油，黄金走强",
      "sourceUrl": "https://wallstreetcn.com/articles/3789302",
      "publishedAt": "2026-12-31T23:30:41.000Z",
      "fetchedAt": "2026-12-31T07:13:58.643Z",
      "timeConfidence": "source",
      "summary": "地缘政治与贸易政策风险在2026年最后一个交易日同时升温，大宗商品剧烈波动，全球市场带着多重不确定性迈向2027年。据纽约时报报道，美国总统特朗普正认真考虑重新对伊朗发动大规模军事打击，但尚未作出最终决定。消息推动布伦特原油上涨3.5%，至每桶87.28美元。美国宣布将自1月1日起对进口精炼铜加征15%的关税。纽约铜价盘中一度飙升18%，伦敦金属交易所（LME）铜价最多上涨8.5%，黄金、白银和铂",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_555b10235daf",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 51,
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
          "score": 85,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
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
      "attentionScore": 51,
      "llmScores": [
        53,
        49
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0",
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_b5253ff9418d",
      "timeFixed": true
    },
    {
      "title": "长江证券：黄金牛市尚未终结，2027年一季度或筑底，布局不必等美联储降息",
      "sourceUrl": "https://wallstreetcn.com/articles/3789355",
      "publishedAt": "2026-12-31T23:30:20.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "经历了从历史高点回撤逾三成的剧烈调整后，黄金牛市结束了吗？长江证券认为，黄金新周期正在进入下半场，而下一轮行情的启动，可能早于美联储首次降息。\n12月31日，长江证券王鹤涛、赵超、叶如祯团队发布贵金属行业2027年度投资策略报告《新周期下半场：黄金的压力测试与路径选择》，指出2026年金价深度回撤主要源于高实际利率、强美元与黄金ETF资金流出的共同冲击，支撑本轮黄金牛市的央行购金趋势依然稳固。\n长",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_202dd1c70cec",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 39,
      "rawScore": 87,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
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
          "score": 59,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "命中关联主题 1 项",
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
          "score": 99,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": "event_3c82204e7f6e",
      "attentionScore": 39,
      "llmScores": [
        37,
        41
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "战火、AI黑客以及大国科技博弈！2027年三大风险压顶美股，“美联储兜底”信仰恐遭颠覆",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3734379",
      "publishedAt": "2026-12-31T23:27:05.000Z",
      "fetchedAt": "2027-01-01T07:34:20.674Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_9524f4c2d7f0",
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
      "eventId": "event_cf55445cd947"
    },
    {
      "title": "美股四连阴告别2026，半导体光通信持续低迷，关税引爆铜矿股，中东阴云再起布油涨超7%",
      "sourceUrl": "https://www.yicai.com/news/103516257.html",
      "publishedAt": "2026-12-31T23:27:02.000Z",
      "fetchedAt": "2027-01-01T06:43:50.293Z",
      "timeConfidence": "source",
      "summary": "*标普史上首次年末四个月收跌；\n\n*10年期美债收益率突破5.20%；\n\n*中概股逆势走强。\n\n周四美股全线收跌，日线四连阴，地缘政治风险和AI交易波动令市场承压。道琼斯工业平均指数下跌441.73点，跌幅0.88%，报49520.78点，纳斯达克综合指数下跌0.96%，报24493.17点。标准普尔500指数下跌0.90%，报7265.61点。\n\n三大股指仍实现年度上涨，但涨幅低于近几年，牛市面",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_af254f74ca36",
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
          "score": 36,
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
      "eventId": "event_b08feee93501"
    },
    {
      "title": "本土药企BD“内循环”年末升温 复星、君实再度牵手",
      "sourceUrl": "https://www.cls.cn/detail/2579022",
      "publishedAt": "2026-12-31T23:23:52.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（记者 武超）2026年最后一周，本土药企之间的授权交易密集落地。12月31日，君实生物-U（688180.SH）将一款CD20/CD3双抗在大中华区的权益授予复星医药（600196.SH）控股子公司复星万邦，潜在总金额约19.34亿元。这已是双方年内第二次达成BD合作。\n将视野拉宽，12月下旬至少还有四笔本土药企之间较高金额的授权合作达成，授权范围集中在大中华区，首付款落在1",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4557a86000f0",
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
      "title": "华尔街见闻早餐FM-Radio | 2027年1月1日",
      "sourceUrl": "https://wallstreetcn.com/articles/3789352",
      "publishedAt": "2026-12-31T23:13:11.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "华见早安之声\n请各位听众升级为见闻最新版APP，以便成功收听以下音频。\n\n市场概述\n美国精炼铜关税落地引发铜价飙升，美伊动武预期与霍尔木兹海峡油轮爆炸推动国际油价大涨6%至7%，能源成本上升叠加美联储鹰派预期推高美债收益率和美元，美股三大指数四连跌收官，并创1996年以来最差收官日；A股在网络安全与有色板块带动下收涨并守住3600点，港股半日市小幅收高，黄金白银反弹周四反弹、但全年大跌。\n美股：道",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2a71d2cb43e9",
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 5 项",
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
      "title": "特朗普称古巴无人机曾被评估可威胁海湖庄园，美情报机构被曝未发现古巴研发对美导弹",
      "sourceUrl": "https://wallstreetcn.com/articles/3789350",
      "publishedAt": "2026-12-31T23:07:51.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "美国与古巴军事对峙持续发酵。\n美东时间12月31日周四，特朗普证实，自己曾收到有关古巴无人机可能威胁其佛罗里达州海湖庄园的情报简报；但同日路透社披露，美国情报机构并未发现古巴正在研发能够打击美国本土的导弹。伊朗方面也在周四否认向古巴提供无人机及其他防御性武器，称相关说法“完全不实”。\n特朗普确认收到无人机威胁简报\n据NBC新闻周四报道，特朗普表示，自己曾收到有关古巴无人机可能袭击海湖庄园的情报简报",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_6e52f51e5e62",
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
      "title": "美国弗吉尼亚州因网络攻击宣布进入紧急状态 特朗普称尚未决定是否再袭伊朗 | 环球市场",
      "sourceUrl": "https://www.cls.cn/detail/2579094",
      "publishedAt": "2026-12-31T23:04:32.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "隔夜股市\n\n美东时间周四，美股三大指数集体收跌，道指跌0.88%，纳指跌0.96%，标普500指数跌0.9%，今年标普500指数上涨6.13%，纳指升5.38%，道指涨3.03%，三大指数连续第四年上涨。\n2026年最后一个交易日，全球金融市场在地缘政治风险、美国贸易政策变化以及美联储鹰派信号的冲击下剧烈波动。\n当天科技股普遍承压，英伟达下跌1.3%，美光科技下跌2.6%，AMD下跌1.4%。铜矿",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_82ddd2d357c3",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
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
          "score": 36,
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
      "title": "ChatGPT桌面版被曝偷传本地代码！OpenAI致歉并紧急修复，网友：为何还没被告破产？",
      "sourceUrl": "https://wallstreetcn.com/articles/3789349",
      "publishedAt": "2026-12-31T23:03:14.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "即使开发者关闭了全部模型训练和分析选项，OpenAI旗下的ChatGPT桌面版仍会在本地Git仓库对话中，静默上传约1MB的明文代码改动。\n12月31日，据安全研究机构Mooth研究员Clark Holton披露，通过静态逆向工程与隔离虚拟机抓包测试，其确认macOS arm64平台上的ChatGPT桌面版（版本26.1218.102019）存在隐私开关失效问题。\n\n即使开发者关闭了全部模型训练与",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_27136021b814",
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
      "title": "2026年美股赢家输家大洗牌，能源股狂飙40%领跑，AI交易退潮、价值股逆袭",
      "sourceUrl": "https://wallstreetcn.com/articles/3789347",
      "publishedAt": "2026-12-31T23:02:53.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "2026年美股市场以一场剧烈的行业轮动收官。伊朗战争冲击全球能源供应，推动能源股成为全年最大赢家，能源板块涨幅超过40%；医疗保健、必需消费品等防御型板块也表现突出。与之形成鲜明对比的是，通信服务板块成为标普11大板块中唯一全年累跌的板块。\n这场行业排名大洗牌的背后，是投资者对AI交易的态度发生变化。随着市场开始质疑巨额AI资本开支的投资回报，加之美联储转向鹰派、通胀和利率压力持续，资金逐渐从高估",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2eecd730e913",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 37,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 16,
        "evidence": 14,
        "recency": 13,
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
          "score": 33,
          "reasons": [
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "marketEducation": {
          "score": 90,
          "reasons": [
            "命中二级市场投教核心主题 3 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 33,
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
      "eventId": "event_b08feee93501",
      "attentionScore": 37,
      "llmScores": [
        39,
        34
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "【早报】国常会重磅部署，要深入实施就业优先战略；特朗普：尚未决定是否打击伊朗",
      "sourceUrl": "https://www.cls.cn/detail/2579095",
      "publishedAt": "2026-12-31T23:00:00.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "宏观新闻\n1、国务院总理李强昨日主持召开国务院常务会议，部署“两重”建设有关工作，听取安全生产治本攻坚三年行动收官情况汇报，研究新就业群体参加社会保险有关工作，听取深化供销合作社综合改革情况汇报。会议指出，要深入实施就业优先战略，把促进高质量充分就业放在更加重要的位置，主动适应就业形态多样化发展趋势，积极稳妥推进新就业群体参加社会保险。\n2、十四届全国人大常委会第二十六次会议昨日表决通过了关于召开",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_54d53c798e84",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
          "score": 33,
          "reasons": [
            "命中保险运营核心主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 20,
          "reasons": [
            "命中关联主题 1 项"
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
      "title": "押注“AI交易”买美元，逃离AI泡沫也买美元！美元指数创下11年来最强年度表现",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3734375",
      "publishedAt": "2026-12-31T22:56:35.000Z",
      "fetchedAt": "2027-01-01T07:34:20.674Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_8cd6faf78dc3",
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
          "score": 33,
          "reasons": [
            "命中二级市场投教核心主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 11,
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
      "title": "一张图总结2026年环球资产表现：油气价格飙升、美元强势回归、黄金黯然失色",
      "sourceUrl": "https://www.cls.cn/detail/2579092",
      "publishedAt": "2026-12-31T22:32:37.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（编辑 牛占林）地缘冲突、人工智能(AI)投资热潮与货币政策转向交织，2026年全球资本市场经历了剧烈的行情切换。\n从年初AI产业链带动亚洲股市狂飙，到中东战事推升能源价格，再到年末投资者重新审视AI资本开支、美国关税政策冲击工业金属市场，全球资产在多重变量的拉扯下走出截然不同的轨迹。\n\n全球股市：日韩领跑，欧洲跑赢美股，AI交易从狂热走向分化\n2026年全球股市并未延续此前由美国",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ff4666898cb0",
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
      "title": "澳门12月博彩收入200.1亿澳门元 同比下跌4.2%",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3734369",
      "publishedAt": "2026-12-31T22:26:06.000Z",
      "fetchedAt": "2027-01-01T06:42:45.166Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_a5a9aaba9544",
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
      "title": "特朗普将对加拿大汽车关税设为35%，加元跌约0.3%持稳于12月17日以来最低位附近",
      "sourceUrl": "https://wallstreetcn.com/articles/3789351",
      "publishedAt": "2026-12-31T22:21:18.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "特朗普将对加拿大汽车关税设为35%，加元跌约0.3%持稳于12月17日以来最低位附近。风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是否符合其特定状况。据此投资，责任自负。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5c76ba69ba5e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 35,
      "rawScore": 64,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
        "evidence": 8,
        "recency": 13,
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
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 35,
      "llmScores": [
        35,
        34
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "布油盘中涨超7%！特朗普被曝考虑再次大规模打击伊朗，后称尚未决定动武",
      "sourceUrl": "https://wallstreetcn.com/articles/3789298",
      "publishedAt": "2026-12-31T22:00:39.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "美伊战事再现升级风险，油价在年末清淡交投中急升。\n据媒体12月31日报道，美国和以色列官员透露，美国总统特朗普正考虑对伊朗发动新一轮大规模军事打击。特朗普政府官员已开会讨论相关选项，以色列军方处于高度戒备状态，但最终决定尚未作出，行动的时间和规模仍不明确。消息传出后，国际原油周四大反弹，布伦特原油盘中涨幅扩大到3.5%，黄金同步上涨。\n\n\n报道称，以色列方面已收到美方可能发动大规模袭击的通报。特朗",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c7a91f31fcf1",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
        "行情播报"
      ],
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
      "eventId": null
    },
    {
      "title": "美股收盘：三大股指全年涨幅创四年来最小 AI交易疑虑与货币紧缩压制风险偏好",
      "sourceUrl": "https://www.cls.cn/detail/2579083",
      "publishedAt": "2026-12-31T21:39:30.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（编辑 牛占林）美东时间周四，2026年最后一个交易日，美股未能迎来期待中的年末反弹。受国际油价大幅飙升、美债收益率走高以及人工智能(AI)投资前景疑虑等因素拖累，三大指数集体收跌，连续第四个交易日走低，为动荡的一年画上疲弱句号。\n当天市场承压的直接诱因之一，是中东局势再度趋紧。据报道，美国总统特朗普正在考虑对伊朗发动新一轮大规模军事打击的可能性，相关消息刺激国际油价大幅上涨。布伦",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1b94112fc68b",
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
        "深度研究"
      ],
      "eventId": "event_b08feee93501"
    },
    {
      "title": "哈塞特：特朗普相信沃什能“驾驭美联储内部各方”，2027年美国经济有望延续近3%增长",
      "sourceUrl": "https://wallstreetcn.com/articles/3789346",
      "publishedAt": "2026-12-31T21:29:20.000Z",
      "fetchedAt": "2027-01-01T06:43:35.315Z",
      "timeConfidence": "source",
      "summary": "尽管特朗普刚刚将美联储称为美国“最危险的敌人”，但据白宫首席经济顾问透露，他对亲自选定的美联储主席沃什依然信心十足。\n美东时间12月31日，美国白宫国家经济委员会主任凯文·哈塞特在接受CNBC采访时表示，特朗普相信沃什有能力协调美联储内部的政策分歧，即便总统未必认同美联储的每一项决定，美联储犯下重大错误的可能性也微乎其微。\n面对美联储持续加息以及油价、铜价上涨带来的通胀压力，哈塞特依然看好2027",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_937b2c1e0d30",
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
      "eventId": null
    },
    {
      "title": "美债利率 11 连涨施压 BTC，2027 年 1 月美联储决议成关键",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3734352",
      "publishedAt": "2026-12-31T20:24:09.000Z",
      "fetchedAt": "2027-01-01T06:42:45.166Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_2a5147799788",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 58,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 8,
        "evidence": 9,
        "recency": 13,
        "actionability": 8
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
      "eventId": "event_46d3c6ed8ad7"
    },
    {
      "title": "原油与铜价携手大涨，美联储加息预期火速升温! 市场开始定价上半年加息三次",
      "sourceUrl": "https://cn.investing.com/news/stock-market-news/article-3734353",
      "publishedAt": "2026-12-31T20:24:09.000Z",
      "fetchedAt": "2027-01-01T06:42:45.166Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_7854b6402962",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 40,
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
      "noiseCaps": [
        "无规模的案例与合作PR"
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
      "eventId": "event_3c82204e7f6e"
    },
    {
      "title": "哈塞特：AI网络安全风险已较此前下降 美国政府正大规模加固网络防线",
      "sourceUrl": "https://www.cls.cn/detail/2579069",
      "publishedAt": "2026-12-31T19:57:44.000Z",
      "fetchedAt": "2027-01-01T06:43:00.488Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（编辑 牛占林）面对人工智能(AI)技术突破引发的网络安全担忧，美国白宫国家经济委员会主任凯文·哈塞特表示，过去几周美国政府已经采取大规模行动应对潜在威胁，目前网络安全风险较最初发现问题时有所下降。与此同时，美国国家安全局(NSA)最新发布的警告却显示，传统加密体系仍面临严峻挑战，企业需要加快升级安全基础设施。\n当地时间周四，哈塞特在接受媒体采访时表示，自NSA此前发出警告以来，美",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b389d184e3ca",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "国际原油期货收盘大涨",
      "sourceUrl": "https://www.cls.cn/detail/2579068",
      "publishedAt": "2026-12-31T19:35:29.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "【国际原油期货收盘大涨】财联社1月1日电，WTI原油期货结算价为每桶80.87美元，上涨4.51美元，涨幅5.91%。布伦特原油期货结算价为每桶90.33美元，上涨6.01美元，涨幅7.13%。WTI原油期货2026年累计上涨超40%，为2021年以来最大涨幅。布伦特原油期货2026年累计上涨超48%，为2021年以来最大涨幅。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_cfcf46ce12af",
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
      "title": "财联社1月1日电，美国天然气期货2026年累计下跌约27%，创2023年以来最差年度表现。",
      "sourceUrl": "https://www.cls.cn/detail/2579067",
      "publishedAt": "2026-12-31T19:34:53.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，美国天然气期货2026年累计下跌约27%，创2023年以来最差年度表现。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8df9ea1d3192",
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
      "title": "财联社1月1日电，美国五年期国债收益率涨15个基点，刷新日高至5.04%。",
      "sourceUrl": "https://www.cls.cn/detail/2579064",
      "publishedAt": "2026-12-31T19:13:29.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，美国五年期国债收益率涨15个基点，刷新日高至5.04%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_dc546851c5e5",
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
      "eventId": "event_0c69dc480481"
    },
    {
      "title": "财联社1月1日电，美国联邦航空管理局（FAA）敲定了一项协议，授予美国政府一项认购权，可收购总部位于波士顿的初创公司Air Space Intelligence最多10%的股权。",
      "sourceUrl": "https://www.cls.cn/detail/2579063",
      "publishedAt": "2026-12-31T19:02:35.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，美国联邦航空管理局（FAA）敲定了一项协议，授予美国政府一项认购权，可收购总部位于波士顿的初创公司Air Space Intelligence最多10%的股权。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_c65d34504086",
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
      "title": "美国国债在月末延续跌势 期货成交量巨大",
      "sourceUrl": "https://www.cls.cn/detail/2579061",
      "publishedAt": "2026-12-31T18:51:09.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "【美国国债在月末延续跌势 期货成交量巨大】财联社1月1日电，在月末临近提前收盘之际，各期限美国国债收益率进一步攀升，日内涨幅均达到至少10个基点，国债期货成交量显著放大。2027年3月到期的10年期美国国债期货在纽约时间12:57至13:02期间成交约39.2万份合约，相当于过去一个月日均成交量约165万份的近四分之一。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_85ef98fe1ab1",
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
      "title": "Gamma“缓冲垫”消失，美股直面宏观风险，标普跌破7300点或引发年末抛售",
      "sourceUrl": "https://wallstreetcn.com/articles/3789342",
      "publishedAt": "2026-12-31T18:45:29.000Z",
      "fetchedAt": "2026-12-31T19:55:55.166Z",
      "timeConfidence": "source",
      "summary": "美股迎来2026年最后一个交易日，恰逢期权市场的“减震器”失灵，地缘政治和通胀风险却再度升温。\n12月31日，彭博分析师Michael Ball撰文指出，随着负Gamma敞口扩大，美股对宏观风险的敏感性正在上升，年末最后一个交易日或将迎来剧烈震荡。\n一方面，美国铜关税政策落地引发铜价飙升，美联储会议纪要进一步强化鹰派立场，叠加美国可能再次军事打击伊朗的担忧，市场风险偏好面临多重考验。另一方面，标普",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2977f2bdefb7",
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
          "score": 69,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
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
      "eventId": "event_b08feee93501"
    },
    {
      "title": "贵金属2026年料录得大跌",
      "sourceUrl": "https://www.cls.cn/detail/2579060",
      "publishedAt": "2026-12-31T18:34:25.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "【贵金属2026年料录得大跌】财联社1月1日电，临近收盘，现货黄金2026年预计下跌超16%，为2013年以来最差年度表现。现货白银2026年预计下跌超40%，据LSEG可追溯至1983年的数据，为有记录以来最差年度表现。现货铂金2026年预计下跌29%，为2008年以来最差年度；现货钯金2026年预计下跌超40%，同为2008年以来最差年度。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_118e29184d65",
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
      "title": "Anthropic空头持仓半月激增近八成 新年迎来密集解禁",
      "sourceUrl": "https://www.cls.cn/detail/2579054",
      "publishedAt": "2026-12-31T18:27:05.000Z",
      "fetchedAt": "2026-12-31T19:55:57.043Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（编辑 李莹）作为2026年美股市场备受瞩目的两家上市企业，Anthropic和SpaceX上市后的股价走势大相径庭，前者破发后反弹，后者则在短期大涨后迅速回落。值得关注的是，Anthropic空头持仓近期大幅增加，年初还将迎来密集解禁。\n据媒体当地时间周四（12月31日）报道，周三是Anthropic上市后的第28个交易日。截至当天收盘，该股较上市首日开盘价累计上涨约37.6%。",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fbd48ec331fc",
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
      "eventId": null
    },
    {
      "title": "财联社1月1日电，美联储周四隔夜逆回购协议（RRP）使用规模为222.76亿美元。",
      "sourceUrl": "https://www.cls.cn/detail/2579057",
      "publishedAt": "2026-12-31T18:17:11.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，美联储周四隔夜逆回购协议（RRP）使用规模为222.76亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_1758e9b65037",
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
      "eventId": "event_fc6d26b8bc9a"
    },
    {
      "title": "财联社1月1日电，据美国投资公司协会（ICI），美国货币市场基金资产升至8.088万亿美元。",
      "sourceUrl": "https://www.cls.cn/detail/2579056",
      "publishedAt": "2026-12-31T18:12:19.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，据美国投资公司协会（ICI），美国货币市场基金资产升至8.088万亿美元。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_89beab1c6c7f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 39,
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
          "score": 19,
          "reasons": [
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
          "score": 50,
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
      "eventId": null,
      "attentionScore": 39,
      "llmScores": [
        40,
        37
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "“圣诞行情”恐落空！美股年末四连跌，AI泡沫担忧、鹰派美联储与油价冲击三重打压",
      "sourceUrl": "https://wallstreetcn.com/articles/3789343",
      "publishedAt": "2026-12-31T18:05:55.000Z",
      "fetchedAt": "2026-12-31T19:55:55.166Z",
      "timeConfidence": "source",
      "summary": "2026年最后一个交易日，美股仍未能摆脱抛售压力，未到午盘，标普500指数、道指和纳指的日内跌幅就已经扩大至1%以上、势将连续第四个交易日收跌。此前市场期待的“圣诞行情”不仅迟迟没有兑现，反而在年末最后几个交易日遭遇连续打击。\n&nbsp;\n这轮回落并非单纯的年末获利了结。AI投资回报的不确定性、美联储释放的进一步加息信号、美国国债收益率走高，以及美伊紧张局势推升油价，共同削弱了投资者的风险偏好。",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2e1dccb7077d",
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项"
          ]
        },
        "privateFundSales": {
          "score": 36,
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
      "eventId": "event_cf55445cd947"
    },
    {
      "title": "LME金属期货多数收涨",
      "sourceUrl": "https://www.cls.cn/detail/2579055",
      "publishedAt": "2026-12-31T17:55:49.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "【LME金属期货多数收涨】财联社1月1日电，LME金属期货多数收涨，LME期铜收涨476美元，报12482美元/吨。LME期铝收跌10美元，报2496美元/吨。LME期锌收涨64美元，报3663美元/吨。LME期铅收涨8美元，报1882美元/吨。LME期镍收涨146美元，报14718美元/吨。LME期锡收涨1181美元，报39705美元/吨。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_92b44634b6d7",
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
      "eventId": null
    },
    {
      "title": "消息人士：美情报机构未发现古巴正在研发可打击美国本土的导弹",
      "sourceUrl": "https://www.cls.cn/detail/2579051",
      "publishedAt": "2026-12-31T17:16:24.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "【消息人士：美情报机构未发现古巴正在研发可打击美国本土的导弹】财联社1月1日电，据三名熟悉美国情报评估结果的消息人士称，美国情报机构尚未发现证据表明古巴正在研发能够打击美国本土的导弹，相关情报评估并不支持美国总统特朗普此前的说法。 (央视新闻)",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_afc29e3f847c",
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
      "title": "哥伦比亚军队遭无人机袭击 致2死2伤",
      "sourceUrl": "https://www.cls.cn/detail/2579050",
      "publishedAt": "2026-12-31T17:08:50.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "【哥伦比亚军队遭无人机袭击 致2死2伤】财联社1月1日电，哥伦比亚军方通报说，该国西北部安蒂奥基亚省塞哥维亚市农村地区当天发生一起针对军队的无人机袭击，造成2名军人死亡、2名军人受伤。通报称，哥陆军一支部队在当地开展军事行动期间遭无人机投掷爆炸装置。两名伤员已被转移，正在接受治疗。据军方初步判断，此次袭击可能是从原反政府武装“哥伦比亚革命武装力量”（“哥武”）分裂出来的非法武装组织所为。哥伦比亚总",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_98a6e915e474",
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
      "title": "财联社1月1日电，据美国联邦住宅贷款抵押公司房地美，美国上周30年期固定利率抵押贷款平均利率为7.25%，前值7.21%。",
      "sourceUrl": "https://www.cls.cn/detail/2579048",
      "publishedAt": "2026-12-31T17:02:51.000Z",
      "fetchedAt": "2026-12-31T19:55:55.111Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，据美国联邦住宅贷款抵押公司房地美，美国上周30年期固定利率抵押贷款平均利率为7.25%，前值7.21%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_13ccaf03eded",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
          "score": 28,
          "reasons": [
            "命中关联主题 1 项",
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
      "eventId": "event_993b8fd2d025"
    },
    {
      "title": "夯实中央银行法律基础，加快建设金融强国",
      "sourceUrl": "https://wallstreetcn.com/articles/3789341",
      "publishedAt": "2026-12-31T16:15:54.000Z",
      "fetchedAt": "2026-12-31T16:30:31.305Z",
      "timeConfidence": "source",
      "summary": "据人民银行网站，新修改的《中华人民共和国中国人民银行法》（简称新中国人民银行法）将于2027年4月1日施行。主要从以下方面完善中央银行制度：一是明确中央银行工作总体要求。二是健全货币政策和宏观审慎政策双支柱调控框架。三是充实宏观审慎管理和维护金融稳定功能。四是加强对金融市场以及金融基础设施的管理。五是完善中央银行基础管理制度。六是提升中央银行监管有效性。风险提示及免责条款\n          \n ",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f18f304e033e",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 75,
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
          "score": 46,
          "reasons": [
            "命中关联主题 2 项",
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
      "eventId": null,
      "attentionScore": 75,
      "llmScores": [
        75,
        75
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "韩国12月贸易顺差创历史新高，出口强劲推动增长",
      "sourceUrl": "https://cn.investing.com/news/economic-indicators/article-3734297",
      "publishedAt": "2026-12-31T16:09:49.000Z",
      "fetchedAt": "2027-01-01T06:42:45.158Z",
      "timeConfidence": "source",
      "summary": "",
      "sourceName": "英为财情",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "Investing.com",
      "id": "news_06e56880ce74",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "美国电力公司Xcel Energy签下20年期数据中心供电协议 涉及约80亿美元新增投资",
      "sourceUrl": "https://www.cls.cn/detail/2579027",
      "publishedAt": "2026-12-31T16:09:25.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日讯（编辑 李莹）AI热潮正为美国电力企业带来新的投资机遇。两天内，两家美国电力公司相继披露数据中心供电长约，相关发电项目预计投资合计约112亿美元。\n据媒体当地时间周四（12月31日）报道，美国电力公司Xcel Energy本月与一家超大规模计算服务商签署了为期20年的供电协议，将为其AI数据中心供电，涉及约80亿美元的新增资本投资。\n该项目将配套新增约4.4吉瓦（440万千瓦）发电",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_27b532486410",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 31,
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
      "attentionScore": 31,
      "llmScores": [
        32,
        30
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "财联社1月1日电，美股盘中持续走低，标普500指数跌超1%，纳斯达克综合指数跌1.3%。",
      "sourceUrl": "https://www.cls.cn/detail/2579042",
      "publishedAt": "2026-12-31T16:06:54.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，美股盘中持续走低，标普500指数跌超1%，纳斯达克综合指数跌1.3%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_4d326c2bca4c",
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
      "eventId": null
    },
    {
      "title": "张国清实地检查元旦假期城市安全运行和值班值守情况，看望慰问坚守岗位的一线工作人员",
      "sourceUrl": "https://www.yicai.com/news/103516238.html",
      "publishedAt": "2026-12-31T16:03:21.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "12月31日晚上，上海市委书记张国清实地检查元旦假期城市安全运行和值班值守情况，看望慰问坚守岗位的一线工作人员。他强调，城市高质量发展、高品质生活，离不开高水平安全支撑保障。要深入贯彻习近平总书记重要指示精神，切实增强统筹发展和安全的意识和能力，压紧压实各级责任，抓实抓细安全措施，扎实下好“绣花功夫”，让市民群众过一个平平安安、欢乐祥和的元旦假期。\n\n在轨道交通人民广场站，张国清察看客流情况、站厅",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1552a304bb96",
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
      "title": "财联社1月1日电，印度进一步将棉花进口关税豁免期限延长至2027年6月30日。",
      "sourceUrl": "https://www.cls.cn/detail/2579030",
      "publishedAt": "2026-12-31T16:01:57.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，印度进一步将棉花进口关税豁免期限延长至2027年6月30日。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_e80fe2841368",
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
      "title": "财联社1月1日电，美国2年期国债收益率升至4.96%，为2024年5月以来最高水平。",
      "sourceUrl": "https://www.cls.cn/detail/2579029",
      "publishedAt": "2026-12-31T16:01:24.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社1月1日电，美国2年期国债收益率升至4.96%，为2024年5月以来最高水平。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_0240819e6262",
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
      "eventId": "event_71e1c42ae309"
    },
    {
      "title": "报道：英伟达拟投68亿美元支持三星电机建厂，加码AI芯片先进封装基板产能",
      "sourceUrl": "https://wallstreetcn.com/articles/3789339",
      "publishedAt": "2026-12-31T15:55:17.000Z",
      "fetchedAt": "2026-12-31T16:30:31.305Z",
      "timeConfidence": "source",
      "summary": "AI算力竞赛持续升温，英伟达正将巨额资金投向芯片供应链上游，以确保关键零部件的供应。\n12月31日，据《韩国经济日报》报道，英伟达计划投资约9万亿韩元（约合68亿美元），支持三星电机（Samsung Electro-Mechanics）扩大先进半导体封装基板产能。\n据报道，这笔资金将用于支持三星电机在韩国世宗和釜山建设新工厂，生产用于AI芯片的先进封装基板。\n若消息属实，这将是英伟达首次被披露向三",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_3edf72c5a82d",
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
      "eventId": null
    },
    {
      "title": "财联社12月31日电，美国2年期国债收益率日内上涨10个基点，至4.95%。",
      "sourceUrl": "https://www.cls.cn/detail/2579010",
      "publishedAt": "2026-12-31T15:47:35.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日电，美国2年期国债收益率日内上涨10个基点，至4.95%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_434ac11326c4",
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
      "eventId": "event_0c69dc480481"
    },
    {
      "title": "纳指跌幅扩大至1%",
      "sourceUrl": "https://www.cls.cn/detail/2579002",
      "publishedAt": "2026-12-31T15:37:34.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "【纳指跌幅扩大至1%】财联社12月31日电，美股跌幅扩大，道琼斯指数跌0.83%，标普500指数跌0.88%，纳斯达克综合指数跌1.09%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_cdf954a36305",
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
      "eventId": null
    },
    {
      "title": "财联社12月31日电，美国2年至5年期国债收益率延续涨势，升至当日最高水平。",
      "sourceUrl": "https://www.cls.cn/detail/2579001",
      "publishedAt": "2026-12-31T15:36:41.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日电，美国2年至5年期国债收益率延续涨势，升至当日最高水平。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_b1bed2cdef10",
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
      "eventId": "event_71e1c42ae309"
    },
    {
      "title": "央行：本次中国人民银行法修改健全了货币政策和宏观审慎政策双支柱调控框架",
      "sourceUrl": "https://www.cls.cn/detail/2579000",
      "publishedAt": "2026-12-31T15:35:12.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "【央行：本次中国人民银行法修改健全了货币政策和宏观审慎政策双支柱调控框架】财联社12月31日电，央行网站发文称，本次中国人民银行法修改，系统总结金融改革发展稳定实践经验，深刻把握新时代金融发展规律和中央银行使命任务，主要从以下方面完善中央银行制度：\n\n一是明确中央银行工作总体要求。践行金融工作的政治性、人民性，明确中国人民银行坚持党中央对金融工作的集中统一领导，贯彻落实党和国家路线方针政策、决策部",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2761e45df84f",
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
          "score": 69,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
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
      "eventId": "event_d46fd4c3381e"
    },
    {
      "title": "亿纬锂能全年销售收入超千亿 Q4净利润预计环比下降最高近六成 | 财报解读",
      "sourceUrl": "https://www.cls.cn/detail/2578997",
      "publishedAt": "2026-12-31T15:22:02.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（记者 刘梦然）电池消费税恢复征收与出口退税退坡两项税费政策调整，或将逐步在锂电上市公司业绩中体现。\n今日晚间，亿纬锂能（300014.SZ）发布公告，预计2026年实现归属于上市公司股东的净利润60.36亿元至64.50亿元，同比增长46%至56%；扣非净利润43.34亿元至49.53亿元，同比增长40%至60%；全年销售收入超过1000亿元。\n财联社记者注意到，公司今年前三",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2722fb1274a7",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 58,
      "rawScore": 58,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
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
          "score": 47,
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "财联社12月31日电，美国白宫经济顾问哈塞特谈网络安全问题时表示，正尽可能密切地关注事态发展；建议转向后量子加密技术。目前的风险似乎低于MYTHOS最初构成威胁...",
      "sourceUrl": "https://www.cls.cn/detail/2578996",
      "publishedAt": "2026-12-31T15:17:16.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日电，美国白宫经济顾问哈塞特谈网络安全问题时表示，正尽可能密切地关注事态发展；建议转向后量子加密技术。目前的风险似乎低于MYTHOS最初构成威胁时的水平。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_23e23ab89cb9",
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
      "title": "财联社12月31日电，美国白宫经济顾问哈塞特表示，特朗普相信凯文·沃什能够在美联储内部协调各方、推动形成共识。",
      "sourceUrl": "https://www.cls.cn/detail/2578995",
      "publishedAt": "2026-12-31T15:10:29.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日电，美国白宫经济顾问哈塞特表示，特朗普相信凯文·沃什能够在美联储内部协调各方、推动形成共识。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_485954053e31",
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
      "title": "财联社12月31日电，国际油价涨幅扩大，截至目前，WTI原油期货价格涨6.65%，报81.436美元/桶；布伦特原油期货价格涨6.67%，报89.948美元/桶。",
      "sourceUrl": "https://www.cls.cn/detail/2578994",
      "publishedAt": "2026-12-31T15:08:16.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日电，国际油价涨幅扩大，截至目前，WTI原油期货价格涨6.65%，报81.436美元/桶；布伦特原油期货价格涨6.67%，报89.948美元/桶。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_24176221a3b0",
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
      "title": "三家商业航天企业同日恢复科创板IPO审核 齐指2029年盈利",
      "sourceUrl": "https://www.cls.cn/detail/2578992",
      "publishedAt": "2026-12-31T15:06:05.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "【三家商业航天企业同日恢复科创板IPO审核 齐指2029年盈利】2026年12月31日，上交所官网显示，蓝箭航天、中科宇航、微纳星空三家商业航天企业同日更新财务资料，审核状态由“中止”恢复为“已问询”。《科创板日报》记者注意到，三家公司均将财务数据更新至2026年6月末，上半年全部处于亏损状态，但在招股书中一致将盈利时间锚定在2029年：蓝箭航天预计最早2029年实现合并报表盈利，中科宇航与微纳星",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_162c90c88f65",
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
        "行业动态",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "美国8周期国库券中标利率为4.290% 4周期为4.180%",
      "sourceUrl": "https://www.cls.cn/detail/2578993",
      "publishedAt": "2026-12-31T15:05:34.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "【美国8周期国库券中标利率为4.290% 4周期为4.180%】财联社12月31日电，美国8周期国库券中标利率为4.290%，最高利率投标获配比例为38.06%；4周期国库券中标利率为4.180%，最高利率投标获配比例为99.23%。",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_2f625b26e603",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
          "score": 28,
          "reasons": [
            "命中关联主题 1 项",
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
      "eventId": "event_993b8fd2d025"
    },
    {
      "title": "山鹰国际：收到上交所终止上市事先告知书",
      "sourceUrl": "https://www.cls.cn/detail/2578990",
      "publishedAt": "2026-12-31T15:02:44.000Z",
      "fetchedAt": "2026-12-31T16:30:25.904Z",
      "timeConfidence": "source",
      "summary": "【山鹰国际：收到上交所终止上市事先告知书】财联社12月31日电，山鹰国际(600567.SH)公告称，公司于2026年12月31日收到上海证券交易所上市公司管理一部下发的《关于山鹰国际控股股份公司的终止上市事先告知书》。截至2026年12月31日，公司股票已连续20个交易日的每日股票收盘价均低于1元，触及终止上市情形，上交所将根据相关规定对公司股票作出终止上市的决定。如公司申请听证，应当在收到通知",
      "sourceName": "财联社",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_8f344f50532f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 49,
      "rawScore": 82,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "passesTierGate": false,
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
          "score": 62,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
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
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态",
        "快讯"
      ],
      "eventId": null,
      "attentionScore": 49,
      "llmScores": [
        47,
        51
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "从万福生科到晶华微，中国证券市场先行赔付制度“十年铸剑”",
      "sourceUrl": "https://www.yicai.com/news/103516197.html",
      "publishedAt": "2026-12-31T14:55:01.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "在2027年开始的前夜，证监会发布了2026年的最后一份公告，宣布《证券市场先行赔付指导意见》（下称《意见》）正式落地施行。从2013年5月平安证券因万福生科创业板IPO欺诈发行出资3亿先行赔付，到2026年12月国泰海通证券等因科创板公司晶华微财务造假启动先行赔付，中国证券市场的先行赔付制度，经历十三年探索后，终于走向制度化。“先行赔付是《证券法》规定的证券矛盾纠纷多元化解机制之一，旨在鼓励市场",
      "sourceName": "第一财经",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_e3e387b9ed60",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
      "rawScore": 82,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
        "evidence": 14,
        "recency": 13,
        "actionability": 8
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
          "score": 59,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 46,
          "reasons": [
            "命中关联主题 2 项",
            "含可核对要素"
          ]
        }
      },
      "primaryScene": "marketEducation",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管"
      ],
      "eventId": null,
      "attentionScore": 60,
      "llmScores": [
        56,
        64
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "为防黑客袭击 亚洲部分券商收紧线上交易、转向电话下单",
      "sourceUrl": "https://www.cls.cn/detail/2578966",
      "publishedAt": "2026-12-31T14:47:01.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（编辑 李莹）在全球证券市场加速迈向全天候交易之际，日益严峻的网络安全威胁却让部分亚洲券商重新倚重一种传统的股票交易方式——电话下单。\n据媒体当地时间周四（12月31日）报道，随着AI令网络攻击手段愈发复杂，部分亚洲金融机构正通过限制数字化服务、加强人工审核等方式降低潜在损失，为此不得不牺牲部分交易效率。\n在亚洲部分市场，客户如今需要致电银行或券商办理原本可以通过手机应用完成的",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_eb852ce2a8ac",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 20,
      "rawScore": 60,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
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
          "score": 22,
          "reasons": [
            "命中关联主题 1 项"
          ]
        },
        "marketEducation": {
          "score": 66,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项"
          ]
        },
        "privateFundSales": {
          "score": 31,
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
      "title": "美国AI基建风向变了！为建数据中心，开发商给居民发钱",
      "sourceUrl": "https://www.cls.cn/detail/2578973",
      "publishedAt": "2026-12-31T14:39:28.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（编辑 史正丞）进入2027年，争相在美国各地建设人工智能数据中心的科技巨头们，除了继续争抢芯片、电力和土地外，可能还得为另一项越来越稀缺的资源付出高昂代价——当地居民的支持。\n随着美国中期选举尘埃落定，一批承诺收紧数据中心建设监管的政治人物即将走马上任。过去几年，美国各地争相提供税收优惠、吸引科技巨头投资建设数据中心的局面，也正在发生变化。\n一个颇具冲击力的数据是，在今年美国",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_ad99e0cf282a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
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
          "score": 37,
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
          "score": 37,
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
      "attentionScore": 30,
      "llmScores": [
        30,
        30
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "2026年A股：从暴涨到暴跌、从科技转向红利",
      "sourceUrl": "https://finance.caixin.com/2026-12-31/102521251.html",
      "publishedAt": "2026-12-31T14:21:43.000Z",
      "fetchedAt": "2026-12-31T16:30:30.014Z",
      "timeConfidence": "source",
      "summary": "全年上证指数下跌9.02%，深证成指下挫22.38%，创业板指跌30.47%，科创50跌7.87%，个股逾八成收跌\n    \n     \n     经历2026年下半年的出清与去杠杆后，多家券商对2027年A股的判断整体偏谨慎乐观，认为当前市场已经提前反映了偏悲观的预期。图：IC photo\n    \n   \n       　　【财新网】又到一年收官时。2026年12月31日，上证指数收在3610",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_d64b0468847c",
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
      "eventId": "event_296acd2143ce"
    },
    {
      "title": "存储大年，中部两座半导体产业重镇的进阶",
      "sourceUrl": "https://www.cls.cn/detail/2578961",
      "publishedAt": "2026-12-31T14:21:14.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月31日讯（记者 余诗琪）武汉光谷的一座半导体工厂，还没有正式投产，就已经决定扩产。\n12月25日，西安奕材披露，拟向武汉硅材料基地追加投资60亿元。就在十多天前，这座工厂背后的项目公司刚刚完成了一笔50.77亿元的融资交割。\n按照此前的建设计划，这座工厂要到明年年中才能投产。但其明年计划释放的产能中，已有超过九成被客户提前锁定。\n同日，西安奕材还披露，拟投资约97亿元在合肥建设",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2d6c2d87b218",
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
      "title": "A股年度图鉴：天量成交、上半年AI狂飙、下半年红利逆袭，“股王”21次易主、茅台笑到最后",
      "sourceUrl": "https://wallstreetcn.com/articles/3789337",
      "publishedAt": "2026-12-31T14:14:30.000Z",
      "fetchedAt": "2026-12-31T16:30:31.305Z",
      "timeConfidence": "source",
      "summary": "2026年的A股，在最后一个交易日迎来普涨，却很难用一场跨年红包行情概括全年。\n这一年，市场经历了从高位冲刺到深度调整的反复拉锯。上证指数年初一度逼近4000点，5月中旬冲上4258.86点，创下十年新高，此后震荡回落；创业板指全年下跌30.47%，创近15年来最大年度跌幅。与此同时，全年成交额首次突破560万亿元，市场交投规模再创新高。\n\n指数表现与交易热度背道而驰，成为2026年A股最鲜明的特",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_2166ffd34b1e",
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
          "score": 100,
          "reasons": [
            "命中二级市场投教核心主题 4 项",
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
        "行业动态"
      ],
      "eventId": "event_296acd2143ce"
    },
    {
      "title": "哈国子公司8.9亿元订单解除 金卡智能称将参与后续招投标|速读公告",
      "sourceUrl": "https://www.cls.cn/detail/2578963",
      "publishedAt": "2026-12-31T14:14:14.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（记者 吴蔚玲）历时四个多月，金卡智能（300349.SZ）哈萨克斯坦子公司一笔大额销售合同宣告解除。\n今日晚间，金卡智能公告称，子公司金卡哈萨克与BTS Digital签署了《合同解除协议》，解除双方于今年8月签订的智能燃气表销售合同，合同总金额为620.75亿坚戈（折合人民币约8.9亿元）。\n公告显示，哈萨克斯坦共和国国民经济部自然垄断监管委员会要求只有在“能源和公用事业现",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_4b96b984e362",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 47,
      "rawScore": 70,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 37,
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
          "score": 37,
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
      "attentionScore": 47,
      "llmScores": [
        49,
        44
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "华润微拟挂牌转让子公司股权 价格不低于3.47亿元 标的公司今年获宝鼎投资入股",
      "sourceUrl": "https://www.cls.cn/detail/2578958",
      "publishedAt": "2026-12-31T14:06:02.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月31日讯（记者 郭辉）华润微公告拟挂牌转让子公司股权。\n华润微今日盘后发布公告称，其子公司华润微电子控股有限公司将在上海联合产权交易所公开挂牌转让所持有的润新微电子（大连）有限公司（下称“润新微”）33.25%股权。\n润新微成立于2016年，主要从事硅基氮化镓外延材料及电子元器件的研发、设计、生产和销售，产品应用于电源管理、PD快充及新能源汽车等领域。\n2022年，华润微子公司",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_71f19b87cb31",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 16,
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
      "title": "从“首发扩募”走向“平台整合”，REITs合并指引落地",
      "sourceUrl": "https://www.yicai.com/news/103516189.html",
      "publishedAt": "2026-12-31T14:04:47.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "REITs从“首发扩募”走向“平台整合”，制度体系渐次成型。12月31日，沪深交易所发布《公开募集不动产投资信托基金（REITs）规则适用指引第8号——基金合并（试行）》（下称《指引》），对REITs之间的合并业务作出系统性制度安排。中国REITs市场规模扩张此前主要依靠首发和扩募两条路径。扩募解决的是“装入新资产”，合并涉及的则是基金层面的主体整合。被合并方终止上市并清算，全部资产、负债由合并方",
      "sourceName": "第一财经",
      "category": "products",
      "tags": [
        "产品发布"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_94e010541b3c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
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
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进",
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
          "score": 49,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 71,
          "reasons": [
            "命中私募销售运营核心主题 2 项",
            "命中关联主题 1 项",
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "privateFundSales",
      "selectedForFeatured": true,
      "contentTags": [
        "产品动态"
      ],
      "eventId": null
    },
    {
      "title": "保险资管评级新规落地！6级机构业务将全面受限",
      "sourceUrl": "https://www.yicai.com/news/103516172.html",
      "publishedAt": "2026-12-31T14:02:49.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "作为险资投资的重要“操盘手”，保险资产管理公司迎来了监管评级新政。\n\n金融监管总局12月31日发布《保险资产管理公司监管评级办法》（下称《办法》），该《办法》由《保险资产管理公司监管评级暂行办法》（下称《暂行办法》）全面修订而来。\n\n从《办法》内容来看，根据一定的评级权重，保险资管公司的监管评级结果将被分为1至6级，数值越大反映经营发展状况越不佳。当被评为6级，将被全面限制业务开展，必要时研究启动",
      "sourceName": "第一财经",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_9a0899c5b59b",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 77,
      "rawScore": 91,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 15,
        "recency": 13,
        "actionability": 8
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "regDocument": 6,
        "explicitDate": 3
      },
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "high",
      "why": [
        "专业财经媒体跟进",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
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
          "score": 20,
          "reasons": [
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
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管"
      ],
      "eventId": null,
      "attentionScore": 77,
      "llmScores": [
        79,
        75
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "英伟达跌落美股市值榜首 历史上类似遭遇者多在次年大幅反弹",
      "sourceUrl": "https://www.cls.cn/detail/2578949",
      "publishedAt": "2026-12-31T13:49:43.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（编辑 夏军雄）不到三个月的时间里，英伟达市值较历史峰值蒸发约2.5万亿美元。这家年初市值位居全美第一的科技巨头，如今已滑落至第四位。不过，历史数据显示，遭遇类似重挫的企业多数在次年迎来了反弹。\n截至当地时间12月30日收盘，英伟达股价报136.67美元，今年以来累计下跌约27%，市值缩水约1.2万亿美元至3.28万亿美元。\n据媒体统计，自1990年以来，在英伟达之前，仅有四家",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_1c11a4b494d9",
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
      "eventId": "event_b08feee93501"
    },
    {
      "title": "如何破解供应链金融痛点？国有大行加速AI应用落地",
      "sourceUrl": "https://www.yicai.com/news/103516104.html",
      "publishedAt": "2026-12-31T13:45:24.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "金融科技领域的角逐进入新阶段，国有大行正加速AI应用落地。\n\n临近2026年末，邮储银行发布“U链智融”数智化供应链金融服务体系，宣布供应链金融业务再升级。据邮储银行交易银行部总经理李鹏介绍，“U链智融”是以数智为底座，打造“1+N+X+∞”的全链服务架构，即依托1套总服务体系打造N个核心产品，覆盖融资、结算与资金管理等多元需求，以“一链一图、一链一策、一链一生态”为企业提供定制化融资方案。“∞”",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b24fe181e562",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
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
          "score": 25,
          "reasons": [
            "命中关联主题 1 项",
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
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null
    },
    {
      "title": "境外债重组刚满一年 碧桂园再度停止偿债",
      "sourceUrl": "https://www.caixin.com/2026-12-31/102521235.html",
      "publishedAt": "2026-12-31T13:30:08.000Z",
      "fetchedAt": "2026-12-31T16:30:30.014Z",
      "timeConfidence": "source",
      "summary": "上一轮重组中，碧桂园将部分境外债务的偿付期限延长至2036年，票面年利率低至1%。如今，这家房企已聘请财务及法律顾问，寻求新的境外债务解决方案\n       　　【财新网】2025年12月30日，碧桂园（02007.HK）历时两年多的境外债务重组终于落地。整整一年后，这家曾连续多年位居中国房企销售榜首的企业，再度停止偿付境外债务。\n　　12月31日港股收市后，碧桂园发布公告称，自2026年12月3",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_286d2b96fa32",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 60,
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
      "noiseCaps": [],
      "tierGate": 60,
      "passesTierGate": true,
      "confidence": "medium",
      "why": [
        "专业财经媒体跟进",
        "可转化为客户沟通或投研关注",
        "含机构、文号或可核对数据"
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
      "selectedForFeatured": true,
      "contentTags": [
        "行业动态"
      ],
      "eventId": null,
      "attentionScore": 60,
      "llmScores": [
        64,
        56
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "美股矿业、油气板块逆势走强 网络安全牛股再冲新高 | 今夜看点",
      "sourceUrl": "https://www.cls.cn/detail/2578933",
      "publishedAt": "2026-12-31T13:27:23.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（编辑 史正丞）2026年的最后一个交易日盘前，受美国芯片出口法案即将生效，叠加突然落地的精炼铜关税影响，美股三大期指均承压走弱，铜矿等资源类个股逆势走强。\n截至发稿，纳斯达克100指数期货（2703合约）跌0.75%，标普500指数期货跌0.53%，道指期货跌0.5%。截至最后一个交易日前，两周前一度蒸发年内所有涨幅的标普500指数，仍保有约7%的全年涨幅。\n\n在2026年美",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f6640e2d6a0d",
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
        "深度研究"
      ],
      "eventId": "event_b08feee93501"
    },
    {
      "title": "美精炼铜关税落地 拉涨全球铜价",
      "sourceUrl": "https://www.caixin.com/2026-12-31/102521232.html",
      "publishedAt": "2026-12-31T13:24:35.000Z",
      "fetchedAt": "2026-12-31T16:30:30.014Z",
      "timeConfidence": "source",
      "summary": "美国将自2027年1月1日起，对进口精炼铜征收15%关税；自2028年1月1日起再上调至30%\n       　　【财新网】美国精炼铜关税政策落地，全球铜价应声走高。\n　　当地时间2026年12月30日，美国白宫发布情况说明书：自2027年1月1日起，对进口精炼铜（包括铜合金）征收15%的关税；自2028年1月1日起，该关税进一步上调至30%。此外，美国商务部还将在未来几周内提议对铜衍生品征收更多",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5ff6c07f2f5f",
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
      "eventId": null
    },
    {
      "title": "A股先行赔付21条落地！发方案前资金须足额入专户，会计所、律所亦可参照适用，先行赔付可纳入处罚裁量等考量",
      "sourceUrl": "https://wallstreetcn.com/articles/3789338",
      "publishedAt": "2026-12-31T13:23:51.000Z",
      "fetchedAt": "2026-12-31T16:30:31.305Z",
      "timeConfidence": "source",
      "summary": "中国证监会发布《证券市场先行赔付指导意见》\n2026年12月31日，中国证监会发布了《证券市场先行赔付指导意见》（以下简称《指导意见》），自公布之日起施行。\n中国证监会于2026年10月19日至11月18日就《指导意见》向社会公开征求意见，并通过立法联系点等途径听取了有关方面的意见。社会各界对《指导意见》内容总体支持，提出的修改完善意见建议，中国证监会逐条认真研究，合理建议均予以吸收采纳，有关操作",
      "sourceName": "华尔街见闻",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f40ce38ab92a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 74,
      "rawScore": 81,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 9,
        "recency": 13,
        "actionability": 8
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
          "score": 81,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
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
        "官方监管"
      ],
      "eventId": "event_296acd2143ce",
      "attentionScore": 74,
      "llmScores": [
        78,
        69
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "上市25年 产能全国第二 纸企山鹰国际锁定退市 | 速读公告",
      "sourceUrl": "https://www.cls.cn/detail/2578938",
      "publishedAt": "2026-12-31T13:23:37.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（记者 罗祎辰）上市25年，山鹰国际（600567.SH）走到了退市的终点。这家老牌纸企曾借易主谋求转机，但产能与投资持续扩张，业绩始终未能同步跟上。长期破净之下，两轮回购也未能托住股价，公司最终触及面值退市，成为继佳纸股份（000699.SZ）、银鸽投资（600069.SH）之后又一家退市的A股纸企。\n今日晚间，山鹰国际公告，截至2026年12月31日，公司股票收盘价0.34",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_b0724f705e17",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 59,
      "rawScore": 59,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 12,
        "impact": 21,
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
          "score": 69,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "山鹰国际A股“最后一舞”曲终步未停：退市结局将定 要约博弈继续",
      "sourceUrl": "https://www.cls.cn/detail/2578934",
      "publishedAt": "2026-12-31T13:22:34.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（记者 徐锐）纸业同行发起的部分要约收购，最终也未能改变山鹰国际的A股命运走向。\n2026年12月31日，山鹰国际（600567.SH）股价仍被牢牢摁在跌停板上，报收于0.34元/股，至此公司股价已连续20个交易日低于1元，触及交易类强制退市。收盘逾5亿股的跌停封单，意味着大部分投资者未能在最后时刻“出逃”。不过，与其他“1元退市”的公司不同，山鹰国际此番退市的看点在于：公司目",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_5a703bcd7fc0",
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
      "eventId": "event_296acd2143ce"
    },
    {
      "title": "东莞银行撤单，18年IPO之路折戟",
      "sourceUrl": "https://www.yicai.com/news/103516087.html",
      "publishedAt": "2026-12-31T13:19:41.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "2026年的最后一天，东莞银行终止了IPO进程。深交所网站显示：因东莞银行、保荐人撤回发行上市申请，根据《深圳证券交易所股票发行上市审核规则》第六十二条，交易所决定终止其发行上市审核。东莞银行是全面注册制启动以后的主板存量平移项目，2023年3月，合计有10家银行平移至交易所。而截至12月31日，已有6家银行在过去的3年多时间里陆续撤单，分别为海安银行、药都银行、东莞银行、顺德银行、广州银行、马鞍",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_c9845a8d6f3a",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 45,
      "rawScore": 66,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 8,
        "evidence": 15,
        "recency": 13,
        "actionability": 4
      },
      "evidenceBreakdown": {
        "namedSubject": 6,
        "regDocument": 6,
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
      "attentionScore": 45,
      "llmScores": [
        44,
        45
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "陈吉宁等四落马高官被终止全国人大代表资格",
      "sourceUrl": "https://china.caixin.com/2026-12-31/102521229.html",
      "publishedAt": "2026-12-31T13:16:38.000Z",
      "fetchedAt": "2026-12-31T16:30:30.014Z",
      "timeConfidence": "source",
      "summary": "依照《中华人民共和国全国人民代表大会和地方各级人民代表大会代表法》的有关规定，夏林茂、陈吉宁、王忠林、覃伟中、谢文辉、李先祥的代表资格终止\n    \n     \n     图：视觉中国\n    \n   \n       　　【财新网】12月31日，新华社受权发布丨全国人民代表大会常务委员会公告〔十四届〕第二十一号，公告全文如下：\n全国人民代表大会常务委员会公告\n〔十四届〕第二十一号\n　　河南省第十四",
      "sourceName": "财新网",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_906c517a9a76",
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
      "title": "证监会：金通灵、美尚生态、锦州港等上市公司的证券虚假陈述行为，严重扰乱资本市场秩序，损害广大投资者合法权益，污染资本市场生态。证监会依法作出行政处罚，...",
      "sourceUrl": "https://wallstreetcn.com/articles/3789336",
      "publishedAt": "2026-12-31T13:07:09.000Z",
      "fetchedAt": "2026-12-31T16:30:31.305Z",
      "timeConfidence": "source",
      "summary": "证监会：金通灵、美尚生态、锦州港等上市公司的证券虚假陈述行为，严重扰乱资本市场秩序，损害广大投资者合法权益，污染资本市场生态。证监会依法作出行政处罚，并将涉嫌犯罪主体及时移送公安机关追究刑事责任。风险提示及免责条款\n          \n            市场有风险，投资需谨慎。本文不构成个人投资建议，也未考虑到个别用户特殊的投资目标、财务状况或需要。用户应考虑本文中的任何意见、观点或结论是",
      "sourceName": "华尔街见闻",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_a084e68af48c",
      "tier": "S2",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "score": 58,
      "rawScore": 80,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 6,
        "recency": 13,
        "actionability": 10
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
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 58,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项",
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
        "官方监管"
      ],
      "eventId": "event_6c4a03f7af31",
      "attentionScore": 58,
      "llmScores": [
        54,
        62
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "热门中概股美股盘前多数走强，名创优品涨超3%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136135660185094",
      "publishedAt": "2026-12-31T12:54:46.000Z",
      "fetchedAt": "2026-12-31T16:30:48.270Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，热门中概股美股盘前多数走强，截至发稿，名创优品涨超3%，哔哩哔哩涨超2%，阿里巴巴涨0.76%，京东涨0.38%，网易涨0.16%；老虎证券跌超1%，拼多多跌0.41%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_728aa6d0718c",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 30,
      "rawScore": 62,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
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
          "score": 49,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 1 项"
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "科创板晚报|长存控股IPO审核状态变更为“中止” 开普云子公司签订4亿元算力一体机销售合同",
      "sourceUrl": "https://www.cls.cn/detail/2578922",
      "publishedAt": "2026-12-31T12:54:38.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "《科创板日报》12月31日讯 今日科创板晚报主要内容包括：工信部加强智能穿戴设备进网管理工作；蓝箭航天科创板IPO恢复“已问询”；3天2板奇安信：AI安全相关产品收入占公司营业收入比例较小。\n简讯：\n金融监管总局：要全面加强风险防控 加大对科技创新、“十五五”规划重大工程项目、“六张网”建设等领域的金融支持力度\n金融监管总局近日分别召开银行业、保险业高质量发展座谈会，学习贯彻中央经济工作会议精神以",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_344bd1150d46",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 22,
      "rawScore": 92,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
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
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 71,
          "reasons": [
            "命中保险运营核心主题 1 项",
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
          "score": 40,
          "reasons": [
            "命中关联主题 1 项",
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
      "attentionScore": 22,
      "llmScores": [
        22,
        22
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "碧桂园宣布暂停偿付部分境外债务本息",
      "sourceUrl": "https://wallstreetcn.com/articles/3789335",
      "publishedAt": "2026-12-31T12:54:28.000Z",
      "fetchedAt": "2026-12-31T16:30:31.305Z",
      "timeConfidence": "source",
      "summary": "12月31日，碧桂园(02007.HK)发布公告，公布关于集团流动资金的最新资料。\n公告指出，碧桂园于2025年12月31日披露，通过一项安排计划完成了若干境外债务重组，该计划已于2025年12月30日按条款正式完成。自该计划生效以来，集团已实施多项计划及措施，包括调配有限的财务资源，以确保公司的正常营运以及项目的竣工及交付。\n碧桂园在公告中表示，当前房地产市场仍处于调整期，市场恢复尚需时间，集团",
      "sourceName": "华尔街见闻",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_fd33a51ed136",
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
      "title": "Claude隐私风波升级：Anthropic在美遭付费用户起诉",
      "sourceUrl": "https://www.cls.cn/detail/2578863",
      "publishedAt": "2026-12-31T12:53:17.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（编辑 李莹）Anthropic旗下Claude桌面应用内置设备检测程序一事持续发酵。尽管公司已叫停相关测试并着手删除数据，但围绕用户隐私及订阅权益的争议已延伸至法庭。\n据媒体当地时间周四报道，两名Claude付费用户已向美国加利福尼亚北区联邦地区法院提起诉讼，并寻求代表全美其他符合条件的用户提起集体诉讼。\n代理此案的美国律师事务所Hall Attorneys和Cutter L",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_f9441eec5df3",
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
        "深度研究"
      ],
      "eventId": null
    },
    {
      "title": "美股大型科技股盘前普跌，谷歌跌超1%",
      "sourceUrl": "https://www.36kr.com/newsflashes/4136133454866185",
      "publishedAt": "2026-12-31T12:52:31.000Z",
      "fetchedAt": "2026-12-31T16:30:48.270Z",
      "timeConfidence": "source",
      "summary": "36氪获悉，美股大型科技股盘前普跌，截至发稿，英特尔、谷歌跌超1%，英伟达跌0.91%，Meta跌0.81%，特斯拉跌0.71%，微软跌0.55%，苹果跌0.34%，奈飞跌0.3%。",
      "sourceName": "36氪",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "news_flash",
      "discoveredVia": "RSSHub",
      "id": "news_92ef9b9aa463",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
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
      "tierGate": 70,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "快讯线索，需结合原文判断",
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
        "观点",
        "快讯"
      ],
      "eventId": null
    },
    {
      "title": "先行赔付21条出台，证监会明确从出资到追偿全流程规范",
      "sourceUrl": "https://www.cls.cn/detail/2578915",
      "publishedAt": "2026-12-31T12:51:41.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（记者 王晨）从2013年平安证券为万福生科投资者拿出3亿元，到今年清越科技实控人与券商、会计师事务所共同出资3.7亿元，A股先行赔付走过十余年，迎来一份专门的操作指引。\n12月31日，证监会发布《证券市场先行赔付指导意见》（下称《指导意见》），自公布之日起施行。从谁可以出资，到投资者如何领取赔偿款，再到出资方如何追偿，这份共21条的文件对先行赔付作出系统安排。\n\n从券商宣布拟",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_7412f0cd5379",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "快讯/观点线索",
      "score": 64,
      "rawScore": 82,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
        "evidence": 14,
        "recency": 13,
        "actionability": 8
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
          "score": 81,
          "reasons": [
            "命中二级市场投教核心主题 2 项",
            "命中关联主题 1 项",
            "含可核对要素"
          ]
        },
        "privateFundSales": {
          "score": 46,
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
      "eventId": null,
      "attentionScore": 64,
      "llmScores": [
        65,
        63
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "长三角产业生态观察：链上小微的烦恼与金融解法｜金融调研",
      "sourceUrl": "https://www.yicai.com/news/103515781.html",
      "publishedAt": "2026-12-31T12:51:29.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "作为全国经济的重要动力源，长三角以不到4%的国土面积贡献了全国近四分之一的经济总量。工信部近期公布的2026国家先进制造业集群名单里，16个新晋集群长三角拿下半数。\n\n这里是民营经济最活跃的地区之一，国内超三成的高新技术企业聚集于此。但对无数链上企业来说，科技迭代加快、外部不确定性增多，这份活力不只来自专利和产线，也取决于账面上的资金流。\n\n刚刚召开的中央经济工作会议强调，产业转型升级是大势所趋，",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_baf0024389e3",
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
      "title": "AI进化速递丨Anthropic CEO称2027年将安全列为最高优先事项",
      "sourceUrl": "https://www.yicai.com/news/103515792.html",
      "publishedAt": "2026-12-31T12:46:25.000Z",
      "fetchedAt": "2026-12-31T16:30:51.211Z",
      "timeConfidence": "source",
      "summary": "①工信部：到2028年聚焦智能制造、人工智能等重点领域，制修订标准600项以上；\n\n②高端光模块出口飙涨超10000% AI算力硬件全球爆单；\n\n③Anthropic CEO：新的一年将安全列为最高优先事项，即使拖慢模型开发也在所不惜；\n\n④Anthropic遭黑客攻击；\n\n⑤千里科技与北京元启达成战略合作，携手布局物理AI。",
      "sourceName": "第一财经",
      "category": "industry",
      "tags": [
        "行业动态"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_709d2f1a2a00",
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
      "title": "南向资金追踪｜全年净流入超4600亿港元 12月大幅加仓金融及科技股",
      "sourceUrl": "https://www.cls.cn/detail/2578906",
      "publishedAt": "2026-12-31T12:45:47.000Z",
      "fetchedAt": "2026-12-31T16:31:03.628Z",
      "timeConfidence": "source",
      "summary": "财联社12月31日讯（编辑 冯轶）2026年港股行情正式收官。\n数据显示，全年南向资金累计净流入4635.77亿港元，较上一年少流入逾9400亿港元，同比下滑67%。\n但12月净买入397.90亿港元，较11月环比大增约138%，资金情绪延续修复态势，月末更是连续流入抢筹。\n\n分行业来看，金融及资讯科技业成为12月流入重点，当月净流入均超百亿港元。而医疗保健行业流出趋势加重，合计遭卖出123.42",
      "sourceName": "财联社",
      "category": "research",
      "tags": [
        "研究报告"
      ],
      "evidenceType": "financial_media",
      "discoveredVia": "RSSHub",
      "id": "news_dd17d47c6367",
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
      "eventId": null
    },
    {
      "title": "保险逐项剔除赔偿项目,晋中介休市逐条核对",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2122056904134354929",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2122056904134354929?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-31T11:50:06.000Z",
      "fetchedAt": "2026-12-31T12:18:54.973Z",
      "timeConfidence": "edited",
      "summary": "保险公司针对理赔清单四项费用分别提出异议，王毅超律师以病历、票据、厂区证明与条款解释逐一回应，核心费用项目获得支持。秉持至诚至信、合作共赢的执业理念。联系地址为介休法院东佳泰苑五层502。以严谨的办案风格赢得客户与同行认可。 保险公司对理赔清单上的四项费用逐一提出异议，只回一句“不合理”很难说服人。伤者得把每项费用对应的病历、票据与条款依据一一对上。 案件交给谁办理，执业轨迹与服务方向往往比一句承诺更有参考价值。立足客户核心需求制定务实可行的解决方案；自2017年8月8日起正",
      "zhihuContentId": "7830716014210502892",
      "zhihuContentType": "Article",
      "zhihuAuthority": "3",
      "authorName": "来了",
      "heat": {
        "voteUp": 0,
        "comment": 0,
        "rankingScore": 1.8695759
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_f70b5442036a",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 22,
      "rawScore": 79,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 21,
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
        "从业者实操视角，需自行判断",
        "对展业/配置/合规有直接影响",
        "可转化为客户沟通或投研关注"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 67,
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
        "观点"
      ],
      "eventId": null,
      "attentionScore": 22,
      "llmScores": [
        25,
        18
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_4d7ee2772f2a",
      "title": "人保寿险重磅发布长期护理保障项目",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261231/6379.html",
      "publishedAt": "2026-12-31T08:59:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "时代担当，护佑万家",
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
        "evidence": 6,
        "recency": 13,
        "actionability": 4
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
      "selectedForFeatured": true,
      "eventId": null,
      "timeConfidence": "source"
    },
    {
      "title": "下半年两起处罚均涉财务数据不真实,北京人寿什么情况?",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2122011256362120361",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2122011256362120361?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-31T08:51:40.000Z",
      "fetchedAt": "2026-12-31T12:18:54.973Z",
      "timeConfidence": "edited",
      "summary": "北京人寿对投资时间网、标点财经研究员时表示，总体看，北京人寿安徽分公司各项基础管理制度较为完备，上述监管指出的事项主要集中在制度落地和过程管控的精细化程度上。下一步安徽分公司将着力加强业务、财务、质检等条线协同，推动合规要求更深入嵌入日常经营各环节，提升事前防范和过程管控能力。 针对上述属执行层面需持续规范的环节，北京人寿安徽分公司已第一时间启动立行立改工作，逐项完善流程、压实责任，全面回溯，直面问题，针对涉及违规人员已同步启动内部处罚问责，目前检查问题已基本完成整改。 而此",
      "zhihuContentId": "7732738970157310825",
      "zhihuContentType": "Article",
      "zhihuAuthority": "4",
      "authorName": "投资时报",
      "heat": {
        "voteUp": 1,
        "comment": 0,
        "rankingScore": 1.6889838
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_bfbc43911183",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 52,
      "rawScore": 73,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 20,
        "impact": 25,
        "evidence": 3,
        "recency": 15,
        "actionability": 10
      },
      "evidenceBreakdown": {
        "explicitDate": 3
      },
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
          "score": 44,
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
          "score": 44,
          "reasons": [
            "命中关联主题 2 项",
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
      "attentionScore": 52,
      "llmScores": [
        52,
        51
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_9a64442c4eab",
      "title": "长护险全面建制之后保险公司的经办生意得换一种运营模式",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261231/6378.html",
      "publishedAt": "2026-12-31T08:35:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "从办事务转向做运营，最终实现长护险“价值型经办”",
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
      "id": "news_fbbf653b54c0",
      "title": "十年期国债收益率跌破15创历史新低寿险业预定利率最早7月下调展望2027",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261231/6377.html",
      "publishedAt": "2026-12-31T08:24:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "预定利率调整窗口渐近",
      "contentTags": [
        "行业动态"
      ],
      "scoreDetails": {},
      "score": 44,
      "original": {
        "huibaoxianCategory": "公司动态"
      },
      "discoveredVia": "慧保天下官网",
      "sourceTier": "S2",
      "sourceTierLabel": "专业财经媒体",
      "rawScore": 76,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 25,
        "evidence": 0,
        "recency": 13,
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
          "score": 54,
          "reasons": [
            "命中保险运营核心主题 1 项",
            "命中关联主题 1 项",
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
          "score": 20,
          "reasons": [
            "业务影响较高"
          ]
        }
      },
      "primaryScene": "insurance",
      "selectedForFeatured": false,
      "eventId": null,
      "timeConfidence": "source",
      "attentionScore": 44,
      "llmScores": [
        39,
        48
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "港险风险分析",
      "sourceUrl": "https://zhuanlan.zhihu.com/p/2121996437697323959",
      "sourceUrlRaw": "https://zhuanlan.zhihu.com/p/2121996437697323959?utm_medium=openapi_platform&utm_source=b38f6831b176",
      "publishedAt": "2026-12-31T08:11:12.000Z",
      "fetchedAt": "2026-12-31T12:18:54.973Z",
      "timeConfidence": "edited",
      "summary": "家里老人被网上的理财分析师劝说，迷上了香港的某款网红人寿保险，号称“投资百万人民币，每年可以无风险坐收六万红利”。吵吵着一定要去香港签约，怎么劝都不听。 没办法，只好花两天时间研究了一下这款网红港险公司周XX保险的网红产品【匠X.飞Y】，做了一份分析报告出来。 其实我对保险也不懂，好在这年头人工智能比较好用，搜集资料很方便。看到知乎上面挺多关于这款产品的推介，欢迎专业人士来指点斧正。 一 人员风险 香港保险业的中介必须事先获得香港保监局（IA）牌照，分保险代理和保险经纪两大类",
      "zhihuContentId": "-2340418734048538336",
      "zhihuContentType": "Article",
      "zhihuAuthority": "4",
      "authorName": "平喵盛",
      "heat": {
        "voteUp": 1,
        "comment": 0,
        "rankingScore": 1.8211284
      },
      "sourceName": "知乎",
      "category": "insights",
      "tags": [
        "观点"
      ],
      "evidenceType": "ugc_opinion",
      "discoveredVia": "Zhihu OpenAPI",
      "id": "news_398e35df186f",
      "tier": "S3",
      "sourceTier": "S3",
      "sourceTierLabel": "从业者观点",
      "score": 35,
      "rawScore": 71,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 30,
        "impact": 16,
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
        "可转化为客户沟通或投研关注",
        "时效性高"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 39,
          "reasons": [
            "命中保险运营核心主题 1 项",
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
        "观点"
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
      "title": "中国证监会有关部门负责人答记者问",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7682030/content.shtml",
      "publishedAt": "2026-12-31T04:53:12.000Z",
      "fetchedAt": "2026-12-31T19:57:23.866Z",
      "timeConfidence": "source",
      "summary": "问：2026年12月，南京中院、深圳中院、沈阳中院先后就金通灵、美尚生态、锦州港三个证券虚假陈述责任纠纷特别代表人诉讼案件作出一审宣判。作为证券监管机构，如何评论？\n答：金通灵、美尚生态、锦州港等上市公司的证券虚假陈述行为，严重扰乱资本市场秩序，损害广大投资者合法权益，污染资本市场生态。中国证监会依法作出行政处罚，并将涉嫌犯罪主体及时移送公安机关追究刑事责任。\n前期，南京中院、深圳中院、沈阳中院分",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_f0045aee5f23",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 51,
      "rawScore": 77,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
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
      "tierGate": 50,
      "passesTierGate": false,
      "confidence": "medium",
      "why": [
        "权威原始来源",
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
      "selectedForFeatured": false,
      "contentTags": [
        "官方监管",
        "权威源"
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
      "title": "中国证监会发布《证券市场先行赔付指导意见》",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7681676/content.shtml",
      "publishedAt": "2026-12-31T00:30:17.000Z",
      "fetchedAt": "2026-12-31T19:57:23.866Z",
      "timeConfidence": "source",
      "summary": "2026年12月31日，中国证监会发布了《证券市场先行赔付指导意见》（以下简称《指导意见》），自公布之日起施行。\n中国证监会于2026年10月19日至11月18日就《指导意见》向社会公开征求意见，并通过立法联系点等途径听取了有关方面的意见。社会各界对《指导意见》内容总体支持，提出的修改完善意见建议，中国证监会逐条认真研究，合理建议均予以吸收采纳，有关操作性建议将由投保基金公司在业务规则等中细化。\n",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_0abbc723f252",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 68,
      "rawScore": 77,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 21,
        "evidence": 9,
        "recency": 13,
        "actionability": 8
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
          "score": 65,
          "reasons": [
            "命中二级市场投教核心主题 1 项",
            "命中关联主题 2 项",
            "业务影响较高"
          ]
        },
        "privateFundSales": {
          "score": 65,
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
        "官方监管",
        "权威源"
      ],
      "eventId": "event_6c4a03f7af31",
      "attentionScore": 68,
      "llmScores": [
        65,
        70
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "title": "中国证监会就《证券公司衍生品交易业务管理规定（征求意见稿）》公开征求意见",
      "sourceUrl": "http://www.csrc.gov.cn/csrc/c100028/c7681474/content.shtml",
      "publishedAt": "2026-12-30T23:12:35.000Z",
      "fetchedAt": "2026-12-31T19:57:23.866Z",
      "timeConfidence": "source",
      "summary": "根据《中华人民共和国期货和衍生品法》《衍生品交易监督管理办法（试行）》等有关法律法规，中国证监会起草形成了《证券公司衍生品交易业务管理规定（征求意见稿）》（以下简称《规定》），现向社会公开征求意见。\n证券公司衍生品交易业务起步于2012年，在服务实体经济、服务居民财富管理、机构投资者风险管理、资产配置等方面发挥了重要作用。《规定》总结了前期监管实践，进一步细化证券公司开展衍生品交易业务的具体规范，",
      "sourceName": "证监会",
      "category": "regulatory",
      "tags": [
        "监管政策"
      ],
      "evidenceType": "official_notice",
      "discoveredVia": "RSSHub",
      "id": "news_0b190bc26a79",
      "tier": "S0",
      "sourceTier": "S0",
      "sourceTierLabel": "权威原始源",
      "score": 62,
      "rawScore": 86,
      "scoreLabel": "从业价值",
      "scoreBreakdown": {
        "relevance": 26,
        "impact": 25,
        "evidence": 12,
        "recency": 13,
        "actionability": 10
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
          "score": 54,
          "reasons": [
            "命中关联主题 3 项",
            "业务影响较高"
          ]
        },
        "marketEducation": {
          "score": 39,
          "reasons": [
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
      "primaryScene": "insurance",
      "selectedForFeatured": true,
      "contentTags": [
        "官方监管",
        "权威源"
      ],
      "eventId": "event_6c4a03f7af31",
      "attentionScore": 62,
      "llmScores": [
        59,
        64
      ],
      "scoredBy": "llm",
      "llmScorePromptHash": "d510b826460f26d0"
    },
    {
      "id": "news_0993f1c853b8",
      "title": "中国太保签发全国首单中试平台责任险",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261230/6376.html",
      "publishedAt": "2026-12-30T15:39:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "护航科技成果转化“最后一公里”",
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
      "id": "news_24e132df3732",
      "title": "中国人保多项目荣获人民银行2025年度金融科技发展奖",
      "sourceUrl": "http://www.huibaoxian.com.cn//htm/pc/20261230/6375.html",
      "publishedAt": "2026-12-30T15:34:00.000Z",
      "sourceName": "慧保天下",
      "category": "industry",
      "tier": "S2",
      "evidenceType": "financial_media",
      "summary": "持续推进保险数智化转型、深化AI赋能业务的扎实成效",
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
      "noiseCaps": [
        "无规模的案例与合作PR"
      ],
      "tierGate": 60,
      "passesTierGate": false,
      "confidence": "low",
      "why": [
        "专业财经媒体跟进"
      ],
      "scenarioScores": {
        "insurance": {
          "score": 45,
          "reasons": [
            "命中保险运营核心主题 1 项",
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
      "eventId": null,
      "timeConfidence": "source"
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
      "score": 52,
      "original": {
        "huibaoxianCategory": "公司动态"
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
          "score": 32,
          "reasons": [
            "命中保险运营核心主题 1 项"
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
      "timeConfidence": "source"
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
    }
  ],
  "curationStats": {
    "scenes": {
      "insurance": 80,
      "privateFundSales": 5,
      "marketEducation": 65
    },
    "featured": 19,
    "gate": {
      "passed": 19,
      "total": 150,
      "byTier": {
        "S2": {
          "total": 69,
          "passed": 11
        },
        "S3": {
          "total": 75,
          "passed": 5
        },
        "S0": {
          "total": 6,
          "passed": 3
        }
      }
    }
  },
  "sections": {
    "regulatory": [
      "news_e3e387b9ed60",
      "news_9a0899c5b59b",
      "news_f40ce38ab92a",
      "news_a084e68af48c",
      "news_f0045aee5f23",
      "news_0abbc723f252",
      "news_0b190bc26a79",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89"
    ],
    "products": [
      "news_94e010541b3c"
    ],
    "industry": [
      "news_f36de29a6229",
      "news_268bbb5e5cf8",
      "news_982da34e9929",
      "news_8887ec667de6",
      "news_09a20b798fe9",
      "news_846c7ce244cb",
      "news_988a85c3cb54",
      "news_cde497bd4ed9",
      "news_884af954883b",
      "news_19a0ffe39674"
    ],
    "research": [
      "news_43a97aa520b2",
      "news_e4ebed5611c4",
      "news_741eeb599fd3",
      "news_004fc0e80e26",
      "news_b4b7200c2691",
      "news_4557a86000f0",
      "news_82ddd2d357c3",
      "news_54d53c798e84",
      "news_ff4666898cb0",
      "news_1b94112fc68b"
    ],
    "insights": [
      "news_cada49a8add2",
      "news_53f5e9af264f",
      "news_b01cbce53da4",
      "news_dea267e2b46e",
      "news_c1a77d6ad09f",
      "news_b7f5e349cf94",
      "news_4050c8de8271",
      "news_85e8b1dede88",
      "news_a3c90aa594cc",
      "news_a9eb261678ea"
    ]
  },
  "flashes": [
    {
      "id": "news_f36de29a6229",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_268bbb5e5cf8",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_982da34e9929",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_8887ec667de6",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_09a20b798fe9",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_846c7ce244cb",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_988a85c3cb54",
      "dotClass": "flash-dot-blue"
    },
    {
      "id": "news_cada49a8add2",
      "dotClass": "flash-dot-blue"
    }
  ],
  "keywordIndex": {
    "保险": [
      "news_982da34e9929",
      "news_b7f5e349cf94",
      "news_54d53c798e84",
      "news_9a0899c5b59b",
      "news_344bd1150d46",
      "news_f70b5442036a",
      "news_9a64442c4eab",
      "news_398e35df186f",
      "news_24e132df3732",
      "news_2a3ba0248772"
    ],
    "赔付": [
      "news_e3e387b9ed60",
      "news_f40ce38ab92a",
      "news_7412f0cd5379",
      "news_0abbc723f252"
    ],
    "理赔": [
      "news_f70b5442036a"
    ],
    "保额": [
      "news_cada49a8add2"
    ],
    "保险业": [
      "news_344bd1150d46",
      "news_398e35df186f"
    ],
    "保险公司": [
      "news_f70b5442036a",
      "news_9a64442c4eab"
    ],
    "保险销售": [
      "news_b7f5e349cf94"
    ],
    "年金": [
      "news_202dd1c70cec"
    ],
    "寿险": [
      "news_cada49a8add2",
      "news_4d7ee2772f2a",
      "news_fbbf653b54c0"
    ],
    "终身寿险": [
      "news_cada49a8add2"
    ],
    "增额终身寿": [
      "news_cada49a8add2"
    ],
    "责任险": [
      "news_0993f1c853b8"
    ],
    "太保": [
      "news_0993f1c853b8"
    ],
    "人保": [
      "news_4d7ee2772f2a",
      "news_24e132df3732"
    ],
    "银行": [
      "news_a32ac888372e",
      "news_f18f304e033e",
      "news_2761e45df84f",
      "news_eb852ce2a8ac",
      "news_b24fe181e562",
      "news_c9845a8d6f3a",
      "news_344bd1150d46",
      "news_24e132df3732",
      "news_49dbfe57120a",
      "news_a2af3fb05e89"
    ],
    "央行": [
      "news_202dd1c70cec",
      "news_2761e45df84f"
    ],
    "利率": [
      "news_cada49a8add2",
      "news_beca3b5138bc",
      "news_523f42d4c106",
      "news_b4b7200c2691",
      "news_202dd1c70cec",
      "news_2eecd730e913",
      "news_2a5147799788",
      "news_13ccaf03eded",
      "news_2f625b26e603",
      "news_286d2b96fa32",
      "news_fbbf653b54c0"
    ],
    "逆回购": [
      "news_1758e9b65037"
    ],
    "降息": [
      "news_857cdf6f2800",
      "news_202dd1c70cec"
    ],
    "加息": [
      "news_f36de29a6229",
      "news_857cdf6f2800",
      "news_523f42d4c106",
      "news_b4b7200c2691",
      "news_937b2c1e0d30",
      "news_7854b6402962",
      "news_2e1dccb7077d"
    ],
    "流动性": [
      "news_a2af3fb05e89"
    ],
    "理财": [
      "news_398e35df186f"
    ],
    "破净": [
      "news_b0724f705e17"
    ],
    "股票": [
      "news_67ddc9056c44",
      "news_8f344f50532f",
      "news_eb852ce2a8ac",
      "news_b0724f705e17",
      "news_c9845a8d6f3a"
    ],
    "A股": [
      "news_4c94be03f53d",
      "news_df9080217e28",
      "news_2a71d2cb43e9",
      "news_d64b0468847c",
      "news_2166ffd34b1e",
      "news_f40ce38ab92a",
      "news_b0724f705e17",
      "news_5a703bcd7fc0",
      "news_7412f0cd5379"
    ],
    "港股": [
      "news_2a71d2cb43e9",
      "news_286d2b96fa32",
      "news_dd17d47c6367"
    ],
    "美股": [
      "news_555b10235daf",
      "news_9524f4c2d7f0",
      "news_af254f74ca36",
      "news_2a71d2cb43e9",
      "news_82ddd2d357c3",
      "news_2eecd730e913",
      "news_ff4666898cb0",
      "news_1b94112fc68b",
      "news_2977f2bdefb7",
      "news_fbd48ec331fc",
      "news_2e1dccb7077d",
      "news_4d326c2bca4c",
      "news_cdf954a36305",
      "news_1c11a4b494d9",
      "news_f6640e2d6a0d",
      "news_728aa6d0718c",
      "news_92ef9b9aa463"
    ],
    "指数": [
      "news_857cdf6f2800",
      "news_7ed3895238e6",
      "news_523f42d4c106",
      "news_df9080217e28",
      "news_af254f74ca36",
      "news_2a71d2cb43e9",
      "news_82ddd2d357c3",
      "news_8cd6faf78dc3",
      "news_1b94112fc68b",
      "news_2e1dccb7077d",
      "news_4d326c2bca4c",
      "news_cdf954a36305",
      "news_d64b0468847c",
      "news_2166ffd34b1e",
      "news_f6640e2d6a0d"
    ],
    "沪深300": [
      "news_df9080217e28"
    ],
    "ETF": [
      "news_202dd1c70cec"
    ],
    "公募基金": [
      "news_741eeb599fd3",
      "news_004fc0e80e26"
    ],
    "债券": [
      "news_639f75ca52ec",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89"
    ],
    "国债": [
      "news_639f75ca52ec",
      "news_a9af072a4290",
      "news_dc546851c5e5",
      "news_85ef98fe1ab1",
      "news_2e1dccb7077d",
      "news_0240819e6262",
      "news_434ac11326c4",
      "news_b1bed2cdef10",
      "news_fbbf653b54c0"
    ],
    "期货": [
      "news_b4b7200c2691",
      "news_555b10235daf",
      "news_cfcf46ce12af",
      "news_8df9ea1d3192",
      "news_85ef98fe1ab1",
      "news_92b44634b6d7",
      "news_24176221a3b0",
      "news_f6640e2d6a0d",
      "news_0b190bc26a79"
    ],
    "期权": [
      "news_2977f2bdefb7"
    ],
    "衍生品": [
      "news_5ff6c07f2f5f",
      "news_0b190bc26a79"
    ],
    "IPO": [
      "news_162c90c88f65",
      "news_e3e387b9ed60",
      "news_c9845a8d6f3a",
      "news_344bd1150d46"
    ],
    "上市": [
      "news_53f5e9af264f",
      "news_fbd48ec331fc",
      "news_2722fb1274a7",
      "news_8f344f50532f",
      "news_94e010541b3c",
      "news_b0724f705e17",
      "news_c9845a8d6f3a",
      "news_a084e68af48c",
      "news_f0045aee5f23"
    ],
    "退市": [
      "news_b0724f705e17",
      "news_5a703bcd7fc0"
    ],
    "回购": [
      "news_1758e9b65037",
      "news_b0724f705e17"
    ],
    "券商": [
      "news_988a85c3cb54",
      "news_67ddc9056c44",
      "news_a9eb261678ea",
      "news_eb852ce2a8ac",
      "news_d64b0468847c",
      "news_7412f0cd5379"
    ],
    "投行": [
      "news_4afe56cc6c17"
    ],
    "经纪": [
      "news_398e35df186f"
    ],
    "投资者": [
      "news_b4b7200c2691",
      "news_2eecd730e913",
      "news_ff4666898cb0",
      "news_2e1dccb7077d",
      "news_5a703bcd7fc0",
      "news_a084e68af48c",
      "news_7412f0cd5379",
      "news_f0045aee5f23",
      "news_0b190bc26a79"
    ],
    "机构": [
      "news_988a85c3cb54",
      "news_e98794f47c8b",
      "news_831589ff79e3",
      "news_01af5b081d60",
      "news_a9eb261678ea",
      "news_6e52f51e5e62",
      "news_27136021b814",
      "news_afc29e3f847c",
      "news_eb852ce2a8ac",
      "news_9a0899c5b59b",
      "news_f0045aee5f23",
      "news_0b190bc26a79",
      "news_ec2609d9fcb4"
    ],
    "南向资金": [
      "news_dd17d47c6367"
    ],
    "监管": [
      "news_e98794f47c8b",
      "news_43a97aa520b2",
      "news_f18f304e033e",
      "news_ad99e0cf282a",
      "news_4b96b984e362",
      "news_9a0899c5b59b",
      "news_344bd1150d46",
      "news_bfbc43911183",
      "news_f0045aee5f23",
      "news_0b190bc26a79",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89"
    ],
    "金融监管": [
      "news_9a0899c5b59b",
      "news_344bd1150d46",
      "news_49dbfe57120a"
    ],
    "证监会": [
      "news_e3e387b9ed60",
      "news_f40ce38ab92a",
      "news_a084e68af48c",
      "news_7412f0cd5379",
      "news_f0045aee5f23",
      "news_0abbc723f252",
      "news_0b190bc26a79",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4",
      "news_a2af3fb05e89"
    ],
    "深交所": [
      "news_c9845a8d6f3a"
    ],
    "上交所": [
      "news_162c90c88f65",
      "news_8f344f50532f"
    ],
    "合规": [
      "news_43a97aa520b2",
      "news_bfbc43911183"
    ],
    "处罚": [
      "news_f40ce38ab92a",
      "news_a084e68af48c",
      "news_bfbc43911183",
      "news_f0045aee5f23"
    ],
    "问责": [
      "news_bfbc43911183"
    ],
    "整改": [
      "news_b01cbce53da4",
      "news_bfbc43911183"
    ],
    "通报": [
      "news_846c7ce244cb",
      "news_b01cbce53da4",
      "news_04de34e960db",
      "news_c7a91f31fcf1",
      "news_98a6e915e474"
    ],
    "条款": [
      "news_c1a77d6ad09f",
      "news_507412a7e275",
      "news_5c76ba69ba5e",
      "news_f18f304e033e",
      "news_a084e68af48c",
      "news_fd33a51ed136",
      "news_f70b5442036a"
    ],
    "办法": [
      "news_b7f5e349cf94",
      "news_9a0899c5b59b",
      "news_398e35df186f",
      "news_0b190bc26a79",
      "news_ec2609d9fcb4"
    ],
    "通知": [
      "news_1cba9abeeff8",
      "news_8f344f50532f"
    ],
    "指引": [
      "news_94e010541b3c",
      "news_7412f0cd5379"
    ],
    "意见": [
      "news_2e767dcbe3fa",
      "news_507412a7e275",
      "news_5c76ba69ba5e",
      "news_e3e387b9ed60",
      "news_f40ce38ab92a",
      "news_a084e68af48c",
      "news_7412f0cd5379",
      "news_0abbc723f252",
      "news_0b190bc26a79",
      "news_ec2609d9fcb4"
    ],
    "规定": [
      "news_2e767dcbe3fa",
      "news_dea267e2b46e",
      "news_b7f5e349cf94",
      "news_d198733d75d5",
      "news_85e8b1dede88",
      "news_8f344f50532f",
      "news_e3e387b9ed60",
      "news_906c517a9a76",
      "news_0b190bc26a79",
      "news_ec2609d9fcb4"
    ],
    "法规": [
      "news_0b190bc26a79",
      "news_ec2609d9fcb4"
    ],
    "解读": [
      "news_43a97aa520b2",
      "news_2722fb1274a7"
    ],
    "牌照": [
      "news_398e35df186f"
    ],
    "返佣": [
      "news_be2cd97ee46f"
    ],
    "经济": [
      "news_09a20b798fe9",
      "news_67ddc9056c44",
      "news_01af5b081d60",
      "news_e4ebed5611c4",
      "news_df9080217e28",
      "news_937b2c1e0d30",
      "news_b389d184e3ca",
      "news_3edf72c5a82d",
      "news_23e23ab89cb9",
      "news_485954053e31",
      "news_4b96b984e362",
      "news_344bd1150d46",
      "news_baf0024389e3",
      "news_0b190bc26a79",
      "news_49dbfe57120a"
    ],
    "宏观经济": [
      "news_df9080217e28"
    ],
    "高质量发展": [
      "news_982da34e9929",
      "news_1552a304bb96",
      "news_344bd1150d46",
      "news_49dbfe57120a",
      "news_ec2609d9fcb4"
    ],
    "信贷": [
      "news_4afe56cc6c17"
    ],
    "货币政策": [
      "news_a32ac888372e",
      "news_b4b7200c2691",
      "news_ff4666898cb0",
      "news_f18f304e033e",
      "news_2761e45df84f"
    ],
    "人民币": [
      "news_a32ac888372e",
      "news_4b96b984e362",
      "news_398e35df186f"
    ],
    "美元": [
      "news_f36de29a6229",
      "news_268bbb5e5cf8",
      "news_19a0ffe39674",
      "news_857cdf6f2800",
      "news_4afe56cc6c17",
      "news_beca3b5138bc",
      "news_639f75ca52ec",
      "news_7ed3895238e6",
      "news_01af5b081d60",
      "news_523f42d4c106",
      "news_8be8fdbbf20c",
      "news_555b10235daf",
      "news_202dd1c70cec",
      "news_2a71d2cb43e9",
      "news_8cd6faf78dc3",
      "news_ff4666898cb0",
      "news_cfcf46ce12af",
      "news_1758e9b65037",
      "news_89beab1c6c7f",
      "news_92b44634b6d7",
      "news_27b532486410",
      "news_3edf72c5a82d",
      "news_24176221a3b0",
      "news_1c11a4b494d9"
    ],
    "欧元": [
      "news_639f75ca52ec",
      "news_523f42d4c106"
    ],
    "通胀": [
      "news_f36de29a6229",
      "news_b4b7200c2691",
      "news_2eecd730e913",
      "news_937b2c1e0d30",
      "news_2977f2bdefb7"
    ],
    "衰退": [
      "news_67ddc9056c44"
    ],
    "房地产": [
      "news_cde497bd4ed9",
      "news_fd33a51ed136"
    ],
    "地产": [
      "news_cde497bd4ed9",
      "news_d198733d75d5",
      "news_85e8b1dede88",
      "news_fd33a51ed136"
    ],
    "楼市": [
      "news_4050c8de8271"
    ],
    "消费": [
      "news_988a85c3cb54",
      "news_e98794f47c8b",
      "news_97af5fe47166",
      "news_e4ebed5611c4",
      "news_2eecd730e913",
      "news_2722fb1274a7"
    ],
    "投资": [
      "news_988a85c3cb54",
      "news_19a0ffe39674",
      "news_507412a7e275",
      "news_67ddc9056c44",
      "news_7ed3895238e6",
      "news_df9080217e28",
      "news_741eeb599fd3",
      "news_b4b7200c2691",
      "news_202dd1c70cec",
      "news_2eecd730e913",
      "news_ff4666898cb0",
      "news_5c76ba69ba5e",
      "news_1b94112fc68b",
      "news_89beab1c6c7f",
      "news_2e1dccb7077d",
      "news_27b532486410",
      "news_3edf72c5a82d",
      "news_ad99e0cf282a",
      "news_2d6c2d87b218",
      "news_71f19b87cb31",
      "news_94e010541b3c",
      "news_9a0899c5b59b",
      "news_b0724f705e17",
      "news_5a703bcd7fc0",
      "news_a084e68af48c",
      "news_7412f0cd5379",
      "news_bfbc43911183",
      "news_398e35df186f",
      "news_f0045aee5f23",
      "news_0b190bc26a79"
    ],
    "出口": [
      "news_268bbb5e5cf8",
      "news_19a0ffe39674",
      "news_be7508d431a7",
      "news_347dcc16b487",
      "news_97af5fe47166",
      "news_a3c90aa594cc",
      "news_06e56880ce74",
      "news_2722fb1274a7",
      "news_f6640e2d6a0d",
      "news_709d2f1a2a00"
    ],
    "进口": [
      "news_a3c90aa594cc",
      "news_555b10235daf",
      "news_e80fe2841368",
      "news_5ff6c07f2f5f"
    ],
    "贸易": [
      "news_19a0ffe39674",
      "news_555b10235daf",
      "news_82ddd2d357c3",
      "news_06e56880ce74"
    ],
    "产业链": [
      "news_884af954883b",
      "news_be7508d431a7",
      "news_4c94be03f53d",
      "news_ff4666898cb0"
    ],
    "供应链": [
      "news_884af954883b",
      "news_be7508d431a7",
      "news_3edf72c5a82d",
      "news_b24fe181e562"
    ],
    "就业": [
      "news_982da34e9929",
      "news_2e767dcbe3fa",
      "news_831589ff79e3",
      "news_54d53c798e84"
    ],
    "收入": [
      "news_8887ec667de6",
      "news_45c88b0efd8e",
      "news_831589ff79e3",
      "news_a5a9aaba9544",
      "news_2722fb1274a7",
      "news_344bd1150d46"
    ],
    "黄金": [
      "news_f36de29a6229",
      "news_beca3b5138bc",
      "news_8be8fdbbf20c",
      "news_555b10235daf",
      "news_202dd1c70cec",
      "news_2a71d2cb43e9",
      "news_ff4666898cb0",
      "news_c7a91f31fcf1",
      "news_118e29184d65"
    ],
    "金价": [
      "news_cada49a8add2",
      "news_202dd1c70cec"
    ],
    "原油": [
      "news_beca3b5138bc",
      "news_639f75ca52ec",
      "news_004fc0e80e26",
      "news_8be8fdbbf20c",
      "news_555b10235daf",
      "news_c7a91f31fcf1",
      "news_7854b6402962",
      "news_cfcf46ce12af",
      "news_24176221a3b0"
    ],
    "大宗商品": [
      "news_beca3b5138bc",
      "news_555b10235daf"
    ],
    "工业": [
      "news_988a85c3cb54",
      "news_884af954883b",
      "news_8be8fdbbf20c",
      "news_af254f74ca36",
      "news_ff4666898cb0"
    ],
    "利润": [
      "news_347dcc16b487",
      "news_2722fb1274a7"
    ],
    "股市": [
      "news_639f75ca52ec",
      "news_df9080217e28",
      "news_82ddd2d357c3",
      "news_2eecd730e913",
      "news_ff4666898cb0",
      "news_fbd48ec331fc",
      "news_1c11a4b494d9"
    ],
    "美联储": [
      "news_857cdf6f2800",
      "news_7ed3895238e6",
      "news_523f42d4c106",
      "news_b4b7200c2691",
      "news_202dd1c70cec",
      "news_9524f4c2d7f0",
      "news_2a71d2cb43e9",
      "news_82ddd2d357c3",
      "news_2eecd730e913",
      "news_937b2c1e0d30",
      "news_2a5147799788",
      "news_7854b6402962",
      "news_2977f2bdefb7",
      "news_1758e9b65037",
      "news_2e1dccb7077d",
      "news_485954053e31"
    ],
    "财报": [
      "news_2722fb1274a7"
    ],
    "信托": [
      "news_94e010541b3c"
    ],
    "资产配置": [
      "news_0b190bc26a79"
    ],
    "财富管理": [
      "news_0b190bc26a79"
    ],
    "资管": [
      "news_9a0899c5b59b"
    ],
    "净值": [
      "news_004fc0e80e26"
    ],
    "权益": [
      "news_884af954883b",
      "news_df9080217e28",
      "news_004fc0e80e26",
      "news_4557a86000f0",
      "news_a084e68af48c",
      "news_f9441eec5df3",
      "news_f0045aee5f23"
    ],
    "IRR": [
      "news_cada49a8add2"
    ],
    "募集": [
      "news_4afe56cc6c17",
      "news_94e010541b3c"
    ],
    "认购": [
      "news_c65d34504086"
    ]
  },
  "sourceHealth": {
    "generatedAt": "2027-01-01T07:38:25.020Z",
    "status": "healthy",
    "totalSources": 12,
    "successfulSources": 9,
    "usableSources": 9,
    "failedSources": 3,
    "staleSources": 0,
    "fetchLimitReachedSources": 0,
    "coverageRate": 0.75,
    "freshestPublishedAt": "2027-01-01T07:28:15.000Z",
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
        "addedCount": 2,
        "durationMs": 1239,
        "latestPublishedAt": "2027-01-01T06:04:44.000Z",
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
        "addedCount": 1,
        "durationMs": 1789,
        "latestPublishedAt": "2027-01-01T07:20:46.000Z",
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
        "addedCount": 8,
        "durationMs": 33112,
        "latestPublishedAt": "2027-01-01T06:55:25.000Z",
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
        "addedCount": 2,
        "durationMs": 51560,
        "latestPublishedAt": "2027-01-01T07:28:15.000Z",
        "usedEndpoint": "rsshub-balancer.virworks.moe"
      },
      {
        "sourceId": "source_7b954bfc72",
        "sourceName": "财联社",
        "tier": "S2",
        "category": "research",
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
        "durationMs": 57365,
        "latestPublishedAt": null,
        "usedEndpoint": null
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
        "addedCount": 0,
        "durationMs": 1231,
        "latestPublishedAt": "2027-01-01T07:00:41.000Z",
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
        "stale": false,
        "itemCount": 0,
        "rawItemCount": 0,
        "acceptedItemCount": 0,
        "initialFetchLimit": 1,
        "fetchLimit": 1,
        "fetchLimitExpanded": false,
        "fetchLimitReached": false,
        "addedCount": 0,
        "durationMs": 57366,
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
        "durationMs": 57894,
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
        "addedCount": 2,
        "durationMs": 758,
        "latestPublishedAt": "2026-12-31T23:27:05.000Z",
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
        "durationMs": 752,
        "latestPublishedAt": "2026-12-31T16:09:49.000Z",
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
        "durationMs": 43309,
        "latestPublishedAt": "2027-01-01T05:54:23.000Z",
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
        "addedCount": 5,
        "durationMs": 7553,
        "latestPublishedAt": "2026-12-31T08:59:00.000Z",
        "usedEndpoint": null
      }
    ],
    "phaseTimings": {
      "load": 11,
      "sources": 57910,
      "cpu-merge": 23,
      "llm-select": 187108,
      "cpu-curation": 81,
      "llm-events-judge": 30236,
      "cpu-events": 1784,
      "llm-events-summary": 11725,
      "cpu-history": 14,
      "macro": 2216,
      "llm-analysis": 24607
    }
  },
  "historyStats": {
    "itemCount": 5000,
    "eventCount": 618,
    "retentionDays": 90
  },
  "macro": {
    "updatedAt": "2027-01-01T07:38:25.020Z",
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
        "value": "5.21%",
        "note": "较12月30日 5.06% 上升",
        "direction": "up",
        "asOf": "2026-12-31",
        "source": "美国财政部",
        "mode": "auto",
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "value": 5.06
          },
          {
            "date": "2026-12-31",
            "value": 5.21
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
        "value": "6.6665",
        "note": "较12月30日 6.6621 上升",
        "direction": "up",
        "asOf": "2026-12-31",
        "source": "Frankfurter/ECB",
        "mode": "auto",
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "value": 6.6621
          },
          {
            "date": "2026-12-31",
            "value": 6.6665
          }
        ]
      },
      {
        "key": "gold",
        "name": "现货黄金",
        "value": "$3,578",
        "note": "较2026年12月31日 $3,577 持平",
        "direction": "flat",
        "asOf": "2027-01-01",
        "source": "gold-api.com",
        "mode": "auto",
        "series": []
      },
      {
        "key": "cngold",
        "name": "国内金价",
        "value": "¥768.36",
        "note": "较12月30日 ¥765.53 上升",
        "direction": "up",
        "asOf": "2026-12-31",
        "source": "上海黄金交易所 Au99.99",
        "mode": "auto",
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "value": 765.53
          },
          {
            "date": "2026-12-31",
            "value": 768.36
          }
        ]
      }
    ]
  },
  "aiAnalysis": {
    "schemaVersion": "2.0",
    "generatedBy": "llm",
    "dailyTakeaway": {
      "text": "2026年收官日监管密集落地：证监会发布《证券市场先行赔付指导意见》21条，明确出资入专户、扩大至会计所律所、纳入处罚裁量，结束十年试点进入制度化阶段；金融监管总局同步推出保险资管公司监管评级办法，6级机构业务将全面受限，直接约束险资管理平台；《中国人民银行法》修订版将于2027年4月施行，夯实中央银行法律基础。",
      "evidenceItemIds": [
        "news_f40ce38ab92a",
        "news_9a0899c5b59b",
        "news_f18f304e033e"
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
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "潘功胜与吴清会谈，证监会与央行等就资本市场改革发展稳定工作交流",
        "latestProgress": "证监会与央行、国资委、金融监管总局等交流资本市场改革发展稳定工作"
      },
      {
        "eventId": "event_b08feee93501",
        "title": "Gamma“缓冲垫”消失，美股直面宏观风险，标普跌破7300点或引发年末抛售",
        "mainItemId": "news_2977f2bdefb7",
        "relatedItemIds": [
          "news_1c11a4b494d9",
          "news_f6640e2d6a0d",
          "news_2eecd730e913",
          "news_af254f74ca36"
        ],
        "evidenceItemIds": [
          "news_1c11a4b494d9",
          "news_f6640e2d6a0d",
          "news_2977f2bdefb7",
          "news_2eecd730e913",
          "news_af254f74ca36"
        ],
        "historicalEvidenceCount": 45,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "2026年美股全年涨幅创四年最小，AI交易退潮、能源股领涨，七巨头沦为落后股",
        "latestProgress": "美股四连阴收官，半导体光通信低迷，铜矿股受关税提振，布油涨超7%"
      },
      {
        "eventId": "event_296acd2143ce",
        "title": "博道基金董事长莫泰山：A股权益投资将重回阿尔法时代",
        "mainItemId": "news_df9080217e28",
        "relatedItemIds": [
          "news_d64b0468847c",
          "news_2166ffd34b1e",
          "news_f40ce38ab92a",
          "news_5a703bcd7fc0"
        ],
        "evidenceItemIds": [
          "news_d64b0468847c",
          "news_2166ffd34b1e",
          "news_f40ce38ab92a",
          "news_5a703bcd7fc0",
          "news_df9080217e28"
        ],
        "historicalEvidenceCount": 45,
        "firstSeenAt": "2026-12-15T09:51:44.409Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "博道基金董事长莫泰山表示，A股权益投资将重回阿尔法时代。",
        "latestProgress": "莫泰山最新发声：A股权益投资将重回阿尔法时代。"
      },
      {
        "eventId": "event_3c82204e7f6e",
        "title": "原油与铜价携手大涨，美联储加息预期火速升温! 市场开始定价上半年加息三次",
        "mainItemId": "news_7854b6402962",
        "relatedItemIds": [
          "news_202dd1c70cec",
          "news_b4b7200c2691"
        ],
        "evidenceItemIds": [
          "news_202dd1c70cec",
          "news_7854b6402962",
          "news_b4b7200c2691"
        ],
        "historicalEvidenceCount": 9,
        "firstSeenAt": "2026-12-29T07:00:46.344Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "原油与铜价携手大涨，美联储加息预期升温，市场定价上半年加息三次。",
        "latestProgress": "跨年夜交易员火速押注美联储年中前加息三次。"
      },
      {
        "eventId": "event_6c4a03f7af31",
        "title": "中国证监会发布《证券市场先行赔付指导意见》",
        "mainItemId": "news_0abbc723f252",
        "relatedItemIds": [
          "news_a084e68af48c",
          "news_0b190bc26a79"
        ],
        "evidenceItemIds": [
          "news_a084e68af48c",
          "news_0b190bc26a79",
          "news_0abbc723f252"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-31T12:20:36.412Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "证监会发布《证券市场先行赔付指导意见》，完善投资者赔偿机制",
        "latestProgress": "证监会同日通报金通灵、美尚生态、锦州港虚假陈述案，已作出行政处罚"
      },
      {
        "eventId": "event_0c69dc480481",
        "title": "财联社1月1日电，美国五年期国债收益率涨15个基点，刷新日高至5.04%。",
        "mainItemId": "news_dc546851c5e5",
        "relatedItemIds": [
          "news_434ac11326c4"
        ],
        "evidenceItemIds": [
          "news_434ac11326c4",
          "news_dc546851c5e5"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-31T16:31:16.243Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "美债收益率普遍上行，2年期涨10基点至4.95%，5年期涨15基点。",
        "latestProgress": "五年期美债收益率涨15个基点，刷新日高至5.04%。"
      },
      {
        "eventId": "event_993b8fd2d025",
        "title": "汇丰调查：新兴市场投资者信心跌至两年最低，美国高利率和AI热潮消退是两大担忧",
        "mainItemId": "news_2f625b26e603",
        "relatedItemIds": [
          "news_13ccaf03eded"
        ],
        "evidenceItemIds": [
          "news_2f625b26e603",
          "news_13ccaf03eded"
        ],
        "historicalEvidenceCount": 1,
        "firstSeenAt": "2026-12-31T16:31:16.243Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "汇丰调查：新兴市场投资者信心跌至两年最低，担忧美国高利率与AI热潮消退。",
        "latestProgress": "美国30年期固定抵押贷款平均利率升至7.25%，8周期国库券中标利率4.290%。"
      },
      {
        "eventId": "event_fc6d26b8bc9a",
        "title": "财联社1月1日电，美联储周四隔夜逆回购协议（RRP）使用规模为222.76亿美元。",
        "mainItemId": "news_1758e9b65037",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_1758e9b65037"
        ],
        "historicalEvidenceCount": 3,
        "firstSeenAt": "2026-12-29T20:04:01.572Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "美联储隔夜逆回购协议（RRP）使用规模为222.76亿美元。",
        "latestProgress": "财联社1月1日报道，美联储周四隔夜逆回购使用规模为222.76亿美元。"
      },
      {
        "eventId": "event_cf55445cd947",
        "title": "“圣诞行情”恐落空！美股年末四连跌，AI泡沫担忧、鹰派美联储与油价冲击三重打压",
        "mainItemId": "news_2e1dccb7077d",
        "relatedItemIds": [
          "news_9524f4c2d7f0"
        ],
        "evidenceItemIds": [
          "news_2e1dccb7077d",
          "news_9524f4c2d7f0"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-30T16:18:21.105Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "美股年末四连跌，AI泡沫、鹰派美联储与油价三重打压，“圣诞行情”恐落空。",
        "latestProgress": "2027年战火、AI黑客、大国科技博弈三大风险压顶，美联储兜底信仰恐遭颠覆。"
      },
      {
        "eventId": "event_46d3c6ed8ad7",
        "title": "美债利率 11 连涨施压 BTC，2027 年 1 月美联储决议成关键",
        "mainItemId": "news_2a5147799788",
        "relatedItemIds": [],
        "evidenceItemIds": [
          "news_2a5147799788"
        ],
        "historicalEvidenceCount": 2,
        "firstSeenAt": "2026-12-31T06:10:07.122Z",
        "lastSeenAt": "2027-01-01T07:38:25.020Z",
        "status": "developing",
        "summary": "美联储会议纪要显示所有与会者支持12月加息，部分官员上调未来利率预期。",
        "latestProgress": "纪要显示部分官员上调未来利率预期，此前所有与会者支持12月加息。"
      }
    ],
    "dailySummary": {
      "highlights": [
        {
          "text": "A股先行赔付制度正式立法化，21条细则覆盖出资、追偿全流程，会计所律所纳入适用范围",
          "evidenceItemIds": [
            "news_f40ce38ab92a",
            "news_7412f0cd5379",
            "news_e3e387b9ed60"
          ]
        },
        {
          "text": "保险资管监管评级办法落地，6级机构业务全面受限，险资管理平台面临分层约束",
          "evidenceItemIds": [
            "news_9a0899c5b59b"
          ]
        },
        {
          "text": "《中国人民银行法》修订完成，2027年4月1日施行，明确中央银行职责分工与金融监管协调机制",
          "evidenceItemIds": [
            "news_f18f304e033e"
          ]
        },
        {
          "text": "碧桂园境外债重组刚满一年再度停止偿债，已聘请财务及法律顾问寻求新方案",
          "evidenceItemIds": [
            "news_286d2b96fa32"
          ]
        }
      ]
    },
    "eventChain": {
      "summary": "年末政策集中释放，围绕投资者保护与机构监管两条主线推进",
      "chains": [
        {
          "title": "证券投资者保护制度升级",
          "causalLink": "十年实践案例推动证监会将先行赔付从零散试点上升为制度化规则，明确全流程规范",
          "evidenceItemIds": [
            "news_e3e387b9ed60",
            "news_f40ce38ab92a",
            "news_7412f0cd5379"
          ],
          "nodes": [
            "万福生科/晶华微等先赔付案例积累实践经验",
            "证监会发布《证券市场先行赔付指导意见》21条正式施行",
            "出资须足额入专户、会计所律所参照适用、纳入处罚裁量"
          ]
        },
        {
          "title": "保险资管分层监管体系建立",
          "causalLink": "监管评级办法直接建立等级与业务权限的挂钩机制，低评级机构面临业务收缩压力",
          "evidenceItemIds": [
            "news_9a0899c5b59b"
          ],
          "nodes": [
            "金融监管总局发布《保险资产管理公司监管评级办法》",
            "评级结果与业务范围挂钩",
            "6级机构业务全面受限"
          ]
        },
        {
          "title": "美债收益率攀升施压风险资产",
          "causalLink": "美债利率持续上行增加全球资产折现率压力，压制风险偏好",
          "evidenceItemIds": [
            "news_85ef98fe1ab1",
            "news_2a5147799788",
            "news_f6640e2d6a0d"
          ],
          "nodes": [
            "月末美国国债各期限收益率进一步攀升至少10个基点",
            "美债10年期收益率达5.21%",
            "BTC受压、美股期指走弱"
          ]
        }
      ]
    },
    "industryImpact": {
      "quadrants": {
        "insurance": {
          "level": "high",
          "summary": "保险资管评级新规直接重塑行业格局，低评级机构业务受限；长护险全面建制后保险公司经办模式需转型",
          "items": [
            {
              "title": "保险资管评级新规落地！6级机构业务将全面受限",
              "impact": "评级结果与业务范围直接挂钩，6级机构面临全面业务限制，行业分化加剧",
              "suggestion": "保险资管公司应对照评级指标提前优化合规与投资管理体系",
              "evidenceItemIds": [
                "news_9a0899c5b59b"
              ]
            },
            {
              "title": "人保寿险重磅发布长期护理保障项目",
              "impact": "长护险进入全面建制阶段，保险公司经办业务需从政策驱动转向精细化运营",
              "suggestion": "关注长护险经办模式中保险公司的风险分担与服务能力建设",
              "evidenceItemIds": [
                "news_4d7ee2772f2a",
                "news_9a64442c4eab"
              ]
            },
            {
              "title": "增额终身寿险实际收益分析",
              "impact": "预定利率下行环境下，增额终身寿险IRR接近2%水平，产品吸引力面临考验",
              "suggestion": "投保人需区分演示利率与实际IRR，关注现金流表前十年数据",
              "evidenceItemIds": [
                "news_cada49a8add2"
              ]
            }
          ]
        },
        "pe": {
          "level": "medium",
          "summary": "先行赔付规则影响券商直投与PE跟投机制；REITs合并指引拓宽退出渠道",
          "items": [
            {
              "title": "A股先行赔付21条落地",
              "impact": "先行赔付纳入处罚裁量，券商直投及跟投机构需重新评估项目风险敞口",
              "suggestion": "关注先发赔付方案中出资主体认定与追偿顺序",
              "evidenceItemIds": [
                "news_f40ce38ab92a",
                "news_7412f0cd5379"
              ]
            },
            {
              "title": "REITs合并指引落地",
              "impact": "平台整合路径打通后，REITs底层资产并购重组更加便利，有利于PE通过REITs退出",
              "suggestion": "关注基础设施领域资产整合机会",
              "evidenceItemIds": [
                "news_94e010541b3c"
              ]
            }
          ]
        },
        "banking": {
          "level": "medium",
          "summary": "《中国人民银行法》修订强化央行金融监管协调职能；国有大行加速AI供应链金融落地",
          "items": [
            {
              "title": "夯实中央银行法律基础，加快建设金融强国",
              "impact": "新央行法明确中央银行职责分工与宏观审慎管理职能，银行业监管协调机制将更顺畅",
              "suggestion": "关注央行与金融监管总局职责分工调整对银行监管检查流程的影响",
              "evidenceItemIds": [
                "news_f18f304e033e"
              ]
            },
            {
              "title": "国有大行加速AI应用落地破解供应链金融痛点",
              "impact": "邮储银行发布'U链智融'体系，AI技术提升供应链金融风控效率与覆盖面",
              "suggestion": "关注AI在动产质押与贸易背景审核中的实际应用效果",
              "evidenceItemIds": [
                "news_b24fe181e562"
              ]
            }
          ]
        },
        "trust": {
          "level": "low",
          "summary": "信托行业直接政策信号有限，但REITs合并指引与先行赔付规则间接影响信托参与资本市场业务",
          "items": [
            {
              "title": "REITs合并指引落地",
              "impact": "信托公司参与REITs投顾与资产服务业务的操作空间拓宽",
              "suggestion": "关注基础设施类信托向公募REITs转化的可行性",
              "evidenceItemIds": [
                "news_94e010541b3c"
              ]
            }
          ]
        }
      }
    },
    "weeklyTrends": {
      "summary": "本周（2026年末至2027年初）政策密度高、监管主线清晰，涵盖投资者保护、保险资管分层、央行法治化三大方向",
      "trends": [
        {
          "topic": "证券投资者保护制度",
          "evidence": "证监会发布《证券市场先行赔付指导意见》21条正式施行，覆盖出资入专户至追偿全流程",
          "evidenceItemIds": [
            "news_f40ce38ab92a",
            "news_0abbc723f252",
            "news_7412f0cd5379",
            "news_e3e387b9ed60"
          ],
          "direction": "上升"
        },
        {
          "topic": "保险资管分层监管",
          "evidence": "金融监管总局发布评级办法，6级机构业务全面受限，行业准入门槛实质性提高",
          "evidenceItemIds": [
            "news_9a0899c5b59b"
          ],
          "direction": "上升"
        },
        {
          "topic": "央行法治化建设",
          "evidence": "《中国人民银行法》修订历时六年完成，2027年4月1日施行",
          "evidenceItemIds": [
            "news_f18f304e033e"
          ],
          "direction": "上升"
        },
        {
          "topic": "房地产境外债风险",
          "evidence": "碧桂园境外债重组刚满一年再度停止偿债，已聘请财务及法律顾问寻求新方案",
          "evidenceItemIds": [
            "news_286d2b96fa32"
          ],
          "direction": "上升"
        },
        {
          "topic": "美债收益率",
          "evidence": "月末美债各期限收益率进一步攀升至少10个基点，10年期达5.21%",
          "evidenceItemIds": [
            "news_85ef98fe1ab1"
          ],
          "direction": "上升"
        }
      ]
    },
    "insurancePlanner": {
      "summary": "保险资管评级新规落地，保障型产品与养老规划需求升温，客户教育关键词是『实际收益率』。",
      "talkingPoints": [
        {
          "topic": "保险资管评级6级机构业务受限，负债端影响几何",
          "point": "监管评级直接约束产品发行和投资范围，需关注合作资管机构的评级结果及合规资质",
          "action": "检视存量及在售产品合作方，提前评估潜在替代方案，与客户沟通时强调管理机构稳健性",
          "evidenceItemIds": [
            "news_9a0899c5b59b"
          ]
        },
        {
          "topic": "增额终身寿险IRR演示与预定利率辨析",
          "point": "客户容易将预定利率等同于实际收益，需借助现金流表演示不同缴费期和持有期的真实IRR水平",
          "action": "制作客户教育材料，拆分预定利率、现金价值增长与IRR的关系，避免收益误解",
          "evidenceItemIds": [
            "news_cada49a8add2"
          ]
        },
        {
          "topic": "人保寿险发布长期护理保障项目，老龄化需求加速释放",
          "point": "商业长护险产品定位清晰，可作为家庭养老规划的补充工具，衔接护理服务和资金安排",
          "action": "跟进长护险政策试点动态，针对高净值及中老年客户设计“护理+支付”一体化保障方案",
          "evidenceItemIds": [
            "news_4d7ee2772f2a"
          ]
        }
      ]
    },
    "peOperations": {
      "summary": "先行赔付制度全流程规范落地，REITs合并指引拓宽退出路径，券商衍生品新规引导合规经营。",
      "talkingPoints": [
        {
          "topic": "A股先行赔付21条明确出资、追偿全流程，中介机构参照适用",
          "point": "赔付可纳入处罚裁量考量，发行人和中介机构责任加重，股权投资需更关注底层资产真实性及退出环节的赔付风险",
          "action": "加强投前尽调中对财务合规性的审核，研究项目退出阶段潜在赔付责任，必要时报备风控委员会",
          "evidenceItemIds": [
            "news_f40ce38ab92a",
            "news_7412f0cd5379",
            "news_e3e387b9ed60"
          ]
        },
        {
          "topic": "REITs基金合并指引落地，市场从首发扩募进入平台整合阶段",
          "point": "合并指引提升存量REITs整合效率，为持有型资产提供价值重估和退出新渠道",
          "action": "梳理已投不动产基金项目，评估参与合并或发起合并的可行性，捕捉整合红利",
          "evidenceItemIds": [
            "news_94e010541b3c"
          ]
        },
        {
          "topic": "券商衍生品交易管理规定征求意见，业务规范提至新高度",
          "point": "规定细化交易的行为准则和风险管理要求，后续或与私募机构衍生品交易对手准入挂钩",
          "action": "复核存量衍生品合约条款，关注交易对手资质变化，预留合规调整窗口",
          "evidenceItemIds": [
            "news_0b190bc26a79"
          ]
        }
      ]
    },
    "marketOutlook": {
      "summary": "美元强势令黄金、比特币承压，美债收益率攀升延续跌势，央行法修订夯实金融强国法律根基。",
      "outlooks": [
        {
          "topic": "强势美元打压金银与比特币，2026年夏季行情已逆转",
          "content": "年初市场看淡美元，但受地缘局势与政策转向影响美元反弹，白银、比特币自高位显著回落，需关注美元走势对另类资产的持续压制",
          "evidenceItemIds": [
            "news_523f42d4c106"
          ]
        },
        {
          "topic": "美国国债月末延续跌势，期货成交量急剧放大",
          "content": "各期限收益率日内上行至少10个基点，月末提前收盘放大波动，债市卖压反映市场对利率路径的再定价，留意久期风险",
          "evidenceItemIds": [
            "news_85ef98fe1ab1"
          ]
        },
        {
          "topic": "新中国人民银行法2027年4月施行，中央银行制度基础进一步夯实",
          "content": "法律明确央行职责定位，金融强国建设进入法治化轨道，中长期有助于提升货币政策传导效率和市场稳定性",
          "evidenceItemIds": [
            "news_f18f304e033e"
          ]
        }
      ]
    }
  }
};
window.KEYWORD_INDEX = {
  "保险": [
    "news_982da34e9929",
    "news_b7f5e349cf94",
    "news_54d53c798e84",
    "news_9a0899c5b59b",
    "news_344bd1150d46",
    "news_f70b5442036a",
    "news_9a64442c4eab",
    "news_398e35df186f",
    "news_24e132df3732",
    "news_2a3ba0248772"
  ],
  "赔付": [
    "news_e3e387b9ed60",
    "news_f40ce38ab92a",
    "news_7412f0cd5379",
    "news_0abbc723f252"
  ],
  "理赔": [
    "news_f70b5442036a"
  ],
  "保额": [
    "news_cada49a8add2"
  ],
  "保险业": [
    "news_344bd1150d46",
    "news_398e35df186f"
  ],
  "保险公司": [
    "news_f70b5442036a",
    "news_9a64442c4eab"
  ],
  "保险销售": [
    "news_b7f5e349cf94"
  ],
  "年金": [
    "news_202dd1c70cec"
  ],
  "寿险": [
    "news_cada49a8add2",
    "news_4d7ee2772f2a",
    "news_fbbf653b54c0"
  ],
  "终身寿险": [
    "news_cada49a8add2"
  ],
  "增额终身寿": [
    "news_cada49a8add2"
  ],
  "责任险": [
    "news_0993f1c853b8"
  ],
  "太保": [
    "news_0993f1c853b8"
  ],
  "人保": [
    "news_4d7ee2772f2a",
    "news_24e132df3732"
  ],
  "银行": [
    "news_a32ac888372e",
    "news_f18f304e033e",
    "news_2761e45df84f",
    "news_eb852ce2a8ac",
    "news_b24fe181e562",
    "news_c9845a8d6f3a",
    "news_344bd1150d46",
    "news_24e132df3732",
    "news_49dbfe57120a",
    "news_a2af3fb05e89"
  ],
  "央行": [
    "news_202dd1c70cec",
    "news_2761e45df84f"
  ],
  "利率": [
    "news_cada49a8add2",
    "news_beca3b5138bc",
    "news_523f42d4c106",
    "news_b4b7200c2691",
    "news_202dd1c70cec",
    "news_2eecd730e913",
    "news_2a5147799788",
    "news_13ccaf03eded",
    "news_2f625b26e603",
    "news_286d2b96fa32",
    "news_fbbf653b54c0"
  ],
  "逆回购": [
    "news_1758e9b65037"
  ],
  "降息": [
    "news_857cdf6f2800",
    "news_202dd1c70cec"
  ],
  "加息": [
    "news_f36de29a6229",
    "news_857cdf6f2800",
    "news_523f42d4c106",
    "news_b4b7200c2691",
    "news_937b2c1e0d30",
    "news_7854b6402962",
    "news_2e1dccb7077d"
  ],
  "流动性": [
    "news_a2af3fb05e89"
  ],
  "理财": [
    "news_398e35df186f"
  ],
  "破净": [
    "news_b0724f705e17"
  ],
  "股票": [
    "news_67ddc9056c44",
    "news_8f344f50532f",
    "news_eb852ce2a8ac",
    "news_b0724f705e17",
    "news_c9845a8d6f3a"
  ],
  "A股": [
    "news_4c94be03f53d",
    "news_df9080217e28",
    "news_2a71d2cb43e9",
    "news_d64b0468847c",
    "news_2166ffd34b1e",
    "news_f40ce38ab92a",
    "news_b0724f705e17",
    "news_5a703bcd7fc0",
    "news_7412f0cd5379"
  ],
  "港股": [
    "news_2a71d2cb43e9",
    "news_286d2b96fa32",
    "news_dd17d47c6367"
  ],
  "美股": [
    "news_555b10235daf",
    "news_9524f4c2d7f0",
    "news_af254f74ca36",
    "news_2a71d2cb43e9",
    "news_82ddd2d357c3",
    "news_2eecd730e913",
    "news_ff4666898cb0",
    "news_1b94112fc68b",
    "news_2977f2bdefb7",
    "news_fbd48ec331fc",
    "news_2e1dccb7077d",
    "news_4d326c2bca4c",
    "news_cdf954a36305",
    "news_1c11a4b494d9",
    "news_f6640e2d6a0d",
    "news_728aa6d0718c",
    "news_92ef9b9aa463"
  ],
  "指数": [
    "news_857cdf6f2800",
    "news_7ed3895238e6",
    "news_523f42d4c106",
    "news_df9080217e28",
    "news_af254f74ca36",
    "news_2a71d2cb43e9",
    "news_82ddd2d357c3",
    "news_8cd6faf78dc3",
    "news_1b94112fc68b",
    "news_2e1dccb7077d",
    "news_4d326c2bca4c",
    "news_cdf954a36305",
    "news_d64b0468847c",
    "news_2166ffd34b1e",
    "news_f6640e2d6a0d"
  ],
  "沪深300": [
    "news_df9080217e28"
  ],
  "ETF": [
    "news_202dd1c70cec"
  ],
  "公募基金": [
    "news_741eeb599fd3",
    "news_004fc0e80e26"
  ],
  "债券": [
    "news_639f75ca52ec",
    "news_ec2609d9fcb4",
    "news_a2af3fb05e89"
  ],
  "国债": [
    "news_639f75ca52ec",
    "news_a9af072a4290",
    "news_dc546851c5e5",
    "news_85ef98fe1ab1",
    "news_2e1dccb7077d",
    "news_0240819e6262",
    "news_434ac11326c4",
    "news_b1bed2cdef10",
    "news_fbbf653b54c0"
  ],
  "期货": [
    "news_b4b7200c2691",
    "news_555b10235daf",
    "news_cfcf46ce12af",
    "news_8df9ea1d3192",
    "news_85ef98fe1ab1",
    "news_92b44634b6d7",
    "news_24176221a3b0",
    "news_f6640e2d6a0d",
    "news_0b190bc26a79"
  ],
  "期权": [
    "news_2977f2bdefb7"
  ],
  "衍生品": [
    "news_5ff6c07f2f5f",
    "news_0b190bc26a79"
  ],
  "IPO": [
    "news_162c90c88f65",
    "news_e3e387b9ed60",
    "news_c9845a8d6f3a",
    "news_344bd1150d46"
  ],
  "上市": [
    "news_53f5e9af264f",
    "news_fbd48ec331fc",
    "news_2722fb1274a7",
    "news_8f344f50532f",
    "news_94e010541b3c",
    "news_b0724f705e17",
    "news_c9845a8d6f3a",
    "news_a084e68af48c",
    "news_f0045aee5f23"
  ],
  "退市": [
    "news_b0724f705e17",
    "news_5a703bcd7fc0"
  ],
  "回购": [
    "news_1758e9b65037",
    "news_b0724f705e17"
  ],
  "券商": [
    "news_988a85c3cb54",
    "news_67ddc9056c44",
    "news_a9eb261678ea",
    "news_eb852ce2a8ac",
    "news_d64b0468847c",
    "news_7412f0cd5379"
  ],
  "投行": [
    "news_4afe56cc6c17"
  ],
  "经纪": [
    "news_398e35df186f"
  ],
  "投资者": [
    "news_b4b7200c2691",
    "news_2eecd730e913",
    "news_ff4666898cb0",
    "news_2e1dccb7077d",
    "news_5a703bcd7fc0",
    "news_a084e68af48c",
    "news_7412f0cd5379",
    "news_f0045aee5f23",
    "news_0b190bc26a79"
  ],
  "机构": [
    "news_988a85c3cb54",
    "news_e98794f47c8b",
    "news_831589ff79e3",
    "news_01af5b081d60",
    "news_a9eb261678ea",
    "news_6e52f51e5e62",
    "news_27136021b814",
    "news_afc29e3f847c",
    "news_eb852ce2a8ac",
    "news_9a0899c5b59b",
    "news_f0045aee5f23",
    "news_0b190bc26a79",
    "news_ec2609d9fcb4"
  ],
  "南向资金": [
    "news_dd17d47c6367"
  ],
  "监管": [
    "news_e98794f47c8b",
    "news_43a97aa520b2",
    "news_f18f304e033e",
    "news_ad99e0cf282a",
    "news_4b96b984e362",
    "news_9a0899c5b59b",
    "news_344bd1150d46",
    "news_bfbc43911183",
    "news_f0045aee5f23",
    "news_0b190bc26a79",
    "news_49dbfe57120a",
    "news_ec2609d9fcb4",
    "news_a2af3fb05e89"
  ],
  "金融监管": [
    "news_9a0899c5b59b",
    "news_344bd1150d46",
    "news_49dbfe57120a"
  ],
  "证监会": [
    "news_e3e387b9ed60",
    "news_f40ce38ab92a",
    "news_a084e68af48c",
    "news_7412f0cd5379",
    "news_f0045aee5f23",
    "news_0abbc723f252",
    "news_0b190bc26a79",
    "news_49dbfe57120a",
    "news_ec2609d9fcb4",
    "news_a2af3fb05e89"
  ],
  "深交所": [
    "news_c9845a8d6f3a"
  ],
  "上交所": [
    "news_162c90c88f65",
    "news_8f344f50532f"
  ],
  "合规": [
    "news_43a97aa520b2",
    "news_bfbc43911183"
  ],
  "处罚": [
    "news_f40ce38ab92a",
    "news_a084e68af48c",
    "news_bfbc43911183",
    "news_f0045aee5f23"
  ],
  "问责": [
    "news_bfbc43911183"
  ],
  "整改": [
    "news_b01cbce53da4",
    "news_bfbc43911183"
  ],
  "通报": [
    "news_846c7ce244cb",
    "news_b01cbce53da4",
    "news_04de34e960db",
    "news_c7a91f31fcf1",
    "news_98a6e915e474"
  ],
  "条款": [
    "news_c1a77d6ad09f",
    "news_507412a7e275",
    "news_5c76ba69ba5e",
    "news_f18f304e033e",
    "news_a084e68af48c",
    "news_fd33a51ed136",
    "news_f70b5442036a"
  ],
  "办法": [
    "news_b7f5e349cf94",
    "news_9a0899c5b59b",
    "news_398e35df186f",
    "news_0b190bc26a79",
    "news_ec2609d9fcb4"
  ],
  "通知": [
    "news_1cba9abeeff8",
    "news_8f344f50532f"
  ],
  "指引": [
    "news_94e010541b3c",
    "news_7412f0cd5379"
  ],
  "意见": [
    "news_2e767dcbe3fa",
    "news_507412a7e275",
    "news_5c76ba69ba5e",
    "news_e3e387b9ed60",
    "news_f40ce38ab92a",
    "news_a084e68af48c",
    "news_7412f0cd5379",
    "news_0abbc723f252",
    "news_0b190bc26a79",
    "news_ec2609d9fcb4"
  ],
  "规定": [
    "news_2e767dcbe3fa",
    "news_dea267e2b46e",
    "news_b7f5e349cf94",
    "news_d198733d75d5",
    "news_85e8b1dede88",
    "news_8f344f50532f",
    "news_e3e387b9ed60",
    "news_906c517a9a76",
    "news_0b190bc26a79",
    "news_ec2609d9fcb4"
  ],
  "法规": [
    "news_0b190bc26a79",
    "news_ec2609d9fcb4"
  ],
  "解读": [
    "news_43a97aa520b2",
    "news_2722fb1274a7"
  ],
  "牌照": [
    "news_398e35df186f"
  ],
  "返佣": [
    "news_be2cd97ee46f"
  ],
  "经济": [
    "news_09a20b798fe9",
    "news_67ddc9056c44",
    "news_01af5b081d60",
    "news_e4ebed5611c4",
    "news_df9080217e28",
    "news_937b2c1e0d30",
    "news_b389d184e3ca",
    "news_3edf72c5a82d",
    "news_23e23ab89cb9",
    "news_485954053e31",
    "news_4b96b984e362",
    "news_344bd1150d46",
    "news_baf0024389e3",
    "news_0b190bc26a79",
    "news_49dbfe57120a"
  ],
  "宏观经济": [
    "news_df9080217e28"
  ],
  "高质量发展": [
    "news_982da34e9929",
    "news_1552a304bb96",
    "news_344bd1150d46",
    "news_49dbfe57120a",
    "news_ec2609d9fcb4"
  ],
  "信贷": [
    "news_4afe56cc6c17"
  ],
  "货币政策": [
    "news_a32ac888372e",
    "news_b4b7200c2691",
    "news_ff4666898cb0",
    "news_f18f304e033e",
    "news_2761e45df84f"
  ],
  "人民币": [
    "news_a32ac888372e",
    "news_4b96b984e362",
    "news_398e35df186f"
  ],
  "美元": [
    "news_f36de29a6229",
    "news_268bbb5e5cf8",
    "news_19a0ffe39674",
    "news_857cdf6f2800",
    "news_4afe56cc6c17",
    "news_beca3b5138bc",
    "news_639f75ca52ec",
    "news_7ed3895238e6",
    "news_01af5b081d60",
    "news_523f42d4c106",
    "news_8be8fdbbf20c",
    "news_555b10235daf",
    "news_202dd1c70cec",
    "news_2a71d2cb43e9",
    "news_8cd6faf78dc3",
    "news_ff4666898cb0",
    "news_cfcf46ce12af",
    "news_1758e9b65037",
    "news_89beab1c6c7f",
    "news_92b44634b6d7",
    "news_27b532486410",
    "news_3edf72c5a82d",
    "news_24176221a3b0",
    "news_1c11a4b494d9"
  ],
  "欧元": [
    "news_639f75ca52ec",
    "news_523f42d4c106"
  ],
  "通胀": [
    "news_f36de29a6229",
    "news_b4b7200c2691",
    "news_2eecd730e913",
    "news_937b2c1e0d30",
    "news_2977f2bdefb7"
  ],
  "衰退": [
    "news_67ddc9056c44"
  ],
  "房地产": [
    "news_cde497bd4ed9",
    "news_fd33a51ed136"
  ],
  "地产": [
    "news_cde497bd4ed9",
    "news_d198733d75d5",
    "news_85e8b1dede88",
    "news_fd33a51ed136"
  ],
  "楼市": [
    "news_4050c8de8271"
  ],
  "消费": [
    "news_988a85c3cb54",
    "news_e98794f47c8b",
    "news_97af5fe47166",
    "news_e4ebed5611c4",
    "news_2eecd730e913",
    "news_2722fb1274a7"
  ],
  "投资": [
    "news_988a85c3cb54",
    "news_19a0ffe39674",
    "news_507412a7e275",
    "news_67ddc9056c44",
    "news_7ed3895238e6",
    "news_df9080217e28",
    "news_741eeb599fd3",
    "news_b4b7200c2691",
    "news_202dd1c70cec",
    "news_2eecd730e913",
    "news_ff4666898cb0",
    "news_5c76ba69ba5e",
    "news_1b94112fc68b",
    "news_89beab1c6c7f",
    "news_2e1dccb7077d",
    "news_27b532486410",
    "news_3edf72c5a82d",
    "news_ad99e0cf282a",
    "news_2d6c2d87b218",
    "news_71f19b87cb31",
    "news_94e010541b3c",
    "news_9a0899c5b59b",
    "news_b0724f705e17",
    "news_5a703bcd7fc0",
    "news_a084e68af48c",
    "news_7412f0cd5379",
    "news_bfbc43911183",
    "news_398e35df186f",
    "news_f0045aee5f23",
    "news_0b190bc26a79"
  ],
  "出口": [
    "news_268bbb5e5cf8",
    "news_19a0ffe39674",
    "news_be7508d431a7",
    "news_347dcc16b487",
    "news_97af5fe47166",
    "news_a3c90aa594cc",
    "news_06e56880ce74",
    "news_2722fb1274a7",
    "news_f6640e2d6a0d",
    "news_709d2f1a2a00"
  ],
  "进口": [
    "news_a3c90aa594cc",
    "news_555b10235daf",
    "news_e80fe2841368",
    "news_5ff6c07f2f5f"
  ],
  "贸易": [
    "news_19a0ffe39674",
    "news_555b10235daf",
    "news_82ddd2d357c3",
    "news_06e56880ce74"
  ],
  "产业链": [
    "news_884af954883b",
    "news_be7508d431a7",
    "news_4c94be03f53d",
    "news_ff4666898cb0"
  ],
  "供应链": [
    "news_884af954883b",
    "news_be7508d431a7",
    "news_3edf72c5a82d",
    "news_b24fe181e562"
  ],
  "就业": [
    "news_982da34e9929",
    "news_2e767dcbe3fa",
    "news_831589ff79e3",
    "news_54d53c798e84"
  ],
  "收入": [
    "news_8887ec667de6",
    "news_45c88b0efd8e",
    "news_831589ff79e3",
    "news_a5a9aaba9544",
    "news_2722fb1274a7",
    "news_344bd1150d46"
  ],
  "黄金": [
    "news_f36de29a6229",
    "news_beca3b5138bc",
    "news_8be8fdbbf20c",
    "news_555b10235daf",
    "news_202dd1c70cec",
    "news_2a71d2cb43e9",
    "news_ff4666898cb0",
    "news_c7a91f31fcf1",
    "news_118e29184d65"
  ],
  "金价": [
    "news_cada49a8add2",
    "news_202dd1c70cec"
  ],
  "原油": [
    "news_beca3b5138bc",
    "news_639f75ca52ec",
    "news_004fc0e80e26",
    "news_8be8fdbbf20c",
    "news_555b10235daf",
    "news_c7a91f31fcf1",
    "news_7854b6402962",
    "news_cfcf46ce12af",
    "news_24176221a3b0"
  ],
  "大宗商品": [
    "news_beca3b5138bc",
    "news_555b10235daf"
  ],
  "工业": [
    "news_988a85c3cb54",
    "news_884af954883b",
    "news_8be8fdbbf20c",
    "news_af254f74ca36",
    "news_ff4666898cb0"
  ],
  "利润": [
    "news_347dcc16b487",
    "news_2722fb1274a7"
  ],
  "股市": [
    "news_639f75ca52ec",
    "news_df9080217e28",
    "news_82ddd2d357c3",
    "news_2eecd730e913",
    "news_ff4666898cb0",
    "news_fbd48ec331fc",
    "news_1c11a4b494d9"
  ],
  "美联储": [
    "news_857cdf6f2800",
    "news_7ed3895238e6",
    "news_523f42d4c106",
    "news_b4b7200c2691",
    "news_202dd1c70cec",
    "news_9524f4c2d7f0",
    "news_2a71d2cb43e9",
    "news_82ddd2d357c3",
    "news_2eecd730e913",
    "news_937b2c1e0d30",
    "news_2a5147799788",
    "news_7854b6402962",
    "news_2977f2bdefb7",
    "news_1758e9b65037",
    "news_2e1dccb7077d",
    "news_485954053e31"
  ],
  "财报": [
    "news_2722fb1274a7"
  ],
  "信托": [
    "news_94e010541b3c"
  ],
  "资产配置": [
    "news_0b190bc26a79"
  ],
  "财富管理": [
    "news_0b190bc26a79"
  ],
  "资管": [
    "news_9a0899c5b59b"
  ],
  "净值": [
    "news_004fc0e80e26"
  ],
  "权益": [
    "news_884af954883b",
    "news_df9080217e28",
    "news_004fc0e80e26",
    "news_4557a86000f0",
    "news_a084e68af48c",
    "news_f9441eec5df3",
    "news_f0045aee5f23"
  ],
  "IRR": [
    "news_cada49a8add2"
  ],
  "募集": [
    "news_4afe56cc6c17",
    "news_94e010541b3c"
  ],
  "认购": [
    "news_c65d34504086"
  ]
};
