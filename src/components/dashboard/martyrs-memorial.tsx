
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Heart, ShieldCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function MartyrsMemorial() {
  const { toast } = useToast();

  return (
    <Card className="border-primary/20 bg-primary/5 hover:border-primary/40 transition-all overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Heart className="w-24 h-24 text-primary fill-primary" />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <Heart className="w-5 h-5 animate-pulse" />
          शहीद स्मारक (Martyrs Memorial)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          देश की रक्षा में अपने प्राणों की आहुति देने वाले वीर जवानों को नमन। यह अनुभाग उनके सम्मान और उनके परिवारों को दी जा रही सहायता को ट्रैक करता है।
        </p>
        <div className="grid grid-cols-1 gap-2">
          <div className="flex items-center justify-between p-2 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
             <span className="text-xs font-bold flex items-center gap-2">
               <ShieldCheck className="w-3 h-3 text-primary" /> शहीद जवानों की सूची
             </span>
             <ChevronRight className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between p-2 bg-white/5 rounded border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
             <span className="text-xs font-bold flex items-center gap-2">
               <ShieldCheck className="w-3 h-3 text-primary" /> परिवार सहायता स्थिति
             </span>
             <ChevronRight className="w-3 h-3 text-muted-foreground" />
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full border-primary/20 text-primary hover:bg-primary/10 text-[10px] font-black uppercase"
          onClick={() => toast({ title: "श्रद्धांजलि अर्पित", description: "हम शहीदों के बलिदान को हमेशा याद रखेंगे।" })}
        >
          श्रद्धांजलि अर्पित करें
        </Button>
      </CardContent>
    </Card>
  );
}
