
import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  trendType?: "up" | "down";
  className?: string;
}

export function StatCard({ title, value, subtitle, icon: Icon, trend, trendType, className }: StatCardProps) {
  return (
    <Card className={cn("p-6 flex flex-col gap-2 relative overflow-hidden group hover:border-accent/50 transition-colors", className)}>
      <div className="absolute top-2 right-2 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="w-12 h-12" />
      </div>
      <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
        <Icon className="w-4 h-4" />
        {title}
      </div>
      <div className="text-3xl font-bold font-headline">{value}</div>
      {subtitle && <div className="text-xs text-muted-foreground">{subtitle}</div>}
      {trend && (
        <div className={cn("text-xs font-semibold mt-1", trendType === "up" ? "text-green-500" : "text-red-500")}>
          {trend}
        </div>
      )}
    </Card>
  );
}
