import { Badge } from "@/components/ui/badge";

interface Violation {
  id: string;
  record: string;
  rule: string;
  severity: "high" | "medium" | "low";
  status: "open" | "review" | "resolved";
  date: string;
}

const severityStyles = {
  high: "bg-destructive/10 text-destructive border-0",
  medium: "bg-warning/10 text-warning border-0",
  low: "bg-muted text-muted-foreground border-0",
};

const statusStyles = {
  open: "bg-destructive/10 text-destructive border-0",
  review: "bg-warning/10 text-warning border-0",
  resolved: "bg-success/10 text-success border-0",
};

const ViolationRow = ({ violation }: { violation: Violation }) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 hover:bg-muted/30 transition-colors">
      <div className="flex items-center gap-4 min-w-0">
        <span className="text-xs font-mono text-muted-foreground w-16 shrink-0">{violation.id}</span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{violation.record}</p>
          <p className="text-xs text-muted-foreground truncate">{violation.rule}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs text-muted-foreground hidden sm:block">{violation.date}</span>
        <Badge className={`text-xs ${severityStyles[violation.severity]}`}>
          {violation.severity}
        </Badge>
        <Badge className={`text-xs ${statusStyles[violation.status]}`}>
          {violation.status}
        </Badge>
      </div>
    </div>
  );
};

export default ViolationRow;
