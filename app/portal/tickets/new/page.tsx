import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppIcon } from "@/components/icons";
import { Card, TopbarButtons } from "@/components/app-ui";

export default function NewTicketPage() {
  return (
    <AppShell
      title="Create Ticket"
      subtitle="Capture support requests with a clean, structured intake form."
      actions={<TopbarButtons />}
    >
      <Card style={{ maxWidth: 1080, margin: "0 auto", padding: 0, overflow: "hidden" }}>
        <div className="split-layout">
          <section
            className="hero-card"
            style={{
              padding: 32,
              minHeight: 720,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              <span
                className="badge"
                style={{ background: "rgba(255,255,255,0.12)", color: "white", marginBottom: 18 }}
              >
                Concierge Desk Support
              </span>
              <h2 style={{ fontFamily: "var(--font-headline)", fontSize: "2.2rem", marginTop: 0 }}>
                Our premium team keeps every trip uninterrupted.
              </h2>
              <p style={{ color: "rgba(255,255,255,0.8)" }}>
                Use this form to route travel, billing, or technical issues to the correct queue.
              </p>
            </div>
            <div
              style={{
                padding: 18,
                borderRadius: 22,
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: "#66ff8e",
                    boxShadow: "0 0 10px rgba(102,255,142,0.8)"
                  }}
                />
                <span style={{ fontWeight: 700 }}>Live support status</span>
              </div>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.78)" }}>
                Typical response time: 12 minutes
              </p>
            </div>
          </section>

          <section style={{ padding: 32 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "start",
                marginBottom: 26
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>Create Ticket</h2>
                <p className="muted">Please provide the details of your request.</p>
              </div>
              <Link href="/tickets" className="button-secondary">
                Close
              </Link>
            </div>

            <form className="form-grid">
              <div className="form-grid">
                <label htmlFor="subject" style={{ fontWeight: 700 }}>
                  Ticket Subject
                </label>
                <div className="pill-input" style={{ borderRadius: 18 }}>
                  <input id="subject" placeholder="Summarize your request..." />
                </div>
              </div>

              <div className="form-grid two">
                <div className="form-grid">
                  <label htmlFor="category" style={{ fontWeight: 700 }}>
                    Category
                  </label>
                  <div className="pill-input" style={{ borderRadius: 18 }}>
                    <select id="category" defaultValue="technical">
                      <option value="technical">Technical</option>
                      <option value="billing">Billing</option>
                      <option value="booking">Booking</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid">
                  <label style={{ fontWeight: 700 }}>Priority</label>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: 10
                    }}
                  >
                    {["Low", "Medium", "High"].map((priority, index) => (
                      <button
                        key={priority}
                        type="button"
                        className={index === 1 ? "button-primary" : "button-secondary"}
                        style={{ width: "100%" }}
                      >
                        {priority}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-grid">
                <label htmlFor="description" style={{ fontWeight: 700 }}>
                  Description
                </label>
                <div className="pill-input" style={{ borderRadius: 22, padding: 20 }}>
                  <textarea
                    id="description"
                    rows={6}
                    placeholder="Describe the issue in detail..."
                    style={{ resize: "vertical" }}
                  />
                </div>
              </div>

              <div className="form-grid">
                <label style={{ fontWeight: 700 }}>Attachments</label>
                <div
                  style={{
                    border: "2px dashed rgba(18, 32, 51, 0.14)",
                    borderRadius: 24,
                    padding: 28,
                    textAlign: "center",
                    background: "var(--surface-soft)"
                  }}
                >
                  <AppIcon name="download" size={26} />
                  <p style={{ marginBottom: 8, fontWeight: 700 }}>Click to upload or drag and drop</p>
                  <p className="muted" style={{ marginTop: 0 }}>
                    Maximum file size 10MB (PDF, PNG, JPG)
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 12,
                  paddingTop: 14,
                  borderTop: "1px solid var(--border)"
                }}
              >
                <Link href="/tickets" className="button-secondary">
                  Cancel
                </Link>
                <button type="submit" className="button-primary">
                  Submit Ticket
                </button>
              </div>
            </form>
          </section>
        </div>
      </Card>
    </AppShell>
  );
}
