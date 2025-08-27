import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "increase" | "decrease" | "neutral";
  icon: LucideIcon;
  color: "blue" | "green" | "purple" | "orange";
}

export function StatCard({ title, value, change, changeType, icon: Icon, color }: StatCardProps) {
  const colorClasses = {
    blue: "bg-primary/10 text-primary",
    green: "bg-success/10 text-success",
    purple: "bg-accent/10 text-accent",
    orange: "bg-warning/10 text-warning",
  };

  const changeClasses = {
    increase: "text-success",
    decrease: "text-destructive",
    neutral: "text-muted-foreground",
  };

  return (
    <div className="stat-card animate-scale-in">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-foreground">{value}</h3>
            <span className={`text-sm font-medium ${changeClasses[changeType]}`}>
              {change}
            </span>
          </div>
        </div>
        
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}