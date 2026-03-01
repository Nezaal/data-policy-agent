import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Upload,
  Database,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  LogOut,
  RefreshCw,
  Eye,
  XCircle,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusCard from "@/components/StatusCard";
import ViolationRow from "@/components/ViolationRow";
import PolicyFileItem from "@/components/PolicyFileItem";

const MOCK_VIOLATIONS = [
  { id: "VIO-001", record: "Customer #4821", rule: "Data Retention Policy §3.2", severity: "high" as const, status: "open" as const, date: "2026-02-28" },
  { id: "VIO-002", record: "Transaction #9912", rule: "KYC Verification §1.1", severity: "high" as const, status: "review" as const, date: "2026-02-27" },
  { id: "VIO-003", record: "Employee #302", rule: "Access Control Policy §5.4", severity: "medium" as const, status: "open" as const, date: "2026-02-27" },
  { id: "VIO-004", record: "Vendor #187", rule: "Third-Party Risk §2.1", severity: "low" as const, status: "resolved" as const, date: "2026-02-26" },
  { id: "VIO-005", record: "Invoice #7743", rule: "Financial Reporting §4.3", severity: "medium" as const, status: "review" as const, date: "2026-02-25" },
];

const MOCK_POLICIES = [
  { name: "Data_Retention_Policy_v3.pdf", date: "2026-02-20", rules: 14 },
  { name: "KYC_Compliance_2026.pdf", date: "2026-02-18", rules: 8 },
  { name: "Access_Control_Framework.pdf", date: "2026-02-15", rules: 22 },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"violations" | "policies" | "monitoring">("violations");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-accent" />
            <span className="text-sm font-semibold text-foreground">PolicyGuard</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => navigate("/database")}
            >
              <Database className="h-3.5 w-3.5" />
              Database
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 text-xs text-muted-foreground"
              onClick={() => navigate("/")}
            >
              <LogOut className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Stats */}
        <div className="grid gap-3 sm:grid-cols-4 animate-fade-in">
          <StatusCard icon={AlertTriangle} label="Open Violations" value="12" variant="destructive" />
          <StatusCard icon={Eye} label="Under Review" value="5" variant="warning" />
          <StatusCard icon={CheckCircle2} label="Resolved" value="38" variant="success" />
          <StatusCard icon={Clock} label="Next Scan" value="4h 12m" variant="muted" />
        </div>

        {/* Tabs */}
        <div className="mt-8 flex items-center gap-1 border-b border-border">
          {(["violations", "policies", "monitoring"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 pb-2.5 pt-1 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Violations Tab */}
        {activeTab === "violations" && (
          <div className="mt-4 animate-fade-in">
            <div className="rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="text-sm font-medium text-foreground">Recent Violations</span>
                <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs text-muted-foreground">
                  <RefreshCw className="h-3 w-3" />
                  Refresh
                </Button>
              </div>
              <div className="divide-y divide-border">
                {MOCK_VIOLATIONS.map((v) => (
                  <ViolationRow key={v.id} violation={v} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Policies Tab */}
        {activeTab === "policies" && (
          <div className="mt-4 animate-fade-in space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Upload PDF policy documents to extract compliance rules.</p>
              <Button size="sm" className="h-8 gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90 text-xs">
                <Upload className="h-3.5 w-3.5" />
                Upload PDF
              </Button>
            </div>

            {/* Drop zone */}
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 py-12 text-center">
              <FileText className="mb-3 h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm font-medium text-muted-foreground">Drop policy documents here</p>
              <p className="mt-1 text-xs text-muted-foreground/70">PDF files up to 50MB</p>
            </div>

            {/* Uploaded policies */}
            <div className="rounded-lg border border-border bg-card">
              <div className="border-b border-border px-4 py-3">
                <span className="text-sm font-medium text-foreground">Uploaded Policies</span>
              </div>
              <div className="divide-y divide-border">
                {MOCK_POLICIES.map((p) => (
                  <PolicyFileItem key={p.name} policy={p} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Monitoring Tab */}
        {activeTab === "monitoring" && (
          <div className="mt-4 animate-fade-in space-y-4">
            <p className="text-sm text-muted-foreground">
              Configure periodic scans to automatically detect policy violations.
            </p>

            <div className="rounded-lg border border-border bg-card">
              <div className="border-b border-border px-4 py-3">
                <span className="text-sm font-medium text-foreground">Scheduled Scans</span>
              </div>
              <div className="divide-y divide-border">
                {[
                  { name: "Daily KYC Check", schedule: "Every day at 02:00 UTC", status: "active", lastRun: "2026-02-28 02:00" },
                  { name: "Weekly Data Retention Audit", schedule: "Every Monday at 06:00 UTC", status: "active", lastRun: "2026-02-24 06:00" },
                  { name: "Monthly Access Review", schedule: "1st of every month", status: "paused", lastRun: "2026-02-01 00:00" },
                ].map((scan) => (
                  <div key={scan.name} className="flex items-center justify-between px-4 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{scan.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{scan.schedule}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">Last: {scan.lastRun}</span>
                      <Badge
                        variant={scan.status === "active" ? "default" : "secondary"}
                        className={scan.status === "active" ? "bg-success/10 text-success border-0 text-xs" : "text-xs"}
                      >
                        {scan.status}
                      </Badge>
                      <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-start gap-3">
                <Eye className="mt-0.5 h-4 w-4 text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">Human-in-the-Loop Review</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    When enabled, flagged violations require manual approval before being marked as confirmed.
                    Currently <span className="font-medium text-accent">enabled</span> for high-severity findings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
