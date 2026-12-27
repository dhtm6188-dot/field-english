# 资料与核对说明

2026-12-27 核对。词条、例句和对话为项目编写的练习材料。航班号、门号、价格、地址和人物行程仅供练习。以下资料用于核对特定语境和名称，并非对全部内容的母语审校。

- 图解单词卡的美音以 CMUdict 为基础，结合规则和人工补充形成英美音标。[来源、许可与校对说明](PRONUNCIATION.md)

- 机场场景采用旧金山国际机场作为一个地区示例。参阅 [国际到达](https://www.flysfo.com/passengers/travel-tips/international-travel/arrivals)、[国际转机](https://www.flysfo.com/passengers/travel-tips/international-travel/connections) 和 [网约车上下客区](https://www.flysfo.com/passengers/ground-transportation/lyft-uber-rides)。航站楼、运营商和预先清关情况会影响实际路线。
- 应用场景只介绍名称和用途。参阅 [Google 产品目录](https://about.google/products/) 和 [Meta 公司及旗下应用介绍](https://about.fb.com/news/2021/10/facebook-company-is-now-meta/)。产品名归各自权利人所有。
- 英式俚语 knackered 的非正式语气和语义参见 [Collins English Dictionary](https://www.collinsdictionary.com/dictionary/english/knackered)。本项目的地域说明表示常见用法，也可能在其他地区听到。

## 离线查词库

2026-12-27 核对并构建。只在构建时读取上游数据，网页使用本地索引。

| 来源 | 使用内容 | 版本或地址 |
| --- | --- | --- |
| Princeton WordNet | 名词、动词、形容词、副词的英文词头、词性和义项编号 | [3.0 许可](https://wordnet.princeton.edu/license-and-commercial-use) · [NLTK 分发的原始语料](https://github.com/nltk/nltk_data/blob/gh-pages/packages/corpora/wordnet.zip) |
| Chinese Open Wordnet，Shan Wang 和 Francis Bond | 汉语词形和对齐编号 | [项目主页](https://bond-lab.github.io/cow/) · [OMW 数据快照](https://github.com/omwn/omw-data/tree/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/cow) · [许可](https://github.com/omwn/omw-data/blob/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/cow/LICENSE) |

对齐使用同一版本的词义偏移量和词性。英文索引以小写存储，筛掉符号较多的项目和没有匹配汉语词形的义项，中文保留 1 至 15 个汉字的词形。去掉同一义项内重复的中文，保留不同义项。共 50,960 个英文词头、64,088 个英文词头与词义编号组合。展示时合并同词性、中文完全相同的结果。注意词典只覆盖部分词义，不能据此判断一个英语表达是否存在。

场景层采用自编词对和例句。按英文小写和撇号归一后，9,120 个场景写法中有 2,319 个同样收录在词网，合并去重为 57,761 个英文写法。场景里同一个英文在不同课有各自的学习记录。导出表中有 1,457 行同时匹配英文和至少一个中文词形。释义和例句未逐条经过母语编辑审校。

[完整许可和免责声明](../data/NOTICES.txt)同时保存在生成索引的文件头，单文件版保留这一部分。项目的[非商业同条件共享许可](../LICENSE)不替代或限制上游数据许可。初筛也查看过 [Open English Wordnet](https://en-word.net/downloads) 和 [ECDICT](https://github.com/skywind3000/ECDICT)，当前包没有并入这两者的数据。

### 重建和核对

在仓库根目录执行下列命令。构建工具使用 Python 3 标准库，下载后校验三份文件的 SHA-256。可在脚本后给一个本地缓存目录，里面提供 wn.zip、cow.tab 和 cow.LICENSE 时完全离线。缓存默认放在用户目录的 .cache/field-english 下。

```sh
python3 tools/dictionary.py
node tests/content.cjs
node tools/catalog.cjs > cards.csv
python3 tools/bundle.py
```

## 七条新增路线的用语参考

2026-12-27 核对。以下用于确认美国场景的术语和机构职责。题目中的地址、人物、金额、排期和服务条件都是语言练习设定。没有把某个州的规定或某家机构的政策写成普遍适用的操作说明。

- 租房的房源、房况和押金用语参照马萨诸塞州政府的[找房提示](https://www.mass.gov/info-details/apartment-hunting-tips-for-renters-in-massachusetts)和[押金说明](https://www.mass.gov/info-details/massachusetts-law-about-tenants-security-deposits)。实际权利、期限和收费条件依当地规定及合同核对。
- 问诊和药房提问参照 MedlinePlus 的[向医护人员询问用药](https://www.medlineplus.gov/ency/patientinstructions/000535.htm)及[药房配药](https://www.medlineplus.gov/ency/patientinstructions/000766.htm)。费用词义见 HealthCare.gov 的[定额自付费](https://www.healthcare.gov/glossary/co-payment/)和[免赔额](https://www.healthcare.gov/glossary/deductible/)，理赔说明与账单的区别见 [CMS 的 EOB 阅读指南](https://www.cms.gov/medical-bill-rights/help/guides/explanation-of-benefits)。
- 银行词汇参照 CFPB 的[开户清单](https://files.consumerfinance.gov/f/documents/cfpb_checklist_opening_bank_account.pdf)、[月度账户管理费](https://www.consumerfinance.gov/ask-cfpb/why-am-i-being-charged-a-monthly-maintenance-fee-for-my-bank-or-credit-union-account-en-2151/)和[未授权交易](https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-my-money-back-after-i-discover-an-unauthorized-transaction-or-money-missing-from-my-bank-account-en-1017/)。
- 交通标志与道路用语参照[加州机动车管理局驾驶员手册](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/)。本课不提供行车指令或驾驶资格判断。
