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
        "p-6 flex flex-col gap-2 relative overflow-hidden group border-primary/10 bg-card/40 backdrop-blur-xl transition-all duration-500 cursor-pointer active:scale-95 shadow-lg",
        "hover:border-primary/50 hover:bg-primary/5 hover:translate-y-[-4px] hover:shadow-primary/10",
        className
      )}
      onClick={onClick}
    >
      <div className="absolute -top-4 -right-4 opacity-[0.03] group-hover:opacity-10 transition-all duration-700 group-hover:scale-150 group-hover:rotate-12">
        <Icon className="w-24 h-24 text-primary" />
      </div>
      <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-[0.2em] group-hover:text-primary transition-colors mb-1">
        <Icon className="w-3.5 h-3.5" />
        {title}
      </div>
      <div className="text-4xl font-black font-headline text-foreground group-hover:text-primary transition-colors tracking-tighter">
        {value}
      </div>
      {subtitle && <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">{subtitle}</div>}
      {trend && (
        <div className={cn(
          "text-[9px] font-black mt-2 px-3 py-1 rounded-full inline-block w-fit uppercase tracking-tighter", 
          trendType === "up" ? "text-primary bg-primary/10 border border-primary/20" : "text-destructive bg-destructive/10 border border-destructive/20"
        )}>
          {trend}
        </div>
      )}
    </Card>
  );
}