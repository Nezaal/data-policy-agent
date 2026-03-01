import { FileText } from "lucide-react";

interface PolicyFileItemProps {
  policy: {
    name: string;
    date: string;
    rules: number;
  };
}

const PolicyFileItem = ({ policy }: PolicyFileItemProps) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 hover:bg-muted/30 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{policy.name}</p>
          <p className="text-xs text-muted-foreground">Uploaded {policy.date}</p>
        </div>
      </div>
      <span className="text-xs text-muted-foreground shrink-0">{policy.rules} rules extracted</span>
    </div>
  );
};

export default PolicyFileItem;
