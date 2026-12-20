// Facts checked against the linked official pages. Update REVIEWED only after re-checking them.
export const REVIEWED = '2026-12-20';

type Text = [tc: string, en: string, sc: string];
type Cell = Text | string;
export type Facts = {
  title: Text; intro: Text; head: Text[]; rows: Cell[][];
  quote: { text: Text; by: Text; url: string };
  sources: [Text, string][];
};

export const KEY_FACTS = {
 "mso": {
  "title": [
   "香港 MSO 牌照申請、續期及收購比較",
   "Hong Kong MSO licence: new application, renewal and acquisition compared",
   "香港 MSO 牌照申请、续期及收购比较"
  ],
  "intro": [
   "MSO 牌照由香港海關簽發，有效期一般為 2 年。以下為三種情況的主要分別，政府費用自 2026 年 5 月 15 日起生效。",
   "Hong Kong Customs issues MSO licences, normally for 2 years. The table shows how the three routes differ. Government fees took effect on 15 May 2026.",
   "MSO 牌照由香港海关签发，有效期一般为 2 年。以下为三种情况的主要分别，政府费用自 2026 年 5 月 15 日起生效。"
  ],
  "head": [
   [
    "項目",
    "Item",
    "项目"
   ],
   [
    "新申請",
    "New application",
    "新申请"
   ],
   [
    "續期",
    "Renewal",
    "续期"
   ],
   [
    "收購現成公司",
    "Buying a licensed company",
    "收购现成公司"
   ]
  ],
  "rows": [
   [
    [
     "主要表格",
     "Main form",
     "主要表格"
    ],
    [
     "表格 1",
     "Form 1",
     "表格 1"
    ],
    [
     "表格 2",
     "Form 2",
     "表格 2"
    ],
    [
     "表格 4",
     "Form 4",
     "表格 4"
    ]
   ],
   [
    [
     "政府費用",
     "Government fee",
     "政府费用"
    ],
    [
     "HK$3,810",
     "HK$3,810",
     "HK$3,810"
    ],
    [
     "HK$910",
     "HK$910",
     "HK$910"
    ],
    [
     "每名新董事、合夥人或最終擁有人 HK$945",
     "HK$945 for each new director, partner or ultimate owner",
     "每名新董事、合伙人或最终拥有人 HK$945"
    ]
   ],
   [
    [
     "適當人選審查",
     "Fit-and-proper test",
     "适当人选审查"
    ],
    [
     "每人另加 HK$945",
     "HK$945 more per person",
     "每人另加 HK$945"
    ],
    [
     "每人另加 HK$945",
     "HK$945 more per person",
     "每人另加 HK$945"
    ],
    [
     "已包括在上述費用",
     "Covered by the fee above",
     "已包括在上述费用"
    ]
   ],
   [
    [
     "額外營業地點",
     "Each additional premises",
     "额外营业地点"
    ],
    "HK$2,440",
    "HK$410",
    "HK$2,440"
   ],
   [
    [
     "時間重點",
     "Timing",
     "时间重点"
    ],
    [
     "視乎個案",
     "Varies by case",
     "视乎个案"
    ],
    [
     "屆滿前 45 日或之前申請",
     "Apply at least 45 days before expiry",
     "届满前 45 日或之前申请"
    ],
    [
     "新董事及擁有人須事先獲批",
     "New directors and owners need prior approval",
     "新董事及拥有人须事先获批"
    ]
   ]
  ],
  "quote": {
   "text": [
    "處理時間會因各種因素而有所差異，包括向申請人收集所需文件、在業務處所進行實地視察……",
    "The processing time may vary and depend on various factors including the time taken in collecting requisite documents from the applicant, on-site inspection at the business premises …",
    "处理时间会因各种因素而有所差异，包括向申请人收集所需文件、在业务处所进行实地视察……"
   ],
   "by": [
    "香港海關《發牌指引》第 5.6 段",
    "Hong Kong Customs Licensing Guide, paragraph 5.6",
    "香港海关《发牌指引》第 5.6 段"
   ],
   "url": "https://eservices.customs.gov.hk/MSOS/common/guidelines"
  },
  "sources": [
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "香港海關：申請費用",
     "Hong Kong Customs: application fees",
     "香港海关：申请费用"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/licissus"
   ],
   [
    [
     "政府新聞公報：2026 年收費調整",
     "Government press release: 2026 fee revision",
     "政府新闻公报：2026 年收费调整"
    ],
    "https://www.info.gov.hk/gia/general/202603/13/P2026031200616.htm"
   ],
   [
    [
     "《打擊洗錢及恐怖分子資金籌集條例》（第 615 章）",
     "Anti-Money Laundering and Counter-Terrorist Financing Ordinance (Cap. 615)",
     "《打击洗钱及恐怖分子资金筹集条例》（第 615 章）"
    ],
    "https://www.elegislation.gov.hk/hk/cap615"
   ]
  ]
 },
 "newApp": {
  "title": [
   "MSO 新申請費用及時間",
   "MSO new application: fees and timing",
   "MSO 新申请费用及时间"
  ],
  "intro": [
   "以下政府費用自 2026 年 5 月 15 日起生效，不包括我們的專業服務費。",
   "These government fees took effect on 15 May 2026. Our professional fee is separate.",
   "以下政府费用自 2026 年 5 月 15 日起生效，不包括我们的专业服务费。"
  ],
  "head": [
   [
    "政府費用項目",
    "Government fee item",
    "政府费用项目"
   ],
   [
    "金額",
    "Amount",
    "金额"
   ]
  ],
  "rows": [
   [
    [
     "新牌照申請",
     "New licence application",
     "新牌照申请"
    ],
    "HK$3,810"
   ],
   [
    [
     "每名須接受適當人選審查的人士",
     "Each person subject to the fit-and-proper test",
     "每名须接受适当人选审查的人士"
    ],
    "HK$945"
   ],
   [
    [
     "每個額外營業地點",
     "Each additional business premises",
     "每个额外营业地点"
    ],
    "HK$2,440"
   ],
   [
    [
     "例子：2 名董事兼擁有人、1 個營業地點",
     "Example: 2 director-owners and 1 premises",
     "例子：2 名董事兼拥有人、1 个营业地点"
    ],
    "HK$5,700"
   ],
   [
    [
     "牌照有效期",
     "Licence validity",
     "牌照有效期"
    ],
    [
     "一般為 2 年",
     "Normally 2 years",
     "一般为 2 年"
    ]
   ]
  ],
  "quote": {
   "text": [
    "處理時間會因各種因素而有所差異，包括向申請人收集所需文件、在業務處所進行實地視察……",
    "The processing time may vary and depend on various factors including the time taken in collecting requisite documents from the applicant, on-site inspection at the business premises …",
    "处理时间会因各种因素而有所差异，包括向申请人收集所需文件、在业务处所进行实地视察……"
   ],
   "by": [
    "香港海關《發牌指引》第 5.6 段",
    "Hong Kong Customs Licensing Guide, paragraph 5.6",
    "香港海关《发牌指引》第 5.6 段"
   ],
   "url": "https://eservices.customs.gov.hk/MSOS/common/guidelines"
  },
  "sources": [
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "香港海關：表格",
     "Hong Kong Customs: forms",
     "香港海关：表格"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/forms"
   ],
   [
    [
     "香港海關：申請費用",
     "Hong Kong Customs: application fees",
     "香港海关：申请费用"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/licissus"
   ],
   [
    [
     "政府新聞公報：2026 年收費調整",
     "Government press release: 2026 fee revision",
     "政府新闻公报：2026 年收费调整"
    ],
    "https://www.info.gov.hk/gia/general/202603/13/P2026031200616.htm"
   ]
  ]
 },
 "renewal": {
  "title": [
   "MSO 續期費用及時間表",
   "MSO renewal: fees and timeline",
   "MSO 续期费用及时间表"
  ],
  "intro": [
   "續期申請須在牌照屆滿前 45 日或之前遞交。以下政府費用自 2026 年 5 月 15 日起生效。",
   "Apply at least 45 days before the licence expires. These government fees took effect on 15 May 2026.",
   "续期申请须在牌照届满前 45 日或之前递交。以下政府费用自 2026 年 5 月 15 日起生效。"
  ],
  "head": [
   [
    "項目",
    "Item",
    "项目"
   ],
   [
    "要求或金額",
    "Requirement or amount",
    "要求或金额"
   ]
  ],
  "rows": [
   [
    [
     "海關發出提示通知",
     "Reminder sent by Customs",
     "海关发出提示通知"
    ],
    [
     "屆滿前 90 日",
     "90 days before expiry",
     "届满前 90 日"
    ]
   ],
   [
    [
     "續期申請期限",
     "Renewal deadline",
     "续期申请期限"
    ],
    [
     "屆滿前 45 日或之前",
     "At least 45 days before expiry",
     "届满前 45 日或之前"
    ]
   ],
   [
    [
     "續期申請",
     "Renewal application",
     "续期申请"
    ],
    "HK$910"
   ],
   [
    [
     "每名須接受適當人選審查的人士",
     "Each person subject to the fit-and-proper test",
     "每名须接受适当人选审查的人士"
    ],
    "HK$945"
   ],
   [
    [
     "每個額外營業地點",
     "Each additional business premises",
     "每个额外营业地点"
    ],
    "HK$410"
   ]
  ],
  "quote": {
   "text": [
    "須在金錢服務經營者牌照期滿前45日或之前將牌照續期",
    "A licensee is required to renew the MSO licence not later than 45 days before the licence is due to expire.",
    "须在金钱服务经营者牌照期满前45日或之前将牌照续期"
   ],
   "by": [
    "香港海關《發牌指引》第 6.1 段",
    "Hong Kong Customs Licensing Guide, paragraph 6.1",
    "香港海关《发牌指引》第 6.1 段"
   ],
   "url": "https://eservices.customs.gov.hk/MSOS/common/guidelines"
  },
  "sources": [
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "香港海關：表格",
     "Hong Kong Customs: forms",
     "香港海关：表格"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/forms"
   ],
   [
    [
     "香港海關：申請費用",
     "Hong Kong Customs: application fees",
     "香港海关：申请费用"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/licissus"
   ],
   [
    [
     "政府新聞公報：2026 年收費調整",
     "Government press release: 2026 fee revision",
     "政府新闻公报：2026 年收费调整"
    ],
    "https://www.info.gov.hk/gia/general/202603/13/P2026031200616.htm"
   ]
  ]
 },
 "transfer": {
  "title": [
   "收購現成 MSO 公司與新申請比較",
   "Buying a ready-made MSO or applying for a new licence",
   "收购现成 MSO 公司与新申请比较"
  ],
  "intro": [
   "兩種方式都須通過海關的適當人選審查。收購可沿用現有牌照，但同時會承接公司的過往紀錄。",
   "Both routes need the Customs fit-and-proper test. Buying a company keeps its existing licence, but you also take on its past record.",
   "两种方式都须通过海关的适当人选审查。收购可沿用现有牌照，但同时会承接公司的过往纪录。"
  ],
  "head": [
   [
    "項目",
    "Item",
    "项目"
   ],
   [
    "收購現成公司",
    "Buy a licensed company",
    "收购现成公司"
   ],
   [
    "申請新牌",
    "Apply for a new licence",
    "申请新牌"
   ]
  ],
  "rows": [
   [
    [
     "海關表格",
     "Customs form",
     "海关表格"
    ],
    [
     "表格 4（加入新董事、合夥人或最終擁有人）",
     "Form 4 (new directors, partners or ultimate owners)",
     "表格 4（加入新董事、合伙人或最终拥有人）"
    ],
    [
     "表格 1",
     "Form 1",
     "表格 1"
    ]
   ],
   [
    [
     "政府費用",
     "Government fee",
     "政府费用"
    ],
    [
     "每名新加入人士 HK$945",
     "HK$945 for each new person",
     "每名新加入人士 HK$945"
    ],
    [
     "HK$3,810，另每人 HK$945",
     "HK$3,810 plus HK$945 per person",
     "HK$3,810，另每人 HK$945"
    ]
   ],
   [
    [
     "海關批准",
     "Customs approval",
     "海关批准"
    ],
    [
     "須在加入前取得",
     "Needed before the new person is added",
     "须在加入前取得"
    ],
    [
     "須在開業前取得牌照",
     "Licence needed before you start business",
     "须在开业前取得牌照"
    ]
   ],
   [
    [
     "牌照有效期",
     "Licence validity",
     "牌照有效期"
    ],
    [
     "現有牌照的餘下時間",
     "Time left on the existing licence",
     "现有牌照的余下时间"
    ],
    [
     "一般為 2 年",
     "Normally 2 years",
     "一般为 2 年"
    ]
   ],
   [
    [
     "過往紀錄",
     "Past record",
     "过往纪录"
    ],
    [
     "須查核合規、客戶及銀行紀錄",
     "Check compliance, customer and bank records",
     "须查核合规、客户及银行纪录"
    ],
    [
     "沒有過往業務紀錄",
     "No earlier business record",
     "没有过往业务纪录"
    ]
   ],
   [
    [
     "其他詳情改變",
     "Other changes in particulars",
     "其他详情改变"
    ],
    [
     "1 個月內以表格 6 通知",
     "Notify with Form 6 within 1 month",
     "1 个月内以表格 6 通知"
    ],
    [
     "獲發牌後同樣適用",
     "Same rule once licensed",
     "获发牌后同样适用"
    ]
   ]
  ],
  "quote": {
   "text": [
    "需要。持牌人需要填寫表格 4以提出申請，而擬成為董事的人則須遞交適當人選聲明表格。",
    "Yes, a licensee needs to make an application in Form 4 and the proposing director needs to submit the fit and proper person declaration form.",
    "需要。持牌人需要填写表格 4以提出申请，而拟成为董事的人则须递交适当人选声明表格。"
   ],
   "by": [
    "香港海關《發牌指引》第 8.1 段",
    "Hong Kong Customs Licensing Guide, paragraph 8.1",
    "香港海关《发牌指引》第 8.1 段"
   ],
   "url": "https://eservices.customs.gov.hk/MSOS/common/guidelines"
  },
  "sources": [
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "香港海關：表格",
     "Hong Kong Customs: forms",
     "香港海关：表格"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/forms"
   ],
   [
    [
     "香港海關：申請費用",
     "Hong Kong Customs: application fees",
     "香港海关：申请费用"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/licissus"
   ],
   [
    [
     "《打擊洗錢及恐怖分子資金籌集條例》（第 615 章）",
     "Anti-Money Laundering and Counter-Terrorist Financing Ordinance (Cap. 615)",
     "《打击洗钱及恐怖分子资金筹集条例》（第 615 章）"
    ],
    "https://www.elegislation.gov.hk/hk/cap615"
   ]
  ]
 },
 "licensing": {
  "title": [
   "各類金融牌照比較",
   "Financial licences compared",
   "各类金融牌照比较"
  ],
  "intro": [
   "所需牌照取決於業務性質及營運地點。以下列出常見牌照的監管機構及主要要求。",
   "The licence you need depends on what you do and where you operate. These are the regulators and key rules for common licences.",
   "所需牌照取决于业务性质及营运地点。以下列出常见牌照的监管机构及主要要求。"
  ],
  "head": [
   [
    "牌照",
    "Licence",
    "牌照"
   ],
   [
    "監管機構",
    "Regulator",
    "监管机构"
   ],
   [
    "主要要求",
    "Key rule",
    "主要要求"
   ]
  ],
  "rows": [
   [
    [
     "證監會牌照",
     "SFC licence",
     "证监会牌照"
    ],
    [
     "證監會",
     "Securities and Futures Commission",
     "证监会"
    ],
    [
     "每類受規管活動最少 2 名負責人員",
     "At least 2 responsible officers for each regulated activity",
     "每类受规管活动最少 2 名负责人员"
    ]
   ],
   [
    [
     "香港 MSO",
     "Hong Kong MSO",
     "香港 MSO"
    ],
    [
     "香港海關",
     "Hong Kong Customs",
     "香港海关"
    ],
    [
     "有效期一般 2 年，屆滿前 45 日或之前續期",
     "Normally valid for 2 years; renew at least 45 days before expiry",
     "有效期一般 2 年，届满前 45 日或之前续期"
    ]
   ],
   [
    [
     "美國 MSB",
     "US MSB",
     "美国 MSB"
    ],
    "FinCEN",
    [
     "成立後 180 日內登記，其後按兩個曆年一期續期",
     "Register within 180 days of establishment, then renew for each two-calendar-year period",
     "成立后 180 日内登记，其后按两个历年一期续期"
    ]
   ],
   [
    [
     "加拿大 MSB",
     "Canada MSB",
     "加拿大 MSB"
    ],
    "FINTRAC",
    [
     "暫停接受新登記，現有登記仍可續期",
     "New registrations paused; existing ones can still be renewed",
     "暂停接受新登记，现有登记仍可续期"
    ]
   ]
  ],
  "quote": {
   "text": [
    "就每類你所申請的受規管活動而言，你必須委任最少兩名負責人員直接監督你擬進行的有關活動。",
    "You should appoint not less than two responsible officers to directly supervise the conduct of each regulated activity you apply for.",
    "就每类你所申请的受规管活动而言，你必须委任最少两名负责人员直接监督你拟进行的有关活动。"
   ],
   "by": [
    "證監會：中介人及持牌人士類別",
    "SFC: types of intermediary and licensed individual",
    "证监会：中介人及持牌人士类别"
   ],
   "url": "https://www.sfc.hk/{SFC}/Regulatory-functions/Intermediaries/Licensing/Types-of-intermediary-and-licensed-individual"
  },
  "sources": [
   [
    [
     "證監會：是否需要領牌",
     "SFC: do you need a licence",
     "证监会：是否需要领牌"
    ],
    "https://www.sfc.hk/{SFC}/Regulatory-functions/Intermediaries/Licensing/Do-you-need-a-licence-or-registration"
   ],
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "美國聯邦法規 31 CFR 1022.380",
     "US federal rule 31 CFR 1022.380",
     "美国联邦法规 31 CFR 1022.380"
    ],
    "https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.380"
   ],
   [
    [
     "加拿大 FINTRAC：MSB 登記",
     "FINTRAC: MSB registration",
     "加拿大 FINTRAC：MSB 登记"
    ],
    "https://fintrac-canafe.canada.ca/msb-esm/msb-eng"
   ]
  ]
 },
 "compliance": {
  "title": [
   "MSO 持續合規要求",
   "Ongoing compliance duties for MSOs",
   "MSO 持续合规要求"
  ],
  "intro": [
   "取得牌照後，MSO 仍須持續符合以下要求。",
   "An MSO must keep meeting these duties after it is licensed.",
   "取得牌照后，MSO 仍须持续符合以下要求。"
  ],
  "head": [
   [
    "範疇",
    "Area",
    "范畴"
   ],
   [
    "海關要求",
    "What Customs expects",
    "海关要求"
   ],
   [
    "我們的支援",
    "How we help",
    "我们的支援"
   ]
  ],
  "rows": [
   [
    [
     "合規人員",
     "Compliance staff",
     "合规人员"
    ],
    [
     "委任合規主任及洗錢報告主任",
     "Appoint a compliance officer and an MLRO",
     "委任合规主任及洗钱报告主任"
    ],
    [
     "外判合規主任支援",
     "Outsourced compliance officer support",
     "外判合规主任支援"
    ]
   ],
   [
    [
     "交易監察",
     "Transaction monitoring",
     "交易监察"
    ],
    [
     "設立及維持適當的系統及程序",
     "Maintain adequate systems and processes",
     "设立及维持适当的系统及程序"
    ],
    [
     "檢視監察規則及紀錄",
     "Review of monitoring rules and records",
     "检视监察规则及纪录"
    ]
   ],
   [
    [
     "紀錄保存",
     "Record keeping",
     "纪录保存"
    ],
    [
     "業務關係終止後至少 5 年",
     "At least 5 years after the business relationship ends",
     "业务关系终止后至少 5 年"
    ],
    [
     "檢視文件及保存安排",
     "Review of files and retention",
     "检视文件及保存安排"
    ]
   ],
   [
    [
     "詳情改變",
     "Change in particulars",
     "详情改变"
    ],
    [
     "1 個月內以表格 6 通知",
     "Notify with Form 6 within 1 month",
     "1 个月内以表格 6 通知"
    ],
    [
     "準備通知文件",
     "Preparing the notification",
     "准备通知文件"
    ]
   ],
   [
    [
     "牌照續期",
     "Licence renewal",
     "牌照续期"
    ],
    [
     "屆滿前 45 日或之前申請",
     "Apply at least 45 days before expiry",
     "届满前 45 日或之前申请"
    ],
    [
     "準備續期申請",
     "Preparing the renewal application",
     "准备续期申请"
    ]
   ]
  ],
  "quote": {
   "text": [
    "高級管理層尤其應該委任一名屬管理層的合規主任，全面負責建立及維持金錢服務經營者的打擊洗錢／恐怖分子資金籌集制度……",
    "… the senior management should appoint a CO at the management level to have the overall responsibility for the establishment and maintenance of the MSO's AML/CFT Systems …",
    "高级管理层尤其应该委任一名属管理层的合规主任，全面负责建立及维持金钱服务经营者的打击洗钱／恐怖分子资金筹集制度……"
   ],
   "by": [
    "香港海關《打擊洗錢指引》第 3.7 段",
    "Hong Kong Customs AML/CFT Guideline, paragraph 3.7",
    "香港海关《打击洗钱指引》第 3.7 段"
   ],
   "url": "https://eservices.customs.gov.hk/MSOS/common/guidelines"
  },
  "sources": [
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "香港海關：表格",
     "Hong Kong Customs: forms",
     "香港海关：表格"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/forms"
   ],
   [
    [
     "《打擊洗錢及恐怖分子資金籌集條例》（第 615 章）",
     "Anti-Money Laundering and Counter-Terrorist Financing Ordinance (Cap. 615)",
     "《打击洗钱及恐怖分子资金筹集条例》（第 615 章）"
    ],
    "https://www.elegislation.gov.hk/hk/cap615"
   ]
  ]
 },
 "corporate": {
  "title": [
   "香港公司年度申報要點",
   "Annual filing duties for Hong Kong companies",
   "香港公司年度申报要点"
  ],
  "intro": [
   "本地私人公司每年須按時向公司註冊處遞交周年申報表，逾期費用會大幅增加。",
   "A local private company must file an annual return with the Companies Registry each year. Late filing costs much more.",
   "本地私人公司每年须按时向公司注册处递交周年申报表，逾期费用会大幅增加。"
  ],
  "head": [
   [
    "周年申報表（NAR1）",
    "Annual return (NAR1)",
    "周年申报表（NAR1）"
   ],
   [
    "要求或費用",
    "Requirement or fee",
    "要求或费用"
   ]
  ],
  "rows": [
   [
    [
     "遞交期限",
     "Filing deadline",
     "递交期限"
    ],
    [
     "公司成立周年日後 42 日內",
     "Within 42 days after the incorporation anniversary",
     "公司成立周年日后 42 日内"
    ]
   ],
   [
    [
     "準時遞交",
     "Filed on time",
     "准时递交"
    ],
    "HK$105"
   ],
   [
    [
     "逾期遞交",
     "Filed late",
     "逾期递交"
    ],
    "HK$870 – HK$3,480"
   ],
   [
    [
     "適用公司",
     "Applies to",
     "适用公司"
    ],
    [
     "本地私人公司，每年一次",
     "Local private companies, every year",
     "本地私人公司，每年一次"
    ]
   ]
  ],
  "quote": {
   "text": [
    "本地私人公司須每年於公司成立為法團之日在該年中的周年日後的42日內(訂明時限)，向公司註冊處處長交付周年申報表登記。",
    "A local private company must in respect of every year deliver its annual return to the Registrar of Companies for registration within 42 days after the anniversary of the date of the company's incorporation in that year",
    "本地私人公司须每年于公司成立为法团之日在该年中的周年日后的42日内(订明时限)，向公司注册处处长交付周年申报表登记。"
   ],
   "by": [
    "公司註冊處：本地私人公司周年申報表",
    "Companies Registry: annual return of a local private company",
    "公司注册处：本地私人公司周年申报表"
   ],
   "url": "https://www.cr.gov.hk/{CR}/compliance/annual-return/private-company.htm"
  },
  "sources": [
   [
    [
     "公司註冊處：周年申報表",
     "Companies Registry: annual return",
     "公司注册处：周年申报表"
    ],
    "https://www.cr.gov.hk/{CR}/compliance/annual-return/private-company.htm"
   ],
   [
    [
     "公司註冊處：TCSP 持牌人登記冊及指引",
     "Companies Registry: TCSP licensing",
     "公司注册处：TCSP 持牌人登记册及指引"
    ],
    "https://www.tcsp.cr.gov.hk/tcspls/"
   ],
   [
    [
     "稅務局：利得稅",
     "Inland Revenue Department: profits tax",
     "税务局：利得税"
    ],
    "https://www.ird.gov.hk/{IRD}/tax/bus_pft.htm"
   ]
  ]
 },
 "tech": {
  "title": [
   "監管要求與系統功能對照",
   "Regulatory duties and the matching system",
   "监管要求与系统功能对照"
  ],
  "intro": [
   "以下按香港海關對 MSO 的指引，列出每項要求對應的系統功能。",
   "This table matches each duty in the Hong Kong Customs guideline for MSOs with the system that supports it.",
   "以下按香港海关对 MSO 的指引，列出每项要求对应的系统功能。"
  ],
  "head": [
   [
    "監管要求",
    "Duty",
    "监管要求"
   ],
   [
    "海關指引",
    "Customs guideline",
    "海关指引"
   ],
   [
    "對應系統",
    "Matching system",
    "对应系统"
   ]
  ],
  "rows": [
   [
    [
     "交易監察",
     "Transaction monitoring",
     "交易监察"
    ],
    [
     "系統須配合業務規模及風險",
     "Systems should match business size and risk",
     "系统须配合业务规模及风险"
    ],
    [
     "AML 合規系統",
     "AML compliance system",
     "AML 合规系统"
    ]
   ],
   [
    [
     "客戶身分核實",
     "Customer identification",
     "客户身分核实"
    ],
    [
     "使用可靠及獨立來源的資料",
     "Use reliable and independent sources",
     "使用可靠及独立来源的资料"
    ],
    [
     "eKYC 平台",
     "eKYC platform",
     "eKYC 平台"
    ]
   ],
   [
    [
     "制裁名單篩查",
     "Sanctions screening",
     "制裁名单筛查"
    ],
    [
     "建立關係時、名單更新後及跨境電傳轉帳前",
     "When onboarding, after list updates and before cross-border wire transfers",
     "建立关系时、名单更新后及跨境电传转帐前"
    ],
    [
     "制裁名單篩查",
     "Sanctions screening",
     "制裁名单筛查"
    ]
   ],
   [
    [
     "紀錄保存",
     "Record keeping",
     "纪录保存"
    ],
    [
     "業務關係終止後至少 5 年",
     "At least 5 years after the relationship ends",
     "业务关系终止后至少 5 年"
    ],
    [
     "監管報告及紀錄",
     "Regulatory reporting and records",
     "监管报告及纪录"
    ]
   ]
  ],
  "quote": {
   "text": [
    "金錢服務經營者應設立及維持適當的系統及程序以監察交易。",
    "An MSO should establish and maintain adequate systems and processes to monitor transactions.",
    "金钱服务经营者应设立及维持适当的系统及程序以监察交易。"
   ],
   "by": [
    "香港海關《打擊洗錢指引》第 5.4 段",
    "Hong Kong Customs AML/CFT Guideline, paragraph 5.4",
    "香港海关《打击洗钱指引》第 5.4 段"
   ],
   "url": "https://eservices.customs.gov.hk/MSOS/common/guidelines"
  },
  "sources": [
   [
    [
     "香港海關：指引",
     "Hong Kong Customs: guidelines",
     "香港海关：指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "《打擊洗錢及恐怖分子資金籌集條例》（第 615 章）",
     "Anti-Money Laundering and Counter-Terrorist Financing Ordinance (Cap. 615)",
     "《打击洗钱及恐怖分子资金筹集条例》（第 615 章）"
    ],
    "https://www.elegislation.gov.hk/hk/cap615"
   ]
  ]
 }
} satisfies Record<string, unknown> as unknown as Record<'mso' | 'newApp' | 'renewal' | 'transfer' | 'licensing' | 'compliance' | 'corporate' | 'tech', Facts>;
