
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Clock, AlertCircle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

interface ResponseTimeItem {
  disasterType: string;
  averageResponseTimeHours: number;
  status: "🔴" | "🟡" | "🟢";
}

export function DisasterResponseTimes({ items }: { items: ResponseTimeItem[] }) {
  const { toast } = useToast();

  const handleRowClick = (type: string) => {
    toast({
      title: `आपदा प्रतिक्रिया (Disaster Response): ${type}`,
      description: "औसत समय और संसाधन उपलब्धता का विश्लेषण किया जा रहा है...",
    });
  };

  return (
    <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <Clock className="w-5 h-5" />
          आपदा प्रकार एवं औसत प्रतिक्रिया समय
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-primary/10 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px]">आपदा प्रकार</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">औसत प्रतिक्रिया समय</TableHead>
              <TableHead className="text-center text-muted-foreground font-black uppercase text-[10px]">स्थिति</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, idx) => (
              <TableRow 
                key={idx} 
                className="border-primary/5 group hover:bg-primary/5 cursor-pointer transition-all active:scale-[0.995]"
                onClick={() => handleRowClick(item.disasterType)}
              >
                <TableCell className="font-bold group-hover:text-primary transition-colors">{item.disasterType}</TableCell>
                <TableCell className="text-right font-mono font-black text-primary">
                  {item.averageResponseTimeHours} घंटे
                </TableCell>
                <TableCell className="text-center text-lg hover:scale-125 transition-transform">{item.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div 
          className="mt-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20 flex items-start gap-3 cursor-pointer hover:bg-destructive/20 transition-all group"
          onClick={() => handleRowClick("Landslide Alert")}
        >
           <AlertCircle className="w-5 h-5 text-destructive mt-0.5 group-hover:scale-125 transition-transform" />
           <p className="text-[11px] text-muted-foreground leading-relaxed font-bold uppercase">
             <span className="text-destructive font-black">क्रिटिकल:</span> भूस्खलन (Landslide) के लिए औसत प्रतिक्रिया समय 8.9 घंटे है। पहाड़ी क्षेत्रों में त्वरित संसाधनों की आवश्यकता है।
           </p>
        </div>
      </CardContent>
    </Card>
  );
}
