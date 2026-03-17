
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Clock, AlertCircle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface ResponseTimeItem {
  disasterType: string;
  averageResponseTimeHours: number;
  status: "🔴" | "🟡" | "🟢";
}

interface DisasterResponseTimesProps {
  items: ResponseTimeItem[];
  title: string;
  labels: Record<string, string>;
  onRowClick: (type: string) => void;
}

export function DisasterResponseTimes({ items, title, labels, onRowClick }: DisasterResponseTimesProps) {
  return (
    <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <Clock className="w-5 h-5 active-icon" onClick={() => onRowClick("Clock Icon")} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-primary/10 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px]">Type</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Avg Time</TableHead>
              <TableHead className="text-center text-muted-foreground font-black uppercase text-[10px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, idx) => (
              <TableRow 
                key={idx} 
                className="border-primary/5 group hover:bg-primary/5 cursor-pointer transition-all active:scale-[0.995]"
                onClick={() => onRowClick(item.disasterType)}
              >
                <TableCell className="font-bold group-hover:text-primary transition-colors uppercase text-xs">{item.disasterType}</TableCell>
                <TableCell className="text-right font-mono font-black text-primary">
                  {item.averageResponseTimeHours} {labels.hours}
                </TableCell>
                <TableCell className="text-center text-lg hover:scale-125 transition-transform">{item.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div 
          className="mt-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20 flex items-start gap-3 cursor-pointer hover:bg-destructive/20 transition-all group"
          onClick={() => onRowClick("Alert Insight")}
        >
           <AlertCircle className="w-5 h-5 text-destructive mt-0.5 group-hover:scale-125 transition-transform" />
           <p className="text-[11px] text-muted-foreground leading-relaxed font-bold uppercase">
             <span className="text-destructive font-black">CRITICAL:</span> {labels.criticalResponse}
           </p>
        </div>
      </CardContent>
    </Card>
  );
}
