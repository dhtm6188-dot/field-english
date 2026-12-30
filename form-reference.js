// Reference cards present source facts, including unformatted dates and money.
const formReference = (() => {
  const sections = {
    identity: ["Personal information", "个人信息"],
    document: ["Identification", "身份资料"],
    contact: ["Contact details", "联系信息"],
    itinerary: ["Travel details", "行程信息"],
    stay: ["Stay details", "住宿信息"],
    declaration: ["Goods and food", "携带物品"],
    items: ["Item details", "物品清单"],
    bag: ["Missing baggage", "未收到的行李"],
    guest: ["Guest details", "住客资料"],
    request: ["Preferences", "偏好与需求"],
    vehicle: ["Vehicle details", "车辆信息"],
    bill: ["Amounts", "金额明细"],
    receipt: ["Receipt information", "收据信息"],
    property: ["Property details", "房源资料"],
    household: ["Household", "家庭与同住人"],
    address: ["Address", "地址资料"],
    residence: ["Rental history", "居住记录"],
    position: ["Employment", "就业信息"],
    reference: ["Contacts and references", "联系人资料"],
    inspection: ["Walkthrough notes", "验房记录"],
    account: ["Account details", "账户信息"],
    patient: ["Patient information", "患者资料"],
    choice: ["Preferences", "联络偏好"],
    insurance: ["Insurance card", "保险卡"],
    holder: ["Policy and billing", "参保与账单"],
    visit: ["Visit details", "就诊记录"],
    student: ["Student information", "学生资料"],
    guardian: ["Parent or guardian", "监护人"],
    pickup: ["Pickup arrangements", "接送与取件安排"],
    activity: ["Program selection", "活动选择"],
    course: ["Course information", "课程信息"],
    pay: ["Compensation", "薪酬"],
    education: ["Education", "教育"],
    skills: ["Skills and documents", "技能与附件"],
    recipient: ["Ship to", "收件方"],
    sender: ["From", "寄件方"],
    parcel: ["Parcel information", "包裹信息"],
  };
  const meanings = {
    Yes: "是",
    No: "否",
    Mandarin: "普通话",
    English: "英语",
    Chinese: "中文",
    Spanish: "西班牙语",
    Email: "电子邮件",
    Phone: "打电话",
    Text: "短信",
    Sibling: "兄弟姐妹",
    Spouse: "配偶",
    Parent: "家长",
    Father: "父亲",
    Mother: "母亲",
    Aunt: "姑姑",
    Other: "其他",
    Canada: "加拿大",
    China: "中国",
    Japan: "日本",
    "United States": "美国",
    Tourism: "旅游",
    Business: "商务",
    "Hard-shell suitcase": "硬壳行李箱",
    "Duffel bag": "旅行袋",
    Navy: "藏青色",
    Black: "黑色",
    Blue: "蓝色",
    Silver: "银色",
    "Quiet room": "安静房间",
    "Away from elevator": "远离电梯",
    "Near elevator": "靠近电梯",
    "High floor": "高楼层",
    "Two queens": "两张大床",
    "One king": "一张特大床",
    Towels: "毛巾",
    Blanket: "毯子",
    "On request": "按要求提供",
    Daily: "每天",
    "Self-parking": "自行停车",
    Valet: "代客泊车",
    "Printed copy": "纸质副本",
    "12 months": "一年",
    "6 months": "半年",
    Rent: "租房",
    "Shorter commute": "缩短通勤时间",
    "More space": "需要更大空间",
    "Full-time": "全职",
    "Part-time": "兼职",
    Kitchen: "厨房",
    Bathroom: "卫生间",
    Scratched: "有划痕",
    Cracked: "开裂",
    Checking: "支票账户",
    Savings: "储蓄账户",
    Individual: "单人持有",
    Joint: "联名持有",
    "Everyday spending": "日常支出",
    Saving: "储蓄",
    Paper: "纸质",
    Electronic: "电子版",
    Passport: "护照",
    "State ID": "州身份证",
    "Washington State": "华盛顿州",
    "Entire net pay": "全部实发工资",
    "Fixed amount": "固定金额",
    Start: "首次设置",
    Change: "修改原设置",
    "New patient": "第一次来",
    "Returning patient": "之前来过",
    Evening: "晚上",
    Morning: "早上",
    Self: "本人",
    "Knee pain": "膝盖疼",
    "Routine checkup": "例行检查",
    "Listed on file": "档案已列明",
    "No known allergies": "没有已知过敏",
    None: "无",
    "List attached": "清单已附",
    "Primary care provider": "基层医疗服务者",
    "Grade 4": "四年级",
    "Grade 5": "五年级",
    "Grade 6": "六年级",
    Pickup: "由家长接走",
    "School bus": "校车",
    Art: "美术",
    Chess: "国际象棋",
    Robotics: "机器人",
    Soccer: "足球",
    Tue: "周二",
    Thu: "周四",
    Mon: "周一",
    Wed: "周三",
    Fri: "周五",
    "Fall 2027": "2027 年秋季",
    "Spring 2028": "2028 年春季",
    Add: "加课",
    Waitlist: "排候补",
    Hybrid: "混合办公",
    Remote: "远程办公",
    Contract: "合同制",
    Annual: "年薪",
    Hourly: "时薪",
    "Job board": "求职网站",
    "Employee referral": "员工推荐",
    Proofreading: "校对",
    Scheduling: "排期",
    Illustration: "插画",
    Layout: "排版",
    "Career growth": "职业发展",
    "Contract ended": "合同到期",
    "Bachelor’s degree": "学士学位",
    "Master’s degree": "硕士学位",
    Copyediting: "文字编辑",
    Research: "研究",
    Prototyping: "制作原型",
    "Former supervisor": "前任主管",
    Colleague: "同事",
    Standard: "标准寄递",
    Express: "加急寄递",
    Box: "纸箱",
    "Padded envelope": "加厚缓冲信封",
    "8 AM – 12 PM": "上午八点至中午",
    "12 PM – 4 PM": "中午至下午四点",
    "Front desk": "前台",
    Mailroom: "收发室",
  };
  const states = {
    MA: "Massachusetts",
    OR: "Oregon",
    WA: "Washington",
    NY: "New York",
  };
  const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  function source(k, i, cn) {
    const f = formFields[k],
      v = f.values[i];
    if (!v) return cn ? "无此项" : "Not applicable";
    if (f.type === "date" || f.type === "month") {
      const parts = v.split("/"),
        year = parts.pop(),
        m = Number(parts[0]),
        d = Number(parts[1]);
      return cn
        ? year + "年" + m + "月" + (d ? d + "日" : "")
        : (d ? d + " " : "") + months[m - 1] + " " + year;
    }
    if (f.type === "usd")
      return (
        "$" +
        Number(v).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      );
    if (f.type === "time") {
      const [clock, part] = v.split(" "),
        [h, m] = clock.split(":");
      return (
        String((+h % 12) + (part === "PM" ? 12 : 0)).padStart(2, "0") + ":" + m
      );
    }
    if (f.type === "phone") return "(" + v.slice(0, 3) + ") " + v.slice(4);
    if (f.options)
      return v
        .split(";")
        .map((o) => states[o] || (cn && meanings[o]) || o)
        .join(cn ? "、" : ", ");
    return v;
  }
  function facts(sheet, i, cn) {
    const t = (z, e) => (cn ? z : e);
    const rows = [];
    const add = (key, val) => rows.push([key, val]);
    const val = (k) => source(k, i, cn);
    const includes = (k) => sheet.keys.includes(k);
    const skip = new Set([
      "official",
      "notes",
      "initials",
      "subtotal",
      "total",
      "folio",
      "roomTotal",
      "nights",
      "gross",
      "worth",
    ]);
    if (includes("first") || includes("given")) {
      add(
        t("姓名 · 姓在前", "Name · surname first"),
        i ? "CHEN, Grace May" : "LIN, Minghao",
      );
      if (includes("middle") || includes("middleI"))
        add(t("中间名", "Middle name"), i ? "May" : t("没有", "None"));
      for (const k of ["first", "middle", "middleI", "last", "family", "given"])
        skip.add(k);
    }
    if (includes("childFirst")) {
      add(
        t("学生 · 姓在前", "Student · surname first"),
        i ? "CHEN, Jamie" : "LIN, Avery",
      );
      skip.add("childFirst");
      skip.add("childLast");
    }
    for (const k of sheet.keys) {
      if (skip.has(k)) continue;
      if (k === "children") {
        add(t("同行儿童", "Children"), t("没有", "None"));
        continue;
      }
      if (k === "delivery") {
        add(
          t("转送旅店", "Forward to"),
          val("hotel") +
            " · " +
            val("lodging") +
            ", " +
            val("city") +
            ", " +
            val("state") +
            " " +
            val("zip"),
        );
        continue;
      }
      if (k === "qty")
        add(t("每件价格", "Price per item"), i ? "$5.00" : "$12.00");
      if (k === "pounds") {
        add(t("总重量", "Total weight"), i ? "12 oz" : "38 oz");
        skip.add("ounces");
        continue;
      }
      if (k === "length") {
        add(
          t("长 × 宽 × 高", "L × W × H"),
          ["length", "width", "height"].map(val).join(" × ") + " in",
        );
        skip.add("width");
        skip.add("height");
        continue;
      }
      if (
        k === "shipLine" ||
        k === "sendStreet" ||
        k === "street" ||
        k === "line1"
      ) {
        const ids =
          k === "shipLine"
            ? ["shipLine", "shipUnit", "shipCity", "shipState", "shipZip"]
            : k === "sendStreet"
              ? ["sendStreet", "sendUnit", "sendCity", "sendState", "sendZip"]
              : [k, k === "street" ? "unit" : "line2", "city", "state", "zip"];
        const [a, b, c, d, e] = ids;
        add(
          k === "shipLine"
            ? t("收件地址", "Destination")
            : k === "sendStreet"
              ? t("退回地址", "Return address")
              : t("住址", "Home"),
          [
            val(a),
            formFields[b].values[i]
              ? "Apt " + formFields[b].values[i].replace(/^APT /, "")
              : "",
            val(c),
            val(d) + " " + val(e),
          ]
            .filter(Boolean)
            .join(", ")
            .replace("Apt STE", "Suite"),
        );
        ids.forEach((x) => skip.add(x));
        continue;
      }
      if (k === "lodging") {
        add(
          t("住店地址", "Hotel address"),
          val(k) + ", " + val("city") + ", " + val("state") + " " + val("zip"),
        );
        ["city", "state", "zip"].forEach((x) => skip.add(x));
        continue;
      }
      if (k === "from") {
        add(
          t("任职期间", "Employment period"),
          val("from") + " – " + val("to"),
        );
        skip.add("to");
        continue;
      }
      if (k === "payRate") {
        add(
          t("薪酬预期", "Expected pay"),
          val("payRate") + " / " + (i ? t("小时", "hour") : t("年", "year")),
        );
        skip.add("payPeriod");
        continue;
      }
      add(formFields[k].label[cn ? 1 : 0], val(k));
    }
    return rows;
  }
  return { facts, sections, source };
})();
