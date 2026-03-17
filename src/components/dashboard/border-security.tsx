
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, MapPin, AlertCircle, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface BorderStatus {
  borderName: string;
  posts: number;
  personnelDeployed: number;
  infiltrationAttemptsMonthly: number;
  status: "🔴" | "🟡" | "🟢";
}

export function BorderSecurity({ borders, title }: { borders: BorderStatus[], title: string }) {
  const { toast } = useToast();

  const handleBorderClick = (name: string) => {
    toast({
      title: "Border Sector Selected",
      description: `Opening real-time surveillance for ${name}...`,
    });
  };

  return (
    <Card className="border-primary/20 bg-card/30 h-full overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <Shield className="w-5 h-5 text-primary" />
          {title}
        </CardTitle>
        <Button variant="ghost" size="icon" className="active-icon" onClick={() => toast({ title: "Global Map View" })}>
          <ExternalLink className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {borders.map((border) => (
          <div 
            key={border.borderName} 
            className="p-4 rounded-lg bg-muted/10 border border-white/5 space-y-3 relative overflow-hidden group cursor-pointer hover:border-primary/30 hover:bg-primary/5 transition-all"
            onClick={() => handleBorderClick(border.borderName)}
          >
             <div className="absolute top-0 right-0 p-2 text-xl group-hover:scale-125 transition-transform">{border.status}</div>
             <h4 className="font-bold text-primary uppercase text-xs tracking-wider">{border.borderName}</h4>
             <div className="grid grid-cols-2 gap-4 text-xs font-medium">
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-primary/50" /> Posts
                  </p>
                  <p className="font-bold text-sm">{border.posts.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <Shield className="w-3 h-3 text-primary/50" /> Personnel
                  </p>
                  <p className="font-bold text-sm">{border.personnelDeployed.toLocaleString()}</p>
                </div>
                <div className="space-y-1 col-span-2 border-t border-white/5 pt-3 mt-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 text-destructive/50" /> Monthly Attempts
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
