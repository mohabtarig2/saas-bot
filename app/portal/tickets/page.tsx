import { AppShell } from "@/components/app-shell";
import { Card, SearchField, StatusBadge, TopbarButtons } from "@/components/app-ui";
import { tickets } from "@/lib/data";

export default function TicketsPage() {
  return (
    <AppShell
      title="Ticket Explorer"
      subtitle="Manage, triage, and resolve premium support requests."
      actions={
        <>
          <SearchField placeholder="Search tickets..." />
          <TopbarButtons />
        </>
      }
    >
      <div className="section-grid">
        <div className="grid-3">
          <Card>
            <p className="muted" style={{ marginTop: 0 }}>Total Tickets</p>
            <div style={{ fontSize: "2.7rem", fontWeight: 800, fontFamily: "var(--font-headline)" }}>
              1,284
            </div>
            <StatusBadge label="+12%" />
          </Card>
          <Card>
            <p className="muted" style={{ marginTop: 0 }}>Open Tickets</p>
            <div style={{ fontSize: "2.7rem", fontWeight: 800, fontFamily: "var(--font-headline)" }}>
              42
            </div>
            <StatusBadge label="Critical" />
          </Card>
          <Card className="hero-card">
            <p style={{ color: "rgba(255,255,255,0.7)", marginTop: 0 }}>Avg. Resolution Time</p>
            <div style={{ fontSize: "2.7rem", fontWeight: 800, fontFamily: "var(--font-headline)" }}>
              4.2 hrs
            </div>
            <p style={{ marginBottom: 0, color: "rgba(255,255,255,0.82)" }}>AI triage is reducing queue load.</p>
          </Card>
        </div>

        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div
            style={{
              padding: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16
            }}
          >
            <div style={{ display: "flex", gap: 12 }}>
              <button className="button-secondary">All Tickets</button>
              <button className="button-secondary">Assigned to Me</button>
              <button className="button-secondary">Unassigned</button>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="button-secondary">Advanced Filters</button>
              <a href="/tickets/new" className="button-primary">
                Create New Ticket
              </a>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Subject</th>
                  <th>Customer</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assignee</th>
                  <th>Last Update</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td style={{ fontWeight: 800, color: "var(--primary)", fontFamily: "monospace" }}>
                      {ticket.id}
                    </td>
                    <td style={{ fontWeight: 700 }}>{ticket.subject}</td>
                    <td>
                      <div style={{ fontWeight: 700 }}>{ticket.customer}</div>
                      <div className="muted" style={{ fontSize: 12 }}>
                        {ticket.tier}
                      </div>
                    </td>
                    <td>
                      <StatusBadge label={ticket.priority} />
                    </td>
                    <td>
                      <StatusBadge label={ticket.status} />
                    </td>
                    <td>{ticket.assignee}</td>
                    <td>{ticket.updated}</td>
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
