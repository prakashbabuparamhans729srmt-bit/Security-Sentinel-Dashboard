
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ClipboardList } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface StatePoliceStatus {
  state: string;
  policePersonnel: number;
  personnelPerLakhPopulation: number;
  femalePolicePercent: number;
  crimeRate: number;
  status: "🔴" | "🟡" | "🟢";
}

export function StatePoliceTable({ states, title }: { states: StatePoliceStatus[], title: string }) {
  const { toast } = useToast();

  const handleStateClick = (state: string) => {
    toast({
      title: `State Intelligence: ${state}`,
      description: "Opening crime rate and deployment analytics...",
    });
  };

  return (
    <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <ClipboardList className="w-5 h-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-primary/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px]">State</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Personnel</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Ratio (/Lakh)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Female (%)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Crime Rate</TableHead>
              <TableHead className="text-center text-muted-foreground font-black uppercase text-[10px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {states.map((state, idx) => (
              <TableRow 
                key={idx} 
                className="border-primary/5 group hover:bg-primary/5 cursor-pointer transition-all active:scale-[0.995]"
                onClick={() => handleStateClick(state.state)}
              >
                <TableCell className="font-bold group-hover:text-primary transition-colors">{state.state}</TableCell>
                <TableCell className="text-right font-mono">{state.policePersonnel.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono font-bold text-primary">{state.personnelPerLakhPopulation}</TableCell>
                <TableCell className="text-right font-mono">{state.femalePolicePercent}%</TableCell>
                <TableCell className="text-right font-mono">{state.crimeRate}</TableCell>
                <TableCell className="text-center text-lg hover:scale-125 transition-transform">{state.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
