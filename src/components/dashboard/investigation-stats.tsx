
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Search, Gavel, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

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

interface InvestigationStatsProps {
  stats: CBIStats;
  title: string;
  labels: Record<string, string>;
  onStatClick: (label: string) => void;
}

export function InvestigationStats({ stats, title, labels, onStatClick }: InvestigationStatsProps) {
  return (
    <Card className="border-primary/20 bg-card/30 h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-lg flex items-center gap-2 text-primary uppercase tracking-tight">
          <Search className="w-5 h-5 text-primary active-icon" onClick={() => onStatClick("Search Icon")} />
          {title}
        </CardTitle>
        <Button variant="ghost" size="icon" className="active-icon" onClick={() => onStatClick("Download Report")}>
          <Download className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div 
            className="p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-1 hover:bg-primary/10 transition-colors cursor-pointer group active:scale-[0.98]"
            onClick={() => onStatClick(labels.totalCases)}
          >
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{labels.totalCases}</p>
            <p className="text-2xl font-black font-headline text-primary group-hover:scale-105 transition-transform">{stats.totalCases}</p>
          </div>
          <div 
            className="p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-1 hover:bg-primary/10 transition-colors cursor-pointer group active:scale-[0.98]"
            onClick={() => onStatClick(labels.convictionRate)}
          >
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{labels.convictionRate}</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-black font-headline text-primary group-hover:scale-105 transition-transform">{stats.convictionRatePercent}%</p>
              <span className="text-lg">{stats.convictionStatus}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest border-b border-white/10 pb-2">Operational Flow</h4>
          <div className="flex justify-between items-center text-sm p-1 rounded hover:bg-white/5 transition-all cursor-pointer group" onClick={() => onStatClick(labels.newCases)}>
            <span className="font-medium uppercase text-[10px]">{labels.newCases}</span>
            <span className="font-black text-primary group-hover:scale-110 transition-transform">+{stats.newCasesMonthly}</span>
          </div>
          <div className="flex justify-between items-center text-sm p-1 rounded hover:bg-white/5 transition-all cursor-pointer group" onClick={() => onStatClick(labels.disposedCases)}>
            <span className="font-medium uppercase text-[10px]">{labels.disposedCases}</span>
            <span className="font-black text-primary group-hover:scale-110 transition-transform">{stats.disposedCasesMonthly}</span>
          </div>
          <div className="flex justify-between items-center text-sm p-1 rounded hover:bg-white/5 transition-all cursor-pointer group" onClick={() => onStatClick(labels.chargesheets)}>
            <span className="font-medium uppercase text-[10px]">{labels.chargesheets}</span>
            <span className="font-black text-primary group-hover:scale-110 transition-transform">{stats.chargesheetsFiled}</span>
          </div>
        </div>

        <div className="space-y-4 bg-primary/5 p-4 rounded-lg border border-primary/10 hover:border-primary/30 transition-all">
          <h4 className="text-[10px] font-black uppercase flex items-center gap-2 tracking-widest text-primary">
            <Gavel className="w-4 h-4 text-destructive active-icon" onClick={() => onStatClick("Gavel Icon")} />
            {labels.corruptionTracking}
          </h4>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="space-y-1 cursor-pointer hover:bg-white/5 p-1 rounded transition-all active:scale-95" onClick={() => onStatClick("Corruption Total")}>
              <p className="text-[9px] text-muted-foreground uppercase font-bold">Total</p>
              <p className="text-sm font-black text-primary">{stats.corruptionCasesTotal}</p>
            </div>
            <div className="space-y-1 cursor-pointer hover:bg-white/5 p-1 rounded transition-all active:scale-95" onClick={() => onStatClick(labels.highOfficials)}>
              <p className="text-[9px] text-muted-foreground uppercase font-bold">High Off.</p>
              <p className="text-sm font-black text-destructive">{stats.corruptionHighOfficials}</p>
            </div>
            <div className="space-y-1 cursor-pointer hover:bg-white/5 p-1 rounded transition-all active:scale-95" onClick={() => onStatClick(labels.pendingAction)}>
              <p className="text-[9px] text-muted-foreground uppercase font-bold">Pending</p>
              <p className="text-sm font-black text-yellow-500">{stats.corruptionActionPending}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
