import { useState } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell
} from "recharts";

// ─── THEMES ───────────────────────────────────────────────────────────────────
const LIGHT = {
  bg: "#f0f4f8", surface: "#ffffff", surfaceAlt: "#f7f9fc",
  border: "#dce6f0", accent: "#2563eb", accentLight: "#eff6ff",
  emerald: "#059669", emeraldLight: "#ecfdf5",
  amber: "#d97706", amberLight: "#fffbeb",
  rose: "#e11d48", roseLight: "#fff1f2",
  violet: "#7c3aed", violetLight: "#f5f3ff",
  textPrimary: "#0f172a", textSecondary: "#475569", textMuted: "#94a3b8",
  shadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
  shadowMd: "0 4px 20px rgba(0,0,0,0.1)",
  inputBg: "#ffffff", navActive: "#eff6ff", chatBubble: "#f7f9fc",
};

const DARK = {
  bg: "#060d1f", surface: "#0c1629", surfaceAlt: "#101e35",
  border: "#1a2d4a", accent: "#3b82f6", accentLight: "rgba(59,130,246,0.12)",
  emerald: "#10b981", emeraldLight: "rgba(16,185,129,0.1)",
  amber: "#f59e0b", amberLight: "rgba(245,158,11,0.1)",
  rose: "#f43f5e", roseLight: "rgba(244,63,94,0.1)",
  violet: "#8b5cf6", violetLight: "rgba(139,92,246,0.1)",
  textPrimary: "#e8f0fe", textSecondary: "#7a9cc5", textMuted: "#3d5a7a",
  shadow: "0 1px 3px rgba(0,0,0,0.3), 0 4px 16px rgba(0,0,0,0.2)",
  shadowMd: "0 4px 20px rgba(0,0,0,0.5)",
  inputBg: "#0c1629", navActive: "rgba(59,130,246,0.12)", chatBubble: "#101e35",
};

// ─── SVG LOGO ─────────────────────────────────────────────────────────────────
const Logo = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="40" y2="40">
        <stop stopColor="#2563eb" /><stop offset="1" stopColor="#7c3aed" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="10" fill="url(#lg)" />
    <circle cx="20" cy="20" r="4" fill="white" fillOpacity="0.95" />
    <circle cx="20" cy="8" r="3" fill="white" fillOpacity="0.75" />
    <circle cx="31" cy="14" r="3" fill="white" fillOpacity="0.75" />
    <circle cx="31" cy="26" r="3" fill="white" fillOpacity="0.75" />
    <circle cx="20" cy="32" r="3" fill="white" fillOpacity="0.75" />
    <circle cx="9" cy="26" r="3" fill="white" fillOpacity="0.75" />
    <circle cx="9" cy="14" r="3" fill="white" fillOpacity="0.75" />
    <line x1="20" y1="20" x2="20" y2="11" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
    <line x1="20" y1="20" x2="28.5" y2="15.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
    <line x1="20" y1="20" x2="28.5" y2="24.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
    <line x1="20" y1="20" x2="20" y2="29" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
    <line x1="20" y1="20" x2="11.5" y2="24.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
    <line x1="20" y1="20" x2="11.5" y2="15.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
  </svg>
);

// ─── SHARED UI ────────────────────────────────────────────────────────────────
const Badge = ({ label, variant = "default", T }) => {
  const m = {
    default: [T.accentLight, T.accent, T.accent + "44"],
    emerald: [T.emeraldLight, T.emerald, T.emerald + "44"],
    amber: [T.amberLight, T.amber, T.amber + "44"],
    rose: [T.roseLight, T.rose, T.rose + "44"],
    violet: [T.violetLight, T.violet, T.violet + "44"],
    gray: [T.surfaceAlt, T.textSecondary, T.border],
  };
  const [bg, color, border] = m[variant] || m.default;
  return <span style={{ background: bg, color, border: `1px solid ${border}`, borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", display: "inline-block" }}>{label}</span>;
};

const Card = ({ children, style = {}, T }) => (
  <div style={{ background: T.surface, borderRadius: 14, border: `1px solid ${T.border}`, boxShadow: T.shadow, padding: 24, ...style }}>{children}</div>
);

const Field = ({ label, type = "text", placeholder, value, onChange, icon, T }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", color: T.textSecondary, fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{label}</label>}
    <div style={{ position: "relative" }}>
      {icon && <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: T.textMuted }}>{icon}</span>}
      <input type={type} placeholder={placeholder} value={value} onChange={onChange}
        style={{ width: "100%", padding: icon ? "11px 14px 11px 38px" : "11px 14px", border: `1.5px solid ${T.border}`, borderRadius: 10, fontSize: 14, color: T.textPrimary, background: T.inputBg, outline: "none", fontFamily: "'Poppins',sans-serif", boxSizing: "border-box" }}
        onFocus={e => e.target.style.borderColor = T.accent}
        onBlur={e => e.target.style.borderColor = T.border} />
    </div>
  </div>
);

const Btn = ({ children, onClick, variant = "primary", size = "md", style = {}, T }) => {
  const v = {
    primary: { background: T.accent, color: "#fff", border: "none" },
    secondary: { background: T.surface, color: T.accent, border: `1.5px solid ${T.accent}` },
    ghost: { background: "transparent", color: T.textSecondary, border: `1.5px solid ${T.border}` },
    danger: { background: T.roseLight, color: T.rose, border: `1.5px solid ${T.rose}44` },
    success: { background: T.emeraldLight, color: T.emerald, border: `1.5px solid ${T.emerald}44` },
  };
  const s = { sm: "6px 14px", md: "10px 20px", lg: "13px 28px" };
  const fs = { sm: 12, md: 13, lg: 15 };
  return (
    <button onClick={onClick} style={{ ...v[variant], padding: s[size], fontSize: fs[size], borderRadius: 10, fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins',sans-serif", transition: "all 0.15s", display: "inline-flex", alignItems: "center", gap: 6, ...style }}>{children}</button>
  );
};

const SecTitle = ({ children, sub, T }) => (
  <div style={{ marginBottom: 20 }}>
    <h2 style={{ color: T.textPrimary, fontSize: 20, fontWeight: 700, margin: 0, fontFamily: "'Poppins',sans-serif" }}>{children}</h2>
    {sub && <p style={{ color: T.textMuted, fontSize: 13, margin: "4px 0 0" }}>{sub}</p>}
  </div>
);

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
const AuthPage = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", password: "", uni: "", major: "" });
  const [skills, setSkills] = useState([]);
  const T = LIGHT;

  const toggleSkill = s => setSkills(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "'Poppins',sans-serif", overflow: "hidden" }}>
      <style>{`@keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }`}</style>

      {/* LEFT */}
      <div style={{ flex: 1, background: "linear-gradient(140deg,#0f172a 0%,#1e1b4b 45%,#1e3a5f 100%)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", padding: "64px 56px" }}>
        {/* grid */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.06, pointerEvents: "none" }}>
          {[...Array(12)].map((_, i) => <line key={`h${i}`} x1="0" y1={`${i * 9}%`} x2="100%" y2={`${i * 9}%`} stroke="white" strokeWidth="1" />)}
          {[...Array(12)].map((_, i) => <line key={`v${i}`} x1={`${i * 9}%`} y1="0" x2={`${i * 9}%`} y2="100%" stroke="white" strokeWidth="1" />)}
        </svg>
        {/* blobs */}
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,0.22) 0%,transparent 70%)", top: -150, left: -150, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.18) 0%,transparent 70%)", bottom: -100, right: -80, pointerEvents: "none" }} />
        {/* floating dots */}
        {[...Array(14)].map((_, i) => (
          <div key={i} style={{ position: "absolute", width: i % 3 === 0 ? 6 : 4, height: i % 3 === 0 ? 6 : 4, borderRadius: "50%", background: ["rgba(96,165,250,0.5)", "rgba(167,139,250,0.4)", "rgba(52,211,153,0.35)", "rgba(255,255,255,0.2)"][i % 4], left: `${(i * 27 + 5) % 88}%`, top: `${(i * 19 + 8) % 82}%`, animation: `floatUp ${3 + i % 3}s ease-in-out infinite`, animationDelay: `${i * 0.35}s`, pointerEvents: "none" }} />
        ))}

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 52 }}>
            <Logo size={50} />
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em" }}>SmartTeam Finder</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 600, letterSpacing: "0.12em" }}>AI-POWERED COLLABORATION</div>
            </div>
          </div>

          <h1 style={{ color: "#fff", fontSize: 36, fontWeight: 900, lineHeight: 1.2, marginBottom: 14, letterSpacing: "-0.03em" }}>
            Build teams that<br />
            <span style={{ background: "linear-gradient(90deg,#60a5fa,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>actually work.</span>
          </h1>

          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.85, marginBottom: 52, maxWidth: 420, fontStyle: "italic" }}>
            "Introducing SmartTeam Finder — a platform that doesn't just connect people, but forges the perfect team for every project."
          </p>

          {[["🤖", "AI Team Matching", "Matched by skills, availability & compatibility scores"],
            ["📊", "Contribution Tracking", "Real-time analytics keep every member accountable"],
            ["⚡", "Smart Decomposition", "Upload your idea — AI breaks it into roles instantly"],
            ["🎓", "University Verified", "All users verified from accredited institutions"]
          ].map(([ic, title, desc]) => (
            <div key={title} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 22 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ic}</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{title}</div>
                <div style={{ color: "rgba(255,255,255,0.42)", fontSize: 12, lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}

          <div style={{ display: "flex", gap: 36, marginTop: 48, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {[["2,400+", "Students"], ["340+", "Projects"], ["94%", "Success Rate"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>{v}</div>
                <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 12 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div style={{ width: 460, background: "#f8fafc", display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 44px", overflowY: "auto", minHeight: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
          <Logo size={32} />
          <span style={{ fontWeight: 800, fontSize: 15, color: "#0f172a" }}>SmartTeam Finder</span>
        </div>

        <h2 style={{ color: "#0f172a", fontSize: 24, fontWeight: 800, marginBottom: 4, fontFamily: "'Poppins',sans-serif" }}>
          {mode === "login" ? "Welcome back 👋" : "Create your account"}
        </h2>
        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 28 }}>
          {mode === "login" ? "Log in to access your workspace and teams." : "Join thousands of students building great projects."}
        </p>

        {/* Mode toggle */}
        <div style={{ display: "flex", background: "#e2e8f0", borderRadius: 10, padding: 4, marginBottom: 28 }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => { setMode(m); setStep(1); }} style={{ flex: 1, padding: "9px", border: "none", borderRadius: 8, cursor: "pointer", background: mode === m ? "#fff" : "transparent", color: mode === m ? "#2563eb" : "#64748b", fontWeight: mode === m ? 700 : 500, fontSize: 14, fontFamily: "'Poppins',sans-serif", boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}>
              {m === "login" ? "Log In" : "Sign Up"}
            </button>
          ))}
        </div>

        {mode === "login" ? (
          <>
            <Field label="University Email" type="email" placeholder="you@university.edu" icon="✉" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} T={T} />
            <Field label="Password" type="password" placeholder="Enter your password" icon="🔒" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} T={T} />
            <div style={{ textAlign: "right", marginBottom: 24 }}>
              <span style={{ color: "#2563eb", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Forgot password?</span>
            </div>
            <button onClick={onLogin} style={{ width: "100%", padding: "13px", background: "linear-gradient(135deg,#2563eb,#7c3aed)", border: "none", borderRadius: 10, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 4px 20px rgba(37,99,235,0.3)" }}>
              Log In →
            </button>
            <div style={{ textAlign: "center", marginTop: 18, color: "#64748b", fontSize: 13 }}>
              Don't have an account? <span onClick={() => setMode("signup")} style={{ color: "#2563eb", fontWeight: 700, cursor: "pointer" }}>Sign up free</span>
            </div>
          </>
        ) : (
          <>
            {/* steps */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 24 }}>
              {[1, 2, 3].map(s => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 6, flex: s < 3 ? 1 : "none" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: step >= s ? "#2563eb" : "#e2e8f0", color: step >= s ? "#fff" : "#94a3b8", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{step > s ? "✓" : s}</div>
                  {s < 3 && <div style={{ flex: 1, height: 2, background: step > s ? "#2563eb" : "#e2e8f0", borderRadius: 2 }} />}
                </div>
              ))}
            </div>

            {step === 1 && <>
              <p style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginBottom: 14 }}>Step 1 of 3 — Basic Info</p>
              <Field label="Full Name" placeholder="Your full name" icon="👤" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} T={T} />
              <Field label="University Email" type="email" placeholder="you@university.edu" icon="✉" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} T={T} />
              <Field label="Password" type="password" placeholder="Create a strong password" icon="🔒" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} T={T} />
              <button onClick={() => setStep(2)} style={{ width: "100%", padding: "13px", background: "linear-gradient(135deg,#2563eb,#7c3aed)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins',sans-serif" }}>Continue →</button>
            </>}

            {step === 2 && <>
              <p style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginBottom: 14 }}>Step 2 of 3 — Academic Info</p>
              <Field label="University" placeholder="e.g. LUMS, MIT, IBA" icon="🏫" value={form.uni} onChange={e => setForm({ ...form, uni: e.target.value })} T={T} />
              <Field label="Major / Department" placeholder="e.g. Computer Science" icon="📚" value={form.major} onChange={e => setForm({ ...form, major: e.target.value })} T={T} />
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", color: "#475569", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Experience Level</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                  {["Freshman", "Sophomore", "Junior", "Senior", "Graduate", "PhD"].map(l => (
                    <button key={l} style={{ padding: "9px", border: "1.5px solid #dce6f0", borderRadius: 8, background: "#fff", color: "#475569", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "'Poppins',sans-serif" }}>{l}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, padding: "11px", border: "1.5px solid #dce6f0", borderRadius: 10, background: "#fff", color: "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'Poppins',sans-serif" }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ flex: 2, padding: "11px", background: "linear-gradient(135deg,#2563eb,#7c3aed)", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins',sans-serif" }}>Continue →</button>
              </div>
            </>}

            {step === 3 && <>
              <p style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginBottom: 14 }}>Step 3 of 3 — Your Skills</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                {["React", "Python", "Node.js", "Figma", "ML/AI", "Java", "C++", "SQL", "DevOps", "UI/UX", "Flutter", "Data Analysis"].map(s => (
                  <button key={s} onClick={() => toggleSkill(s)} style={{ padding: "6px 14px", border: `1.5px solid ${skills.includes(s) ? "#2563eb" : "#dce6f0"}`, borderRadius: 20, background: skills.includes(s) ? "#eff6ff" : "#fff", color: skills.includes(s) ? "#2563eb" : "#64748b", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "'Poppins',sans-serif" }}>
                    {skills.includes(s) ? "✓ " : ""}{s}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, padding: "11px", border: "1.5px solid #dce6f0", borderRadius: 10, background: "#fff", color: "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'Poppins',sans-serif" }}>← Back</button>
                <button onClick={onLogin} style={{ flex: 2, padding: "11px", background: "linear-gradient(135deg,#2563eb,#7c3aed)", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins',sans-serif" }}>🎉 Create Account</button>
              </div>
            </>}
          </>
        )}

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 11, marginTop: 32 }}>By continuing you agree to our Terms of Service & Privacy Policy</p>
      </div>
    </div>
  );
};

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const navItems = [
  { id: "workspace", icon: "⬡", label: "Workspace" },
  { id: "profile", icon: "👤", label: "My Profile" },
  { id: "create", icon: "✦", label: "Create Project" },
  { id: "matchmaker", icon: "◎", label: "Matchmaker", badge: "3" },
  { id: "projects", icon: "▣", label: "My Projects" },
  { id: "messages", icon: "✉", label: "Messages", badge: "7" },
  { id: "settings", icon: "⚙", label: "Settings" },
];

const Sidebar = ({ active, setActive, onLogout, T }) => (
  <div style={{ width: 230, minHeight: "100vh", background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, zIndex: 100 }}>
    <div style={{ padding: "22px 20px 18px", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Logo size={36} />
        <div>
          <div style={{ color: T.textPrimary, fontWeight: 800, fontSize: 14, fontFamily: "'Poppins',sans-serif" }}>SmartTeam</div>
          <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 600, letterSpacing: "0.08em" }}>FINDER · BETA</div>
        </div>
      </div>
    </div>
    <nav style={{ padding: "14px 12px", flex: 1 }}>
      <div style={{ color: T.textMuted, fontSize: 10, letterSpacing: "0.12em", fontWeight: 700, padding: "0 10px", marginBottom: 8 }}>MENU</div>
      {navItems.map(item => {
        const on = active === item.id;
        return (
          <button key={item.id} onClick={() => setActive(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", background: on ? T.navActive : "transparent", color: on ? T.accent : T.textSecondary, fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: on ? 700 : 500, transition: "all 0.15s", marginBottom: 2, borderLeft: `3px solid ${on ? T.accent : "transparent"}` }}>
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            <span style={{ flex: 1, textAlign: "left" }}>{item.label}</span>
            {item.badge && <span style={{ background: T.accent, color: "#fff", borderRadius: 10, fontSize: 10, fontWeight: 700, padding: "1px 7px" }}>{item.badge}</span>}
          </button>
        );
      })}
    </nav>
    <div style={{ margin: "0 12px 12px", padding: 14, borderRadius: 12, background: T.navActive, border: `1px solid ${T.accent}33` }}>
      <div style={{ color: T.accent, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 6 }}>ACTIVE PROJECT</div>
      <div style={{ color: T.textPrimary, fontSize: 12, fontWeight: 700, marginBottom: 6 }}>UniConnect Platform</div>
      <div style={{ background: T.border, borderRadius: 3, height: 5 }}><div style={{ width: "62%", height: "100%", background: T.accent, borderRadius: 3 }} /></div>
      <div style={{ color: T.textMuted, fontSize: 10, marginTop: 4, textAlign: "right" }}>62% complete</div>
    </div>
    <div style={{ padding: "12px 16px 20px", borderTop: `1px solid ${T.border}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>SK</div>
        <div>
          <div style={{ color: T.textPrimary, fontSize: 13, fontWeight: 700 }}>Sara Kim</div>
          <div style={{ color: T.textMuted, fontSize: 11 }}>CS · Junior</div>
        </div>
      </div>
      <button onClick={onLogout} style={{ width: "100%", padding: "8px", border: `1.5px solid ${T.border}`, borderRadius: 8, background: "transparent", color: T.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins',sans-serif" }}>← Log Out</button>
    </div>
  </div>
);

// ─── WORKSPACE ────────────────────────────────────────────────────────────────
const ktasks = {
  todo: [{ id: 1, title: "Design auth flow wireframes", tag: "UI/UX", priority: "high", assignee: "Priya M." }, { id: 2, title: "Set up CI/CD pipeline", tag: "DevOps", priority: "medium", assignee: "James T." }, { id: 3, title: "Write API documentation", tag: "Backend", priority: "low", assignee: "Unassigned" }],
  inProgress: [{ id: 4, title: "Build recommendation engine", tag: "AI/ML", priority: "high", assignee: "Sara K." }, { id: 5, title: "User profile component", tag: "Frontend", priority: "medium", assignee: "Anna S." }, { id: 6, title: "Database schema migration", tag: "Backend", priority: "high", assignee: "James T." }],
  review: [{ id: 7, title: "Matchmaker algorithm v2", tag: "AI/ML", priority: "high", assignee: "Sara K." }, { id: 8, title: "Landing page redesign", tag: "Frontend", priority: "low", assignee: "Priya M." }],
  done: [{ id: 9, title: "Project setup & boilerplate", tag: "DevOps", priority: "low", assignee: "James T." }, { id: 10, title: "Requirements document", tag: "PM", priority: "medium", assignee: "Leo C." }],
};

const wData = [{ name: "Sara K.", score: 92 }, { name: "James T.", score: 84 }, { name: "Priya M.", score: 88 }, { name: "Leo C.", score: 21 }, { name: "Anna S.", score: 76 }];
const aData = [{ day: "Mon", sara: 6, james: 5, priya: 7, anna: 4 }, { day: "Tue", sara: 8, james: 6, priya: 5, anna: 5 }, { day: "Wed", sara: 7, james: 4, priya: 8, anna: 6 }, { day: "Thu", sara: 9, james: 7, priya: 6, anna: 4 }, { day: "Fri", sara: 5, james: 8, priya: 7, anna: 7 }, { day: "Sat", sara: 3, james: 2, priya: 4, anna: 2 }, { day: "Sun", sara: 2, james: 1, priya: 3, anna: 1 }];
const rData = [{ subject: "Code Quality", value: 87 }, { subject: "Communication", value: 72 }, { subject: "Punctuality", value: 91 }, { subject: "Collaboration", value: 68 }, { subject: "Innovation", value: 84 }, { subject: "Leadership", value: 60 }];
const members = [{ name: "Sara K.", role: "Lead Developer", avatar: "SK", lastSeen: "2m ago", contribution: 92, risk: false }, { name: "James T.", role: "Backend Engineer", avatar: "JT", lastSeen: "15m ago", contribution: 84, risk: false }, { name: "Priya M.", role: "UI/UX Designer", avatar: "PM", lastSeen: "1h ago", contribution: 88, risk: false }, { name: "Leo C.", role: "Frontend Dev", avatar: "LC", lastSeen: "3d ago", contribution: 21, risk: true }, { name: "Anna S.", role: "QA Engineer", avatar: "AS", lastSeen: "30m ago", contribution: 76, risk: false }];
const tagV = t => ({ "AI/ML": "violet", "Frontend": "default", "Backend": "amber", "UI/UX": "emerald", "DevOps": "rose" }[t] || "gray");

const WorkspacePage = ({ T }) => {
  const [tab, setTab] = useState("board");
  const [modal, setModal] = useState(false);
  return (
    <div>
      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 500 }} onClick={() => setModal(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: T.surface, borderRadius: 16, padding: 28, maxWidth: 480, width: "90%", boxShadow: T.shadowMd, border: `1px solid ${T.border}` }}>
            <Badge label="⚡ AUTO-REPLACE" variant="rose" T={T} />
            <h3 style={{ color: T.textPrimary, fontSize: 20, fontWeight: 800, margin: "10px 0 4px", fontFamily: "'Poppins',sans-serif" }}>Replace Leo C.</h3>
            <p style={{ color: T.textMuted, fontSize: 13, marginBottom: 20 }}>Last active 3d ago · Contribution 21%</p>
            {[{ n: "Omar F.", sc: 94, sk: ["React", "TypeScript"], best: true }, { n: "Elena V.", sc: 89, sk: ["Vue", "Figma"], best: false }, { n: "Kai Z.", sc: 86, sk: ["React", "Redux"], best: false }].map((r, i) => (
              <div key={r.n} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < 2 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>{r.n.split(" ").map(x => x[0]).join("")}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}><span style={{ fontWeight: 700, color: T.textPrimary }}>{r.n}</span>{r.best && <Badge label="BEST" variant="emerald" T={T} />}</div>
                  <div style={{ display: "flex", gap: 4 }}>{r.sk.map(s => <Badge key={s} label={s} T={T} />)}</div>
                </div>
                <div style={{ textAlign: "right" }}><div style={{ color: T.emerald, fontWeight: 800 }}>{r.sc}%</div><Btn onClick={() => setModal(false)} size="sm" variant="secondary" T={T}>Invite</Btn></div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 16 }}>
              <Btn onClick={() => setModal(false)} variant="ghost" T={T}>Cancel</Btn>
              <Btn onClick={() => setModal(false)} T={T}>⚡ Replace & Notify</Btn>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}><Badge label="ACTIVE" variant="emerald" T={T} /><Badge label="5 MEMBERS" T={T} /><Badge label="DUE IN 18 DAYS" variant="amber" T={T} /></div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
          <div><h1 style={{ color: T.textPrimary, fontSize: 28, fontWeight: 800, margin: 0, fontFamily: "'Poppins',sans-serif" }}>UniConnect Platform</h1><p style={{ color: T.textSecondary, fontSize: 14, marginTop: 4 }}>A social platform connecting university students for collaborative projects.</p></div>
          <div style={{ display: "flex", gap: 8 }}><Btn variant="ghost" onClick={() => {}} T={T}>Share</Btn><Btn onClick={() => {}} T={T}>⬡ AI Insights</Btn></div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginBottom: 28 }}>
        {[["Total Tasks", "18", "+3 this week"], ["Completed", "10", "55.6% done"], ["Members", "4/5", "1 flagged ⚠"], ["Commits (7d)", "86", "↑ 12%"], ["Days Left", "18", "On schedule"]].map(([l, v, s]) => (
          <Card key={l} T={T} style={{ padding: "18px 20px" }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 600, marginBottom: 8 }}>{l}</div>
            <div style={{ color: T.textPrimary, fontSize: 24, fontWeight: 800, fontFamily: "'Poppins',sans-serif" }}>{v}</div>
            <div style={{ color: T.textMuted, fontSize: 11, marginTop: 2 }}>{s}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "flex", gap: 4, borderBottom: `2px solid ${T.border}`, marginBottom: 24 }}>
        {[["board", "Task Board"], ["intel", "Contribution Intelligence"], ["risk", "AI Risk"], ["team", "Team Management"]].map(([id, lbl]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: "10px 18px", border: "none", background: "transparent", cursor: "pointer", color: tab === id ? T.accent : T.textSecondary, fontWeight: tab === id ? 700 : 500, fontSize: 13, fontFamily: "'Poppins',sans-serif", borderBottom: `2px solid ${tab === id ? T.accent : "transparent"}`, marginBottom: -2 }}>{lbl}</button>
        ))}
      </div>

      {tab === "board" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {[["todo", "To Do", T.textMuted], ["inProgress", "In Progress", T.accent], ["review", "Review", T.amber], ["done", "Done", T.emerald]].map(([cid, lbl, col]) => (
            <div key={cid} style={{ background: T.surfaceAlt, borderRadius: 14, border: `1px solid ${T.border}`, padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: col }} />
                <span style={{ color: T.textSecondary, fontSize: 12, fontWeight: 700 }}>{lbl.toUpperCase()}</span>
                <span style={{ marginLeft: "auto", background: T.border, color: T.textMuted, borderRadius: 4, fontSize: 11, fontWeight: 700, padding: "1px 7px" }}>{ktasks[cid].length}</span>
              </div>
              {ktasks[cid].map(t => (
                <div key={t.id} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "12px 14px", boxShadow: T.shadow, cursor: "grab", marginBottom: 8 }}>
                  <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: t.priority === "high" ? T.rose : t.priority === "medium" ? T.amber : T.textMuted, marginTop: 1 }} />
                    <Badge label={t.tag} variant={tagV(t.tag)} T={T} />
                  </div>
                  <div style={{ color: T.textPrimary, fontSize: 13, fontWeight: 600, marginBottom: 8, lineHeight: 1.5 }}>{t.title}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#fff", fontWeight: 700 }}>{t.assignee === "Unassigned" ? "?" : t.assignee.split(" ").map(x => x[0]).join("")}</div>
                    <span style={{ color: T.textMuted, fontSize: 11 }}>{t.assignee}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === "intel" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <Card T={T}><SecTitle T={T}>Contribution Scores</SecTitle>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={wData} barSize={32}>
                <XAxis dataKey="name" tick={{ fill: T.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip contentStyle={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>{wData.map((m, i) => <Cell key={i} fill={m.score < 40 ? T.rose : m.score < 70 ? T.amber : T.emerald} />)}</Bar>
              </BarChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 12, padding: "10px 14px", background: T.roseLight, border: `1px solid ${T.rose}44`, borderRadius: 8 }}><span style={{ color: T.rose, fontSize: 12, fontWeight: 700 }}>⚠ Leo C. flagged as potential free rider — 21%</span></div>
          </Card>
          <Card T={T}><SecTitle T={T}>Weekly Activity</SecTitle>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={aData}>
                <defs>{[["s", T.accent], ["j", T.violet], ["p", T.emerald], ["a", T.amber]].map(([k, c]) => <linearGradient key={k} id={`ga_${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={c} stopOpacity={0.25} /><stop offset="95%" stopColor={c} stopOpacity={0} /></linearGradient>)}</defs>
                <XAxis dataKey="day" tick={{ fill: T.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, fontSize: 12 }} />
                {[["sara", T.accent, "s"], ["james", T.violet, "j"], ["priya", T.emerald, "p"], ["anna", T.amber, "a"]].map(([k, c, gk]) => <Area key={k} type="monotone" dataKey={k} stroke={c} strokeWidth={2} fill={`url(#ga_${gk})`} dot={false} />)}
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {tab === "risk" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <Card T={T}><SecTitle T={T}>AI Risk Metrics</SecTitle>
            <div style={{ display: "flex", gap: 20, marginBottom: 20, justifyContent: "center" }}>
              {[["Deadline", 74, T.emerald], ["Chemistry", 68, T.accent]].map(([lbl, val, col]) => (
                <div key={lbl} style={{ textAlign: "center" }}>
                  <svg width={110} height={80} viewBox="0 0 110 90">
                    <circle cx={55} cy={60} r={42} fill="none" stroke={T.border} strokeWidth={8} strokeDasharray={`${2 * Math.PI * 42 * 0.75} ${2 * Math.PI * 42}`} strokeDashoffset={-(2 * Math.PI * 42 * 0.125)} strokeLinecap="round" />
                    <circle cx={55} cy={60} r={42} fill="none" stroke={col} strokeWidth={8} strokeDasharray={`${(val / 100) * 2 * Math.PI * 42 * 0.75} ${2 * Math.PI * 42}`} strokeDashoffset={-(2 * Math.PI * 42 * 0.125)} strokeLinecap="round" />
                    <text x={55} y={58} textAnchor="middle" fill={col} style={{ fontSize: 18, fontWeight: 800 }}>{val}%</text>
                  </svg>
                  <div style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600 }}>{lbl} Confidence</div>
                </div>
              ))}
            </div>
            {[["DevOps / Cloud Infra", "high", "No AWS/GCP cert on team."], ["Mobile Dev", "medium", "May require React Native."], ["Security / Auth", "low", "JWT knowledge shallow."]].map(([sk, sv, dt]) => (
              <div key={sk} style={{ padding: "10px 14px", borderRadius: 8, marginBottom: 8, background: sv === "high" ? T.roseLight : sv === "medium" ? T.amberLight : T.emeraldLight, border: `1px solid ${sv === "high" ? T.rose : sv === "medium" ? T.amber : T.emerald}44` }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 2 }}><span style={{ fontWeight: 700, fontSize: 13, color: T.textPrimary }}>{sk}</span><Badge label={sv.toUpperCase()} variant={sv === "high" ? "rose" : sv === "medium" ? "amber" : "emerald"} T={T} /></div>
                <span style={{ color: T.textSecondary, fontSize: 12 }}>{dt}</span>
              </div>
            ))}
          </Card>
          <Card T={T}><SecTitle T={T}>Team Radar</SecTitle>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={rData}><PolarGrid stroke={T.border} /><PolarAngleAxis dataKey="subject" tick={{ fill: T.textSecondary, fontSize: 11 }} /><Radar dataKey="value" stroke={T.violet} fill={T.violet} fillOpacity={0.15} strokeWidth={2} /></RadarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {tab === "team" && (
        <Card T={T} style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div><div style={{ color: T.textPrimary, fontWeight: 700, fontSize: 16, fontFamily: "'Poppins',sans-serif" }}>Team Management</div><div style={{ color: T.textMuted, fontSize: 12 }}>AI monitors engagement and flags at-risk members</div></div>
            <Btn onClick={() => {}} T={T}>⬡ Run AI Audit</Btn>
          </div>
          {members.map((m, i) => (
            <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 24px", borderBottom: i < members.length - 1 ? `1px solid ${T.border}` : "none", background: m.risk ? T.roseLight : "transparent" }}>
              <div style={{ position: "relative" }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: m.risk ? `linear-gradient(135deg,${T.rose},${T.amber})` : "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>{m.avatar}</div>
                <div style={{ position: "absolute", bottom: 0, right: 0, width: 11, height: 11, borderRadius: "50%", background: m.risk ? T.rose : T.emerald, border: `2px solid ${T.surface}` }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}><span style={{ fontWeight: 700, color: T.textPrimary }}>{m.name}</span><span style={{ color: T.textMuted, fontSize: 12 }}>{m.role}</span>{m.risk && <Badge label="⚠ INACTIVE" variant="rose" T={T} />}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ color: T.textMuted, fontSize: 12 }}>Last active: {m.lastSeen}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 90, height: 5, background: T.border, borderRadius: 3 }}><div style={{ width: `${m.contribution}%`, height: "100%", borderRadius: 3, background: m.contribution < 40 ? T.rose : m.contribution < 70 ? T.amber : T.emerald }} /></div>
                    <span style={{ color: T.textSecondary, fontSize: 12, fontWeight: 700 }}>{m.contribution}%</span>
                  </div>
                </div>
              </div>
              {m.risk ? <Btn variant="danger" onClick={() => setModal(true)} T={T}>⚡ Auto-Replace</Btn> : <Btn variant="ghost" onClick={() => {}} T={T}>Manage</Btn>}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

// ─── PROFILE ──────────────────────────────────────────────────────────────────
const ProfilePage = ({ T }) => {
  const [editing, setEditing] = useState(false);
  return (
    <div>
      <SecTitle T={T}>My Profile</SecTitle>
      <Card T={T} style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 28, fontWeight: 800 }}>SK</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
              <h2 style={{ color: T.textPrimary, fontSize: 22, fontWeight: 800, margin: 0, fontFamily: "'Poppins',sans-serif" }}>Sara Kim</h2>
              <Badge label="✓ Verified Student" variant="emerald" T={T} /><Badge label="Junior" T={T} />
            </div>
            <div style={{ color: T.textSecondary, fontSize: 14, marginBottom: 12 }}>Computer Science · UC Berkeley · #UCB-2024-7821</div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[["6", "Projects"], ["4.8 ⭐", "Avg Rating"], ["23", "Endorsements"], ["92%", "Success Rate"]].map(([v, l]) => (
                <div key={l}><div style={{ color: T.accent, fontWeight: 800, fontSize: 18 }}>{v}</div><div style={{ color: T.textMuted, fontSize: 11 }}>{l}</div></div>
              ))}
            </div>
          </div>
          <Btn onClick={() => setEditing(!editing)} variant={editing ? "success" : "secondary"} T={T}>{editing ? "✓ Save" : "✏ Edit"}</Btn>
        </div>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card T={T}>
          <SecTitle T={T}>Skill Matrix</SecTitle>
          <div style={{ marginBottom: 14 }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", marginBottom: 8 }}>HARD SKILLS</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["React", "TypeScript", "Node.js", "Python", "GraphQL", "Docker"].map(s => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", background: T.accentLight, border: `1px solid ${T.accent}44`, borderRadius: 20 }}>
                  <span style={{ color: T.accent, fontSize: 12, fontWeight: 700 }}>{s}</span><span style={{ color: T.emerald, fontSize: 11 }}>✓</span>
                </div>
              ))}
              {editing && <button style={{ padding: "5px 12px", border: `1.5px dashed ${T.border}`, borderRadius: 20, background: "transparent", color: T.textMuted, cursor: "pointer", fontSize: 12 }}>+ Add</button>}
            </div>
          </div>
          <div>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", marginBottom: 8 }}>SOFT SKILLS</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{["Leadership", "Communication", "Problem Solving", "Teamwork"].map(s => <Badge key={s} label={s} variant="violet" T={T} />)}</div>
          </div>
        </Card>
        <Card T={T}>
          <SecTitle T={T}>AI Role Fit Prediction</SecTitle>
          {[["Project Manager / Lead Dev", 94], ["Full Stack Engineer", 87], ["Technical Architect", 79]].map(([role, score]) => (
            <div key={role} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ color: T.textPrimary, fontSize: 13, fontWeight: 600 }}>{role}</span><span style={{ color: T.accent, fontWeight: 800 }}>{score}%</span></div>
              <div style={{ background: T.border, borderRadius: 4, height: 7 }}><div style={{ width: `${score}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg,${T.accent},${T.violet})` }} /></div>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: "12px 14px", background: T.accentLight, borderRadius: 10, border: `1px solid ${T.accent}33` }}>
            <div style={{ color: T.accent, fontSize: 12, fontWeight: 700, marginBottom: 4 }}>⬡ AI Recommendation</div>
            <p style={{ color: T.textSecondary, fontSize: 12, margin: 0, lineHeight: 1.6 }}>Best suited to lead technical teams. Consider PM roles in AI/ML projects.</p>
          </div>
        </Card>
      </div>
      <Card T={T}>
        <SecTitle T={T}>Skill Verification & Peer Endorsements</SecTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {[{ s: "React", sc: 91, e: 8, l: "Expert" }, { s: "Node.js", sc: 84, e: 5, l: "Advanced" }, { s: "Python", sc: 78, e: 6, l: "Advanced" }, { s: "TypeScript", sc: 88, e: 7, l: "Expert" }, { s: "SQL", sc: 72, e: 4, l: "Intermediate" }, { s: "Docker", sc: 65, e: 3, l: "Intermediate" }].map(item => (
            <div key={item.s} style={{ padding: 14, border: `1px solid ${T.border}`, borderRadius: 10, background: T.surfaceAlt }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ fontWeight: 700, color: T.textPrimary }}>{item.s}</span><Badge label={item.l} variant={item.l === "Expert" ? "emerald" : item.l === "Advanced" ? "default" : "gray"} T={T} /></div>
              <div style={{ background: T.border, borderRadius: 4, height: 6, marginBottom: 8 }}><div style={{ width: `${item.sc}%`, height: "100%", borderRadius: 4, background: T.accent }} /></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: T.textMuted, fontSize: 11 }}>{item.sc}/100</span><span style={{ color: T.textMuted, fontSize: 11 }}>👍 {item.e}</span></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ─── CREATE PROJECT ───────────────────────────────────────────────────────────
const CreatePage = ({ T }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title: "", desc: "", deadline: "", complexity: "" });
  return (
    <div>
      <SecTitle T={T}>Create New Project</SecTitle>
      {step === 1 && (
        <div style={{ maxWidth: 700 }}>
          <Card T={T} style={{ marginBottom: 20 }}>
            <h3 style={{ color: T.textPrimary, fontSize: 16, fontWeight: 700, marginBottom: 20, fontFamily: "'Poppins',sans-serif" }}>Project Details</h3>
            <Field label="Project Title" placeholder="e.g. AI-powered Study Scheduler" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} T={T} />
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: T.textSecondary, fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Description</label>
              <textarea placeholder="Describe your project idea in detail..." value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} style={{ width: "100%", minHeight: 120, padding: 12, border: `1.5px solid ${T.border}`, borderRadius: 10, fontSize: 14, color: T.textPrimary, background: T.inputBg, fontFamily: "'Poppins',sans-serif", resize: "vertical", boxSizing: "border-box", outline: "none" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Field label="Deadline" type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} T={T} />
              <div>
                <label style={{ display: "block", color: T.textSecondary, fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Complexity</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["Low", "Medium", "High"].map(c => <button key={c} onClick={() => setForm({ ...form, complexity: c })} style={{ flex: 1, padding: "10px", border: `1.5px solid ${form.complexity === c ? T.accent : T.border}`, borderRadius: 8, background: form.complexity === c ? T.accentLight : T.surface, color: form.complexity === c ? T.accent : T.textSecondary, fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "'Poppins',sans-serif" }}>{c}</button>)}
                </div>
              </div>
            </div>
          </Card>
          <div style={{ textAlign: "center", padding: "28px 0" }}>
            <button onClick={() => setStep(2)} style={{ padding: "17px 48px", fontSize: 16, fontWeight: 800, background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "#fff", border: "none", borderRadius: 14, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 8px 28px rgba(37,99,235,0.3)" }}>✨ One-Click: Idea to Team</button>
            <p style={{ color: T.textMuted, fontSize: 13, marginTop: 10 }}>AI decomposes your project and finds the best team instantly</p>
          </div>
        </div>
      )}
      {step === 2 && (
        <div>
          <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "center" }}>
            <div style={{ padding: "12px 18px", background: T.emeraldLight, border: `1px solid ${T.emerald}44`, borderRadius: 10, display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 20 }}>✅</span>
              <div><div style={{ color: T.emerald, fontWeight: 700, fontSize: 13 }}>AI Analysis Complete</div><div style={{ color: T.textMuted, fontSize: 12 }}>5 roles identified · 18 tasks</div></div>
            </div>
            <Btn onClick={() => setStep(1)} variant="ghost" T={T}>← Edit Project</Btn>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <Card T={T}>
              <SecTitle T={T}>AI Project Decomposition</SecTitle>
              <div style={{ textAlign: "center", marginBottom: 18 }}>
                <div style={{ display: "inline-block", padding: "11px 22px", background: "linear-gradient(135deg,#2563eb,#7c3aed)", borderRadius: 12, color: "#fff", fontWeight: 700 }}>🏗 {form.title || "Your Project"}</div>
              </div>
              {[["⚡", "Core Features", "Auth, profiles, matchmaking"], ["🎨", "Design System", "UI components, wireframes"], ["🔧", "Backend APIs", "REST APIs, database, auth"], ["🤖", "AI Engine", "Recommendation, compatibility"], ["🚀", "Deployment", "CI/CD, hosting, monitoring"]].map(([ic, t, d]) => (
                <div key={t} style={{ display: "flex", gap: 12, padding: "11px 13px", background: T.surfaceAlt, borderRadius: 10, border: `1px solid ${T.border}`, marginBottom: 8 }}>
                  <span style={{ fontSize: 18 }}>{ic}</span>
                  <div><div style={{ fontWeight: 700, fontSize: 13, color: T.textPrimary }}>{t}</div><div style={{ color: T.textMuted, fontSize: 12 }}>{d}</div></div>
                </div>
              ))}
            </Card>
            <Card T={T}>
              <SecTitle T={T}>Required Team Roles</SecTitle>
              {[{ r: "Frontend Developer", sk: ["React", "CSS"], c: T.accent }, { r: "Backend Engineer", sk: ["Node.js", "PostgreSQL"], c: T.violet }, { r: "UI/UX Designer", sk: ["Figma", "UX Research"], c: T.emerald }, { r: "AI/ML Engineer", sk: ["Python", "TensorFlow"], c: T.amber }, { r: "DevOps Engineer", sk: ["Docker", "AWS"], c: T.rose }].map(role => (
                <div key={role.r} style={{ padding: "13px 15px", border: `1px solid ${T.border}`, borderRadius: 12, borderLeft: `4px solid ${role.c}`, background: T.surfaceAlt, marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: T.textPrimary, marginBottom: 6 }}>{role.r}</div>
                  <div style={{ display: "flex", gap: 6 }}>{role.sk.map(s => <Badge key={s} label={s} T={T} />)}</div>
                </div>
              ))}
              <Btn onClick={() => {}} style={{ width: "100%", justifyContent: "center", marginTop: 8 }} size="lg" T={T}>◎ Find Team via Matchmaker →</Btn>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── MATCHMAKER ───────────────────────────────────────────────────────────────
const MatchmakerPage = ({ T }) => {
  const [role, setRole] = useState("Frontend Developer");
  const [invite, setInvite] = useState(null);
  const roles = ["Frontend Developer", "Backend Engineer", "UI/UX Designer", "AI/ML Engineer"];
  const cands = {
    "Frontend Developer": [{ n: "Omar F.", av: "OF", sc: 94, mj: "CS", sk: ["React", "TypeScript"], av2: "Full-time", rl: 97, pp: 8 }, { n: "Elena V.", av: "EV", sc: 89, mj: "SE", sk: ["Vue", "Figma"], av2: "Part-time", rl: 91, pp: 5 }, { n: "Kai Z.", av: "KZ", sc: 83, mj: "CS", sk: ["React", "Redux"], av2: "Full-time", rl: 88, pp: 6 }],
    "Backend Engineer": [{ n: "Riya S.", av: "RS", sc: 96, mj: "CS", sk: ["Node.js", "PostgreSQL"], av2: "Full-time", rl: 98, pp: 10 }, { n: "Tom H.", av: "TH", sc: 88, mj: "IT", sk: ["Python", "FastAPI"], av2: "Part-time", rl: 90, pp: 7 }, { n: "Nora K.", av: "NK", sc: 81, mj: "CS", sk: ["Java", "Spring"], av2: "Full-time", rl: 85, pp: 4 }],
    "UI/UX Designer": [{ n: "Maya P.", av: "MP", sc: 92, mj: "Design", sk: ["Figma", "UX Research"], av2: "Full-time", rl: 94, pp: 9 }, { n: "Alex R.", av: "AR", sc: 85, mj: "HCI", sk: ["Figma", "Framer"], av2: "Part-time", rl: 88, pp: 6 }, { n: "Zara M.", av: "ZM", sc: 79, mj: "Design", sk: ["Adobe XD", "Figma"], av2: "Full-time", rl: 82, pp: 4 }],
    "AI/ML Engineer": [{ n: "Jake L.", av: "JL", sc: 95, mj: "CS", sk: ["Python", "TensorFlow"], av2: "Part-time", rl: 96, pp: 7 }, { n: "Aisha N.", av: "AN", sc: 90, mj: "DS", sk: ["Python", "NLP"], av2: "Full-time", rl: 93, pp: 8 }, { n: "Chris W.", av: "CW", sc: 82, mj: "CS", sk: ["R", "ML Ops"], av2: "Full-time", rl: 86, pp: 5 }],
  };
  return (
    <div>
      {invite && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 500 }} onClick={() => setInvite(null)}>
          <div onClick={e => e.stopPropagation()} style={{ background: T.surface, borderRadius: 16, padding: 28, maxWidth: 460, width: "90%", boxShadow: T.shadowMd, border: `1px solid ${T.border}` }}>
            <Badge label="✉ SMART INVITE PREVIEW" T={T} />
            <h3 style={{ color: T.textPrimary, fontFamily: "'Poppins',sans-serif", margin: "12px 0 4px" }}>Invite {invite.n}</h3>
            <div style={{ background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: 10, padding: 16, marginTop: 16, marginBottom: 20 }}>
              <p style={{ color: T.textSecondary, fontSize: 13, lineHeight: 1.7, margin: 0 }}>Hi <strong>{invite.n}</strong>,<br /><br />We'd love for you to join <strong>UniConnect Platform</strong> as <strong>{role}</strong>.<br /><br />🤖 Our AI matched you with a <strong>{invite.sc}% compatibility score</strong> based on your skills in {invite.sk.join(", ")} and {invite.rl}% reliability.</p>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}><Btn onClick={() => setInvite(null)} variant="ghost" T={T}>Cancel</Btn><Btn onClick={() => setInvite(null)} T={T}>✉ Send Invite</Btn></div>
          </div>
        </div>
      )}
      <SecTitle T={T}>Smart Matchmaker</SecTitle>
      <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
        {roles.map(r => <button key={r} onClick={() => setRole(r)} style={{ padding: "9px 18px", border: `1.5px solid ${role === r ? T.accent : T.border}`, borderRadius: 10, background: role === r ? T.accentLight : T.surface, color: role === r ? T.accent : T.textSecondary, fontWeight: role === r ? 700 : 500, fontSize: 13, cursor: "pointer", fontFamily: "'Poppins',sans-serif" }}>{r}</button>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
        {(cands[role] || []).map((c, i) => (
          <Card key={c.n} T={T} style={{ position: "relative" }}>
            {i === 0 && <div style={{ position: "absolute", top: 14, right: 14 }}><Badge label="🏆 TOP MATCH" variant="emerald" T={T} /></div>}
            <div style={{ textAlign: "center", marginBottom: 16, paddingTop: i === 0 ? 8 : 0 }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 auto 10px" }}>{c.av}</div>
              <div style={{ fontWeight: 800, fontSize: 16, color: T.textPrimary }}>{c.n}</div>
              <div style={{ color: T.textMuted, fontSize: 12 }}>{c.mj} · {c.av2}</div>
            </div>
            <div style={{ textAlign: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: i === 0 ? T.emerald : T.accent }}>{c.sc}%</div>
              <div style={{ color: T.textMuted, fontSize: 12 }}>Compatibility Score</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[["Reliability", `${c.rl}%`], ["Projects", c.pp]].map(([l, v]) => (
                <div key={l} style={{ textAlign: "center", padding: "10px", background: T.surfaceAlt, borderRadius: 8 }}><div style={{ fontWeight: 700, fontSize: 15, color: T.textPrimary }}>{v}</div><div style={{ color: T.textMuted, fontSize: 11 }}>{l}</div></div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>{c.sk.map(s => <Badge key={s} label={s} T={T} />)}</div>
            <div style={{ display: "flex", gap: 8 }}><Btn onClick={() => setInvite(c)} style={{ flex: 1, justifyContent: "center" }} T={T}>✉ Invite</Btn><Btn onClick={() => {}} variant="ghost" size="sm" T={T}>Replace</Btn></div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const ProjectsPage = ({ T }) => {
  const [filter, setFilter] = useState("all");
  const projs = [
    { n: "UniConnect Platform", st: "active", pr: 62, mb: 5, dl: "Apr 18", rl: "Lead Developer", tg: "Web App" },
    { n: "AI Study Scheduler", st: "active", pr: 38, mb: 4, dl: "May 2", rl: "Backend Dev", tg: "AI/ML" },
    { n: "Campus Event Finder", st: "completed", pr: 100, mb: 3, dl: "Mar 10", rl: "Full Stack", tg: "Mobile" },
    { n: "Research Paper Summarizer", st: "completed", pr: 100, mb: 2, dl: "Feb 28", rl: "ML Engineer", tg: "AI/ML" },
    { n: "Virtual Lab Simulator", st: "pending", pr: 0, mb: 0, dl: "TBD", rl: "Project Lead", tg: "EdTech" },
  ];
  const shown = filter === "all" ? projs : projs.filter(p => p.st === filter);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}><SecTitle T={T}>My Projects</SecTitle><Btn onClick={() => {}} T={T}>+ New Project</Btn></div>
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["all", "active", "completed", "pending"].map(f => <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 16px", border: `1.5px solid ${filter === f ? T.accent : T.border}`, borderRadius: 8, background: filter === f ? T.accentLight : T.surface, color: filter === f ? T.accent : T.textSecondary, fontWeight: filter === f ? 700 : 500, fontSize: 13, cursor: "pointer", fontFamily: "'Poppins',sans-serif", textTransform: "capitalize" }}>{f}</button>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {shown.map(p => (
          <Card key={p.n} T={T} style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 24px", flexWrap: "wrap" }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: p.st === "completed" ? T.emeraldLight : p.st === "pending" ? T.surfaceAlt : T.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{p.st === "completed" ? "✅" : p.st === "pending" ? "⏳" : "🚀"}</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}><span style={{ fontWeight: 700, fontSize: 15, color: T.textPrimary }}>{p.n}</span><Badge label={p.tg} T={T} /><Badge label={p.st.toUpperCase()} variant={p.st === "completed" ? "emerald" : p.st === "pending" ? "gray" : "default"} T={T} /></div>
              <div style={{ display: "flex", gap: 20, color: T.textMuted, fontSize: 12, marginBottom: 8, flexWrap: "wrap" }}><span>Role: <strong style={{ color: T.textSecondary }}>{p.rl}</strong></span><span>👥 {p.mb}</span><span>📅 {p.dl}</span></div>
              {p.st !== "pending" && <div style={{ display: "flex", alignItems: "center", gap: 10 }}><div style={{ flex: 1, background: T.border, borderRadius: 4, height: 6 }}><div style={{ width: `${p.pr}%`, height: "100%", borderRadius: 4, background: p.st === "completed" ? T.emerald : T.accent }} /></div><span style={{ color: T.textMuted, fontSize: 12 }}>{p.pr}%</span></div>}
            </div>
            <div style={{ display: "flex", gap: 8 }}><Btn onClick={() => {}} variant="secondary" size="sm" T={T}>View</Btn>{p.st === "active" && <Btn onClick={() => {}} size="sm" T={T}>Open</Btn>}</div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── MESSAGES ─────────────────────────────────────────────────────────────────
const MessagesPage = ({ T }) => {
  const [activeChat, setActiveChat] = useState("UniConnect Team");
  const [msg, setMsg] = useState("");
  const chats = [{ n: "UniConnect Team", av: "UC", un: 4, last: "James: pushed the auth fix", t: "2m" }, { n: "AI Matchmaker Bot", av: "🤖", un: 3, last: "3 new candidates found!", t: "1h" }, { n: "Study Scheduler Team", av: "SS", un: 0, last: "Riya: design looks great!", t: "3h" }, { n: "Campus Events Team", av: "CE", un: 0, last: "Project complete ✅", t: "2d" }];
  const msgs = [{ f: "James T.", av: "JT", tx: "Hey team! Just pushed the auth fix. Can someone review the PR?", t: "10:02 AM", me: false }, { f: "Priya M.", av: "PM", tx: "On it! Wireframes done too 🎨", t: "10:08 AM", me: false }, { f: "Sara K.", av: "SK", tx: "Great! PR approved and merged ✅", t: "10:15 AM", me: true }, { f: "AI Bot", av: "🤖", tx: "⚡ Alert: Leo C. inactive 3 days. Use Auto-Replace in workspace.", t: "10:20 AM", me: false }, { f: "Sara K.", av: "SK", tx: "Thanks! I'll handle it.", t: "10:22 AM", me: true }];
  return (
    <div>
      <SecTitle T={T}>Messages</SecTitle>
      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", background: T.surface, borderRadius: 16, border: `1px solid ${T.border}`, overflow: "hidden", boxShadow: T.shadow, height: 560 }}>
        <div style={{ borderRight: `1px solid ${T.border}`, overflowY: "auto" }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${T.border}` }}><input placeholder="🔍  Search..." style={{ width: "100%", padding: "9px 12px", border: `1.5px solid ${T.border}`, borderRadius: 8, fontSize: 13, fontFamily: "'Poppins',sans-serif", outline: "none", background: T.inputBg, color: T.textPrimary, boxSizing: "border-box" }} /></div>
          {chats.map(c => (
            <div key={c.n} onClick={() => setActiveChat(c.n)} style={{ padding: "14px 16px", cursor: "pointer", background: activeChat === c.n ? T.navActive : "transparent", borderLeft: `3px solid ${activeChat === c.n ? T.accent : "transparent"}`, display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{c.av}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}><span style={{ fontWeight: 700, fontSize: 13, color: T.textPrimary }}>{c.n}</span><span style={{ color: T.textMuted, fontSize: 11 }}>{c.t}</span></div>
                <div style={{ color: T.textMuted, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.last}</div>
              </div>
              {c.un > 0 && <div style={{ width: 20, height: 20, borderRadius: "50%", background: T.accent, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.un}</div>}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 700 }}>UC</div>
            <div><div style={{ fontWeight: 700, fontSize: 14, color: T.textPrimary }}>{activeChat}</div><div style={{ color: T.emerald, fontSize: 12 }}>● 4 online</div></div>
          </div>
          <div style={{ flex: 1, padding: "16px 20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 10, flexDirection: m.me ? "row-reverse" : "row", alignItems: "flex-end" }}>
                {!m.me && <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{m.av}</div>}
                <div style={{ maxWidth: "65%" }}>
                  {!m.me && <div style={{ color: T.textMuted, fontSize: 11, marginBottom: 4 }}>{m.f}</div>}
                  <div style={{ padding: "10px 14px", borderRadius: m.me ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.me ? T.accent : T.chatBubble, color: m.me ? "#fff" : T.textPrimary, fontSize: 13, lineHeight: 1.6, border: m.me ? "none" : `1px solid ${T.border}` }}>{m.tx}</div>
                  <div style={{ color: T.textMuted, fontSize: 10, marginTop: 3, textAlign: m.me ? "right" : "left" }}>{m.t}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: "12px 16px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 10 }}>
            <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Type a message..." style={{ flex: 1, padding: "11px 14px", border: `1.5px solid ${T.border}`, borderRadius: 10, fontSize: 13, fontFamily: "'Poppins',sans-serif", outline: "none", background: T.inputBg, color: T.textPrimary }} onKeyDown={e => e.key === "Enter" && setMsg("")} />
            <Btn onClick={() => setMsg("")} T={T}>Send ↗</Btn>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
const SettingsPage = ({ onLogout, isDark, toggleTheme, T }) => {
  const [notifs, setNotifs] = useState({ email: true, ai: true, team: true, weekly: false, invites: true });
  const [priv, setPriv] = useState({ pub: true, skills: true, aiMatch: true });
  const [saved, setSaved] = useState(false);
  const Toggle = ({ v, onChange }) => (
    <div onClick={onChange} style={{ width: 44, height: 24, borderRadius: 12, background: v ? T.accent : T.border, cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: v ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </div>
  );
  return (
    <div style={{ maxWidth: 700 }}>
      <SecTitle T={T}>Settings</SecTitle>

      {/* Theme toggle card */}
      <Card T={T} style={{ marginBottom: 20, border: `2px solid ${T.accent}33` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: isDark ? "linear-gradient(135deg,#1e1b4b,#0f172a)" : "linear-gradient(135deg,#eff6ff,#f0f4f8)", border: `2px solid ${T.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{isDark ? "🌙" : "☀️"}</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: T.textPrimary, fontWeight: 700, fontSize: 16, fontFamily: "'Poppins',sans-serif" }}>Appearance</div>
            <div style={{ color: T.textMuted, fontSize: 13, marginTop: 2 }}>Currently: <strong style={{ color: T.accent }}>{isDark ? "Dark Mode" : "Light Mode"}</strong></div>
          </div>
          <button onClick={toggleTheme} style={{ padding: "11px 24px", background: isDark ? "linear-gradient(135deg,#f0f4f8,#e2e8f0)" : "linear-gradient(135deg,#0f172a,#1e1b4b)", border: "none", borderRadius: 10, color: isDark ? "#0f172a" : "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: T.shadowMd }}>
            {isDark ? "☀️ Switch to Light" : "🌙 Switch to Dark"}
          </button>
        </div>
      </Card>

      <Card T={T} style={{ marginBottom: 20 }}>
        <h3 style={{ color: T.textPrimary, fontWeight: 700, fontSize: 15, marginBottom: 20, fontFamily: "'Poppins',sans-serif" }}>Account Information</h3>
        <Field label="Full Name" value="Sara Kim" onChange={() => {}} T={T} />
        <Field label="Email" type="email" value="sara.kim@berkeley.edu" onChange={() => {}} T={T} />
        <Field label="University" value="University of California, Berkeley" onChange={() => {}} T={T} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="Major" value="Computer Science" onChange={() => {}} T={T} />
          <div>
            <label style={{ display: "block", color: T.textSecondary, fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Level</label>
            <select style={{ width: "100%", padding: "11px 14px", border: `1.5px solid ${T.border}`, borderRadius: 10, fontSize: 14, fontFamily: "'Poppins',sans-serif", color: T.textPrimary, background: T.inputBg, outline: "none" }}>
              <option>Junior</option><option>Sophomore</option><option>Senior</option><option>Graduate</option>
            </select>
          </div>
        </div>
      </Card>

      <Card T={T} style={{ marginBottom: 20 }}>
        <h3 style={{ color: T.textPrimary, fontWeight: 700, fontSize: 15, marginBottom: 20, fontFamily: "'Poppins',sans-serif" }}>Notifications</h3>
        {[["email", "Email Notifications", "Receive updates via email"], ["ai", "AI Alerts", "Risk flags and AI recommendations"], ["team", "Team Updates", "Activity from teammates"], ["weekly", "Weekly Report", "Summary every Monday"], ["invites", "Team Invites", "When invited to a project"]].map(([k, l, d]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid ${T.border}` }}>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14, color: T.textPrimary }}>{l}</div><div style={{ color: T.textMuted, fontSize: 12 }}>{d}</div></div>
            <Toggle v={notifs[k]} onChange={() => setNotifs({ ...notifs, [k]: !notifs[k] })} />
          </div>
        ))}
      </Card>

      <Card T={T} style={{ marginBottom: 20 }}>
        <h3 style={{ color: T.textPrimary, fontWeight: 700, fontSize: 15, marginBottom: 20, fontFamily: "'Poppins',sans-serif" }}>Privacy</h3>
        {[["pub", "Public Profile", "Allow others to view your profile"], ["skills", "Show Skills Publicly", "Display your skill matrix"], ["aiMatch", "Allow AI Matchmaking", "Let AI suggest you for teams"]].map(([k, l, d]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid ${T.border}` }}>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14, color: T.textPrimary }}>{l}</div><div style={{ color: T.textMuted, fontSize: 12 }}>{d}</div></div>
            <Toggle v={priv[k]} onChange={() => setPriv({ ...priv, [k]: !priv[k] })} />
          </div>
        ))}
      </Card>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Btn onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} size="lg" T={T}>{saved ? "✓ Saved!" : "Save Changes"}</Btn>
        <Btn onClick={() => {}} variant="ghost" T={T}>Reset</Btn>
        <Btn onClick={onLogout} variant="danger" style={{ marginLeft: "auto" }} T={T}>Log Out</Btn>
      </div>
    </div>
  );
};

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [nav, setNav] = useState("workspace");
  const [isDark, setIsDark] = useState(false);
  const T = isDark ? DARK : LIGHT;

  if (!loggedIn) return <AuthPage onLogin={() => setLoggedIn(true)} />;

  const page = () => {
    switch (nav) {
      case "workspace": return <WorkspacePage T={T} />;
      case "profile": return <ProfilePage T={T} />;
      case "create": return <CreatePage T={T} />;
      case "matchmaker": return <MatchmakerPage T={T} />;
      case "projects": return <ProjectsPage T={T} />;
      case "messages": return <MessagesPage T={T} />;
      case "settings": return <SettingsPage onLogout={() => setLoggedIn(false)} isDark={isDark} toggleTheme={() => setIsDark(!isDark)} T={T} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:${T.bg};font-family:'Poppins',sans-serif;transition:background 0.3s;}
        ::-webkit-scrollbar{width:6px;height:6px;}
        ::-webkit-scrollbar-track{background:${T.bg};}
        ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px;}
        button{transition:opacity 0.15s;}button:hover{opacity:0.85;}
        input,textarea,select{font-family:'Poppins',sans-serif;}
      `}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: T.bg }}>
        <Sidebar active={nav} setActive={setNav} onLogout={() => setLoggedIn(false)} T={T} />
        <main style={{ marginLeft: 230, flex: 1, padding: "36px 36px 64px", minHeight: "100vh" }}>
          {page()}
        </main>
      </div>
    </>
  );
}
