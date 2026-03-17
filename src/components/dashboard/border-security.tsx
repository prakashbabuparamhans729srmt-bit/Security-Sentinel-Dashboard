
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, MapPin, AlertCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BorderStatus {
  borderName: string;
  posts: number;
  personnelDeployed: number;
  infiltrationAttemptsMonthly: number;
  status: "🔴" | "🟡" | "🟢";
}

interface BorderSecurityProps {
  borders: BorderStatus[];
  title: string;
  labels: Record<string, string>;
  onBorderClick: (name: string) => void;
}

export function BorderSecurity({ borders, title, labels, onBorderClick }: BorderSecurityProps) {
  return (
    <Card className="border-primary/20 bg-card/30 h-full overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <Shield className="w-5 h-5 text-primary active-icon" onClick={() => onBorderClick("Shield Icon")} />
          {title}
        </CardTitle>
        <Button variant="ghost" size="icon" className="active-icon" onClick={() => onBorderClick("Map View")}>
          <ExternalLink className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {borders.map((border) => (
          <div 
            key={border.borderName} 
            className="p-4 rounded-lg bg-muted/10 border border-white/5 space-y-3 relative overflow-hidden group cursor-pointer hover:border-primary/30 hover:bg-primary/5 transition-all active:scale-[0.98]"
            onClick={() => onBorderClick(border.borderName)}
          >
             <div className="absolute top-0 right-0 p-2 text-xl group-hover:scale-125 transition-transform">{border.status}</div>
             <h4 className="font-bold text-primary uppercase text-xs tracking-wider">{border.borderName}</h4>
             <div className="grid grid-cols-2 gap-4 text-xs font-medium">
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1 uppercase text-[10px] font-black">
                    <MapPin className="w-3 h-3 text-primary/50" /> {labels.borderPosts}
                  </p>
                  <p className="font-bold text-sm">{border.posts.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1 uppercase text-[10px] font-black">
                    <Shield className="w-3 h-3 text-primary/50" /> {labels.totalPersonnel}
                  </p>
                  <p className="font-bold text-sm">{border.personnelDeployed.toLocaleString()}</p>
                </div>
                <div className="space-y-1 col-span-2 border-t border-white/5 pt-3 mt-1">
                  <p className="text-muted-foreground flex items-center gap-1 uppercase text-[10px] font-black">
                    <AlertCircle className="w-3 h-3 text-destructive/50" /> {labels.infiltrationAttempts} ({labels.monthly})
                  </p>
                  <p className={border.infiltrationAttemptsMonthly > 10 ? "text-destructive font-black text-base" : "font-bold text-sm"}>
                    {border.infiltrationAttemptsMonthly}
                  </p>
                </div>
             </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
