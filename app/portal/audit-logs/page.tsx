import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { Card, SearchField, StatusBadge, TopbarButtons } from "@/components/app-ui";
import { auditLogs, auditStats } from "@/lib/data";

export default function AuditLogsPage() {
  return (
    <AppShell
      title="Audit Logs"
      subtitle="Track every administrative action across your travel operations stack."
      actions={
        <>
          <SearchField placeholder="Search activities..." />
          <TopbarButtons />
        </>
      }
    >
      <div className="section-grid">
        <div className="grid-2-1">
          <Card className="hero-card" style={{ padding: 32 }}>
            <span
              className="badge"
              style={{ background: "rgba(255,255,255,0.12)", color: "white", marginBottom: 18 }}
            >
              System Integrity
            </span>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-headline)",
                fontSize: "2.35rem",
                lineHeight: 1.05,
                maxWidth: 520
              }}
            >
              Activity and Compliance Transparency Dashboard
            </h2>
            <p style={{ maxWidth: 560, color: "rgba(255,255,255,0.78)", fontSize: 15 }}>
              Azure Nomad keeps a forensic-grade audit trail for staff actions, automations,
              and customer-impacting changes.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginTop: 28,
                color: "rgba(255,255,255,0.78)"
              }}
            >
              <div style={{ display: "flex", marginInlineEnd: 8 }}>
                {["A", "S", "M", "+12"].map((label, index) => (
                  <div
                    key={label}
                    style={{
                      width: 42,
                      height: 42,
                      marginInlineStart: index === 0 ? 0 : -10,
                      borderRadius: 999,
                      display: "grid",
                      placeItems: "center",
                      background: index === 3 ? "rgba(255,255,255,0.18)" : "#d8e6ff",
                      color: index === 3 ? "white" : "var(--primary)",
                      border: "2px solid rgba(255,255,255,0.35)",
                      fontWeight: 800
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
              <span>Active staff contributors tracked</span>
            </div>
          </Card>

          <div className="section-grid">
            {auditStats.map((stat) => (
              <Card key={stat.label}>
                <p className="muted" style={{ marginTop: 0, marginBottom: 8, fontWeight: 700 }}>
                  {stat.label}
                </p>
                <div
                  style={{
                    fontFamily: "var(--font-headline)",
                    fontSize: "2rem",
                    fontWeight: 800,
                    marginBottom: 10
                  }}
                >
                  {stat.value}
                </div>
                <span
                  className="badge"
                  style={{
                    background: stat.tone === "green" ? "var(--secondary-soft)" : "#e5edff",
                    color: stat.tone === "green" ? "var(--secondary)" : "var(--primary)"
                  }}
                >
                  {stat.delta}
                </span>
              </Card>
            ))}
          </div>
        </div>

        <Card>
          <div className="grid-4" style={{ gap: 16 }}>
            <div className="pill-input">
              <AppIcon name="history" size={16} className="muted" />
              <select defaultValue="All Staff Members">
                <option>All Staff Members</option>
                <option>Ahmed Abdullah</option>
                <option>Sara Al-Farsi</option>
                <option>Marcus Chen</option>
                <option>System Automations</option>
              </select>
            </div>
            <div className="pill-input">
              <AppIcon name="menu" size={16} className="muted" />
              <select defaultValue="All Action Types">
                <option>All Action Types</option>
                <option>Booking Updates</option>
                <option>Lead Deletion</option>
                <option>System Notifications</option>
                <option>Access Logs</option>
              </select>
            </div>
            <div className="pill-input">
              <AppIcon name="calendar" size={16} className="muted" />
              <input placeholder="Jan 1, 2024 - Jan 31, 2024" />
            </div>
            <button className="button-primary">
              <AppIcon name="download" size={16} />
              Export CSV
            </button>
          </div>
        </Card>

        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Staff Member</th>
                  <th>Action Performed</th>
                  <th>Entity Affected</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={`${log.timestamp}-${log.entity}`}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{log.timestamp}</div>
                      <div className="muted" style={{ fontSize: 12 }}>
                        {log.relative}
                      </div>
                    </td>
                    <td style={{ fontWeight: 600 }}>{log.actor}</td>
                    <td>{log.action}</td>
                    <td>
                      <span
                        style={{
                          padding: "7px 12px",
                          borderRadius: 999,
                          background: "var(--surface-soft)",
                          fontFamily: "monospace",
                          fontSize: 12
                        }}
                      >
                        {log.entity}
                      </span>
                    </td>
                    <td>
                      <StatusBadge label={log.status} />
                    </td>
                    <td>
                      <button className="button-secondary" style={{ padding: "10px 14px" }}>
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 20,
              background: "rgba(238, 243, 249, 0.6)"
            }}
          >
            <span className="muted">Showing 1-10 of 1,429 entries</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="button-secondary">1</button>
              <button className="button-secondary">2</button>
              <button className="button-secondary">3</button>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
