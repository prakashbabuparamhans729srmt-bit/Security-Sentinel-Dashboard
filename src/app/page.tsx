"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  Shield, 
  MapPin, 
  Plane, 
  Search, 
  Bell, 
  Plus, 
  TrendingUp, 
  History,
  Activity,
  UserCheck,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { ForceTable } from "@/components/dashboard/force-table";
import { AIAlerts } from "@/components/dashboard/ai-alerts";
import { BorderSecurity } from "@/components/dashboard/border-security";
import { InvestigationStats } from "@/components/dashboard/investigation-stats";
import { SECURITY_DASHBOARD_DATA } from "@/lib/data-mock";
import { adminProactiveSecurityAlerts } from "@/ai/flows/admin-proactive-security-alerts-flow";
import { type AdminProactiveSecurityAlertsOutput } from "@/ai/flows/admin-proactive-security-alerts-schemas";

export default function SecuritySentinelDashboard() {
  const [aiAlerts, setAiAlerts] = useState<AdminProactiveSecurityAlertsOutput | null>(null);
  const [loadingAI, setLoadingAI] = useState(true);
  const data = SECURITY_DASHBOARD_DATA;

  useEffect(() => {
    async function fetchAIInsights() {
      try {
        const insights = await adminProactiveSecurityAlerts(data);
        setAiAlerts(insights);
      } catch (error) {
        console.error("AI flow error:", error);
      } finally {
        setLoadingAI(false);
      }
    }
    fetchAIInsights();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground pb-12">
      {/* Header */}
      <header className="border-b border-white/5 bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-headline font-bold leading-none">Security Sentinel</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">सुरक्षा प्रहरी डैशबोर्ड</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Police</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Paramilitary</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Disaster</Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Intelligence</Button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium">{data.currentDate}</p>
              <p className="text-[10px] text-accent">ACTIVE MONITORING</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-background font-bold">A</div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-10 bg-card border-white/10" placeholder="Search forces, units, personnel, or locations..." />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" /> New Deployment
            </Button>
            <Button size="sm" variant="outline" className="border-white/10">
              <Plane className="w-4 h-4 mr-2" /> Track Air Assets
            </Button>
            <Button size="sm" variant="outline" className="border-white/10 text-accent">
              <Zap className="w-4 h-4 mr-2" /> Emergency Alert
            </Button>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Personnel (कुल जवान)"
            value={(data.mainMetrics.totalPersonnel / 100000).toFixed(1) + " L"}
            subtitle="All active security forces"
            icon={Users}
            trend="+0.5% from last month"
            trendType="up"
          />
          <StatCard 
            title="Police Stations (पुलिस थाने)"
            value={data.mainMetrics.policeStations.toLocaleString()}
            subtitle={`+${data.mainMetrics.newPoliceStationsThisYear} added this year`}
            icon={MapPin}
            trend="Ongoing Modernization"
            trendType="up"
          />
          <StatCard 
            title="Border Posts (सीमा चौकियां)"
            value={data.mainMetrics.borderPosts.toLocaleString()}
            subtitle="Strategically active"
            icon={Shield}
          />
          <StatCard 
            title="Air Assets (विमान/हेलि)"
            value={data.mainMetrics.aircraftHelicopters}
            subtitle={`+${data.mainMetrics.newAircraftThisYear} new inductions`}
            icon={Plane}
            trend="Tech Upgrade"
            trendType="up"
          />
        </div>

        {/* AI Section */}
        <section className="bg-card/30 border border-accent/20 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
          <AIAlerts alerts={aiAlerts} isLoading={loadingAI} />
        </section>

        {/* Geographic & Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <ForceTable forces={data.forceDetails} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-accent/10">
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2">
                    <Activity className="w-5 h-5 text-accent" />
                    NDRF Deployment Status
                  </CardTitle>
                </CardHeader>
                <div className="px-6 pb-6 space-y-4">
                  {data.ndrfDeployment.teamDeployments.map((team, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted/10 rounded-md border border-white/5">
                      <div>
                        <p className="font-bold text-sm">{team.region}</p>
                        <p className="text-xs text-muted-foreground">{team.reason}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="font-mono">{team.teams} Teams</Badge>
                        <span className="text-lg">{team.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="border-accent/10">
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-accent" />
                    State Police Metrics
                  </CardTitle>
                </CardHeader>
                <div className="px-6 pb-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div className="text-center p-2 rounded bg-accent/5">
                       <p className="text-[10px] uppercase text-muted-foreground">National Avg Ratio</p>
                       <p className="text-xl font-bold">{data.nationalPolicePopulationRatioAvg}</p>
                    </div>
                    <div className="text-center p-2 rounded bg-primary/5">
                       <p className="text-[10px] uppercase text-muted-foreground">Female Ratio Avg</p>
                       <p className="text-xl font-bold">{data.nationalFemalePolicePercentAvg}%</p>
                    </div>
                  </div>
                  {data.statePoliceStatus.map((state, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="font-medium">{state.state}</span>
                      <div className="flex items-center gap-4">
                         <span className="text-muted-foreground">{state.personnelPerLakhPopulation}/L</span>
                         <span className="text-xs font-mono">{state.femalePolicePercent}% W</span>
                         <span>{state.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <BorderSecurity borders={data.borderSecurityStatus} />
            <InvestigationStats stats={data.investigationAgencyStatus} />
            
            <Card className="border-accent/10">
               <CardHeader>
                 <CardTitle className="font-headline flex items-center gap-2">
                   <History className="w-5 h-5 text-accent" />
                   Historical Infiltration Trends
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-3">
                 <div className="flex justify-between text-[10px] uppercase text-muted-foreground font-bold border-b border-white/5 pb-1">
                   <span>Year</span>
                   <span>Western</span>
                   <span>Eastern</span>
                   <span>Northern</span>
                 </div>
                 {data.historicalInfiltrationData?.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm py-1 border-b border-white/5 last:border-0">
                      <span className="font-bold text-accent">{item.year}</span>
                      <span className="text-red-400">{item.western}</span>
                      <span className="text-yellow-400">{item.eastern}</span>
                      <span className="text-blue-400">{item.northern}</span>
                    </div>
                 ))}
               </div>
            </Card>
          </div>
        </div>

        {/* Quick Footer Stats */}
        <div className="flex flex-wrap gap-4 justify-center items-center py-6 border-t border-white/5">
           <div className="flex items-center gap-2 px-4 py-2 bg-muted/20 rounded-full border border-white/5 text-xs text-muted-foreground">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             Live Data Sync Active
           </div>
           <div className="flex items-center gap-2 px-4 py-2 bg-muted/20 rounded-full border border-white/5 text-xs text-muted-foreground">
             <TrendingUp className="w-3 h-3 text-accent" />
             Personnel Growth: 0.8% YOY
           </div>
           <div className="text-xs text-muted-foreground">
             © 2026 Security Sentinel Command & Control Center
           </div>
        </div>
      </main>
    </div>
  );
}
