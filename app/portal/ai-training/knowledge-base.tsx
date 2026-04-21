"use client";

import { useRef, useState } from "react";
import { Card } from "@/components/app-ui";
import { AppIcon } from "@/components/icons";

type FileStatus = "analyzing" | "stored" | "error";

interface KnowledgeFile {
  id: string;
  name: string;
  size: string;
  type: string;
  status: FileStatus;
  uploadedAt: string;
}

const MOCK_FILES: KnowledgeFile[] = [
  { id: "1", name: "سياسة الإلغاء 2024.pdf", size: "1.2 MB", type: "PDF", status: "stored", uploadedAt: "منذ يومين" },
  { id: "2", name: "دليل الخدمات.docx", size: "840 KB", type: "DOCX", status: "stored", uploadedAt: "منذ أسبوع" },
];

const statusConfig: Record<FileStatus, { label: string; bg: string; color: string }> = {
  analyzing: { label: "جارٍ التحليل...", bg: "#e5edff", color: "var(--primary)" },
  stored:    { label: "محفوظ في القاعدة", bg: "var(--secondary-soft)", color: "var(--secondary)" },
  error:     { label: "فشل الرفع", bg: "var(--warning-soft)", color: "var(--warning)" },
};

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileType(name: string): string {
  const ext = name.split(".").pop()?.toUpperCase() ?? "FILE";
  return ext;
}

export function KnowledgeBase() {
  const [files, setFiles] = useState<KnowledgeFile[]>(MOCK_FILES);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(raw: FileList | null) {
    if (!raw) return;
    const newFiles: KnowledgeFile[] = Array.from(raw).map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: formatBytes(f.size),
      type: getFileType(f.name),
      status: "analyzing",
      uploadedAt: "الآن",
    }));
    setFiles((prev) => [...newFiles, ...prev]);

    // Simulate analysis completion after 3 seconds
    setTimeout(() => {
      setFiles((prev) =>
        prev.map((f) =>
          newFiles.some((n) => n.id === f.id) ? { ...f, status: "stored" } : f
        )
      );
    }, 3000);
  }

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>قاعدة المعرفة</h2>
          <p className="muted" style={{ margin: "4px 0 0" }}>
            ارفع ملفات PDF أو Word ليقوم المساعد بتحليلها وحفظها تلقائياً.
          </p>
        </div>
        <span className="badge" style={{ background: "#e5edff", color: "var(--primary)" }}>
          {files.filter((f) => f.status === "stored").length} ملف نشط
        </span>
      </div>

      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        style={{
          border: `2px dashed ${dragging ? "var(--primary)" : "var(--border)"}`,
          borderRadius: 16,
          padding: "36px 24px",
          textAlign: "center",
          cursor: "pointer",
          background: dragging ? "var(--surface-soft)" : "transparent",
          transition: "all 0.2s",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 999,
              background: "var(--surface-soft)",
              display: "grid",
              placeItems: "center",
              color: "var(--primary)",
            }}
          >
            <AppIcon name="upload" size={22} />
          </div>
          <p style={{ margin: 0, fontWeight: 700 }}>اسحب الملفات هنا أو اضغط للاختيار</p>
          <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
            PDF, DOCX, DOC — حجم أقصى 20 MB للملف
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx"
          style={{ display: "none" }}
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div style={{ display: "grid", gap: 10 }}>
          {files.map((file) => {
            const s = statusConfig[file.status];
            return (
              <div
                key={file.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 16px",
                  borderRadius: 12,
                  background: "var(--surface-soft)",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "#e5edff",
                    color: "var(--primary)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <AppIcon name="file-up" size={16} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {file.name}
                  </p>
                  <p className="muted" style={{ margin: 0, fontSize: "0.8rem" }}>
                    {file.type} · {file.size} · {file.uploadedAt}
                  </p>
                </div>

                <span className="badge" style={{ background: s.bg, color: s.color, flexShrink: 0 }}>
                  {file.status === "analyzing" && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 8,
                        height: 8,
                        borderRadius: 999,
                        background: "var(--primary)",
                        marginLeft: 6,
                        animation: "pulse 1.2s infinite",
                      }}
                    />
                  )}
                  {s.label}
                </span>

                <button
                  onClick={() => removeFile(file.id)}
                  className="button-ghost"
                  style={{ padding: 6, color: "var(--muted)" }}
                  aria-label="حذف الملف"
                >
                  <AppIcon name="trash" size={15} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {files.length === 0 && (
        <p className="muted" style={{ textAlign: "center", margin: 0 }}>
          لا توجد ملفات مرفوعة بعد.
        </p>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </Card>
  );
}
