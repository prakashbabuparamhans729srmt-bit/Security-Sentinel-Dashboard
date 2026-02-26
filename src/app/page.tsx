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
  Zap,
  Settings,
  Menu,
  MessageSquare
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
import { useToast } from "@/hooks/use-toast";

export default function SecuritySentinelDashboard() {
  const [aiAlerts, setAiAlerts] = useState<AdminProactiveSecurityAlertsOutput | null>(null);
  const [loadingAI, setLoadingAI] = useState(true);
  const { toast } = useToast();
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

  const handleIconClick = (actionName: string) => {
    toast({
      title: `${actionName} Protocol Initiated`,
      description: "Establishing secure connection to command center...",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-12 selection:bg-primary selection:text-background">
      {/* Header */}
      <header className="border-b border-white/5 bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleIconClick("Home")}>
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-background" />
            </div>
            <div>
              <h1 className="text-xl font-headline font-bold leading-none text-primary">Security Sentinel</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">सुरक्षा प्रहरी डैशबोर्ड</p>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-2">
            {["Police", "Paramilitary", "Disaster", "Intelligence"].map((nav) => (
              <Button 
                key={nav}
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground hover:text-primary hover:bg-primary/10"
                onClick={() => handleIconClick(nav)}
              >
                {nav}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("Notifications")}>
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("Messages")}>
                <MessageSquare className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("Settings")}>
                <Settings className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block" />

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-medium">{data.currentDate}</p>
                <p className="text-[10px] text-primary animate-pulse uppercase tracking-wider font-bold">ACTIVE MONITORING</p>
              </div>
              <div 
                className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold cursor-pointer hover:bg-primary hover:text-background transition-all"
                onClick={() => handleIconClick("Profile")}
              >
                A
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="relative w-full max-w-xl group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input className="pl-10 bg-card border-white/10 focus:border-primary/50 focus:ring-primary/50 transition-all" placeholder="Search forces, units, personnel, or locations..." />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" className="bg-primary text-background hover:bg-primary/90 font-bold" onClick={() => handleIconClick("New Deployment")}>
              <Plus className="w-4 h-4 mr-2" /> New Deployment
            </Button>
            <Button size="sm" variant="outline" className="border-white/10 hover:border-primary/50" onClick={() => handleIconClick("Air Assets")}>
              <Plane className="w-4 h-4 mr-2 text-primary" /> Track Air Assets
            </Button>
            <Button size="sm" variant="outline" className="border-primary/20 text-primary hover:bg-primary/10" onClick={() => handleIconClick("Emergency")}>
              <Zap className="w-4 h-4 mr-2 animate-bounce" /> Emergency Alert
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
            onClick={() => handleIconClick("Personnel Stats")}
          />
          <StatCard 
            title="Police Stations (पुलिस थाने)"
            value={data.mainMetrics.policeStations.toLocaleString()}
            subtitle={`+${data.mainMetrics.newPoliceStationsThisYear} added this year`}
            icon={MapPin}
            trend="Ongoing Modernization"
            trendType="up"
            onClick={() => handleIconClick("Station Locations")}
          />
          <StatCard 
            title="Border Posts (सीमा चौकियां)"
            value={data.mainMetrics.borderPosts.toLocaleString()}
            subtitle="Strategically active"
            icon={Shield}
            onClick={() => handleIconClick("Border Security Details")}
          />
          <StatCard 
            title="Air Assets (विमान/हेलि)"
            value={data.mainMetrics.aircraftHelicopters}
            subtitle={`+${data.mainMetrics.newAircraftThisYear} new inductions`}
            icon={Plane}
            trend="Tech Upgrade"
            trendType="up"
            onClick={() => handleIconClick("Fleet Status")}
          />
        </div>

        {/* AI Section */}
        <section className="bg-primary/5 border border-primary/20 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <AIAlerts alerts={aiAlerts} isLoading={loadingAI} />
        </section>

        {/* Geographic & Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <ForceTable forces={data.forceDetails} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-white/10 hover:border-primary/30 transition-all bg-card/30">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-headline text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    NDRF Deployment Status
                  </CardTitle>
                  <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("NDRF Filter")}>
                    <Menu className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <div className="px-6 pb-6 space-y-4">
                  {data.ndrfDeployment.teamDeployments.map((team, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted/5 rounded-md border border-white/5 hover:border-primary/20 hover:bg-primary/5 transition-all group cursor-pointer">
                      <div>
                        <p className="font-bold text-sm group-hover:text-primary transition-colors">{team.region}</p>
                        <p className="text-xs text-muted-foreground">{team.reason}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="font-mono text-primary border-primary/20">{team.teams} Teams</Badge>
                        <span className="text-lg hover:scale-125 transition-transform">{team.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="border-white/10 hover:border-primary/30 transition-all bg-card/30">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-headline text-lg flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-primary" />
                    State Police Metrics
                  </CardTitle>
                  <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("Police Reports")}>
                    <TrendingUp className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <div className="px-6 pb-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div className="text-center p-3 rounded bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer">
                       <p className="text-[10px] uppercase text-muted-foreground font-bold">National Avg Ratio</p>
                       <p className="text-xl font-bold text-primary">{data.nationalPolicePopulationRatioAvg}</p>
                    </div>
                    <div className="text-center p-3 rounded bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer">
                       <p className="text-[10px] uppercase text-muted-foreground font-bold">Female Ratio Avg</p>
                       <p className="text-xl font-bold text-primary">{data.nationalFemalePolicePercentAvg}%</p>
                    </div>
                  </div>
                  {data.statePoliceStatus.map((state, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm p-2 rounded hover:bg-white/5 transition-all cursor-pointer group">
                      <span className="font-medium group-hover:text-primary">{state.state}</span>
                      <div className="flex items-center gap-4">
                         <span className="text-muted-foreground">{state.personnelPerLakhPopulation}/L</span>
                         <span className="text-xs font-mono text-primary/80">{state.femalePolicePercent}% W</span>
                         <span className="hover:scale-125 transition-transform">{state.status}</span>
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
            
            <Card className="border-white/10 bg-card/30">
               <CardHeader>
                 <CardTitle className="font-headline text-lg flex items-center gap-2">
                   <History className="w-5 h-5 text-primary" />
                   Historical Infiltration Trends
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-3">
                 <div className="flex justify-between text-[10px] uppercase text-muted-foreground font-extrabold border-b border-white/10 pb-2">
                   <span>Year</span>
                   <span>Western</span>
                   <span>Eastern</span>
                   <span>Northern</span>
                 </div>
                 {data.historicalInfiltrationData?.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm py-2 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all px-1 rounded cursor-pointer group">
                      <span className="font-bold text-primary group-hover:scale-110 transition-transform">{item.year}</span>
                      <span className="text-destructive font-bold">{item.western}</span>
                      <span className="text-yellow-400 font-bold">{item.eastern}</span>
                      <span className="text-blue-400 font-bold">{item.northern}</span>
                    </div>
                 ))}
               </div>
            </Card>
          </div>
        </div>

        {/* Quick Footer Stats */}
        <div className="flex flex-wrap gap-4 justify-center items-center py-8 border-t border-white/5">
           <div className="flex items-center gap-2 px-5 py-2.5 bg-primary/5 rounded-full border border-primary/20 text-xs text-primary font-bold group cursor-pointer hover:bg-primary hover:text-background transition-all">
             <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
             Live Data Sync Active
           </div>
           <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10 text-xs text-muted-foreground hover:border-primary/30 transition-all cursor-pointer">
             <TrendingUp className="w-3 h-3 text-primary" />
             Personnel Growth: 0.8% YOY
           </div>
           <div className="text-xs text-muted-foreground font-medium opacity-50">
             © 2026 Security Sentinel Command & Control Center
           </div>
        </div>
      </main>
    </div>
  );
}