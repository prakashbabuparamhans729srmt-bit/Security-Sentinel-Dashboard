
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Map, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface GeographicDeployment {
  region: string;
  personnel: number;
  status: "🔴" | "🟡" | "🟢";
}

export function GeographicView({ deployments }: { deployments: GeographicDeployment[] }) {
  const { toast } = useToast();

  const handleRegionClick = (region: string) => {
    toast({
      title: `क्षेत्रीय निगरानी (Regional Surveillance): ${region}`,
      description: "सैटेलाइट फीड और तैनाती स्थिति सक्रिय की जा रही है...",
    });
  };

  return (
    <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <Map className="w-5 h-5" />
          भौगोलिक दृश्य (सुरक्षा बल तैनाती)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div 
          className="aspect-[16/9] w-full bg-primary/5 rounded-lg border border-dashed border-primary/20 flex flex-col items-center justify-center text-muted-foreground group hover:bg-primary/10 transition-all cursor-pointer relative overflow-hidden"
          onClick={() => handleRegionClick("National Map")}
        >
          <div className="absolute inset-0 bg-primary/5 animate-pulse" />
          <Map className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform text-primary/40 relative z-10" />
          <p className="text-sm font-black uppercase tracking-[0.3em] relative z-10 text-primary/60">[भारत का सुरक्षा मानचित्र]</p>
          <p className="text-[10px] font-bold uppercase tracking-widest relative z-10">रियल-टाइम सैटेलाइट व्यू सक्रिय</p>
        </div>
        
        <div className="space-y-3">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest border-l-2 border-primary pl-2">राज्यवार/सीमावार तैनाती:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {deployments.map((dept, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between p-4 bg-white/5 rounded-md border border-white/5 hover:border-primary/40 hover:bg-primary/5 transition-all group cursor-pointer active:scale-95"
                onClick={() => handleRegionClick(dept.region)}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-primary group-hover:animate-bounce" />
                  <span className="text-sm font-black group-hover:text-primary transition-colors uppercase tracking-tight">{dept.region}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono font-black text-primary/80">{dept.personnel.toLocaleString()} जवान</span>
                  <span className="text-xl hover:scale-150 transition-transform cursor-help">{dept.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
