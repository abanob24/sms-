// ==================== 1. NATIVE STATE & SEED DATA ====================
const STORAGE_KEY = "safehangar_sms_native_v3";

const DEFAULT_STATE = {
  hazards: [
    {
      id: "HZ-2026-041",
      date: "2026-12-10",
      title:
        "Incomplete torque sign-off on MED plug upper guide bolts across night/day shift handover",
      tail: "SU-GFT (B737-9 MAX)",
      ata: "ATA 52 - Doors",
      bay: "Bay 02",
      category: "Shift Handover",
      severity: 5,
      likelihood: 3,
      status: "Under Review",
      reporter: "Anonymous (Night Shift B1)",
      description:
        "Plug opened for fuselage skin access during night shift. Day shift found 2 of 4 retaining bolts finger-tight with no parts-removal tag in maintenance log.",
    },
    {
      id: "HZ-2026-040",
      date: "2026-12-07",
      title:
        "Missing calibrated digital torque wrench serial in task card ATA 71-11-04",
      tail: "D-AIXP (A320neo)",
      ata: "ATA 71 - Powerplant",
      bay: "Bay 03",
      category: "Documentation Gap",
      severity: 4,
      likelihood: 3,
      status: "Open",
      reporter: "Eng. Karim Nabil",
      description:
        "Engine pylon mount inspection signed off without recording tool calibration ID and expiry date on the electronic workpack.",
    },
    {
      id: "HZ-2026-039",
      date: "2026-12-03",
      title:
        "Unaccounted 10mm socket in shadow board during C-Check Bay 01 close-out",
      tail: "SU-GDR (B737-800)",
      ata: "ATA 53 - Fuselage",
      bay: "Bay 01",
      category: "Tool Control / FOD",
      severity: 4,
      likelihood: 2,
      status: "Mitigated",
      reporter: "Tech. Omar Farouk",
      description:
        "FOD sweep triggered prior to floorboard closure; socket recovered inside station 440 bilge area before release.",
    },
    {
      id: "HZ-2026-038",
      date: "2026-11-28",
      title:
        "Duplicate task card numbering in revised BPI for cargo door seal replacement",
      tail: "SU-GDR (B737-800)",
      ata: "ATA 52 - Doors",
      bay: "Bay 01",
      category: "Documentation Gap",
      severity: 3,
      likelihood: 3,
      status: "Closed",
      reporter: "QA Audit Team",
      description:
        "BPI revision 4.2 caused confusion between provisional and final seal compression check.",
    },
    {
      id: "HZ-2026-037",
      date: "2026-11-21",
      title:
        "Consecutive 12-hour night shifts on avionics LRU rack modification",
      tail: "SU-GFT (B737-9 MAX)",
      ata: "ATA 05 - Maintenance Checks",
      bay: "Line Apron",
      category: "Human Factors / Fatigue",
      severity: 3,
      likelihood: 4,
      status: "Mitigated",
      reporter: "Anonymous",
      description:
        "Fatigue risk flagged by lead engineer; roster rebalanced to cap consecutive night shifts at 3.",
    },
    {
      id: "HZ-2026-036",
      date: "2026-11-14",
      title:
        "Nose gear steering collar lockwire installed backwards during line turn",
      tail: "SU-GDR (B737-800)",
      ata: "ATA 32 - Landing Gear",
      bay: "Line Apron",
      category: "Fastener / Torque",
      severity: 3,
      likelihood: 2,
      status: "Closed",
      reporter: "RII Inspector S. Adel",
      description:
        "Caught during independent RII walkaround before pushback; reworked and signed.",
    },
  ],
  spis: [
    {
      code: "SPI-01",
      name: "Multi-Shift Handover Documentation Compliance",
      current: 96.4,
      target: 95.0,
      unit: "%",
      status: "On Target",
    },
    {
      code: "SPI-02",
      name: "RII (Required Inspection Item) Dual Sign-Off Rate",
      current: 99.1,
      target: 98.0,
      unit: "%",
      status: "On Target",
    },
    {
      code: "SPI-03",
      name: "Tool Control / Zero-FOD Audit Pass Rate",
      current: 97.8,
      target: 98.0,
      unit: "%",
      status: "Watch",
    },
    {
      code: "SPI-04",
      name: "On-Time CAPA Closure Rate (Within 15 Days)",
      current: 88.5,
      target: 90.0,
      unit: "%",
      status: "Watch",
    },
  ],
  capas: [
    {
      id: "CAPA-2026-19",
      hazardId: "HZ-2026-041",
      action:
        "Mandate digital photo + dual RII torque sign-off before closing any ATA 52 door/plug",
      owner: "Eng. Sherif Adel (RII)",
      dueDate: "2026-12-18",
      status: "In Progress",
    },
    {
      id: "CAPA-2026-18",
      hazardId: "HZ-2026-040",
      action:
        "Enforce mandatory tool-calibration barcode scan before task sign-off",
      owner: "Eng. Karim Nabil",
      dueDate: "2026-12-22",
      status: "Open",
    },
    {
      id: "CAPA-2026-17",
      hazardId: "HZ-2026-039",
      action: "Deploy foam-shadowed RFID tool kits across Bay 01 and Bay 02",
      owner: "Tool Crib Supervisor",
      dueDate: "2026-12-15",
      status: "Verified Closed",
    },
  ],
  mocs: [
    {
      id: "MOC-2026-08",
      date: "2026-12-09",
      title:
        "Mandatory 15-min overlap & digital parts-removal log between Night/Day shifts",
      type: "Procedure / BPI",
      owner: "Safety Mgr N. El-Sayed",
      riskStatus: "Approved (ALARP)",
    },
    {
      id: "MOC-2026-07",
      date: "2026-11-29",
      title: "Onboarding 4 junior B1 technicians to Bay 02 B737 MAX line",
      type: "Workforce / Shift",
      owner: "Base Maint. Dir.",
      riskStatus: "Under SRB Review",
    },
  ],
  monthlySeries: {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    reported: [6, 5, 8, 7, 9, 6, 7, 10, 8, 9, 7, 6],
    closed: [5, 5, 7, 7, 8, 6, 7, 9, 8, 8, 7, 4],
    docSpi: [
      91.2, 92.0, 92.8, 93.5, 94.1, 94.9, 95.2, 94.6, 95.8, 96.0, 96.2, 96.4,
    ],
  },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

let state = loadState();
let currentLang = "en";
let selectedMatrixCell = null;
let activeModalHazardId = null;
let charts = {};

// ==================== 2. I18N DICTIONARY (EN / AR) ====================
const I18N = {
  en: {
    status_active: "Airworthy",
    nav_overview: "Operations Overview",
    nav_hazards: "Hazard Reporting",
    nav_matrix: "Risk Matrix & Bow-Tie",
    nav_spis: "SPIs & Assurance",
    nav_capa: "CAPA & MOC",
    nav_casestudy: "AS1282 Case Study",
    reg_scope: "Regulatory Compliance",
    btn_export: "Export CSV",
    btn_new_hazard: "New Hazard Report",
    hero_title: "Maintenance Safety Management & Airworthiness Assurance",
    hero_desc:
      "Real-time hazard reporting, 5×5 ICAO risk tolerability scoring, shift-handover documentation SPIs, and closed-loop CAPA tracking engineered for Part-145 line and base maintenance.",
    meta_accountable: "Accountable Mgr",
    meta_safety_mgr: "Safety Manager",
    meta_last_audit: "Last ECAA Audit",
    meta_next_review: "Next SRB Review",
    kpi_open_hazards: "Open Hazard Reports",
    kpi_total_suffix: "active items",
    kpi_critical_risks: "High / Unacceptable Risks",
    kpi_requires_srb: "Requires Immediate SRB Action",
    kpi_doc_spi: "Handover Doc SPI",
    kpi_spi_sub: "Dual sign-off & torque logs",
    kpi_open_capa: "Open CAPA Actions",
    kpi_capa_sub: "pending verification",
    chart_hazards_title: "Monthly Hazard Reports vs. CAPA Closure (2026)",
    chart_hazards_sub:
      "Non-punitive reporting volume & corrective closure rate",
    chart_spi_title: "SPI-01: Shift-Handover & Task Documentation Compliance",
    chart_spi_sub:
      "Percentage of multi-shift tasks with verified parts-removal records",
    bays_title: "Active Hangar Bays & Ongoing Safety Inspections",
    form_hazard_title: "Submit Non-Punitive Hazard Report",
    form_hazard_sub: "Protected under ICAO Annex 19 Just Culture Policy",
    registry_title: "MRO Hazard Registry",
  },
  ar: {
    status_active: "معتمد ومطابق",
    nav_overview: "لوحة العمليات والسلامة",
    nav_hazards: "بلاغات المخاطر (Hazards)",
    nav_matrix: "مصفوفة المخاطر و Bow-Tie",
    nav_spis: "مؤشرات الأداء SPIs",
    nav_capa: "الإجراءات التصحيحية و MOC",
    nav_casestudy: "دراسة حالة AS1282",
    reg_scope: "الامتثال التنظيمي",
    btn_export: "تصدير CSV",
    btn_new_hazard: "إبلاغ عن خطر جديد",
    hero_title: "نظام إدارة سلامة الصيانة الجوية وضمان الصلاحية للطيران",
    hero_desc:
      "منظومة متكاملة للإبلاغ غير العقابي عن المخاطر، وتقييم الخطورة بمصفوفة ICAO 5×5، ومراقبة مؤشرات توثيق تسليم الورديات، ومتابعة الإجراءات التصحيحية وفقاً لمتطلبات Part-145.",
    meta_accountable: "المدير المسؤول",
    meta_safety_mgr: "مدير السلامة",
    meta_last_audit: "آخر تفتيش ECAA",
    meta_next_review: "مراجعة لجنة السلامة",
    kpi_open_hazards: "بلاغات المخاطر المفتوحة",
    kpi_total_suffix: "بلاغ نشط",
    kpi_critical_risks: "مخاطر عالية / غير مقبولة",
    kpi_requires_srb: "يتطلب تدخل فوري من اللجنة",
    kpi_doc_spi: "مؤشر توثيق الورديات",
    kpi_spi_sub: "التوقيع المزدوج وسجل العزم",
    kpi_open_capa: "إجراءات تصحيحية مفتوحة",
    kpi_capa_sub: "بانتظار التحقق والإغلاق",
    chart_hazards_title:
      "البلاغات الشهرية مقابل إغلاق الإجراءات التصحيحية (2026)",
    chart_hazards_sub: "معدل الإبلاغ الطوعي ونسبة الإغلاق الفعلي",
    chart_spi_title: "SPI-01: التزام توثيق تسليم الورديات وفك وتركيب القطع",
    chart_spi_sub: "نسبة المهام متعددة الورديات الموثقة بسجل إزالة كامل",
    bays_title: "حظائر الصيانة النشطة وأعمال الفحص الجارية",
    form_hazard_title: "تقديم بلاغ خطر (ثقافة عادلة غير عقابية)",
    form_hazard_sub: "محمي بموجب سياسة ICAO Annex 19",
    registry_title: "سجل مخاطر مركز الصيانة",
  },
};

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggleText").textContent =
    currentLang === "ar" ? "English" : "العربية";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });
}

// ==================== 3. NATIVE DATA STORE ====================
const SMSStore = {
  getOverview() {
    const openHazards = state.hazards.filter(
      (h) => h.status !== "Closed",
    ).length;
    const highRisks = state.hazards.filter(
      (h) => h.severity * h.likelihood >= 15 && h.status !== "Closed",
    ).length;
    const openCapa = state.capas.filter(
      (c) => c.status !== "Verified Closed",
    ).length;
    return {
      openHazards,
      totalHazards: state.hazards.length,
      highRisks,
      openCapa,
      activeMocs: state.mocs.length,
      handoverSpi: state.spis[0].current,
    };
  },
  createHazard(payload) {
    const nextNum = 42 + state.hazards.length;
    const newItem = {
      id: `HZ-2026-0${nextNum}`,
      date: "2026-12-12",
      ...payload,
      status: "Open",
    };
    state.hazards.unshift(newItem);
    state.monthlySeries.reported[11] += 1;
    saveState();
    return newItem;
  },
  updateHazardStatus(id, status) {
    const item = state.hazards.find((h) => h.id === id);
    if (item) {
      item.status = status;
      saveState();
    }
    return item;
  },
  createCapa(payload) {
    const newCapa = {
      id: `CAPA-2026-${20 + state.capas.length}`,
      ...payload,
      status: "Open",
    };
    state.capas.unshift(newCapa);
    saveState();
    return newCapa;
  },
  advanceCapa(id) {
    const c = state.capas.find((x) => x.id === id);
    if (!c) return null;
    if (c.status === "Open") c.status = "In Progress";
    else if (c.status === "In Progress") {
      c.status = "Verified Closed";
      state.monthlySeries.closed[11] += 1;
    }
    saveState();
    return c;
  },
  createMoc(payload) {
    const newMoc = {
      id: `MOC-2026-0${9 + state.mocs.length}`,
      date: "2026-12-12",
      ...payload,
      riskStatus: "Pending SRB Assessment",
    };
    state.mocs.unshift(newMoc);
    saveState();
    return newMoc;
  },
};

// ==================== 4. UI HELPERS ====================
function showToast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2800);
}

function riskBadge(score) {
  if (score >= 15)
    return `<span class="px-2 py-0.5 rounded-md font-mono-code font-semibold bg-red-100 text-red-800 border border-red-200">${score} · HIGH</span>`;
  if (score >= 6)
    return `<span class="px-2 py-0.5 rounded-md font-mono-code font-semibold bg-amber-100 text-amber-800 border border-amber-200">${score} · ALARP</span>`;
  return `<span class="px-2 py-0.5 rounded-md font-mono-code font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">${score} · LOW</span>`;
}

function statusBadge(status) {
  const map = {
    Open: "bg-red-50 text-red-700 border-red-200",
    "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
    Mitigated: "bg-blue-50 text-[#0B5FFF] border-blue-200",
    Closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "In Progress": "bg-amber-50 text-amber-700 border-amber-200",
    "Verified Closed": "bg-emerald-50 text-emerald-700 border-emerald-200",
  };
  const cls = map[status] || "bg-slate-100 text-slate-700 border-slate-200";
  return `<span class="px-2 py-0.5 rounded-md text-[11px] font-medium border ${cls}">${status}</span>`;
}

// ==================== 5. RENDER FUNCTIONS ====================
function renderKPIs() {
  const ov = SMSStore.getOverview();
  document.getElementById("kpiOpenHazards").textContent = ov.openHazards;
  document.getElementById("kpiTotalHazards").textContent =
    `Total logged: ${ov.totalHazards}`;
  document.getElementById("kpiHighRisks").textContent = ov.highRisks;
  document.getElementById("kpiDocSpi").textContent = `${ov.handoverSpi}%`;
  document.getElementById("kpiOpenCapa").textContent = ov.openCapa;
  document.getElementById("kpiMocCount").textContent =
    `Active MOCs: ${ov.activeMocs}`;
  document.getElementById("navHazardCount").textContent = ov.openHazards;
  document.getElementById("navCapaCount").textContent = ov.openCapa;
}

function renderCharts() {
  const ctx1 = document.getElementById("hazardsTrendChart");
  if (charts.trend) charts.trend.destroy();
  charts.trend = new Chart(ctx1, {
    type: "bar",
    data: {
      labels: state.monthlySeries.labels,
      datasets: [
        {
          label: "Hazards Reported",
          data: state.monthlySeries.reported,
          backgroundColor: "#0B5FFF",
          borderRadius: 5,
        },
        {
          label: "CAPAs Closed",
          data: state.monthlySeries.closed,
          backgroundColor: "#10B981",
          borderRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 12, font: { size: 11 } },
        },
      },
      scales: { y: { beginAtZero: true, ticks: { stepSize: 2 } } },
    },
  });

  const ctx2 = document.getElementById("spiComplianceChart");
  if (charts.spi) charts.spi.destroy();
  charts.spi = new Chart(ctx2, {
    type: "line",
    data: {
      labels: state.monthlySeries.labels,
      datasets: [
        {
          label: "Handover Documentation %",
          data: state.monthlySeries.docSpi,
          borderColor: "#0EA5E9",
          backgroundColor: "rgba(14, 165, 233, 0.1)",
          fill: true,
          tension: 0.32,
          pointRadius: 3.5,
          pointBackgroundColor: "#0B5FFF",
        },
        {
          label: "Regulatory Threshold (95%)",
          data: Array(12).fill(95),
          borderColor: "#EF4444",
          borderDash: [5, 5],
          pointRadius: 0,
          borderWidth: 1.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 12, font: { size: 11 } },
        },
      },
      scales: { y: { min: 88, max: 100 } },
    },
  });

  const ctx3 = document.getElementById("rootCauseChart");
  if (charts.root) charts.root.destroy();
  const counts = {};
  state.hazards.forEach((h) => {
    counts[h.category] = (counts[h.category] || 0) + 1;
  });
  charts.root = new Chart(ctx3, {
    type: "doughnut",
    data: {
      labels: Object.keys(counts),
      datasets: [
        {
          data: Object.values(counts),
          backgroundColor: [
            "#0B5FFF",
            "#F59E0B",
            "#EF4444",
            "#10B981",
            "#475569",
          ],
          borderWidth: 2,
          borderColor: "#FFFFFF",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 12, font: { size: 11 } },
        },
      },
    },
  });
}

function renderHazardTable() {
  const q = (document.getElementById("hazardSearch").value || "").toLowerCase();
  const st = document.getElementById("hazardStatusFilter").value;
  const tbody = document.getElementById("hazardTableBody");

  const filtered = state.hazards.filter((h) => {
    const matchQ =
      !q ||
      h.id.toLowerCase().includes(q) ||
      h.title.toLowerCase().includes(q) ||
      h.tail.toLowerCase().includes(q) ||
      h.ata.toLowerCase().includes(q);
    const matchSt = st === "ALL" || h.status === st;
    return matchQ && matchSt;
  });

  tbody.innerHTML = filtered
    .map(
      (h) => `
        <tr class="hover:bg-slate-50 cursor-pointer transition-colors" data-hazard-id="${h.id}">
          <td class="py-2.5 px-2 align-top whitespace-nowrap">
            <div class="font-mono-code font-semibold text-[#0B5FFF]">${h.id}</div>
            <div class="text-[10px] font-mono-code text-slate-400">${h.date}</div>
          </td>
          <td class="py-2.5 px-2 align-top">
            <div class="font-medium text-slate-900 line-clamp-2">${h.title}</div>
            <div class="text-[11px] font-mono-code text-slate-500 mt-0.5">${h.tail} · ${h.ata}</div>
          </td>
          <td class="py-2.5 px-2 align-top whitespace-nowrap text-slate-600">${h.category}</td>
          <td class="py-2.5 px-2 align-top text-center whitespace-nowrap">${riskBadge(h.severity * h.likelihood)}</td>
          <td class="py-2.5 px-2 align-top whitespace-nowrap">${statusBadge(h.status)}</td>
        </tr>
      `,
    )
    .join("");

  tbody.querySelectorAll("tr[data-hazard-id]").forEach((row) => {
    row.addEventListener("click", () => openHazardModal(row.dataset.hazardId));
  });
}

function renderRiskMatrix() {
  const grid = document.getElementById("riskMatrixGrid");
  const sevLabels = {
    5: "5 Catastrophic",
    4: "4 Hazardous",
    3: "3 Major",
    2: "2 Minor",
    1: "1 Negligible",
  };
  let html = "";

  for (let s = 5; s >= 1; s--) {
    html += `<div class="grid grid-cols-6 gap-1.5 items-stretch">`;
    html += `<div class="flex items-center justify-end pr-2 text-[11px] font-medium text-slate-600">${sevLabels[s]}</div>`;
    for (let l = 1; l <= 5; l++) {
      const score = s * l;
      const count = state.hazards.filter(
        (h) => h.severity === s && h.likelihood === l,
      ).length;
      let colorCls = "bg-emerald-500 text-white";
      if (score >= 15) colorCls = "bg-red-600 text-white";
      else if (score >= 6) colorCls = "bg-amber-400 text-slate-900";

      const isSelected =
        selectedMatrixCell &&
        selectedMatrixCell.s === s &&
        selectedMatrixCell.l === l;
      html += `
            <button data-s="${s}" data-l="${l}" class="matrix-cell ${colorCls} ${isSelected ? "selected" : ""} rounded-lg py-2.5 px-1 flex flex-col items-center justify-center cursor-pointer">
              <span class="font-mono-code text-[10px] opacity-85">${score}</span>
              <span class="text-sm font-bold tabular-nums">${count > 0 ? count : "·"}</span>
            </button>
          `;
    }
    html += `</div>`;
  }
  grid.innerHTML = html;

  grid.querySelectorAll("button[data-s]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = Number(btn.dataset.s);
      const l = Number(btn.dataset.l);
      selectedMatrixCell = { s, l };
      document
        .getElementById("clearMatrixFilterBtn")
        .classList.remove("hidden");
      renderRiskMatrix();
      renderMatrixHazardList();
    });
  });

  renderMatrixHazardList();
}

function renderMatrixHazardList() {
  const container = document.getElementById("matrixHazardList");
  const titleEl = document.getElementById("matrixFilteredTitle");
  const items = selectedMatrixCell
    ? state.hazards.filter(
        (h) =>
          h.severity === selectedMatrixCell.s &&
          h.likelihood === selectedMatrixCell.l,
      )
    : state.hazards;

  titleEl.textContent = selectedMatrixCell
    ? `Hazards in Cell S${selectedMatrixCell.s} × L${selectedMatrixCell.l} (Score ${selectedMatrixCell.s * selectedMatrixCell.l})`
    : `All Assessed Hazards (${items.length})`;

  if (items.length === 0) {
    container.innerHTML = `<div class="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">No hazards currently mapped to this Severity × Likelihood cell.</div>`;
    return;
  }

  container.innerHTML = items
    .map(
      (h) => `
        <div class="p-3 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50/60 flex items-start justify-between gap-3 transition-colors">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono-code text-xs font-semibold text-[#0B5FFF]">${h.id}</span>
              <span class="text-[11px] font-mono-code text-slate-500">${h.tail}</span>
            </div>
            <div class="text-xs font-medium text-slate-900 mt-1">${h.title}</div>
            <div class="text-[11px] text-slate-500 mt-1">${h.ata} · ${h.bay} · ${h.category}</div>
          </div>
          <div class="shrink-0 flex flex-col items-end gap-1.5">
            ${riskBadge(h.severity * h.likelihood)}
            ${statusBadge(h.status)}
          </div>
        </div>
      `,
    )
    .join("");
}

function renderBowTie() {
  const type = document.getElementById("bowtieSelector").value;
  const models = {
    med_plug: {
      threats: [
        "Multi-shift task split without removal log",
        "Complex BPI instructions",
        "Workforce experience gap",
      ],
      preventive: [
        "Mandatory Parts-Removal Tag",
        "Digital Torque Log",
        "Independent RII Sign-Off",
      ],
      topEvent: "Unsecured MED Plug / Missing Retaining Bolts",
      recovery: [
        "Cabin Pressurization Check",
        "Emergency Oxygen & Descent SOP",
      ],
      consequences: [
        "Rapid In-Flight Depressurization",
        "Substantial Structural Damage",
      ],
    },
    handover: {
      threats: [
        "Verbal-only shift handover",
        "Time pressure before aircraft release",
        "Fatigue on night shift",
      ],
      preventive: [
        "15-Min Overlap Briefing",
        "Workpack Status Lock",
        "Supervisor Cross-Check",
      ],
      topEvent: "Incomplete Maintenance Task Released",
      recovery: ["Pre-Flight Walkaround", "Functional Operational Test"],
      consequences: ["In-Flight Turnback / AOG", "ECAA / EASA Finding"],
    },
    fod: {
      threats: [
        "Unshadowed tool kits",
        "Rushed bay close-out",
        "Loose hardware in bilge",
      ],
      preventive: [
        "Foam-Shadowed Tool Control",
        "Zonal FOD Sweep Checklist",
        "Magnetic Retrieval Pass",
      ],
      topEvent: "FOD Left Inside Flight Controls / Engine",
      recovery: ["Control Surface Full-Travel Check", "Borescope Verification"],
      consequences: ["Engine Blade Damage", "Control Jamming Hazard"],
    },
  };
  const m = models[type];
  const col = (title, items, cls) => `
        <div class="p-3.5 rounded-xl border ${cls} flex flex-col justify-center">
          <div class="text-[10px] font-bold uppercase tracking-wider mb-2 opacity-80">${title}</div>
          <ul class="space-y-1.5">${items.map((i) => `<li class="px-2.5 py-1.5 rounded-md bg-white/95 border border-slate-200/80 text-slate-800 font-medium">${i}</li>`).join("")}</ul>
        </div>
      `;
  document.getElementById("bowtieDiagram").innerHTML = `
        ${col("Threats (Causes)", m.threats, "bg-slate-50 border-slate-200 text-slate-700")}
        ${col("Preventive Barriers", m.preventive, "bg-blue-50/70 border-blue-200 text-[#0B5FFF]")}
        <div class="p-4 rounded-xl bg-[#07111E] text-white flex flex-col items-center justify-center text-center border-2 border-red-500 shadow-md">
          <span class="text-[10px] font-mono-code uppercase tracking-wider text-red-400 mb-1">TOP EVENT</span>
          <span class="font-semibold text-xs leading-snug">${m.topEvent}</span>
        </div>
        ${col("Recovery Barriers", m.recovery, "bg-emerald-50/70 border-emerald-200 text-emerald-800")}
        ${col("Consequences", m.consequences, "bg-red-50/70 border-red-200 text-red-800")}
      `;
}

function renderSpis() {
  const container = document.getElementById("spiTableContainer");
  container.innerHTML = state.spis
    .map((s) => {
      const ok = s.current >= s.target;
      return `
          <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-2">
                <span class="font-mono-code text-xs font-semibold text-[#0B5FFF]">${s.code}</span>
                <span class="text-xs font-semibold text-slate-900">${s.name}</span>
              </div>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold ${ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">${s.status}</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                <div class="h-full ${ok ? "bg-emerald-600" : "bg-amber-500"}" style="width: ${Math.min(s.current, 100)}%"></div>
              </div>
              <span class="font-mono-code text-xs font-bold text-slate-900 tabular-nums">${s.current}${s.unit}</span>
              <span class="font-mono-code text-[11px] text-slate-500">Target ≥ ${s.target}${s.unit}</span>
            </div>
          </div>
        `;
    })
    .join("");
}

function renderCapasAndMocs() {
  const tbody = document.getElementById("capaTableBody");
  tbody.innerHTML = state.capas
    .map(
      (c) => `
        <tr class="hover:bg-slate-50 transition-colors">
          <td class="py-2.5 px-2 font-mono-code font-semibold text-[#0B5FFF] whitespace-nowrap">${c.id}</td>
          <td class="py-2.5 px-2">
            <div class="font-medium text-slate-900">${c.action}</div>
            <div class="text-[11px] font-mono-code text-slate-500">Ref: ${c.hazardId}</div>
          </td>
          <td class="py-2.5 px-2 text-slate-700 whitespace-nowrap">${c.owner}</td>
          <td class="py-2.5 px-2 font-mono-code text-slate-600 whitespace-nowrap">${c.dueDate}</td>
          <td class="py-2.5 px-2 whitespace-nowrap">
            <div class="flex items-center gap-2">
              ${statusBadge(c.status)}
              ${c.status !== "Verified Closed" ? `<button data-advance-capa="${c.id}" class="px-2 py-0.5 rounded-md bg-[#07111E] hover:bg-slate-700 text-white text-[10px] font-medium transition-colors">Advance →</button>` : ""}
            </div>
          </td>
        </tr>
      `,
    )
    .join("");

  tbody.querySelectorAll("button[data-advance-capa]").forEach((btn) => {
    btn.addEventListener("click", () => {
      SMSStore.advanceCapa(btn.dataset.advanceCapa);
      renderAll();
      showToast("CAPA status updated");
    });
  });

  const mocList = document.getElementById("mocList");
  mocList.innerHTML = state.mocs
    .map(
      (m) => `
        <div class="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
          <div class="flex items-center justify-between text-[11px] font-mono-code text-slate-500">
            <span class="font-semibold text-[#0B5FFF]">${m.id}</span>
            <span>${m.date}</span>
          </div>
          <div class="text-xs font-medium text-slate-900 mt-1">${m.title}</div>
          <div class="flex items-center justify-between mt-1.5 text-[11px]">
            <span class="text-slate-500">${m.type} · ${m.owner}</span>
            <span class="px-2 py-0.5 rounded bg-blue-50 text-[#0B5FFF] border border-blue-200 font-medium">${m.riskStatus}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function openHazardModal(id) {
  const h = state.hazards.find((x) => x.id === id);
  if (!h) return;
  activeModalHazardId = id;
  document.getElementById("modalHazardId").textContent = `${h.id} · ${h.date}`;
  document.getElementById("modalHazardTitle").textContent = h.title;
  document.getElementById("modalStatusSelect").value = h.status;
  document.getElementById("modalBody").innerHTML = `
        <div class="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200">
          <div><span class="text-slate-500">Aircraft:</span> <span class="font-mono-code font-medium">${h.tail}</span></div>
          <div><span class="text-slate-500">ATA:</span> <span class="font-mono-code font-medium">${h.ata}</span></div>
          <div><span class="text-slate-500">Location:</span> <span class="font-medium">${h.bay}</span></div>
          <div><span class="text-slate-500">Risk Index:</span> ${riskBadge(h.severity * h.likelihood)}</div>
        </div>
        <div><span class="font-semibold text-slate-800">Reporter:</span> ${h.reporter}</div>
        <div class="p-3 rounded-lg border border-slate-200 bg-white leading-relaxed">${h.description}</div>
      `;
  document.getElementById("detailModal").classList.remove("hidden");
}

function renderAll() {
  renderKPIs();
  renderCharts();
  renderHazardTable();
  renderRiskMatrix();
  renderBowTie();
  renderSpis();
  renderCapasAndMocs();
  if (window.lucide) lucide.createIcons();
}

// ==================== 6. NAVIGATION & EVENT BINDINGS ====================
const VIEW_META = {
  overview: [
    "Operations Overview",
    "Cairo International MRO Hangar Complex · Approved Part-145 Organization",
  ],
  hazards: [
    "Hazard Reporting & Registry",
    "ICAO Annex 19 Non-Punitive Reporting System",
  ],
  matrix: [
    "5×5 Risk Matrix & Bow-Tie",
    "Safety Risk Management (SRM) & Barrier Analysis",
  ],
  spis: [
    "SPIs & Safety Assurance",
    "Safety Performance Indicators & Regulatory Readiness",
  ],
  capa: [
    "CAPA & Management of Change",
    "Corrective Actions & Operational Change Risk Control",
  ],
  casestudy: [
    "Alaska Airlines Flight 1282 Case Study",
    "NTSB DCA24MA063 Real-World SMS Validation",
  ],
};

function switchView(viewName) {
  document
    .querySelectorAll("main > section")
    .forEach((sec) => sec.classList.add("hidden"));
  const target = document.getElementById(`view-${viewName}`);
  target.classList.remove("hidden");
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.getElementById("pageTitle").textContent = VIEW_META[viewName][0];
  document.getElementById("pageSubtitle").textContent = VIEW_META[viewName][1];
  if (window.innerWidth < 1024) {
    document.getElementById("sidebar").classList.add("hidden");
  }
  if (viewName === "overview" || viewName === "spis") {
    renderCharts();
  }
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("hidden");
});

document
  .getElementById("quickReportBtn")
  .addEventListener("click", () => switchView("hazards"));

function toggleLang() {
  currentLang = currentLang === "en" ? "ar" : "en";
  applyTranslations();
}
document.getElementById("langToggleBtn").addEventListener("click", toggleLang);
document.getElementById("mobileLangBtn").addEventListener("click", toggleLang);

function updateRiskPreview() {
  const s = Number(document.getElementById("hzSeverity").value);
  const l = Number(document.getElementById("hzLikelihood").value);
  const score = s * l;
  const el = document.getElementById("liveRiskPreview");
  if (score >= 15) {
    el.className = "font-mono-code font-bold text-red-700";
    el.textContent = `${score} · UNACCEPTABLE (Stop Work)`;
  } else if (score >= 6) {
    el.className = "font-mono-code font-bold text-amber-700";
    el.textContent = `${score} · ALARP (Review)`;
  } else {
    el.className = "font-mono-code font-bold text-emerald-700";
    el.textContent = `${score} · ACCEPTABLE`;
  }
}
document
  .getElementById("hzSeverity")
  .addEventListener("change", updateRiskPreview);
document
  .getElementById("hzLikelihood")
  .addEventListener("change", updateRiskPreview);

document.getElementById("hazardForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const anon = document.getElementById("hzAnon").checked;
  const created = SMSStore.createHazard({
    title: document.getElementById("hzTitle").value.trim(),
    tail: document.getElementById("hzTail").value.trim(),
    ata: document.getElementById("hzAta").value,
    bay: document.getElementById("hzBay").value,
    category: document.getElementById("hzCategory").value,
    severity: Number(document.getElementById("hzSeverity").value),
    likelihood: Number(document.getElementById("hzLikelihood").value),
    reporter: anon ? "Anonymous (Protected)" : "Eng. MRO Staff",
    description: document.getElementById("hzDesc").value.trim(),
  });
  e.target.reset();
  updateRiskPreview();
  renderAll();
  showToast(`Hazard ${created.id} logged`);
});

document
  .getElementById("hazardSearch")
  .addEventListener("input", renderHazardTable);
document
  .getElementById("hazardStatusFilter")
  .addEventListener("change", renderHazardTable);

document
  .getElementById("clearMatrixFilterBtn")
  .addEventListener("click", () => {
    selectedMatrixCell = null;
    document.getElementById("clearMatrixFilterBtn").classList.add("hidden");
    renderRiskMatrix();
  });

document
  .getElementById("bowtieSelector")
  .addEventListener("change", renderBowTie);

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("detailModal").classList.add("hidden");
});
document.getElementById("saveModalStatusBtn").addEventListener("click", () => {
  const st = document.getElementById("modalStatusSelect").value;
  SMSStore.updateHazardStatus(activeModalHazardId, st);
  document.getElementById("detailModal").classList.add("hidden");
  renderAll();
  showToast(`${activeModalHazardId} updated to ${st}`);
});

document.getElementById("addCapaBtn").addEventListener("click", () => {
  const sel = document.getElementById("capaHazardSelect");
  sel.innerHTML = state.hazards
    .map((h) => `<option value="${h.id}">${h.id} — ${h.tail}</option>`)
    .join("");
  document.getElementById("capaModal").classList.remove("hidden");
});
document
  .getElementById("closeCapaModalBtn")
  .addEventListener("click", () =>
    document.getElementById("capaModal").classList.add("hidden"),
  );
document
  .getElementById("cancelCapaBtn")
  .addEventListener("click", () =>
    document.getElementById("capaModal").classList.add("hidden"),
  );
document.getElementById("capaForm").addEventListener("submit", (e) => {
  e.preventDefault();
  SMSStore.createCapa({
    action: document.getElementById("capaActionInput").value.trim(),
    hazardId: document.getElementById("capaHazardSelect").value,
    dueDate: document.getElementById("capaDueDate").value,
    owner: document.getElementById("capaOwnerInput").value.trim(),
  });
  e.target.reset();
  document.getElementById("capaModal").classList.add("hidden");
  renderAll();
  showToast("CAPA created");
});

document.getElementById("mocForm").addEventListener("submit", (e) => {
  e.preventDefault();
  SMSStore.createMoc({
    title: document.getElementById("mocTitle").value.trim(),
    type: document.getElementById("mocType").value,
    owner: document.getElementById("mocOwner").value.trim(),
  });
  e.target.reset();
  renderAll();
  showToast("MOC logged for SRB review");
});

document.getElementById("loadAs1282Btn").addEventListener("click", () => {
  const sim = SMSStore.createHazard({
    title:
      "AS1282 Case: Left MED plug opened without parts-removal log; 4 retaining bolts missing",
    tail: "N704AL (B737-9 MAX)",
    ata: "ATA 52 - Doors",
    bay: "Bay 02",
    category: "Shift Handover",
    severity: 5,
    likelihood: 4,
    reporter: "Line Technician (Just Culture)",
    description:
      "NTSB DCA24MA063 reference scenario: Plug opened by Team A, closed by Team B without removal record. Risk Score 20 triggers immediate Stop Work & RII hold.",
  });
  renderAll();
  showToast(`AS1282 hazard ${sim.id} added to Risk Matrix (Score 20)`);
  switchView("matrix");
});

function downloadCsv() {
  const headers = [
    "ID",
    "Date",
    "Title",
    "Tail",
    "ATA",
    "Bay",
    "Category",
    "Severity",
    "Likelihood",
    "RiskScore",
    "Status",
  ];
  const rows = state.hazards.map((h) =>
    [
      h.id,
      h.date,
      `"${h.title.replace(/"/g, '""')}"`,
      h.tail,
      h.ata,
      h.bay,
      h.category,
      h.severity,
      h.likelihood,
      h.severity * h.likelihood,
      h.status,
    ].join(","),
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
    type: "text/csv",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "safehangar_hazards_2026-12-12.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported Hazards CSV");
}

document
  .getElementById("exportCsvTopBtn")
  .addEventListener("click", downloadCsv);
document.getElementById("exportCsvBtn").addEventListener("click", downloadCsv);

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "safehangar_sms_export_2026-12-12.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported JSON dataset");
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState();
  selectedMatrixCell = null;
  renderAll();
  showToast("Reset to default 2026 MRO records");
});

window.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  renderAll();
});
