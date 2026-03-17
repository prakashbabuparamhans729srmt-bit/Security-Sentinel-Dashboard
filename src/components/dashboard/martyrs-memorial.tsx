
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Heart, ShieldCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MartyrsMemorialProps {
  title: string;
  labels: Record<string, string>;
  onActionClick: (action: string) => void;
}

export function MartyrsMemorial({ title, labels, onActionClick }: MartyrsMemorialProps) {
  return (
    <Card className="border-primary/20 bg-primary/5 hover:border-primary/40 transition-all overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Heart className="w-24 h-24 text-primary fill-primary active-icon" onClick={() => onActionClick("Memorial Icon")} />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <Heart className="w-5 h-5 animate-pulse" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed font-medium">
          {labels.salutingBraves}
        </p>
        <div className="grid grid-cols-1 gap-2">
          <div 
            className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors cursor-pointer active:scale-[0.98]"
            onClick={() => onActionClick(labels.listMartyrs)}
          >
             <span className="text-xs font-bold flex items-center gap-2 uppercase">
               <ShieldCheck className="w-3.5 h-3.5 text-primary" /> {labels.listMartyrs}
             </span>
             <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div 
            className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors cursor-pointer active:scale-[0.98]"
            onClick={() => onActionClick(labels.familySupport)}
          >
             <span className="text-xs font-bold flex items-center gap-2 uppercase">
               <ShieldCheck className="w-3.5 h-3.5 text-primary" /> {labels.familySupport}
             </span>
             <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full border-primary/20 text-primary hover:bg-primary/10 text-[10px] font-black uppercase tracking-widest active-icon"
          onClick={() => onActionClick(labels.payTribute)}
        >
          {labels.payTribute}
        </Button>
      </CardContent>
    </Card>
  );
}
