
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

interface StatePoliceStatus {
  state: string;
  policePersonnel: number;
  personnelPerLakhPopulation: number;
  femalePolicePercent: number;
  crimeRate: number;
  status: "🔴" | "🟡" | "🟢";
}

export function StatePoliceTable({ states }: { states: StatePoliceStatus[] }) {
  return (
    <Card className="border-white/10 bg-card/30">
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary">
          <ClipboardList className="w-5 h-5" />
          राज्यवार पुलिस बल स्थिति
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-bold">राज्य</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">पुलिस कर्मी</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">प्रति लाख जनसंख्या</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">महिला पुलिस (%)</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">अपराध दर</TableHead>
              <TableHead className="text-center text-muted-foreground font-bold">स्थिति</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {states.map((state, idx) => (
              <TableRow key={idx} className="border-white/5 group hover:bg-primary/5">
                <TableCell className="font-bold group-hover:text-primary transition-colors">{state.state}</TableCell>
                <TableCell className="text-right font-mono">{state.policePersonnel.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono font-bold text-primary">{state.personnelPerLakhPopulation}</TableCell>
                <TableCell className="text-right font-mono">{state.femalePolicePercent}%</TableCell>
                <TableCell className="text-right font-mono">{state.crimeRate}</TableCell>
                <TableCell className="text-center text-lg">{state.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
