import { LucideIcon } from "lucide-react";

interface StatusCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  variant: "destructive" | "warning" | "success" | "muted";
}

const variantStyles = {
  destructive: "text-destructive",
  warning: "text-warning",
  success: "text-success",
  muted: "text-muted-foreground",
};

const StatusCard = ({ icon: Icon, label, value, variant }: StatusCardProps) => {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <Icon className={`h-4 w-4 ${variantStyles[variant]}`} />
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className={`mt-2 text-2xl font-semibold ${variantStyles[variant]}`}>{value}</p>
    </div>
  );
};

export default StatusCard;
