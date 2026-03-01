
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Map, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GeographicDeployment {
  region: string;
  personnel: number;
  status: "🔴" | "🟡" | "🟢";
}

export function GeographicView({ deployments }: { deployments: GeographicDeployment[] }) {
  return (
    <Card className="border-white/10 bg-card/30">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <Map className="w-5 h-5" />
          भौगोलिक दृश्य (सुरक्षा बल तैनाती)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="aspect-[16/9] w-full bg-primary/5 rounded-lg border border-dashed border-primary/20 flex flex-col items-center justify-center text-muted-foreground group hover:bg-primary/10 transition-all cursor-pointer">
          <Map className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform text-primary/40" />
          <p className="text-sm font-bold uppercase tracking-widest">[भारत का सुरक्षा मानचित्र]</p>
          <p className="text-[10px]">रियल-टाइम सैटेलाइट व्यू सक्रिय</p>
        </div>
        
        <div className="space-y-3">
          <p className="text-xs font-black text-muted-foreground uppercase tracking-wider">राज्यवार/सीमावार तैनाती:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {deployments.map((dept, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-md border border-white/5 hover:border-primary/20 transition-all group">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span className="text-sm font-bold group-hover:text-primary transition-colors">{dept.region}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold">{dept.personnel.toLocaleString()} जवान</span>
                  <span className="text-lg hover:scale-125 transition-transform cursor-help">{dept.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
