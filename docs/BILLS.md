# 在美国生活，这些英文账单和票据到底怎么看？

[中文练习](https://dhtm6188-dot.github.io/field-english/bills.html?lang=zh) · [English](https://dhtm6188-dot.github.io/field-english/bills.html?lang=en) · [逐行索引](bills.csv) · [40 页练习册](bills-workbook.pdf)

## 拿到一张单据，先看哪一行？

1. **认单据。** 看出单方、日期、编号和文件名称。交易日、出单日、服务日和截止日可能是四天。
2. **找金额。** 看清本期与累计、正负号、已付和剩余。逐项点开英文，听发音、看中文解释。有算式的行会列出每一步。
3. **查重复。** 在另附的核对记录里选出相关两行，再根据交易状态、单号和情境判断。金额相同只是线索，先问清楚是哪两笔。
4. **问明细。** 试着先说出你的问题，再选合适的问法，听对方如何回答。例如 *Could I get an itemized bill showing the scan and the reading?* 可以用来索要分列影像检查费和阅片费的账单。

拿 [CLM-4102 这次检查](https://dhtm6188-dot.github.io/field-english/bills.html?lang=zh#eob/scan) 练习。保险说明上的原始费用是 $800，协议调整减去 $300，保险认可 $500。其中个人先承担 $100 免赔额，再承担剩下 $400 的 20%，共 $180。核对[同一理赔号的医院账单](https://dhtm6188-dot.github.io/field-english/bills.html?lang=zh#medical/scan/due)，前台已经收了 $50，本张账单剩余 $130。保险说明中的 $180 不再另付一次。

所有单位名称、编号、费率、期限、税费和金额都是虚构教学示例。现实中的付款、异议期限、承保范围与收费规则请按实际单据、合同及当地规定核实。本页不办理付款、申诉或理赔。只用示例数据练习，无需填写个人资料。

## Reading US bills and receipts

Start with the issuer, document type, service date and reference number. Open a line to hear its English label and explore how the figure was calculated. Work out the missing amounts, match the two relevant entries in a separate review exercise and choose a question to ask the issuer. In the [sample imaging claim](https://dhtm6188-dot.github.io/field-english/bills.html?lang=en#medical/scan), reconcile the $180 patient share with a $50 payment already recorded by the clinic. The remaining balance is $130.

All examples are fictional. Rates, dates and fees are practice values. Check the actual notice, issuer, plan and local rules for real situations. Use sample figures only. No billing, dispute or claims service is provided.

## 参考资料 · Reading references

以下资料用于核对术语和单据结构。示例中的金额与对话由本项目编写。

- **超市和餐馆**　[Erie County 扫码计价](https://www3.erie.gov/consumerprotection/scanner-accuracy)介绍如何核对标价和收银价。[IRS 小费说明](https://www.irs.gov/businesses/small-businesses-self-employed/tip-recordkeeping-and-reporting)区分顾客自愿给的小费与强制收取的服务费。练习中的比例是假设条件。
- **水电燃气**　对照 [EPA 水费项目](https://www.epa.gov/watersense/understanding-your-water-bill)、[马萨诸塞州电费示例](https://www.mass.gov/doc/era-newsletter-the-energy-advocate-winter-20262027/download#page=7)和[燃气账单说明](https://www.mass.gov/info-details/understanding-your-gas-bill)，分清计量单位、用量、供应和输送费。
- **信用卡和工资**　[CFPB 信用卡样单](https://files.consumerfinance.gov/f/documents/cfpb_building_block_activities_sample-credit-card-statement_handout.pdf)及[工资单图解](https://files.consumerfinance.gov/f/documents/cfpb_building_blocks_activities_how-read-pay-stub_poster.pdf)可用来对照项目名称。另见 [Chase 待处理交易示例](https://www.chase.com/personal/credit-cards/education/basics/pending-transactions)与 [CFPB 信用卡收费争议说明](https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-a-charge-on-my-credit-card-bill-en-61/)。
- **医疗和保险**　[CMS 保险说明](https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/guides-resources/read-explanation-benefits)解释了为什么 EOB 和[医疗账单](https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/guides-resources/how-read-your-bill)要放在一起看。另见 [CMS 核查收费](https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/guides-resources/check-your-bill-errors)与 [HealthCare.gov 共同保险释义](https://www.healthcare.gov/glossary/co-insurance/)。
- **租房、机票和停车**　[FTC 租房费用案例](https://consumer.ftc.gov/consumer-alerts/2024/09/ftc-says-invitation-homes-was-anything-but-inviting)、[美国交通部购票指南](https://www.transportation.gov/individuals/aviation-consumer-protection/buying-ticket)及[纽约市停车罚单示例](https://www.nyc.gov/main/services/parking-and-camera-tickets)可用于了解不同收费项目。停车规则因地区而异。

## 维护 · Contributing

Edit `data/bills.js` in integer cents. Keep document IDs and row keys stable for the deep links. Run `node tools/bill-index.cjs` to refresh the CSV and `node tests/bills.cjs` to check answer keys, linked scenes and claim pairs. Refresh the workbook using the same `billView.print` layout as the single-sheet print view.
