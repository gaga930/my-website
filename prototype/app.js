const DETAIL = [
  { region: "華南", line: "產品線 A", amount: 8620, margin: 0.224 },
  { region: "華南", line: "產品線 B", amount: 3140, margin: 0.162 },
  { region: "華東", line: "產品線 A", amount: 7340, margin: 0.21 },
  { region: "華東", line: "產品線 C", amount: 2890, margin: 0.194 },
  { region: "華北", line: "產品線 A", amount: 6510, margin: 0.231 },
  { region: "華北", line: "產品線 B", amount: 1980, margin: 0.18 },
  { region: "西南", line: "產品線 A", amount: 4120, margin: 0.205 },
  { region: "海外", line: "產品線 A", amount: 3600, margin: 0.24 },
];

const SUPPLIERS = [
  { name: "嶺東電子", amount: 18400, penalty: false, contract: "框架合約 2026", clause: "交貨：訂單確認後 14 日。付款：月結 60 天。延遲交貨罰則：未載明。" },
  { name: "澄海材料", amount: 12100, penalty: false, contract: "供貨合約", clause: "交貨：以採購單交期為準。品質依進料檢驗。延遲罰則：未載明。" },
  { name: "遠浦元件", amount: 9600, penalty: true, contract: "品質協議＋主約", clause: "延遲超過 5 日，按日千分之三計罰，上限 10%。" },
  { name: "新灣塑膠", amount: 7400, penalty: false, contract: "年度報價確認信", clause: "只載價格與交期，未見延遲交貨罰則。" },
  { name: "內灣包材", amount: 5100, penalty: false, contract: "採購條件書", clause: "交期延遲的違約責任：未載明。" },
  { name: "南嶺模具", amount: 4300, penalty: false, contract: "模具開發合約", clause: "驗收條款完整，延遲交貨罰則未載明。" },
];

const QUOTES = [
  { vendor: "澄海材料", price: 11.8, note: "低於行情" },
  { vendor: "市場行情", price: 12.1, note: "外部報價單轉入" },
  { vendor: "嶺東電子", price: 12.4, note: "接近行情" },
  { vendor: "外港合金", price: 13.0, note: "偏高" },
];

const TOOLS = [
  { id: "orders.query", name: "訂單明細查詢", kind: "API / MCP" },
  { id: "ar.aging", name: "應收帳齡寬表", kind: "API / MCP" },
  { id: "inventory.snapshot", name: "庫存快照", kind: "API / MCP" },
  { id: "customer.profile", name: "客戶主檔（預設脫敏）", kind: "Skill" },
];

const CUSTOMERS = [
  {
    id: "華南機電",
    segment: "交期敏感",
    grade: "A",
    delay: "14%",
    revenue: "6,400 萬",
    rush: "38%",
    complaints: "2 件，皆與交期有關",
    advice: "提高安全庫存並本週拜訪",
    points: [
      "產品線 B 對該客戶的安全庫存由 7 天調為 12 天。",
      "本週安排製程工程師拜訪，說明 ECN-77 預計何時解除。",
    ],
  },
  {
    id: "澄海精密",
    segment: "穩健履約",
    grade: "B",
    delay: "3%",
    revenue: "2,150 萬",
    rush: "8%",
    complaints: "0 件",
    advice: "維持現況",
    points: ["交期與客訴穩定，維持現有庫存與拜訪節奏即可。"],
  },
  {
    id: "北灣金屬",
    segment: "流失預警",
    grade: "C",
    delay: "9%",
    revenue: "1,280 萬",
    rush: "4%",
    complaints: "1 件，與帳款爭議有關",
    advice: "先收緊信用額度",
    points: [
      "付款天期已由 45 天拉長至 78 天，近 90 天新增 1 則訴訟訊號。",
      "建議信用額度由 800 萬調為 400 萬，並暫停新的長帳期出貨。",
    ],
  },
  {
    id: "內嶺機電",
    segment: "交期敏感",
    grade: "B",
    delay: "11%",
    revenue: "1,760 萬",
    rush: "22%",
    complaints: "1 件",
    advice: "先回覆可承諾交期",
    points: ["先給出可承諾交期，避免客戶以急單補洞。"],
  },
];

const SEGMENTS = [
  { id: "穩健履約", count: 42 },
  { id: "交期敏感", count: 11 },
  { id: "流失預警", count: 4 },
];

const CASES = [
  {
    id: "l1-health",
    level: "L1",
    levelName: "可信基石與標準供給",
    short: "數據體檢與市集訂閱",
    title: "凌晨自動數據體檢 ＋ 資產市集自助訂閱",
    outcome: "避免早會看錯數字，分析師跨部門要數由數天縮短為自助即時取得。",
    steps: ["同步完成自動體檢", "異常攔截派單修復", "市集訂閱每日派發"],
    cues: [
      "今晨 ERP 訂單同步已結束。先看體檢，不要帶著落差進早會。",
      "筆數與毛利口徑在這裡被攔截，並派成早會前要回的修復單。",
      "同一套資產目錄讓財會分析師自己訂閱帳齡寬表，不用再等數天。",
    ],
    role: "數據值班 · 夜班／財會分析師 周宜安",
    product: "數據體檢台",
  },
  {
    id: "l1-mcp",
    level: "L1",
    levelName: "可信基石與標準供給",
    short: "MCP 與脫敏測試集",
    title: "MCP 工具市集 ＋ Pre-production 脫敏測試集",
    outcome: "應用與 AI Agent 用標準契約開發，測試階段零機敏資料外洩。",
    steps: ["掛載標準 API／MCP", "載入擬真脫敏樣本", "安全完成開發壓測"],
    cues: [
      "新儀表板或內部 Agent 直接掛中台契約，不必再各自寫 SQL 找表。",
      "測試集保留分布特徵，但客戶名稱、統編與底價已遮蔽。",
      "壓測通過後才能進開發環境；機敏欄位命中必須是 0。",
    ],
    role: "研發 · 陳研（Cursor 開發工作階段）",
    product: "工具市集",
  },
  {
    id: "l2-war",
    level: "L2",
    levelName: "全域透明與自助分析",
    short: "戰情室與試算表",
    title: "集團統一戰情室 ＋ 試算表直連明細",
    outcome: "告別匯出 CSV 撞上限與人工對帳，月結和經營檢討看同一套數字。",
    steps: ["數倉統一指標口徑", "戰情室即時監控", "試算表直連樞紐分析"],
    cues: [
      "營收、接單、良率、毛利先定成一套口徑，戰情室和試算表都讀這裡。",
      "高階主管看的營收，就是明細加總，不再各單位各算一版。",
      "財務直接在試算表樞紐。畫面背後是 1,248 萬筆明細，沒有匯出 CSV。",
    ],
    role: "總經理視角／財務企劃",
    product: "集團戰情室",
  },
  {
    id: "l2-contract",
    level: "L2",
    levelName: "全域透明與自助分析",
    short: "合約報價聯查",
    title: "合約、報價單與採購數據自動聯查",
    outcome: "數分鐘完成過去要花數週的法務採購盤點，議價前補上罰則缺口。",
    steps: ["自動解析合約／報價", "關聯 ERP 採購金額", "一鍵鎖定風險供應商"],
    cues: [
      "PDF 合約和外部報價單先被解析成可查的條款，不再靠人工翻文件。",
      "條款對上今年採購額，才知道哪一份缺口值得優先補。",
      "查的是：採購額高、但合約沒寫延遲交貨罰則。點一家看抽出來的原文。",
    ],
    role: "採購主管",
    product: "採購暗數據工作台",
  },
  {
    id: "l3-alert",
    level: "L3",
    levelName: "主動診斷、預警與客戶洞察",
    short: "預警、問數與瓶頸",
    title: "RLS 動態預警 ＋ 對話歸因 ＋ 單據瓶頸",
    outcome: "幾分鐘定位異常：工程變更 ECN-77 審批已停 3 天，不必層層開會。",
    steps: ["RLS 精準推播異常", "對話問數多維歸因", "單據對齊揪出卡關"],
    cues: [
      "警戒線依季節校準。這則只推給華南區主管，其他區域的異常他看不到。",
      "用口語追問即可。建議問：為什麼低、是哪條產品線、卡在哪張單。",
      "報價、訂單、工單、出貨用同一組主鍵串起來，卡點在工單的工程變更。",
    ],
    role: "華南區主管 · 王啟明（僅華南權限）",
    product: "經營預警",
  },
  {
    id: "l3-customer",
    level: "L3",
    levelName: "主動診斷、預警與客戶洞察",
    short: "客戶畫像與建議",
    title: "客戶 360° 畫像分群與主動經營建議",
    outcome: "在客戶轉單前先補安全庫存、安排技術拜訪，守住高價值營收。",
    steps: ["多維行為自動分群", "識別交期與客訴痛點", "推送庫存與拜訪建議"],
    cues: [
      "母體 57 家已分群。原型放 4 家代表，方便現場點選。",
      "華南機電是 A 級，交期延遲率由 6% 升到 14%，急單比例偏高。",
      "建議寫成可派工的動作：安全庫存 7 天改 12 天，本週工程師拜訪。",
    ],
    role: "業務主管",
    product: "客戶 360",
  },
  {
    id: "l4-price",
    level: "L4",
    levelName: "預測模擬與執行閉環",
    short: "定價試算與缺料回寫",
    title: "動態定價毛利試算 ＋ 缺料排程回寫",
    outcome: "決策到系統生效從數天壓到分鐘級，毛利和交期承諾一起被守住。",
    steps: ["調整策略即時試算", "比較損益線上核准", "自動回寫 ERP 與排期"],
    cues: [
      "促銷折讓一拉，營收、毛利、庫存週數一起動。預設停在簡報裡的 5%。",
      "先看基準和試算的差額，再核准。折讓為 0 時不會回寫。",
      "另一條閉環：關鍵料 IC-440 缺貨，估出延遲天數和違約金後回寫排期。",
    ],
    role: "業務主管／生管",
    product: "決策閉環",
  },
  {
    id: "l4-risk",
    level: "L4",
    levelName: "預測模擬與執行閉環",
    short: "商機分流與呆帳",
    title: "商機等級分流 ＋ 呆帳風險提前 60 天",
    outcome: "資深業務時間花在高贏單，財務在逾期發生前先調降信用額度。",
    steps: ["模型預測等級／風險", "生成分流與授信策略", "提前介入提升轉化"],
    cues: [
      "新商機一建檔就評等；北灣金屬則是付款行為變長，還沒逾期。",
      "策略是具體的：誰接、報價底線、額度從 800 萬調到 400 萬。",
      "按下去才算介入。兩張單會分別進業務任務和財務長的授信佇列。",
    ],
    role: "業務營運／財務",
    product: "商機與授信",
  },
  {
    id: "l5-brief",
    level: "L5",
    levelName: "AI 自主運營",
    short: "晨間簡報與自動調度",
    title: "每日 3 分鐘決策簡報 ＋ 授權內自動調度",
    outcome: "高階主管掌握全域脈動；常規作業零人工，而且每一筆都留有審計軌跡。",
    steps: ["全域掃描濃縮簡報", "授權內自動調度執行", "全程留存審計軌跡"],
    cues: [
      "上班前的三分鐘：交付、供應、現金、商機。只把需要拍板的留在最下面。",
      "補貨、小單改期、交期通知都在授權額度內，Agent 已做完。補貨可以撤回。",
      "誰在幾點寫了哪個系統，都在軌跡裡。撤回也會留下一筆。",
    ],
    role: "總經理",
    product: "營運 Agent",
  },
  {
    id: "l5-hitl",
    level: "L5",
    levelName: "AI 自主運營",
    short: "例外方案與拍板",
    title: "重大例外三方案 ＋ 人類在環拍板",
    outcome: "AI 先算完毛利、交期與成本，人類拍板後才分派到各系統。",
    steps: ["偵測重大策略例外", "AI 產出三套損益方案", "人類拍板自動分派"],
    cues: [
      "華南機電的急單超過自動調度上限，系統停下來等人類，不自己做。",
      "三套方案都帶毛利、交期、額外成本與風險。先選一套再核准。",
      "核准後才寫入 ERP、MES 並通知客戶。換方案要先重置此案例。",
    ],
    role: "營運長",
    product: "例外拍板",
  },
];

function freshLocals() {
  return {
    "l1-health": { ticketSent: false, repaired: false, subscribed: false },
    "l1-mcp": { mounted: false, tested: false, tool: "orders.query" },
    "l2-war": { region: "全部" },
    "l2-contract": { query: "risk", supplier: "嶺東電子" },
    "l3-alert": { messages: [] },
    "l3-customer": { segment: "全部", customer: "華南機電", tasks: [] },
    "l4-price": { discount: 5, pricingApproved: false, scheduleUpdated: false },
    "l4-risk": { routed: false, creditSent: false },
    "l5-brief": { recalled: false },
    "l5-hitl": { plan: null, approved: false },
  };
}

const state = {
  caseId: "l1-health",
  step: 0,
  locals: freshLocals(),
};

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function pct(value) {
  return `${(value * 100).toFixed(1)}%`;
}

function wan(value) {
  return `${Math.round(value).toLocaleString("zh-Hant")}`;
}

function yiFromWan(value) {
  return `${(value / 10000).toFixed(2)} 億`;
}

function portfolio() {
  const amount = DETAIL.reduce((sum, row) => sum + row.amount, 0);
  const gp = DETAIL.reduce((sum, row) => sum + row.amount * row.margin, 0);
  return { amount, gp, margin: gp / amount };
}

function priceModel(discount) {
  const baseRevenue = 24800;
  const baseMargin = portfolio().margin;
  const cogs = baseRevenue * (1 - baseMargin);
  const newRevenue = baseRevenue * (1 - discount / 100);
  const newMargin = (newRevenue - cogs) / newRevenue;
  const inventoryWeeks = Math.max(2.4, 4.2 - discount * 0.12);
  return {
    discount,
    baseRevenue,
    newRevenue,
    baseMargin,
    newMargin,
    cogs,
    inventoryWeeks,
    delta: newRevenue - baseRevenue,
    baseGp: baseRevenue - cogs,
    newGp: newRevenue - cogs,
  };
}

function current() {
  return CASES.find((item) => item.id === state.caseId);
}

function getLocal() {
  return state.locals[state.caseId];
}

function caseNo(item) {
  return CASES.filter((row) => row.level === item.level).findIndex((row) => row.id === item.id) + 1;
}

function tag(tone, text) {
  return `<span class="tag tag--${tone}">${esc(text)}</span>`;
}

function banner(tone, text) {
  return `<p class="banner banner--${tone}">${esc(text)}</p>`;
}

function table(columns, rows) {
  const head = columns.map((col) => `<th class="${col.num ? "num" : ""}">${esc(col.label)}</th>`).join("");
  const body = rows.map((row) => {
    const attrs = [
      row.action ? ` data-action="${esc(row.action)}"` : "",
      row.id ? ` data-id="${esc(row.id)}"` : "",
      row.active ? ` class="is-active"` : "",
    ].join("");
    const cells = columns.map((col) => {
      const value = row[col.key];
      return `<td class="${col.num ? "num" : ""}">${col.html ? value : esc(value)}</td>`;
    }).join("");
    return `<tr${attrs}>${cells}</tr>`;
  }).join("");
  return `<div class="data-wrap"><table class="data"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function productShell(item, body) {
  return `<section class="product">
    <div class="product__bar">
      <div>
        <p class="eyebrow">${esc(item.product)}</p>
        <h2>${esc(item.steps[state.step])}</h2>
      </div>
      <div class="who"><span>${esc(item.role)}</span><span class="demo-pill">演示數據</span></div>
    </div>
    <div class="product__body">${body}</div>
  </section>`;
}

function ensureAlertThread() {
  const local = state.locals["l3-alert"];
  if (local.messages.length === 0) {
    local.messages.push({
      from: "agent",
      text: "王主管，華南區本週出貨 1,840 萬，低於季節閾值 2,150 萬。其他區域的異常已依權限隱藏。要我拆原因嗎？",
    });
  }
}

function answerFor(question) {
  const text = question.toLowerCase();
  if (/單|卡|工單|ecn|瓶頸/.test(text)) {
    return "串起同一客戶、同一產品的單據後，卡點在工單，不在出貨。\n報價 Q-2091 已完成 → 訂單 SO-8831 已成立 → 工單 WO-4410 停在工程變更 ECN-77，已 3 天 → 出貨單尚未開立。\n產品線 B 的缺口因此出不來。";
  }
  if (/產品|產品線|哪一|b/.test(text)) {
    return "缺口 310 萬裡，產品線 B 占 254 萬（82%），其餘產品線 56 萬。\n產品線 B 的落差集中在華南機電。建議接著問「卡在哪張單」。";
  }
  return "本週華南出貨 1,840 萬，季節基準 2,150 萬，缺口 310 萬。\n閾值不是固定數字，是用過去三年同週出貨校準後的警戒線。\n你的權限只能看到華南。要繼續拆產品線，直接問「是哪一條產品線」。";
}

function plans() {
  const base = portfolio().margin;
  return [
    { id: "A", name: "跨廠調撥", dpt: -1.2, date: "12/18，可守住客戶要求", cost: "40 萬", risk: "華東產能連續 7 天吃緊", base },
    { id: "B", name: "本廠加班趕工", dpt: -0.4, date: "12/20，較要求晚 2 天", cost: "18 萬", risk: "夜班負荷與良率波動", base },
    { id: "C", name: "婉拒並改期", dpt: 0, date: "12/28", cost: "0", risk: "A 級客戶可能轉單", base },
  ];
}

function planDispatch(id) {
  const map = {
    A: ["ERP 新增插單 SO-9108，交期 12/18。", "MES 建立華東支援工單 WO-5520。", "物流任務已派出。", "已通知業務與華南機電：交期可守。"],
    B: ["ERP 新增插單 SO-9108，交期改 12/20。", "MES 加開兩班，工單 WO-5521。", "已通知業務向客戶說明晚 2 天。"],
    C: ["不開插單。", "CRM 寫入替代交期 12/28 的提案。", "已通知業務於今日回覆華南機電。"],
  };
  return map[id];
}

function pivot(region) {
  const source = DETAIL.filter((row) => region === "全部" || row.region === region);
  const map = new Map();
  source.forEach((row) => {
    const currentRow = map.get(row.line) || { line: row.line, amount: 0, gp: 0 };
    currentRow.amount += row.amount;
    currentRow.gp += row.amount * row.margin;
    map.set(row.line, currentRow);
  });
  const rows = [...map.values()].map((row) => ({ ...row, margin: row.gp / row.amount }));
  const amount = rows.reduce((sum, row) => sum + row.amount, 0);
  const gp = rows.reduce((sum, row) => sum + row.gp, 0);
  return { rows, amount, margin: amount ? gp / amount : 0 };
}

function regionBars() {
  const map = new Map();
  DETAIL.forEach((row) => map.set(row.region, (map.get(row.region) || 0) + row.amount));
  const rows = [...map.entries()];
  const max = Math.max(...rows.map((row) => row[1]));
  return rows.map(([name, amount]) => {
    const width = Math.max(6, Math.round((amount / max) * 100));
    return `<div class="bar-row"><span>${esc(name)}</span><span class="bar-row__track"><span class="bar-row__fill" style="width:${width}%"></span></span><span class="bar-row__val">${wan(amount)} 萬</span></div>`;
  }).join("");
}

function screenL1Check() {
  const local = getLocal();
  const margin = pct(portfolio().margin);
  const rows = local.repaired
    ? [
      ["ok", "訂單筆數", "ERP 12,480 · 貼源 12,480", "0"],
      ["ok", "毛利率口徑", `報表 ${margin} · 標準未稅口徑 ${margin}`, "一致"],
      ["ok", "客戶主檔完整率", "必填欄位 99.8%，其餘為選填地址", "通過"],
      ["ok", "料號對照", "來源料號 100% 對到標準料號", "通過"],
    ]
    : [
      ["bad", "訂單筆數", "ERP 12,480 · 貼源 12,463", "−17"],
      ["bad", "毛利率口徑", `報表 18.4% · 標準未稅口徑 ${margin}`, "不一致"],
      ["ok", "客戶主檔完整率", "必填欄位 99.8%，其餘為選填地址", "通過"],
      ["ok", "料號完整對照", "來源料號 100% 對到標準料號", "通過"],
    ];
  const list = rows.map(([tone, title, note, delta]) => `<li class="check check--${tone}"><div><strong>${esc(title)}</strong><p>${esc(note)}</p></div><b>${esc(delta)}</b></li>`).join("");
  const status = local.repaired
    ? banner("ok", "04:02 複檢通過。早會可以使用這版數字。")
    : banner("warn", "02:14 批次 ERP_ORDER_SYNC 完成。2 項未過，其餘 12 項通過。");
  return `${status}<p class="hint">批次日 2026/12/09。未通過的項目不會進戰情室。</p><ul class="checks">${list}</ul><div class="btns"><button type="button" class="btn btn--primary" data-action="ticket" ${local.ticketSent ? "disabled" : ""}>${local.ticketSent ? "已派單 DG-20261209-014" : "派單修復"}</button></div>`;
}

function screenL1Ticket() {
  const local = getLocal();
  const sent = local.ticketSent || local.repaired;
  return `<div class="split"><article class="panel"><h3>修復單 ${sent ? "DG-20261209-014" : "尚未派出"}</h3>
    <dl class="meta"><dt>對象</dt><dd>訂單同步落差 17 筆；毛利口徑混入含稅</dd><dt>負責人</dt><dd>林可恩 · 數據工程</dd><dt>時限</dt><dd>今日早會前</dd><dt>狀態</dt><dd>${local.repaired ? "已複檢通過" : sent ? "已派單，待修復" : "待派單"}</dd></dl>
    <div class="btns" style="margin-top:.8rem"><button type="button" class="btn btn--primary" data-action="ticket" ${sent ? "disabled" : ""}>派給林可恩</button><button type="button" class="btn btn--good" data-action="repair" ${local.repaired ? "disabled" : ""}>${local.repaired ? "複檢已通過" : "模擬修復並複檢"}</button></div>
  </article><article class="panel"><h3>修復會改什麼</h3><p class="hint">補回 17 筆漏同步訂單，並把毛利報表改回未稅標準口徑（${pct(portfolio().margin)}）。通過前，戰情室仍停在上一版乾淨數字。</p></article></div>`;
}

function screenL1Market() {
  const local = getLocal();
  const done = local.subscribed
    ? banner("ok", "周宜安已訂閱。明日 07:30 起每日派發，今日份會補發到分析工作區。")
    : banner("info", "定義、擁有者、更新時間都在目錄上，訂閱前看得到口徑。");
  return `${done}<div class="split"><article class="panel"><h3>月度應收帳齡寬表</h3><dl class="meta"><dt>定義</dt><dd>以客戶為粒度，呈現未逾期、1–30、31–60、61–90、90 天以上應收餘額。</dd><dt>口徑</dt><dd>未稅、集團會計口徑，與財會月結同一套。</dd><dt>擁有者</dt><dd>財會共享服務</dd><dt>更新</dt><dd>每日 06:40</dd></dl></article>
    <article class="panel"><h3>數據市集</h3><dl class="meta"><dt>訂閱者</dt><dd>周宜安 · 財會分析</dd><dt>派發</dt><dd>每日 07:30</dd><dt>格式</dt><dd>寬表，直接進分析工作區</dd><dt>等待</dt><dd>${local.subscribed ? "已改為自助取得" : "過去跨部門要數約 2–4 天"}</dd></dl>
    <div class="btns" style="margin-top:.8rem"><button type="button" class="btn btn--primary" data-action="subscribe" ${local.subscribed ? "disabled" : ""}>${local.subscribed ? "已訂閱" : "訂閱並每日派發"}</button></div></article></div>`;
}

function screenMcpMount() {
  const local = getLocal();
  const tools = TOOLS.map((tool) => `<button type="button" class="btn ${tool.id === local.tool ? "is-on" : ""}" data-action="pick-tool" data-id="${esc(tool.id)}">${esc(tool.name)}<br><small>${esc(tool.kind)}</small></button>`).join("");
  const snippet = `{
  "mcpServers": {
    "enterprise-data": {
      "url": "https://data.example.internal/mcp",
      "tools": ["${local.tool}", "skill.metric.define"]
    }
  }
}`;
  const mounted = local.mounted
    ? `<p class="hint">已掛到這個開發工作階段。契約來自工具市集，不是專案裡手寫的 SQL。</p><pre class="code">${esc(snippet)}</pre>`
    : `<p class="hint">選一個工具後掛載。掛上之後，下一步才能載入對應的脫敏樣本。</p>`;
  return `<div class="btns">${tools}</div>${mounted}<div class="btns"><button type="button" class="btn btn--primary" data-action="mount">${local.mounted ? "已掛載，可重掛目前工具" : "掛載到開發工作階段"}</button></div>`;
}

function screenMcpSample() {
  const rows = [
    ["澄海精密", "客戶-C17"],
    ["統編 88991234", "統編 ********"],
    ["底價 86.0 元", "金額區間 80–100 萬"],
    ["0912-000-184", "09**-***-***"],
  ];
  const dist = [["電子組裝", 42], ["機械加工", 27], ["其他", 31]].map(([name, value]) => `<div class="dist__row"><span>${esc(name)}</span><span class="dist__track"><span class="dist__fill" style="width:${value}%"></span></span><b>${value}</b></div>`).join("");
  return `<div class="mask"><article class="panel"><h3>正式欄位 ${tag("bad", "不可帶出")}</h3>${table([{ key: "raw", label: "原始值（虛構）" }], rows.map((row) => ({ raw: row[0] })))}</article>
    <article class="panel"><h3>脫敏樣本 ${tag("ok", "可進測試")}</h3>${table([{ key: "masked", label: "提供給開發與壓測" }], rows.map((row) => ({ masked: row[1] })))}</article></div>
    <div class="split"><article class="panel"><h3>正式環境分布</h3><div class="dist">${dist}</div></article><article class="panel"><h3>脫敏樣本分布</h3><div class="dist">${dist}</div><p class="hint">比例相同，所以測試看得出真實輪廓；姓名、統編、電話、底價已替換。</p></article></div>`;
}

function screenMcpTest() {
  const local = getLocal();
  const result = local.tested
    ? banner("ok", `壓測完成：1,240 列、耗時 38 秒、工具 ${local.tool}。電話、統編、底價規則命中 0。`)
    : banner("info", "壓測只打預生產的脫敏集，不會碰正式庫。");
  return `${result}<article class="panel"><h3>這次會檢查</h3><ul class="checks"><li class="check"><div><strong>樣本</strong><p>Pre-production 脫敏集，1,240 列</p></div>${tag("info", "擬真")}</li><li class="check"><div><strong>工具</strong><p>${esc(local.tool)}</p></div>${local.mounted ? tag("ok", "已掛載") : tag("warn", "尚未掛載")}</li><li class="check"><div><strong>機敏規則</strong><p>姓名、統編、電話、底價</p></div>${local.tested ? tag("ok", "命中 0") : tag("muted", "待跑")}</li></ul>
    <div class="btns" style="margin-top:.8rem"><button type="button" class="btn btn--primary" data-action="test" ${local.mounted ? "" : "disabled"}>${local.tested ? "再跑一次" : "執行壓測"}</button>${local.mounted ? "" : `<button type="button" class="btn" data-action="goto" data-step="0">先去掛載</button>`}</div></article>`;
}

function screenDictionary() {
  const margin = pct(portfolio().margin);
  return banner("info", "這四個定義是唯一口徑。戰情室和試算表都不准另做一版。") + table(
    [{ key: "metric", label: "指標" }, { key: "rule", label: "口徑" }, { key: "owner", label: "擁有者" }],
    [
      { metric: "營收", rule: "未稅、出貨認列、集團合併", owner: "財會" },
      { metric: "接單", rule: "未稅、訂單成立日、不含取消", owner: "業管" },
      { metric: "良率", rule: "一次交驗合格數／投入數，含外包", owner: "品保" },
      { metric: "毛利", rule: `（營收－銷貨成本）／營收，未稅。本月明細加權 ${margin}`, owner: "財會" },
    ],
  );
}

function screenWarroom() {
  const book = portfolio();
  return `<div class="kpis"><article class="kpi"><p class="kpi__label">本月營收</p><p class="kpi__value">${yiFromWan(book.amount)}</p><p class="kpi__note">較上月 3.60 億 ＋6.1%</p></article>
    <article class="kpi"><p class="kpi__label">本月接單</p><p class="kpi__value">4.15 億</p><p class="kpi__note">未稅、不含取消</p></article>
    <article class="kpi"><p class="kpi__label">綜合良率</p><p class="kpi__value">97.4%</p><p class="kpi__note">目標 97.0%</p></article>
    <article class="kpi kpi--ok"><p class="kpi__label">加權毛利</p><p class="kpi__value">${pct(book.margin)}</p><p class="kpi__note">與明細加總一致</p></article></div>
    <article class="panel"><h3>各區營收（萬元）</h3><div class="bars">${regionBars()}</div><p class="hint">合計 ${wan(book.amount)} 萬，等於試算表樞紐合計。</p></article>`;
}

function screenSheet() {
  const local = getLocal();
  const data = pivot(local.region);
  const options = ["全部", "華南", "華東", "華北", "西南", "海外"].map((region) => `<option ${region === local.region ? "selected" : ""}>${esc(region)}</option>`).join("");
  const rows = data.rows.map((row) => ({
    line: row.line,
    amount: wan(row.amount),
    margin: pct(row.margin),
  }));
  rows.push({ line: "合計", amount: wan(data.amount), margin: pct(data.margin) });
  return `<div class="btns"><label>區域 <select data-action="region">${options}</select></label><span class="hint">${local.region === "全部" ? "直連明細 12,480,220 筆，此表是樞紐，不是匯出檔。" : "已套用區域篩選，仍是直連結果。"}</span></div>
    <div class="sheet">${table([{ key: "line", label: "產品線" }, { key: "amount", label: "銷售額（萬元）", num: true }, { key: "margin", label: "毛利率", num: true }], rows)}</div>`;
}

function screenParsed() {
  return banner("info", "五份文件已解析。合約進條款，報價單進價格，準備和 ERP 採購額對上。") + table(
    [{ key: "name", label: "文件" }, { key: "type", label: "類型" }, { key: "status", label: "狀態", html: true }],
    [
      { name: "嶺東＿框架合約＿2026.pdf", type: "合約", status: tag("ok", "12 條") },
      { name: "澄海＿供貨合約.pdf", type: "合約", status: tag("ok", "9 條") },
      { name: "遠浦＿品質協議.pdf", type: "合約", status: tag("ok", "含罰則") },
      { name: "報價單＿RM-118＿澄海.xlsx", type: "報價", status: tag("info", "已結構化") },
      { name: "報價單＿RM-118＿市場快訊.pdf", type: "業界報價", status: tag("info", "已結構化") },
    ],
  );
}

function screenJoined() {
  return banner("info", "解析結果已套上今年採購額。遠浦元件有罰則，其餘五家沒有。") + table(
    [{ key: "name", label: "供應商" }, { key: "amount", label: "今年採購額", num: true }, { key: "contract", label: "合約" }, { key: "penalty", label: "延遲罰則", html: true }],
    SUPPLIERS.map((row) => ({
      name: row.name,
      amount: yiFromWan(row.amount),
      contract: row.contract,
      penalty: row.penalty ? tag("ok", "有") : tag("bad", "未載明"),
    })),
  );
}

function screenRisk() {
  const local = getLocal();
  const supplier = SUPPLIERS.find((row) => row.name === local.supplier) || SUPPLIERS[0];
  const riskRows = SUPPLIERS.filter((row) => !row.penalty).map((row) => ({
    action: "pick-supplier",
    id: row.name,
    active: row.name === supplier.name,
    name: row.name,
    amount: yiFromWan(row.amount),
    contract: row.contract,
    penalty: tag("bad", "未載明"),
  }));
  const quoteRows = QUOTES.map((row) => ({
    vendor: row.vendor,
    price: row.price.toFixed(1),
    note: row.note,
  }));
  const switcher = `<div class="query-switch"><button type="button" class="btn ${local.query === "risk" ? "is-on" : ""}" data-action="query" data-id="risk">採購額高、但沒有延遲罰則</button><button type="button" class="btn ${local.query === "quote" ? "is-on" : ""}" data-action="query" data-id="quote">各廠報價 vs 市場行情（RM-118 鋁殼）</button></div>`;
  if (local.query === "quote") {
    return `${switcher}<p class="hint">單位：元／件。行情來自已解析的外部報價單。</p>${table([{ key: "vendor", label: "來源" }, { key: "price", label: "單價", num: true }, { key: "note", label: "判讀" }], quoteRows)}`;
  }
  return `${switcher}<p class="hint">符合條件的示範名單。點一家，右邊是從 PDF 抽出的條款。</p><div class="split"><div>${table([{ key: "name", label: "供應商" }, { key: "amount", label: "今年採購額", num: true }, { key: "penalty", label: "罰則", html: true }], riskRows)}</div><article class="panel"><h3>${esc(supplier.name)}</h3><p>${esc(supplier.clause)}</p><p class="hint">${esc(supplier.contract)}。遠浦元件因為已有罰則，不會出現在這份清單。</p></article></div>`;
}

function screenInbox() {
  return `<article class="kpi kpi--bad"><p class="kpi__label">華南 · 本週出貨</p><p class="kpi__value">1,840 萬</p><p class="kpi__note">季節閾值 2,150 萬，低 310 萬（−14%）</p></article>
    <p class="hint">閾值用過去三年同週出貨校準，不是一條寫死的線。推播對象只有華南區主管。</p>
    <div class="locked"><strong>已依行級權限隱藏</strong><br>華東 3 則、華北 2 則、西南 1 則。王啟明的權限只有華南。</div>`;
}

function screenChat() {
  ensureAlertThread();
  const local = getLocal();
  const bubbles = local.messages.map((message) => `<p class="bubble bubble--${message.from === "user" ? "user" : "agent"}">${esc(message.text)}</p>`).join("");
  const suggestions = ["華南出貨為什麼低於閾值？", "是哪一條產品線？", "卡在哪張單？"].map((text) => `<button type="button" class="btn" data-action="suggest" data-q="${esc(text)}">${esc(text)}</button>`).join("");
  return `<div class="chat"><div class="log">${bubbles}</div><div class="suggest">${suggestions}</div><form class="ask" data-action="ask"><input name="q" autocomplete="off" placeholder="用口語追問，例如：卡在哪張單？" /><button class="btn btn--primary" type="submit">詢問</button></form></div>`;
}

function screenChain() {
  return `<p class="section-label">報價 → 訂單 → 工單 → 出貨</p><div class="chain">
    <div class="chain__item is-done"><b>報價</b><span>Q-2091 已完成</span></div><div class="chain__arrow" aria-hidden="true">→</div>
    <div class="chain__item is-done"><b>訂單</b><span>SO-8831 已成立</span></div><div class="chain__arrow" aria-hidden="true">→</div>
    <div class="chain__item is-stuck"><b>工單</b><span>WO-4410 · ECN-77 已 3 天</span></div><div class="chain__arrow" aria-hidden="true">→</div>
    <div class="chain__item"><b>出貨</b><span>尚未開立</span></div></div>
    ${banner("warn", "產品線 B 缺口 254 萬停在工程變更審批，不是倉庫沒貨。")}`;
}

function visibleCustomers() {
  const local = getLocal();
  return CUSTOMERS.filter((row) => local.segment === "全部" || row.segment === local.segment);
}

function screenSegments() {
  const local = getLocal();
  const cards = SEGMENTS.map((seg) => `<button type="button" class="seg ${local.segment === seg.id ? "is-on" : ""}" data-action="segment" data-id="${esc(seg.id)}"><span>${esc(seg.id)}</span><b>${seg.count}</b><small>家</small></button>`).join("");
  const filterNote = local.segment === "全部" ? "" : `目前只看${esc(local.segment)}。`;
  return `<div class="segments">${cards}</div><div class="hint"><span>母體 57 家。點分群會篩下面的代表客戶。${filterNote}</span> <button type="button" class="btn btn--ghost" data-action="segment" data-id="全部">看全部代表</button></div>`;
}

function screenCustomerPain() {
  const local = getLocal();
  const rows = visibleCustomers().map((row) => ({
    action: "pick-customer",
    id: row.id,
    active: row.id === local.customer,
    name: row.name || row.id,
    segment: row.segment,
    grade: row.grade,
    delay: row.delay,
    advice: row.advice,
  }));
  const selected = CUSTOMERS.find((row) => row.id === local.customer);
  return `<div class="split"><div>${table(
    [{ key: "name", label: "客戶" }, { key: "segment", label: "分群" }, { key: "grade", label: "等級" }, { key: "delay", label: "延遲率", num: true }],
    rows,
  )}</div><article class="panel"><h3>${esc(selected.id)} · ${esc(selected.grade)} 級</h3><dl class="meta"><dt>近四季營收</dt><dd>${esc(selected.revenue)}</dd><dt>交期延遲</dt><dd>${esc(selected.delay)}</dd><dt>急單比例</dt><dd>${esc(selected.rush)}</dd><dt>客訴</dt><dd>${esc(selected.complaints)}</dd></dl></article></div>`;
}

function screenCustomerAdvice() {
  const local = getLocal();
  const selected = CUSTOMERS.find((row) => row.id === local.customer);
  const points = selected.points.map((point) => `<li>${esc(point)}</li>`).join("");
  const tasks = local.tasks.length ? `<ol class="tasks">${local.tasks.map((task) => `<li>${esc(task)}</li>`).join("")}</ol>` : `<p class="hint">尚未建立任務。</p>`;
  return `<article class="panel"><h3>${esc(selected.id)}的建議</h3><ul class="tasks">${points}</ul><div class="btns"><button type="button" class="btn btn--primary" data-action="task">建立任務</button></div></article><article class="panel"><h3>已建立</h3>${tasks}</article>`;
}

function priceFields(model) {
  return `<div class="kpis"><article class="kpi"><p class="kpi__label">試算營收</p><p class="kpi__value" data-field="revenue">${yiFromWan(model.newRevenue)}</p><p class="kpi__note" data-field="delta">較基準 ${model.delta < 0 ? "−" : ""}${wan(Math.abs(model.delta))} 萬</p></article>
    <article class="kpi ${model.discount > 0 ? "kpi--warn" : ""}"><p class="kpi__label">試算毛利率</p><p class="kpi__value" data-field="margin">${pct(model.newMargin)}</p><p class="kpi__note">基準 ${pct(model.baseMargin)}</p></article>
    <article class="kpi"><p class="kpi__label">試算毛利額</p><p class="kpi__value" data-field="gp">${wan(model.newGp)} 萬</p><p class="kpi__note">基準 ${wan(model.baseGp)} 萬</p></article>
    <article class="kpi"><p class="kpi__label">庫存週數</p><p class="kpi__value" data-field="weeks">${model.inventoryWeeks.toFixed(1)} 週</p><p class="kpi__note">基準 4.2 週，折讓會拉高銷量</p></article></div>`;
}

function screenPriceSlider() {
  const local = getLocal();
  const model = priceModel(local.discount);
  return `<label class="slider"><span class="section-label">促銷折讓 <b data-field="off">${local.discount}%</b></span><input type="range" min="0" max="15" step="1" value="${local.discount}" data-action="discount" ${local.pricingApproved ? "disabled" : ""} /><span class="range-meta"><span>0%</span><span>簡報情境 5%</span><span>15%</span></span></label>
    ${priceFields(model)}<p class="hint">可調價產品基準營收 2.48 億，毛利口徑與戰情室相同。成本在這次試算裡不跟著折讓下降。</p>`;
}

function screenPriceApprove() {
  const local = getLocal();
  const model = priceModel(local.discount);
  const done = local.pricingApproved ? banner("ok", `價目表 PL-2026-12 已更新 3 個料號，折讓 ${model.discount}%。`) : "";
  return `${done}${screenPriceSlider()}<div class="sheet">${table(
    [
      { key: "item", label: "項目" },
      { key: "base", label: "基準", num: true },
      { key: "next", label: "試算", num: true, html: true },
    ],
    [
      { item: "營收", base: yiFromWan(model.baseRevenue), next: `<span data-field="revenue">${yiFromWan(model.newRevenue)}</span>` },
      { item: "毛利率", base: pct(model.baseMargin), next: `<span data-field="margin">${pct(model.newMargin)}</span>` },
      { item: "毛利額", base: `${wan(model.baseGp)} 萬`, next: `<span data-field="gp">${wan(model.newGp)} 萬</span>` },
      { item: "庫存週數", base: "4.2 週", next: `<span data-field="weeks">${model.inventoryWeeks.toFixed(1)} 週</span>` },
    ],
  )}</div><div class="btns"><button type="button" class="btn btn--primary" data-action="approve-price" data-field="approve">${local.pricingApproved ? "已回寫 ERP" : `核准並回寫 ERP（折讓 ${local.discount}%）`}</button></div>`;
}

function screenWriteback() {
  const local = getLocal();
  const model = priceModel(local.discount);
  const orders = [
    ["SO-7701", "澄海精密", "FG-310", "12/16", "12/22"],
    ["SO-7714", "內嶺機電", "FG-310", "12/17", "12/23"],
    ["SO-7720", "南灣機電", "FG-312", "12/18", "12/24"],
  ];
  const lines = [
    local.pricingApproved ? `04:18 價目表 PL-2026-12 已更新，折讓 ${model.discount}%，新毛利 ${pct(model.newMargin)}。` : "定價方案尚未核准。",
    local.scheduleUpdated ? "04:21 MES 排程與 ERP 承諾日已順延 6 天，違約金估算 86 萬記入承諾風險。" : "缺料排期尚未回寫。",
  ];
  const log = `<ul class="audit">${lines.map((line) => `<li><time>回寫</time><span>${esc(line)}</span></li>`).join("")}</ul>`;
  const tableRows = orders.map((row) => ({
    so: row[0],
    customer: row[1],
    sku: row[2],
    date: local.scheduleUpdated ? row[4] : row[3],
  }));
  return `<div class="split"><article class="panel"><h3>定價回寫</h3>${log}<button type="button" class="btn btn--primary" data-action="approve-price" ${local.pricingApproved ? "disabled" : ""}>${local.pricingApproved ? "價目已回寫" : "核准目前折讓並回寫"}</button></article>
    <article class="panel"><h3>IC-440 缺料</h3><p class="hint">FG-310 每台用 2 顆。遠浦元件到料晚 9 天，安全庫存吸收 3 天，淨延遲 6 天。受影響 14 張訂單，違約金估算 86 萬。</p>
    ${table([{ key: "so", label: "訂單" }, { key: "customer", label: "客戶" }, { key: "sku", label: "成品" }, { key: "date", label: "承諾日" }], tableRows)}
    <p class="hint">其餘 11 張同一規則。${local.scheduleUpdated ? "日期已是順延後。" : "按下去才改承諾日。"}</p>
    <button type="button" class="btn btn--good" data-action="schedule" ${local.scheduleUpdated ? "disabled" : ""}>${local.scheduleUpdated ? "排期已更新" : "更新排期與承諾金額"}</button></article></div>`;
}

function screenPredict() {
  return `<div class="split"><article class="panel"><h3>新商機 · 東南自動化</h3><dl class="meta"><dt>年約估計</dt><dd>2,400 萬</dd><dt>贏單評等</dt><dd>A · 78 分</dd><dt>依據</dt><dd>產業、金額級距、相似歷史贏單</dd><dt>現況</dt><dd>剛建檔，尚未分業務</dd></dl></article>
    <article class="panel"><h3>授信 · 北灣金屬</h3><dl class="meta"><dt>付款天期</dt><dd>45 天 → 78 天</dd><dt>逾期</dt><dd>目前沒有</dd><dt>外部訊號</dt><dd>近 90 天新增 1 則訴訟</dd><dt>提前量</dt><dd>約 60 天</dd></dl></article></div>`;
}

function screenStrategy() {
  return `<div class="split"><article class="panel"><h3>分流策略</h3><p>評等 A 的大單改由資深業務陳立文主責。報價不低於牌價 92%，毛利底線 19%。</p></article>
    <article class="panel"><h3>授信策略</h3><p>信用額度 800 萬調為 400 萬。在逾期發生前先送出，並暫停新的長帳期出貨。</p></article></div>`;
}

function screenIntervene() {
  const local = getLocal();
  return `<div class="split"><article class="panel"><h3>商機 OPP-441</h3><p>${local.routed ? "已指派陳立文，報價底線已附在任務上。" : "尚未指派。"}</p><button type="button" class="btn btn--primary" data-action="route" ${local.routed ? "disabled" : ""}>${local.routed ? "已分流" : "採用分流"}</button></article>
    <article class="panel"><h3>授信 CR-209</h3><p>${local.creditSent ? "已送財務長。客戶尚未逾期，這是提前 60 天的攔截。" : "尚未送出。"}</p><button type="button" class="btn btn--primary" data-action="credit" ${local.creditSent ? "disabled" : ""}>${local.creditSent ? "已送出" : "送出授信調整"}</button></article></div>`;
}

function screenBrief() {
  return `<div class="brief"><article><h3>交付</h3><p>華南本週出貨較季節閾值少 310 萬。主因產品線 B 的工程變更 ECN-77 已停 3 天。</p></article>
    <article><h3>供應</h3><p>關鍵料 IC-440 到料晚 9 天，14 張訂單預估淨延遲 6 天，違約金約 86 萬。</p></article>
    <article><h3>現金</h3><p>北灣金屬付款天期 45 天拉長到 78 天，尚未逾期。建議額度 800 萬調為 400 萬。</p></article>
    <article><h3>商機</h3><p>東南自動化評等 A（78 分），年約估計 2,400 萬，建議交資深業務。</p></article>
    <article><h3>今天要你拍板的只有一件</h3><p>華南機電產品線 B 急單 400 台，要求 12/18。超過自動調度上限，放在下一個案例。</p></article></div><p class="hint">以上與 L3、L4 是同一套演示情境。</p>`;
}

function screenAuto() {
  const local = getLocal();
  const rows = [
    ["06:12", "補貨", local.recalled ? "已撤回。產品線 A 補 200 件、48 萬，未超過 100 萬授權，但總經理按了撤回。" : "產品線 A 安全庫存補 200 件，48 萬，低於授權上限 100 萬。", local.recalled ? tag("warn", "已撤回") : tag("ok", "已執行")],
    ["06:14", "小單排程", "SO-9012 交期＋1 天，影響工時 3 小時，在排程微調授權內。", tag("ok", "已執行")],
    ["06:16", "交期通知", "已通知 6 家授權範圍內的客戶。範本與收件人都過了權限檢查。", tag("ok", "已執行")],
  ];
  return table(
    [{ key: "time", label: "時間" }, { key: "title", label: "動作" }, { key: "detail", label: "內容" }, { key: "status", label: "狀態", html: true }],
    rows.map((row) => ({ time: row[0], title: row[1], detail: row[2], status: row[3] })),
  ) + `<div class="btns"><button type="button" class="btn" data-action="recall">${local.recalled ? "恢復這筆補貨" : "撤回補貨"}</button></div>`;
}

function screenAudit() {
  const local = getLocal();
  const rows = [
    ["06:05", "掃描產銷存、交付、現金與商機，寫入晨間簡報 BR-1209。"],
    ["06:12", local.recalled ? "補貨 PO-3381 曾自動建立，隨後被總經理撤回。" : "ERP 建立採購單 PO-3381，補貨 48 萬。"],
    ["06:14", "MES 更新 SO-9012 承諾日＋1 天。"],
    ["06:16", "通知服務寄出 6 封交期信，收件人在授權名單內。"],
  ];
  if (local.recalled) rows.push(["06:20", "人工撤回補貨。PO-3381 作廢，原因：總經理暫緩。"]);
  return `<ul class="audit">${rows.map((row) => `<li><time>${esc(row[0])}</time><span>${esc(row[1])}</span></li>`).join("")}</ul><p class="hint">Actor：營運 Agent。授權邊界與 RLS 同一套，不另開後門。</p>`;
}

function screenException() {
  return `<article class="kpi kpi--warn"><p class="kpi__label">重大例外 · 不在自動授權內</p><p class="kpi__value">400 台</p><p class="kpi__note">華南機電 · 產品線 B · 要求交期 12/18</p></article>
    <div class="panel"><p>近兩季交期延遲率升到 14%，客戶不接受再順延。這張急單會動到跨廠產能和毛利底線，Agent 只準備方案，不執行。</p></div>`;
}

function screenPlans() {
  const local = getLocal();
  const cards = plans().map((plan) => `<button type="button" class="plan ${local.plan === plan.id ? "is-selected" : ""}" data-action="pick-plan" data-id="${plan.id}"><strong>方案 ${plan.id} · ${esc(plan.name)}</strong><span>毛利 ${pct(plan.base + plan.dpt / 100)}（${plan.dpt === 0 ? "持平" : `${plan.dpt.toFixed(1)} pt`}）</span><span>交期 ${esc(plan.date)}</span><span>額外成本 ${esc(plan.cost)}</span><span>風險 ${esc(plan.risk)}</span></button>`).join("");
  const selected = plans().find((plan) => plan.id === local.plan);
  return `<div class="plans">${cards}</div><div class="btns"><button type="button" class="btn btn--primary" data-action="approve-plan" ${selected ? "" : "disabled"}>${selected ? `核准方案 ${selected.id}` : "先選一套方案"}</button></div>`;
}

function screenDispatch() {
  const local = getLocal();
  if (!local.approved || !local.plan) {
    return banner("warn", "還沒拍板。回到上一步選方案並核准，系統才會分派。") + `<button type="button" class="btn" data-action="goto" data-step="1">回到三套方案</button>`;
  }
  const plan = plans().find((item) => item.id === local.plan);
  const items = planDispatch(local.plan).map((line) => `<li><time>執行</time><span>${esc(line)}</span></li>`).join("");
  return banner("ok", `已核准方案 ${plan.id} ${plan.name}。毛利 ${pct(plan.base + plan.dpt / 100)}，交期 ${plan.date}。`) + `<ul class="audit">${items}<li><time>審計</time><span>HITL-20261209-03。核准人：營運長。Agent 在核准前沒有寫入交易系統。</span></li></ul>`;
}

const SCREENS = {
  "l1-health": [screenL1Check, screenL1Ticket, screenL1Market],
  "l1-mcp": [screenMcpMount, screenMcpSample, screenMcpTest],
  "l2-war": [screenDictionary, screenWarroom, screenSheet],
  "l2-contract": [screenParsed, screenJoined, screenRisk],
  "l3-alert": [screenInbox, screenChat, screenChain],
  "l3-customer": [screenSegments, screenCustomerPain, screenCustomerAdvice],
  "l4-price": [screenPriceSlider, screenPriceApprove, screenWriteback],
  "l4-risk": [screenPredict, screenStrategy, screenIntervene],
  "l5-brief": [screenBrief, screenAuto, screenAudit],
  "l5-hitl": [screenException, screenPlans, screenDispatch],
};

function renderRail() {
  const groups = [];
  CASES.forEach((item) => {
    let group = groups.find((row) => row.level === item.level);
    if (!group) {
      group = { level: item.level, name: item.levelName, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  });
  const html = groups.map((group) => {
    const buttons = group.items.map((item) => `<button type="button" class="case-btn ${item.id === state.caseId ? "is-active" : ""}" data-case="${item.id}"><b>${esc(item.short)}</b><small>案例 ${caseNo(item)}</small></button>`).join("");
    return `<section class="level"><p class="level__label">${esc(group.level)} <span>${esc(group.name)}</span></p>${buttons}</section>`;
  }).join("");
  document.getElementById("rail").innerHTML = `<div class="brand"><p class="eyebrow">企業數據服務</p><strong>案例原型</strong><p>對照演進藍圖 L1–L5。方向鍵可切換步驟。</p></div>${html}`;
}

function renderHead() {
  const item = current();
  const last = state.step >= item.steps.length - 1;
  document.getElementById("case-head").innerHTML = `<div><p class="kicker">${esc(item.level)} · ${esc(item.levelName)} · 案例 ${caseNo(item)} · 第 ${state.step + 1} 步，共 ${item.steps.length} 步</p><h1>${esc(item.title)}</h1><p class="outcome"><span>落地成效</span>${esc(item.outcome)}</p></div><div class="case-head__actions"><button type="button" class="btn btn--ghost" data-reset>重置此案例</button><div class="step-nav"><button type="button" class="btn" data-nav="prev" ${state.step === 0 ? "disabled" : ""}>上一步</button><button type="button" class="btn btn--primary" data-nav="next" ${last ? "disabled" : ""}>下一步</button></div></div>`;
  document.title = `${item.level} 案例${caseNo(item)}｜${item.short} · 企業數據服務原型`;
}

function renderStepper() {
  const item = current();
  document.getElementById("stepper").innerHTML = item.steps.map((label, index) => {
    const cls = index === state.step ? "is-active" : index < state.step ? "is-done" : "";
    return `<button type="button" class="step ${cls}" role="tab" aria-selected="${index === state.step}" data-step="${index}"><b>${index + 1}</b>${esc(label)}</button>`;
  }).join("");
  document.getElementById("cue").textContent = item.cues[state.step];
}

function renderCanvas() {
  const item = current();
  const body = SCREENS[item.id][state.step]();
  document.getElementById("canvas").innerHTML = productShell(item, body);
  const log = document.querySelector(".log");
  if (log) log.scrollTop = log.scrollHeight;
  paintPrice();
}

function paintPrice() {
  if (state.caseId !== "l4-price") return;
  const local = getLocal();
  const model = priceModel(local.discount);
  const write = (field, text) => document.querySelectorAll(`[data-field="${field}"]`).forEach((node) => {
    if (node.dataset.field === "approve") return;
    node.textContent = text;
  });
  write("off", `${model.discount}%`);
  write("revenue", yiFromWan(model.newRevenue));
  write("margin", pct(model.newMargin));
  write("gp", `${wan(model.newGp)} 萬`);
  write("weeks", `${model.inventoryWeeks.toFixed(1)} 週`);
  write("delta", `較基準 ${model.delta < 0 ? "−" : ""}${wan(Math.abs(model.delta))} 萬`);
  document.querySelectorAll('[data-field="approve"]').forEach((button) => {
    button.disabled = local.pricingApproved || model.discount <= 0;
    button.textContent = local.pricingApproved ? "已回寫 ERP" : model.discount <= 0 ? "折讓為 0%，無需回寫" : `核准並回寫 ERP（折讓 ${model.discount}%）`;
  });
}

function render() {
  const max = current().steps.length - 1;
  if (state.step > max || state.step < 0 || Number.isNaN(state.step)) state.step = 0;
  renderRail();
  renderHead();
  renderStepper();
  renderCanvas();
  const nextHash = `#${state.caseId}/${state.step}`;
  if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
}

function go(step) {
  const max = current().steps.length - 1;
  const next = Math.max(0, Math.min(max, step));
  if (next === state.step) return;
  state.step = next;
  render();
}

function resetCase() {
  state.locals[state.caseId] = freshLocals()[state.caseId];
  state.step = 0;
  render();
}

function ask(question) {
  const text = question.trim();
  if (!text) return;
  ensureAlertThread();
  const local = state.locals["l3-alert"];
  local.messages.push({ from: "user", text });
  local.messages.push({ from: "agent", text: answerFor(text) });
  render();
}

function runAction(name, el) {
  if (name === "goto") {
    go(Number(el.dataset.step));
    return;
  }
  const local = getLocal();
  const id = state.caseId;
  if (id === "l1-health") {
    if (name === "ticket") local.ticketSent = true;
    if (name === "repair") {
      local.ticketSent = true;
      local.repaired = true;
    }
    if (name === "subscribe") local.subscribed = true;
  }
  if (id === "l1-mcp") {
    if (name === "pick-tool") local.tool = el.dataset.id;
    if (name === "mount") local.mounted = true;
    if (name === "test" && local.mounted) local.tested = true;
  }
  if (id === "l2-contract") {
    if (name === "query") local.query = el.dataset.id;
    if (name === "pick-supplier") local.supplier = el.dataset.id;
  }
  if (id === "l3-alert" && name === "suggest") ask(el.dataset.q);
  if (id === "l3-customer") {
    if (name === "segment") {
      local.segment = el.dataset.id;
      const visible = CUSTOMERS.filter((row) => local.segment === "全部" || row.segment === local.segment);
      if (!visible.some((row) => row.id === local.customer) && visible[0]) local.customer = visible[0].id;
    }
    if (name === "pick-customer") local.customer = el.dataset.id;
    if (name === "task") {
      const selected = CUSTOMERS.find((row) => row.id === local.customer);
      const title = `${selected.id}｜${selected.advice}`;
      if (!local.tasks.includes(title)) local.tasks.push(title);
    }
  }
  if (id === "l4-price") {
    if (name === "approve-price" && local.discount > 0) local.pricingApproved = true;
    if (name === "schedule") local.scheduleUpdated = true;
  }
  if (id === "l4-risk") {
    if (name === "route") local.routed = true;
    if (name === "credit") local.creditSent = true;
  }
  if (id === "l5-brief" && name === "recall") local.recalled = !local.recalled;
  if (id === "l5-hitl") {
    if (name === "pick-plan" && !local.approved) local.plan = el.dataset.id;
    if (name === "approve-plan" && local.plan) {
      local.approved = true;
      state.step = 2;
    }
  }
  if (name !== "suggest") render();
}

function onClick(event) {
  if (event.target.closest("[data-reset]")) {
    resetCase();
    return;
  }
  const nav = event.target.closest("[data-nav]");
  if (nav) {
    go(state.step + (nav.dataset.nav === "next" ? 1 : -1));
    return;
  }
  const stepButton = event.target.closest("[data-step]");
  if (stepButton && stepButton.closest(".stepper")) {
    go(Number(stepButton.dataset.step));
    return;
  }
  const caseButton = event.target.closest("[data-case]");
  if (caseButton) {
    state.caseId = caseButton.dataset.case;
    state.step = 0;
    render();
    return;
  }
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl || !actionEl.dataset.action || actionEl.dataset.action === "region" || actionEl.dataset.action === "discount") return;
  runAction(actionEl.dataset.action, actionEl);
}

function onSubmit(event) {
  const form = event.target.closest("form[data-action='ask']");
  if (!form) return;
  event.preventDefault();
  ask(new FormData(form).get("q") || "");
}

function onInput(event) {
  if (event.target.dataset.action !== "discount") return;
  getLocal().discount = Number(event.target.value);
  paintPrice();
}

function onChange(event) {
  if (event.target.dataset.action !== "region") return;
  getLocal().region = event.target.value;
  render();
}

function onKey(event) {
  const tagName = document.activeElement && document.activeElement.tagName;
  if (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT") return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    go(state.step + 1);
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    go(state.step - 1);
  }
}

function applyHash() {
  const [id, step] = location.hash.replace("#", "").split("/");
  if (CASES.some((item) => item.id === id)) {
    state.caseId = id;
    state.step = Number(step || 0);
  }
}

function init() {
  applyHash();
  document.body.addEventListener("click", onClick);
  document.body.addEventListener("submit", onSubmit);
  document.body.addEventListener("input", onInput);
  document.body.addEventListener("change", onChange);
  document.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", () => {
    applyHash();
    render();
  });
  render();
}

init();
