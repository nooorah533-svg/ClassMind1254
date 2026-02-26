import { useState, useEffect, useRef } from "react";

// ============================================================
// 🏆 مسابقة التحصيلي الكبرى - Ultra Black Edition
// Complete AI-Powered Competition Ecosystem
// ============================================================

const MOCK_STUDENTS = [
  { id: 1, name: "سارة الأحمدي", class: "3A", total_score: 2840, rank: 1, engagement_score: 97, improvement_velocity: 8.2, win_probability: 84, badges: ["dominator","fastest_climber"], energy_level: 95, trend: "up", avatar: "SA" },
  { id: 2, name: "محمد العتيبي", class: "3B", total_score: 2790, rank: 2, engagement_score: 89, improvement_velocity: 12.5, win_probability: 71, badges: ["comeback_queen","fastest_climber"], energy_level: 88, trend: "up", avatar: "ME" },
  { id: 3, name: "نورة السالم", class: "3A", total_score: 2745, rank: 3, engagement_score: 76, improvement_velocity: 5.1, win_probability: 58, badges: ["silent_achiever"], energy_level: 72, trend: "stable", avatar: "NS" },
  { id: 4, name: "عبدالله الدوسري", class: "3C", total_score: 2700, rank: 4, engagement_score: 91, improvement_velocity: 15.3, win_probability: 52, badges: ["fastest_climber"], energy_level: 85, trend: "up", avatar: "AD" },
  { id: 5, name: "ريم الزهراني", class: "3B", total_score: 2620, rank: 5, engagement_score: 65, improvement_velocity: -2.1, win_probability: 31, badges: ["silent_achiever"], energy_level: 55, trend: "down", avatar: "RZ" },
  { id: 6, name: "خالد المطيري", class: "3C", total_score: 2580, rank: 6, engagement_score: 70, improvement_velocity: 3.8, win_probability: 22, badges: [], energy_level: 60, trend: "stable", avatar: "KM" },
  { id: 7, name: "هند الشمري", class: "3A", total_score: 2510, rank: 7, engagement_score: 55, improvement_velocity: -5.4, win_probability: 14, badges: [], energy_level: 40, trend: "down", avatar: "HS" },
  { id: 8, name: "فيصل الغامدي", class: "3D", total_score: 2480, rank: 8, engagement_score: 82, improvement_velocity: 9.7, win_probability: 18, badges: ["comeback_queen"], energy_level: 78, trend: "up", avatar: "FG" },
];

const WEEKLY_DATA = [
  { week: "أسبوع 1", sara: 380, mohammed: 350, noura: 360, avg: 345 },
  { week: "أسبوع 2", sara: 390, mohammed: 375, noura: 355, avg: 352 },
  { week: "أسبوع 3", sara: 405, mohammed: 410, noura: 370, avg: 365 },
  { week: "أسبوع 4", sara: 420, mohammed: 395, noura: 362, avg: 358 },
  { week: "أسبوع 5", sara: 445, mohammed: 430, noura: 378, avg: 371 },
  { week: "أسبوع 6", sara: 460, mohammed: 455, noura: 380, avg: 374 },
  { week: "أسبوع 7", sara: 480, mohammed: 470, noura: 390, avg: 380 },
];

const ALERTS = [
  { type: "danger", icon: "⚠️", title: "انخفاض حاد في الأداء", desc: "هند الشمري: تراجع 5.4 نقطة هذا الأسبوع", time: "منذ 12 دقيقة" },
  { type: "warning", icon: "📉", title: "تراجع التحفيز", desc: "ريم الزهراني: معدل تسجيل الدخول انخفض 60%", time: "منذ 45 دقيقة" },
  { type: "success", icon: "🚀", title: "صعود استثنائي", desc: "محمد العتيبي: تحسن 15.3 نقطة — أسرع متسلق!", time: "منذ ساعة" },
  { type: "info", icon: "🎯", title: "تقارب تنافسي", desc: "الفارق بين المركز 1-4 أقل من 140 نقطة!", time: "منذ 2 ساعة" },
];

// ============================================================
// AI LOGIC ALGORITHMS
// ============================================================

function calcImprovementVelocity(scores) {
  if (scores.length < 2) return 0;
  const recent = scores.slice(-3);
  const diffs = recent.slice(1).map((s, i) => s - recent[i]);
  return diffs.reduce((a, b) => a + b, 0) / diffs.length;
}

function calcEngagementScore(loginFreq, consistency, scoreImprovement) {
  return Math.min(100, Math.round(
    loginFreq * 0.35 + consistency * 0.35 + scoreImprovement * 0.30
  ));
}

function calcWinProbability(rank, velocity, engagement, totalStudents) {
  const rankFactor = ((totalStudents - rank + 1) / totalStudents) * 40;
  const velocityFactor = Math.min(30, Math.max(0, velocity * 2));
  const engagementFactor = (engagement / 100) * 30;
  return Math.min(99, Math.max(1, Math.round(rankFactor + velocityFactor + engagementFactor)));
}

function calcPsychMotivationIndex(streak, badges, rivalGap) {
  const streakBonus = Math.min(30, streak * 5);
  const badgeBonus = badges.length * 8;
  const rivalPressure = Math.max(0, 30 - rivalGap * 2);
  return Math.min(100, streakBonus + badgeBonus + rivalPressure);
}

// ============================================================
// COMPONENTS
// ============================================================

function GlowBadge({ type }) {
  const map = {
    dominator: { icon: "🏆", label: "المهيمن", color: "#FFD700" },
    fastest_climber: { icon: "🚀", label: "الأسرع صعوداً", color: "#9D4EDD" },
    silent_achiever: { icon: "🌙", label: "المتحقق الصامت", color: "#4CC9F0" },
    comeback_queen: { icon: "👑", label: "العودة الملكية", color: "#F72585" },
  };
  const b = map[type];
  if (!b) return null;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      background: `${b.color}18`, border: `1px solid ${b.color}44`,
      borderRadius: 20, padding: "2px 10px", fontSize: 11,
      color: b.color, fontWeight: 700, marginLeft: 4,
    }}>
      {b.icon} {b.label}
    </span>
  );
}

function TrendArrow({ trend }) {
  if (trend === "up") return <span style={{ color: "#00FF87", fontSize: 18 }}>↑</span>;
  if (trend === "down") return <span style={{ color: "#FF4444", fontSize: 18 }}>↓</span>;
  return <span style={{ color: "#888", fontSize: 18 }}>→</span>;
}

function EnergyBar({ value, color = "#9D4EDD" }) {
  return (
    <div style={{ background: "#1a1a2e", borderRadius: 10, height: 8, width: "100%", overflow: "hidden", position: "relative" }}>
      <div style={{
        width: `${value}%`, height: "100%", borderRadius: 10,
        background: `linear-gradient(90deg, ${color}, ${color}88)`,
        boxShadow: `0 0 8px ${color}`,
        transition: "width 1s ease",
        animation: "pulse 2s ease-in-out infinite",
      }} />
    </div>
  );
}

function MiniSparkline({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const h = 40, w = 120;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min + 1)) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function RadarChart({ student }) {
  const metrics = [
    { label: "الأداء", val: student.total_score / 30 },
    { label: "التفاعل", val: student.engagement_score },
    { label: "الطاقة", val: student.energy_level },
    { label: "التحسن", val: Math.max(0, student.improvement_velocity * 5) },
    { label: "الفوز", val: student.win_probability },
  ];
  const cx = 80, cy = 80, r = 60;
  const angleStep = (2 * Math.PI) / metrics.length;
  const points = metrics.map((m, i) => {
    const angle = -Math.PI / 2 + i * angleStep;
    const rv = (m.val / 100) * r;
    return { x: cx + rv * Math.cos(angle), y: cy + rv * Math.sin(angle), lx: cx + (r + 18) * Math.cos(angle), ly: cy + (r + 18) * Math.sin(angle), label: m.label };
  });
  const poly = points.map(p => `${p.x},${p.y}`).join(" ");
  const axes = metrics.map((_, i) => {
    const angle = -Math.PI / 2 + i * angleStep;
    return { x2: cx + r * Math.cos(angle), y2: cy + r * Math.sin(angle) };
  });
  return (
    <svg width={160} height={160}>
      {[0.25, 0.5, 0.75, 1].map(frac => {
        const hexPts = metrics.map((_, i) => {
          const angle = -Math.PI / 2 + i * angleStep;
          return `${cx + r * frac * Math.cos(angle)},${cy + r * frac * Math.sin(angle)}`;
        }).join(" ");
        return <polygon key={frac} points={hexPts} fill="none" stroke="#333" strokeWidth="1" />;
      })}
      {axes.map((a, i) => <line key={i} x1={cx} y1={cy} x2={a.x2} y2={a.y2} stroke="#333" strokeWidth="1" />)}
      <polygon points={poly} fill="#9D4EDD33" stroke="#9D4EDD" strokeWidth="2" />
      {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3} fill="#9D4EDD" />)}
      {points.map((p, i) => (
        <text key={i} x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="#aaa">{p.label}</text>
      ))}
    </svg>
  );
}

// ============================================================
// MAIN APP
// ============================================================

export default function TahsiliUltraBlack() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [tensionLevel, setTensionLevel] = useState(78);
  const [doublePoints, setDoublePoints] = useState(false);
  const [hiddenChallenge, setHiddenChallenge] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(7);
  const [alertVisible, setAlertVisible] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 3000);
    return () => clearInterval(t);
  }, []);

  // countdown: fake 3 days 14 hours
  const daysLeft = 3, hoursLeft = 14, minsLeft = 27;

  const styles = {
    root: {
      fontFamily: "'Tajawal', 'Cairo', 'Segoe UI', sans-serif",
      direction: "rtl",
      background: "#050508",
      minHeight: "100vh",
      color: "#E8E8F0",
      position: "relative",
      overflow: "hidden",
    },
    // Animated background
    bgGrid: {
      position: "fixed", inset: 0, zIndex: 0, opacity: 0.04,
      backgroundImage: `linear-gradient(#9D4EDD 1px, transparent 1px), linear-gradient(90deg, #9D4EDD 1px, transparent 1px)`,
      backgroundSize: "40px 40px",
      pointerEvents: "none",
    },
    bgGlow1: {
      position: "fixed", width: 600, height: 600, borderRadius: "50%",
      background: "radial-gradient(circle, #9D4EDD22 0%, transparent 70%)",
      top: -200, right: -200, zIndex: 0, pointerEvents: "none",
    },
    bgGlow2: {
      position: "fixed", width: 400, height: 400, borderRadius: "50%",
      background: "radial-gradient(circle, #FFD70011 0%, transparent 70%)",
      bottom: -100, left: -100, zIndex: 0, pointerEvents: "none",
    },
    container: { position: "relative", zIndex: 1, maxWidth: 1400, margin: "0 auto", padding: "0 20px" },
    // Header
    header: {
      background: "linear-gradient(135deg, #0D0D1A 0%, #12122A 50%, #0D0D1A 100%)",
      borderBottom: "1px solid #9D4EDD33",
      padding: "0 40px",
      position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 4px 30px #9D4EDD22",
    },
    headerInner: { maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 },
    logo: { display: "flex", alignItems: "center", gap: 12 },
    logoIcon: {
      width: 42, height: 42, borderRadius: 10,
      background: "linear-gradient(135deg, #9D4EDD, #FFD700)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 20, boxShadow: "0 0 20px #9D4EDD55",
    },
    logoText: { fontWeight: 900, fontSize: 18, lineHeight: 1.1 },
    logoSub: { fontSize: 11, color: "#9D4EDD", letterSpacing: 2 },
    nav: { display: "flex", gap: 4 },
    navBtn: (active) => ({
      padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer",
      fontSize: 13, fontWeight: 700, fontFamily: "inherit",
      background: active ? "linear-gradient(135deg, #9D4EDD, #7B2FBE)" : "transparent",
      color: active ? "#fff" : "#888",
      boxShadow: active ? "0 0 15px #9D4EDD55" : "none",
      transition: "all 0.2s",
    }),
    liveChip: {
      display: "flex", alignItems: "center", gap: 6,
      background: "#FF000015", border: "1px solid #FF000044",
      borderRadius: 20, padding: "4px 12px", fontSize: 12, color: "#FF4444",
    },
    liveDot: {
      width: 7, height: 7, borderRadius: "50%", background: "#FF4444",
      animation: "blink 1s ease-in-out infinite",
    },
    // Sections
    section: { padding: "24px 0" },
    grid4: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 },
    grid3: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 },
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
    card: (accent = "#9D4EDD") => ({
      background: "linear-gradient(135deg, #0D0D1A 0%, #0F0F20 100%)",
      border: `1px solid ${accent}33`,
      borderRadius: 16, padding: 20,
      boxShadow: `0 4px 20px ${accent}11`,
      position: "relative", overflow: "hidden",
    }),
    cardAccent: (color) => ({
      position: "absolute", top: 0, right: 0, width: 3, height: "100%",
      background: `linear-gradient(180deg, ${color}, transparent)`,
    }),
    statNum: { fontSize: 32, fontWeight: 900, lineHeight: 1 },
    statLabel: { fontSize: 12, color: "#888", marginTop: 4 },
    statChange: (positive) => ({ fontSize: 12, color: positive ? "#00FF87" : "#FF4444", marginTop: 4 }),
    // Leaderboard
    leaderCard: (rank) => ({
      display: "flex", alignItems: "center", gap: 14,
      background: rank === 1 ? "linear-gradient(135deg, #FFD70011, #9D4EDD11)"
        : rank === 2 ? "linear-gradient(135deg, #C0C0C011, #0D0D1A)"
        : rank === 3 ? "linear-gradient(135deg, #CD7F3211, #0D0D1A)"
        : "linear-gradient(135deg, #0D0D1A, #0F0F20)",
      border: rank === 1 ? "1px solid #FFD70044" : rank <= 3 ? "1px solid #9D4EDD33" : "1px solid #1a1a30",
      borderRadius: 12, padding: "14px 16px",
      cursor: "pointer", transition: "all 0.2s",
      position: "relative", overflow: "hidden",
      boxShadow: rank === 1 ? "0 4px 20px #FFD70022" : "none",
    }),
    rankBadge: (rank) => ({
      width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 900, fontSize: 16,
      background: rank === 1 ? "linear-gradient(135deg, #FFD700, #FFA500)" :
        rank === 2 ? "linear-gradient(135deg, #C0C0C0, #A0A0A0)" :
        rank === 3 ? "linear-gradient(135deg, #CD7F32, #A0522D)" :
        "#1a1a2e",
      color: rank <= 3 ? "#000" : "#666",
      boxShadow: rank === 1 ? "0 0 15px #FFD70055" : "none",
      flexShrink: 0,
    }),
    avatar: (color = "#9D4EDD") => ({
      width: 40, height: 40, borderRadius: "50%",
      background: `linear-gradient(135deg, ${color}, ${color}88)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 700, fontSize: 14, flexShrink: 0,
      border: `2px solid ${color}44`,
    }),
    // Alert card
    alertCard: (type) => {
      const colors = { danger: "#FF4444", warning: "#FFB800", success: "#00FF87", info: "#4CC9F0" };
      const c = colors[type] || "#9D4EDD";
      return {
        background: `${c}08`, border: `1px solid ${c}33`,
        borderRadius: 12, padding: "14px 16px", marginBottom: 10,
        borderRight: `3px solid ${c}`,
      };
    },
    // Control buttons
    controlBtn: (active, color = "#9D4EDD") => ({
      padding: "12px 20px", borderRadius: 10, border: `1px solid ${active ? color : "#333"}`,
      background: active ? `${color}22` : "#0D0D1A",
      color: active ? color : "#888",
      cursor: "pointer", fontSize: 13, fontWeight: 700,
      fontFamily: "inherit", transition: "all 0.2s", width: "100%",
      boxShadow: active ? `0 0 15px ${color}33` : "none",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    }),
    sectionTitle: {
      fontSize: 14, fontWeight: 700, color: "#9D4EDD",
      letterSpacing: 2, textTransform: "uppercase", marginBottom: 16,
      display: "flex", alignItems: "center", gap: 8,
    },
    // Win prob bar
    probBar: (pct) => ({
      height: 10, borderRadius: 10, overflow: "hidden",
      background: "#1a1a2e", position: "relative",
    }),
    // Student detail modal
    modal: {
      position: "fixed", inset: 0, background: "#000000CC",
      zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
      backdropFilter: "blur(4px)",
    },
    modalCard: {
      background: "linear-gradient(135deg, #0D0D1A, #12122A)",
      border: "1px solid #9D4EDD44",
      borderRadius: 20, padding: 32, width: 600, maxHeight: "90vh",
      overflow: "auto", boxShadow: "0 20px 80px #9D4EDD33",
      position: "relative",
    },
  };

  const tabs = [
    { id: "dashboard", label: "🏠 لوحة القيادة" },
    { id: "leaderboard", label: "🏆 المتصدرون" },
    { id: "analytics", label: "📊 التحليلات الذكية" },
    { id: "control", label: "⚙️ مركز التحكم" },
    { id: "alerts", label: `🔔 التنبيهات (${ALERTS.length})` },
  ];

  const totalStudents = MOCK_STUDENTS.length;
  const avgScore = Math.round(MOCK_STUDENTS.reduce((a, b) => a + b.total_score, 0) / totalStudents);
  const avgEngagement = Math.round(MOCK_STUDENTS.reduce((a, b) => a + b.engagement_score, 0) / totalStudents);
  const atRisk = MOCK_STUDENTS.filter(s => s.improvement_velocity < 0).length;

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;700;900&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.7} }
        @keyframes glow { 0%,100%{box-shadow:0 0 10px #9D4EDD44} 50%{box-shadow:0 0 25px #9D4EDD88} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes slideIn { from{transform:translateX(30px);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0D0D1A; }
        ::-webkit-scrollbar-thumb { background: #9D4EDD44; border-radius: 3px; }
        .leadercard:hover { transform: translateX(-4px); box-shadow: 0 4px 20px #9D4EDD22 !important; }
        .ctrl-btn:hover { opacity: 0.85; transform: scale(1.02); }
        .tab-btn:hover { color: #ccc !important; }
        .student-row:hover { background: #9D4EDD11 !important; }
      `}</style>

      <div style={styles.bgGrid} />
      <div style={styles.bgGlow1} />
      <div style={styles.bgGlow2} />

      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>🏆</div>
            <div>
              <div style={styles.logoText}>مسابقة التحصيلي الكبرى</div>
              <div style={styles.logoSub}>ULTRA BLACK EDITION</div>
            </div>
          </div>

          <nav style={styles.nav}>
            {tabs.map(t => (
              <button key={t.id} className="tab-btn" style={styles.navBtn(activeTab === t.id)} onClick={() => setActiveTab(t.id)}>
                {t.label}
              </button>
            ))}
          </nav>

          <div style={styles.liveChip}>
            <div style={styles.liveDot} />
            <span>مباشر</span>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div style={styles.container}>
        {activeTab === "dashboard" && <DashboardTab styles={styles} students={MOCK_STUDENTS} avgScore={avgScore} avgEngagement={avgEngagement} atRisk={atRisk} daysLeft={daysLeft} hoursLeft={hoursLeft} minsLeft={minsLeft} tensionLevel={tensionLevel} currentWeek={currentWeek} doublePoints={doublePoints} hiddenChallenge={hiddenChallenge} tick={tick} onSelectStudent={setSelectedStudent} />}
        {activeTab === "leaderboard" && <LeaderboardTab styles={styles} students={MOCK_STUDENTS} onSelect={setSelectedStudent} />}
        {activeTab === "analytics" && <AnalyticsTab styles={styles} students={MOCK_STUDENTS} weeklyData={WEEKLY_DATA} />}
        {activeTab === "control" && <ControlTab styles={styles} tensionLevel={tensionLevel} setTensionLevel={setTensionLevel} doublePoints={doublePoints} setDoublePoints={setDoublePoints} hiddenChallenge={hiddenChallenge} setHiddenChallenge={setHiddenChallenge} currentWeek={currentWeek} />}
        {activeTab === "alerts" && <AlertsTab styles={styles} alerts={ALERTS} />}
      </div>

      {/* STUDENT MODAL */}
      {selectedStudent && (
        <div style={styles.modal} onClick={() => setSelectedStudent(null)}>
          <div style={styles.modalCard} onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedStudent(null)} style={{
              position: "absolute", top: 16, left: 16, background: "none", border: "none",
              color: "#888", cursor: "pointer", fontSize: 20,
            }}>✕</button>
            <StudentDetailModal student={selectedStudent} styles={styles} />
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// DASHBOARD TAB
// ============================================================
function DashboardTab({ styles, students, avgScore, avgEngagement, atRisk, daysLeft, hoursLeft, minsLeft, tensionLevel, currentWeek, doublePoints, hiddenChallenge, tick, onSelectStudent }) {
  const leader = students[0];
  const fastestClimber = [...students].sort((a, b) => b.improvement_velocity - a.improvement_velocity)[0];

  return (
    <div style={styles.section}>
      {/* Top KPI row */}
      <div style={{ ...styles.grid4, marginBottom: 16 }}>
        {/* Countdown */}
        <div style={{ ...styles.card("#FFD700"), animation: "glow 3s ease-in-out infinite" }}>
          <div style={styles.cardAccent("#FFD700")} />
          <div style={{ fontSize: 11, color: "#FFD700", fontWeight: 700, marginBottom: 8, letterSpacing: 2 }}>⏳ الوقت المتبقي</div>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ ...styles.statNum, color: "#FFD700", fontSize: 28 }}>{daysLeft}</div>
              <div style={{ fontSize: 10, color: "#888" }}>يوم</div>
            </div>
            <div style={{ color: "#FFD700", fontSize: 24, marginBottom: 4 }}>:</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ ...styles.statNum, color: "#FFD700", fontSize: 28 }}>{String(hoursLeft).padStart(2,"0")}</div>
              <div style={{ fontSize: 10, color: "#888" }}>ساعة</div>
            </div>
            <div style={{ color: "#FFD700", fontSize: 24, marginBottom: 4 }}>:</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ ...styles.statNum, color: "#FFD700", fontSize: 28 }}>{String(minsLeft).padStart(2,"0")}</div>
              <div style={{ fontSize: 10, color: "#888" }}>دقيقة</div>
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <EnergyBar value={(daysLeft / 7) * 100} color="#FFD700" />
          </div>
        </div>

        {/* Competition Heat */}
        <div style={styles.card("#FF4444")}>
          <div style={styles.cardAccent("#FF4444")} />
          <div style={{ fontSize: 11, color: "#FF4444", fontWeight: 700, marginBottom: 8, letterSpacing: 2 }}>🔥 حرارة المنافسة</div>
          <div style={{ ...styles.statNum, color: "#FF4444" }}>{tensionLevel}%</div>
          <div style={styles.statLabel}>مستوى التوتر التنافسي</div>
          <div style={{ marginTop: 10 }}>
            <EnergyBar value={tensionLevel} color="#FF4444" />
          </div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 6 }}>
            {tensionLevel > 80 ? "🔥 مشتعل" : tensionLevel > 50 ? "⚡ نشط" : "❄️ هادئ"}
          </div>
        </div>

        {/* Total Students */}
        <div style={styles.card("#4CC9F0")}>
          <div style={styles.cardAccent("#4CC9F0")} />
          <div style={{ fontSize: 11, color: "#4CC9F0", fontWeight: 700, marginBottom: 8, letterSpacing: 2 }}>👥 المشاركون</div>
          <div style={{ ...styles.statNum, color: "#4CC9F0" }}>248</div>
          <div style={styles.statLabel}>طالب منافس</div>
          <div style={{ marginTop: 6, display: "flex", gap: 8 }}>
            <span style={{ fontSize: 11, color: "#00FF87" }}>● {Math.round(248 * 0.72)} نشط الآن</span>
          </div>
        </div>

        {/* At Risk */}
        <div style={styles.card("#FF4444")}>
          <div style={styles.cardAccent("#FF4444")} />
          <div style={{ fontSize: 11, color: "#FF8800", fontWeight: 700, marginBottom: 8, letterSpacing: 2 }}>⚠️ بحاجة تدخل</div>
          <div style={{ ...styles.statNum, color: "#FF8800" }}>{atRisk}</div>
          <div style={styles.statLabel}>طالب في خطر الانسحاب</div>
          <div style={{ marginTop: 6, fontSize: 11, color: "#888" }}>أداء متراجع هذا الأسبوع</div>
        </div>
      </div>

      {/* Main content grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: 16 }}>
        {/* Leaderboard preview */}
        <div style={styles.card()}>
          <div style={styles.cardAccent("#9D4EDD")} />
          <div style={{ ...styles.sectionTitle, marginBottom: 14 }}>🏆 قائمة المتصدرين — مباشر</div>
          {students.slice(0, 5).map((s, i) => (
            <div key={s.id} className="leadercard" onClick={() => onSelectStudent(s)}
              style={{ ...styles.leaderCard(s.rank), marginBottom: 8, cursor: "pointer", transition: "all 0.2s" }}>
              <div style={styles.rankBadge(s.rank)}>{s.rank <= 3 ? ["🥇","🥈","🥉"][s.rank-1] : s.rank}</div>
              <div style={styles.avatar()}>{s.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
                  {s.name} <TrendArrow trend={s.trend} />
                </div>
                <div style={{ fontSize: 11, color: "#888" }}>{s.class}</div>
                <div style={{ marginTop: 4 }}>
                  {s.badges.slice(0, 1).map(b => <GlowBadge key={b} type={b} />)}
                </div>
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 900, fontSize: 18, color: s.rank === 1 ? "#FFD700" : "#E8E8F0" }}>
                  {s.total_score.toLocaleString()}
                </div>
                <div style={{ fontSize: 11, color: s.win_probability > 60 ? "#00FF87" : "#888" }}>
                  فرصة الفوز: {s.win_probability}%
                </div>
                <div style={{ width: 80, marginTop: 4 }}>
                  <EnergyBar value={s.win_probability} color={s.rank === 1 ? "#FFD700" : "#9D4EDD"} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* AI Winner Prediction */}
          <div style={{ ...styles.card("#FFD700"), background: "linear-gradient(135deg, #FFD70008, #0D0D1A)" }}>
            <div style={styles.cardAccent("#FFD700")} />
            <div style={{ fontSize: 11, color: "#FFD700", fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>🤖 توقع الذكاء الاصطناعي</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ ...styles.avatar("#FFD700"), width: 50, height: 50, fontSize: 16 }}>{leader.avatar}</div>
              <div>
                <div style={{ fontWeight: 900, fontSize: 16 }}>{leader.name}</div>
                <div style={{ fontSize: 12, color: "#888" }}>الأوفر حظاً بالفوز</div>
              </div>
              <div style={{ marginRight: "auto", textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#FFD700" }}>{leader.win_probability}%</div>
                <div style={{ fontSize: 10, color: "#888" }}>احتمالية الفوز</div>
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <EnergyBar value={leader.win_probability} color="#FFD700" />
            </div>
          </div>

          {/* Fastest Climber */}
          <div style={{ ...styles.card("#00FF87"), background: "linear-gradient(135deg, #00FF8708, #0D0D1A)" }}>
            <div style={styles.cardAccent("#00FF87")} />
            <div style={{ fontSize: 11, color: "#00FF87", fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>🚀 أسرع متسلق هذا الأسبوع</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ ...styles.avatar("#00FF87"), width: 48, height: 48 }}>{fastestClimber.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{fastestClimber.name}</div>
                <div style={{ fontSize: 12, color: "#888" }}>{fastestClimber.class}</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#00FF87" }}>+{fastestClimber.improvement_velocity.toFixed(1)}</div>
                <div style={{ fontSize: 10, color: "#888" }}>نقطة/أسبوع</div>
              </div>
            </div>
          </div>

          {/* Active Boosts */}
          <div style={styles.card()}>
            <div style={styles.cardAccent("#9D4EDD")} />
            <div style={{ fontSize: 11, color: "#9D4EDD", fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>⚡ التعزيزات النشطة</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13 }}>🎯 مضاعفة النقاط</span>
                <span style={{
                  padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                  background: doublePoints ? "#00FF8722" : "#FF444422",
                  color: doublePoints ? "#00FF87" : "#FF4444",
                  border: `1px solid ${doublePoints ? "#00FF8744" : "#FF444444"}`,
                }}>{doublePoints ? "نشط ✓" : "غير نشط"}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13 }}>🔮 التحدي الخفي</span>
                <span style={{
                  padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                  background: hiddenChallenge ? "#9D4EDD22" : "#FF444422",
                  color: hiddenChallenge ? "#9D4EDD" : "#FF4444",
                  border: `1px solid ${hiddenChallenge ? "#9D4EDD44" : "#FF444444"}`,
                }}>{hiddenChallenge ? "نشط ✓" : "غير نشط"}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13 }}>📡 الأسبوع الحالي</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#FFD700" }}>الأسبوع {currentWeek}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LEADERBOARD TAB
// ============================================================
function LeaderboardTab({ styles, students, onSelect }) {
  const sorted = [...students].sort((a, b) => a.rank - b.rank);

  return (
    <div style={styles.section}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 28, fontWeight: 900, background: "linear-gradient(90deg, #FFD700, #9D4EDD, #FFD700)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          🏆 لوحة المتصدرين الكاملة
        </div>
        <div style={{ color: "#888", marginTop: 4 }}>الأسبوع 7 — التصنيف المباشر</div>
      </div>

      {/* Top 3 podium */}
      <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 32, alignItems: "flex-end" }}>
        {[sorted[1], sorted[0], sorted[2]].map((s, podiumIdx) => {
          const heights = [160, 200, 140];
          const colors = ["#C0C0C0", "#FFD700", "#CD7F32"];
          const ranks = [2, 1, 3];
          return (
            <div key={s.id} onClick={() => onSelect(s)} style={{
              textAlign: "center", cursor: "pointer",
              animation: "float 3s ease-in-out infinite",
              animationDelay: `${podiumIdx * 0.5}s`,
            }}>
              <div style={{ marginBottom: 8 }}>
                <div style={{ ...styles.avatar(colors[podiumIdx]), width: 56, height: 56, fontSize: 18, margin: "0 auto", border: `2px solid ${colors[podiumIdx]}`, boxShadow: `0 0 20px ${colors[podiumIdx]}44` }}>
                  {s.avatar}
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, marginTop: 6 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: colors[podiumIdx], fontWeight: 900 }}>{s.total_score.toLocaleString()}</div>
              </div>
              <div style={{
                width: 100, height: heights[podiumIdx],
                background: `linear-gradient(180deg, ${colors[podiumIdx]}44, ${colors[podiumIdx]}11)`,
                border: `1px solid ${colors[podiumIdx]}44`,
                borderRadius: "8px 8px 0 0",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28, fontWeight: 900, color: colors[podiumIdx],
                boxShadow: `0 -4px 20px ${colors[podiumIdx]}33`,
              }}>
                {ranks[podiumIdx]}
              </div>
            </div>
          );
        })}
      </div>

      {/* Full list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {sorted.map(s => (
          <div key={s.id} className="leadercard" onClick={() => onSelect(s)} style={{
            ...styles.leaderCard(s.rank),
            display: "grid", gridTemplateColumns: "50px 50px 1fr 120px 120px 100px 120px",
            alignItems: "center", gap: 12, transition: "all 0.2s",
          }}>
            <div style={styles.rankBadge(s.rank)}>{s.rank <= 3 ? ["🥇","🥈","🥉"][s.rank-1] : s.rank}</div>
            <div style={styles.avatar()}>{s.avatar}</div>
            <div>
              <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>{s.name} <TrendArrow trend={s.trend} /></div>
              <div style={{ fontSize: 11, color: "#888" }}>
                {s.badges.map(b => <GlowBadge key={b} type={b} />)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#888" }}>الدرجة</div>
              <div style={{ fontWeight: 900, fontSize: 16, color: s.rank === 1 ? "#FFD700" : "#E8E8F0" }}>{s.total_score.toLocaleString()}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#888" }}>سرعة التحسن</div>
              <div style={{ fontWeight: 700, color: s.improvement_velocity > 0 ? "#00FF87" : "#FF4444" }}>
                {s.improvement_velocity > 0 ? "+" : ""}{s.improvement_velocity.toFixed(1)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>الطاقة</div>
              <EnergyBar value={s.energy_level} />
              <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>{s.energy_level}%</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: s.win_probability > 60 ? "#00FF87" : s.win_probability > 40 ? "#FFD700" : "#888" }}>
                {s.win_probability}%
              </div>
              <div style={{ fontSize: 10, color: "#888" }}>احتمالية الفوز</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ANALYTICS TAB
// ============================================================
function AnalyticsTab({ styles, students, weeklyData }) {
  const maxScore = 3000;
  const barColors = ["#FFD700", "#9D4EDD", "#4CC9F0", "#00FF87", "#FF4444", "#FF8800", "#F72585", "#00B4D8"];

  return (
    <div style={styles.section}>
      <div style={styles.grid2}>
        {/* Performance Chart */}
        <div style={styles.card()}>
          <div style={styles.cardAccent("#9D4EDD")} />
          <div style={styles.sectionTitle}>📈 منحنى الأداء الأسبوعي</div>
          <div style={{ position: "relative", height: 200 }}>
            {/* Y axis lines */}
            {[0, 50, 100].map(pct => (
              <div key={pct} style={{
                position: "absolute", left: 0, right: 0,
                bottom: `${pct}%`, borderTop: "1px solid #1a1a30",
                display: "flex", alignItems: "center",
              }}>
                <span style={{ fontSize: 9, color: "#444", position: "absolute", right: -2 }}>{Math.round(pct * 5)}</span>
              </div>
            ))}
            {/* Bars */}
            <div style={{ display: "flex", alignItems: "flex-end", height: "100%", gap: 6, paddingRight: 20 }}>
              {weeklyData.map((w, i) => {
                const lines = [
                  { key: "sara", color: "#FFD700" },
                  { key: "mohammed", color: "#9D4EDD" },
                  { key: "noura", color: "#4CC9F0" },
                  { key: "avg", color: "#444" },
                ];
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                    <div style={{ display: "flex", gap: 1, alignItems: "flex-end", height: 160 }}>
                      {lines.map(l => (
                        <div key={l.key} style={{
                          width: 8,
                          height: (w[l.key] / 500) * 160,
                          background: l.color,
                          borderRadius: "3px 3px 0 0",
                          opacity: l.key === "avg" ? 0.3 : 1,
                          boxShadow: l.key !== "avg" ? `0 0 6px ${l.color}` : "none",
                          transition: "height 0.5s ease",
                        }} />
                      ))}
                    </div>
                    <div style={{ fontSize: 9, color: "#666", marginTop: 4 }}>{w.week.split(" ")[1]}</div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Legend */}
          <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
            {[["#FFD700","سارة"],["#9D4EDD","محمد"],["#4CC9F0","نورة"],["#444","المتوسط"]].map(([c,n]) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                <span style={{ fontSize: 11, color: "#888" }}>{n}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Heatmap */}
        <div style={styles.card("#4CC9F0")}>
          <div style={styles.cardAccent("#4CC9F0")} />
          <div style={styles.sectionTitle}>🔥 خريطة حرارة التفاعل</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {students.map(s => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 12, width: 100, color: "#aaa", textAlign: "right", flexShrink: 0 }}>{s.name.split(" ")[0]}</div>
                <div style={{ flex: 1, background: "#1a1a2e", borderRadius: 6, height: 18, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${s.engagement_score}%`,
                    background: `linear-gradient(90deg, 
                      ${s.engagement_score > 80 ? "#00FF87" : s.engagement_score > 60 ? "#FFD700" : "#FF4444"}, 
                      ${s.engagement_score > 80 ? "#00FF8766" : s.engagement_score > 60 ? "#FFD70066" : "#FF444466"})`,
                    borderRadius: 6, transition: "width 1s ease",
                    boxShadow: s.engagement_score > 80 ? "0 0 8px #00FF8744" : "none",
                  }} />
                </div>
                <div style={{ fontSize: 11, color: "#888", width: 30, textAlign: "left", flexShrink: 0 }}>{s.engagement_score}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ ...styles.grid2, marginTop: 16 }}>
        {/* Win Probability Distribution */}
        <div style={styles.card("#00FF87")}>
          <div style={styles.cardAccent("#00FF87")} />
          <div style={styles.sectionTitle}>🎯 توزيع احتمالية الفوز</div>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 140 }}>
            {students.map((s, i) => (
              <div key={s.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: 9, color: "#888", marginBottom: 4 }}>{s.win_probability}%</div>
                <div style={{
                  width: "100%", height: (s.win_probability / 100) * 120,
                  background: `linear-gradient(180deg, ${barColors[i]}, ${barColors[i]}44)`,
                  borderRadius: "4px 4px 0 0",
                  boxShadow: `0 0 8px ${barColors[i]}44`,
                  transition: "height 0.8s ease",
                }} />
                <div style={{ fontSize: 9, color: "#666", marginTop: 4 }}>{s.avatar}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Performance Clusters */}
        <div style={styles.card("#F72585")}>
          <div style={styles.cardAccent("#F72585")} />
          <div style={styles.sectionTitle}>🧠 تجميع الأداء بالذكاء الاصطناعي</div>
          {[
            { label: "🔥 المتفوقون", count: 2, color: "#FFD700", students: "سارة، محمد", criteria: "نقاط > 2750 + تفاعل > 85%" },
            { label: "⚡ الصاعدون", count: 3, color: "#9D4EDD", students: "نورة، عبدالله، فيصل", criteria: "سرعة تحسن > 5 نقاط" },
            { label: "⚠️ المحتاجون للدعم", count: 2, color: "#FF8800", students: "ريم، هند", criteria: "تراجع مستمر > أسبوعين" },
            { label: "📊 المستقرون", count: 1, color: "#4CC9F0", students: "خالد", criteria: "تذبذب منخفض" },
          ].map(cluster => (
            <div key={cluster.label} style={{ marginBottom: 12, padding: 10, background: `${cluster.color}08`, borderRadius: 8, border: `1px solid ${cluster.color}22` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: cluster.color }}>{cluster.label}</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: cluster.color }}>{cluster.count}</div>
              </div>
              <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{cluster.students}</div>
              <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>{cluster.criteria}</div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Formula Documentation */}
      <div style={{ ...styles.card("#9D4EDD"), marginTop: 16 }}>
        <div style={styles.cardAccent("#9D4EDD")} />
        <div style={styles.sectionTitle}>⚙️ معادلات الذكاء الاصطناعي المستخدمة</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { title: "سرعة التحسن", formula: "IV = Σ(Sₙ - Sₙ₋₁) / n", desc: "متوسط التحسن على آخر 3 أسابيع" },
            { title: "احتمالية الفوز", formula: "WP = 0.4·RF + 0.3·IV + 0.3·EF", desc: "عامل الترتيب + السرعة + التفاعل" },
            { title: "درجة التفاعل", formula: "ES = 0.35L + 0.35C + 0.30I", desc: "تسجيل الدخول + الاتساق + التحسن" },
            { title: "مؤشر التحفيز", formula: "PMI = min(100, SB + BB + RP)", desc: "المواصلة + الشارات + ضغط المنافس" },
            { title: "تقلب الترتيب", formula: "RVI = σ(rank_changes) / n", desc: "الانحراف المعياري لتغيرات الترتيب" },
            { title: "حرارة المنافسة", formula: "CT = 100 - (gap_avg / max_gap·100)", desc: "عكس متوسط الفجوة بين المتسابقين" },
          ].map(f => (
            <div key={f.title} style={{ background: "#9D4EDD11", border: "1px solid #9D4EDD22", borderRadius: 10, padding: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "#9D4EDD", marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontFamily: "monospace", fontSize: 11, color: "#FFD700", marginBottom: 4 }}>{f.formula}</div>
              <div style={{ fontSize: 10, color: "#666" }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CONTROL TAB
// ============================================================
function ControlTab({ styles, tensionLevel, setTensionLevel, doublePoints, setDoublePoints, hiddenChallenge, setHiddenChallenge, currentWeek }) {
  const [broadcastMsg, setBroadcastMsg] = useState("انتهز الفرصة! المنافسة تشتعل 🔥");
  const [broadcasting, setBroadcasting] = useState(false);
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handleBroadcast = () => {
    setBroadcasting(true);
    setTimeout(() => { setBroadcasting(false); setBroadcastSent(true); setTimeout(() => setBroadcastSent(false), 3000); }, 2000);
  };

  return (
    <div style={styles.section}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: "#9D4EDD" }}>⚙️ مركز التحكم الاستراتيجي</div>
        <div style={{ color: "#888", marginTop: 4 }}>تحكم كامل في بيئة المنافسة</div>
      </div>

      <div style={styles.grid3}>
        {/* Tension Control */}
        <div style={styles.card("#FF4444")}>
          <div style={styles.cardAccent("#FF4444")} />
          <div style={{ fontSize: 11, color: "#FF4444", fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>🔥 مستوى توتر المنافسة</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: "#FF4444", textAlign: "center", marginBottom: 8 }}>{tensionLevel}%</div>
          <input
            type="range" min={0} max={100} value={tensionLevel}
            onChange={e => setTensionLevel(Number(e.target.value))}
            style={{
              width: "100%", accentColor: "#FF4444",
              cursor: "pointer", height: 6,
            }}
          />
          <EnergyBar value={tensionLevel} color="#FF4444" />
          <div style={{ fontSize: 11, color: "#888", marginTop: 6, textAlign: "center" }}>
            {tensionLevel > 80 ? "🔥 مشتعل — طاقة قصوى" : tensionLevel > 50 ? "⚡ نشط — منافسة صحية" : "❄️ هادئ — حفز الطلاب"}
          </div>
        </div>

        {/* Toggles */}
        <div style={styles.card("#9D4EDD")}>
          <div style={styles.cardAccent("#9D4EDD")} />
          <div style={{ fontSize: 11, color: "#9D4EDD", fontWeight: 700, letterSpacing: 2, marginBottom: 16 }}>⚡ التعزيزات والمحفزات</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "🎯 أسبوع مضاعفة النقاط", active: doublePoints, toggle: () => setDoublePoints(!doublePoints), color: "#FFD700" },
              { label: "🔮 تفعيل التحدي الخفي", active: hiddenChallenge, toggle: () => setHiddenChallenge(!hiddenChallenge), color: "#9D4EDD" },
              { label: "🏅 تفعيل المكافآت المفاجئة", active: true, toggle: () => {}, color: "#00FF87" },
              { label: "📢 وضع المنافسة المكثفة", active: tensionLevel > 70, toggle: () => setTensionLevel(90), color: "#FF4444" },
            ].map(item => (
              <button key={item.label} className="ctrl-btn" onClick={item.toggle}
                style={styles.controlBtn(item.active, item.color)}>
                <span>{item.active ? "✓" : "○"}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Broadcast */}
        <div style={styles.card("#4CC9F0")}>
          <div style={styles.cardAccent("#4CC9F0")} />
          <div style={{ fontSize: 11, color: "#4CC9F0", fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>📡 بث رسالة تحفيزية</div>
          <textarea
            value={broadcastMsg}
            onChange={e => setBroadcastMsg(e.target.value)}
            style={{
              width: "100%", background: "#0D0D1A", border: "1px solid #4CC9F044",
              borderRadius: 8, color: "#E8E8F0", padding: 10, fontSize: 13,
              fontFamily: "inherit", resize: "none", height: 80, marginBottom: 10,
            }}
          />
          <button onClick={handleBroadcast} style={{
            width: "100%", padding: "12px", borderRadius: 10,
            background: broadcastSent ? "linear-gradient(135deg,#00FF87,#00CC6A)" : "linear-gradient(135deg,#4CC9F0,#0096C7)",
            border: "none", color: "#000", fontWeight: 900, fontSize: 14,
            cursor: "pointer", fontFamily: "inherit", transition: "all 0.3s",
          }}>
            {broadcasting ? "⏳ جارٍ الإرسال..." : broadcastSent ? "✅ تم الإرسال!" : "📤 إرسال للجميع"}
          </button>
          {broadcastSent && <div style={{ color: "#00FF87", fontSize: 12, textAlign: "center", marginTop: 6 }}>تم إرسال الرسالة لـ 248 طالب</div>}
        </div>
      </div>

      {/* Architecture Documentation */}
      <div style={{ ...styles.card(), marginTop: 20 }}>
        <div style={styles.cardAccent("#9D4EDD")} />
        <div style={styles.sectionTitle}>📁 بنية المشروع الكاملة</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {[
            {
              title: "📱 Flutter Student App",
              color: "#4CC9F0",
              items: [
                "lib/main.dart",
                "lib/screens/home_screen.dart",
                "lib/screens/leaderboard_screen.dart",
                "lib/screens/rival_mode_screen.dart",
                "lib/widgets/energy_bar.dart",
                "lib/widgets/rank_card.dart",
                "lib/services/ai_engine.dart",
                "lib/services/firebase_service.dart",
                "lib/models/student_model.dart",
                "lib/utils/algorithms.dart",
              ]
            },
            {
              title: "🖥 React Admin Dashboard",
              color: "#9D4EDD",
              items: [
                "src/App.jsx",
                "src/pages/Dashboard.jsx",
                "src/pages/Leaderboard.jsx",
                "src/pages/Analytics.jsx",
                "src/pages/Control.jsx",
                "src/components/AIAlerts.jsx",
                "src/components/Charts.jsx",
                "src/hooks/useFirebase.js",
                "src/ai/WinPredictor.js",
                "src/ai/EngagementEngine.js",
              ]
            },
            {
              title: "🔥 Firebase Structure",
              color: "#FFD700",
              items: [
                "firestore/students/{id}",
                "firestore/scores/{id}",
                "firestore/competition_settings",
                "firestore/alerts/{id}",
                "firestore/achievements/{id}",
                "functions/rankingCalculator.js",
                "functions/aiPredictions.js",
                "functions/notificationTrigger.js",
                "storage/avatars/",
                "hosting/admin-dashboard/",
              ]
            },
          ].map(section => (
            <div key={section.title} style={{ background: `${section.color}08`, border: `1px solid ${section.color}22`, borderRadius: 10, padding: 12 }}>
              <div style={{ fontWeight: 700, color: section.color, marginBottom: 10 }}>{section.title}</div>
              {section.items.map(item => (
                <div key={item} style={{ fontSize: 11, color: "#888", padding: "2px 0", borderBottom: "1px solid #1a1a30", fontFamily: "monospace" }}>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Deployment */}
      <div style={{ ...styles.card("#00FF87"), marginTop: 16 }}>
        <div style={styles.cardAccent("#00FF87")} />
        <div style={styles.sectionTitle}>🚀 تعليمات النشر</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            {
              title: "Flutter Student App",
              steps: [
                "flutter create tahsili_ultra",
                "flutter pub add firebase_core cloud_firestore",
                "dart pub get",
                "flutter build apk --release",
                "نشر على Google Play Store",
              ]
            },
            {
              title: "React Admin Dashboard",
              steps: [
                "npm create vite@latest admin -- --template react",
                "npm install firebase recharts",
                "firebase init hosting",
                "npm run build",
                "firebase deploy",
              ]
            }
          ].map(d => (
            <div key={d.title} style={{ background: "#00FF8708", border: "1px solid #00FF8722", borderRadius: 10, padding: 12 }}>
              <div style={{ fontWeight: 700, color: "#00FF87", marginBottom: 8 }}>{d.title}</div>
              {d.steps.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
                  <span style={{ color: "#00FF87", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                  <span style={{ fontSize: 11, fontFamily: "monospace", color: "#aaa" }}>{s}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ALERTS TAB
// ============================================================
function AlertsTab({ styles, alerts }) {
  return (
    <div style={styles.section}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: "#FF4444" }}>🔔 مركز التنبيهات الذكية</div>
        <div style={{ color: "#888", marginTop: 4 }}>مراقبة فورية بالذكاء الاصطناعي</div>
      </div>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        {alerts.map((a, i) => (
          <div key={i} style={{ ...styles.alertCard(a.type), animation: "slideIn 0.3s ease", animationDelay: `${i * 0.1}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 24 }}>{a.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{a.title}</div>
                  <div style={{ color: "#888", fontSize: 12, marginTop: 4 }}>{a.desc}</div>
                </div>
              </div>
              <div style={{ fontSize: 11, color: "#666", flexShrink: 0 }}>{a.time}</div>
            </div>
          </div>
        ))}

        {/* AI Monitoring Status */}
        <div style={{ ...styles.card("#9D4EDD"), marginTop: 24 }}>
          <div style={styles.cardAccent("#9D4EDD")} />
          <div style={styles.sectionTitle}>🤖 حالة مراقبة الذكاء الاصطناعي</div>
          {[
            { label: "كشف تراجع التحفيز", status: "نشط", color: "#00FF87", desc: "يراقب كل 15 دقيقة" },
            { label: "كشف التحسن المفاجئ", status: "نشط", color: "#00FF87", desc: "يراقب كل تحديث" },
            { label: "تنبيه تقلب الترتيب", status: "نشط", color: "#00FF87", desc: "يراقب يومياً" },
            { label: "تنبيه المنافسة المشتعلة", status: "نشط", color: "#FFD700", desc: "عند الفجوة < 50 نقطة" },
            { label: "كشف الطلاب في خطر", status: "نشط", color: "#FF4444", desc: "تراجع > أسبوعين متتاليين" },
          ].map(item => (
            <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1a1a30" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: "#666" }}>{item.desc}</div>
              </div>
              <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: `${item.color}22`, color: item.color, border: `1px solid ${item.color}44` }}>
                ● {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// STUDENT DETAIL MODAL
// ============================================================
function StudentDetailModal({ student, styles }) {
  return (
    <div>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 24 }}>
        <div style={{
          width: 70, height: 70, borderRadius: "50%",
          background: "linear-gradient(135deg, #9D4EDD, #7B2FBE)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, fontWeight: 700, border: "2px solid #9D4EDD44",
          boxShadow: "0 0 20px #9D4EDD44",
        }}>{student.avatar}</div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 900 }}>{student.name}</div>
          <div style={{ color: "#888", marginTop: 2 }}>الفصل: {student.class} | المركز: #{student.rank}</div>
          <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {student.badges.map(b => <GlowBadge key={b} type={b} />)}
          </div>
        </div>
        <div style={{ marginRight: "auto", textAlign: "center" }}>
          <RadarChart student={student} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        {[
          { label: "إجمالي النقاط", value: student.total_score.toLocaleString(), color: "#FFD700" },
          { label: "درجة التفاعل", value: `${student.engagement_score}%`, color: "#9D4EDD" },
          { label: "سرعة التحسن", value: `${student.improvement_velocity > 0 ? "+" : ""}${student.improvement_velocity.toFixed(1)}`, color: student.improvement_velocity > 0 ? "#00FF87" : "#FF4444" },
          { label: "مستوى الطاقة", value: `${student.energy_level}%`, color: "#4CC9F0" },
          { label: "احتمالية الفوز", value: `${student.win_probability}%`, color: "#00FF87" },
          { label: "الاتجاه", value: { up: "📈 صاعد", down: "📉 هابط", stable: "➡️ مستقر" }[student.trend], color: "#E8E8F0" },
        ].map(m => (
          <div key={m.label} style={{ background: "#0D0D1A", border: "1px solid #1a1a30", borderRadius: 10, padding: 12, textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>{m.label}</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* AI Strategy Recommendation */}
      <div style={{ background: "#9D4EDD11", border: "1px solid #9D4EDD33", borderRadius: 12, padding: 16 }}>
        <div style={{ fontWeight: 700, color: "#9D4EDD", marginBottom: 8 }}>🤖 توصية الذكاء الاصطناعي</div>
        <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.8 }}>
          {student.improvement_velocity > 10
            ? `${student.name} في مرحلة اندفاع ممتازة. حافظ على زخم التعلم اليومي. الفجوة مع المركز الأول ${(student.total_score > 2800 ? "قابلة للتجاوز في أسبوعين" : "تحتاج جهداً مضاعفاً")}.`
            : student.improvement_velocity < 0
            ? `⚠️ ${student.name} يحتاج تدخلاً. انخفاض مستمر لأسابيع. نوصي بتواصل شخصي + تفعيل تحدي مخصص لاستعادة الدافعية.`
            : `${student.name} في مسار ثابت. لزيادة احتمالية الفوز إلى ${Math.min(99, student.win_probability + 15)}%، يُنصح بزيادة وتيرة المراجعة اليومية وحل تحديات الأسبوع المميزة.`}
        </div>
      </div>
    </div>
  );
}
