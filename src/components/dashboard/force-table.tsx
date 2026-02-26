
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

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
  return (
    <Card className="border-accent/10">
      <CardHeader>
        <CardTitle className="font-headline">Force-wise Detailed Analytics (बलवार विवरण)</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Force Name (बल)</TableHead>
              <TableHead className="text-right">Sanctioned (स्वीकृत)</TableHead>
              <TableHead className="text-right">Deployed (तैनात)</TableHead>
              <TableHead className="text-right">Vacancies (%)</TableHead>
              <TableHead className="text-right">Ratio</TableHead>
              <TableHead className="text-right">Posts/Stations</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {forces.map((force) => (
              <TableRow key={force.name} className="group hover:bg-muted/30">
                <TableCell className="font-medium">{force.name}</TableCell>
                <TableCell className="text-right">{force.sanctionedStrength.toLocaleString()}</TableCell>
                <TableCell className="text-right">{force.deployedStrength.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono">
                   <span className={force.vacanciesPercent > 10 ? "text-red-500" : force.vacanciesPercent > 7 ? "text-yellow-500" : "text-green-500"}>
                     {force.vacanciesPercent}%
                   </span>
                </TableCell>
                <TableCell className="text-right">{force.personnelRatio}</TableCell>
                <TableCell className="text-right">{force.borderPostsOrStations.toLocaleString()}</TableCell>
                <TableCell className="text-center text-lg">{force.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
