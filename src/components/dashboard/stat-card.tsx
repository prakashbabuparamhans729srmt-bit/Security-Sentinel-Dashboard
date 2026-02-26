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
  onClick?: () => void;
}

export function StatCard({ title, value, subtitle, icon: Icon, trend, trendType, className, onClick }: StatCardProps) {
  return (
    <Card 
      className={cn(
        "p-6 flex flex-col gap-2 relative overflow-hidden group border-white/10 bg-card/40 backdrop-blur-sm transition-all duration-300 cursor-pointer active:scale-95",
        "hover:border-primary/50 hover:bg-primary/5 hover:translate-y-[-2px]",
        className
      )}
      onClick={onClick}
    >
      <div className="absolute -top-2 -right-2 opacity-5 group-hover:opacity-20 transition-all duration-500 group-hover:scale-125">
        <Icon className="w-20 h-20 text-primary" />
      </div>
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold uppercase tracking-wider group-hover:text-primary transition-colors">
        <Icon className="w-4 h-4" />
        {title}
      </div>
      <div className="text-3xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">
        {value}
      </div>
      {subtitle && <div className="text-[10px] text-muted-foreground font-medium">{subtitle}</div>}
      {trend && (
        <div className={cn(
          "text-[10px] font-extrabold mt-1 px-2 py-0.5 rounded-full inline-block w-fit", 
          trendType === "up" ? "text-primary bg-primary/10" : "text-destructive bg-destructive/10"
        )}>
          {trend}
        </div>
      )}
    </Card>
  );
}