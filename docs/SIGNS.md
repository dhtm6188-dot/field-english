# 在美国看懂标识 · Everyday signs in the US

[看图鉴](https://dhtm6188-dot.github.io/field-english/signs.html?lang=zh#gallery) · [English gallery](https://dhtm6188-dot.github.io/field-english/signs.html?lang=en#gallery) · [256 张标识对应的场景对话](signs.csv)

## 怎么读一块牌子

先找动词或地名，再圈出限制条件。遇到 **Only**，找它限定的对象。遇到 **Except**，找例外。看停车牌时再读一遍星期、时间、箭头和同一根杆上的其他牌。

例如 [No Parking · Mon–Fri · 7 AM – 9 AM](https://dhtm6188-dot.github.io/field-english/signs.html?lang=zh#parking/hours/1) 规定工作日早晨七点到九点不能停车。周二上午八点时这一条生效。周二上午十点还要检查同一路段的其他限制，不能仅凭这一条断定可以停车。

如果不知道怎么问，可以试试下面三句。

- **Does this apply to visitors, too?** 这条规定也适用于访客吗？
- **Is there another entrance I can use?** 还有其他我可以走的入口吗？
- **Could you show me where this restriction ends?** 能指给我看这条限制到哪里结束吗？

## 适用范围与参考资料

图牌是为语言练习编绘的简化示意，图形牌下方另附常见英文称呼。场景背景与相邻全景图用于帮助理解，实景中未必有同款牌子。地点、收费、时段和流程均为例子。实际行动请结合现场全部标识、当地法规和工作人员指示。请在安全停妥后练习。

The artwork is simplified for language practice. A symbol may be labeled with its English name even when the sign itself has no words. Backgrounds illustrate the setting. Times, prices, locations and procedures are examples. Check all posted conditions, local rules and staff instructions. Use the course only when safely parked.

- **机场 · Airport**　转机路径因航站楼和行程而异。参考 [旧金山机场转机指南](https://www.flysfo.com/passengers/travel-tips/international-travel/connections)、[西雅图机场接机等候区说明](https://www.portseattle.org/places/sea-tac-airport-cell-phone-lot) 与 [美国海关申报问答](https://www.help.cbp.gov/s/article/Article-1909?language=en_US)。
- **道路 · Roads**　[美国联邦公路管理局交通标志手册](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/part2r1.pdf) 及[警告标志章节](https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/Chapter2cr1.pdf#page=39) 说明标志的用途和设计。[加州驾驶手册](https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road/) 解释让行、停车和行人信号。学习图不用于工程制作或替代驾驶手册。
- **停车 · Parking**　[纽约市交通局停车规定](https://www.nyc.gov/html/dot/html/motorist/parking-regulations.shtml) 及[停车标志释义](https://www.nyc.gov/html/dot/downloads/pdf/parking-regulations-sign-legend.pdf) 用于比较 No Parking、No Standing 和 No Stopping。该例仅限纽约市语境。无障碍停车与通道参见 [ADA.gov](https://www.ada.gov/topics/parking/)。
- **超市 · Supermarkets**　促销、退换、会员和支付条件按商家公示核对。日期标注参考[美国农业部食品日期说明](https://www.usda.gov/sites/default/files/documents/USDA-Food-Date-Labeling-Infographic.pdf)。食品是否适合食用不能仅凭示例牌判断。
- **医院 · Hospitals**　[约翰斯·霍普金斯医院访客登记示例](https://www.hopkinsmedicine.org/the-johns-hopkins-hospital/patients-visitors/visitor-welcoming-system)、[美国疾控中心医疗场所手部卫生指引](https://www.cdc.gov/clean-hands/about/hand-hygiene-for-healthcare.html) 和 [FDA 磁共振检查说明](https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/what-patients-should-know-having-mri-exam) 提供相关背景。请以本院和病区实际流程为准。
- **学校 · Schools**　访客报到与接送参考[田纳西州教育部门的学校前台指南](https://www.tn.gov/content/dam/tn/education/health-%26-safety/School_Safety_Guidance_for_Front_office_Staff_and_School_Receptionists.pdf)。不同学校的开放时间、准入和接送程序各有规定。
- **公共卫生间 · Restrooms**　参见[美国无障碍委员会的卫生间指引](https://www.access-board.gov/ada/guides/chapter-6-toilet-rooms/)、[标识指引](https://www.access-board.gov/ada/guides/chapter-7-signs/)、[CDC 洗手说明](https://www.cdc.gov/clean-hands/about/index.html) 与 [EPA 排水系统维护说明](https://www.epa.gov/septic/how-care-your-septic-system)。
- **住宅 · Neighborhoods**　上门推销参见[得州法律图书馆的地方规定说明](https://sll.texas.gov/faqs/solicitors-canvassers/)。家庭防火参见[美国消防局高层住宅疏散提示](https://www.usfa.fema.gov/downloads/pdf/publications/high-rise-fire-safety-infographic.pdf)及[烘干机防火提示](https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf)。

## 共同维护 · Contributing

标识内容保存在 `data/signs.js`，图形绘制在 `sign-art.js`。每个对照组有两张标识，均包含牌面、含义、情境问答和关联全景编号。更新后请同步检查 CSV 与复习图，并运行 `node tests/signs.cjs`。提交特定城市或机构的规则时，请标明适用地点，附可复核的来源。

Edit the entries in `data/signs.js` and the illustrated panels in `sign-art.js`. Keep the paired examples, CSV, review sheets and panorama references in sync. Run `node tests/signs.cjs`. For a local rule, name the jurisdiction or facility and link to a verifiable source.
