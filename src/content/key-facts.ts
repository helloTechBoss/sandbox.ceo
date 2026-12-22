// Facts checked against the linked official pages. Update REVIEWED only after re-checking them.
export const REVIEWED = '2026-12-22';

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
 },
 "home": {
  "title": [
   "香港牌照與企業服務概覽",
   "Hong Kong licensing and corporate services at a glance",
   "香港牌照与企业服务概览"
  ],
  "intro": [
   "Sandbox Group（Tech Boss Limited，TCSP 牌照 TC011116）於九龍灣提供香港牌照申請、持續合規、企業服務及合規科技方案。以下列出主要法定要求及 2026 年現行政府收費。",
   "Sandbox Group (Tech Boss Limited, TCSP licence TC011116) supports Hong Kong licensing, ongoing compliance, corporate services and RegTech from Kowloon Bay. Key statutory rules and 2026 government fees are summarised below.",
   "Sandbox Group（Tech Boss Limited，TCSP 牌照 TC011116）于九龙湾提供香港牌照申请、持续合规、企业服务及合规科技方案。以下列出主要法定要求及 2026 年现行政府收费。"
  ],
  "head": [
   [
    "服務範疇",
    "Service area",
    "服务范畴"
   ],
   [
    "主要監管機構",
    "Primary regulator",
    "主要监管机构"
   ],
   [
    "法定要點／現行政府費用",
    "Key statutory rule / current gov. fee",
    "法定要点／现行政府费用"
   ]
  ],
  "rows": [
   [
    [
     "MSO 新牌照申請（表格 1）",
     "New MSO licence (Form 1)",
     "MSO 新牌照申请（表格 1）"
    ],
    [
     "香港海關 (C&ED)",
     "Hong Kong Customs (C&ED)",
     "香港海关 (C&ED)"
    ],
    [
     "HK$3,810 + 每名適當人選 HK$945 + 每個額外處所 HK$2,440（2026-05-15 起）",
     "HK$3,810 + HK$945/fit-and-proper person + HK$2,440/extra premises (eff. 15 May 2026)",
     "HK$3,810 + 每名适当人选 HK$945 + 每个额外处所 HK$2,440（2026-05-15 起）"
    ]
   ],
   [
    [
     "收購現成 MSO 牌照（表格 4／6）",
     "Ready-made MSO acquisition (Form 4 / 6)",
     "收购现成 MSO 牌照（表格 4／6）"
    ],
    [
     "香港海關 (C&ED)",
     "Hong Kong Customs (C&ED)",
     "香港海关 (C&ED)"
    ],
    [
     "加入董事／最終擁有人須事先批准：每人 HK$945；變更後 1 個月內具報表格 6",
     "Prior approval for new directors/owners: HK$945/person; notify changes via Form 6 within 1 month",
     "加入董事／最终拥有人须事先批准：每人 HK$945；变更后 1 个月内具报表格 6"
    ]
   ],
   [
    [
     "MSO 牌照續期（表格 2）",
     "MSO licence renewal (Form 2)",
     "MSO 牌照续期（表格 2）"
    ],
    [
     "香港海關 (C&ED)",
     "Hong Kong Customs (C&ED)",
     "香港海关 (C&ED)"
    ],
    [
     "2 年期牌照，屆滿前 ≥45 日申請；HK$910 + 每人 HK$945 + 每個額外處所 HK$410",
     "2-year term, apply ≥45 days before expiry; HK$910 + HK$945/person + HK$410/extra premises",
     "2 年期牌照，届满前 ≥45 日申请；HK$910 + 每人 HK$945 + 每个额外处所 HK$410"
    ]
   ],
   [
    [
     "公司秘書及周年申報（NAR1）",
     "Company secretary & annual return (NAR1)",
     "公司秘书及周年申报（NAR1）"
    ],
    [
     "公司註冊處 (CR)",
     "Companies Registry (CR)",
     "公司注册处 (CR)"
    ],
    [
     "須持 TCSP 牌照（Tech Boss Limited：TC011116）；周年日後 42 日內遞交，準時 HK$105",
     "TCSP licence required (Tech Boss Limited: TC011116); due within 42 days of anniversary, HK$105 on time",
     "须持 TCSP 牌照（Tech Boss Limited：TC011116）；周年日后 42 日内递交，准时 HK$105"
    ]
   ],
   [
    [
     "商業登記證（2026/27 年度）",
     "Business Registration Certificate (2026/27)",
     "商业登记证（2026/27 年度）"
    ],
    [
     "稅務局 (IRD)",
     "Inland Revenue Department (IRD)",
     "税务局 (IRD)"
    ],
    [
     "一年證 HK$2,350（登記費 HK$2,200 + 徵費 HK$150）；三年證 HK$6,170",
     "1-year HK$2,350 (HK$2,200 fee + HK$150 levy); 3-year HK$6,170",
     "一年证 HK$2,350（登记费 HK$2,200 + 征费 HK$150）；三年证 HK$6,170"
    ]
   ]
  ],
  "quote": {
   "text": [
    "根據《打擊洗錢及恐怖分子資金籌集條例》（第 615 章），在香港經營金錢服務或信託／公司服務業務，須分別取得香港海關或公司註冊處發出的牌照。",
    "Under the Anti-Money Laundering and Counter-Terrorist Financing Ordinance (Cap. 615), operating a money service business or a trust or company service business in Hong Kong requires a licence from Hong Kong Customs or the Companies Registry respectively.",
    "根据《打击洗钱及恐怖分子资金筹集条例》（第 615 章），在香港经营金钱服务或信托／公司服务业务，须分别取得香港海关或公司注册处发出的牌照。"
   ],
   "by": [
    "電子版香港法例：《打擊洗錢及恐怖分子資金籌集條例》（第 615 章）",
    "Hong Kong e-Legislation: AMLO (Cap. 615)",
    "电子版香港法例：《打击洗钱及恐怖分子资金筹集条例》（第 615 章）"
   ],
   "url": "https://www.elegislation.gov.hk/hk/cap615"
  },
  "sources": [
   [
    [
     "香港海關：MSO 發牌指引",
     "Hong Kong Customs: MSO guidelines",
     "香港海关：MSO 发牌指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "公司註冊處：TCSP 持牌人登記冊",
     "Companies Registry: TCSP register",
     "公司注册处：TCSP 持牌人登记册"
    ],
    "https://www.tcsp.cr.gov.hk/tcspls/"
   ],
   [
    [
     "稅務局：商業登記費收費表（PDF）",
     "IRD: Business Registration Fee Table (PDF)",
     "税务局：商业登记费收费表（PDF）"
    ],
    "https://www.ird.gov.hk/{IRD}/pdf/brfee_table.pdf"
   ],
   [
    [
     "第 615 章《打擊洗錢條例》",
     "AMLO (Cap. 615)",
     "第 615 章《打击洗钱条例》"
    ],
    "https://www.elegislation.gov.hk/hk/cap615"
   ]
  ]
 },
 "about": {
  "title": [
   "公司資格與核實資料",
   "Entity details and public verification",
   "公司资格与核实资料"
  ],
  "intro": [
   "選擇香港合規及企業服務顧問前，客戶可直接在政府公開登記冊核實牌照資格。以下列出 Sandbox Group 對應的註冊實體及公開查詢途徑。",
   "Before engaging a Hong Kong compliance or corporate service provider, you can verify licence details directly on official public registers. Our entity details are listed below.",
   "选择香港合规及企业服务顾问前，客户可直接在政府公开登记册核实牌照资格。以下列出 Sandbox Group 对应的注册实体及公开查询途径。"
  ],
  "head": [
   [
    "核實項目",
    "Verification item",
    "核实项目"
   ],
   [
    "詳情",
    "Details",
    "详情"
   ]
  ],
  "rows": [
   [
    [
     "營運品牌",
     "Trading brand",
     "营运品牌"
    ],
    "Sandbox Group (Sandbox.CEO / Sandbox Corporate Services)"
   ],
   [
    [
     "法律實體",
     "Legal entity",
     "法律实体"
    ],
    "Tech Boss Limited"
   ],
   [
    [
     "TCSP 牌照編號",
     "TCSP licence number",
     "TCSP 牌照编号"
    ],
    [
     "TC011116（可於公司註冊處 TCSP 登記冊查核）",
     "TC011116 (verifiable on Companies Registry TCSP register)",
     "TC011116（可于公司注册处 TCSP 登记册查核）"
    ]
   ],
   [
    [
     "香港辦事處",
     "Hong Kong office",
     "香港办事处"
    ],
    [
     "香港九龍灣臨興街21號美羅中心二期10樓1002B室",
     "Room 1002B, 10/F, Metro Centre II, 21 Lam Hing Street, Kowloon Bay, Hong Kong",
     "香港九龙湾临兴街21号美罗中心二期10楼1002B室"
    ]
   ],
   [
    [
     "WhatsApp／電郵",
     "WhatsApp / Email",
     "WhatsApp／电邮"
    ],
    "+852 9231 8254 | hello@sandbox.ceo"
   ],
   [
    [
     "辦公時間",
     "Office hours",
     "办公时间"
    ],
    [
     "星期一至五 09:00–18:00（香港時間）",
     "Monday–Friday, 09:00–18:00 HKT",
     "星期一至五 09:00–18:00（香港时间）"
    ]
   ]
  ],
  "quote": {
   "text": [
    "公眾可透過公司註冊處的信託或公司服務提供者持牌人登記冊，查閱持牌機構是否持有有效的 TCSP 牌照。",
    "Members of the public can inspect the Register of Trust or Company Service Provider Licensees maintained by the Companies Registry to check whether a provider holds a valid TCSP licence.",
    "公众可通过公司注册处的信托或公司服务提供者持牌人登记册，查阅持牌机构是否持有有效的 TCSP 牌照。"
   ],
   "by": [
    "公司註冊處：TCSP 持牌人登記冊",
    "Companies Registry: Register of TCSP Licensees",
    "公司注册处：TCSP 持牌人登记册"
   ],
   "url": "https://www.tcsp.cr.gov.hk/tcspls/"
  },
  "sources": [
   [
    [
     "TCSP 持牌人登記冊",
     "TCSP Register of Licensees",
     "TCSP 持牌人登记册"
    ],
    "https://www.tcsp.cr.gov.hk/tcspls/"
   ],
   [
    [
     "香港海關：MSO 牌照系統",
     "Hong Kong Customs: MSO Licensing",
     "香港海关：MSO 牌照系统"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "證監會：中介機構發牌",
     "SFC: Intermediaries Licensing",
     "证监会：中介机构发牌"
    ],
    "https://www.sfc.hk/{SFC}/Regulatory-functions/Intermediaries/Licensing"
   ]
  ]
 },
 "contact": {
  "title": [
   "查詢前準備清單與官方參考",
   "What to prepare before your enquiry",
   "咨询前准备清单与官方参考"
  ],
  "intro": [
   "查詢 MSO 牌照、SFC 發牌、AML 合規或企業服務時，提供以下基本資料可協助顧問團隊更準確評估適用牌照及所需文件。",
   "Sharing the basics below helps our team assess the right licensing, compliance or corporate-service scope more accurately during your initial enquiry.",
   "咨询 MSO 牌照、SFC 发牌、AML 合规或企业服务时，提供以下基本资料可协助顾问团队更准确评估适用牌照及所需文件。"
  ],
  "head": [
   [
    "查詢類型",
    "Enquiry type",
    "咨询类型"
   ],
   [
    "建議準備資料",
    "Helpful details to share",
    "建议准备资料"
   ],
   [
    "直接查詢渠道",
    "Direct channel",
    "直接咨询渠道"
   ]
  ],
  "rows": [
   [
    [
     "MSO 新牌照／續期／收購",
     "MSO new licence / renewal / transfer",
     "MSO 新牌照／续期／收购"
    ],
    [
     "業務模式、是否已有實體處所、董事／最終擁有人人數、現有牌照屆滿日（如適用）",
     "Business model, premises status, number of directors/ultimate owners, expiry date (if renewing)",
     "业务模式、是否已有实体处所、董事／最终拥有人人数、现有牌照届满日（如适用）"
    ],
    [
     "WhatsApp +852 9231 8254",
     "WhatsApp +852 9231 8254",
     "WhatsApp +852 9231 8254"
    ]
   ],
   [
    [
     "SFC 發牌及持續合規",
     "SFC licensing & ongoing compliance",
     "SFC 发牌及持续合规"
    ],
    [
     "擬申請受規管活動類別（Type 1–9）、團隊架構及目前發牌階段",
     "Target regulated activities (Types 1–9), team structure and current application stage",
     "拟申请受规管活动类别（Type 1–9）、团队架构及目前发牌阶段"
    ],
    [
     "hello@sandbox.ceo",
     "hello@sandbox.ceo",
     "hello@sandbox.ceo"
    ]
   ],
   [
    [
     "公司註冊／秘書／會計稅務",
     "Incorporation / secretary / accounting & tax",
     "公司注册／秘书／会计税务"
    ],
    [
     "公司成立年份、年度交易大概數量、是否需要轉任公司秘書或報稅支援",
     "Year of incorporation, rough transaction volume, whether switching company secretary or tax filing",
     "公司成立年份、年度交易大概数量、是否需要转任公司秘书或报税支援"
    ],
    [
     "/quotation/corporate",
     "/quotation/corporate",
     "/quotation/corporate"
    ]
   ]
  ],
  "quote": {
   "text": [
    "我們會於香港辦公時間（星期一至五 09:00–18:00）回覆查詢。所有牌照、註冊及簽證申請的最終審批結果與處理時間，均由相關政府部門或監管機構決定。",
    "We reply during Hong Kong office hours (Monday–Friday, 09:00–18:00 HKT). Final approval outcomes and processing times for all licences, registrations and visas are determined solely by the relevant authority.",
    "我们会于香港办公时间（星期一至五 09:00–18:00）回复咨询。所有牌照、注册及签证申请的最终审批结果与处理时间，均由相关政府部门或监管机构决定。"
   ],
   "by": [
    "Sandbox Group 服務條款及官方資料來源",
    "Sandbox Group Terms of Service & Official Sources",
    "Sandbox Group 服务条款及官方资料来源"
   ],
   "url": "https://www.elegislation.gov.hk/hk/cap615"
  },
  "sources": [
   [
    [
     "香港海關：MSO 表格",
     "Hong Kong Customs: MSO forms",
     "香港海关：MSO 表格"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/forms"
   ],
   [
    [
     "公司註冊處：TCSP 登記冊",
     "Companies Registry: TCSP register",
     "公司注册处：TCSP 登记册"
    ],
    "https://www.tcsp.cr.gov.hk/tcspls/"
   ],
   [
    [
     "公司註冊處：周年申報表",
     "Companies Registry: annual return",
     "公司注册处：周年申报表"
    ],
    "https://www.cr.gov.hk/{CR}/compliance/annual-return/private-company.htm"
   ]
  ]
 },
 "packages": {
  "title": [
   "政府法定收費參考（另計項目）",
   "Statutory government fees reference (payable separately)",
   "政府法定收费参考（另计项目）"
  ],
  "intro": [
   "除另有列明外，服務套餐費用不包括香港政府法定收費。以下列出 2026 年最常見的商業登記、周年申報及 MSO 官方規費供參考。",
   "Unless stated otherwise, professional service packages exclude Hong Kong statutory government fees. Common 2026 official fees are listed below for reference.",
   "除另有列明外，服务套餐费用不包括香港政府法定收费。以下列出 2026 年最常见的商业登记、周年申报及 MSO 官方规费供参考。"
  ],
  "head": [
   [
    "政府法定項目",
    "Statutory item",
    "政府法定项目"
   ],
   [
    "官方收費",
    "Official fee",
    "官方收费"
   ],
   [
    "生效日期／備註",
    "Effective date / note",
    "生效日期／备注"
   ]
  ],
  "rows": [
   [
    [
     "商業登記證（一年證）",
     "Business Registration (1-year)",
     "商业登记证（一年证）"
    ],
    "HK$2,350",
    [
     "登記費 HK$2,200 + 徵費 HK$150（2026-04-01 至 2027-03-31）",
     "HK$2,200 fee + HK$150 levy (1 Apr 2026 – 31 Mar 2027)",
     "登记费 HK$2,200 + 征费 HK$150（2026-04-01 至 2027-03-31）"
    ]
   ],
   [
    [
     "商業登記證（三年證）",
     "Business Registration (3-year)",
     "商业登记证（三年证）"
    ],
    "HK$6,170",
    [
     "登記費 HK$5,720 + 徵費 HK$450（2026-04-01 至 2027-03-31）",
     "HK$5,720 fee + HK$450 levy (1 Apr 2026 – 31 Mar 2027)",
     "登记费 HK$5,720 + 征费 HK$450（2026-04-01 至 2027-03-31）"
    ]
   ],
   [
    [
     "周年申報表（NAR1）",
     "Annual return (NAR1)",
     "周年申报表（NAR1）"
    ],
    "HK$105",
    [
     "成立周年日後 42 日內遞交；逾期 HK$870–HK$3,480",
     "Within 42 days of anniversary; late filing HK$870–HK$3,480",
     "成立周年日后 42 日内递交；逾期 HK$870–HK$3,480"
    ]
   ],
   [
    [
     "MSO 新牌照申請（表格 1）",
     "MSO new licence (Form 1)",
     "MSO 新牌照申请（表格 1）"
    ],
    "HK$3,810+",
    [
     "2026-05-15 起生效；另加適當人選每人 HK$945 及額外處所 HK$2,440",
     "Effective 15 May 2026; +HK$945/person & +HK$2,440/extra premises",
     "2026-05-15 起生效；另加适当人选每人 HK$945 及额外处所 HK$2,440"
    ]
   ]
  ],
  "quote": {
   "text": [
    "商業登記證分一年有效期及三年有效期兩種，登記證的應繳金額一般以該證的開始生效日期釐訂。",
    "There are two types of business registration certificate, namely 1-year certificate and 3-year certificate. The amount payable under a registration certificate is generally determined based on the commencement date of the certificate.",
    "商业登记证分一年有效期及三年有效期两种，登记证的应缴金额一般以该证的开始生效日期厘订。"
   ],
   "by": [
    "稅務局：《商業登記費及徵費收費表》",
    "Inland Revenue Department: Business Registration Fee and Levy Table",
    "税务局：《商业登记费及征费收费表》"
   ],
   "url": "https://www.ird.gov.hk/{IRD}/pdf/brfee_table.pdf"
  },
  "sources": [
   [
    [
     "稅務局：商業登記費及徵費收費表（PDF）",
     "IRD: Business Registration Fee Table (PDF)",
     "税务局：商业登记费及征费收费表（PDF）"
    ],
    "https://www.ird.gov.hk/{IRD}/pdf/brfee_table.pdf"
   ],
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
     "香港海關：MSO 發牌指引",
     "Hong Kong Customs: MSO guidelines",
     "香港海关：MSO 发牌指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ]
  ]
 },
 "cpt": {
  "title": [
   "持續培訓規劃與合規參考",
   "Ongoing compliance training notes and official references",
   "持续培训规划与合规参考"
  ],
  "intro": [
   "我們的培訓課程涵蓋 AML/CFT、制裁篩查、監管更新及日常合規實務。如閣下機構受特定監管制度約束，報讀前請先與貴司合規部門確認該課程是否符合內部及相關指引要求。",
   "Our training courses cover AML/CFT, sanctions screening, regulatory updates and compliance practice. If your firm operates under a specific regulatory regime, please confirm with your compliance team before enrolling whether a course fits your internal training plan.",
   "我们的培训课程涵盖 AML/CFT、制裁筛查、监管更新及日常合规实务。如阁下机构受特定监管制度约束，报读前请先与贵司合规部门确认该课程是否符合内部及相关指引要求。"
  ],
  "head": [
   [
    "培訓範疇",
    "Training topic",
    "培训范畴"
   ],
   [
    "適用對象",
    "Typical audience",
    "适用对象"
   ],
   [
    "備註",
    "Note",
    "备注"
   ]
  ],
  "rows": [
   [
    [
     "AML/CFT 基礎及最新監管要求",
     "AML/CFT fundamentals & updates",
     "AML/CFT 基础及最新监管要求"
    ],
    [
     "MSO、TCSP、金融機構職員",
     "MSO, TCSP and financial-firm staff",
     "MSO、TCSP、金融机构职员"
    ],
    [
     "對應第 615 章《打擊洗錢條例》實務",
     "Practical focus under Cap. 615 (AMLO)",
     "对应第 615 章《打击洗钱条例》实务"
    ]
   ],
   [
    [
     "制裁篩查及可疑交易報告流程",
     "Sanctions screening & STR workflows",
     "制裁筛查及可疑交易报告流程"
    ],
    [
     "合規主任 (CO)、MLRO 及前線團隊",
     "COs, MLROs and front-line staff",
     "合规主任 (CO)、MLRO 及前线团队"
    ],
    [
     "參考海關及金管局公開指引",
     "Informed by public C&ED and HKMA guidance",
     "参考海关及金管局公开指引"
    ]
   ],
   [
    [
     "合規記錄保存與內部檢視準備",
     "Record-keeping & inspection readiness",
     "合规记录保存与内部检视准备"
    ],
    [
     "持牌機構管理層及營運團隊",
     "Management & operations teams",
     "持牌机构管理层及营运团队"
    ],
    [
     "課程列表不構成任何監管機構認可；網上報讀目前暫停，歡迎查詢",
     "Listing does not represent regulator endorsement; online checkout is currently paused",
     "课程列表不构成任何监管机构认可；网上报读目前暂停，欢迎咨询"
    ]
   ]
  ],
  "quote": {
   "text": [
    "持牌人應參閱相關監管機構公布的現行指引及規則，並保留培訓及合規紀錄以備查核。",
    "Licensees should consult the current guidelines and rules published by their regulator and keep training and compliance records available for inspection.",
    "持牌人应参阅相关监管机构公布的现行指引及规则，并保留培训及合规纪录以备查核。"
   ],
   "by": [
    "香港證監會：守則及指引",
    "Hong Kong SFC: Codes and Guidelines",
    "香港证监会：守则及指引"
   ],
   "url": "https://www.sfc.hk/{SFC}/Rules-and-standards/Codes-and-guidelines/Guidelines"
  },
  "sources": [
   [
    [
     "證監會：守則及指引",
     "SFC: Codes and Guidelines",
     "证监会：守则及指引"
    ],
    "https://www.sfc.hk/{SFC}/Rules-and-standards/Codes-and-guidelines/Guidelines"
   ],
   [
    [
     "香港海關：MSO 指引",
     "Hong Kong Customs: MSO guidelines",
     "香港海关：MSO 指引"
    ],
    "https://eservices.customs.gov.hk/MSOS/common/guidelines"
   ],
   [
    [
     "電子版香港法例：第 615 章",
     "HK e-Legislation: Cap. 615",
     "电子版香港法例：第 615 章"
    ],
    "https://www.elegislation.gov.hk/hk/cap615"
   ]
  ]
 }
} satisfies Record<string, unknown> as unknown as Record<'mso' | 'newApp' | 'renewal' | 'transfer' | 'licensing' | 'compliance' | 'corporate' | 'tech' | 'home' | 'about' | 'contact' | 'packages' | 'cpt', Facts>;
