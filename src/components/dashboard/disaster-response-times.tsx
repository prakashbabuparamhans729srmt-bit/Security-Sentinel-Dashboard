
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Clock, AlertCircle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface ResponseTimeItem {
  disasterType: string;
  averageResponseTimeHours: number;
  status: "🔴" | "🟡" | "🟢";
}

export function DisasterResponseTimes({ items }: { items: ResponseTimeItem[] }) {
  return (
    <Card className="border-white/10 bg-card/30">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <Clock className="w-5 h-5" />
          आपदा प्रकार एवं औसत प्रतिक्रिया समय
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-bold">आपदा प्रकार</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">औसत प्रतिक्रिया समय</TableHead>
              <TableHead className="text-center text-muted-foreground font-bold">स्थिति</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item, idx) => (
              <TableRow key={idx} className="border-white/5 group hover:bg-primary/5">
                <TableCell className="font-medium group-hover:text-primary transition-colors">{item.disasterType}</TableCell>
                <TableCell className="text-right font-mono font-bold">
                  {item.averageResponseTimeHours} घंटे
                </TableCell>
                <TableCell className="text-center text-lg">{item.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 p-3 bg-destructive/5 rounded border border-destructive/20 flex items-start gap-2">
           <AlertCircle className="w-4 h-4 text-destructive mt-0.5" />
           <p className="text-[10px] text-muted-foreground leading-tight">
             भूस्खलन (Landslide) के लिए औसत प्रतिक्रिया समय 8.9 घंटे है, जो अन्य आपदाओं की तुलना में 🔴 क्रिटिकल है। पहाड़ी क्षेत्रों में त्वरित संसाधनों की आवश्यकता है।
           </p>
        </div>
      </CardContent>
    </Card>
  );
}
