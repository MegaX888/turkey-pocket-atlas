window.GUIDE_DATA = {
  trip: {
    eyebrow: "TURKEY ACTIVITY-FIRST ROUTE",
    title: "土耳其 · 9 天山海路线",
    subtitle: "先把必须完成的热气球放进三个日出窗口，再沿地中海慢慢开到费特希耶。国际往返另算，伊斯坦布尔只作为中转入口。",
    dates: "9 个完整游玩日",
    travelers: "2 人",
    nights: "8 晚",
    fare: "9 天 · 8 晚",
    fareNote: "路线优先版本：暂不绑定具体国际机票。先确认卡帕多奇亚、D400 与滑翔伞的节奏，再反推进出土耳其的航班。",
    route: "İstanbul → Göreme → Antalya → Kaş → Fethiye",
    overviewKicker: "9 DAYS · 8 NIGHTS",
    overviewTitle: "热气球优先，沿 D400 向西慢游",
    overviewNote: "伊斯坦布尔只作为中转入口。三个卡帕清晨、两段 D400 和两个滑翔伞可用日都保留下来。"
  },
  markers: {
    istanbul: { label: "TR", name: "İstanbul 中转入口", coords: [41.0082, 28.9784], kind: "airport" },
    asr: { label: "ASR", name: "Kayseri ASR 机场", coords: [38.7704, 35.4954], kind: "airport" },
    goreme: { label: "住", name: "Göreme · 连住 3 晚", coords: [38.6431, 34.8289], kind: "base" },
    sunset: { label: "01", name: "Göreme Sunset Point", coords: [38.638, 34.8321], kind: "walk" },
    love: { label: "02", name: "Love Valley", coords: [38.6715, 34.8193], kind: "walk" },
    uchisar: { label: "03", name: "Uçhisar Castle", coords: [38.6307, 34.805], kind: "walk" },
    derinkuyu: { label: "04", name: "Derinkuyu 地下城", coords: [38.375, 34.734], kind: "drive" },
    ihlara: { label: "05", name: "Ihlara Valley", coords: [38.2554, 34.3011], kind: "drive" },
    antalya: { label: "住", name: "Antalya · 住 1 晚", coords: [36.8969, 30.7133], kind: "base" },
    kaleici: { label: "06", name: "Kaleiçi 老城", coords: [36.8841, 30.7041], kind: "walk" },
    phaselis: { label: "07", name: "Phaselis 古城海滩 · 可选停靠", coords: [36.5243, 30.5515], kind: "drive" },
    kas: { label: "住", name: "Kaş · 连住 2 晚", coords: [36.1996, 29.6413], kind: "base" },
    kekova: { label: "08", name: "Kekova 沉城船游", coords: [36.1789, 29.8735], kind: "sea" },
    kaputas: { label: "09", name: "Kaputaş Beach", coords: [36.2287, 29.4494], kind: "drive" },
    kalkan: { label: "10", name: "Kalkan 小镇", coords: [36.2651, 29.4137], kind: "drive" },
    butterfly: { label: "!", name: "Butterfly Valley 观景台 · 不走悬崖近路", coords: [36.4967, 29.1277], kind: "warning" },
    fethiye: { label: "住", name: "Fethiye · 连住 2 晚", coords: [36.6592, 29.1263], kind: "base" },
    oludeniz: { label: "11", name: "Ölüdeniz 滑翔伞落地区", coords: [36.5482, 29.115], kind: "sea" },
    babadag: { label: "12", name: "Babadağ 滑翔伞起飞山", coords: [36.5387, 29.1795], kind: "sea" }
  },
  days: [
    {
      id: "d1",
      short: "D1",
      date: "第 1 天",
      title: "中转进入卡帕多奇亚",
      summary: "İstanbul → Kayseri ASR / Nevşehir NAV → Göreme",
      pace: "移动日",
      points: ["istanbul", "asr", "goreme", "sunset"],
      routes: [
        { type: "flight", points: ["istanbul", "asr"], label: "境内转机 · 具体机场按航班反推" },
        { type: "transfer", points: ["asr", "goreme"], label: "机场接送 · ASR 至 Göreme 约 60–75 分钟" },
        { type: "walk", points: ["goreme", "sunset"], label: "若抵达不晚，傍晚看日落" }
      ],
      items: [
        "国际航班抵达土耳其后，直接衔接境内航班进入卡帕多奇亚。",
        "住宿固定在 Göreme，连住 3 晚，不在卡帕区域内搬酒店。",
        "若精神状态允许，傍晚步行去 Sunset Point；否则早点休息。"
      ],
      note: "路线设计先不绑定具体机场。Kayseri ASR 与 Nevşehir NAV 都可作为卡帕入口，订票时比较班次与接送总成本。"
    },
    {
      id: "d2",
      short: "D2",
      date: "第 2 天",
      title: "热气球首选日与经典峡谷",
      summary: "Balloon → Love Valley → Uçhisar",
      pace: "核心日",
      points: ["goreme", "love", "uchisar"],
      routes: [{ type: "walk", points: ["goreme", "love", "uchisar"], label: "峡谷轻徒步 · 视体力打车返回" }],
      items: [
        "日出前由热气球公司接送，优先在第一个可用清晨升空。",
        "早餐后休息，再走 Love Valley 至 Uçhisar 的轻量路线。",
        "下午留白：洞穴酒店、咖啡馆或补觉，不安排赶时间项目。"
      ],
      note: "热气球是必须项目，因此卡帕放在路线前段，并保留三个清晨。"
    },
    {
      id: "d3",
      short: "D3",
      date: "第 3 天",
      title: "天气备选一：地下城与 Ihlara",
      summary: "Göreme → Derinkuyu → Ihlara → Göreme",
      pace: "本地自驾",
      points: ["goreme", "derinkuyu", "ihlara"],
      routes: [{ type: "drive", points: ["goreme", "derinkuyu", "ihlara", "goreme"], label: "卡帕本地环线 · 可切换 Green Tour" }],
      items: [
        "若前一天因天气取消，今天清晨补飞热气球。",
        "一日租车去 Derinkuyu 地下城与 Ihlara Valley，选择适合体力的短线。",
        "驾照材料、报价或精神状态不合适时，直接改订小团 Green Tour。"
      ],
      note: "卡帕的一日自驾与海岸 D400 租车分开处理，避免不必要的跨区异地还车。"
    },
    {
      id: "d4",
      short: "D4",
      date: "第 4 天",
      title: "天气备选二：转入安塔利亚",
      summary: "Göreme → ASR / NAV → Antalya → Kaleiçi",
      pace: "转场日",
      points: ["goreme", "asr", "antalya", "kaleici"],
      routes: [
        { type: "transfer", points: ["goreme", "asr"], label: "机场接送 · 根据实际航班调整" },
        { type: "flight", points: ["asr", "antalya"], label: "优先境内飞机，不用白天长途开车" },
        { type: "walk", points: ["antalya", "kaleici"], label: "傍晚 Kaleiçi 老城散步" }
      ],
      items: [
        "前两天均因天气取消时，今天清晨是最后一个热气球备选。",
        "中午后转去 Antalya，避免把白天浪费在卡帕至海岸的长途驾驶。",
        "傍晚只逛 Kaleiçi 老城，住 1 晚作为 D400 起点。"
      ],
      note: "评论区对夜间大巴体验存在冲突。这里默认飞机优先，把体力留给海岸自驾。"
    },
    {
      id: "d5",
      short: "D5",
      date: "第 5 天",
      title: "D400 第一段：安塔利亚到 Kaş",
      summary: "Antalya → Phaselis（可选）→ Kaş",
      pace: "海岸自驾",
      points: ["antalya", "phaselis", "kas"],
      routes: [{ type: "drive", points: ["antalya", "phaselis", "kas"], label: "D400 海岸公路 · 沿途停靠会拉长用时" }],
      items: [
        "Antalya 取车，正式开始 D400 海岸自驾。",
        "只挑一个沿途停靠点：推荐 Phaselis 古城海滩；不要把所有景点塞进同一天。",
        "傍晚抵达 Kaş，连住 2 晚。"
      ],
      note: "导航时长不等于旅行用时。观景台、午餐与海滩停靠都会让这一天变长。"
    },
    {
      id: "d6",
      short: "D6",
      date: "第 6 天",
      title: "Kaş 慢游：沉城与海边",
      summary: "Kaş → Kekova → Kaş",
      pace: "松弛日",
      points: ["kas", "kekova"],
      routes: [{ type: "sea", points: ["kas", "kekova", "kas"], label: "Kekova 沉城船游 · 也可留在 Kaş 休息" }],
      items: [
        "优先安排 Kekova 沉城船游；不想出海时就在 Kaş 慢慢逛。",
        "保留午睡、咖啡馆和海边发呆时间。",
        "今天不换酒店，也不安排长途驾驶。"
      ],
      note: "评论区对 Kaş 的评价较稳定：小镇不大，但很适合闲散旅行。"
    },
    {
      id: "d7",
      short: "D7",
      date: "第 7 天",
      title: "D400 第二段：Kaş 到 Fethiye",
      summary: "Kaş → Kaputaş → Kalkan → Butterfly Valley → Fethiye",
      pace: "海岸自驾",
      points: ["kas", "kaputas", "kalkan", "butterfly", "fethiye"],
      routes: [{ type: "drive", points: ["kas", "kaputas", "kalkan", "butterfly", "fethiye"], label: "D400 主路 · 预留拍照与海滩时间" }],
      items: [
        "沿 D400 主路向西，停 Kaputaş Beach 与 Kalkan 小镇。",
        "Butterfly Valley 观景台适合短停拍照，不从观景台直接走悬崖近路。",
        "抵达 Fethiye 后连住 2 晚，完成海岸段异地还车。"
      ],
      note: "真实攻略特别提醒：新手司机从 Butterfly Valley 观景台出发时，返回主路走 D400，更稳妥。"
    },
    {
      id: "d8",
      short: "D8",
      date: "第 8 天",
      title: "滑翔伞首选日与 Ölüdeniz",
      summary: "Fethiye → Babadağ → Ölüdeniz",
      pace: "体验日",
      points: ["fethiye", "babadag", "oludeniz"],
      routes: [{ type: "sea", points: ["fethiye", "babadag", "oludeniz"], label: "滑翔伞接送 · Babadağ 起飞，Ölüdeniz 落地" }],
      items: [
        "把滑翔伞安排在抵达 Fethiye 后的第一个可用日。",
        "通常由公司安排上山接送；具体时段服从当天风况。",
        "下午走 Ölüdeniz 海滩或 Lycian Way 短线。"
      ],
      note: "滑翔伞受风况影响。和热气球一样，不要只留唯一一次机会。"
    },
    {
      id: "d9",
      short: "D9",
      date: "第 9 天",
      title: "滑翔伞备选与海边收尾",
      summary: "Fethiye / Ölüdeniz 自由安排",
      pace: "机动日",
      points: ["fethiye", "oludeniz"],
      routes: [{ type: "transfer", points: ["fethiye", "oludeniz"], label: "短途往返 · 按天气决定" }],
      items: [
        "前一天因风况取消时，今天补做滑翔伞。",
        "已经完成滑翔伞时，可选海滩、跳岛、Lycian Way 短徒步或完全休息。",
        "国际返程从第 10 天起另行安排，不挤占这九个游玩日。"
      ],
      note: "这是主动保留的弹性，不是浪费一天。天气良好时，它会变成最松弛的收尾。"
    }
  ],
  balloonSlots: [
    { date: "D2 · 清晨", label: "首选", detail: "抵达后已休息一晚", status: "preferred" },
    { date: "D3 · 清晨", label: "备选 1", detail: "可与地下城环线兼容", status: "backup" },
    { date: "D4 · 清晨", label: "备选 2", detail: "转场航班选中午后", status: "backup" }
  ],
  balloonOperators: [
    { name: "Royal Balloon", meta: "官网当前参考：Queen 最多 20 人，刷卡 €90 / 人；King 最多 12 人，刷卡 €120 / 人。", href: "https://royalballoon.com/Flights" },
    { name: "Butterfly Balloons", meta: "官网条款明确：因天气取消可全额退款。", href: "https://butterflyballoons.com/terms" },
    { name: "Voyager Balloons", meta: "列入比价短名单；付款前复核授权、篮筐人数、接送范围和退款条件。", href: "https://voyagerballoons.com/" }
  ],
  roadSpine: [
    { label: "起点", title: "Antalya", text: "住 1 晚。只承担海岸起点与 Kaleiçi 傍晚散步。", tone: "city" },
    { label: "D5", title: "Antalya → Kaş", text: "D400 第一段。只挑一个古迹或海滩停靠，给沿途观景留余量。", tone: "drive" },
    { label: "D6", title: "Kaş", text: "连住 2 晚。Kekova 船游或镇内慢游，不搬行李。", tone: "rest" },
    { label: "D7", title: "Kaş → Fethiye", text: "D400 第二段。Kaputaş、Kalkan 与 Butterfly Valley 观景台。", tone: "drive" },
    { label: "终点", title: "Fethiye", text: "连住 2 晚。滑翔伞首选日与天气备选日都保留。", tone: "sea" }
  ],
  roadWarnings: [
    "Butterfly Valley 观景台之后不要走地图推荐的悬崖近路；返回主路并继续 D400。",
    "D400 的导航时间只适合判断量级，不能当作当天完成时间。",
    "海岸段只租 Antalya → Fethiye 三天，卡帕租车或 Green Tour 单独处理。"
  ],
  paraglidingSlots: [
    { date: "D8", label: "首选日", detail: "Babadağ 起飞，Ölüdeniz 落地；上午优先。" },
    { date: "D9", label: "天气备选", detail: "风况不合适时顺延；完成后变成自由日。" }
  ],
  budgetModes: {
    value: {
      label: "性价比档",
      total: "£1,850–£3,300",
      caption: "两人 · 9 个游玩日 · 不含国际往返与购物",
      rows: [
        { name: "土耳其境内转场", value: "£160–£360", tag: "估算", detail: "İstanbul → 卡帕 → Antalya" },
        { name: "住宿", value: "£560–£960", tag: "估算", detail: "Göreme 3 晚 + Antalya 1 晚 + Kaş 2 晚 + Fethiye 2 晚" },
        { name: "D400 三日租车", value: "£220–£520", tag: "估算", detail: "含异地还车、保险、燃油余量" },
        { name: "卡帕一日租车或 Green Tour", value: "£45–£130", tag: "估算", detail: "二选一" },
        { name: "热气球", value: "£150–£240", tag: "官网参考", detail: "两人；另核对运营商实时欧元价" },
        { name: "滑翔伞", value: "£170–£340", tag: "估算", detail: "两人；按运营商实时询价" },
        { name: "船游、门票与本地交通", value: "£170–£360", tag: "估算", detail: "Kekova、机场接送与景点门票" },
        { name: "餐饮与余量", value: "£375–£680", tag: "估算", detail: "按轻松用餐节奏预留" }
      ]
    },
    comfort: {
      label: "舒适档",
      total: "£3,050–£5,100",
      caption: "两人 · 9 个游玩日 · 更好的住宿、小篮筐与交通余量",
      rows: [
        { name: "土耳其境内转场", value: "£240–£520", tag: "估算", detail: "优先更友好的班次与行李额" },
        { name: "住宿", value: "£980–£1,650", tag: "估算", detail: "升级洞穴房、海景房与早餐" },
        { name: "D400 三日租车", value: "£360–£720", tag: "估算", detail: "更完整保险与更舒适车型" },
        { name: "卡帕一日租车或 Green Tour", value: "£90–£190", tag: "估算", detail: "允许私享或精品小团" },
        { name: "热气球", value: "£190–£320", tag: "官网参考", detail: "优先更小篮筐" },
        { name: "滑翔伞", value: "£240–£420", tag: "估算", detail: "两人；为更合适的时段留余量" },
        { name: "船游、门票与本地交通", value: "£280–£520", tag: "估算", detail: "更灵活的接送与船游选择" },
        { name: "餐饮与余量", value: "£670–£1,060", tag: "估算", detail: "更宽松的体验预算" }
      ]
    }
  },
  bookingChecklist: [
    { when: "先定结构", item: "把卡帕放在路线前段", detail: "三个日出窗口优先于具体航班；国际往返最后反推。" },
    { when: "查境内交通", item: "卡帕至 Antalya 优先飞机", detail: "航班不是每天都有，先核对日期，再补其他细节。" },
    { when: "住宿", item: "Göreme 3 晚、Kaş 2 晚、Fethiye 2 晚", detail: "减少搬行李，把余量留给天气相关活动。" },
    { when: "租车", item: "海岸段只租 Antalya → Fethiye", detail: "比较异地还车、保险、驾照材料与取还车营业时间。" },
    { when: "活动", item: "热气球与滑翔伞都留备选", detail: "确认授权、退款、改期、接送区域和实时天气规则。" }
  ],
  signals: [
    {
      type: "共识",
      title: "热气球至少留三个清晨",
      text: "评论区有人在卡帕住 3 天，第 2 天才看到热气球；也有人明确建议格雷梅多留机动时间。"
    },
    {
      type: "共识",
      title: "D400 拆成两天",
      text: "导航时间不会包含观景台、海滩和小镇停靠。Antalya → Kaş 与 Kaş → Fethiye 分开走更从容。"
    },
    {
      type: "共识",
      title: "Kaş 值得住两晚",
      text: "多位评论者更喜欢 Kaş 的小镇节奏，并建议为 D400 与 Kaş 留出更完整的时间。"
    },
    {
      type: "冲突",
      title: "伊斯坦布尔留几天",
      text: "有人认为 1 天足够，也有人觉得 3 天刚好。本路线按活动优先处理：只中转，不占九个游玩日。"
    },
    {
      type: "冲突",
      title: "夜间大巴是否值得",
      text: "有人认为省时间，有人反馈睡不好。这里默认境内飞机，避免消耗第二天体力。"
    },
    {
      type: "取舍",
      title: "西部伊兹密尔线删除",
      text: "评论区反复指出 Çeşme、Alaçatı 与 İzmir 会增加绕路。九天版把时间留给卡帕、D400 与滑翔伞。"
    }
  ],
  sources: [
    { tag: "Official", label: "SHGM：商业热气球授权要求", href: "https://web.shgm.gov.tr/en/s/80-balloon-operators" },
    { tag: "Official", label: "Royal Balloon FAQ", href: "https://royalballoon.com/Faq/" },
    { tag: "Official", label: "Royal Balloon 航班与篮筐参考", href: "https://royalballoon.com/Flights" },
    { tag: "Official", label: "Butterfly Balloons 退款条款", href: "https://butterflyballoons.com/terms" },
    { tag: "XHS", label: "小红书：10 天路线讨论与已抓取评论", href: "https://www.xiaohongshu.com/explore/69f8cddc000000001a034cb2" },
    { tag: "XHS", label: "小红书：不当特种兵版路线", href: "https://www.xiaohongshu.com/explore/69ff0ce60000000023016677" },
    { tag: "XHS", label: "小红书：懒人摆烂 D400 + 卡帕攻略", href: "https://www.xiaohongshu.com/explore/6a00207a0000000006022fc5" },
    { tag: "XHS", label: "小红书：D400 盘山道路避坑", href: "https://www.xiaohongshu.com/explore/69623bb8000000001a01f4ca" }
  ]
};
