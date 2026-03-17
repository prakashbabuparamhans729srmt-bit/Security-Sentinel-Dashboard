
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Heart, ShieldCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function MartyrsMemorial({ title }: { title: string }) {
  const { toast } = useToast();

  return (
    <Card className="border-primary/20 bg-primary/5 hover:border-primary/40 transition-all overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Heart className="w-24 h-24 text-primary fill-primary" />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <Heart className="w-5 h-5 animate-pulse" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          Saluting the brave hearts who sacrificed their lives for the nation. This section tracks memorials and family support status.
        </p>
        <div className="grid grid-cols-1 gap-2">
          <div className="flex items-center justify-between p-2 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
             <span className="text-xs font-bold flex items-center gap-2">
               <ShieldCheck className="w-3 h-3 text-primary" /> List of Martyrs
             </span>
             <ChevronRight className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between p-2 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
             <span className="text-xs font-bold flex items-center gap-2">
               <ShieldCheck className="w-3 h-3 text-primary" /> Family Support Status
             </span>
             <ChevronRight className="w-3 h-3 text-muted-foreground" />
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full border-primary/20 text-primary hover:bg-primary/10 text-[10px] font-black uppercase"
          onClick={() => toast({ title: "Shraddhanjali Arpit", description: "The nation will never forget their sacrifice." })}
        >
          Pay Tribute
        </Button>
      </CardContent>
    </Card>
  );
}
