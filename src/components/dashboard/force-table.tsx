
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
import { useToast } from "@/hooks/use-toast";

interface ForceDetail {
  name: string;
  sanctionedStrength: number;
  deployedStrength: number;
  vacanciesPercent: number;
  personnelRatio: string;
  borderPostsOrStations: number;
  status: "🔴" | "🟡" | "🟢";
}

export function ForceTable({ forces }: { forces: ForceDetail[] }) {
  const { toast } = useToast();

  const handleRowClick = (forceName: string) => {
    toast({
      title: `बल विवरण (Force Details): ${forceName}`,
      description: "सुरक्षित डेटाबेस से विस्तृत रिपोर्ट प्राप्त की जा रही है...",
    });
  };

  return (
    <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-primary">Force-wise Detailed Analytics (बलवार विवरण)</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-primary/10">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px]">Force Name (बल)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Sanctioned (स्वीकृत)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Deployed (तैनात)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Vacancies (%)</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Ratio</TableHead>
              <TableHead className="text-right text-muted-foreground font-black uppercase text-[10px]">Posts/Stations</TableHead>
              <TableHead className="text-center text-muted-foreground font-black uppercase text-[10px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {forces.map((force) => (
              <TableRow 
                key={force.name} 
                className="group hover:bg-primary/10 cursor-pointer border-primary/5 transition-all active:scale-[0.995]"
                onClick={() => handleRowClick(force.name)}
              >
                <TableCell className="font-bold group-hover:text-primary transition-colors">{force.name}</TableCell>
                <TableCell className="text-right font-mono">{force.sanctionedStrength.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono font-bold">{force.deployedStrength.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono">
                   <span className={force.vacanciesPercent > 10 ? "text-destructive font-black" : force.vacanciesPercent > 7 ? "text-yellow-500" : "text-primary"}>
                     {force.vacanciesPercent}%
                   </span>
                </TableCell>
                <TableCell className="text-right font-mono">{force.personnelRatio}</TableCell>
                <TableCell className="text-right font-mono">{force.borderPostsOrStations.toLocaleString()}</TableCell>
                <TableCell className="text-center text-lg hover:scale-125 transition-transform">{force.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
