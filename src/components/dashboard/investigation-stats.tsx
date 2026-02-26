
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Search, Briefcase, Gavel, AlertCircle } from "lucide-react";

interface CBIStats {
  totalCases: number;
  newCasesMonthly: number;
  disposedCasesMonthly: number;
  chargesheetsFiled: number;
  convictionRatePercent: number;
  convictionStatus: "🔴" | "🟡" | "🟢";
  corruptionCasesTotal: number;
  corruptionHighOfficials: number;
  corruptionActionPending: number;
}

export function InvestigationStats({ stats }: { stats: CBIStats }) {
  return (
    <Card className="border-accent/10 h-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Search className="w-5 h-5 text-accent" />
          CBI & Investigation Agencies (जांच एजेंसियां)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Cases</p>
            <p className="text-2xl font-bold font-headline">{stats.totalCases}</p>
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border border-accent/20 space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Conviction Rate</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold font-headline">{stats.convictionRatePercent}%</p>
              <span className="text-lg">{stats.convictionStatus}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-muted-foreground border-b border-white/5 pb-1">Operational Flow (Monthly)</h4>
          <div className="flex justify-between text-sm">
            <span>New Cases Registered</span>
            <span className="font-bold text-accent">+{stats.newCasesMonthly}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Cases Disposed</span>
            <span className="font-bold text-green-500">{stats.disposedCasesMonthly}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Chargesheets Filed</span>
            <span className="font-bold">{stats.chargesheetsFiled}</span>
          </div>
        </div>

        <div className="space-y-4 bg-muted/10 p-4 rounded-lg">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <Gavel className="w-4 h-4 text-red-400" />
            Corruption Tracking
          </h4>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="space-y-1">
              <p className="text-[10px] text-muted-foreground uppercase">Total</p>
              <p className="text-sm font-bold">{stats.corruptionCasesTotal}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-muted-foreground uppercase">High Officials</p>
              <p className="text-sm font-bold text-red-400">{stats.corruptionHighOfficials}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-muted-foreground uppercase">Pending</p>
              <p className="text-sm font-bold text-yellow-400">{stats.corruptionActionPending}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
