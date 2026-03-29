import React, { useMemo } from "react";

const GRADE_CONFIG = [
  { label: "O  (90-100)", min: 90, max: 100, color: "#1D9E75", textColor: "#085041" },
  { label: "A+ (80-89)",  min: 80, max: 89,  color: "#378ADD", textColor: "#0C447C" },
  { label: "A  (70-79)",  min: 70, max: 79,  color: "#7F77DD", textColor: "#3C3489" },
  { label: "B  (60-69)",  min: 60, max: 69,  color: "#EF9F27", textColor: "#633806" },
  { label: "C  (50-59)",  min: 50, max: 59,  color: "#D85A30", textColor: "#4A1B0C" },
  { label: "Fail (<50)",  min: 0,  max: 49,  color: "#E24B4A", textColor: "#501313" },
];

const StatCard = ({ label, value, sub, subColor }) => (
  <div style={{
    background: "var(--color-background-secondary, #f5f5f5)",
    borderRadius: 8, padding: "14px 18px", flex: 1, minWidth: 0
  }}>
    <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 600, color: "#222" }}>{value}</div>
    {sub && (
      <div style={{ fontSize: 11, marginTop: 2, color: subColor || "#888" }}>{sub}</div>
    )}
  </div>
);

const MarksDashboard = ({ students }) => {
  const stats = useMemo(() => {
    if (!students || students.length === 0) return null;

    const valid = students.filter(s => s.marks >= 0 && s.marks <= 100);
    const total = valid.length;
    const passed = valid.filter(s => s.marks >= 50).length;
    const failed = total - passed;
    const avg = total > 0
      ? (valid.reduce((sum, s) => sum + (parseFloat(s.marks) || 0), 0) / total).toFixed(1)
      : 0;

    const maxMark = Math.max(...valid.map(s => parseFloat(s.marks) || 0));
    const topper = valid.find(s => parseFloat(s.marks) === maxMark);

    const atRisk = valid
      .filter(s => s.marks < 40)
      .sort((a, b) => a.marks - b.marks);

    const gradeCounts = GRADE_CONFIG.map(g => ({
      ...g,
      count: valid.filter(s => s.marks >= g.min && s.marks <= g.max).length,
    }));

    return { total, passed, failed, avg, maxMark, topper, atRisk, gradeCounts };
  }, [students]);

  if (!stats || stats.total === 0) return null;

  const passRate = ((stats.passed / stats.total) * 100).toFixed(1);

  return (
    <div style={{
      background: "white",
      borderRadius: 12,
      border: "1px solid #e8e8e8",
      padding: 24,
      marginBottom: 25,
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1D9E75 0%, #0F6E56 100%)",
        margin: "-24px -24px 20px -24px",
        padding: "18px 24px",
        borderRadius: "12px 12px 0 0",
      }}>
        <h3 style={{ margin: 0, color: "white", fontSize: 18, fontWeight: 600 }}>
          Analytics Dashboard
        </h3>
        <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
          Live summary — updates as you edit marks
        </p>
      </div>

      {/* Stat cards row */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <StatCard label="Total students" value={stats.total} />
        <StatCard
          label="Class average"
          value={stats.avg}
          sub={parseFloat(stats.avg) >= 50 ? "Above passing" : "Below passing"}
          subColor={parseFloat(stats.avg) >= 50 ? "#1D9E75" : "#E24B4A"}
        />
        <StatCard
          label="Pass rate"
          value={`${passRate}%`}
          sub={`${stats.passed} students passed`}
          subColor="#1D9E75"
        />
        <StatCard
          label="Highest mark"
          value={stats.maxMark}
          sub={stats.topper?.name || ""}
          subColor="#378ADD"
        />
        <StatCard
          label="At risk"
          value={stats.atRisk.length}
          sub="scored below 40"
          subColor={stats.atRisk.length > 0 ? "#E24B4A" : "#1D9E75"}
        />
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

        {/* Grade distribution bar chart */}
        <div style={{
          border: "1px solid #eee", borderRadius: 10, padding: 16
        }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#555", marginBottom: 12 }}>
            Grade distribution
          </div>
          {stats.gradeCounts.map((g) => {
            const pct = stats.total > 0 ? Math.round((g.count / stats.total) * 100) : 0;
            return (
              <div key={g.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: "#888", width: 80, textAlign: "right", flexShrink: 0 }}>
                  {g.label}
                </span>
                <div style={{
                  flex: 1, background: "#f3f3f3", borderRadius: 4, height: 22, overflow: "hidden"
                }}>
                  <div style={{
                    width: `${Math.max(pct, pct > 0 ? 8 : 0)}%`,
                    height: "100%",
                    background: g.color,
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 6,
                    fontSize: 11,
                    fontWeight: 600,
                    color: g.textColor,
                    transition: "width 0.5s ease",
                  }}>
                    {pct > 0 ? `${pct}%` : ""}
                  </div>
                </div>
                <span style={{ fontSize: 12, color: "#888", width: 24, flexShrink: 0 }}>
                  {g.count}
                </span>
              </div>
            );
          })}
        </div>

        {/* At-risk students list */}
        <div style={{ border: "1px solid #eee", borderRadius: 10, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#555", marginBottom: 12 }}>
            At-risk students
            <span style={{
              marginLeft: 8, fontSize: 11, background: "#FCEBEB",
              color: "#A32D2D", padding: "2px 8px", borderRadius: 10
            }}>
              below 40
            </span>
          </div>

          {stats.atRisk.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "20px 0",
              color: "#1D9E75", fontSize: 13
            }}>
              No at-risk students
            </div>
          ) : (
            <>
              {stats.atRisk.slice(0, 6).map((s, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "center", padding: "7px 0",
                  borderBottom: i < Math.min(stats.atRisk.length, 6) - 1
                    ? "0.5px solid #f0f0f0" : "none",
                  fontSize: 13,
                }}>
                  <span style={{ color: "#333" }}>{s.name}</span>
                  <span style={{
                    fontSize: 11, padding: "2px 10px", borderRadius: 10,
                    fontWeight: 600,
                    background: s.marks < 25 ? "#FCEBEB" : "#FAEEDA",
                    color: s.marks < 25 ? "#A32D2D" : "#633806",
                  }}>
                    {s.marks} / 100
                  </span>
                </div>
              ))}
              {stats.atRisk.length > 6 && (
                <div style={{ fontSize: 12, color: "#888", marginTop: 8 }}>
                  + {stats.atRisk.length - 6} more students
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Pass vs fail summary bar */}
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>
          Overall pass vs fail
        </div>
        <div style={{
          display: "flex", height: 12, borderRadius: 6, overflow: "hidden", background: "#f0f0f0"
        }}>
          <div style={{
            width: `${passRate}%`, background: "#1D9E75", transition: "width 0.5s ease"
          }} />
          <div style={{
            width: `${100 - parseFloat(passRate)}%`, background: "#E24B4A"
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginTop: 4 }}>
          <span style={{ color: "#1D9E75" }}>Pass {passRate}%</span>
          <span style={{ color: "#E24B4A" }}>Fail {(100 - parseFloat(passRate)).toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
};

export default MarksDashboard;
