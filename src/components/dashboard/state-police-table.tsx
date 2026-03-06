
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

export function StatePoliceTable({ states }: { states: StatePoliceStatus[] }) {
  const { toast } = useToast();

  const handleStateClick = (state: string) => {
    toast({
      title: `राज्य पुलिस डेटा: ${state}`,
      description: "अपराध दर और तैनाती विश्लेषण अपडेट किया जा रहा है...",
    });
  };

  return (
    <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <ClipboardList className="w-5 h-5" />
          राज्यवार पुलिस बल स्थिति
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-primary/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px]">राज्य</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">पुलिस कर्मी</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">प्रति लाख जनसंख्या</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">महिला पुलिस (%)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">अपराध दर</TableHead>
              <TableHead className="text-center text-muted-foreground font-black uppercase text-[10px]">स्थिति</TableHead>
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
