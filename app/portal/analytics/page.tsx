import { AppShell } from "@/components/app-shell";
import { Card, SearchField, TopbarButtons } from "@/components/app-ui";
import { analyticsMetrics, serviceDistribution, serviceMetrics } from "@/lib/data";

export default function AnalyticsPage() {
  return (
    <AppShell
      title="Performance Reports"
      subtitle="Monitor conversion, service performance, and premium concierge efficiency."
      actions={
        <>
          <SearchField placeholder="Search metrics..." />
          <TopbarButtons />
        </>
      }
    >
      <div className="section-grid">
        <div className="grid-4">
          {analyticsMetrics.map((metric, index) => (
            <Card
              key={metric.label}
              className={index === 3 ? "hero-card" : undefined}
              style={index === 3 ? { padding: 28 } : undefined}
            >
              <p
                className={index === 3 ? undefined : "muted"}
                style={{
                  marginTop: 0,
                  marginBottom: 10,
                  fontWeight: 700,
                  color: index === 3 ? "rgba(255,255,255,0.72)" : undefined
                }}
              >
                {metric.label}
              </p>
              <div
                style={{
                  fontFamily: "var(--font-headline)",
                  fontWeight: 800,
                  fontSize: index === 3 ? "3rem" : "2rem",
                  color: index === 3 ? "white" : undefined
                }}
              >
                {metric.value}
              </div>
              <p
                style={{
                  marginBottom: 0,
                  color: index === 3 ? "rgba(255,255,255,0.78)" : "var(--secondary)",
                  fontWeight: 700
                }}
              >
                {metric.delta}
              </p>
            </Card>
          ))}
        </div>

        <div className="grid-2-1">
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <h2 style={{ marginTop: 0, fontFamily: "var(--font-headline)" }}>
                  Conversion Rate Trend
                </h2>
                <p className="muted">Daily performance across all booking channels</p>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="button-secondary">Day</button>
                <button className="button-secondary">Week</button>
              </div>
            </div>
            <svg viewBox="0 0 800 240" style={{ width: "100%", height: 280 }}>
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1456cc" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#1456cc" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M0 170 C110 120, 160 170, 250 145 S430 70, 520 95 S700 140, 800 55 L800 240 L0 240 Z"
                fill="url(#chartFill)"
              />
              <path
                d="M0 170 C110 120, 160 170, 250 145 S430 70, 520 95 S700 140, 800 55"
                fill="none"
                stroke="#1456cc"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="250" cy="145" r="7" fill="#1456cc" />
              <circle cx="520" cy="95" r="7" fill="#1456cc" />
              <circle cx="800" cy="55" r="7" fill="#1456cc" />
            </svg>
          </Card>

          <Card>
            <h2 style={{ marginTop: 0, fontFamily: "var(--font-headline)" }}>Service Distribution</h2>
            <div style={{ display: "grid", gap: 18 }}>
              {serviceDistribution.map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                      fontWeight: 700
                    }}
                  >
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="metric-bar">
                    <span style={{ width: `${item.value}%`, background: item.tone }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: 24, display: "flex", justifyContent: "space-between", gap: 16 }}>
            <div>
              <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>Recent Service Metrics</h2>
              <p className="muted">Track revenue, response times, and maintenance status.</p>
            </div>
            <SearchField placeholder="Filter logs..." />
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Service Name</th>
                  <th>Status</th>
                  <th>Efficiency</th>
                  <th>Avg Response</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {serviceMetrics.map((service) => (
                  <tr key={service.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{service.name}</div>
                      <div className="muted" style={{ fontSize: 12 }}>
                        Service ID: {service.id}
                      </div>
                    </td>
                    <td>{service.status}</td>
                    <td>{service.efficiency}</td>
                    <td>{service.response}</td>
                    <td style={{ fontWeight: 700, color: "var(--primary)" }}>{service.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
